(()=>{
const gallery=document.querySelector('.journal');
const catalog=document.querySelector('.catalog');
const layout=document.querySelector('#outfit');
layout.addEventListener('click',()=>{
 const enabled=catalog.classList.toggle('onbody');
 layout.setAttribute('aria-pressed',enabled);
 layout.lastChild.textContent=enabled?' Ver prendas':' Ver en modelos';
});
const label=document.querySelector('.step-looks span');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
gallery.addEventListener('scroll',()=>{
 label.textContent=(gallery.scrollLeft>gallery.clientWidth/2?'02':'01')+' / 02';
},{passive:true});
document.querySelectorAll('.step-looks button').forEach(b=>b.addEventListener('click',()=>{
 const left=gallery.scrollLeft>gallery.clientWidth/2?0:gallery.scrollWidth;
 gallery.scrollTo({left,behavior:motion.matches?'auto':'smooth'});
}));
const observer=new IntersectionObserver(events=>{
 if(events[0].isIntersecting){
  gallery.classList.add('ready');
  observer.disconnect();
 }
},{rootMargin:'30px'});
observer.observe(gallery);
})();
