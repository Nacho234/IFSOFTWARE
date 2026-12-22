const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const isKiri=document.body.classList.contains('kiri');
const still=matchMedia('(prefers-reduced-motion:reduce)');
const photo=$('.photography');
if(!still.matches){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target)}});
  },{rootMargin:'0px 0px 3% 0px'});
  all('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el)});
  let locked=false;
  function move(){
    locked=false;
    if(scrollY<=innerHeight*1.3)photo.style.transform='translateY('+(still.matches?0:scrollY*.19)+'px)';
  }
  addEventListener('scroll',()=>{if(!locked){locked=true;requestAnimationFrame(move)}},{passive:true});
}
if(isKiri){
  const shots=all('.photography img');
  let active=0;
  function show(i){
    active=(i+shots.length)%shots.length;
    shots.forEach((el,n)=>{
      el.classList.toggle('visible',n===active);el.classList.toggle('inactive',n!==active);
      el.setAttribute('aria-hidden',String(n!==active));
    });
    $('.slideCtrl span').textContent='0'+(active+1);
  }
  show(0);
  all('.slideCtrl button').forEach((b,i)=>b.onclick=()=>show(active+(i?1:-1)));
  let start;
  $('.hero').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  $('.hero').addEventListener('touchend',e=>{
    const end=e.changedTouches[0],d=end.clientX-start.clientX;
    if(Math.abs(d)>65&&Math.abs(d)>Math.abs(end.clientY-start.clientY))show(active-Math.sign(d));
  });
}else{
  const carta=[
    [['Empanadas de vacío','Dos unidades, carne cortada a cuchillo y verdeo.',9800],['Provoleta','Orégano fresco, ají molido y aceite de oliva.',12800],['Mollejas al limón','Doradas a la parrilla con limón quemado.',21500]],
    [['Asado de tira','Cocción lenta sobre el hueso. Para compartir.',38500],['Ojo de bife','Corte de 400 g con chimichurri de la casa.',32200],['Entraña fina','Bien dorada, con criolla de morrones asados.',29800]],
    [['Papas a caballo','Papas de doble cocción con dos huevos fritos.',10200],['Vegetales al rescoldo','Calabaza, cebolla colorada y zanahorias.',9300],['Mixta de estación','Tomates reliquia, lechuga y cebolla.',8400]],
    [['Flan mixto','Con crema y dulce de leche, como en casa.',7900],['Panqueque quemado','Dulce de leche y una capa fina de caramelo.',8900],['Queso y dulce','Queso fresco y membrillo de San Juan.',6400]]
  ];
  window.food=carta;
  function menu(i){
    all('.groups button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    $('#dishes').dataset.group=i;
    $('#dishes').innerHTML=carta[i].map(([dish,detail,price],j)=>'<article style="animation-delay:'+j*45+'ms"><h3>'+dish+'<span>$ '+price.toLocaleString('es-AR')+'</span></h3><p>'+detail+'</p></article>').join('');
  }
  all('.groups button').forEach((b,i)=>b.onclick=()=>menu(i));
  menu(1);
}
const dialog=$('#book'),form=$('#booking'),day=$('#date'),qty=$('#guests'),nameField=$('#firstName'),key=isKiri?'kiri-turno-v1':'brasa-turno-v1';
const localDate=(offset=0)=>{
  const d=new Date();d.setDate(d.getDate()+offset);
  return [d.getFullYear(),('0'+(d.getMonth()+1)).slice(-2),('0'+d.getDate()).slice(-2)].join('-');
};
const closed=day=>[1,...(isKiri?[0]:[])].includes(new Date(day+'T12:00').getDay());
let saved;
try{saved=JSON.parse(localStorage.getItem(key));if(!(saved?.date>=localDate()))saved=null}catch{}
$('#planField').hidden=!isKiri;
for(let i=1;i<=(isKiri?4:8);i++)qty.add(new Option(i+(i===1?' persona':' personas'),i));
qty.value=2;
const dayNames=new Intl.DateTimeFormat('es-AR',{weekday:'long',day:'numeric',month:'long'});
function schedule(preference){
  const times=$('#times');
  const slots=isKiri?['20:00','22:00']:['12:00','13:00','14:00','20:00','21:00','22:00'];
  day.setCustomValidity('');
  if(!day.value||day.value<day.min||day.value>day.max){times.textContent='Elegí una fecha válida.';return}
  if(closed(day.value)){
    times.textContent=isKiri?'Abrimos de martes a sábado.':'Los lunes cerramos.';
    day.setCustomValidity(times.textContent);return;
  }
  const available=slots.filter(t=>new Date(day.value+'T'+t)>new Date());
  if(!available.length){times.textContent='Sin turnos para ese día. Probá otra fecha.';day.setCustomValidity(times.textContent);return}
  times.innerHTML=available.map(t=>'<label><input required type="radio" name="time" value="'+t+'" '+(t===preference?'checked':'')+'><span>'+t+'</span></label>').join('');
}
function showBooking(edit=false,plan){
  day.min=localDate();day.max=localDate(90);
  const done=!!saved&&!edit;
  $('#bookTitle').textContent=done?'Reserva de prueba':'Reservá tu lugar';
  $('#finished').hidden=!done;form.hidden=done;
  if(done){
    $('#summary').textContent=saved.name+' · '+saved.qty+(+saved.qty===1?' persona':' personas')+'\n'+dayNames.format(new Date(saved.date+'T12:00'))+' a las '+saved.time+' h'+(isKiri?'\n'+saved.plan+' · $ '+(Number(saved.qty)*(saved.index?112000:89000)).toLocaleString('es-AR'):'');
  }else{
    let i=1;while(closed(localDate(i)))i++;
    day.value=saved?.date||localDate(i);qty.value=saved?.qty||2;nameField.value=saved?.name||'';
    nameField.setCustomValidity('');
    $('#plan').selectedIndex=plan!==undefined?+plan:saved?.index||0;schedule(saved?.time);
  }
  if(isKiri)window.refreshEstimate?.();
  if(!dialog.open)dialog.showModal();
}
day.onchange=()=>schedule();
all('.booking').forEach(b=>b.onclick=()=>showBooking(b.hasAttribute('data-plan'),b.dataset.plan));
$('.close').onclick=()=>dialog.close();
$('#edit').onclick=()=>showBooking(true);
$('#cancel').onclick=()=>{saved=null;try{localStorage.removeItem(key)}catch{}showBooking()};
nameField.oninput=()=>nameField.setCustomValidity('');
form.onsubmit=e=>{
  e.preventDefault();
  if(!nameField.value.trim()){nameField.setCustomValidity('Ingresá un nombre.');nameField.reportValidity();return}
  const time=form.elements.time.value;
  if(!(new Date(day.value+'T'+time)>new Date())){schedule();return}
  saved={name:nameField.value.trim(),qty:qty.value,time,date:day.value,plan:$('#plan').value,index:$('#plan').selectedIndex};
  try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
  showBooking();$('#edit').focus();
};
