(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (a,b,v) => Math.max(a,Math.min(b,v));
  const smooth = () => reduce.matches ? 'instant' : 'smooth';

  // Secciones independientes. El desplazamiento es el nativo del navegador.
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const item of entries) {
        if (!item.isIntersecting) continue;
        item.target.classList.add('reveal');
        reveal.unobserve(item.target);
      }
    },{rootMargin:'0px 0px -3% 0px'});
    $$('[data-in]').forEach(el=>reveal.observe(el));
  }
  function motionWhenVisible(element,paint,clear) {
    let active = false, frame = 0;
    const loop = time => {paint(time);frame=requestAnimationFrame(loop)};
    const update = () => {
      cancelAnimationFrame(frame);
      if (reduce.matches) clear();
      else if (active && !document.hidden && !document.documentElement.classList.contains('if-loading')) frame=requestAnimationFrame(loop);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries=>{
        active=entries.at(-1).isIntersecting;
        update();
      }).observe(element);
    } else active=true;
    reduce.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    window.addEventListener('if:reveal',update,{once:true});
    update();
  }

  const inicio=$('#inicio'), scene=$('#retratos'), beams=$('#haces'), g=beams.getContext('2d');
  const left=$('.izq'),right=$('.der'), orbit=$('.orbit'), logo=$('h1 span'), dot=$('.guide i');
  const waveRoot=$('#onda');
  const signal=Array.from({length:31},()=>{
    const bar=document.createElement('i');
    waveRoot.append(bar);
    return bar;
  });
  // Los haces nacen cerca del borde de cada silueta y responden al movimiento.
  const rays=Array.from({length:64},(_,i)=>({
    k:i%2, y:.06+Math.random()*.71, d:.05+.155*Math.random(),
    offset:Math.random(), pace:.19+.42*Math.random(), a:.16+.44*Math.random()
  }));
  let mx=0,my=0,x=0,y=0,ax=0,ay=0,bx=0,by=0,energy=0,w=0,h=0,small=false;
  // Un solo degradado de luz. Su matriz posiciona y estira los 64 haces.
  const beam=g.createLinearGradient(0,0,1,0);
  beam.addColorStop(0,'#fff0');beam.addColorStop(.78,'#fff');beam.addColorStop(1,'#fff0');
  let d=1,heroHeight=1,guideWidth=0;
  function measure(){
    small=matchMedia('(max-width:760px)').matches;
    w=scene.clientWidth;h=scene.clientHeight;
    heroHeight=inicio.offsetHeight||1;
    guideWidth=dot.parentElement.getBoundingClientRect().width;
    d=Math.min(devicePixelRatio||1,2);
    const width=Math.round(w*d),height=Math.round(h*d);
    if(beams.width!==width)beams.width=width;
    if(beams.height!==height)beams.height=height;
    g.setTransform(d,0,0,d,0,0);
  }
  measure();
  const layout=new ResizeObserver(measure);
  layout.observe(inicio);layout.observe(scene);
  window.addEventListener('resize',measure,{passive:true});
  inicio.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||reduce.matches)return;
    const rect=inicio.getBoundingClientRect();
    const nextX=e.clientX/rect.width*2-1,nextY=(e.clientY-rect.top)/rect.height*2-1;
    energy=Math.min(1,energy+Math.hypot(mx-nextX,my-nextY)*1.4);
    mx=nextX;my=nextY;
  });
  inicio.addEventListener('pointerleave',()=>{mx=my=0});
  const atajo=$('.atajo');
  atajo.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const b=atajo.getBoundingClientRect();
    ax=(e.clientX-b.left-b.width/2)*.24;ay=(e.clientY-b.top-b.height/3)*.22;
  });
  atajo.addEventListener('pointerleave',()=>{ax=ay=0});
  function wave(t) {
    signal.forEach((el,i)=>{
      const u=i/30;
      const emphasis=.2+.65*Math.exp(-Math.pow((u-.5-x*.48)*5,2));
      const v=.08+(.85+.15*Math.sin(t*2+u*4))*emphasis*Math.abs(Math.sin(i*2.1+t*2.7)*Math.cos(t*2-i*.68));
      el.style.transform='scaleY('+Math.min(1,v*(1+.9*energy))+')';
    });
  }
  motionWhenVisible(inicio,ms=>{
    const t=ms*.001,scroll=clamp(0,1,window.scrollY/heroHeight);
    x+=(mx-x)*.082;y+=(my-y)*.082;bx+=(ax-bx)*.14;by+=(ay-by)*.14;energy*=.94;
    wave(t);
    const zoom=1.012+.004*Math.sin(t*1.05)+.085*scroll;
    left.style.transform='translate3d('+(-x*w*.010-w*.051*scroll)+'px,'+(y*h*.009+scroll*h*.11)+'px,0) scale('+zoom+')';
    right.style.transform='translate3d('+(x*w*.009+w*.06*scroll)+'px,'+(-y*h*.013+scroll*h*.075)+'px,0) scale('+zoom+')';
    logo.style.backgroundPositionY=(49+16*Math.sin(t*1.2)-y*54+x*17)+'%';
    orbit.style.transform='translate3d('+bx+'px,'+by+'px,0)';
    dot.style.transform='translate(-50%,-50%) translateX('+((.41*x+.07*Math.sin(t*1.6))*guideWidth)+'px)';
    g.clearRect(0,0,w,h);
    g.fillStyle=beam;
    for(const r of rays){
      const p=(t*r.pace+r.offset)%1;
      const origin=r.k?(small?.566:.713):(small?.085:.123);
      const u=(origin+r.d*(.48-p)+(r.k?1:-1)*scroll*.058)*w;
      const v=h*(r.y+.08*scroll)+y*5;
      const len=w*r.d*(1+energy*.83);
      g.globalAlpha=clamp(0,1,Math.sin(p*Math.PI)*r.a*(.56+energy));
      g.setTransform(d*len*1.19,0,0,d,d*(u-len),0);
      g.fillRect(0,v,1,Math.max(.52,r.a*w/900));
    }
    g.setTransform(d,0,0,d,0,0);
  },()=>{
    left.style.transform=right.style.transform=orbit.style.transform='';
    dot.style.transform='';g.clearRect(0,0,w,h);wave(.44);
  });

  const word=$('#saludo');
  const letters=[...word.textContent].map(ch=>{
    const s=document.createElement('span');s.textContent=ch;s.setAttribute('aria-hidden','true');return s;
  });
  word.replaceChildren(...letters);
  let hover=-4,follow=-4;
  word.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=word.getBoundingClientRect();hover=(e.clientX-r.left)/r.width*letters.length-.5;
  });
  word.addEventListener('pointerleave',()=>hover=follow<4?-4:12);
  const handheld=matchMedia('(max-width:760px)');
  let arrival=0,prevWord=0;
  const shadowOffsets=[];
  function resetLetters(){
    hover=follow=-4;
    arrival=prevWord=0;shadowOffsets.length=0;
    letters.forEach(el=>el.removeAttribute('style'));
  }
  handheld.addEventListener('change',resetLetters);
  motionWhenVisible($('#contacto'),ms=>{
    const phone=handheld.matches;
    const dt=prevWord?Math.min((ms-prevWord)/1000,.05):1/60;
    prevWord=ms;
    const b=word.getBoundingClientRect();
    const a=clamp(0,1,(innerHeight-b.top)/(b.height*1.75));
    const progress=clamp(0,1,(b.bottom-innerHeight+100)/(b.height+120));
    follow+=(hover-follow)*(1-Math.exp(-dt*7.4));
    arrival+=(a-arrival)*(1-Math.exp(-dt*13.5));
    const value=phone?arrival:a;
    const time=ms*(phone?.00135:.0018);
    for(let i=0;i<letters.length;i++){
      const el=letters[i],q=1-clamp(0,1,(value-.032*i)*1.36);
      const curve=Math.exp(-Math.pow((i-follow)*.9,2));
      const dy=q*q*(i%2===0?.51:-.47)-curve*.13+Math.sin(time-i*.71)*(phone?.016:.011);
      el.style.transform='translate3d(0,'+dy.toFixed(5)+'em,0)';
      el.style.opacity=q>.001?(1-q*.65).toFixed(3):'1';
      // En móvil la estela ya forma parte de la capa de la letra.
      if(!phone){
        const offset=.044+curve*.022+progress*.02;
        if(shadowOffsets[i]===offset)continue;
        shadowOffsets[i]=offset;
        el.style.textShadow=[.29,.18,.1].map((o,j)=>'0 '+(j+1)*offset+'em rgba(255,255,255,'+o+')').join(',');
      }
    }
  },resetLetters);


  const menu=$('#menu'),brief=$('#brief');
  $('#start').onclick=()=>brief.showModal();
  $('#openMenu').onclick=()=>menu.showModal();
  $$('[data-brief]').forEach(btn=>btn.onclick=()=>{
    if(menu.open) menu.close();
    const svc=btn.dataset.brief;
    if(svc){
      const checkbox=$$('#brief input[name=servicio]')[svc==='1'?2:0];
      checkbox.checked=true;
      $('#aviso').textContent='';
      $('#manual').hidden=true;
    }
    brief.showModal();
  });
  for(const dialog of [menu,brief]){
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{
      if(e.target===dialog && e.clientX<dialog.getBoundingClientRect().left) dialog.close();
    });
  }
  $$('#menu a').forEach(a=>a.onclick=()=>menu.close());

  const form=$('#brief form'),msg=$('#aviso'),manual=$('#manual');
  function message(){
    const data=new FormData(form),name=data.get('nombre').trim(),idea=data.get('idea').trim();
    const services=data.getAll('servicio');
    const needs=new Intl.ListFormat('es-AR').format(services);
    return ['Hola, IFSOFTWARE.'+(name?' Soy '+name+'.':''),needs?'Me interesa desarrollar '+needs+'.':'',idea].filter(Boolean).join('\n\n');
  }
  form.oninput=()=>{msg.textContent='';manual.hidden=true;form.elements.idea.setCustomValidity('')};
  function valid(){
    form.elements.idea.setCustomValidity(form.elements.idea.value.trim()?'':'Contanos brevemente tu idea.');
    return form.reportValidity();
  }
  async function copy(){
    if(!valid())return;
    const text=message();
    try{
      await navigator.clipboard.writeText(text);
      msg.textContent='Mensaje copiado. Ya podés pegarlo donde quieras.';
    }catch{
      manual.hidden=false;manual.value=text;manual.select();
      let ok=false;
      try{ok=document.execCommand('copy')}catch{}
      msg.textContent=ok?'Mensaje copiado.':'Seleccioná y copiá el mensaje.';
    }
  }
  form.onsubmit=e=>{e.preventDefault();copy()};
  const share=$('#compartir');
  if(!navigator.share)share.textContent='Descargar mensaje';
  share.onclick=async()=>{
    if(!valid())return;
    if(navigator.share){
      try{await navigator.share({title:'Mi proyecto para IFSOFTWARE',text:message()});return}
      catch(err){if(err.name==='AbortError')return}
    }
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([message()],{type:'text/plain;charset=utf-8'}));
    a.href=url;a.download='Mi-proyecto.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
    msg.textContent='Mensaje preparado para descargar.';
  };
})();
