(()=>{
 'use strict';
 const root=document.querySelector('#pantallas');
 const media=matchMedia('(prefers-reduced-motion:reduce)');
 const texture=document.getElementById('mf-reference');
 const views=[...root.querySelectorAll('.md-viewport')].map((el,i)=>{
   const canvas=el.querySelector('.mf-model'),device=el.closest('.n1-machine');
   return {canvas,device,i,draw:null,x:0,y:0,tx:0,ty:0,visible:false};
 });
 const touch=matchMedia('(pointer:coarse), (hover:none) and (any-pointer:coarse)');
 let mouse=null;
 // Un puntero para toda la ventana. Cada flor lo mira desde su propio centro.
 const passive={passive:true,capture:true};
 window.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch'){mouse=null;return}
   if(!media.matches&&e.isPrimary&&!e.buttons)mouse={x:e.clientX,y:e.clientY};
 },passive);
 window.addEventListener('pointerout',e=>{if(!e.relatedTarget)mouse=null},passive);
 window.addEventListener('pointercancel',()=>{mouse=null},passive);
 window.addEventListener('blur',()=>{mouse=null});

 // El sensor solo se escucha con la sección visible. La primera lectura es la posición neutra.
 const orientation=window.isSecureContext&&window.DeviceOrientationEvent;
 const needsTap=typeof orientation?.requestPermission==='function';
 const prompt=root.querySelector('.mf-tilt');
 const rad=Math.PI/180;
 let allowed=!needsTap,denied=false,listening=false,base=null,sensorX=0,sensorY=0;
 function center(){base=null;sensorX=sensorY=0}
 function sense(e){
   if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
   const heading=window.screen?.orientation?.angle??window.orientation??0;
   const b=e.beta*rad,g=e.gamma*rad;
   // Proyectar la gravedad evita los saltos de los ángulos de Euler al girar el teléfono.
   const gx=Math.sin(g)*Math.cos(b),gy=Math.sin(b),gz=Math.cos(g)*Math.cos(b);
   if(!base||base.heading!==heading){
     base={gx,gy,gz,heading};sensorX=sensorY=0;return;
   }
   const dx=gx-base.gx;
   const dy=gy*base.gz-gz*base.gy;
   const c=Math.cos(heading*rad),s=Math.sin(heading*rad);
   const k=Math.sqrt(.072+dx*dx+dy*dy);
   sensorX=(dx*c+dy*s)/k;sensorY=(dy*c-dx*s)/k;
 }
 function sensors(){
   const available=!!orientation&&touch.matches&&!media.matches&&!denied;
   prompt.hidden=!(available&&!allowed&&needsTap);
   const needed=available&&allowed&&!document.hidden&&views.some(v=>v.visible&&!v.device.inert);
   if(needed===listening)return;
   listening=needed;center();
   if(needed)window.addEventListener('deviceorientation',sense,{passive:true});
   else window.removeEventListener('deviceorientation',sense);
 }
 prompt.addEventListener('click',async()=>{
   if(allowed||denied||!needsTap||prompt.disabled)return;
   prompt.disabled=true;
   try{allowed=(await orientation.requestPermission())==='granted'}catch{allowed=false}
   denied=!allowed;sensors();
 });
 window.screen?.orientation?.addEventListener?.('change',center);
 function aim(v){
   if(mouse){
     const b=v.canvas.getBoundingClientRect();
     const dx=mouse.x-b.left-b.width/2,dy=mouse.y-b.top-b.height/2;
     const k=Math.hypot(dx,dy,.45*b.width)||1;
     v.tx=dx/k;v.ty=dy/k;
   }else if(touch.matches){
     const tilt=base ? .87 : 0,auto=base ? .32 : 1;
     v.tx=auto*.67*Math.sin(.82*time)+tilt*sensorX;
     v.ty=auto*.51*Math.sin(1.12*time+.69)+tilt*sensorY;
   }else v.tx=v.ty=0;
 }
 let frame=0,last=0,time=0;
 function request(){
   if(!frame&&!document.hidden&&texture.complete&&texture.naturalWidth&&views.some(v=>v.visible&&!v.device.inert))frame=requestAnimationFrame(step);
 }
 function step(now){
   frame=0;
   if(document.hidden)return;
   const dt=last?Math.min((now-last)*.001,.075):0;
   const still=media.matches;
   let running=false;
   if(!still)time+=dt;
   for(const v of views){
     if(!v.visible||v.device.inert)continue;
     if(!v.draw){
       v.draw=window.crearFlor(v.canvas,texture);
       size(v);
     }
     aim(v);
     const ease=1-Math.exp(-dt*(mouse?9:6.75));
     v.x+=(v.tx-v.x)*ease;v.y+=(v.ty-v.y)*ease;
     v.draw(still?0:v.x,still?0:v.y,still?null:time);
     running=!still;
   }
   last=running?now:0;
   if(running)request();
 }
 function size(v){
   const factor=Math.min(2.5,Math.max(v.i?2.1:1.65,devicePixelRatio||1));
   const side=Math.max(210,Math.min(Math.round(v.canvas.clientWidth*factor),v.draw?.accelerated?960:478));
   if(side!==v.canvas.width)v.canvas.width=v.canvas.height=side;
 }
 function refresh(){
   last=0;
   if(document.hidden||media.matches)mouse=null;
   for(const v of views){
     v.device.inert=root.dataset.format===String(2-v.i);
     if(v.device.inert||!v.visible||document.hidden||media.matches)v.x=v.y=v.tx=v.ty=0;
     if(v.draw&&v.visible)size(v);
   }
   sensors();request();
 }
 for(const v of views){
   new IntersectionObserver(entries=>{v.visible=entries.at(-1).isIntersecting;refresh()}).observe(v.canvas);
   new ResizeObserver(refresh).observe(v.canvas);
 }
 new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-format','hidden']});
 document.addEventListener('visibilitychange',refresh);
 media.addEventListener('change',refresh);
 touch.addEventListener('change',refresh);
 texture.addEventListener('load',refresh,{once:true});
 refresh();
})();
