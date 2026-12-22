// Only an intentional vertical gesture starts a shot. Anchor links, browser
// restoration and resizing can position the section without playing it.
export function drinkScroll(section,pin,reduced,wake){
  const root=document.documentElement;
  const stage=pin.firstElementChild;
  const touch=navigator.maxTouchPoints>0;
  let progress=0,direction=0,aligned=false;
  let viewWidth=0,touchHeld=false;
  let lastY=scrollY,intent=0,expires=0,animation=0,timeout=0,near;
  const top=()=>section.getBoundingClientRect().top;

  function release(){
    if(!direction)return;
    cancelAnimationFrame(animation);
    clearTimeout(timeout);
    root.removeAttribute('data-drink-focus');
    direction=intent=0;
    if(pin.hasAttribute('data-fixed')){
      pin.removeAttribute('data-fixed');
      // Restore the document position once, after browser chrome has settled.
      if(Math.abs(top())>1)scrollTo({top:scrollY+top(),behavior:'instant'});
    }
    lastY=scrollY;
  }

  function start(sign){
    if(direction||reduced.matches||section.hasAttribute('data-fallback'))return;
    if(sign>0?progress===1:progress===0)return;
    direction=sign;
    aligned=false;
    // Stop touch inertia during the approach and the shot, including replay.
    root.setAttribute('data-drink-focus','');
    const offset=top(),from=scrollY,begin=performance.now();
    const duration=Math.min(520,150+Math.abs(offset)*.85);
    function center(now){
      const t=Math.min(1,Math.max(0,(now-begin)/duration));
      if(t<1&&Math.abs(offset)>1){
        scrollTo({top:from+offset*(1-(1-t)**3),behavior:'instant'});
        animation=requestAnimationFrame(center);
        return;
      }
      scrollTo({top:scrollY+top(),behavior:'instant'});
      aligned=true;
      if(touch)pin.setAttribute('data-fixed','');
      wake();
    }
    // Never keep the browser locked on a failed or stalled asset request.
    timeout=setTimeout(release,9000);
    center(begin);
  }

  function gesture(delta,event){
    if(!delta||reduced.matches||event.ctrlKey||event.defaultPrevented)return;
    if(direction){
      if(near&&event.cancelable)event.preventDefault();
      return;
    }
    intent=Math.sign(delta);
    expires=performance.now()+700;
    // Catch the first tick before a large wheel delta can skip the whole shot.
    const travel=event.type==='wheel'&&event.deltaMode===0?Math.max(0,delta):0;
    if(near&&top()-travel<innerHeight*.44&&!document.querySelector('dialog[open]')){
      start(intent);
      if(direction&&event.cancelable)event.preventDefault();
    }
  }
  function wheel(e){
    if(Math.abs(e.deltaY)>Math.abs(e.deltaX))gesture(e.deltaY,e);
  }
  let touchY=0;
  addEventListener('touchstart',e=>{
    touchY=e.touches[0].clientY;
    touchHeld=true;
  },{passive:true});
  function endTouch(e){
    touchHeld=e.touches.length>0;
    if(!touchHeld&&direction&&progress===(direction>0?1:0))release();
  }
  addEventListener('touchend',endTouch,{passive:true});
  addEventListener('touchcancel',endTouch,{passive:true});
  function touchMove(e){
    if(e.touches.length!==1)return;
    // Cancel even the very first sub-threshold motion of a second swipe.
    if(direction){
      if(near&&e.cancelable)e.preventDefault();
      return;
    }
    const y=e.touches[0].clientY;
    if(Math.abs(touchY-y)>4){gesture(touchY-y,e);touchY=y}
  }
  addEventListener('keydown',e=>{
    if(['Escape','Home','End','Tab'].includes(e.key)){intent=0;release();return}
    if(e.defaultPrevented||e.target.closest('button,input,select,textarea,[contenteditable]'))return;
    if(['PageDown','ArrowDown',' '].includes(e.key))gesture(e.shiftKey?-1:1,e);
    if(['PageUp','ArrowUp'].includes(e.key))gesture(-1,e);
  });
  addEventListener('click',e=>{
    if(e.target.closest('a,button')){intent=0;release()}
  },true);
  addEventListener('pagehide',release);
  reduced.addEventListener('change',release);

  function update(){
    if(touch&&viewWidth&&Math.abs(innerWidth-viewWidth)>8){
      release();
      viewWidth=0;
      section.style.removeProperty('--drink-height');
      pin.style.removeProperty('--if-bar');
    }
    if(touch&&direction&&aligned)return;
    const y=scrollY,delta=y-lastY;
    lastY=y;
    const distance=top();
    // Keep native scrolling passive everywhere else in the gallery.
    const close=distance<innerHeight&&!reduced.matches;
    // Keep a single camera framing from entry to footer, independently
    // of the address bar. Measure again on re-entry or orientation change.
    if(touch&&close&&!viewWidth){
      viewWidth=innerWidth;
      const height=section.offsetHeight,bar=getComputedStyle(stage).top;
      section.style.setProperty('--drink-height',height+'px');
      pin.style.setProperty('--if-bar',bar);
    }else if(touch&&!close&&viewWidth){
      viewWidth=0;
      section.style.removeProperty('--drink-height');
      pin.style.removeProperty('--if-bar');
    }
    if(close!==near){
      near=close;
      removeEventListener('wheel',wheel);
      removeEventListener('touchmove',touchMove);
      addEventListener('wheel',wheel,{passive:!near});
      addEventListener('touchmove',touchMove,{passive:!near});
    }
    if(!direction){
      if(distance>=innerHeight)progress=0;
      if(intent&&performance.now()<expires&&intent*delta>0&&distance<innerHeight*.44){
        start(intent);
      }
    }else if(aligned&&Math.abs(distance)>1){
      scrollTo({top:y+distance,behavior:'instant'});
    }
    // On phones the footer simply follows the shot at its original size.
    if(touch)return;
    if(distance< -1){
      const scale=Math.max(0,1+distance/Math.max(1,stage.clientHeight));
      stage.style.transform='scale('+scale+')';
    }else if(stage.style.transform)stage.style.removeProperty('transform');
  }
  function advance(dt){
    if(reduced.matches)return .5;
    if(direction&&aligned){
      progress=Math.max(0,Math.min(1,progress+dt*(direction>0?1/4.8:-1/2.4)));
      if(!touchHeld&&progress===(direction>0?1:0))release();
    }
    return .5*(1-(1-progress)**3*(1+3*progress));
  }
  return {update,advance,release};
}
