// Original decorative covers, rendered offline so none of the gallery needs a canvas.
import sharp from "sharp";
import { caseProjects } from "../src/content.mjs";
let seed=19;
const random=()=> (seed=seed*48271%2147483647)/2147483647;
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const circle=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const path=(d,c,w=1,a=1,fill="none")=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" opacity="${a}"/>`;
const halo=(x,y,r,c)=>each(14,i=>circle(x,y,r*(1-i/15),c,.025+i*.003));
const beacon=(x,y,c)=>halo(x,y,55,c)+circle(x,y,8,c)+circle(x,y,4,"white")+path(`M${x-17} ${y}a17 17 0 1 0 34 0a17 17 0 1 0 -34 0`,c,1.3);
const blue="#459cff", ice="#72f4ff", purple="#9958ff", pink="#ff6de4",gold="#ffb042";
function files(){
  let s="";
  for(const sign of [-1,1]){
    for(let i=0;i<51;i++){
      const k=(i-25)/25;
      const at=t=>[t*1010-55,275+sign*(125*Math.cos(5.3*t-.8)+k*64*Math.cos(5*t+1))+k*21];
      const c=sign>0?ice:blue;
      s+=path(each(101,j=>(j?"L":"M")+at(j*.01)),c,.78,.2+random()*.46);
      s+=each(43,()=>circle(...at(random()),.5+random()*1.72,random()>.6?"#dddfff":c,.9));
    }
  }
  s+=path("M-5 261C202 252 304 414 495 258S697 133 915 172","#ff7462",2.5);
  return s+beacon(495,258,"#ff673a")+beacon(207,372,ice);
}
function dependency(){
  let s="";
  const centers=[[450,110],[258,232],[622,242],[109,336],[424,380],[716,435]];
  for(const [a,b] of [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5]]){
    const [x,y]=centers[a], [u,v]=centers[b];
    const d=`M${x} ${y}V${y+49}L${u} ${v}`;
    s+=path(d,purple,21,.18)+path(d,"#cbb1ff",2,.8);
    s+=beacon((x+u)/2,(y+49+v)/2,a===2&&b===4?"#ff7241":pink);
  }
  centers.forEach(([x,y],i)=>{
    const r=i===0?64:45;
    s+=halo(x,y,142,purple);
    for(let j=11;j>=0;j--){
      s+=path(`M${x-r*1.35} ${y+j*4}l${r*1.35} ${-r*.7} ${r*1.35} ${r*.7} ${-r*1.35} ${r*.7}Z`,j?"#9a72ff":"#efeaff",1.5,.95,j?"#341288":"#8e56ff");
    }
    s+=beacon(x,y,"#cfc1ff");
  });
  return s;
}
function markets(){
  let s="",d="";
  const levels=[330,302,242,280,274,344,389,347,316,239,221,231,269,198,152,166,137,89];
  levels.forEach((y,i)=>{
    const x=40+i*48, h=48+random()*92,c=levels[i-1]<y?"#ff745c":gold;
    d+=(i?"L":"M")+x+" "+(y+37);
    s+=path(`M${x} ${y}V540`,c,30,.045)+path(`M${x} ${y-42}v${h+82}`,c,2)+path(`M${x-14} ${y}h28v${h}h-28Z`,c,1.8,.96,"#542b13");
    s+=each(14,k=>path(`M${x-12} ${y+k*h/14}h24`,c,3,.82-k/22));
  });
  return s+path(d,gold,13,.19)+path(d,"#ffe8a2",3)+beacon(328,426,gold)+beacon(712,189,gold);
}
function forecast(){
  let s="";
  const z=(x,y)=>345+1.1*y-94*Math.cos(x*.016+y*.018)-74*Math.sin(y*.032+x*.005)-x*.19;
  for(let i=-46;i<64;i++){
    const y=i*2.7;
    s+=path(each(125,j=>`${j?'L':'M'}${j*8} ${z(j*8,y)}`),i===0?"white":i>0?ice:blue,i===0?3:.93,.42+random()*.51);
    s+=each(36,()=>{const x=random()*900;return circle(x,z(x,y),random()*1.8,ice)});
  }
  return s+each(42,j=>path(`M543 ${j*14}v6`,ice,1.5))+beacon(543,z(543,0),ice);
}
function games(){
  let s="";
  for(let i=0;i<13;i++)for(let j=0;j<13;j++){
    const x=450+(i-j)*31,y=175+(i+j)*14;
    const k=Math.round(1+random()*(2+8*Math.exp(-((i-6)**2+(j-6)**2)/13)));
    const color=[pink,purple,"#535cff","#73dfff"][Math.floor(random()*4)];
    for(let n=0;n<k;n++){
      const t=y-n*26;
      s+=path(`M${x} ${t}l27 12v24l-27 12 -27 -12v-24Z`,color,.9,1,"#1b1146");
      s+=path(`M${x-27} ${t+12}l27 12v24l-27 -12Z`,color,.5,.46,color);
      s+=path(`M${x} ${t}l27 12 -27 12 -27 -12Z`,"#e4caff",.7,1,color);
    }
  }
  return s;
}
for(const [i,make] of [files,dependency,markets,forecast,games].entries()){
  const accent=[blue,purple,gold,ice,pink][i];
  const backdrop=each(22,n=>path(`M0 ${n*42}H900M${n*42} 0V550`,accent,.7,.13));
  const dust=each(970,()=>circle(random()*900,random()*550,random()*1.4,accent,random()));
  const strands=each(32,k=>path(`M0 ${390+4*k}C245 ${700-9*k} 610 ${260+10*k} 900 ${431-3*k}`,accent,1,.22));
  const content=backdrop+dust+strands+make();
  const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1350" height="825" viewBox="0 0 900 550"><rect width="900" height="550" fill="#060912"/>${content}</svg>`);
  const glow=await sharp(svg).blur(21).png().toBuffer();
  const name=`assets/images/projects/${caseProjects[i].slug}`;
  await sharp(svg).composite([{input:glow,blend:"screen"}]).webp({quality:89}).toFile(name+".webp");
  await sharp(name+".webp").resize(660).webp({quality:80}).toFile(name+"-compact.webp");
}
