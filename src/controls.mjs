import { disciplines } from "./content.mjs";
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

function camera(scope) {
  const buttons=all('button',scope),planes=all('.plane',scope);
  buttons.forEach(button=>button.disabled=false);
  function select(index) {
    buttons.forEach((button,i)=>{
      button.setAttribute('aria-expanded',i===index);
      button.nextElementSibling.hidden=i!==index;
      planes[i].classList.toggle('lit',i===index);
    });
  }
  scope.addEventListener('click',event=>{
    let index=buttons.indexOf(event.target);
    if(index<0){
      const box=scope.getBoundingClientRect();
      index=Math.round(((event.clientY-box.top)/box.height-.21)/.184);
    }
    select(buttons[index]?.getAttribute("aria-expanded")==="false"?index:-1);
  });
  scope.addEventListener('keydown',event=>{if(event.key==='Escape')select(-1)});
  let visible=false,frame,x=0,y=0;
  function paint(){
    frame=0;
    if(!motion()||!visible||document.hidden)return;
    scope.style.setProperty('--rx', (y*-8+Math.min(scrollY/65,9))+'deg');
    scope.style.setProperty('--ry', x*12+'deg');
    scope.style.setProperty('--x', (50+x*32)+'%');
  }
  function schedule(){
    if(visible&&!frame&&motion()) frame=requestAnimationFrame(paint);
  }
  function sync(){
    scope.classList.toggle('running',visible&&!document.hidden&&motion());
    if(!motion())scope.removeAttribute('style');
    schedule();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(scope);
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(document.documentElement,{attributeFilter:['data-motion']});
  window.addEventListener('scroll',schedule,{passive:true});
  scope.addEventListener('pointermove',event=>{
    const box=scope.getBoundingClientRect();
    x=(event.clientX-box.left)/box.width-.5;
    y=(event.clientY-box.top)/box.height-.5;
    schedule();
  });
  scope.addEventListener('pointerleave',()=>{x=y=0;schedule()});
}

function explorer(){
  const network=one('.network');
  network.hidden=false;
  if(!matchMedia('(max-width:660px)').matches)network.nextElementSibling.open=false;
  const choose=(button,i)=>{
    all('button',network).forEach(b=>b.setAttribute('aria-pressed',b===button));
    all('path',network).forEach((path,j)=>path.classList.toggle('active',i===j));
    for(const link of all('a',network))link.classList.toggle('active',link.pathname.endsWith('/'+button.dataset.target+'/'));
    one('output',network).textContent=disciplines[i][1]+' → '+one('a.active',network).textContent;
  };
  all('button',network).forEach((button,i)=>button.addEventListener('click',()=>choose(button,i)));
  choose(one('button',network),0);
  const filter=one('.repos select');
  filter.parentElement.hidden=false;
  filter.addEventListener('change',()=>{
    for(const row of all('[data-stack]'))row.hidden=!!filter.value&&!row.dataset.stack.split('|').includes(filter.value);
    one('.repos div').scrollTop=0;
  });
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
