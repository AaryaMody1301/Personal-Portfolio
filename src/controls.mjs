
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
    const previous=current;
    current=(index+nodes.length)%nodes.length;
    nodes.forEach((button,i)=>{
      button.setAttribute("aria-pressed",current===i);
      one("#stage-"+i,scope).hidden=current!==i;
    });
    scope.dispatchEvent(new CustomEvent("stage",{detail:(current-previous+9)%6-3}));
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
  steps.hidden=false;
  all("button",steps).forEach((button,i)=>button.addEventListener("click",()=>pick(current+(i?1:-1))));
  async function load(){
    if(!motion()||started||!near||document.hidden)return;
    started=true;
    try{
      const {start}=await import(canvas.dataset.module);
      start(canvas);
    }catch{
      // The first frame and stage controls also work on a failed module request.
      canvas.classList.remove("live");
    }
  }
  const schedule=()=>window.requestIdleCallback?requestIdleCallback(load,{timeout:850}):setTimeout(load,100);
  new IntersectionObserver(([entry])=>{near=entry.isIntersecting;if(near)schedule()}).observe(scope);
  new MutationObserver(schedule).observe(document.documentElement,{attributeFilter:["data-motion"]});
  document.addEventListener("visibilitychange",schedule);
}

function explorer(){
  const network=one('.network');
  network.hidden=false;
  network.nextElementSibling.open=false;
  const choose=(button,i)=>{
    all('button',network).forEach(b=>b.setAttribute('aria-pressed',b===button));
    all('path',network).forEach((path,j)=>path.classList.toggle('active',i===j));
    all('.skill-detail>div',network).forEach((panel,j)=>{
      panel.hidden=j!==i;
      one('a',panel).classList.toggle('active',j===i);
    });
  };
  all('button',network).forEach((button,i)=>button.addEventListener('click',()=>choose(button,i)));
  choose(one('button',network),0);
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
  for(const bar of all('.history button')){
    const show=()=>one('.month').textContent=bar.getAttribute('aria-label');
    for(const type of ['pointerenter','focus','click'])bar.addEventListener(type,show);
  }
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
