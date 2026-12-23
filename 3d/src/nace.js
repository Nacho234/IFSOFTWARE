import {buildFrames} from './nace-frames.js';
import {createTable} from './table.js';

const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=(t,a,b)=>{
  const x=clamp((t-a)/(b-a));
  return x*x*(3-2*x);
};
const first=25,last=167;

// Trigger each change from the shot, but let the type finish its movement
// even if the user stops scrolling exactly at the cut.
function buildStory(story){
  const chapters=[...story.children];
  const starts=[25,52,85,118,148];
  let active=-1;
  return (index,p,approach)=>{
    const next=approach>.37?-1:starts.filter(at=>index>=at).length-1;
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
  let offset=0,range=1,view=1,lead=1,disc=1,near=false;
  let frame=0,time=0,playhead=null,shown=-1,table;
  let furthest=0,built=false;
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

  // Retire the sticky travel once, keeping the visible pixels at the same Y.
  function complete(){
    if(built||reduced.matches)return;
    built=true;
    const y=pin.getBoundingClientRect().top;
    section.classList.add('built');
    const delta=pin.getBoundingClientRect().top-y;
    if(Math.abs(delta)>.5)scrollTo({top:scrollY+delta,behavior:'instant'});
    sequence.pause();
    playhead=1;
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
    // Slow down through the condensation frames and settle on the ledge.
    const tail=Math.max(0,p-.7);
    const index=first+clamp((p-tail*tail/.6)/.85)*(last-first);
    const settle=smooth(index,150,164);
    const approach=reduced.matches?0:clamp(distance/lead)*(1-smooth(index,26,45));
    const aside=1-smooth(approach,0,.94);
    const pull=smooth(index,34,73);
    const size=portrait?Math.min(.59,width/view*(.89+.51*pull))
      :Math.min(1,width/view*(.52+.38*pull))*(1-.085*settle);
    const centered=disc*(1+.06*approach);
    const scale=centered+(size-centered)*aside;
    const dx=width*aside*(portrait ? .105 : .232);
    const lift=(portrait ? .07 : .12)*smooth(approach,0,.95);
    const dy=view*((portrait ? .14+.05*pull-.03*settle : 0)*aside-lift);
    film.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
    film.style.opacity=shown<0?0:1;
    story(index,p,approach);
    if(table)table.style.setProperty('--ground',smooth(p,.94,1));
    if(built&&shown===last)return;
    sequence.seek(Math.round(index));
    if(p>=.997&&shown===last)complete();
  }
  function tick(now){
    frame=0;
    const distance=track.getBoundingClientRect().top-offset;
    moveTitle(distance);
    if(!reduced.matches)furthest=Math.max(furthest,clamp(-distance/range));
    const target=built||reduced.matches?1:furthest;
    const dt=time?Math.min(.08,(now-time)/1000):1/60;
    if(playhead==null||reduced.matches||Math.abs(target-playhead)<.00035)playhead=target;
    else playhead+=(target-playhead)*(1-Math.exp(-dt*8.5));
    present(playhead,distance);
    time=playhead===target?0:now;
    if(time)wake();
  }
  function wake(){
    if(near&&!frame&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function measure(){
    offset=parseFloat(getComputedStyle(pin).top);
    view=pin.clientHeight;
    lead=Math.max(1,intro.offsetHeight);
    range=Math.max(1,track.clientHeight-view);
    previousDistance=undefined;
    width=pin.clientWidth;
    portrait=matchMedia('(max-aspect-ratio:1/1)').matches;
    const aspect=width/view;
    // Fit the wide disc on narrow displays, then move closer as the walls rise.
    disc=Math.min(1,aspect/.94);
    film.toggleAttribute('data-short',portrait||disc<1);
    wake();
  }

  addEventListener('scroll',wake,{passive:true});
  reduced.addEventListener('change',()=>{playhead=null;measure()});
  const resize=new ResizeObserver(measure);
  resize.observe(section);
  resize.observe(intro);
  resize.observe(pin);
  resize.observe(film);
  function sync(){
    if(!near||document.hidden){
      cancelAnimationFrame(frame);
      time=frame=0;
      playhead=null;
      sequence.pause();
    }else measure();
  }
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{
    pin.classList.toggle('inView',entry.isIntersecting);
  }).observe(pin);
  new IntersectionObserver(([entry])=>{
    near=entry.isIntersecting;
    if(!near&&entry.boundingClientRect.bottom<=0)complete();
    sync();
  },{rootMargin:'0px 0px 65% 0px'}).observe(section);
}
