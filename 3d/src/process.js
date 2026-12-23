export function setupProcess(section,reduced){
  const art=section.querySelector('.processArt');
  const views=[...art.querySelectorAll('.processView')];
  const steps=section.querySelector('.processSteps');
  const buttons=[...steps.querySelectorAll('button')];
  const next=section.querySelector('.processNext');
  const detail=section.querySelector('.processDetail div');
  const count=detail.querySelector('.processIndex');
  const title=detail.querySelector('h3');
  const copy=detail.querySelector('.processCopy');
  const name=i=>buttons[i].getAttribute('aria-label');
  let selected=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  let reveal;

  function select(i,dir){
    i=(i+buttons.length)%buttons.length;
    if(i===selected)return;
    const old=views[selected],active=views[i];
    if(reveal){
      reveal.onfinish=null;
      reveal.cancel();
      reveal=null;
    }
    for(const view of views)view.classList.remove('previous','current');
    selected=i;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i?'true':'false'));
    steps.style.setProperty('--index',i);
    active.classList.add('current');
    art.setAttribute('aria-label',active.dataset.alt);
    count.textContent='0'+(i+1)+' / 04';
    title.textContent=name(i);
    copy.textContent=buttons[i].dataset.copy;
    next.setAttribute('aria-label','Siguiente etapa, '+name((i+1)%buttons.length));
    if(reduced.matches||!active.animate)return;
    old.classList.add('previous');
    const from=dir>0?'122% 0,122% 0,100% 100%,100% 100%':'0 0,0 0,-22% 100%,-22% 100%';
    const to='0 0,122% 0,100% 100%,-22% 100%';
    const easing='cubic-bezier(.65,0,.12,1)';
    reveal=active.animate([{clipPath:'polygon('+from+')'},{clipPath:'polygon('+to+')'}],{duration:850,easing});
    reveal.onfinish=()=>{
      old.classList.remove('previous');
      reveal=null;
    };
    for(const [j,line] of [...detail.children].entries()){
      line.getAnimations().forEach(animation=>animation.cancel());
      line.animate([{opacity:0,transform:'translateY('+dir*12+'px)'},{opacity:1,transform:'none'}],
        {duration:480,delay:50+j*60,fill:'backwards',easing:'cubic-bezier(.2,.75,.2,1)'});
    }
  }
  buttons.forEach((b,i)=>{
    const choose=()=>select(i,Math.sign(i-selected));
    b.onclick=choose;
    // A touch just after a swipe can end without a synthetic click.
    // Selecting the same thumbnail twice is a no-op if both events fire.
    let tap;
    b.onpointerdown=e=>{
      tap=e.isPrimary&&e.pointerType==='touch'?e:null;
    };
    b.onpointercancel=()=>{tap=null};
    b.onpointerup=e=>{
      if(tap?.pointerId!==e.pointerId)return;
      const distance=Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY);
      tap=null;
      if(distance<10)choose();
    };
  });
  next.onclick=()=>select(selected+1,1);
  steps.onkeydown=e=>{
    const move={ArrowLeft:-1,ArrowRight:1,Home:-selected,End:buttons.length-1-selected}[e.key];
    if(move===undefined)return;
    e.preventDefault();
    select(selected+move,Math.sign(move));
    buttons[selected].focus({preventScroll:true});
  };
  let start;
  art.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    art.setPointerCapture(e.pointerId);
    start=[e.clientX,e.clientY];
  };
  art.onpointercancel=()=>{start=null};
  art.onpointerup=e=>{
    if(!e.isPrimary||!start)return;
    const dx=e.clientX-start[0],dy=e.clientY-start[1];
    start=null;
    if(Math.abs(dx)>Math.max(40,Math.abs(dy)*1.4)){
      const dir=-Math.sign(dx);
      select(selected+dir,dir);
    }
  };
}
