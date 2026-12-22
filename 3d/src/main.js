import * as T from 'three';
import { studioEnvironment } from './studio.js';
import { createShoe, wrap } from './shoe.js';
import { createTrails } from './trails.js';
import { createHeadphones } from './headphones.js';
import { createBrio } from './brio.js';

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const limit=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pressed=(buttons,i)=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
const stages=all('[data-stage]');
const shoe=stages[0], palette=all('.palette button'), dial=$('.turn input');
const ears=$('.ears'), slider=$('.split input'), finishes=all('.finishes button'), views=all('.views button');
const brio=$('#brio'), chapters=all('.chapters button'), pin=$('.pin');
const scenes={}, loaded=new Set(), ratios=new Map();
const mouse={x:0,y:0,tx:0,ty:0};
const word=$('.word');
let color=0,grab=null,angle=0,yaw=0,velocity=0,incline=0,tilt=0;
let material=0,finish=0,split=.61,divider=.61;
let chapter=0,story=0,storyTarget=0,scroll=0,detail=false,zoom=0;
let renderer,env,active=null,frame=0,last=0,elapsed=0,quality=1,slow=0;

$('#openMenu').onclick=()=>$('#menu').showModal();
for (const dialog of all('dialog')) {
  for(const b of dialog.querySelectorAll('[data-close],a'))b.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',wake);
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
$('[aria-controls=perfume]').onclick=()=>$('#perfume').showModal();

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
  dial.value=Math.round(wrap(angle)*180/Math.PI);
  dial.setAttribute('aria-valuetext',dial.value+' grados');
}
dial.oninput=()=>{
  angle=Number(dial.value)*Math.PI/180;
  velocity=incline=0;wake();
};
shoe.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||!scenes.shoe)return;
  grab={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
  shoe.setPointerCapture(e.pointerId);velocity=0;
});
shoe.addEventListener('pointermove',e=>{
  if(!grab||grab.id!==e.pointerId)return;
  const delta=(e.clientX-grab.x)*Math.PI*2/Math.min(shoe.clientWidth,920);
  velocity=limit(delta*1000/Math.max(12,e.timeStamp-grab.time),-5,5);
  angle+=delta;
  incline=limit(incline+(e.clientY-grab.y)*.004,-.5,.61);
  grab.x=e.clientX;grab.y=e.clientY;grab.time=e.timeStamp;
  dialState();wake();
});
shoe.addEventListener('lostpointercapture',e=>{
  if(!grab||e.pointerId!==grab.id)return;
  if(e.timeStamp-grab.time>90||reduced.matches)velocity=0;
  grab=null;wake();
});
window.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||grab||reduced.matches)return;
  mouse.tx=e.clientX/innerWidth*2-1;mouse.ty=e.clientY/innerHeight*2-1;
});
document.documentElement.addEventListener('pointerleave',()=>{mouse.tx=mouse.ty=0});

function showSplit(v){
  split=v;
  ears.style.setProperty('--split',v*100+'%');
  slider.value=Math.round(v*100);
  slider.setAttribute('aria-valuetext',slider.value+' % de acabado');
}
function setView(i){
  detail=i===2;
  ears.classList.toggle('detail',detail);
  divider=[0,.61,1][i];pressed(views,i);wake();
}
views.forEach((b,i)=>b.onclick=()=>setView(i));
slider.oninput=()=>{
  divider=Number(slider.value)/100;showSplit(divider);
  detail=false;ears.classList.remove('detail');
  pressed(views,divider===0?0:1);wake();
};
finishes.forEach((b,i)=>b.onclick=()=>{
  pressed(finishes,i);material=i;
  $('#finishName').textContent=b.getAttribute('aria-label');
  if(divider<.35)setView(1);
  wake();
});

const grid=$('.grid'), modes=all('.collectionTitle button');
const artwork=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
    const node=e.target;
    if(node===grid)grid.classList.add('ready');
    else node.src=node.dataset.poster;
    artwork.unobserve(node);
  }
},{rootMargin:'45% 0px'});
artwork.observe(grid);
all('img[data-poster]').forEach(image=>artwork.observe(image));
const entrance=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('arrive');entrance.unobserve(e.target);
  }
});
all('.audioInfo,.collectionTitle,.grid,.brioInfo').forEach(el=>entrance.observe(el));
modes.forEach((b,i)=>b.onclick=()=>{
  pressed(modes,i);grid.classList.toggle('list',i===1);
  updateStory();
});
const marker=$('.hovermark');
grid.onpointerleave=()=>grid.classList.remove('hovering');
grid.onpointermove=e=>{
  if(e.pointerType!=='mouse')return;
  const r=grid.getBoundingClientRect();
  grid.classList.add('hovering');
  marker.style.transform='translate(-50%,-50%) translate('+ (e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px)';
};

function setChapter(i){
  chapter=i;pressed(chapters,i);
  $('.more span').textContent=i===2?'Volver arriba':'Deslizá';
  $('.more svg').style.transform='rotate('+(i===2?-90:90)+'deg)';
}
function updateStory(){
  grid.classList.remove('hovering');
  scroll=limit(-$('#nike').getBoundingClientRect().top/innerHeight);
  if(!reduced.matches){
    const box=brio.getBoundingClientRect();
    storyTarget=limit(-box.top/Math.max(1,box.height-pin.clientHeight));
    const current=Math.round(storyTarget*2);
    if(current!==chapter)setChapter(current);
  }
  wake();
}
function moveTo(i){
  if(i===3)return $('#nike').scrollIntoView();
  if(reduced.matches){storyTarget=i*.5;setChapter(i);wake();return}
  const r=brio.getBoundingClientRect();
  window.scrollTo({top:scrollY+r.top+(r.height-pin.clientHeight)*.5*i,behavior:'smooth'});
}
chapters.forEach((b,i)=>b.onclick=()=>moveTo(i));
$('.more').onclick=()=>moveTo(chapter+1);
addEventListener('scroll',updateStory,{passive:true});
addEventListener('resize',updateStory);
reduced.addEventListener('change',()=>{mouse.tx=mouse.ty=0;updateStory()});

function wake(){
  if(!frame&&renderer&&!document.hidden&&!renderer.getContext().isContextLost())frame=requestAnimationFrame(draw);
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
    }else if(key==='audio'){
      // Let the first frame land before generating the materials below the fold.
      if(!scroll&&shoe.getBoundingClientRect().top>=0){
        await new Promise(resolve=>setTimeout(resolve,950));
      }
      scenes.audio=createHeadphones(env);
    }else{
      await document.fonts.load('100px BBC');
      scenes.brio=createBrio(env);
    }
    wake();
  }catch(error){fallback(el,error)}
}
// Only one WebGL context. Hold the last frame of the outgoing product while
// the next section takes over, including when the page is scrolled backwards.
function renderProduct(el,dt,t){
  const key=el.dataset.stage;
  // The shoe's hit area stays the same, but both slide exits reach the screen edge.
  const stageWidth=el.clientWidth,h=el.clientHeight;
  const w=key==='shoe'?Math.max(stageWidth,innerWidth):stageWidth;
  if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio,1.9,Math.sqrt(2140000/(w*h)))*quality;
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  const surface=renderer.domElement;
  if(surface.width!==width||surface.height!==height)renderer.setSize(width,height,false);
  const {x,y}=mouse;
  if(key==='shoe'){
    word.style.translate=reduced.matches?'none':(-x*.72).toFixed(2)+'vw '+(scroll*8-y*.67).toFixed(2)+'vh';
    word.style.rotate=reduced.matches?'none':'y '+(x*3.2).toFixed(2)+'deg';
    scenes.shoe.render(renderer,w/h,dt,t,x,y,yaw,tilt,reduced.matches?0:scroll,reduced.matches,stageWidth/w);
  }
  if(key==='audio')scenes.audio.render(renderer,w/h,split,finish,t,x,y,zoom);
  if(key==='brio')scenes.brio.render(renderer,w/h,story,t,x,y);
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
  let next=null,ratio=0;
  for(const el of stages){
    const visible=ratios.get(el)||0;
    if(visible>ratio&&scenes[el.dataset.stage]){next=el;ratio=visible}
  }
  const ms=last?now-last:16;
  if(!next){last=0;return}
  const dt=Math.min(.07,ms*.001);
  const fixed=reduced.matches;
  if(next!==active){last=0;slow=0;quality=1}
  if(!fixed&&last&&ms<13.8){wake();return}
  if(!fixed&&ms>37&&ms<180&&last){
    if(++slow>18&&quality>.76){quality*=.86;slow=0}
  }else slow=Math.max(0,slow-1);
  last=now;
  if(!fixed)elapsed+=dt;
  const t=fixed?0:elapsed;
  const follow=(a,b,s)=>fixed?b:a+(b-a)*(1-Math.exp(-s*dt));
  if(!grab&&Math.abs(velocity)>.012&&!fixed){
    velocity*=Math.exp(-6*dt);angle+=velocity*dt;dialState();
  }
  yaw+=follow(0,wrap(angle-yaw),grab?27:12);
  if(!grab)incline=follow(incline,0,2.4);
  tilt=follow(tilt,incline,17);
  mouse.x=follow(mouse.x,mouse.tx,5);mouse.y=follow(mouse.y,mouse.ty,5);
  finish=follow(finish,material,8);
  zoom=follow(zoom,detail?1:0,6);
  if(Math.abs(split-divider)>.00005)showSplit(follow(split,divider,9));
  story=follow(story,storyTarget,12);
  try{
    switchTo(next,t);renderProduct(active,dt,t);active.classList.add('live');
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
  for(const el of stages){proximity.observe(el);observer.observe(el)}
  document.addEventListener('visibilitychange',()=>{last=0;wake()});
  addEventListener('pageshow',updateStory);
  updateStory();
}
init();
