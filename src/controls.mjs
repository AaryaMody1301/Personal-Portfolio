
const one = (selector,parent=document) => parent.querySelector(selector);
const all = (selector,parent=document) => [...parent.querySelectorAll(selector)];
const motion = () => document.documentElement.dataset.motion === "full";

function navigation() {
  const menu=one('.menu'), command=one('.command');
  command.hidden=false;
  const toggle=open=>{menu.parentElement.open=open};
  document.addEventListener('click',event=>{
    if(!menu.contains(event.target)) toggle(false);
  });
  document.addEventListener('focusin',event=>{
    if(!event.target.closest('.mast')) toggle(false);
  });
  const palette=one('.palette'), field=one('input',palette);
  const links=all('a',palette);
  function search(){
    for(const link of links)
      link.hidden=!link.textContent.toLowerCase().includes(field.value.toLowerCase().trim());
    one('p',palette).hidden=links.some(link=>!link.hidden);
  }
  function open(){
    toggle(false);
    field.value='';
    search();
    palette.showModal();
    field.focus();
  }
  command.addEventListener('click',open);
  field.addEventListener('input',search);
  palette.addEventListener('click',event=>{
    if(event.target.closest('a')||event.target===palette) palette.close();
  });
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
      event.preventDefault();
      palette.open?palette.close():open();
    } else if(palette.open){
      const visible=links.filter(a=>!a.hidden);
      if(event.key==='Enter'&&event.target===field){
        event.preventDefault();
        visible[0]?.click();
      } else if(['ArrowUp','ArrowDown'].includes(event.key)){
        event.preventDefault();
        const options=[field,...visible];
        const index=options.indexOf(document.activeElement);
        options[(index+(event.key==='ArrowUp'?-1:1)+options.length)%options.length].focus();
      }
    } else if(event.key==='Escape'&&menu.parentElement.open){
      toggle(false);
      menu.focus();
    }
  });
}

function camera(scope){
  const nodes=all(".node",scope);
  const steps=one(".step-controls",scope);
  const canvas=one("canvas",scope);
  let current=0,started=false,near=false;
  function pick(index){
    current=(index+nodes.length)%nodes.length;
    nodes.forEach((button,i)=>{
      button.setAttribute("aria-pressed",current===i);
      one("#stage-"+i,scope).hidden=current!==i;
    });
    scope.dataset.index=String(current);
    all('[data-formation]',scope).forEach(group=>group.classList.toggle('selected',Number(group.dataset.formation)===current));
    all(".reading span",scope).forEach((el,i)=>el.hidden=i!==current);
    scope.dispatchEvent(new Event("stage"));
    if(innerWidth<=760){
      const panel=one('.stage-panel',scope);
      if(panel.getBoundingClientRect().bottom>innerHeight)
        panel.scrollIntoView({block:"nearest"});
    }
  }
  nodes.forEach((button,i)=>{
    button.disabled=false;
    button.addEventListener("click",()=>pick(i));
    button.addEventListener("keydown",event=>{
      if(!["ArrowRight","ArrowLeft"].includes(event.key))return;
      event.preventDefault();
      pick(i+(event.key==="ArrowRight"?1:-1));
      nodes[current].focus({preventScroll:true});
    });
  });
  one(".reset",scope).hidden=false;
  one(".reset",scope).addEventListener("click",()=>pick(0));
  const image=one(".still",scope), source=one("source",scope);
  const night=[image.src,source.srcset];
  image.addEventListener("load",()=>{
    image.dataset.render=image.currentSrc.includes("cosmos-light")?"light":"dark";
  });
  function appearance(){
    const day=document.documentElement.dataset.mode==="light";
    source.srcset=day?image.dataset.daySmall:night[1];
    image.src=day?image.dataset.day:night[0];
  }
  appearance();
  new MutationObserver(appearance).observe(document.documentElement,{attributeFilter:["data-mode"]});
  steps.hidden=false;
  all("button",steps).forEach((button,i)=>button.addEventListener("click",()=>pick(current+(i?1:-1))));
  async function load(){
    if(!motion()||started||!near||document.hidden)return;
    started=true;
    try{
      const {start}=await import(canvas.dataset.module);
      start(canvas);
      one(".drag",scope).hidden=false;
    }catch{
      // The first frame and stage controls also work on a failed module request.
      canvas.classList.remove("live");
    }
  }
  const schedule=()=>window.requestIdleCallback?requestIdleCallback(load,{timeout:850}):setTimeout(load,100);
  new IntersectionObserver(([entry])=>{near=entry.isIntersecting;if(near)schedule()}).observe(canvas);
  new MutationObserver(schedule).observe(document.documentElement,{attributeFilter:["data-motion"]});
  document.addEventListener("visibilitychange",schedule);
}

function explorer(){
  const network=one('.network');
  network.hidden=false;
  network.nextElementSibling.open=false;
  const categories=all('.clusters button',network);
  const choose=i=>{
    categories.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    all('.branches path',network).forEach((path,j)=>path.classList.toggle('active',i===j));
    all('.skill-detail>div',network).forEach((panel,j)=>{
      panel.hidden=j!==i;
      one('a',panel).classList.toggle('active',j===i);
    });
  };
  categories.forEach((button,i)=>button.addEventListener('click',()=>choose(i)));
  choose(0);
  for(const group of all(".technologies",network)){
    const technologies=all("button",group);
    technologies.forEach(button=>button.addEventListener("click",()=>{
      technologies.forEach(b=>b.setAttribute("aria-pressed",b===button));
      group.nextElementSibling.textContent=button.dataset.note;
    }));
  }

  const replay=one('.replay');
  const events=all(".events button",replay);
  const totals=[100,0,125];
  const notes=[
    "The archive contributes $100. Applying the replacement now would count both orders.",
    "The reversal cancels the original $100. The replacement is still missing.",
    "Replay and reference agree. The replacement counts once."
  ];
  events.forEach((button,i)=>{
    button.disabled=false;
    button.addEventListener("click",()=>{
      events.forEach((b,j)=>b.setAttribute("aria-pressed",j===i));
      one(".balance b",replay).textContent="$"+totals[i];
      one(".balance span",replay).style.width=totals[i]/125*100+"%";
      one("output",replay).textContent=notes[i];
    });
  });

  const filter=one('.repos select'), search=one('.repos input'), rows=all('[data-stack]');
  const found=one('.found'), results=one('.results');
  one('.repo-filters').hidden=found.hidden=false;
  function apply(){
    const query=search.value.toLowerCase().trim();
    let count=0;
    for(const row of rows){
      const matches=!filter.value||row.dataset.stack.split('|').includes(filter.value);
      row.hidden=!matches||!row.textContent.toLowerCase().includes(query);
      if(!row.hidden)count++;
    }
    results.scrollTop=0;
    found.textContent=count?count+" of "+rows.length+" repositories":"No matches. Clear your search or choose another technology.";
  }
  apply();
  search.addEventListener("input",apply);
  filter.addEventListener("change",apply);
  const slider=one("#activity-month"),bars=all(".history [data-month]");
  const controls=one(".month-controls"),month=one(".month");
  const [previous,next]=all("button",controls);
  function showMonth(index){
    slider.valueAsNumber=index;
    const selected=bars[slider.valueAsNumber];
    bars.forEach(bar=>bar.classList.toggle("current",bar===selected));
    month.value=selected.dataset.month;
    slider.setAttribute("aria-valuetext",month.value);
  }
  slider.hidden=controls.hidden=false;
  showMonth(slider.valueAsNumber);
  slider.addEventListener("input",()=>showMonth(slider.valueAsNumber));
  slider.addEventListener("pointermove",event=>{
    if(event.pointerType!=="mouse"||event.buttons)return;
    const index=Math.floor(event.offsetX/slider.clientWidth*bars.length);
    if(index!==slider.valueAsNumber)showMonth(index);
  });
  previous.addEventListener("click",()=>showMonth((slider.valueAsNumber+bars.length-1)%bars.length));
  next.addEventListener("click",()=>showMonth((slider.valueAsNumber+1)%bars.length));
  const time=one('.place time');
  const ist=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'});
  function tick(){time.textContent=ist.format(new Date())+' IST'}
  tick();
  setInterval(tick,30000);
}

export function initializeControls(){
  navigation();
  const scope=one('.scope');
  if(scope){camera(scope);explorer()}
  const email=one('.email');
  email.addEventListener('pointermove',event=>{
    if(!motion()||event.pointerType!=="mouse")return;
    const rect=email.getBoundingClientRect();
    email.style.translate=(event.clientX-rect.left-rect.width/2)*.04+'px '+(event.clientY-rect.top-rect.height/2)*.14+'px';
  });
  email.addEventListener('pointerleave',()=>email.style.removeProperty('translate'));
}
