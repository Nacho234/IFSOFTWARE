(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const box=$('#pantallas'),toggle=$('#switch-section');
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 const preview=document.documentElement.classList.contains('proof');
 const brief=$('#brief');
 function compare(){
   const hide=!box.hidden,before=box.getBoundingClientRect(),hit=before.top<innerHeight*.6&&before.bottom>innerHeight*.2;
   const shouldRefocus=box.contains(document.activeElement);
   const below=$('#pagos');
   const onNext=!hide&&Math.abs(below.getBoundingClientRect().top)<innerHeight*.25;
   const top=below.getBoundingClientRect().top;
   box.hidden=hide;
   toggle.setAttribute('aria-checked',String(!hide));
   const dest=hide?below:box;
   if((hide&&hit)||onNext){
     dest.scrollIntoView({block:'start',behavior:'instant'});
     if(shouldRefocus)dest.querySelector('button[aria-pressed=true]').focus({preventScroll:true});
     if(location.hash==='#pantallas'||location.hash==='#pagos')history.replaceState(null,'','#'+dest.id);
   }else if(top<=0){
     scrollBy({top:below.getBoundingClientRect().top-top,behavior:'instant'});
   }
 }
 toggle.onclick=compare;
 document.addEventListener('keydown',e=>{
   if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||e.defaultPrevented||brief.open||e.target.closest('textarea,input,select,[contenteditable]'))return;
   if(e.key.toLowerCase()==='p'){e.preventDefault();compare()}
 });
 function swipe(art,selector){
   const holder=$(art),buttons=Array.from(document.querySelectorAll(selector));
   let start=null;
   holder.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0)return;
     start=[e.clientX,e.clientY,e.pointerId];
     holder.setPointerCapture(e.pointerId);
   });
   holder.addEventListener('pointercancel',()=>start=null);
   holder.addEventListener('lostpointercapture',()=>start=null);
   holder.addEventListener('pointerup',e=>{
     if(!start||start[2]!==e.pointerId)return;
     const x=e.clientX-start[0],y=e.clientY-start[1];start=null;
     const index=buttons.findIndex(btn=>btn.getAttribute('aria-pressed')==='true');
     if(Math.abs(x)>Math.max(27,Math.abs(y)*1.3))buttons[(index+(x<0?1:-1)+buttons.length)%buttons.length].click();
   });
 }
 swipe('.n3-art','.n3-ways button');
 if(preview)return;
 // El estado de visibilidad controla las capas de los dispositivos incluso
 // cuando el visitante prefiere ver las secciones sin animaciones.
 const visible=new IntersectionObserver(entries=>{
   for(const item of entries)item.target.classList.toggle('in-frame',item.isIntersecting);
 });
 document.querySelectorAll('.noir').forEach(section=>visible.observe(section));
 if(motion.matches||!Element.prototype.animate)return;

 const pending=new Map(),running=new Set();
 const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
     if(!isIntersecting)continue;
     observer.unobserve(target);
     pending.get(target)?.(target);
     pending.delete(target);
   }
 });
 // Observar cada pieza en su posición real. Por ejemplo, en móvil las
 // partículas aparecen antes de las filas de servicios, en escritorio al lado.
 function once(selector,start){
   document.querySelectorAll(selector).forEach((el,i)=>{
     pending.set(el,target=>start(target,i));
     observer.observe(el);
   });
 }
 function appear(el,from,delay=0,duration=950){
   if(!el)return;
   // El destino queda a cargo del CSS, incluido el estado actual del control.
   const a=el.animate([from,{}],{
     easing:'cubic-bezier(.18,.7,.22,1)',duration,delay,fill:'backwards'
   });
   running.add(a);
   a.onfinish=a.oncancel=()=>running.delete(a);
 }
 const lift=(el,delay=0,amount='16px')=>appear(el,{opacity:.15,translate:'0 '+amount},delay);
 const row=(root,selector)=>root.querySelectorAll(selector).forEach((el,i)=>lift(el,45+i*65,'11px'));
 function arrivals(){
   once('.labHead .micro, .projectHead .micro, .n-kicker, #contacto > .micro',el=>
     appear(el,{opacity:.2,translate:'-12px 0'},0,800));
   once('.labHead p',el=>lift(el,65,'1em'));
   once('.kinetic',el=>appear(el,{opacity:.2,scale:'.91',translate:'0 3%'},20,1360));
   once('.svcRow',(el,i)=>lift(el,i*60,'18px'));

   // #proj y las letras de Hablemos ya tienen sus propias entradas en noir.js.
   once('.watchDesc',el=>{
     lift(el.querySelector('.edition'));
     lift(el.querySelector('#watchCopy'),85,'20px');
   });
   once('.showcase',el=>appear(el,{opacity:.3,translate:'0 4%',scale:'.94'},0,1440));
   once('.deck',el=>row(el,'button'));
   once('.unofficial',el=>appear(el,{opacity:0},145));

   once('.noir h2',title=>{
     appear(title,{opacity:.15,translate:'0 .34em',clipPath:'inset(0 -10% 86%)'},45,1050);
     lift(title.querySelector('em'),145,'.15em');
   });
   once('.n1-copy p, .n3-note',el=>lift(el,95));
   once('.n1-choice, .n3-ways',el=>row(el,'button'));
   once('.n1-stage',stage=>{
     appear(stage.querySelector('.n1-notebook'),{opacity:.28,translate:'3% 10%',rotate:'-3deg'},40,1260);
     appear(stage.querySelector('.n1-phone'),{opacity:.2,translate:'15% 17%',rotate:'6deg'},175,1340);
   });
   once('.n1-scale',el=>appear(el,{clipPath:'inset(0 46%)'},40,1060));
   once('.n3-art',art=>{
     art.querySelectorAll('.n3-slab').forEach((el,i)=>{
       appear(el,{opacity:.2,translate:(1-i)*7+'% '+(26-i*6)+'%',rotate:(2-i)*12+'deg'},45+i*75,1200);
       appear(el.querySelector('.n3-shine'),{backgroundPosition:'135% 0'},120+i*95,1320);
     });
   });
   once('.n5-art',el=>appear(el,{opacity:.3,scale:'.88',rotate:'-8deg'},0,1340));
   once('.n5-item',(el,i)=>lift(el,Math.min(i,4)*48,'17px'));
   once('#start',el=>appear(el,{opacity:.2,translate:'0 17px',scale:'.96'},85));
   once('body > footer',el=>row(el,'a'));
 }
 motion.addEventListener('change',()=>{
   observer.disconnect();
   pending.clear();
   for(const a of running)a.cancel();
   running.clear();
 },{once:true});
 if(document.documentElement.classList.contains('if-loading')){
   window.addEventListener('if:reveal',()=>{if(!motion.matches)arrivals()},{once:true});
 }else arrivals();
})();
