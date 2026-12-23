import {buildFrames} from './nace-frames.js';
import {createTable} from './table.js';
import {condensation} from './condensation.js';

const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=(t,a,b)=>{
  const x=clamp((t-a)/(b-a));
  return x*x*(3-2*x);
};
const cues=[25,46,84,122,143,167],last=167;
const duration=12000;

// Read at the quiet poses. Play the actual press, spin, pour and closing
// at 24 fps rather than slowing down in the middle of these movements.
function frameAt(p){
  const phase=p*(cues.length-1);
  const i=Math.min(Math.floor(phase),cues.length-2);
  const count=cues[i+1]-cues[i];
  const beat=duration/(cues.length-1);
  const ramp=140,run=count*1000/24+ramp;
  const start=Math.min(430,(beat-run)*.5);
  const t=Math.max(0,Math.min(run,(phase-i)*beat-start));
  const travel=t<ramp?t*t/(2*ramp):t>run-ramp
    ?run-ramp-(run-t)**2/(2*ramp):t-ramp/2;
  return cues[i]+travel*.024;
}

// Trigger each change from the shot, but let the type finish its movement
// even if the user stops scrolling exactly at the cut.
function buildStory(story){
  const chapters=[...story.children];
  let active=-1;
  return (p,approach)=>{
    const next=approach>.37?-1:Math.min(chapters.length-1,Math.floor(p*chapters.length));
    if(active!==next){
      if(active>=0)chapters[active].className='chapter passed';
      if(next>=0)chapters[next].className='chapter current';
      story.classList.toggle('reading',next>=0);
      active=next;
    }
    if(active<0)return;
    // Keep the baseline and the progress rule continuous across cuts.
    story.style.setProperty('--progress',(5+95*clamp(p))+'%');
    story.style.transform='translateY('+(1-2*p)+'svh)';
  };
}

export function setupBuild(section,reduced){
  const pin=section.querySelector('.buildPin'),film=pin.querySelector('.buildFilm');
  const track=section.querySelector('.buildTrack'),intro=section.querySelector('.buildIntro');
  const words=[...intro.querySelectorAll('p,b')];
  const shot=film.querySelector('.buildShot');
  const story=buildStory(pin.querySelector('.buildStory'));
  let width=1,portrait=false;
  let offset=0,view=1,lead=1,disc=1,near=false;
  let frame=0,shown=-1,table,drops,built=false;
  let playing=null,previousY=scrollY;
  const menu=document.getElementById('menu');
  const root=document.documentElement;
  const distance=()=>track.getBoundingClientRect().top-offset;
  const sequence=buildFrames(film.querySelector('canvas'),i=>{
    // Only the last six source frames share the same footing.
    if(i>=120&&!table){
      table=createTable();
      shot.append(table);
    }
    shot.classList.toggle('grounded',i>=162);
    if(shown<0||i===last)wake();
    shown=i;
  },reduced);

  function start(){
    if(playing||built||reduced.matches||document.hidden||menu?.open)return;
    const gap=distance(),to=scrollY+gap;
    // Start a fast fling at the introduction even if it overshot the pin.
    const from=gap<0?to-lead:scrollY;
    playing={from,to,begin:performance.now(),align:Math.min(900,180+Math.abs(to-from)*1.2),elapsed:0,previous:0,stalled:0};
    listen(true);
    root.style.setProperty('--build-top',-from+'px');
    root.setAttribute('data-build-playing','aligning');
    sequence.prefetch();
    wake();
  }

  function complete(){
    if(built)return;
    if(playing){
      playing=null;
      root.removeAttribute('data-build-playing');
      root.style.removeProperty('--build-top');
      const remaining=distance(); // Measure in normal flow before reading scrollY.
      scrollTo({top:scrollY+remaining,behavior:'instant'});
    }
    built=true;
    section.classList.add('built');
    window.removeEventListener('scroll',checkCrossing);
    window.removeEventListener('touchstart',touchStart);
    listen(false);
    wake();
  }

  // The heading travels with the document. Only the small differences in
  // speed between lines are animated; this part never pins or captures input.
  let previousDistance;
  function moveTitle(distance){
    if(reduced.matches||distance===previousDistance)return;
    if(distance<=0&&previousDistance<=0)return;
    previousDistance=distance;
    const entering=1+(lead-distance)/view;
    const passing=clamp(1-distance/lead);
    const lift=smooth(passing,0,.87);
    words.forEach((word,i)=>{
      const at=.1+i*.06;
      const enter=smooth(entering,at,at+.42);
      const row=Math.ceil(i/2);
      const x=(row===1?-1:row===2?1:0)*((1-enter)*3+lift*1.8);
      word.style.opacity=enter;
      word.style.transform='translate3d('+x+'vw,'+((1-enter)*106-lift*13)+'%,0)';
    });
  }
  function present(p,distance){
    const index=frameAt(p);
    const settle=smooth(index,150,164);
    const approach=reduced.matches?0:clamp(distance/lead)*(1-smooth(index,26,45));
    const aside=1-smooth(approach,0,.94);
    const pull=smooth(index,34,73);
    const size=portrait?Math.min(.59,width/view*(.89+.51*pull))
      :Math.min(1,width/view*(.52+.38*pull))*(1-.085*settle);
    const centered=disc*(1+.06*approach);
    // The lens keeps moving between actions, then settles before contact.
    const camera=.018*Math.sin(p*Math.PI*5)*smooth(p,0,.1)*(1-smooth(p,.8,.93));
    const scale=(centered+(size-centered)*aside)*(1+camera);
    const dx=width*aside*(portrait ? .105 : .232);
    const lift=(portrait ? .07 : .12)*smooth(approach,0,.95);
    const dy=view*((portrait ? .14+.05*pull-.03*settle : 0)*aside-lift);
    film.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
    film.style.opacity=shown<0?0:1;
    story(p,approach);
    if(table)table.style.setProperty('--ground',smooth(index,162,167));
    if(built&&shown===last){
      sequence.pause();
      if(!drops&&!reduced.matches)drops=condensation(shot);
      syncDrops();
      return;
    }
    sequence.seek(Math.round(index));
  }
  function tick(now){
    frame=0;
    let gap=playing?0:distance();
    if(!built&&reduced.matches)complete();
    let p=built?1:0;
    if(playing){
      const t=clamp((now-playing.begin)/playing.align);
      if(!playing.previous){
        const y=playing.from+(playing.to-playing.from)*smooth(t,0,1);
        root.style.setProperty('--build-top',-y+'px');
        gap=playing.to-y;
        if(t===1)root.setAttribute('data-build-playing','held');
      }
      if(t===1){
        // A busy browser frame must not skip a step of the product motion.
        const dt=playing.previous?Math.min(1000/24,now-playing.previous):0;
        playing.previous=now;
        const elapsed=playing.elapsed+dt;
        if(shown>=0&&sequence.ready(Math.round(frameAt(clamp(elapsed/duration))))){
          playing.elapsed=elapsed;
          playing.stalled=0;
        }else if(!playing.stalled)playing.stalled=now;
        p=clamp(playing.elapsed/duration);
        // Do not charge slow devices or a suspended tab for wall-clock time.
        // Release a broken download only after eight seconds with no progress.
        if(p===1||(playing.stalled&&now-playing.stalled>8000)){
          complete();
          p=1;
        }
      }
      wake();
    }
    moveTitle(gap);
    present(p,gap);
  }
  function wake(){
    if((playing||near)&&!frame&&!document.hidden&&!menu?.open)frame=requestAnimationFrame(tick);
  }
  function measure(){
    offset=parseFloat(getComputedStyle(pin).top);
    view=pin.clientHeight;
    lead=Math.max(1,intro.offsetHeight);
    previousDistance=undefined;
    width=pin.clientWidth;
    portrait=matchMedia('(max-aspect-ratio:1/1)').matches;
    const aspect=width/view;
    // Fit the wide disc on narrow displays, then move closer as the walls rise.
    disc=Math.min(1,aspect/.94);
    film.toggleAttribute('data-short',portrait||disc<1);
    wake();
  }

  // Scroll is authoritative. A flick can end before the observer attaches
  // touchmove, and Safari may keep scrolling long after the last touch.
  const linkedBelow=()=>location.hash==='#impacto'||location.hash==='#brio';
  function checkCrossing(){
    const y=scrollY,down=y>previousY;
    previousY=y;
    if(!down||playing||built||reduced.matches)return;
    if(linkedBelow()){complete();return}
    if(distance()<lead-2)start();
  }
  // Near the title we can align even before the browser starts moving.
  function gesture(event,delta,travel=0){
    if(event.ctrlKey||event.defaultPrevented||built||reduced.matches||menu?.open)return;
    if(!playing&&delta>0&&distance()-lead<=view*.07+travel)start();
    if(playing&&event.cancelable)event.preventDefault();
  }
  function wheel(event){
    if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){
      const travel=event.deltaMode===0?Math.min(event.deltaY,view*.65):0;
      gesture(event,event.deltaY,travel);
    }
  }
  let touchY=0,touchX=0;
  function touchStart(e){
    touchY=e.touches[0].clientY;
    touchX=e.touches[0].clientX;
  }
  // A long swipe can start above the observer margin. Remember its origin
  // without installing a blocking touchmove listener on the whole page.
  window.addEventListener('touchstart',touchStart,{passive:true});
  function touchMove(e){
    if(e.touches.length!==1)return;
    const delta=touchY-e.touches[0].clientY;
    if(playing||Math.abs(delta)>Math.max(3,Math.abs(touchX-e.touches[0].clientX))){
      gesture(e,delta);
    }
  }
  function key(e){
    if(menu?.open)return;
    if(e.key==='End'){complete();return}
    if(['Escape','Tab','Home'].includes(e.key)){leave();return}
    if(e.target.closest('button,input,textarea,select,[contenteditable]'))return;
    if(['ArrowDown','PageDown',' '].includes(e.key))gesture(e,e.shiftKey?-1:1);
    if(['ArrowUp','PageUp'].includes(e.key))gesture(e,-1);
  }
  function leave(){
    if(playing)complete();
  }
  function navigate(e){if(e.target.closest('a[href]'))leave()}
  function listen(enabled){
    const method=enabled?'addEventListener':'removeEventListener';
    window[method]('wheel',wheel,{passive:false});
    window[method]('touchmove',touchMove,{passive:false,capture:true});
    window[method]('keydown',key);
    window[method]('click',navigate,true);
    window[method]('hashchange',leave);
    window[method]('pagehide',leave);
  }
  addEventListener('scroll',checkCrossing,{passive:true});
  addEventListener('scroll',wake,{passive:true});
  reduced.addEventListener('change',()=>{
    leave();
    if(reduced.matches)for(const word of words){
      word.style.removeProperty('opacity');
      word.style.removeProperty('transform');
    }
    syncDrops();
    measure();
  });
  const resize=new ResizeObserver(measure);
  resize.observe(section);
  resize.observe(intro);
  resize.observe(pin);
  resize.observe(film);
  function syncDrops(){
    drops?.(!reduced.matches&&!document.hidden&&pin.classList.contains('inView'));
  }
  function sync(){
    syncDrops();
    if(playing)playing.stalled=0;
    if((!near&&!playing)||document.hidden||menu?.open){
      cancelAnimationFrame(frame);
      frame=0;
      sequence.pause();
    }else{
      if(playing)sequence.prefetch();
      measure();
    }
  }
  document.addEventListener('visibilitychange',sync);
  menu?.addEventListener('close',sync);
  measure();
  // Explicit deep links and an already-restored position are not gestures.
  const restored=performance.getEntriesByType('navigation')[0]?.type==='back_forward';
  if(linkedBelow()||(restored&&distance()<0))complete();
  else if(distance()<lead-2)start();
  new IntersectionObserver(([entry])=>{
    pin.classList.toggle('inView',entry.isIntersecting);
    syncDrops();
  }).observe(pin);
  new IntersectionObserver(([entry])=>{
    near=entry.isIntersecting;
    listen((near||playing)&&!built);
    sync();
  },{rootMargin:'0px 0px 65% 0px'}).observe(section);
}
