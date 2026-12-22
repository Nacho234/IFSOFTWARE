(()=>{
  const root=document.querySelector('.noir.n1');
  if(!root)return;
  const bar=root.querySelector('.n1-choice'),label=root.querySelector('.n1-scale span');
  const modes=[...bar.querySelectorAll('button')],reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const proof=document.documentElement.classList.contains('proof');
  let selected=0;
  const stage=root.querySelector('.n1-stage'),play=stage.querySelector('.n1-play');
  const videos=[...stage.querySelectorAll('video')];
  let nearby=false,visible=false,lead=videos[0];

  function refresh(){
    const ready=(nearby||visible)&&!document.hidden&&!root.hidden;
    const animate=ready&&!proof&&!reduce.matches;
    const time=lead.currentTime;
    play.hidden=true;
    if(selected)lead=videos[selected-1];
    for(const [index,video] of videos.entries()){
      const active=!selected||index===selected-1;
      video.closest('.n1-machine').inert=!active;
      if(ready&&!video.poster)video.poster=video.dataset.poster;
      if(animate&&active&&!video.hasAttribute('src')){
        video.muted=true;
        video.preload='metadata';
        video.src=video.dataset.src;
      }
      if(!animate||!visible||!active){
        if(!video.paused)video.pause();
        continue;
      }
      if(!video.paused)continue;
      if(Math.abs(video.currentTime-time)>.1)video.currentTime=time;
      video.play().catch(error=>{
        // Algunos celulares exigen un gesto aun con el video silenciado.
        if(error.name==='NotAllowedError'&&visible&&!document.hidden&&!reduce.matches)play.hidden=false;
      });
    }
  }
  // Si una descarga se demoró, corregimos el desfase sin medir cada cuadro.
  videos.forEach((video,index)=>video.addEventListener('timeupdate',()=>{
    if(selected||video!==lead||video.paused||video.seeking||video.readyState<3)return;
    const other=videos[1-index];
    if(other.paused||other.seeking||other.readyState<3)return;
    const delta=Math.abs(video.currentTime-other.currentTime);
    if(delta>.12&&delta<video.duration-.12)other.currentTime=video.currentTime;
  }));
  play.onclick=refresh;
  document.addEventListener('visibilitychange',refresh);
  reduce.addEventListener('change',refresh);
  function watch(){
    const margin=Math.min(1280,Math.max(720,Math.round(innerHeight*1.3)));
    const near=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      nearby=true;near.disconnect();refresh();
    },{rootMargin:margin+'px 0px'});
    near.observe(stage);
    new IntersectionObserver(entries=>{
      visible=entries.at(-1).isIntersecting;
      refresh();
    }).observe(stage);
  }
  if(document.documentElement.classList.contains('if-loading')){
    window.addEventListener('if:reveal',watch,{once:true});
  }else watch();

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
    refresh();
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
