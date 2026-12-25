import * as T from 'three';
import { studioEnvironment } from '../studio.js';
import { createShoe, wrap } from '../shoe.js';
import { createTrails } from '../trails.js';
import { setupArrivals } from '../arrivals.js';
import { crearHistoria } from './historia.js';

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const limit=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pressed=(buttons,i)=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
const stages=all('[data-stage]');
const shoe=stages[0], lienzo=$('[data-stage="historia"]'), palette=all('.palette button'), dial=$('.turn input');
const scenes={}, loaded=new Set(), ratios=new Map();
const mouse={x:0,y:0,tx:0,ty:0};
const word=$('.word');
let color=0,grab=null,angle=0,yaw=0,incline=0,tilt=0,returning=null;
let scroll=0;
let renderer,env,active=null,frame=0,last=0,elapsed=0,quality=1,slow=0;

// El visor vuelve a dibujar al cerrar el menú global.
document.addEventListener('close',wake,true);
createTrails(word.querySelector('.streaks'));
// Keep the same entrance on devices without WebGL. Wait for the new image
// before moving the old one out, and discard stale loads after another tap.
function changePoster(src,direction){
  const poster=shoe.querySelector('.poster');
  if(scenes.shoe||!shoe.closest('[data-fallback]')||reduced.matches||!poster.animate){
    poster.src=src;
    return;
  }
  const incoming=poster.cloneNode();
  shoe.querySelector('.arriving')?.remove();
  incoming.className='arriving';
  incoming.onload=()=>{
    if(!incoming.isConnected)return;
    shoe.querySelector('.departing')?.remove();
    poster.getAnimations().forEach(a=>a.cancel());
    poster.className='departing';
    incoming.className='poster';
    const center={translate:'0 0',scale:'1',rotate:'0deg'};
    const wing=dir=>({translate:(dir*106)+'vw 0',scale:'.84',rotate:(dir*8)+'deg'});
    const timing={duration:1120,easing:'cubic-bezier(.46,.04,.17,1)'};
    poster.animate([center,wing(direction)],timing).onfinish=()=>poster.remove();
    incoming.animate([wing(-direction),center],timing);
  };
  incoming.src=src;
  shoe.append(incoming);
}
function setColor(n,direction=1){
  color=(n+palette.length)%palette.length;
  const label=palette[color].dataset.color;
  pressed(palette,color);
  $('#colorLive').textContent='Nike Dunk · '+label;
  shoe.setAttribute('aria-label','Nike Dunk en tres dimensiones · '+label);
  changePoster(window.ifPosters?.[color]??('media/'+(color===0?'panda':label.toLowerCase())+'.webp'),direction);
  scenes.shoe?.setColor(color,direction);
  wake();
}
palette.forEach((b,i)=>b.onclick=()=>{if(i!==color)setColor(i)});
for(const b of all('[data-step]'))b.onclick=()=>setColor(color+Number(b.dataset.step),Number(b.dataset.step));
function dialState(){
  const degrees=String(Math.round(wrap(angle)*180/Math.PI));
  if(dial.value===degrees)return;
  dial.value=degrees;
  dial.setAttribute('aria-valuetext',dial.value+' grados');
}
// Return from the displayed pose along the shortest arc, even after several
// full turns. Only the drag offsets change; the natural hover keeps running.
function returnShoe(){
  if(returning||grab)return;
  mouse.tx=mouse.ty=0;
  const from=wrap(yaw);
  returning={from,tilt,start:performance.now(),
    duration:570+420*Math.sqrt(Math.max(Math.abs(from)/Math.PI,Math.abs(tilt)))};
  wake();
}
dial.oninput=()=>{
  returning=null;
  angle=Number(dial.value)*Math.PI/180;
  incline=0;wake();
};
for(const event of ['pointerup','pointercancel','lostpointercapture','keyup','blur']){
  dial.addEventListener(event,returnShoe);
}
shoe.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||!scenes.shoe||grab)return;
  returning=null;
  angle=wrap(yaw);incline=tilt;
  grab={id:e.pointerId,x:e.clientX,y:e.clientY};
  shoe.setPointerCapture(e.pointerId);
});
shoe.addEventListener('pointermove',e=>{
  if(!grab||grab.id!==e.pointerId)return;
  const delta=(e.clientX-grab.x)*Math.PI*2/Math.min(shoe.clientWidth,920);
  angle+=delta;
  incline=limit(incline+(e.clientY-grab.y)*.004,-.5,.61);
  grab.x=e.clientX;grab.y=e.clientY;
  dialState();wake();
});
function releaseShoe(e){
  if(!grab||e.pointerId!==grab.id)return;
  grab=null;
  returnShoe();
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])shoe.addEventListener(event,releaseShoe);
window.addEventListener('blur',()=>{if(grab){grab=null;returnShoe()}});
window.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||grab||reduced.matches)return;
  mouse.tx=e.clientX/innerWidth*2-1;mouse.ty=e.clientY/innerHeight*2-1;
});
document.documentElement.addEventListener('pointerleave',()=>{mouse.tx=mouse.ty=0});

setupArrivals(reduced);
// El recorrido se dibuja aunque no haya WebGL: los cuadros y los textos no lo usan.
const historia=crearHistoria($('#recorrido'),{reducido:()=>reduced.matches,despertar:()=>wake()});
let aLaVista=false;
function updateStory(){
  scroll=limit(-$('#nike').getBoundingClientRect().top/innerHeight);
  wake();
}
addEventListener('scroll',updateStory,{passive:true});
addEventListener('resize',updateStory);
reduced.addEventListener('change',()=>{mouse.tx=mouse.ty=0;updateStory()});

function wake(){
  if(!frame&&!document.hidden&&(aLaVista||(renderer&&!renderer.getContext().isContextLost())))frame=requestAnimationFrame(draw);
}
function fallback(el,error){
  el.closest('section').dataset.fallback='';
  el.classList.remove('live','frozen');
  scenes[el.dataset.stage]=null;
  console.warn('Vista estática de '+el.dataset.stage,error);
}
async function load(el){
  const key=el.dataset.stage;
  if(!renderer||loaded.has(key))return;
  loaded.add(key);
  try{
    if(key==='shoe'){
      scenes.shoe=await createShoe(env);
      if(color!==0)scenes.shoe.setColor(color,1,true);
    }else{
      await historia.cargarJBL(env,renderer);
      scenes.historia=historia;
    }
    wake();
  }catch(error){fallback(el,error)}
}
function canPrefetch(){
  const network=navigator.connection;
  return !network?.saveData&&!['slow-2g','2g'].includes(network?.effectiveType);
}
// Primero la Nike. Después, en orden de lectura: los auriculares y la lata.
function warmAudio(){
  if(loaded.has('historia')||!canPrefetch())return;
  const start=()=>{
    if(active===shoe&&!document.hidden&&!grab)load(lienzo);
  };
  if(window.requestIdleCallback)window.requestIdleCallback(start,{timeout:800});
  else setTimeout(start,120);
}
let pidioAgua=false;
function adelantar(){
  const s=historia.leer();
  if(s>-.6)load(lienzo);
  // Los cuadros de la lata bajan mientras se miran los auriculares. Sin 3D hacen falta todos.
  if(s>.9)historia.cargarCuadros();
  if(!renderer&&s>6)historia.cargarFinal();
  // La escena de la lata se prepara mientras se miran los auriculares.
  if(renderer&&!pidioAgua&&(s>6.2||(s>1.6&&scenes.historia&&canPrefetch()))){
    pidioAgua=true;
    historia.cargarAgua(env,renderer).then(wake,error=>{console.warn('Sin escena de agua',error);historia.cargarFinal();wake()});
  }
}
// Only one WebGL context. Hold the last frame of the outgoing product while
// the next section takes over, including when the page is scrolled backwards.
function renderProduct(el,dt,t){
  const key=el.dataset.stage;
  // The shoe's hit area stays the same, but both slide exits reach the screen edge.
  const stageWidth=el.clientWidth,h=el.clientHeight;
  const w=key==='shoe'?Math.max(stageWidth,innerWidth):stageWidth;
  if(!w||!h)return;
  // Resolve thin JBL edges at extra samples on low-density displays, within
  // the same pixel budget. Drop the extra samples first on slower devices.
  const native=Math.min(devicePixelRatio,1.9);
  const target=key==='historia'&&historia.s<7?Math.max(native,1.5*quality):native;
  const dpr=Math.min(target,Math.sqrt(2140000/(w*h)))*quality;
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  const surface=renderer.domElement;
  if(surface.width!==width||surface.height!==height)renderer.setSize(width,height,false);
  const {x,y}=mouse;
  if(key==='shoe'){
    word.style.translate=reduced.matches?'none':(-x*.72).toFixed(2)+'vw '+(scroll*8-y*.67).toFixed(2)+'vh';
    word.style.rotate=reduced.matches?'none':'y '+(x*3.2).toFixed(2)+'deg';
    scenes.shoe.render(renderer,w/h,dt,t,x,y,yaw,tilt,reduced.matches?0:scroll,reduced.matches,stageWidth/w);
  }
  if(key==='historia')historia.pintar3d(renderer,w,h,t,x,y);
}
function switchTo(next,t){
  if(active===next)return;
  if(active&&scenes[active.dataset.stage]){
    if(ratios.get(active)>0){
      const still=active.querySelector('.still')||document.createElement('canvas');
      still.className='still';still.setAttribute('aria-hidden','true');
      renderProduct(active,0,t);
      still.width=renderer.domElement.width;still.height=renderer.domElement.height;
      still.getContext('2d').drawImage(renderer.domElement,0,0);
      active.append(still);active.classList.add('frozen');
    }
    active.classList.remove('live');
  }
  active=next;
  if(next){
    next.querySelector('.still')?.remove();
    next.append(renderer.domElement);next.classList.remove('frozen');
  }
}
function draw(now){
  frame=0;
  if(document.hidden||document.querySelector('dialog[open]')){last=0;return}
  const ms=last?now-last:16;
  const dt=Math.min(.07,ms*.001);
  const fixed=reduced.matches;
  if(!fixed&&last&&ms<(aLaVista?7:13.8)){wake();return}
  // El guion decide qué hace falta dibujar en 3D. La Nike sigue su propio criterio.
  let pide=null;
  if(aLaVista){adelantar();pide=historia.paso(dt,fixed?0:elapsed)}
  let next=null,ratio=0;
  if(scenes.shoe&&ratios.get(shoe)>0){next=shoe;ratio=ratios.get(shoe)}
  if(scenes.historia&&(ratios.get(lienzo)>=.2||(!next&&aLaVista)))next=lienzo;
  if(next===lienzo&&!pide){
    // Sin 3D disponible para este tramo, se ven las fotos.
    lienzo.classList.remove('live');
    last=now;if(!fixed)elapsed+=dt;
    if(!fixed)wake();
    return;
  }
  if(!next){last=aLaVista?now:0;if(aLaVista&&!fixed){elapsed+=dt;wake()}return}
  if(next!==active){last=0;slow=0;quality=1}
  if(!fixed&&ms>37&&ms<180&&last){
    if(++slow>18&&quality>.76){quality*=.86;slow=0}
  }else slow=Math.max(0,slow-1);
  last=now;
  if(!fixed)elapsed+=dt;
  const t=fixed?0:elapsed;
  const follow=(a,b,s)=>fixed?b:a+(b-a)*(1-Math.exp(-s*dt));
  if(returning){
    const {start,duration,from,tilt:fromTilt}=returning;
    const progress=fixed?1:T.MathUtils.smootherstep(now-start,0,duration);
    angle=yaw=from*(1-progress);
    incline=tilt=fromTilt*(1-progress);
    if(progress===1)returning=null;
    dialState();
  }else{
    yaw+=follow(0,wrap(angle-yaw),grab?27:12);
    tilt=follow(tilt,incline,17);
  }
  mouse.x=follow(mouse.x,mouse.tx,5);mouse.y=follow(mouse.y,mouse.ty,5);
  try{
    const firstShoeFrame=next===shoe&&active!==shoe;
    switchTo(next,t);renderProduct(active,dt,t);active.classList.add('live');
    if(firstShoeFrame)warmAudio();
  }catch(error){fallback(next,error);active=null}
  if(!fixed)wake();
}
function init(){
  try{
    renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'default'});
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.domElement.setAttribute('aria-hidden','true');
    env=studioEnvironment(renderer);
    renderer.domElement.addEventListener('webglcontextlost',()=>{
      if(frame)cancelAnimationFrame(frame);frame=0;
      for(const el of stages)el.classList.remove('live','frozen');
    });
    renderer.domElement.addEventListener('webglcontextrestored',()=>{
      env=studioEnvironment(renderer);
      for(const el of stages)if(scenes[el.dataset.stage]){
        scenes[el.dataset.stage].scene.environment=env;
        scenes[el.dataset.stage].restore?.();
      }
      wake();
    });
  }catch(error){
    stages.forEach(el=>fallback(el,error));return;
  }
  if(location.hash&&location.hash!=='#nike'&&scrollY===0&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
    document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'});
  }
  const proximity=new IntersectionObserver(entries=>{
    for(const item of entries)if(item.isIntersecting){load(item.target);proximity.unobserve(item.target)}
  },{rootMargin:'0% 0px 20% 0px'});
  const observer=new IntersectionObserver(entries=>{
    for(const item of entries){
      ratios.set(item.target,item.intersectionRatio);
      if(!item.isIntersecting){
        item.target.querySelector('.still')?.remove();
        item.target.classList.remove('frozen');
      }
    }
    wake();
  },{threshold:Array.from({length:21},(_,i)=>i/20)});
  for(const el of stages){
    proximity.observe(el);
    observer.observe(el);
  }
  document.addEventListener('visibilitychange',()=>{last=0;wake()});
  addEventListener('pageshow',updateStory);
  updateStory();
}
// El recorrido vive mientras alguna parte está cerca de la pantalla.
new IntersectionObserver(([entry])=>{
  aLaVista=entry.isIntersecting;
  if(aLaVista){last=0;wake()}
},{rootMargin:'12% 0px'}).observe($('#recorrido'));
init();
// Solo en la computadora de desarrollo: para probar un momento del guion y sacar las fotos de respaldo.
if(/^(localhost|127\.)/.test(location.hostname)){
  window.__recorrido=historia;
  window.__foto=(cortes,ancho=innerWidth,alto=innerHeight)=>{renderer.setSize(ancho,alto,false);if(cortes)historia.forzar=cortes;historia.pintar3d(renderer,innerWidth,innerHeight,0,0,0);historia.forzar=null;return renderer.domElement.toDataURL('image/png')};
}
