import * as T from 'three';
import {timepiece} from './watch-model.js';
import {studioRig} from './studio-light.js';
import {opticalStage} from './optics.js';
import {lightingPhase} from './finishes.js';
import {softRenderer} from './software.js';
import './sculpture.js';

const $=s=>document.querySelector(s);
const proof=document.documentElement.classList.contains('proof');
const stage=$('#relojes'),zone=$('.showcase');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const loading=()=>!proof&&document.documentElement.classList.contains('if-loading');
const models=[...document.querySelectorAll('[data-model]')];
const info=[
 ['Submariner Date','41 mm  ·  Oyster  ·  Bisel verde',[40,187,131]],
 ['Cosmograph Daytona','40 mm  ·  Oyster  ·  Esfera blanca',[176,189,205]],
 ['Datejust 41','41 mm  ·  Jubilee  ·  Esfera azul',[61,130,238]]
];
const lightColor=info[0][2].slice();
const poses=[[.18,-.32,-.26],[.14,.23,.21],[.25,-.34,-.17]];
let pulse=0,glow=0,scroll=0;
let canvas=$('#watchStage'),renderer=null,soft=false,scene=new T.Scene();
let camera=new T.PerspectiveCamera(23,1,.1,50);
camera.position.z=13.2;
const {sin,cos,PI,min,max}=Math,tau=PI*2;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const damp=(a,b,n)=>a+(b-a)*n;
let W=1,H=1,vis=false,raf=0,last=0,elapsed=0,seconds=0,previous=0,idx=0,transition=1,sign=1;
let manual=false,period=0,tx=.21,ty=-.34,tz=-.25,rx=tx,ry=ty,rz=tz,vx=0,vy=0;
let sway=reduce.matches?0:1,altitude=0,settle=0,painted=false;
let overX=0,overY=0,grab=null,current=null;
let rig=null,optics=null,phase=.28,track=.28,horizontal=0,vertical=0;
let impulse=0,entry=reduce.matches?1:0,entryActive=false,handOff=1;
let lightSpin=0,followThrough=0,lightTravel=0;
const cache=[],clockFace=$('#ticks');
const flare=document.createElement('span'),position=new T.Vector3(),worldNormal=new T.Vector3(),axis=new T.Vector3(0,0,1);
flare.setAttribute('aria-hidden','true');flare.className='glint';zone.appendChild(flare);
function catchLight(piece){
  if(reduce.matches){flare.style.opacity='0';return}
  const mat=piece.rim.matrixWorld;
  worldNormal.copy(axis).transformDirection(mat);
  const arc=phase-rz-.17*worldNormal.x;
  position.set(.975*cos(arc),.975*sin(arc),.195).applyMatrix4(mat).project(camera);
  const inc=.5+.5*cos(phase*2.04+worldNormal.x*3.1+worldNormal.y*1.45);
  const intensity=clamp((.57*Math.pow(inc,17)+.69*Math.pow(sin(pulse*PI),9))*ease((worldNormal.z-.32)*1.92)*ease(transition*2)*ease(entry*1.5));
  const w=canvas.offsetLeft+W*(position.x+1)/2,h=canvas.offsetTop+H*(1-position.y)/2;
  flare.style.opacity=String(intensity);
  flare.style.transform='translate3d('+w.toFixed(2)+'px,'+h.toFixed(2)+'px,0) translate(-50%,-50%) rotate('+(-.27+sin(arc)*.095-worldNormal.x*.20)+'rad) scale('+(intensity*.54+.46)+')';
}
function getModel(i){
  if(cache[i])return cache[i];
  const p=timepiece(i);
  p.band.traverse(o=>{if(o.isMesh)o.receiveShadow=true});
  for(const part of [p.body,p.rim,p.back])part.traverse(o=>{
    if(o.isMesh&&!o.material.transparent)o.castShadow=true;
  });
  p.pivot=new T.Group();p.pivot.add(p.group);
  cache[i]=p;
  return p;
}
function ensureRenderer(){
  if(renderer)return;
  try{
    const opts={antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:proof};
    const gl=canvas.getContext('webgl2',opts);
    if(!gl)throw Error('WebGL2');
    renderer=new T.WebGLRenderer({...opts,canvas,context:gl});
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=.545;
    rig=studioRig(scene,renderer);
    optics=opticalStage(renderer);zone.classList.add('lit');
  }catch{
    const replacement=canvas.cloneNode(false);
    canvas.replaceWith(replacement);canvas=replacement;
    renderer=softRenderer(canvas);soft=true;
    camera=new T.OrthographicCamera(-3,3,2.65,-2.65,.01,50);camera.position.z=13.2;
  }
  bind();
}
function setup(){
  if(current)return;
  ensureRenderer();
  current=getModel(idx);scene.add(current.pivot);
  size();
  if(!manual)orient();
}
function size(){
  if(!renderer)return;
  W=canvas.clientWidth;H=canvas.clientHeight;
  if(!W||!H)return;
  const height=max(5.32,4.94*H/W),width=height*W/H;
  if(!soft){camera.aspect=W/H;camera.fov=360/PI*Math.atan(height/(2*camera.position.z))}
  camera.top=height/2;camera.bottom=-height/2;camera.left=-width/2;camera.right=width/2;
  camera.updateProjectionMatrix();
  const ratio=soft?min(1.4,690/max(W,H)):min(2,devicePixelRatio*1.35,(innerWidth<=760?830:1170)/max(W,H));
  const w=Math.round(W*ratio),h=Math.round(H*ratio);
  if(canvas.width!==w||canvas.height!==h){
    if(soft){canvas.width=w;canvas.height=h}
    else renderer.setSize(w,h,false);
  }
  schedule();
}
function schedule(){
  if(vis&&current&&!document.hidden&&!raf&&!loading())raf=requestAnimationFrame(frame);
}
function interact(){
  manual=true;period=0;
  stage.style.setProperty('--progress','1');
  schedule();
}
// Fijar el ángulo real al tomar el reloj. Al soltarlo, el balanceo se recupera
// alrededor de esa nueva orientación y el modelo elegido queda seleccionado.
function holdPose(){
  tx=rx;ty=ry;tz=rz;
  sway=0;vx=vy=0;
}
function orient(){
  [tx,ty,tz]=poses[idx];vx=vy=0;settle=0;
  schedule();
}
function switchTo(i,fromUser){
  if(!current)setup();
  if(fromUser)interact();
  if(i===idx)return;
  previous=idx;idx=i;
  sign=(i-previous+3)%3===1?1:-1;
  transition=reduce.matches?1:0;handOff=0;
  period=0;orient();
  const title=$('#watchName'),facts=$('.facts');
  title.textContent=info[i][0];facts.textContent=info[i][1];
  canvas.setAttribute('aria-label','Rolex '+info[i][0]+' en 3D');
  pulse=0;
  models.forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)));
  if(!reduce.matches){
    [title,facts].forEach((el,j)=>{
      el.getAnimations().forEach(a=>a.cancel());
      el.animate([
        {transform:'translateY('+sign*(j?13:29)+'px)',filter:'blur(5px)',opacity:0,clipPath:'inset(0 0 90% -2%)'},
        {transform:'none',filter:'none',opacity:1,clipPath:'inset(-15% -8% -20% -2%)'}
      ],{duration:875,delay:64+101*j,easing:'cubic-bezier(.17,.87,.24,1)',fill:'backwards'});
    });
    if(soft)clockFace.animate([{opacity:.28},{opacity:.78,offset:.32},{opacity:.28}],{duration:1120});
  }
  schedule();
}
function keepProductInSight(){
  const box=zone.getBoundingClientRect();
  if(box.top>=-12&&box.bottom<=innerHeight+12)return;
  const target=stage.offsetHeight<=innerHeight+10?stage:zone;
  target.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
}
models.forEach((el,i)=>el.onclick=()=>{switchTo(i,true);keepProductInSight()});
function bind(){
  canvas.onpointerdown=e=>{
    if(e.button!==0||grab!==null)return;
    interact();holdPose();impulse=.64;
    grab={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId};
    canvas.setPointerCapture(e.pointerId);canvas.classList.add('grab','pointerTurn');
    if(e.pointerType==='mouse')canvas.focus({preventScroll:true});
  };
  canvas.onpointermove=e=>{
    if(grab===null){
      const r=canvas.getBoundingClientRect();
      const mx=(e.clientX-r.left)/r.width-.5,my=(e.clientY-r.top)/r.height-.5;
      impulse=min(1,impulse+Math.hypot(mx-overX,my-overY)*.83);
      overX=mx;overY=my;return;
    }
    if(e.pointerId!==grab.id)return;
    const speed=4.82/min(W,H),dt=max(.012,(e.timeStamp-grab.t)*.001);
    const dx=(e.clientX-grab.x)*speed,dy=(e.clientY-grab.y)*speed;
    ty+=dx;tx+=dy;
    impulse=min(1,impulse+.9*Math.hypot(dx,dy));
    lightSpin=damp(lightSpin,clamp((dx-.44*dy)/dt,-4.5,4.5),.33);
    vx=damp(vx,clamp(dx/dt,-6,6),.44);vy=damp(vy,clamp(dy/dt,-6,6),.44);
    grab.x=e.clientX;grab.y=e.clientY;grab.t=e.timeStamp;schedule();
  };
  canvas.onpointerleave=()=>{overX=overY=0};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(!grab||grab.id!==e.pointerId)return;
    if(reduce.matches||e.timeStamp-grab.t>80)vx=vy=0;
    // Preserve precision for short gestures. The light continues its
    // travel independently, even as the object settles into the hand.
    vx*=.61;vy*=.61;
    grab=null;settle=0;canvas.classList.remove('grab');overX=overY=0;schedule();
  };
  canvas.onblur=()=>canvas.classList.remove('pointerTurn');
  canvas.onkeydown=e=>{
    canvas.classList.remove('pointerTurn');
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();interact();
    if(!settle&&!e.repeat)holdPose();
    settle=.35;
    tx+=e.key==='ArrowDown'?.23:e.key==='ArrowUp'?-.23:0;
    ty+=e.key==='ArrowRight'?.23:e.key==='ArrowLeft'?-.23:0;
  };
}
function ease(t){t=clamp(t);return t*t*(3-2*t)}
function pose(piece,t,dx=0,side=0){
  const arrive=(1-entry)**3,spring=sin(PI*entry*1.54)*arrive;
  const turn=sin(transition*PI);
  piece.pivot.rotation.set(rx-.19*arrive,ry+side*(dx*1.12+.12*turn)-.85*arrive-.38*spring,
    rz-side*dx*.19-.35*arrive+.045*side*turn,'YXZ');
  piece.pivot.position.set(side*dx*min(camera.right*.44,1.46),t+.115*turn-.4*arrive,-1.45*dx-2.8*arrive);
  piece.pivot.scale.setScalar(1-.52*dx);
  piece.group.position.z=1.15;
  const [hour,minute,second]=piece.hands;
  hour.rotation.z=-tau*(10+10/60+seconds/3600)/12;
  minute.rotation.z=-tau*(10+seconds/60)/60;
  second.rotation.z=-tau*(Math.floor(seconds*8)/8+31)/60;
}
function illumination(dt,delta){
  const staticMode=reduce.matches;
  pulse=staticMode?1:clamp(pulse+dt*.64);
  const sweep=staticMode?0:sin(pulse*PI);
  const velocity=min(1,Math.hypot(vx,vy)*.16);
  impulse*=Math.exp(-dt*2.42);
  const movement=min(1,velocity+.72*impulse);
  const activity=staticMode?0:clamp(.23+sweep*.51+movement*.45+.12*sin(elapsed*1.82)+.31*delta);
  const k=staticMode?1:1-Math.exp(-dt*6.8);
  glow=damp(glow,activity,k);
  const dst=ease(transition);
  if(!staticMode){
    lightSpin*=Math.exp(-dt*3.24);
    followThrough=damp(followThrough,lightSpin,1.-Math.exp(-dt*6.75));
    lightTravel+=followThrough*dt;
    track+=dt*(.65+.24*cos(elapsed*.86)+.075*sin(elapsed*1.28)+.65*movement+.71*followThrough)+sign*(dst-handOff)*1.57;
    handOff=dst;
  }
  phase=staticMode?.61:track+horizontal*.98-vertical*.61+scroll*.66+.42*sin(ry)+.2*sin(rx);
  const ray=pulse<1?damp(-1.79,1.79,ease(pulse)):1.74*sin(phase+.613)+.29*horizontal;
  for(let i=0;i<3;i++)lightColor[i]=damp(lightColor[i],info[idx][2][i],k);
  lightingPhase(elapsed,ray,staticMode?0:(pulse===1?.38:.76)*(.67+.33*glow),lightColor);
  if(!soft){
    rig(elapsed,phase,delta,sign,horizontal,vertical,glow,lightColor);
    return;
  }
  const tint=lightColor.map(Math.round).join(',');
  const unit=min(W,H)/540;
  const angle=elapsed*1.48+ry*2+rz+delta;
  const a=cos(angle)*unit*(4.5+5*glow),b=sin(angle)*unit*(3+4*glow);
  const alpha=.27+.29*glow;
  const halo=.20+.24*glow;
  canvas.style.filter='drop-shadow('+a.toFixed(1)+'px '+b.toFixed(1)+'px '+(unit*(7+glow*4)).toFixed(1)+'px rgba('+tint+','+alpha.toFixed(2)+')) drop-shadow(0 0 '+(unit*(21+glow*9)).toFixed(1)+'px rgba('+tint+','+halo.toFixed(2)+'))';
}
function frame(now){
  raf=0;
  if(document.hidden||!vis||!current||loading())return;
  const gap=last?now-last:16;
  const idle=innerWidth<=760&&!grab&&transition===1&&entry===1&&!settle&&Math.hypot(vx,vy)<.15;
  const fps=soft?24:idle?30:60;
  if(last&&gap<1000/fps-.9){schedule();return}
  const dt=min(gap*.001,.085);
  last=now;
  if(proof){
    entry=1;entryActive=true;rx=.186;ry=-.368;rz=-.245;elapsed=2.03;seconds=0;track=2.64;glow=.56;pulse=.68;
  }else if(!reduce.matches){elapsed+=dt;seconds+=dt}
  const bounds=zone.getBoundingClientRect();
  if(!entryActive&&bounds.top<innerHeight*.96&&bounds.bottom>0)entryActive=true;
  const auto=!manual&&!reduce.matches;
  if(auto&&entryActive&&bounds.bottom>0&&bounds.top<innerHeight){
    period+=dt;
    if(period>8.5)switchTo((idx+1)%3,false);
  }
  stage.style.setProperty('--progress',auto?String(period/8.5):'1');
  transition=reduce.matches?1:min(1,transition+dt/.96);
  const t=transition,b=1-Math.pow(1-t,4);
  // El reloj sale antes de preparar el siguiente. Nunca se dibujan dos a la vez.
  const cut=.265;
  if(t>=cut&&current.model!==idx){
    scene.remove(current.pivot);
    current=getModel(idx);scene.add(current.pivot);
    rx=tx;ry=ty;rz=tz;
  }
  if(!grab){
    const decel=Math.exp(-dt*8.2),distance=(1.-decel)/8.2;
    tx+=vy*distance;ty+=vx*distance;vx*=decel;vy*=decel;
  }
  // El gesto guía la rotación y la altura sigue oscilando, incluso mientras se arrastra.
  settle=max(0,settle-dt);
  sway=reduce.matches||grab||settle>0?0:damp(sway,1,1-Math.exp(-dt*2.85));
  const k=reduce.matches?1:1-Math.exp(-dt*(grab?34:8));
  if(entryActive)entry=reduce.matches?1:clamp(entry+dt*.62);
  const inertia=1-Math.exp(-dt*4.85);
  horizontal=damp(horizontal,reduce.matches?0:overX,inertia);
  vertical=damp(vertical,reduce.matches?0:overY,inertia);
  scroll=damp(scroll,clamp((innerHeight*.5-bounds.top-bounds.height*.5)/innerHeight,-.48,.48),k);
  rx=damp(rx,tx+sway*(.135*sin(elapsed*.877)+vertical*.485+.21*scroll),k);
  ry=damp(ry,ty+sway*(.273*sin(elapsed*.749)+horizontal*.75+.31*scroll),k);
  rz=damp(rz,tz+sway*(.084*cos(elapsed*.91)+.085*scroll-.059*horizontal),k);
  altitude=reduce.matches?0:damp(altitude,.077*sin(elapsed*1.08)+.115*scroll,1-Math.exp(-dt*5));
  const exit=t<cut;
  const travel=exit?ease(t/cut):1-ease((t-cut)/(1-cut));
  if(t<1||canvas.style.opacity)canvas.style.opacity=t===1?'':String(1-ease((travel-.48)/.52));
  pose(current,altitude,travel,exit?-sign:sign);
  if(soft)clockFace.style.transform='translate(-50%,-50%) rotate('+(ry*.28+sign*(1-b)*PI)+'rad) scale('+(1+.25*(1-b))+')';
  paint(dt,t);
  catchLight(current);
  if(!proof&&(!reduce.matches||transition<1||grab))schedule();
}
function paint(dt,t){
  illumination(dt,sin(t*PI));
  if(!soft)renderer.shadowMap.needsUpdate=true;
  renderer.render(scene,camera);
  if(!soft)optics.render(current,camera,elapsed,phase,track+.42*lightTravel,glow,
    sin(PI*t)**2,lightColor,horizontal,vertical,rx,ry,reduce.matches?0:clamp(impulse+Math.abs(followThrough)*.27));
  painted=true;
}
function observe(on){
  vis=on;last=0;
  if(vis&&!loading()){setup();schedule()}
  else{cancelAnimationFrame(raf);raf=0}
}
if(proof)observe(true);
else new IntersectionObserver(entries=>observe(entries.at(-1).isIntersecting),{rootMargin:'145px 0px'}).observe(stage);
new ResizeObserver(size).observe(zone);
document.addEventListener('visibilitychange',()=>{last=0;schedule()});
reduce.addEventListener('change',()=>{period=0;settle=0;vx=vy=0;schedule()});
window.addEventListener('if:reveal',()=>observe(vis),{once:true});
window.ifIntro?.prepare('watch',async()=>{
  if(painted||proof)return;
  const yieldTurn=()=>new Promise(resolve=>setTimeout(resolve,0));
  ensureRenderer();
  await yieldTurn();
  if(painted)return;
  setup();
  await yieldTurn();
  if(painted||!W||!H)return;
  if(!soft&&renderer.compileAsync){
    await renderer.compileAsync(scene,camera);
    await yieldTurn();
  }
  if(painted)return;
  // Apenas un fotograma para las texturas, las sombras y la composición final.
  // El movimiento y el primer cambio de modelo empiezan al entrar en pantalla.
  pose(current,0);
  paint(0,transition);
});

