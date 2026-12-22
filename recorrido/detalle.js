(()=>{
 const money=v=>'$ '+Math.round(v).toLocaleString('es-AR');
 const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const pulse=el=>{if(motion)el.animate([{opacity:.08,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})};
 if(isKiri){
   const steps=[
    ['Sashimi','Atún, pesca blanca y shiso. El primer corte llega frío, sin arroz, con una gota de ponzu.','4.webp','Sashimi de atún y pesca blanca'],
    ['Nigiri','El arroz se moldea tibio, apenas antes de servir. El atún lleva una pincelada de soja y ciboulette.','1.webp','Nigiri de atún'],
    ['El corte','Entre piezas, el chef va cambiando el ángulo y la presión del cuchillo para seguir la veta del pescado.','2.webp','El chef cortando atún'],
    ['La barra','El último bocado se toma con calma. Té tostado y una sobremesa en la barra iluminada.','3.webp','Sala con doce lugares']
   ];
   let idx=0;
   const setStep=n=>{
     idx=(n+steps.length)%steps.length;
     const [name,text,image,alt]=steps[idx];
     $('#courseNo').textContent='0'+(idx+1);
     $('#courseName').textContent=name;
     $('#courseInfo').textContent=text;
     const pic=$('.tasteWide img');
     pic.src=image;pic.alt=alt;
     if(motion)pic.animate([{opacity:.35,scale:1.06},{opacity:1,scale:1}],{duration:1050,easing:'cubic-bezier(.25,.8,.22,1)'});
     pulse($('#courseName'));pulse($('#courseInfo'));
     all('.courseSlips button').forEach((b,i)=>b.setAttribute('aria-pressed',i===idx));
     $('#pips').style.setProperty('--step',idx);
   };
   all('.courseSlips button').forEach((b,i)=>b.onclick=()=>setStep(i));
   all('.stepSet button').forEach((b,i)=>b.onclick=()=>setStep(idx+(i?1:-1)));
   setStep(0);
   let start;
   $('#pases').addEventListener('touchstart',ev=>start=ev.touches[0],{passive:true});
   $('#pases').addEventListener('touchend',ev=>{
     const end=ev.changedTouches[0],dx=start.clientX-end.clientX;
     if(Math.abs(dx)>Math.max(45,Math.abs(start.clientY-end.clientY)))setStep(idx+Math.sign(dx));
   });
   window.refreshEstimate=()=>$('#planEstimate').textContent='Menú para '+qty.options[qty.selectedIndex].text+' · '+money((+qty.value)*($('#plan').selectedIndex?112000:89000));
   qty.onchange=$('#plan').onchange=window.refreshEstimate;
   new MutationObserver(()=>{
     const i=Number($('.slideCtrl span').textContent)-1;
     $('.heroText h1').textContent=['Omakase','Sashimi','La barra'][i];
     $('.heroText p').textContent=['12 lugares por noche en Palermo.','La selección de pesca del día.','Dos turnos, a las 20 y a las 22.'][i];
     pulse($('.heroText h1'));
   }).observe($('.slideCtrl span'),{childList:true});
   return;
 }
 const items=window.food.flat(), cartKey='brasa-comanda-v2';
 const points=['Jugoso','A punto','Cocido'];
 let cut=1,cart={};
 try{const prev=JSON.parse(localStorage.getItem(cartKey));if(prev)for(const [k,v] of Object.entries(prev))if(/^([0-9]|10|11)-[0-2]$/.test(k)&&Number.isInteger(v)&&v>0&&v<=30)cart[k]=v}catch{}
 const total=()=>Object.entries(cart).reduce((v,[k,num])=>v+items[parseInt(k)][2]*num,0);
 const count=()=>Object.values(cart).reduce((s,v)=>s+v,0);
 const target=$('#ticket');
 function update(focus){
   const n=count();
   $('#num').textContent=n;$('#price').textContent=n?money(total())+' ↗':'Ver detalle ↗';
   $('#orderDetails').innerHTML=n?Object.entries(cart).map(([key,num])=>{
     const i=parseInt(key),[name,,price]=items[i],pt=points[key.split('-')[1]];
     return `<div class="dishLine"><div>${name}${i===4?' · '+pt:''}</div><div><button data-change="-1" data-id="${key}" aria-label="Quitar una unidad de ${name}">−</button>${num}<button data-change="1" data-id="${key}" aria-label="Agregar una unidad de ${name}" ${num===30?'disabled':''}>+</button></div><span>${money(num*price)}</span></div>`;
   }).join(''):'<p>Sumá platos con el + de la carta para calcular el total de la mesa.</p>';
   $('#orderTotal').textContent='Total de la mesa   '+money(total());
   $('#share').textContent=money(total()/+$('#people').value)+' por persona';
   $('#share').hidden=$('#orderTotal').hidden=!n;
   if(focus)($('#orderDetails button[data-id="'+focus.id+'"][data-change="'+focus.change+'"]:not(:disabled)')||$('.closeTicket')).focus({preventScroll:true});
 }
 function add(k,delta,focus){
   const v=(cart[k]||0)+delta;if(v>30)return;
   if(v<1)delete cart[k];else cart[k]=v;
   try{localStorage.setItem(cartKey,JSON.stringify(cart))}catch{}
   update(focus);
   pulse($('#num'));
 }
 function initMenu(){
   const i=+$('#dishes').dataset.group;
   const img=$('.foodphoto img');
   const src=['entradas.webp','4.webp','guarniciones.webp','postres.webp'][i];
   const name=['Empanadas de vacío','Ojo de bife','Vegetales al rescoldo','Flan con dulce de leche'][i];
   if(img.getAttribute('src')!==src){
      img.src=src;
      if(motion)img.animate([{opacity:.25,scale:1.07},{opacity:1,scale:1}],{duration:740,easing:'ease-out'});
   }
   img.alt=name;$('#foodnumber').textContent='0'+(i+1);$('#foodname').textContent=name;
   all('#dishes article').forEach((article,j)=>{
     const button=document.createElement('button'),key=i*3+j;
     button.className='sum';button.textContent='+';button.setAttribute('aria-label','Agregar '+items[key][0]);
     button.onclick=()=>{
       const k=key+'-'+(key===4?cut:0);
       if(cart[k]===30){target.showModal();return}
       add(k,1);button.textContent='✓';setTimeout(()=>button.textContent='+',750);
     };
     article.append(button);
   });
 }
 new MutationObserver(initMenu).observe($('#dishes'),{childList:true});initMenu();
 $('.ticketBtn').onclick=()=>target.showModal();
 $('.closeTicket').onclick=()=>target.close();
 $('#orderDetails').onclick=e=>{const btn=e.target.closest('button');if(btn)add(btn.dataset.id,+btn.dataset.change,btn.dataset)};
 $('#people').onchange=()=>update();
 $('#makeBooking').onclick=()=>{
    target.close();showBooking();
    if(!saved)qty.value=$('#people').value;
 };
 function setPoint(i){
   cut=i;
   $('.gauge').style.setProperty('--spot',i);
   $('#pointinfo').textContent=['Rojo en el centro, con la superficie bien sellada.','Centro rosado, costra bien dorada y jugo en cada corte.','Cocción pareja hasta el centro, firme al corte.'][i];
   all('.points button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
   pulse($('#pointinfo'));
 }
 all('.points button').forEach((b,i)=>b.onclick=()=>setPoint(i));setPoint(cut);
 $('.pairCut').onclick=()=>{add('4-'+cut,1);target.showModal()};
 if(motion){
    for(let i=0;i<18;i++){
      const ember=document.createElement('i');
      ember.style.cssText='left:'+(Math.random()*82+14)+'%;bottom:'+(Math.random()*45)+'%;animation-delay:-'+Math.random()*7+'s;animation-duration:'+(Math.random()*3+4)+'s';
      $('#heat').append(ember);
    }
 }
 update();
})();
