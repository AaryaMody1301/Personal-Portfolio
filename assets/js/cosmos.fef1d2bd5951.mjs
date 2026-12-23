var I=`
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
}`,N=`
precision mediump float;
varying vec3 color;
varying float softness;
void main(){
  vec2 uv=2.*gl_PointCoord-1.;
  float d=dot(uv,uv);
  float f=mix(1.-smoothstep(.06,1.,d),exp(-5.*d),softness);
  gl_FragColor=vec4(color*f,1.);
}`;function U(e){let f=6809,t=()=>(f=f*16807%2147483647)/2147483647,a=2*Math.PI,c=[],m=e?84:147,h=e?650:1050;for(let r=0;r<m;r++){let o=a*(r+.4*t())/m,n=r%3,s=.32+t()**3*.83;for(let u=0;u<h;u++){let v=a*(u+t()*.51)/h,d=1+(t()-.5)*.03;c.push(v,o,d,0,1.83,s,n),t()<.036&&c.push(v,o,d,1,19,.09,n),t()<.058&&c.push(v,o,d+t()**3*.9,2,.8+t()*2.5,.45+t()**4*1.6,n),t()<7e-4&&c.push(v,o,d,2,5,2,n,v,o,d,2,29,.46,n)}}for(let r=0;r<(e?13:33);r++)for(let o=0;o<420;o++)c.push(4.4*t(),r*.025,(t()-.5)*.04,3,t()**8*3+1,.24,0);for(let r=0;r<1200;r++)c.push(4.4*t()-2.2,3.2*t()-1.6,t()*3-1.5,4,t()*2+.5,.26+t()*.7,0);return new Float32Array(c)}function R(e,f){let t=e.createProgram();for(let[o,n]of[[e.VERTEX_SHADER,I],[e.FRAGMENT_SHADER,N]]){let s=e.createShader(o);e.shaderSource(s,n),e.compileShader(s),e.attachShader(t,s),e.deleteShader(s)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));e.useProgram(t);let a=U(f),c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,a,e.STATIC_DRAW);for(let[o,n,s]of[["point",4,0],["style",3,16]]){let u=e.getAttribLocation(t,o);e.enableVertexAttribArray(u),e.vertexAttribPointer(u,n,e.FLOAT,!1,28,s)}let[m,h,r]=["camera","clock","stage"].map(o=>e.getUniformLocation(t,o));return e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),{draw(o,n,s,u,v,d,i,l,x,w){let b=e.drawingBufferWidth;e.viewport(0,0,b,e.drawingBufferHeight),e.clearColor(+w,+w,+w,1),e.clear(e.COLOR_BUFFER_BIT),e.blendEquation(w?e.FUNC_REVERSE_SUBTRACT:e.FUNC_ADD),e.uniform4f(m,n,s,u,v),e.uniform4f(h,o,b/1080,f?1.54:1,x),e.uniform4f(r,d,i,l,+w),e.drawArrays(e.POINTS,0,a.length/7)},dispose(){e.deleteBuffer(c),e.deleteProgram(t)}}}function T(e,f){let t=e.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!t)return()=>{};let a,c,m=0,h=!1,r=!1,o=!1,n=0,s=0,u=0,v=0,d=0,i=0,l=1,x=0,w=0,b=1,y={width:0,small:!1,vx:0,vy:0,spin:0,pitch:0,scroll:0};function E(){let p=Math.round(y.width*l);p>0&&p!==e.width&&(e.width=p,e.height=Math.round(p*8/11))}function F(p){let M=m?p-m:16,A=Math.min(80,M);m=p,d+=A*.001,A>33&&l===1&&++i>=5&&(l=.78,E(),y.small||(a.dispose(),a=R(t,!0)));let{vx:_,vy:C,spin:B,pitch:O,scroll:L,index:P,light:S}=y,g=1-Math.exp(-A*.006);n+=(_-n)*g,s+=(C-s)*g,u+=(B+n*.19+L*.32-u)*g,v+=(O+s*.12-L*.13-v)*g,P!==w&&(b>=.5&&(x=w),w=P,b=x===w?1:0),b=Math.min(1,b+M/720);let D=b*b*(3-2*b);a.draw(d,u,v,n,s,x,w,D,1-L*.16,S);let z=S?"light":"dark";o!==z&&(o=z,requestAnimationFrame(()=>{o===z&&f(z)})),c=requestAnimationFrame(F)}function k(){cancelAnimationFrame(c),m=0,!(r||!h)&&(E(),a||(a=R(t,y.small||l<1)),c=requestAnimationFrame(F))}return e.addEventListener("webglcontextlost",p=>{p.preventDefault(),r=!0,a=null,o=!1,f(!1),k()}),e.addEventListener("webglcontextrestored",()=>{r=!1,k()}),p=>{Object.assign(y,p),p.width&&E(),p.visible!==void 0&&(h=p.visible,k()),p.dispose&&(a?.dispose(),a=null,o=!1)}}if(typeof document>"u"&&typeof self<"u"){let e;self.onmessage=({data:f})=>{f.canvas?e=T(f.canvas,t=>self.postMessage(t)):e(f)}}function Y(e){let f=document.documentElement,t=e.closest(".scope"),a=()=>f.dataset.motion==="full",c=!1,m=!1,h=0,r=0,o,n;function s(i){m=i,e.classList.toggle("live",m===f.dataset.mode&&a())}if(e.transferControlToOffscreen&&window.Worker){let i=new Worker(e.dataset.module,{type:"module"});i.onmessage=({data:x})=>s(x),i.onerror=()=>{s(!1),i.terminate()};let l=e.transferControlToOffscreen();i.postMessage({canvas:l},[l]),n=x=>i.postMessage(x)}else n=T(e,s);function u(){s(m);let i=Number(t.dataset.index);n({spin:h,pitch:r,index:i,light:f.dataset.mode==="light"})}function v(){n({width:Math.min(1584,Math.round(e.clientWidth*Math.min(2,devicePixelRatio))),small:innerWidth<720})}function d(){s(m),n({visible:a()&&c&&!document.hidden,scroll:Math.min(1,scrollY/innerHeight)})}e.addEventListener("pointerdown",i=>{a()&&(e.setPointerCapture(i.pointerId),o=[i.clientX,i.clientY,h,r])}),e.addEventListener("lostpointercapture",()=>{o=null}),e.addEventListener("pointermove",i=>{if(!a())return;let l=e.getBoundingClientRect(),x=(i.clientX-l.left)/l.width*2-1,w=(i.clientY-l.top)/l.height*2-1;o&&(h=o[2]+(i.clientX-o[0])*6/l.width,r=Math.max(-1,Math.min(1,o[3]+(i.clientY-o[1])*3/l.height))),n({vx:x,vy:w,spin:h,pitch:r})}),e.addEventListener("pointerleave",()=>n({vx:0,vy:0})),t.addEventListener("stage",i=>{h=r=0,u()}),new MutationObserver(u).observe(f,{attributeFilter:["data-mode"]}),u(),v(),window.addEventListener("scroll",()=>{c&&n({scroll:Math.min(1,scrollY/innerHeight)})},{passive:!0}),new IntersectionObserver(([i])=>{c=i.isIntersecting,d()}).observe(e),new ResizeObserver(v).observe(e),new MutationObserver(d).observe(f,{attributeFilter:["data-motion"]}),document.addEventListener("visibilitychange",d),window.addEventListener("pagehide",()=>{n({visible:!1,dispose:!0}),s(!1)}),window.addEventListener("pageshow",d)}function W(e,f=!1,t=0){let a=e.getContext("webgl",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!0}),c=R(a,!1);return c.draw(0,0,0,0,0,t,t,1,1,f),c.dispose(),e.toDataURL("image/webp",.89)}export{W as poster,Y as start};
