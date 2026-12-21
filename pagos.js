(()=>{
  const root=document.querySelector('.n3');
  if(!root)return;
  const buttons=[...root.querySelectorAll('.n3-ways button')];
  const cards=[...root.querySelectorAll('.n3-slab')].reverse();
  const note=root.querySelector('.n3-note'),fan=root.querySelector('.n3-fan');
  const lines=[note.textContent,
    'Conectamos tu tienda con billeteras digitales para que tus clientes paguen desde el celular.',
    'Vinculamos cada transferencia con la compra correspondiente para que verifiques los cobros desde tu sistema.'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const moving=()=>!reduced.matches&&!document.documentElement.classList.contains('proof');
  let current=0;
  function bring(i){
    if(i===current)return;
    const front=cards[current],next=cards[i],tier=next.dataset.layer;
    current=i;
    buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
    note.textContent=lines[i];
    const frontFrom=getComputedStyle(front).transform,nextFrom=getComputedStyle(next).transform;
    for(const el of [note,front,next,...cards.map(card=>card.querySelector('.n3-shine'))]){
      el.getAnimations().forEach(a=>a.cancel());
    }
    front.dataset.layer=tier;
    next.dataset.layer='0';
    if(!moving())return;
    const old=getComputedStyle(next).transform,target=getComputedStyle(front).transform;
    const f={duration:1070,easing:'cubic-bezier(.52,.02,.21,1)',fill:'none'};
    front.animate([{transform:frontFrom,zIndex:4},{transform:'translate(18.25vw,26vw) rotate(19deg) scale(.93)',zIndex:4,offset:.42},{transform:'translate(17.2vw,25vw) rotate(16deg) scale(.93)',zIndex:1,offset:.49},{transform:target,zIndex:3-Number(tier)}],f);
    next.animate([{transform:nextFrom,zIndex:3-Number(tier)},{transform:'translate(4.15vw,8.8vw) rotate(-17deg)',zIndex:1,offset:.42},{transform:'translate(5vw,9vw) rotate(-15deg)',zIndex:5,offset:.49},{transform:old,zIndex:5}],f);
    next.querySelector('.n3-shine').animate([{backgroundPosition:'120% 0'},{backgroundPosition:'62% 0'}],{duration:1280,easing:'cubic-bezier(.38,.1,.19,1)'});
    note.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:640,easing:'cubic-bezier(.16,.75,.21,1)'});
  }
  buttons.forEach((b,i)=>{
    b.onclick=()=>bring(i);
    b.onkeydown=e=>{
      if(!['ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();const j=(i+(e.key==='ArrowDown'?1:2))%3;
      buttons[j].focus({preventScroll:true});bring(j);
    };
  });
  root.addEventListener('pointermove',e=>{
    if(!moving()||e.pointerType==='touch')return;
    const box=root.getBoundingClientRect();const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
    fan.style.setProperty('--n3-x',x*1.4+'vw');fan.style.setProperty('--n3-y',y*1.4+'vw');
    cards[current].querySelector('.n3-shine').style.backgroundPosition=(62-48*x+12*y)+'% 0';
  });
  root.addEventListener('pointerleave',()=>{
    fan.style.removeProperty('--n3-x');fan.style.removeProperty('--n3-y');
    cards.forEach(card=>card.querySelector('.n3-shine').style.removeProperty('background-position'));
  });
})();
