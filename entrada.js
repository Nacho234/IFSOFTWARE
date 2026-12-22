(()=>{
  'use strict';
  const intro=window.ifIntro;
  if(!intro)return;
  const page=document.documentElement,cover=document.getElementById('if-intro');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const number=cover.querySelector('.if-readout b'),track=cover.querySelector('.if-track div');
  const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const active=()=>page.classList.contains('if-loading');
  let target=4,progress=0,displayed=-1,previous=0,frame=0,complete=false;
  const mark=cover.querySelector('.if-signet');
  function paint(value){
    if(value===displayed)return;
    displayed=value;
    number.textContent=String(value).padStart(3,'0');
    track.style.transform='scaleX('+(value/100)+')';
  }
  function meter(ms){
    if(!active())return;
    const dt=previous?Math.min(64,ms-previous):16;
    previous=ms;
    const duration=ms-intro.started;
    const limit=reduce.matches?100:Math.min(100,5+duration*.079);
    progress+=(Math.min(limit,target)-progress)*(1-Math.exp(-dt/(complete?58:125)));
    paint(Math.floor(progress));
    if(complete&&(progress>99.25||reduce.matches)){paint(100);setTimeout(reveal,reduce.matches?0:106);return}
    frame=requestAnimationFrame(meter);
  }
  function reveal(){
    if(!active())return;
    cancelAnimationFrame(frame);
    if(reduce.matches||window.scrollY>20||!mark.animate){intro.finish();return}
    const target=document.querySelector('main > header.top .brand svg');
    if(!target){intro.finish();return}
    page.classList.add('if-leaving');
    intro.release();
    // Medir con la barra y el scroll en su posición definitiva.
    const box=mark.getBoundingClientRect(),dest=target.getBoundingClientRect();
    const dx=dest.left+dest.width/2-box.left-box.width/2;
    const dy=dest.top+dest.height/2-box.top-box.height/2;
    const scale=dest.width/box.width;
    // El monograma de carga se convierte en el de la cabecera.
    const cleanup=setTimeout(intro.finish,1280);
    const travel=mark.animate([
      {transform:'translate3d(0,0,0) scale(1)'},
      {transform:'translate3d(0,0,0) scale(1.045)',offset:.1},
      {transform:'translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')'}
    ],{duration:845,easing:'cubic-bezier(.68,.01,.19,1)',fill:'forwards'});
    travel.finished.then(()=>{
      if(!page.classList.contains('if-leaving'))return;
      mark.hidden=true;
      target.style.opacity='1';
      setTimeout(()=>{clearTimeout(cleanup);intro.finish();target.style.removeProperty('opacity')},295);
    },intro.finish);
  }
  function escape(e){if(e.key==='Escape'&&active())intro.finish()}
  window.addEventListener('keydown',escape);
  window.addEventListener('if:reveal',()=>{cancelAnimationFrame(frame);window.removeEventListener('keydown',escape)},{once:true});
  ['main','footer','.skip'].forEach(sel=>{
    const el=document.querySelector(sel);
    if(el&&!el.inert){el.setAttribute('data-if-locked','');el.inert=true}
  });
  if(!reduce.matches){
    const bars=Math.min(54,Math.max(19,Math.round(innerWidth/29)));
    for(const line of cover.querySelectorAll('.if-pulse>div')){
      const fragment=document.createDocumentFragment();
      for(let i=0;i<bars;i++){
        const u=i/(bars-1),height=.23+.77*Math.pow(Math.sin((u*.79+.15)*Math.PI),2);
        const bar=document.createElement('i');
        const level=height*(.29+.43*Math.pow(Math.sin(u*13.4+.4),2)+.28*Math.cos(u*47));
        bar.style.cssText='left:'+u*100+'%;--h:clamp(2px,'+Math.max(.2,level*7.9)+'vw,144px);--a:'+(.14+.82*u)+';--d:'+(-.07-u*.87)+'s';
        fragment.append(bar);
      }
      line.appendChild(fragment);
    }
  }
  frame=requestAnimationFrame(meter);
  // El progreso refleja recursos y trabajo de render, sin esperar a las secciones alejadas.
  const job=async(weight,task)=>{
    try{await task()}catch(error){console.warn('Entrada de IFSOFTWARE',error)}
    if(active())target+=weight;
  };
  const portrait=job(26,async()=>{
    // El navegador ya carga el retrato con prioridad alta para el fondo.
    // Esperar ese recurso sin volver a solicitarlo desde otra imagen.
    if(document.readyState!=='complete'){
      await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
    }
    await tick();
  });
  const fonts=job(16,async()=>{
    if(document.fonts)await Promise.allSettled(['BBC','Book','Ar','Mono'].map(font=>document.fonts.load('400 32px '+font)));
  });
  async function start(){
    if(!active())return;
    target+=9;
    await tick();await tick();
    if(!active())return;
    await job(16,()=>intro.jobs.get('services')?.());
    await tick();await delay(12);
    if(!active())return;
    await job(26,()=>intro.jobs.get('watch')?.());
    await Promise.all([fonts,portrait]);
    if(!active())return;
    await tick();target=100;complete=true;
  }
  function begin(){start().catch(intro.finish)}
  if(document.readyState==='complete')begin();
  else document.addEventListener('DOMContentLoaded',begin,{once:true});
  setTimeout(()=>{if(active())reveal()},Math.max(0,5350-performance.now()+intro.started));
})();
