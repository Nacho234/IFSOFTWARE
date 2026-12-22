(() => {
'use strict';
const $ = (query, node=document)=>node.querySelector(query);
const $$ = (query, node=document)=>[...node.querySelectorAll(query)];
const money = n=>'$ ' + n.toLocaleString('es-AR');
const icon = name=>`<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const button = (name,action,symbol,extra='')=>`<button class="tool" type="button" data-action="${action}" aria-label="${name}" ${extra}>${icon(symbol)}</button>`;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const {products, sizeCharts, id:brand, pickup, free} = tienda;
const clothing = !!sizeCharts;
const inventory = brand==='surco'?SurcoStock:null;
const list = $('.catalog'), filter = $('.tabs'), sort = $('.sort select');
const bag = $('.cartButton'), panel = $('#panel'), body = $('#panel-body'), title = $('#panel-title');
const product = id=>products.find(p=>p.id===Number(id));
const sizesFor = p=>sizeCharts?.[p.type]?.rows.map(r=>r[0]) || [''];
const cut = str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const sceneFor=id=>clothing?(id<3?'pista.webp':'bajos.webp'):([1,3,5].includes(id)?'../media/surco.webp':'noche.webp');
const focusFor=id=>(clothing?['','17% 43%','88% 50%','15% 51%','88% 22%','92% 99%','18% 0%']:['','28% 71%','52% 75%','85% 34%','17% 34%','54% 41%','88% 49%'])[id];
const matesFor=id=>products.filter(p=>p.id!==id&&sceneFor(p.id)===sceneFor(id));
let category='Todo';

function refreshList(){
  const visible = products.filter(p=>category==='Todo'||p.type===category);
  if(sort.value!=='all')visible.sort((a,b)=>sort.value==='up'?a.price-b.price:b.price-a.price);
  for(const b of $$('button',filter))b.setAttribute('aria-pressed',b.textContent===category);
  list.innerHTML = visible.map((p,i)=>`
   <button class="item" data-product="${p.id}" style="--i:${i}">
    <span class="art"><img src="${p.id}.webp" loading="lazy" width="500" height="500" alt="">
     <img class="context" loading="lazy" src="${sceneFor(p.id)}" style="--focus:${focusFor(p.id)}" alt="">
     ${clothing?`<small class="micro">M—0${p.id}</small>`:''}
    </span>
    <span class="item-copy"><strong>${p.name}</strong><span>${p.color}</span></span>
    <span class="price">${money(p.price)}</span>
    <span class="plus">${icon('plus')}</span>
   </button>`).join('');
  $('#live').textContent=visible.length+' '+(visible.length===1?'producto':'productos');
  updateAvailability();
}

filter.innerHTML=['Todo', ...new Set(products.map(p=>p.type))]
  .map(c=>`<button type="button">${c}</button>`).join('');
filter.addEventListener('click',e=>{
  if(!e.target.matches('button'))return;
  category=e.target.textContent;
  refreshList();
});
sort.addEventListener('change',refreshList);
refreshList();

function sizeTable(type) {
  const chart=sizeCharts[type];
  return `<table aria-label="Medidas de ${type.toLowerCase()} en centímetros">
   <thead><tr><th>Talle</th><th>A · ${chart.width}</th><th>B · ${chart.height}</th></tr></thead>
   <tbody>${chart.rows.map(([size,w,h])=>`<tr><th scope="row">${size}</th><td>${w} cm</td><td>${h} cm</td></tr>`).join('')}</tbody>
  </table>`;
}
function setupSizeGuide(){
  const types=Object.keys(sizeCharts), bar=$('.garments');
  bar.innerHTML=types.map(type=>`<button type="button">${type}</button>`).join('');
  const plans={
    Remeras:'M215 57 138 82 50 201 127 244 140 223 140 378H400V223L413 244 490 201 402 82 325 57Q270 97 215 57Z M204 61Q270 144 336 61M138 82L140 223M402 82L400 223M140 362H400M59 189L133 229M481 189L407 229',
    Buzos:'M213 80Q206 17 270 14Q334 17 327 80L138 105 40 329 90 353 140 244 140 372H400V244L450 353 500 329 402 105 327 80Q270 119 213 80L138 105M213 80L252 131H288L327 80M255 133L255 186M285 133L285 181M140 347H400M197 326V300L225 263H315L343 300V326ZM138 105L140 244M402 105L400 244M50 307L100 331M440 331L490 307M270 14V99',
    Pantalones:'M171 24H369L394 389H287L270 164 253 389H146Z M169 48H371M149 369H254M286 369H393M203 48Q199 89 166 89M337 48Q341 89 374 89M270 48V163M285 48V110Q285 131 270 131M162 174H223V246H157M161 196H223M378 174H317V246H383M379 196H317'
  };
  function select(type) {
    for(const elem of $$('button',bar))elem.setAttribute('aria-pressed',elem.textContent===type);
    $('.scale').innerHTML=sizeTable(type);
    const pants=type==='Pantalones';
    const x=pants?170:140, y=pants?36:208;
    const top=pants?24:type==='Buzos'?80:57, bottom=pants?389:378;
    $('.garment .silhouette').innerHTML=`<path d="${plans[type]}"/>`;
    $('.garment .measure').innerHTML=`<path d="M${x} ${y}H${540-x} M523 ${top}V${bottom}"/>
      <path class="ticks" d="M${x} ${y-8}v16 M${540-x} ${y-8}v16 M515 ${top}h16 M515 ${bottom}h16"/>
      <text x="270" y="${pants?90:y+34}">A</text><text x="500" y="${(top+bottom)/2}">B</text>`;
  }
  select(types[0]);
  bar.addEventListener('click',e=>{if(e.target.matches('button'))select(e.target.textContent)});
  const tape=$('.ticker div');
  const copy='<span>Envíos a todo el país</span><span>3 cuotas sin interés</span><span>Retiro en Villa Crespo</span>';
  tape.innerHTML=copy.repeat(6);
}

function setupPair(){
  const pair=$('#pair');
  const mate=pair.elements.mate, termo=pair.elements.termo;
  for(const input of [mate,termo]){
    for(const p of products.filter(p=>p.type.toLowerCase()===input.name+'s')){
      input.add(new Option(p.name+' · '+money(p.price),p.id));
    }
  }
  const choices=()=>[product(mate.value),product(termo.value)];
  function update(){
    const total=choices().reduce((sum,p)=>sum+p.price,0);
    $('output',pair).innerHTML=`<del>${money(total)}</del> ${money(total*.9)}`;
  }
  update();
  pair.addEventListener('change',e=>{
    const p=product(e.target.value);
    const pic=$('[data-preview="'+e.target.name+'"]');
    pic.src=p.id+'.webp';pic.alt=p.name;
    if(!reduced.matches)pic.animate([{opacity:.15,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:430,easing:'ease-out'});
    update();
  });
  pair.addEventListener('submit',e=>{
    e.preventDefault();
    for(const p of choices())add(p.id,'',1);
    updateBadge(true);cart();
  });
}

// Only product IDs, sizes and counts are kept in the browser.
const storageKey='if:'+brand+':cart-v1';
let lines=[];
try{
  const data=JSON.parse(localStorage.getItem(storageKey));
  if(Array.isArray(data))for(const row of data){
    const p=product(row?.id);
    if(p && sizesFor(p).includes(row.size) && Number.isInteger(row.qty)&&row.qty>0 && row.qty<=99){
      add(p.id,row.size,row.qty);
    }
  }
}catch{}
function add(id,size,qty){
  const row=lines.find(r=>r.id===id&&r.size===size);
  if(row)row.qty=Math.min(99,row.qty+qty);
  else lines.push({id,size,qty});
}
function updateBadge(notify=false){
  const count=lines.reduce((n,r)=>n+r.qty,0);
  $('[data-count]').textContent=count;
  bag.setAttribute('aria-label',`Ver carrito, ${count} ${count===1?'producto':'productos'}`);
  if(notify)$('#live').textContent=`Carrito actualizado. ${count} ${count===1?'unidad':'unidades'}.`;
  try{localStorage.setItem(storageKey,JSON.stringify(lines))}catch{}
}
function updateAvailability(){
  if(!inventory)return;
  const {available}=inventory.snapshot();
  for(const card of $$('.item',list)){
    const p=product(card.dataset.product);
    $('.item-copy>span',card).textContent=available(p.id)?p.color:'Sin stock';
  }
}
function shortages(){
  if(!inventory)return [];
  const {available}=inventory.snapshot();
  return lines.filter(r=>r.qty>available(r.id)).map(r=>({name:product(r.id).name,left:available(r.id)}));
}
function correctCart(){
  const {available}=inventory.snapshot();
  for(const r of lines)r.qty=Math.min(r.qty,available(r.id));
  lines=lines.filter(r=>r.qty>0);
  updateBadge(true);cart();
}
function totals(){
  let subtotal=0;
  const groups={Mates:[],Termos:[]};
  for(const r of lines){
    const p=product(r.id);
    subtotal+=p.price*r.qty;
    if(groups[p.type])groups[p.type].push(...Array(r.qty).fill(p.price));
  }
  const pairs=Math.min(groups.Mates.length,groups.Termos.length);
  const discount=Object.values(groups).flatMap(values=>values.sort((a,b)=>b-a).slice(0,pairs)).reduce((n,v)=>n+v*.1,0);
  const sum=subtotal-discount;
  return {subtotal,discount,sum,shipping:sum>=free?0:8500};
}
function summary(delivery){
  const {subtotal,discount,sum,shipping}=totals();
  const showDelivery=delivery!==undefined;
  return `<div class="costs">
    ${discount||showDelivery?`<div><span>Subtotal</span><span>${money(subtotal)}</span></div>`:''}
    ${discount?`<div><span>Descuento por equipo</span><span>−${money(discount)}</span></div>`:''}
    ${showDelivery?`<div><span>${delivery?'Envío':'Retiro'}</span><span>${delivery&&shipping?money(shipping):'Sin cargo'}</span></div>`:''}
    <div class="total"><span>${showDelivery?'Total':'Total parcial'} <small>ARS</small></span><span>${money(sum+(delivery?shipping:0))}</span></div>
  </div>`;
}

function show(label,html,view,keep=false){
  const scroll=keep?body.scrollTop:0;
  title.textContent=label;
  body.innerHTML=html;
  panel.dataset.view=view;
  if(!panel.open)panel.showModal();
  body.scrollTop=scroll;
  if(!keep){
    title.focus({preventScroll:true});
    if(!reduced.matches)body.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'});
  }
}
panel.addEventListener('click',e=>{
  const box=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))panel.close();
  if(e.target.closest('a[href^="#"]'))panel.close();
});

function menu(){
  show('Menú',`<nav class="mobile-links">${$$('.links a').map(a=>`<a href="${a.getAttribute('href')}">${a.textContent}${icon('arrow')}</a>`).join('')}</nav>
    <a class="home-link" href="../index.html#tiendas">Volver a IFSOFTWARE ↗</a>`,'menu');
}
function search(){
  show('Buscar',`<input id="query" aria-label="Buscar en la tienda" type="search" placeholder="${clothing?'Remeras, buzos, cargo…':'Mates, termos, accesorios…'}" autocomplete="off">
    <div class="results"></div>`,'search');
  const input=$('#query');
  const update=()=>{
    const words=cut(input.value).replace(/\b(negr|blanc)[ao]s?\b/g,'$1o').split(/\s+/);
    const matches=(p,full=false)=>{
      const text=cut([p.name,p.type,p.color,full?p.desc:''].join(' '));
      return words.every(word=>text.includes(word));
    };
    let found=products.filter(p=>matches(p));
    if(!found.length)found=products.filter(p=>matches(p,true));
    $('.results').innerHTML=found.map(p=>`<button data-product="${p.id}"><img alt="" src="${p.id}.webp"><span><strong>${p.name}</strong><small>${money(p.price)}</small></span>${icon('arrow')}</button>`).join('')||'<p class="note">No encontramos ese producto. Probá con otro nombre o color.</p>';
  };
  input.addEventListener('input',update);
  input.focus();update();
}

function counter(quantity,idx=-1,maximum=99){
  return `<div class="counter" data-row="${idx}">
   ${button('Restar una unidad','decrement','minus',quantity===1?'disabled':'')}
   <output aria-label="Cantidad">${quantity}</output>
   ${button('Sumar una unidad','increment','plus',quantity>=Math.min(maximum,99)?'disabled':'')}
  </div>`;
}
function detail(id){
  const p=product(id);
  const available=inventory?.snapshot().available(p.id)??99;
  const hasSize=!!sizeCharts?.[p.type];
  show(p.name,`
   <div class="detail">
    <div class="spread">
     <button type="button" data-action="zoom" aria-label="Ampliar foto de ${p.name}" aria-pressed="false" style="--focus:${focusFor(id)}">
      <img class="scene" src="${sceneFor(id)}" style="object-position:${focusFor(id)}" alt="${p.name} en campaña">
      <img class="object" src="${id}.webp" alt="${p.name}, ${p.color}" hidden>
      <span>${icon('plus')}</span>
     </button>
     <div class="switch-shot">
      <button type="button" aria-pressed="true">En uso</button>
      <button type="button" aria-pressed="false">Producto</button>
     </div>
    </div>
    <div class="detail-text">
     <div class="sku micro">${clothing?'M—0':'Surco / 0'}${p.id} &nbsp; · &nbsp; ${p.type}</div>
     <h3>${p.name}</h3>
     <div class="subtitle"><span>${p.color}</span><strong>${money(p.price)}</strong></div>
     <p>${p.desc}</p>
     ${clothing?`<p class="note">3 cuotas sin interés de ${money(p.price/3)}</p>`:''}
     <form id="choose">
      ${hasSize?`<fieldset>
       <legend>Elegí el talle</legend>
       ${sizesFor(p).map(s=>`<label><input type="radio" name="size" value="${s}" required><span>${s}</span></label>`).join('')}
       </fieldset><details><summary>Ver medidas</summary>${sizeTable(p.type)}</details>`:''}
      ${available?`<div class="purchase">${counter(1)}<button class="cta">Agregar al carrito ${icon('bag')}</button></div>`:
        '<p class="note">Sin stock por el momento. Elegí otro producto de la tienda.</p><button type="button" class="subtle" data-action="continue">Ver otros productos</button>'}
     </form>
     <p class="note">Envío gratis desde ${money(free)} o retiro por ${pickup}.</p>
     <div class="pairings">
      <p class="micro">${clothing?'En el mismo look':'Completá la ronda'}</p>
      ${matesFor(id).map(t=>`<button type="button" data-product="${t.id}"><img src="${t.id}.webp" alt=""><span>${t.name}<small>${money(t.price)}</small></span>${icon('arrow')}</button>`).join('')}
     </div>
    </div>
   </div>`,'detail');
  const shot=$('.spread'),zoom=$('[data-action=zoom]',shot),thumbnails=$$('.switch-shot button',shot);
  function changePhoto(index){
    const studio=index===1;
    if(zoom.classList.contains('big'))actions.zoom(zoom);
    zoom.style.setProperty('--focus',focusFor(id));
    thumbnails.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
    $('.scene',shot).hidden=studio;$('.object',shot).hidden=!studio;
    zoom.classList.toggle('studio',studio);
    zoom.setAttribute('aria-label',studio?'Ver foto de campaña':'Ampliar foto de '+p.name);
    $('span',zoom).innerHTML=icon(studio?'arrow':'plus');
    if(!reduced.matches)$('img:not([hidden])',zoom).animate([{opacity:0,transform:'translateX(14px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'});
  }
  thumbnails.forEach((btn,i)=>btn.onclick=()=>changePhoto(i));
  let start;
  zoom.ontouchstart=e=>{start=e.touches[0]};
  zoom.ontouchend=e=>{
    const end=e.changedTouches[0];
    if(start&&Math.abs(end.clientX-start.clientX)>45&&Math.abs(end.clientY-start.clientY)<45)changePhoto(zoom.classList.contains('studio')?0:1);
  };
  zoom.onpointermove=e=>{
    if(e.pointerType!=='mouse'||!zoom.classList.contains('big'))return;
    const r=zoom.getBoundingClientRect();
    zoom.style.setProperty('--focus',100*(e.clientX-r.left)/r.width+'% '+100*(e.clientY-r.top)/r.height+'%');
  };
  if(!available)return;
  $('#choose').addEventListener('submit',e=>{
    e.preventDefault();
    add(p.id,new FormData(e.target).get('size')||'',Number($('.counter output').value));
    updateBadge(true);cart();
  });
}

function cart(keep=false) {
  if(!lines.length){
    show('Carrito',`<div class="empty">${icon('bag')}<h3>Tu carrito está vacío</h3>
      <a class="cta" href="${tienda.section}">Ir a la tienda ${icon('arrow')}</a></div>`,'cart');
    return;
  }
  const {shipping,sum}=totals();
  const available=inventory?.snapshot().available;
  const missing=shortages();
  const notice=missing.map(({name,left})=>name+' · '+(left===0?'Sin stock':left===1?'Queda 1 unidad':'Quedan '+left+' unidades')).join('<br>');
  show('Carrito',`
   ${missing.length?`<div class="shipping" role="alert"><strong>Revisá las cantidades</strong><span>${notice}</span><small>Podés modificar el carrito o ajustarlo al stock disponible. Los productos agotados se quitan al ajustar.</small></div>`:
   `<div class="shipping"><span>${shipping?'Te faltan '+money(free-sum)+' para el envío gratis.':'Tu compra tiene envío gratis.'}</span>
    <progress max="${free}" value="${Math.min(sum,free)}"></progress>
   </div>`}
   <ul class="cart-list">${lines.map(({id,qty,size},idx)=>{
     const p=product(id);
     return `<li>
      <img alt="" src="${id}.webp">
      <div><strong>${p.name}</strong><small>${p.color}${size?' · Talle '+size:''}</small>${counter(qty,idx,available?.(id))}</div>
      <div>${button('Quitar '+p.name+(size?' talle '+size:''),'remove','cross','data-row="'+idx+'"')}<strong>${money(p.price*qty)}</strong></div>
     </li>`;
   }).join('')}</ul>
   <div class="bottom">
    ${summary()}
    ${missing.length?'<button class="cta" data-action="correct">Ajustar al stock disponible</button>':`<button class="cta" data-action="checkout">Continuar con el pedido ${icon('arrow')}</button>`}
    <button class="subtle" data-action="continue">Seguir comprando</button>
   </div>`,'cart',keep);
}
function changeCount(control,delta){
  const parent=control.closest('[data-row]'),idx=Number(parent.dataset.row);
  const value=idx===-1?Number($('output',parent).value):lines[idx].qty;
  const next=Math.min(99,value+delta);
  if(next<1)return;
  if(idx===-1){
    $('output',parent).value=next;
    $('[data-action="decrement"]',parent).disabled=next<=1;
    $('[data-action="increment"]',parent).disabled=next===99;
  }else{
    lines[idx].qty=next;
    updateBadge(true);cart(true);
    const same=$('[data-row="'+idx+'"] [data-action="'+control.dataset.action+'"]');
    const focus=same.disabled?$('[data-row="'+idx+'"] button:not(:disabled)'):same;
    (focus||$('[data-action="remove"][data-row="'+idx+'"]')).focus({preventScroll:true});
  }
}
// The Surco management demo reads only simulated sales on the same origin.
function recordSale(delivery,payment){
  if(brand!=='surco'||!/^https?:$/.test(location.protocol))return '';
  const {subtotal,discount,sum,shipping}=totals(),cost=delivery?shipping:0;
  const sale={
    id:'SU-'+Date.now().toString(36).slice(-6).toUpperCase(),
    date:new Date().toISOString(),
    items:lines.map(({id,qty})=>({id,name:product(id).name,qty,price:product(id).price})),
    subtotal,discount,shipping:cost,total:sum+cost,
    delivery:delivery?'Envío a Mendoza':'Retiro en Tigre',payment
  };
  const key=inventory.storeKey;
  try{
    const history=JSON.parse(localStorage.getItem(key)||'[]');
    if(!Array.isArray(history))return '';
    localStorage.setItem(key,JSON.stringify([sale,...history]));
    return sale.id;
  }catch{return ''}
}
function checkout(){
  if(shortages().length)return cart();
  const shipping=totals().shipping;
  show('Tu pedido',`
   <button class="subtle prev" data-action="basket">← Volver al carrito</button>
   <form id="order">
    <p class="notice">Es una tienda de muestra. No se realizan cobros ni envíos.</p>
    <fieldset>
     <legend>Entrega</legend>
     <label><input type="radio" name="delivery" value="pickup" checked>
      <span>Retiro en ${pickup}<small>Sin cargo</small></span></label>
     <label><input type="radio" name="delivery" value="shipping">
      <span>Envío a domicilio<small>${shipping?money(shipping):'Sin cargo'} · 3 a 5 días hábiles</small></span></label>
     <p id="destination" class="note" hidden>Dirección de ejemplo · Av. San Martín 350, Mendoza</p>
    </fieldset>
    <fieldset>
     <legend>Medio de pago de prueba</legend>
     <label><input type="radio" name="payment" value="Transferencia" checked><span>Transferencia</span></label>
     <label><input type="radio" name="payment" value="Tarjeta de crédito"><span>Tarjeta de crédito<small>Tarjeta de prueba · •••• 4242</small></span></label>
    </fieldset>
    <div id="summary">${summary(false)}</div>
    <button class="cta">Simular pedido ${icon('arrow')}</button>
   </form>`,'checkout');
  const order=$('#order');
  const delivered=()=>order.elements.delivery.value==='shipping';
  order.addEventListener('change',()=>{
    $('#destination').hidden=!delivered();
    $('#summary').innerHTML=summary(delivered());
  });
  order.addEventListener('submit',e=>{
    e.preventDefault();
    if(inventory)inventory.transaction(complete);
    else complete();
  });
  function complete(){
    if(!panel.open||!order.isConnected)return;
    if(shortages().length)return cart();
    const {sum,shipping}=totals(),value=sum+(delivered()?shipping:0);
    const receipt=lines.map(({id,size,qty})=>`<li><span>${qty} × ${product(id).name} ${size}</span><span>${money(product(id).price*qty)}</span></li>`).join('');
    const method=order.elements.payment.value;
    const delivery=delivered()?'Envío de prueba a Mendoza':'Retiro en '+pickup;
    const costs=summary(delivered());
    const reference=recordSale(delivered(),method);
    updateAvailability();
    lines=[];updateBadge();
    show('Pedido de muestra',`<div class="receipt">
      ${icon('ok')}
      <h3>¡Listo! Así quedaría tu pedido.</h3>
      <p class="note">Simulación finalizada. No se realizó ningún cobro ni se envió el pedido.</p>
      <ul>${receipt}</ul>${costs}
      <p class="note">${reference?reference+' · ':''}${delivery}<br>${method} · ${money(value)}</p>
      <button class="cta" data-action="close">Volver a la tienda ${icon('arrow')}</button>
      ${reference?'<a href="../gestion/index.html#pedidos" class="system-link">Ver pedido en el sistema ↗</a>':''}
    </div>`,'done');
  }
}

const actions={
  menu, search, checkout, correct:correctCart,basket:()=>cart(),close:()=>panel.close(),
  continue:()=>{panel.close();document.querySelector(tienda.section).scrollIntoView()},
  increment:btn=>changeCount(btn,1),
  decrement:btn=>changeCount(btn,-1),
  remove:btn=>{
    const idx=Number(btn.dataset.row);
    lines.splice(idx,1);updateBadge(true);cart(true);
    const focus=$$('[data-action="remove"]')[Math.min(idx,lines.length-1)]||title;
    focus.focus({preventScroll:true});
  },
  zoom:btn=>{
    if(btn.classList.contains('studio'))return $('.switch-shot button').click();
    const enlarged=btn.classList.toggle('big');
    btn.setAttribute('aria-pressed',enlarged);
    btn.setAttribute('aria-label',enlarged?'Reducir foto':'Ampliar foto');
    $('span',btn).innerHTML=icon(enlarged?'minus':'plus');
  },
  layout:btn=>{
    const compact=list.classList.toggle('compact');
    if(!reduced.matches)list.animate([{opacity:.4,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
    btn.setAttribute('aria-pressed',compact);
    btn.setAttribute('aria-label',compact?'Ver como cuadrícula':'Ver como lista');
    btn.innerHTML=icon(compact?'grid':'rows');
  }
};
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-product],[data-action]');
  if(!target)return;
  if(target.dataset.product)detail(Number(target.dataset.product));
  else actions[target.dataset.action]?.(target);
});

if(clothing)setupSizeGuide();else setupPair();
updateBadge();
if(inventory){
  function sync(){
    updateAvailability();
    if(panel.open && panel.dataset.view==='cart')cart(true);
  }
  addEventListener('storage',e=>{if(!e.key||e.key===inventory.key||e.key===inventory.storeKey)sync()});
  addEventListener('pageshow',e=>{if(e.persisted)sync()});
}
const reveals=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('seen');
    reveals.unobserve(e.target);
  }
},{rootMargin:'65px 0px',threshold:0});
for(const el of $$('.reveal,.catalog,.pair-view,.measurement'))reveals.observe(el);

// Only repaint the campaign image while the hero is in view.
const hero=$('.hero'),heroImage=$('.hero-img');
let ticking=false;
function drift(){
  ticking=false;
  const box=hero.getBoundingClientRect();
  if(box.bottom<0||box.top>innerHeight)return;
  const shift=reduced.matches?0:Math.max(0,-box.top)*.12;
  heroImage.style.translate='0 '+shift+'px';
}
function schedule(){
  if(!ticking){ticking=true;requestAnimationFrame(drift)}
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
reduced.addEventListener('change',schedule);
schedule();
})();
