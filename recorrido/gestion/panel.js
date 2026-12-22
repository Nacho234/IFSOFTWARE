'use strict';
const $=s=>document.querySelector(s);
const {products}=tienda;
const labels=['Pendiente','En preparación','Listo','Entregado'];
const {key,storeKey,read,relative,amount,localSale,snapshot,transaction}=SurcoStock;
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ar=n=>'$ '+Number(n).toLocaleString('es-AR');
const dateName=(t,long=false)=>new Date(t).toLocaleDateString('es-AR',long?{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}:{day:'2-digit',month:'short'});
const totalOf=(entries,field)=>entries.reduce((a,r)=>a+r[field],0);
const findProduct=id=>products.find(p=>p.id===id);
const image=p=>`<img src="../surco/${p.id}.webp" alt="">`;
const isActive=o=>statusOf(o)<3;
const statusOf=o=>state.status[o.id]??o.initial??0;
const statusOptions=labels.map((s,i)=>`<option value="${i}">${s}</option>`).join('');
const dialog=$('dialog');
$('#status').insertAdjacentHTML('beforeend',statusOptions);
const stored=read(key);
const state=stored||{status:{},manual:[],moves:{},base:new Date().toISOString()};
function save(){
  try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}
}
if(!stored)save();
// El historial de ejemplo se fija al abrir el panel por primera vez.
const examples=SurcoStock.examples(state.base);
let orders,section,toastTimer,inventoryState;
const stock=id=>inventoryState.available(id);
let exportRows=[],curveMode=false;
function refresh(){
 inventoryState=snapshot(state);
 orders=[...inventoryState.sales,...examples].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
 if(dialog.open && $('#art'))$('#art').onchange();
 $('#badge').textContent=orders.filter(isActive).length;
 $('#stages').hidden=section==='inventario';
 if(section!=='inventario')stages();
 if(section==='resumen')report();
 if(section==='inventario')inventory();else table();
}
function report(){
 const duration=Number($('#period').value);
 const days=Array.from({length:duration},(_,i)=>{
   const date=relative(Date.now(),duration-i-1), entries=orders.filter(o=>new Date(o.date).toDateString()===date.toDateString());
   return {date,entries,total:totalOf(entries,'total')};
 });
 const rows=days.flatMap(d=>d.entries);
 exportRows=rows;
 const sum=totalOf(days,'total'), peak=Math.max(1,...days.map(d=>d.total));
 $('#money').textContent=ar(sum);
 $('#stats').textContent=rows.length+' pedidos · '+ar(Math.round(sum/(rows.length||1)))+' por pedido';
 $('#chart').innerHTML=days.map(({date,total})=>{
   const suffix=duration===7?date.toLocaleDateString('es-AR',{weekday:'short'}).slice(0,3):date.getDate();
   return `<button type="button" aria-label="${dateName(date)}, ${ar(total)}" style="--height:${Math.max(2,total/peak*78)}%"><em>${ar(total)}</em><span class="bar"></span><small>${suffix}</small></button>`;
 }).join('');
 if(curveMode){
   const path=days.map(({total},i)=>[(i+.5)*1000/duration,99-total*95/peak]);
   const points=path.map(([x,y],i)=>i===0?'M'+x+' '+y:'C'+(x-500/duration)+' '+path[i-1][1]+' '+(x-500/duration)+' '+y+' '+x+' '+y).join(' ');
   $('#chart').insertAdjacentHTML('afterbegin',`<svg id="trend" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bbec9c" stop-opacity=".35"/><stop offset="1" stop-color="#bbec9c" stop-opacity=".01"/></linearGradient></defs><path fill="url(#fade)" stroke="none" d="${points}V100H${path[0][0]}Z"/><path fill="none" d="${points}" stroke="#c7fda8" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`);
 }
 $('#chart').classList.toggle('curve',curveMode);
 const best=products.map(p=>({...p,sold:amount(rows,p.id)})).sort((a,b)=>b.sold-a.sold).slice(0,4);
 $('#top').innerHTML=best.map(p=>`<div class="product">${image(p)}<div>${p.name}<div class="buyers">${p.type}</div></div><span>${p.sold} u.</span></div>`).join('');
}
const header=t=>`<div class="row labels">${t.map(s=>'<span>'+s+'</span>').join('')}</div>`;
function table(){
 const query=$('#query').value.toLocaleLowerCase().trim(), filter=$('#status').value;
 const visible=section==='resumen'?orders.slice(0,4):orders.filter(o=>
   (filter===''||Number(filter)===statusOf(o)) && [o.id,...o.items.map(item=>item.name)].join(' ').toLowerCase().includes(query));
 $('#visibleCount').hidden=section!=='pedidos';
 if(section==='pedidos'){
   exportRows=visible;
   $('#visibleCount').textContent=visible.length+' '+(visible.length===1?'pedido':'pedidos')+' · '+ar(totalOf(visible,'total'));
 }
 $('#orderList').innerHTML=visible.length?header(['Pedido','Entrega','Fecha','Estado','Importe',''])+visible.map(o=>{
  const status=statusOf(o);
  return `<button class="row" data-order="${escapeHTML(o.id)}"><b>${escapeHTML(o.id)}</b><span>${escapeHTML(o.delivery)}</span><span>${dateName(o.date)}</span><span class="pill s${status}">${labels[status]}</span><span>${ar(o.total)}</span><span>›</span></button>`;
 }).join(''):'No encontramos pedidos con esos filtros.';
}
function inventory(){
 $('#stock').innerHTML=header(['Producto','Categoría','Precio','Stock',''])+products.map(p=>`<button class="row" data-id="${p.id}"><div class="product">${image(p)}${p.name}</div><span>${p.type}</span><span>${ar(p.price)}</span><span class="${stock(p.id)<10?'low':''}">${stock(p.id)} u.</span><span>Ajustar ↗</span></button>`).join('');
}
function modal(title,body,submit,callback){
 $('#title').textContent=title;
 $('#content').innerHTML=`<form>${body}<button type="submit" class="primary">${submit}</button></form>`;
 $('dialog form').onsubmit=e=>{
   e.preventDefault();
   transaction(()=>{
     if(!dialog.open||!e.target.isConnected)return;
     Object.assign(state,read(key));
     inventoryState=snapshot(state);
     const message=callback();
     if(!message)return;
     dialog.close();
     const ok=save();refresh();
     clearTimeout(toastTimer);
     $('#toast').textContent=ok?message:'Cambio temporal. El almacenamiento está bloqueado.';
     toastTimer=setTimeout(()=>$('#toast').textContent='',2900);
   });
 };
 dialog.showModal();
}
const pair=(a,b)=>`<div class="pair"><span>${a}</span><b>${b}</b></div>`;
function viewOrder(id){
 const o=orders.find(o=>o.id===id);
 modal('Pedido '+id,`<p>${dateName(o.date,true)} · ${escapeHTML(o.delivery)}</p>`+
 o.items.map(t=>`<div class="item">${image(findProduct(t.id))}${t.qty} × ${escapeHTML(t.name)}<span>${ar(t.qty*t.price)}</span></div>`).join('')+
 '<hr>'+pair('Subtotal',ar(o.subtotal))+(o.discount?pair('Descuento','− '+ar(o.discount)):'')+pair('Envío',ar(o.shipping))+pair('Total',ar(o.total))+pair('Pago',escapeHTML(o.payment))+
 '<hr><label>Estado del pedido<select id="change">'+statusOptions+'</select></label>','Guardar estado',()=>{
   state.status[id]=+$('#change').value;return 'Estado actualizado';
 });
 $('#change').value=statusOf(o);
}
function adjust(id){
 const p=findProduct(id);
 modal('Ajustar inventario',`<div class="item">${image(p)}${p.name}<span>${stock(id)} u.</span></div><label>Unidades disponibles<input type="number" id="units" required min="0" max="9999" step="1" value="${Math.max(0,stock(id))}"></label>`,'Actualizar stock',()=>{
   state.moves[id]=(state.moves[id]||0)+Number($('#units').value)-inventoryState.net(id);
   return 'Inventario actualizado';
 });
}
function newOrder(){
 const select=products.filter(p=>stock(p.id)>0).map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
 if(!select){location.hash='inventario';return}
 modal('Nuevo pedido',`<p>Venta en el local de Tigre · Efectivo</p><label>Producto<select id="art">${select}</select></label><label>Cantidad<input type="number" min="1" id="qty" step="1" required value="1"></label><hr><div id="amount"></div>`,'Crear pedido',()=>{
   calc();
   if(!$('#qty').reportValidity())return;
   const id='TG-'+Date.now().toString(36).slice(-6).toUpperCase();
   state.manual.unshift(localSale(id,findProduct(+$('#art').value),+$('#qty').value,new Date().toISOString()));
   $('#query').value=$('#status').value='';
   return 'Pedido '+id+' creado';
 });
 function calc(){
   const p=findProduct(+$('#art').value);
   $('#qty').max=stock(p.id);
   $('#qty').setCustomValidity(stock(p.id)?'':'Producto agotado. Elegí otro o ajustá el inventario.');
   $('#amount').innerHTML=pair('Disponibles',stock(p.id)+' u.')+pair('Total',ar(Math.max(0,p.price*Number($('#qty').value))));
 }
 $('#qty').oninput=$('#art').onchange=calc;calc();
}
function page(){
 const links=[...document.querySelectorAll('nav a')];
 const current=links.find(a=>a.hash===location.hash)||links[0];
 section=current.hash.slice(1);
 links.forEach(l=>l===current?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
 $('h1').textContent=({resumen:'Resumen',pedidos:'Pedidos',inventario:'Inventario'})[section];
 $('#stock').hidden=section!=='inventario';
 $('#orders').hidden=section==='inventario';
 $('#overview').hidden=$('#recent').hidden=section!=='resumen';
 $('#filters').hidden=section!=='pedidos';
 $('#action').textContent=section==='inventario'?'Ver tienda ↗':'+ Nuevo pedido';
 $('#action').onclick=section==='inventario'?()=>location.href='../surco/index.html':newOrder;
 refresh();scrollTo(0,0);
}
function stages(){
 const paths=['M12 7v5l4 2M12 2a10 10 0 1 0 .1 0Z','M3 7l9-5 9 5v10l-9 5-9-5zM12 22V12l9-5M12 12 3 7M7 5l9 5','M5 9h14l1 12H4ZM8 9V7a4 4 0 0 1 8 0v2M9 15l2 2 4-4','M3 12l5 5L20 6M13 17l8-8'];
 $('#stages').innerHTML=labels.map((label,i)=>{
  const n=orders.filter(o=>statusOf(o)===i).length;
  return `<button data-stage="${i}" class="stage" aria-pressed="${section==='pedidos'&&$('#status').value===String(i)}"><span class="flag s${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[i]}"/></svg></span><span>${label}<b>${n}</b></span><span aria-hidden="true">↗</span></button>`;
 }).join('');
}
$('#stages').onclick=e=>{
 const b=e.target.closest('[data-stage]');if(!b)return;
 $('#query').value='';
 $('#status').value=b.getAttribute('aria-pressed')==='true'?'':b.dataset.stage;
 if(section==='pedidos'){table();stages()}else location.hash='pedidos';
};
$('#download').onclick=()=>{
 const report=section==='inventario'?
  [['Producto','Categoría','Stock','Precio (ARS)'],...products.map(p=>[p.name,p.type,stock(p.id),p.price])]:
  [['Pedido','Fecha','Estado','Entrega','Pago','Total (ARS)'],...exportRows.map(o=>[o.id,new Date(o.date).toLocaleString('es-AR'),labels[statusOf(o)],o.delivery,o.payment,o.total])];
 const rows=report.map(row=>row.map(v=>'"'+String(v).replace(/^(?=[=+@-])/,"'").replaceAll('"','""')+'"').join(';'));
 const url=URL.createObjectURL(new Blob(['\ufeff',rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='Surco-'+section+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
};
$('#period').onchange=report;
for (const btn of document.querySelectorAll('.chartTools button'))btn.onclick=()=>{
 curveMode=btn.id==='lineMode';
 $('#columnsMode').setAttribute('aria-pressed',!curveMode);$('#lineMode').setAttribute('aria-pressed',curveMode);
 report();
};
$('#status').onchange=$('#query').oninput=()=>{table();stages()};
$('#orderList').onclick=e=>{const btn=e.target.closest('[data-order]');if(btn)viewOrder(btn.dataset.order)};
$('#stock').onclick=e=>{const btn=e.target.closest('[data-id]');if(btn)adjust(+btn.dataset.id)};
$('.close').onclick=()=>dialog.close();
addEventListener('hashchange',page);
addEventListener('storage',e=>{if(e.key===key)Object.assign(state,read(key));if(e.key===key||e.key===storeKey)refresh()});
addEventListener('pageshow',e=>{if(e.persisted){Object.assign(state,read(key));refresh()}});
page();
