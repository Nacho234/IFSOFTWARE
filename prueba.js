(()=>{
 'use strict';
 const $=s=>document.querySelector(s);
 const box=$('#pantallas'),toggle=$('#switch-section'),link=$('#menu a[href="#pantallas"]');
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 const preview=document.documentElement.classList.contains('proof');
 const brief=$('#brief');
 function compare(){
   const hide=!box.hidden,before=box.getBoundingClientRect(),hit=before.top<innerHeight*.6&&before.bottom>innerHeight*.2;
   const shouldRefocus=box.contains(document.activeElement);
   const below=$('#pagos');
   const onNext=!hide&&Math.abs(below.getBoundingClientRect().top)<innerHeight*.25;
   const top=below.getBoundingClientRect().top;
   box.hidden=link.hidden=hide;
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
 const seen=new WeakSet();
 const ease='cubic-bezier(.17,.83,.22,1)';
 const appear=(element,properties,delay=0,duration=910)=>{
   if(!element||motion.matches)return;
   const end={opacity:1};
   for(const name of Object.keys(properties))if(name!=='opacity')end[name]=name==='clipPath'?'inset(-15% -14%)':getComputedStyle(element)[name];
   element.animate([{opacity:0,...properties},end],{duration,easing:ease,delay,fill:'backwards'});
 };
 function enter(s){
   const find=q=>s.querySelector(q);
   appear(find('.n-kicker'),{translate:'-13px 0'},10,710);
   appear(find('h2'),{translate:'0 .42em',clipPath:'inset(-12% -10% 100%)'},75,985);
   appear(find('h2 em'),{translate:'0 .2em'},212,710);
   if(s===box){
     appear(find('.n1-copy p'),{translate:'0 1em'},145);
     appear(find('.n1-choice'),{translate:'0 1em'},180);
     appear(find('.n1-notebook'),{translate:'3% 12%',rotate:'-4deg'},120,1180);
     appear(find('.n1-phone'),{translate:'18% 21%',rotate:'7deg'},238,1240);
     appear(find('.n1-scale'),{clipPath:'inset(0 45%)'},285,1060);
   }
   if(s.id==='pagos'){
     appear(find('.n3-note'),{translate:'0 1em'},105);
     [...s.querySelectorAll('.n3-slab')].forEach((el,k)=>{
       appear(el,{translate:(k-1)*-8+'% '+(37-k*8)+'%',rotate:(2-k)*16+'deg'},85+k*65,1180);
       const shine=el.querySelector('.n3-shine');
       if(!motion.matches)shine.animate([{backgroundPosition:'135% 0'},{backgroundPosition:getComputedStyle(shine).backgroundPosition}],{duration:1320,delay:132+k*90,easing:ease});
     });
     [...s.querySelectorAll('.n3-ways button')].forEach((b,i)=>appear(b,{translate:'0 14px'},160+i*58,840));
   }
   if(s.id==='preguntas'){
     appear(find('.n5-art'),{scale:'.89',rotate:'-8deg'},0,1190);
     [...s.querySelectorAll('.n5-item')].forEach((b,i)=>appear(b,{translate:'0 17px'},145+i*68,840));
   }
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(x=>{
   const s=x.target;
   s.classList.toggle('in-frame',x.isIntersecting);
   if(x.isIntersecting&&x.intersectionRatio>=.09&&!seen.has(s)){
     seen.add(s);enter(s);
   }
 }),{threshold:[0,.09]});
 document.querySelectorAll('.noir').forEach(section=>observer.observe(section));
})();
