// Orthographic projection. Rasterize the dense geometry once at build time.
// The browser only composites the planes, light and moving signals.
import sharp from 'sharp';
const hues = ['#39ebff','#468aff','#7051ff','#aa59ff'];
const lights = ['#ceffff','#abdbff','#c3baff','#efc6ff'];
const path = (d, color, weight=1, alpha=1, fill='none') =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${weight}" opacity="${alpha}"/>`;
const dot = (x,y,r,color,opacity=1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
const glow = (x,y,w,h,opacity) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" opacity="${opacity}" fill="url(#glow)"/>`;
function renderLayer(i) {
  let seed = 33+i;
  const random = () => (seed=seed*16807%2147483647)/2147483647;
  const color=hues[i], light=lights[i];
  const project=(u,v,z=0)=> [300+246*u-203*v,158+88*u+109*v-z];
  const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
  const rim=(s,z=0)=>'M'+corners.map(([u,v])=>project(s*u,s*v,z)).join('L')+'Z';
  let art=`<defs><radialGradient id="glow"><stop stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
    <linearGradient id="glass" x2=".18" y2="1"><stop stop-color="${color}" stop-opacity=".22"/><stop offset=".55" stop-color="#061338" stop-opacity=".8"/><stop offset="1" stop-color="${color}" stop-opacity=".28"/></linearGradient></defs>`;
  art+=glow(300,158,290,155,.19)+glow(300,171,162,104,.18);
  // Beams enter the underside and converge on the next level.
  if(i<3) for(let n=0;n<120;n++){
    const [x,y]=project((random()-.5)*.92,(random()-.5)*.92);
    const length=Math.min(105,312-y);
    art+=path(`M${x} ${y}v${length}`,color,random()*1.25,random()*.35);
    if(n%3===0)art+=dot(x,y+random()*length,1,light,.85);
  }
  for(let j=13;j>0;j--) art+=path(rim(1,-j),color,1,j%6===0?.8:.14);
  art+=path(rim(1),light,1.4,.94,'url(#glass)')+path(rim(.963),color,1,.8)+path(rim(1.068),color,.6,.54);
  for(let n=0;n<=16;n++){
    const a=(n-8)*.06;
    for(const d of [`M${project(-.48,a)}L${project(.48,a)}`,`M${project(a,-.48)}L${project(a,.48)}`])
      art+=path(d,color,.72,.48);
  }
  // A field of individual samples, then regular cells, checks and a report.
  for(let u=0;u<49;u++)for(let v=0;v<49;v++){
    const a=(u-24)*.02,b=(v-24)*.02;
    const [x,y]=project(a,b,i===3?random()*7:0);
    const energy=random();
    if(i===2&&u%3===0&&v%3===0&&energy>.63)
      art+=path(`M${x} ${y}l6 2.2 -5 2.7 -6 -2.2Z`,color,.4,.65,light);
    else art+=dot(x,y,energy*1.15+.28,energy>.73?light:color,energy*.81+.15);
  }
  for(let n=0;n<25;n++){
    let u=Math.floor(random()*12-6)*.065,v=Math.floor(random()*12-6)*.065;
    const [x,y]=project(u,v);
    art+=path(`M${project(u,.48)}L${x} ${y}L${project(.48,v)}`,light,.8,random()*.68);
    if(n%2===0)art+=glow(x,y,15,12,.76)+dot(x,y,2.3,'white');
  }
  // Fine edge ticks and luminous junctions.
  for(let n=0;n<110;n++){
    const u=n/110-.5;
    for(const [x,y] of [project(u,.5),project(.5,u)])
      art+=path(`M${x} ${y}v${n%5?4:11}`,light,.85,random()*.9);
  }
  for(const [u,v] of [...corners,[.5,.14],[-.19,.5]]){
    const [x,y]=project(u,v);
    art+=glow(x,y,68,18,.54)+glow(x,y,13,13,1)+dot(x,y,2.6,'white');
  }
  if(!i) {
    // Extruded histogram, illustrative only.
    [20,34,26,53,43,71,87].forEach((height,n)=>{
      const [x,y]=project(.11,(3-n)*.081);
      art+=path(`M${x} ${y}l-12 -4.4v-${height}l12 4.4Z`,light,.8,.92,'#039ec7')
         +path(`M${x} ${y}l10 -5.4v-${height}l-10 5.4Z`,color,.8,1,'#0569a4')
         +path(`M${x} ${y-height}l-12 -4.4 10 -5.4 12 4.4Z`,light,1,1,light)
         +glow(x,y-height,29,25,.5);
    });
  }
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="640" viewBox="0 0 600 320">${art}</svg>`);
}
for(let i=0;i<4;i++){
  const geometry=sharp(renderLayer(i));
  for(const width of [810,480])await geometry.clone().resize(width).webp({quality:81,alphaQuality:56}).toFile(`assets/images/plane-${i}${width===480?"-small":""}.webp`);
}
