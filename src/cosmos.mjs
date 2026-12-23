// Each point keeps its strand and phase as the pipeline changes shape.
// Coordinates span 4.4 by 3.2 scene units. Positive Z faces the reader.
const vertex = `
precision highp float;
attribute vec4 point;
attribute vec3 style;
uniform vec4 camera,clock,stage;
varying vec3 color;
varying float softness;
mat2 turn(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
const float tau=6.2831853;
vec3 path(float u){
  return vec3(.49*(sin(u)+2.*sin(2.*u)),.410*(cos(u)-2.*cos(2.*u))+.04,-.77*sin(3.*u));
}
vec3 formation(float id,float u,float v,float h,float group){
  if(id<.5){
    vec3 axis=normalize(path(u+.003)-path(u-.003));
    vec3 normal=normalize(vec3(-axis.y,axis.x,0.));
    vec3 binormal=cross(axis,normal);
    float twist=2.5*u+.65+.14*sin(clock.x*.48);
    float width=.31+.097*cos(u*3.+.5);
    vec2 profile=turn(twist)*vec2(cos(v)*width,sin(v)*.15+.095*cos(2.*v));
    return path(u)+(normal*profile.x+binormal*profile.y)*h;
  }
  float r=1.18+.37*cos(v)*h;
  float band=group-1.;
  if(id<1.5)return vec3(r*cos(u),.53*band+.42*r*sin(u)+.02*h*sin(v),r*sin(u));
  if(id<2.5)return vec3(1.46*cos(u),.56*sin(2.*u+band*1.65)+.24*h*sin(v),sin(u)+.24*cos(v));
  if(id<3.5)return vec3(r*cos(u),.48*r*sin(u)+band*.32, r*sin(u))+step(1.5,group)*vec3(.31,.34,0.);
  if(id<4.5)return vec3((group-1.)*1.07+.44*cos(u)*h,.48-.36*group+.32*sin(u)+.39*sin(v),.42*cos(v));
  // Three bars encode $125, $85 and $75 on a common zero baseline.
  float value=group<.5?125.:group<1.5?85.:75.;
  return vec3(band*.95+.345*h*cos(v),1.-value*.016*u/tau,.36*h*sin(v));
}
void main(){
  float t=clock.x,u=point.x,v=point.y,group=style.z;
  float size=style.x,power=style.y;
  vec3 p;
  float tone;
  if(point.w<2.5){
    u=mod(u+t*(point.w>1.5?.36:.021),tau);
    vec3 a=formation(stage.x,u,v,point.z,group);
    vec3 b=formation(stage.y,u,v,point.z,group);
    p=mix(a,b,stage.z);
    p.yz=turn(camera.y+.06*sin(t*.36))*p.yz;
    p.xz=turn(camera.x+.13*sin(t*.24))*p.xz;
    p.xy=turn(.52*(1.-smoothstep(0.,1.,mix(stage.x,stage.y,stage.z))))*p.xy;
    float key=dot(p,vec3(.31+camera.z*.35,-.32+camera.w*.35,.71));
    float glint=pow(.5+.5*sin(4.*u-t*1.3+v*.32),8.);
    power*=clock.z*(.44+.94*smoothstep(-.9,.8,p.z)+.42*glint);
    power*=.87+.33*key;
    tone=.49+p.x*.26+p.y*.18+.13*cos(v+u*3.);
    if(stage.y==3.&&group>1.5){tone=mix(tone,1.55,stage.z);}
    p*=clock.w;
  }else if(point.w<3.5){
    // The input ribbon passes behind the knot.
    float x=mod(point.x+t*.29,4.4)-2.2;
    p=vec3(x,.31*sin(2.6*x+v)+.2-.21*x+point.z,-1.25);
    power*=1.-smoothstep(.36,1.,abs(x)*-.6+1.35);
    tone=.5+.24*x;
  }else{
    p=point.xyz;
    tone=.5+.24*p.x;
  }
  p.xy+=camera.zw*p.z*.066;
  vec3 cyan=vec3(.017,.82,1.),blue=vec3(.063,.22,1.),uv=vec3(.55,.158,1.);
  vec3 ink=mix(mix(cyan,blue,smoothstep(.01,.49,tone)),uv,smoothstep(.48,.97,tone));
  if(tone>1.2)ink=vec3(1.,.28,.075);
  ink=mix(ink,vec3(.76,.99,1.),smoothstep(.93,2.,power)*.77);
  if(stage.w>.5)ink=1.-mix(ink*.68,vec3(.02,.06,.34),.44);
  color=ink*power*min(1.,size*clock.y);
  gl_Position=vec4(p.x*.454545,-p.y*.625,0.,1.);
  gl_PointSize=max(1.,size*clock.y);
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
  const tau=2*Math.PI,data=[],tracks=small?84:147,count=small?650:1050;
  for(let i=0;i<tracks;i++){
    const v=tau*(i+.4*random())/tracks,group=i%3;
    const bright=.32+random()**3*.83;
    for(let j=0;j<count;j++){
      const u=tau*(j+random()*.51)/count;
      const h=1+(random()-.5)*.03;
      data.push(u,v,h,0,1.83,bright,group);
      if(random()<.036)data.push(u,v,h,1,19,.09,group);
      if(random()<.058)data.push(u,v,h+random()**3*.9,2,.8+random()*2.5,.45+random()**4*1.6,group);
      if(random()<.0007)data.push(u,v,h,2,5,2,group,u,v,h,2,29,.46,group);
    }
  }
  for(let i=0;i<(small?13:33);i++){
    for(let j=0;j<420;j++) data.push(4.4*random(),i*.025,(random()-.5)*.04,3,random()**8*3+1,.24,0);
  }
  for(let i=0;i<1200;i++)data.push(4.4*random()-2.2,3.2*random()-1.6,random()*3-1.5,4,random()*2+.5,.26+random()*.7,0);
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
  const [camera,clock,stage]=['camera','clock','stage'].map(k=>gl.getUniformLocation(program,k));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE);
  return {
    draw(time,x,y,dx,dy,from,to,amount,zoom,light){
      const width=gl.drawingBufferWidth;
      gl.viewport(0,0,width,gl.drawingBufferHeight);
      gl.clearColor(+light,+light,+light,1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.blendEquation(light?gl.FUNC_REVERSE_SUBTRACT:gl.FUNC_ADD);
      gl.uniform4f(camera,x,y,dx,dy);
      gl.uniform4f(clock,time,width/1080,small?1.54:1,zoom);
      gl.uniform4f(stage,from,to,amount,+light);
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
  let dx=0,dy=0,x=0,y=0,time=0,slow=0,quality=1,from=0,to=0,progress=1;
  const state={width:0,small:false,vx:0,vy:0,spin:0,pitch:0,scroll:0};
  function resize(){
    const width=Math.round(state.width*quality);
    if(width>0&&width!==canvas.width){canvas.width=width;canvas.height=Math.round(width*8/11)}
  }
  function render(now){
    // Keep ambient motion gentle but finish a selection in real elapsed time,
    // even on devices that need the smaller geometry budget.
    const elapsed=previous?now-previous:16;
    const ms=Math.min(80,elapsed);
    previous=now;
    time+=ms*.001;
    if(ms>33&&quality===1&&++slow>=5){
      quality=.78;
      resize();
      if(!state.small){scene.dispose();scene=createScene(gl,true)}
    }
    const {vx,vy,spin,pitch,scroll,index,light}=state;
    const a=1-Math.exp(-ms*.006);
    dx+=(vx-dx)*a;dy+=(vy-dy)*a;
    x+=(spin+dx*.19+scroll*.32-x)*a;
    y+=(pitch+dy*.12-scroll*.13-y)*a;
    if(index!==to){
      if(progress>=.5)from=to;
      to=index;
      progress=from===to?1:0;
    }
    progress=Math.min(1,progress+elapsed/720);
    const amount=progress*progress*(3-2*progress);
    scene.draw(time,x,y,dx,dy,from,to,amount,1-scroll*.16,light);
    const mode=light?"light":"dark";
    if(painted!==mode){
      painted=mode;
      // Expose the canvas only after the compositor has the matching frame.
      requestAnimationFrame(()=>{if(painted===mode)ready(mode)});
    }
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
    canvas.classList.toggle("live",painted===root.dataset.mode&&motion());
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
    ready(painted);
    const index=Number(scope.dataset.index);
    send({spin,pitch,index,light:root.dataset.mode==="light"});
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
  scope.addEventListener('stage',e=>{spin=pitch=0;light()});
  new MutationObserver(light).observe(root,{attributeFilter:['data-mode']});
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
export function poster(canvas,light=false,index=0){
  const gl=canvas.getContext('webgl',{alpha:false,depth:false,antialias:false,preserveDrawingBuffer:true});
  const scene=createScene(gl,false);
  scene.draw(0,0,0,0,0,index,index,1,1,light);
  scene.dispose();
  return canvas.toDataURL('image/webp',.89);
}
