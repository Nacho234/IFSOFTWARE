(() => {
  const section = document.getElementById('fuego');
  const sparks = section.querySelector('.rescoldos');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // Las vetas se dibujan una sola vez cuando la sección se acerca a la vista.
  function drawWood() {
    const ctx = section.querySelector('canvas').getContext('2d');
    if (!ctx) return;
    let seed = 156;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const {sin,cos} = Math;
    ctx.translate(1070,-38);
    ctx.lineCap='round';
    ctx.lineJoin='round';
    function ring(rad,from,to,width,opacity) {
      ctx.beginPath();
      ctx.lineWidth = width;
      ctx.strokeStyle = 'rgba(245,152,85,' + opacity + ')';
      for(let a=from;a<to;a+=.008) {
        const q = rad/270;
        const bend = .041*sin(3*a + q) + .034*cos(7*a - q*.64) + .016*cos(16*a + q);
        const ridge = 2.5*cos(25*a+q) + 1.3*sin(61*a + q*2) + .5*sin(125*a + q*2.5);
        const r = rad*(1+bend) + Math.min(rad/125,1)*ridge + rnd()*1.2;
        const x = r*cos(a), y = r*sin(a);
        ctx.lineTo(x*.86 + .07*y, y*1.14 + .16*x);
      }
      ctx.stroke();
    }
    for(let r=8;r<1580;r+=6+rnd()*11){
      ring(r,1.58,Math.PI+.15,1+rnd()*2.25,.23+.32*rnd());
      ring(r+3.6,1.58,Math.PI+.15,.82,.29);
      const n = 2+Math.floor(rnd()*7);
      for(let j=0;j<n;j++){
        const start = 1.5+rnd()*1.55;
        ring(r+4+rnd()*4,start,start+.08+rnd()*.65,.6+rnd(),.13+rnd()*.32);
      }
    }
  }
  function kindle() {
    if (sparks.childElementCount || still.matches) return;
    for (let i=0;i<17;i++){
      const flake = document.createElement('i');
      const rand = Math.random;
      flake.style.left = (31+rand()*37)+'%';
      flake.style.top = (48+rand()*24)+'%';
      flake.style.setProperty('--w',.8+rand()*1.8+'px');
      flake.style.setProperty('--delay',-rand()*9+'s');
      flake.style.setProperty('--dur',3.7+rand()*4.3+'s');
      flake.style.setProperty('--dx',-5+rand()*24+'vw');
      flake.style.setProperty('--dy',-16-rand()*27+'vmin');
      sparks.append(flake);
    }
  }
  let ready = false;
  const observer = new IntersectionObserver(([entry]) => {
    if(entry.isIntersecting && !ready) {
      ready = true;
      drawWood();
      kindle();
    }
    section.classList.toggle('encendido',entry.isIntersecting);
  }, {rootMargin:'80px 0px'});
  observer.observe(section);
  still.addEventListener('change',()=>{if(ready)kindle()});
})();
