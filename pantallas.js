(()=>{
  const root=document.querySelector('.noir.n1');
  if(!root)return;
  const bar=root.querySelector('.n1-choice'),label=root.querySelector('.n1-scale span');
  const modes=[...bar.querySelectorAll('button')],reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const proof=document.documentElement.classList.contains('proof');
  let selected=0;
  function line(){
    const w=bar.offsetWidth;
    if(!w)return;
    bar.style.setProperty('--n1-x',100*modes[selected].offsetLeft/w+'%');
    bar.style.setProperty('--n1-w',100*modes[selected].offsetWidth/w+'%');
  }
  function choose(idx){
    if(selected===idx)return;
    selected=idx;
    root.dataset.format=String(idx);
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(idx===i)));
    label.textContent=['1440 × 900   /   390 × 844','1440 × 900','390 × 844'][idx];
    line();
    if(!proof&&!reduce.matches){
      label.getAnimations().forEach(a=>a.cancel());
      label.animate([{opacity:0,transform:'translateY(.45em)'},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.82,.21,1)'});
    }
  }
  modes.forEach((b,i)=>{
    b.onclick=()=>choose(i);
    b.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();
        const k=(i+(e.key==='ArrowRight'?1:2))%3;
        modes[k].focus({preventScroll:true});choose(k);
      }
    }
  });
  new ResizeObserver(line).observe(bar);
  document.fonts.ready.then(line);
  line();
})();
