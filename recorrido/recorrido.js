'use strict';
const $=s=>document.querySelector(s);
const sections={proyectos:$('#puertas'),sitios:$('#web'),tiendas:$('#shop')};
const titles={proyectos:'Proyectos',sitios:'Sitios web',tiendas:'E-commerce'};
const entries=[
 ['traza','Traza','Arquitectura','traza/1.webp','62% 50%'],
 ['kiri','Kiri','Barra japonesa','kiri/1.webp','82% 45%'],
 ['cauce','Cauce','Hotelería','cauce/1.webp','62% 48%'],
 ['brasa','Brasa','Parrilla argentina','brasa/1.webp','81% 54%'],
 ['mora','Mora','Heladería','media/mora.webp','50% 48%']
];
const stores=[
 ['margen','Margen','Indumentaria urbana','media/margen.webp','50% 32%'],
 ['surco','Surco','Mates y termos','media/surco.webp','50% 55%']
];
const still=matchMedia('(prefers-reduced-motion: reduce)');
const narrow=matchMedia('(max-width:760px) and (orientation:portrait)');
const nextIcon='<svg aria-hidden="true"><use href="#up"/></svg>';
const formatter=i=>'0'+(i+1);
for(const [target,group] of [['sitios',entries],['tiendas',stores]]){
 const count=String(group.length).padStart(2,'0');
 $('.doors a[href="#'+target+'"] .mono').textContent=count+(group.length===1?' proyecto':' proyectos');
}
const ease='cubic-bezier(.68,0,.16,1)';
let scene='proyectos', active=2, entering=false, timer, turn=0,hoverTimer;
try{const recent=+sessionStorage.getItem('if:recorrido:site');if(Number.isInteger(recent)&&entries[recent]&&sessionStorage.getItem('if:recorrido:site')!==null)active=recent}catch{}
function card([slug,label,type,src,focus],i,shop=false){
 const link=document.createElement('a');
 link.href=slug+'/index.html';
 link.style.setProperty('--focal',focus);
 link.className='card '+slug;
 link.innerHTML=`<div class="full"><img draggable="false" src="${src}" alt=""></div>
 <div class="shadow"></div>
 ${shop?'':`<span class="spine"><span class="mono">${formatter(i)}</span><span>${label}</span></span>`}
 <div class="caption">
   <span class="mono">${formatter(i)} &nbsp; / &nbsp; ${type}</span>
   <span class="name">${label}</span>
   <span class="visit">${shop?'Ver tienda':'Ver proyecto'} ${nextIcon}</span>
 </div>`;
 link.setAttribute('aria-label','Ver '+(shop?'tienda ':'proyecto ')+label);
 if(!shop){
   link.addEventListener('pointerenter',ev=>{
     if(entering||ev.pointerType!=='mouse'||narrow.matches)return;
     clearTimeout(hoverTimer);
     if(i!==active)hoverTimer=setTimeout(()=>select(i),135);
   });
   link.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
   link.addEventListener('click',ev=>{
     if(i!==active){ev.preventDefault();select(i)}
   });
   link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))select(i)});
 }
 return link;
}
function select(i){
 clearTimeout(hoverTimer);
 active=i;
 [...sections.sitios.children].forEach((el,n)=>{
  el.classList.toggle('active',n===active);
  el.setAttribute('aria-label',(n===active?'Abrir ':'Mostrar ')+entries[n][1]);
 });
 try{sessionStorage.setItem('if:recorrido:site',i)}catch{}
}
function fill(key){
 if(sections[key].children.length)return;
 const shop=key==='tiendas';
 (shop?stores:entries).forEach((entry,i)=>sections[key].append(card(entry,i,shop)));
 if(!shop)select(active);
}
// La galería ocupa una pantalla. Abrir un enlace directo también tiene una entrada.
function arrive(){
 if(still.matches||!Element.prototype.animate)return;
 const timing={easing:'cubic-bezier(.18,.82,.22,1)',fill:'backwards'};
 [...sections[scene].children].forEach((panel,i)=>{
   const art=panel.querySelector('.art');
   const image=art||panel.querySelector('.full img');
   image.animate([
     {opacity:art?0:.32,transform:art?'translateY(5%) scale(.94)':'scale(1.075)'},
     {opacity:1,transform:'none'}
   ],{...timing,delay:i*65,duration:1100});
   const caption=panel.querySelector('.caption');
   if(caption&&(scene==='tiendas'||panel.classList.contains('active'))){
     caption.animate([{opacity:0,translate:'0 20px'},{}],{...timing,delay:130+i*45,duration:800});
   }
 });
}
function reveal(key,animate){
 const current=++turn;
 clearTimeout(timer);clearTimeout(hoverTimer);
 const from=sections[scene],to=sections[key];
 if(key!=='proyectos')fill(key);
 for(const el of Object.values(sections)){
   el.getAnimations().forEach(a=>a.cancel());
   el.style.zIndex='';el.inert=el!==to;
   el.hidden=el!==to&&el!==from;
 }
 const back=key==='proyectos';
 const origin=back?scene:key;
 const idx=origin==='tiendas'?1:0;
 const door=document.querySelectorAll('.door')[idx];
 $('#where').textContent=titles[key];
 $('#back').hidden=back;
 document.body.classList.toggle('inner',!back);
 document.title=titles[key]+' — IFSOFTWARE';
 if(!back)to.style.zIndex='2';else from.style.zIndex='2';
 scene=key;
 const ms=animate&&from!==to&&!still.matches?880:0;
 const end=()=>{
    if(current!==turn)return;
    entering=false;
    for(const el of Object.values(sections)){el.hidden=el!==to;el.style.zIndex=''}
    if(animate){const focus=back?door:$('#back');focus.focus({preventScroll:true})}
 };
 if(!ms){end();return}
 entering=true;
 const rect=door.getBoundingClientRect(),stage=$('main').getBoundingClientRect();
 const inset=`inset(${rect.top-stage.top}px ${stage.right-rect.right}px ${stage.bottom-rect.bottom}px ${rect.left-stage.left}px)`;
 const frames=[{clipPath:inset,opacity:0},{clipPath:inset,opacity:1,offset:.22},{clipPath:'inset(0px 0px 0px 0px)',opacity:1}];
 const content=back?from:to;
 content.animate(frames,{duration:ms,easing:ease,direction:back?'reverse':'normal'});
 const doors=[...sections.proyectos.children];
 doors.forEach((el,i)=>el.animate([{opacity:1},{opacity:i===idx?.96:.1}],{duration:ms,easing:'ease-in-out',direction:back?'reverse':'normal'}));
 door.querySelector('.art').animate([{scale:1},{scale:1.2}],{duration:ms,easing:ease,direction:back?'reverse':'normal'});
 if(!back){
   to.querySelectorAll('.active .caption,.shops .caption').forEach(el=>el.animate([{translate:'0 24px',opacity:0},{}],{delay:470,duration:760,easing:'cubic-bezier(.14,.82,.19,1)',fill:'backwards'}));
 }
 timer=setTimeout(end,ms-1);
}
function draw(animate=true){
 const hash=location.hash.slice(1);
 reveal(Object.hasOwn(sections,hash)?hash:'proyectos',animate);
}
draw(false);
arrive();
addEventListener('hashchange',()=>draw());
$('#back').onclick=()=>{location.hash='proyectos'};
const menu=$('#menu');
addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||menu.open)return;
 if(e.key==='Escape'&&scene!=='proyectos')location.hash='proyectos';
 if(scene!=='sitios')return;
 const direction={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];
 if(direction){
   e.preventDefault();select((active+direction+entries.length)%entries.length);
   sections.sitios.children[active].focus({preventScroll:true});
 }
});
let start;
sections.sitios.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
sections.sitios.addEventListener('touchend',e=>{
 if(!start)return;
 const t=e.changedTouches[0],dx=start.clientX-t.clientX,dy=start.clientY-t.clientY;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){
   e.preventDefault();select((active+Math.sign(dx)+entries.length)%entries.length);
 }
 start=null;
},{passive:false});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
document.addEventListener('click',e=>{
 const link=e.target.closest('a.card, a.door[href*="gestion"]');
 if(!link||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||still.matches)return;
 e.preventDefault();
 if(document.body.classList.contains('leaving'))return;
 clearTimeout(hoverTimer);
 document.body.classList.add('leaving');
 link.animate([{opacity:1},{opacity:.85}],{duration:390});
 setTimeout(()=>location.assign(link.href),360);
});
const warm=()=>{fill('sitios');fill('tiendas')};
if('requestIdleCallback' in window)requestIdleCallback(warm,{timeout:1400});else setTimeout(warm,600);
