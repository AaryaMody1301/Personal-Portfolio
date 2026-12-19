// Positions use sphere radii. The camera is orthographic, positive Z faces the viewer.
// Longitude, latitude and radius for the globe. Phase, orbit radius and tilt for streams.
const vertex = `
precision highp float;
attribute vec4 point;
attribute vec3 style;
uniform vec4 camera;
uniform vec4 clock;
uniform vec2 focus;
varying vec3 color;
varying float softness;
mat2 turn(float t) {
  return mat2(cos(t),sin(t),-sin(t),cos(t));
}
void main(){
  vec3 p;
  float size=style.x, power=style.y*clock.z;
  float t=clock.x;
  float tone=style.z;
  if(point.w<0.5){
    float lon=point.x+camera.x+t*.043,lat=point.y;
    float h=point.z+.006*sin(lon*9.+t+lat*10.);
    p=vec3(cos(lat)*sin(lon),sin(lat),cos(lat)*cos(lon))*h;
    p.yz=turn(camera.y)*p.yz;
    p.xy=turn(-.27)*p.xy;
    float fresnel=pow(1.-abs(p.z),2.);
    float key=max(0.,dot(p,normalize(vec3(-.6+camera.z,-.8+camera.w,.34))));
    power*=smoothstep(-.48,.03,p.z)*(.64+fresnel*1.11+key*.79);
    tone+=.26*p.y+.17*p.x;
    size*=.91+max(p.z,0.)*.22;
    p*=clock.w;
  }else if(point.w<2.5){
    float a=point.x+t*(point.w<1.5?.024:.145);
    float r=point.y;
    p=vec3(r*cos(a),r*sin(a)*point.z,r*sin(a)*sqrt(1.-point.z*point.z));
    p.xy=turn(-.44+camera.z*.042+camera.w*.035)*p.xy;
    if(p.z<0.) power*=mix(.025,.89,smoothstep(.94,1.06,length(p.xy)));
    if(point.w>1.5)power*=.4+pow(.5+.5*cos(a*6.-t*2.),4.)*1.5;
    tone+=.35*sin(2.*a+t*.09);
  }else{
    p=point.xyz;
  }
  p.xy+=vec2(camera.z,camera.w)*p.z*.043;
  power*=1.+.85*exp(-dot(p.xy-focus,p.xy-focus)*6.);
  vec3 cyan=vec3(.05,.67,1.);
  vec3 blue=vec3(.105,.265,1.);
  vec3 violet=vec3(.53,.16,1.);
  vec3 ink=mix(mix(cyan,blue,smoothstep(.04,.52,tone)),violet,smoothstep(.46,.9,tone));
  color=mix(ink,vec3(.80,.95,1.),smoothstep(1.05,1.65,power)*.73)*power;
  gl_Position=vec4(p.x*.454545,-p.y*.625,0.,1.);
  gl_PointSize=max(1.,size*clock.y);
  color*=min(1.,size*clock.y);
  softness=step(5.,size);
}`;
const fragment=`
precision mediump float;
varying vec3 color;
varying float softness;
void main(){
  vec2 uv=2.*gl_PointCoord-1.;
  float d=dot(uv,uv);
  float f=mix(1.-smoothstep(.06,1.,d),exp(-5.*d),softness);
  gl_FragColor=vec4(color*f,1.);
}`;

function geometry(small){
  let seed=6809;
  const random=()=>(seed=seed*16807%2147483647)/2147483647;
  const tau=Math.PI*2, data=[];
  const rings=small?124:204, columns=small?316:560;
  for(let i=0;i<rings;i++){
    const v=(i/(rings-1)-.5)*Math.PI;
    const count=Math.ceil(columns*Math.cos(v));
    for(let j=0;j<count;j++){
      const u=j/count*tau;
      const a=Math.sin(4*u+2*Math.sin(v*4))+Math.sin(6*v+Math.sin(u*3));
      const b=Math.sin(9*v+2*a+Math.cos(3*u))+Math.cos(6*u+v*4);
      const lat=v+Math.cos(v)*(.038*b+.05*a);
      const radius=1+(.032*a+.015*b)*Math.cos(v);
      const density=Math.pow(.5+.5*Math.cos(b*2.75+v*4),4);
      const light=.23+density*.78+random()*.34;
      data.push(u,lat,radius,0,1.35+random()*.95,light,.42+.16*b+.11*a);
      if(random()<.067) data.push(u,lat,radius+random()*.12,0,1+random()*2.4,random()*.91,.45);
      if(random()<.022) data.push(u,lat,radius,0,22,.14,.27);
    }
  }
  // Bundled trajectories and faster packets. Phase advances in the vertex shader.
  for(let track=0;track<62;track++){
    const main=track<40;
    const r=main?1.74+(random()-.5)*.105:1.25+random()*.92;
    const tilt=main?.405+random()*.087:.22+random()*.46;
    const count=(main?750:480)*(small?.55:1);
    for(let j=0;j<count;j++) {
      const phase=(j+random())/count*tau;
      const k=main?Math.pow(random(),4)*.092:0;
      const bright=main?.21+random()*.35:.23;
      data.push(phase,r+k,tilt+k*.3,1,main?1.42:1,bright,.45+track*.004);
      if(random()<.034) data.push(phase,r+k,tilt,2,1+random()*2.9,1.4,.44);
      if(main&&random()<.064) data.push(phase,r,tilt,1,23,.12,.3);
    }
  }
  // Outer field supplies depth cues, with the brightest points near the orbital plane.
  for(let j=0;j<1450;j++){
    const x=random()*4.4-2.2,y=random()*3.2-1.6;
    if(x*x+y*y<1.04)continue;
    data.push(x,y,random()*3-1.5,3,random()*2+.45,.25+random()*.66,random());
  }
  return new Float32Array(data);
}

function createScene(gl,small){
  const program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const points=geometry(small);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,points,gl.STATIC_DRAW);
  for(const [name,n,offset] of [['point',4,0],['style',3,16]]){
    const slot=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot,n,gl.FLOAT,false,28,offset);
  }
  const [camera,clock,focus]=['camera','clock','focus'].map(k=>gl.getUniformLocation(program,k));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE);
  return {
    draw(time,x,y,dx,dy,fx,fy,zoom){
      const width=gl.drawingBufferWidth;
      gl.viewport(0,0,width,gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(camera,x,y,dx,dy);
      gl.uniform4f(clock,time,width/1080,small?2:1,zoom);
      gl.uniform2f(focus,fx,fy);
      gl.drawArrays(gl.POINTS,0,points.length/7);
    },
    dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program)}
  };
}

// Run the GPU loop independently of layout, navigation and input handling.
function renderer(canvas,ready){
  const gl=canvas.getContext("webgl",{alpha:false,antialias:false,depth:false,powerPreference:"low-power"});
  if(!gl)return ()=>{};
  let scene,frame,previous=0,visible=false,lost=false,painted=false;
  let dx=0,dy=0,x=0,y=0,time=0,slow=0,quality=1,fx=-4,fy=0;
  const state={width:0,small:false,vx:0,vy:0,spin:0,pitch:0,scroll:0};
  function resize(){
    const width=Math.round(state.width*quality);
    if(width>0&&width!==canvas.width){canvas.width=width;canvas.height=Math.round(width*8/11)}
  }
  function render(now){
    const ms=previous?Math.min(80,now-previous):16;
    previous=now;
    time+=ms*.001;
    if(ms>29&&time>1&&quality===1&&++slow>10){
      quality=.82;
      resize();
      if(!state.small){scene.dispose();scene=createScene(gl,true)}
    }
    const {vx,vy,spin,pitch,scroll,focusX,focusY}=state;
    const a=1-Math.exp(-ms*.006);
    dx+=(vx-dx)*a;dy+=(vy-dy)*a;
    x+=(spin+dx*.19+scroll*.32-x)*a;
    y+=(pitch+dy*.12-scroll*.13-y)*a;
    fx+=(focusX-fx)*a;fy+=(focusY-fy)*a;
    scene.draw(time,x,y,dx,dy,fx,fy,1-scroll*.16);
    if(!painted){painted=true;ready(true)}
    frame=requestAnimationFrame(render);
  }
  function sync(){
    cancelAnimationFrame(frame);
    previous=0;
    if(lost||!visible)return;
    resize();
    if(!scene)scene=createScene(gl,state.small||quality<1);
    frame=requestAnimationFrame(render);
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    lost=true;scene=null;painted=false;ready(false);sync();
  });
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;sync()});
  return message=>{
    Object.assign(state,message);
    if(message.width)resize();
    if(message.visible!==undefined){
      visible=message.visible;
      sync();
    }
    if(message.dispose){
      scene?.dispose();scene=null;painted=false;
    }
  };
}

if(typeof document==="undefined"&&typeof self!=="undefined"){
  let update;
  self.onmessage=({data})=>{
    if(data.canvas)update=renderer(data.canvas,value=>self.postMessage(value));
    else update(data);
  };
}

export function start(canvas){
  const root=document.documentElement;
  const scope=canvas.closest(".scope");
  const motion=()=>root.dataset.motion==="full";
  let near=false,painted=false,spin=0,pitch=0,drag,send;
  function ready(value){
    painted=value;
    canvas.classList.toggle("live",painted&&motion());
  }
  if(canvas.transferControlToOffscreen&&window.Worker){
    const worker=new Worker(canvas.dataset.module,{type:"module"});
    worker.onmessage=({data})=>ready(data);
    worker.onerror=()=>{ready(false);worker.terminate()};
    const view=canvas.transferControlToOffscreen();
    worker.postMessage({canvas:view},[view]);
    send=message=>worker.postMessage(message);
  }else{
    send=renderer(canvas,ready);
  }
  function light(){
    const node=scope.querySelector('[aria-pressed=true]');
    send({spin,focusX:Number(node.dataset.x),focusY:Number(node.dataset.y)});
  }
  function resize(){
    send({width:Math.min(1584,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio))),small:innerWidth<720});
  }
  function sync(){
    ready(painted);
    send({visible:motion()&&near&&!document.hidden,scroll:Math.min(1,scrollY/innerHeight)});
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!motion())return;
    canvas.setPointerCapture(e.pointerId);
    drag=[e.clientX,e.clientY,spin,pitch];
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null});
  canvas.addEventListener('pointermove',e=>{
    if(!motion())return;
    const rect=canvas.getBoundingClientRect();
    const vx=(e.clientX-rect.left)/rect.width*2-1;
    const vy=(e.clientY-rect.top)/rect.height*2-1;
    if(drag){
      spin=drag[2]+(e.clientX-drag[0])*6/rect.width;
      pitch=Math.max(-1,Math.min(1,drag[3]+(e.clientY-drag[1])*3/rect.height));
    }
    send({vx,vy,spin,pitch});
  });
  canvas.addEventListener('pointerleave',()=>send({vx:0,vy:0}));
  scope.addEventListener('stage',e=>{spin+=e.detail*.41;light()});
  light();resize();
  window.addEventListener('scroll',()=>{if(near)send({scroll:Math.min(1,scrollY/innerHeight)})},{passive:true});
  new IntersectionObserver(([entry])=>{near=entry.isIntersecting;sync()}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  new MutationObserver(sync).observe(root,{attributeFilter:['data-motion']});
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>{send({visible:false,dispose:true});ready(false)});
  window.addEventListener('pageshow',sync);
}


// Use the same first frame when hardware acceleration or motion is unavailable.
export function poster(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,depth:false,antialias:false,preserveDrawingBuffer:true});
  const scene=createScene(gl,false);
  scene.draw(0,0,0,0,0,-1.62,.46,1);
  scene.dispose();
  return canvas.toDataURL('image/webp',.89);
}
