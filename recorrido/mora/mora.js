const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const menu=one('#menu'),nav=one('#links');
function menuState(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>menuState(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus()}});
const reveal=new IntersectionObserver(changes=>changes.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.classList.add('ready');reveal.unobserve(target)}
}),{threshold:.1});
all('.scoops,.story,#locales,.recipe,.shop-photo').forEach(el=>reveal.observe(el));
all('.stores details').forEach(el=>el.ontoggle=()=>{
  if(el.open)all('.stores details').forEach(other=>{if(other!==el)other.open=false});
});

const flavors=all('.flavor-list li').slice(0,4).map(li=>li.textContent);
const art=one('#splash'),hero=one('.hero');
let featured=0,version=0;
async function slide(direction){
  const id=++version;
  featured=(featured+direction+flavors.length)%flavors.length;
  const fresh=new Image();
  fresh.alt=flavors[featured];
  fresh.src=featured?(featured+1)+'.webp':'../media/mora.webp';
  fresh.className=featured?'scoop':'';
  fresh.draggable=false;
  try{await fresh.decode()}catch{return}
  if(id!==version)return;
  const prev=art.lastElementChild;
  art.replaceChildren(prev,fresh);
  hero.style.background=featured?'#fff0bc':'';
  one('#featured').textContent=fresh.alt;
  if(reduced.matches||!fresh.animate){prev.remove();return}
  const timing={duration:860,easing:'cubic-bezier(.38,.04,.15,1)',fill:'both'};
  const side=d=>'translateX('+103*d+'%) rotate('+d*24+'deg) scale(.72)';
  prev.animate([{transform:'none'},{transform:side(-direction)}],timing).onfinish=()=>prev.remove();
  const intro=fresh.animate([{transform:side(direction)},{transform:'none'}],timing);
  intro.onfinish=()=>intro.cancel();
}
all('[data-slide]').forEach(b=>b.onclick=()=>slide(Number(b.dataset.slide)));
let touch;
art.onpointerdown=e=>{touch=e.clientX;art.setPointerCapture(e.pointerId)};
art.onpointercancel=()=>{touch=undefined};
art.onpointerup=e=>{
  const dx=e.clientX-touch;
  if(Math.abs(dx)>36)slide(dx<0?1:-1);
  touch=undefined;
};

const pairs=[
  [1,2,'Una base cremosa y el toque ácido de la fruta. La favorita para las tardes de calor.'],
  [2,3,'El contraste de la frambuesa al agua con el dulce de leche y los trocitos de chocolate.'],
  [3,1,'Un bocado de dulce de leche, otro de pistacho tostado. Para el final de una sobremesa larga.']
];
let pairIndex=0;
one('#again').onclick=()=>{
  pairIndex=(pairIndex+1)%pairs.length;
  const [a,b,note]=pairs[pairIndex];
  one('#combination').textContent=flavors[a]+' + '+flavors[b];
  one('#notes').textContent=note;
  [a,b].forEach((f,i)=>{
    const el=one(i?'#second':'#first');
    el.src=(f+1)+'.webp';
    if(reduced.matches||!el.animate)return;
    el.getAnimations().forEach(anim=>anim.cancel());
    const offset=i?1:-1;
    el.animate([{opacity:0,transform:'translate('+offset*45+'%,12%) rotate('+offset*42+'deg) scale(.75)'},{opacity:1,transform:'none'}],{duration:700,delay:i*75,easing:'cubic-bezier(.17,.88,.2,1)',fill:'backwards'});
  });
};
const clock=new Intl.DateTimeFormat('es-AR',{hour:'numeric',hourCycle:'h23',timeZone:'America/Argentina/Buenos_Aires'});
function updateHours(){
  const hour=Number(clock.format(new Date()));
  all('.status').forEach((el,i)=>{
    const end=i===1?23:24;
    const open=hour>=12&&hour<end;
    el.textContent=open?'Abierta hasta las '+end:'Abre a las 12';
    el.classList.toggle('open',open);
  });
}
updateHours();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateHours()});
setInterval(updateHours,60000);
