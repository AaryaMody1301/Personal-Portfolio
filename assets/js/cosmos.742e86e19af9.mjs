var _=`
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
}`,T=`
precision mediump float;
varying vec3 color;
varying float softness;
void main(){
  vec2 uv=2.*gl_PointCoord-1.;
  float d=dot(uv,uv);
  float f=mix(1.-smoothstep(.06,1.,d),exp(-5.*d),softness);
  gl_FragColor=vec4(color*f,1.);
}`;function C(e){let d=6809,t=()=>(d=d*16807%2147483647)/2147483647,f=Math.PI*2,l=[],m=e?124:204,v=e?316:560;for(let c=0;c<m;c++){let o=(c/(m-1)-.5)*Math.PI,i=Math.ceil(v*Math.cos(o));for(let s=0;s<i;s++){let r=s/i*f,u=Math.sin(4*r+2*Math.sin(o*4))+Math.sin(6*o+Math.sin(r*3)),p=Math.sin(9*o+2*u+Math.cos(3*r))+Math.cos(6*r+o*4),n=o+Math.cos(o)*(.038*p+.05*u),a=1+(.032*u+.015*p)*Math.cos(o),y=.23+Math.pow(.5+.5*Math.cos(p*2.75+o*4),4)*.78+t()*.34;l.push(r,n,a,0,1.35+t()*.95,y,.42+.16*p+.11*u),t()<.067&&l.push(r,n,a+t()*.12,0,1+t()*2.4,t()*.91,.45),t()<.022&&l.push(r,n,a,0,22,.14,.27)}}for(let c=0;c<62;c++){let o=c<40,i=o?1.74+(t()-.5)*.105:1.25+t()*.92,s=o?.405+t()*.087:.22+t()*.46,r=(o?750:480)*(e?.55:1);for(let u=0;u<r;u++){let p=(u+t())/r*f,n=o?Math.pow(t(),4)*.092:0,a=o?.21+t()*.35:.23;l.push(p,i+n,s+n*.3,1,o?1.42:1,a,.45+c*.004),t()<.034&&l.push(p,i+n,s,2,1+t()*2.9,1.4,.44),o&&t()<.064&&l.push(p,i,s,1,23,.12,.3)}}for(let c=0;c<1450;c++){let o=t()*4.4-2.2,i=t()*3.2-1.6;o*o+i*i<1.04||l.push(o,i,t()*3-1.5,3,t()*2+.45,.25+t()*.66,t())}return new Float32Array(l)}function A(e,d){let t=e.createProgram();for(let[o,i]of[[e.VERTEX_SHADER,_],[e.FRAGMENT_SHADER,T]]){let s=e.createShader(o);e.shaderSource(s,i),e.compileShader(s),e.attachShader(t,s),e.deleteShader(s)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));e.useProgram(t);let f=C(d),l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,f,e.STATIC_DRAW);for(let[o,i,s]of[["point",4,0],["style",3,16]]){let r=e.getAttribLocation(t,o);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,i,e.FLOAT,!1,28,s)}let[m,v,c]=["camera","clock","focus"].map(o=>e.getUniformLocation(t,o));return e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),{draw(o,i,s,r,u,p,n,a){let w=e.drawingBufferWidth;e.viewport(0,0,w,e.drawingBufferHeight),e.clear(e.COLOR_BUFFER_BIT),e.uniform4f(m,i,s,r,u),e.uniform4f(v,o,w/1080,d?2:1,a),e.uniform2f(c,p,n),e.drawArrays(e.POINTS,0,f.length/7)},dispose(){e.deleteBuffer(l),e.deleteProgram(t)}}}function k(e,d){let t=e.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!t)return()=>{};let f,l,m=0,v=!1,c=!1,o=!1,i=0,s=0,r=0,u=0,p=0,n=0,a=1,w=-4,y=0,b={width:0,small:!1,vx:0,vy:0,spin:0,pitch:0,scroll:0};function M(){let h=Math.round(b.width*a);h>0&&h!==e.width&&(e.width=h,e.height=Math.round(h*8/11))}function L(h){let E=m?Math.min(80,h-m):16;m=h,p+=E*.001,E>29&&p>1&&a===1&&++n>10&&(a=.82,M(),b.small||(f.dispose(),f=A(t,!0)));let{vx:P,vy:R,spin:F,pitch:S,scroll:g,focusX:B,focusY:O}=b,x=1-Math.exp(-E*.006);i+=(P-i)*x,s+=(R-s)*x,r+=(F+i*.19+g*.32-r)*x,u+=(S+s*.12-g*.13-u)*x,w+=(B-w)*x,y+=(O-y)*x,f.draw(p,r,u,i,s,w,y,1-g*.16),o||(o=!0,d(!0)),l=requestAnimationFrame(L)}function z(){cancelAnimationFrame(l),m=0,!(c||!v)&&(M(),f||(f=A(t,b.small||a<1)),l=requestAnimationFrame(L))}return e.addEventListener("webglcontextlost",h=>{h.preventDefault(),c=!0,f=null,o=!1,d(!1),z()}),e.addEventListener("webglcontextrestored",()=>{c=!1,z()}),h=>{Object.assign(b,h),h.width&&M(),h.visible!==void 0&&(v=h.visible,z()),h.dispose&&(f?.dispose(),f=null,o=!1)}}if(typeof document>"u"&&typeof self<"u"){let e;self.onmessage=({data:d})=>{d.canvas?e=k(d.canvas,t=>self.postMessage(t)):e(d)}}function I(e){let d=document.documentElement,t=e.closest(".scope"),f=()=>d.dataset.motion==="full",l=!1,m=!1,v=0,c=0,o,i;function s(n){m=n,e.classList.toggle("live",m&&f())}if(e.transferControlToOffscreen&&window.Worker){let n=new Worker(e.dataset.module,{type:"module"});n.onmessage=({data:w})=>s(w),n.onerror=()=>{s(!1),n.terminate()};let a=e.transferControlToOffscreen();n.postMessage({canvas:a},[a]),i=w=>n.postMessage(w)}else i=k(e,s);function r(){let n=t.querySelector("[aria-pressed=true]");i({spin:v,focusX:Number(n.dataset.x),focusY:Number(n.dataset.y)})}function u(){i({width:Math.min(1584,Math.round(e.clientWidth*Math.min(2,devicePixelRatio))),small:innerWidth<720})}function p(){s(m),i({visible:f()&&l&&!document.hidden,scroll:Math.min(1,scrollY/innerHeight)})}e.addEventListener("pointerdown",n=>{f()&&(e.setPointerCapture(n.pointerId),o=[n.clientX,n.clientY,v,c])}),e.addEventListener("lostpointercapture",()=>{o=null}),e.addEventListener("pointermove",n=>{if(!f())return;let a=e.getBoundingClientRect(),w=(n.clientX-a.left)/a.width*2-1,y=(n.clientY-a.top)/a.height*2-1;o&&(v=o[2]+(n.clientX-o[0])*6/a.width,c=Math.max(-1,Math.min(1,o[3]+(n.clientY-o[1])*3/a.height))),i({vx:w,vy:y,spin:v,pitch:c})}),e.addEventListener("pointerleave",()=>i({vx:0,vy:0})),t.addEventListener("stage",n=>{v+=n.detail*.41,r()}),r(),u(),window.addEventListener("scroll",()=>{l&&i({scroll:Math.min(1,scrollY/innerHeight)})},{passive:!0}),new IntersectionObserver(([n])=>{l=n.isIntersecting,p()}).observe(e),new ResizeObserver(u).observe(e),new MutationObserver(p).observe(d,{attributeFilter:["data-motion"]}),document.addEventListener("visibilitychange",p),window.addEventListener("pagehide",()=>{i({visible:!1,dispose:!0}),s(!1)}),window.addEventListener("pageshow",p)}function Y(e){let d=e.getContext("webgl",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!0}),t=A(d,!1);return t.draw(0,0,0,0,0,-1.62,.46,1),t.dispose(),e.toDataURL("image/webp",.89)}export{Y as poster,I as start};
