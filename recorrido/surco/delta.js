(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fade=el=>{
 if(!reduced.matches)el.animate([{opacity:.08,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:590,easing:'cubic-bezier(.2,.76,.28,1)'});
};
$('.tide').innerHTML=Array.from({length:21},(_,i)=>
 '<path d="M-100 '+(130+i*4)+' Q140 '+(150-i*4)+' 355 '+(128+i*5)+' T900 '+(42+i*7)+'"/>').join('');
const shots=all('.kit'),label=$('.kit-nav span');
let current=0;
function slide(){
 current=1-current;
 shots.forEach((el,i)=>el.inert=i!==current);
 label.textContent=current?'02   /   Atardecer':'01   /   Amanecer';
 $('.hero .lead').innerHTML=current?'Cuero, acero y todo lo que llevás<br>para la última ronda junto al río.':'Mates, termos y accesorios para compartir<br>las primeras horas del día.';
 fade(label);fade($('.hero .lead'));
}
all('.kit-nav button').forEach(b=>b.addEventListener('click',slide));
let start;
$('.hero-img').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
$('.hero-img').addEventListener('touchend',e=>{
 const end=e.changedTouches[0];
 if(start&&Math.abs(end.clientX-start.clientX)>60&&Math.abs(end.clientY-start.clientY)<48)slide();
},{passive:true});
all('.pair-view button').forEach(b=>b.addEventListener('click',()=>{
 const input=document.getElementById(b.querySelector('img').dataset.preview);
 input.selectedIndex=(input.selectedIndex+1)%input.options.length;
 input.dispatchEvent(new Event('change',{bubbles:true}));
}));
const chapters=[
 [$('.ritual h2').innerHTML,$('.ritual-story>p:not(.micro)').textContent],
 ['El <em>agua</em>','Apoyá el mate de costado y verté un poco de agua tibia en la parte baja. Esperá a que la yerba la absorba y se sostenga la pendiente.'],
 ['La <em>bombilla</em>','Tapá la boquilla con el pulgar e introducí la bombilla por el lado húmedo. Acomodala una vez, sin revolver la yerba.'],
 ['La <em>primera ronda</em>','Cebá de a poco junto a la bombilla, con agua caliente sin hervir. Conservá la parte alta de la yerba seca para que el sabor dure más.']
];
const stages=all('.stages button');let stage=0;
stages.forEach((btn,i)=>btn.addEventListener('click',()=>{
 stage=i===4?(stage+1)%4:i;
 $('.ritual .micro').textContent='Guía de la casa   /   0'+(stage+1);
 $('.ritual h2').innerHTML=chapters[stage][0];
 const copy=$('.ritual-story>p:not(.micro)');copy.textContent=chapters[stage][1];
 fade($('.ritual h2'));fade(copy);
 stages.slice(0,4).forEach((b,j)=>b.setAttribute('aria-pressed',stage===j));
}));
})();
