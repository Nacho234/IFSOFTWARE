// The fixed mask was traced from the BBC letterforms in the word's own
// coordinate system. Only the lights behind the type need to move.
export function createTrails(holder){
  if(!CSS.supports('mask-image','linear-gradient(black,white)') &&
     !CSS.supports('-webkit-mask-image','linear-gradient(black,white)'))return;
  for(const name of ['film','sweep','drift']){
    const light=document.createElement('i');
    light.className=name;
    holder.append(light);
  }
  const observer=new IntersectionObserver(([entry])=>{
    holder.classList.toggle('on-screen',entry.isIntersecting);
  });
  observer.observe(holder);
}
