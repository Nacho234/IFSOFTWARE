import * as T from 'three';
import {timepiece} from './watch-model.js';
import {studioRig} from './studio-light.js';
import {opticalStage} from './optics.js';
import {lightingPhase} from './finishes.js';
import {movement} from './movement.js';
import {softRenderer} from './software.js';
import './sculpture.js';

const $=s=>document.querySelector(s);
const proof=document.documentElement.classList.contains('proof');
const stage=$('#relojes'),zone=$('.showcase'),cycle=$('#cycling'),macro=$('#closeup'),home=$('#homeWatch');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const models=[...document.querySelectorAll('[data-model]')];
const info=[
 ['Submariner Date','41 mm  ·  Oyster  ·  Bisel verde',[40,187,131]],
 ['Cosmograph Daytona','40 mm  ·  Oyster  ·  Esfera blanca',[176,189,205]],
 ['Datejust 41','41 mm  ·  Jubilee  ·  Esfera azul',[61,130,238]]
];
const lightColor=info[0][2].slice();
const parts=$('#pieces'), poses=[[.18,-.32,-.26],[.14,.23,.21],[.25,-.34,-.17]];
let opened=false,spread=0,dolly=0,pulse=0,glow=0,scroll=0;
let canvas=$('#watchStage'),renderer=null,soft=false,scene=new T.Scene();
let camera=new T.PerspectiveCamera(23,1,.1,50);
camera.position.z=13.2;
const {sin,cos,PI,min,max}=Math,tau=PI*2;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const damp=(a,b,n)=>a+(b-a)*n;
let W=1,H=1,vis=false,raf=0,last=0,elapsed=0,seconds=0,previous=0,idx=0,transition=1,sign=1;
let spin=true,auto=!reduce.matches,period=0,zoom=0,boost=0,tx=.21,ty=-.34,tz=-.25,rx=tx,ry=ty,rz=tz,vx=0,vy=0,focus=false;
let overX=0,overY=0,grab=null,current=null,out=null;
let rig=null,optics=null,phase=.28,track=.28,horizontal=0,vertical=0;
let impulse=0,entry=reduce.matches?1:0,entryActive=false,handOff=1;
let lightSpin=0,followThrough=0,lightTravel=0;
const cache=[],clockFace=$('#ticks');
const flare=document.createElement('span'),position=new T.Vector3(),worldNormal=new T.Vector3(),axis=new T.Vector3(0,0,1);
flare.setAttribute('aria-hidden','true');flare.className='glint';zone.appendChild(flare);
function catchLight(piece){
  if(reduce.matches||spread>.15){flare.style.opacity='0';return}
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
const atRest=()=>reduce.matches&&!auto;
function getModel(i){
  if(cache[i])return cache[i];
  const p=timepiece(i);
  p.band.traverse(o=>{if(o.isMesh)o.receiveShadow=true});
  for(const part of [p.body,p.rim,p.back])part.traverse(o=>{
    if(o.isMesh&&!o.material.transparent)o.castShadow=true;
  });
  p.handShadows=[];
  p.needles.traverse(o=>{if(o.isMesh&&o.material.userData.handShadow)p.handShadows.push(o)});
  p.pivot=new T.Group();p.pivot.add(p.group);scene.add(p.pivot);
  p.pivot.visible=false;
  cache[i]=p;
  return p;
}
function setup(){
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
  current=getModel(idx);current.pivot.visible=true;
  size();setAuto(auto);
  const prepare=()=>{for(let i=0;i<3;i++)if(!cache[i]){getModel(i);setTimeout(prepare,120);break}};
  setTimeout(prepare,420);
}
function size(){
  if(!renderer)return;
  W=canvas.clientWidth;H=canvas.clientHeight;
  if(!W||!H)return;
  const height=max(5.25,4.94*H/W),width=height*W/H;
  if(!soft){camera.aspect=W/H;camera.fov=360/PI*Math.atan(height/(2*camera.position.z))}
  camera.top=height/2;camera.bottom=-height/2;camera.left=-width/2;camera.right=width/2;
  camera.updateProjectionMatrix();
  const ratio=soft?min(1.85,812/max(W,H)):min(2.0,1510/max(W,H));
  if(soft){canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)}
  else renderer.setSize(Math.round(W*ratio),Math.round(H*ratio),false);
  schedule();
}
function schedule(){
  if(vis&&!document.hidden&&!raf)raf=requestAnimationFrame(frame);
}
function setAuto(value){
  auto=value;period=0;
  if(!value){entry=1;entryActive=true}
  cycle.setAttribute('aria-pressed',String(auto));
  cycle.setAttribute('aria-label',cycle.title=auto?'Pausar carrusel':'Iniciar carrusel');
  if(value){reset();spin=true}
  schedule();
}
function reset(){
  [tx,ty,tz]=poses[idx];vx=vy=0;focus=false;boost=0;opened=false;
  if(!spin&&!reduce.matches){
    rx=tx+Math.atan2(sin(rx-tx),cos(rx-tx));
    ry=ty+Math.atan2(sin(ry-ty),cos(ry-ty));
  }
  spin=auto;updateZoom();
}
function updateZoom(){
  macro.textContent=focus?'Reloj completo':'Ver esfera';
  macro.setAttribute('aria-pressed',String(focus));
  parts.textContent=opened?'Unir piezas':'Ver piezas';
  parts.setAttribute('aria-pressed',String(opened));
  $('#dragHint').textContent=opened?'Arrastrá para ver cada capa':'Arrastrá para girar el reloj';
  schedule();
}
function switchTo(i,manual){
  if(!renderer)setup();
  if(manual)setAuto(false);
  if(i===idx){reset();return}
  if(out)out.pivot.visible=false;
  out=current;previous=idx;idx=i;
  sign=(i-previous+3)%3===1?1:-1;
  current=getModel(i);current.pivot.visible=true;
  transition=reduce.matches?1:0;
  handOff=0;
  if(transition===1){out.pivot.visible=false;out=null}
  period=0;reset();spin=true;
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
cycle.onclick=()=>setAuto(!auto);
home.onclick=()=>{setAuto(false);reset();pulse=.06};
parts.onclick=()=>{
  setAuto(false);spin=false;vx=vy=0;focus=false;boost=0;opened=!opened;
  if(opened){
    tx=-.245;ty=1.16;tz=.095;
    rx=tx+Math.atan2(sin(rx-tx),cos(rx-tx));
    ry=ty+Math.atan2(sin(ry-ty),cos(ry-ty));
  }else reset();
  pulse=.1;updateZoom();
  keepProductInSight();
};
macro.onclick=()=>{
  setAuto(false);spin=false;vx=vy=0;focus=!focus;opened=false;pulse=.1;
  if(focus){
    rx=Math.atan2(sin(rx),cos(rx));ry=Math.atan2(sin(ry),cos(ry));
    tx=ty=tz=0;boost=1;
  }else reset();
  updateZoom();keepProductInSight();
};
function bind(){
  canvas.onpointerdown=e=>{
    if(e.button!==0||grab!==null)return;
    setAuto(false);spin=false;vx=vy=0;tx=rx;ty=ry;impulse=.64;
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
    const speed=4.82/min(W,H)/(1+.64*zoom),dt=max(.012,(e.timeStamp-grab.t)*.001);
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
    const brake=opened?.37:focus?.36:.61;
    vx*=brake;vy*=brake;
    grab=null;canvas.classList.remove('grab');overX=overY=0;schedule();
  };
  canvas.onblur=()=>canvas.classList.remove('pointerTurn');
  canvas.onkeydown=e=>{
    canvas.classList.remove('pointerTurn');
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','-','+','='].includes(e.key))return;
    e.preventDefault();setAuto(false);spin=false;
    if(e.key==='Home')reset();
    else if(e.key==='-'||e.key==='+'||e.key==='='){
      opened=false;boost=clamp(boost+(e.key==='-'?-.22:.22));focus=boost>0;updateZoom();
    }else{
      tx+=e.key==='ArrowDown'?.23:e.key==='ArrowUp'?-.23:0;
      ty+=e.key==='ArrowRight'?.23:e.key==='ArrowLeft'?-.23:0;
    }
  };
}
function ease(t){t=clamp(t);return t*t*(3-2*t)}
function pose(piece,t,u,dx=0,side=0){
  const f=ease(spread),r=Math.sin(dx*PI);
  const arrive=(1-entry)**3,spring=sin(PI*entry*1.54)*arrive;
  const turn=sin(transition*PI)*(1-transition);
  piece.pivot.rotation.set(rx+.19*r-.19*arrive,ry+side*(dx*1.54+r*.18)-.85*arrive-.38*spring,
    rz+side*dx*.47-.35*arrive+.06*side*turn,'YXZ');
  piece.pivot.position.set(side*dx*min(camera.right*.70,2.21),t+side*.31*r-.4*arrive,-3.11*dx-2.8*arrive);
  const retreat=max(.0001,1-dx**2.3);
  // The movement, back and glass stay within the bracelet's span. Allow a
  // little space for perspective when the user rotates the open watch.
  const separatedFit=min(1,camera.right/3.17,camera.top/2.91);
  const fitted=damp(1,separatedFit,ease(spread/.72));
  piece.pivot.scale.setScalar((1+u*(min(camera.right,camera.top)/1.215-1))*retreat*fitted);
  piece.group.position.z=1.15*(1-u)*(1-f)+.32*f;
  piece.dial.position.z=.49*ease((spread-.23)/.77);
  piece.needles.position.z=.92*ease((spread-.155)/.8);
  piece.rim.position.z=1.41*ease((spread-.075)/.82);
  piece.cover.position.z=1.87*ease(spread/.83);
  piece.rim.rotation.z=.14*Math.sin(f*PI);
  for(const shadow of piece.handShadows)shadow.visible=spread<.185;
  const rear=ease(spread/.84);
  piece.back.position.z=-2.03*rear;
  piece.back.rotation.z=-3.64*rear;
  if(spread>0&&!piece.mech){
    piece.mech=movement(piece.model===1);
    piece.group.add(piece.mech.root);
  }
  if(piece.mech){
    const {root,update}=piece.mech;
    root.visible=spread>0;
    if(root.visible){
      root.position.z=.084-.62*ease((spread-.25)/.75);
      update(seconds,ease((spread-.13)/.87),vx-.33*vy,reduce.matches);
    }
  }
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
  lightingPhase(elapsed,ray,staticMode?0:(pulse===1?.38:.76)*(.67+.33*glow),spread,lightColor);
  if(!soft){
    rig(elapsed,phase,delta,sign,horizontal,vertical,glow,spread,lightColor);
    return;
  }
  const tint=lightColor.map(Math.round).join(',');
  const unit=min(W,H)/540;
  const angle=elapsed*1.48+ry*2+rz+delta;
  const a=cos(angle)*unit*(4.5+5*glow),b=sin(angle)*unit*(3+4*glow);
  const alpha=(.27+.29*glow)*(1-.53*zoom)*(1-.25*spread);
  const halo=(.20+.24*glow)*(1-.4*zoom);
  canvas.style.filter='drop-shadow('+a.toFixed(1)+'px '+b.toFixed(1)+'px '+(unit*(7+glow*4)).toFixed(1)+'px rgba('+tint+','+alpha.toFixed(2)+')) drop-shadow(0 0 '+(unit*(21+glow*9)).toFixed(1)+'px rgba('+tint+','+halo.toFixed(2)+'))';
}
function frame(now){
  raf=0;
  if(document.hidden||!vis||!renderer)return;
  const gap=last?now-last:16;
  const fps=soft?28:60;
  if(last&&gap<1000/fps-.9){schedule();return}
  const dt=min(gap*.001,.085);
  last=now;
  if(proof){
    entry=1;entryActive=true;rx=.186;ry=-.368;rz=-.245;elapsed=2.03;seconds=0;track=2.64;glow=.56;pulse=.68;
  }else if(!reduce.matches){elapsed+=dt;seconds+=dt}
  if(auto){
    period+=dt;
    if(period>8.5)switchTo((idx+1)%3,false);
  }
  stage.style.setProperty('--progress',auto?String(period/8.5):'1');
  transition=reduce.matches?1:min(1,transition+dt*.91);
  const t=transition,b=1-Math.pow(1-t,4);
  if(!grab){
    const decel=Math.exp(-dt*8.2),distance=(1.-decel)/8.2;
    tx+=vy*distance;ty+=vx*distance;vx*=decel;vy*=decel;
  }
  const breathe=spin&&!reduce.matches?1:0;
  const k=reduce.matches?1:1-Math.exp(-dt*(grab?34:opened?5.8:8));
  const bounds=zone.getBoundingClientRect();
  if(!entryActive&&bounds.top<innerHeight*.96&&bounds.bottom>0)entryActive=true;
  if(entryActive)entry=reduce.matches?1:clamp(entry+dt*.62);
  const inertia=1-Math.exp(-dt*4.85);
  horizontal=damp(horizontal,reduce.matches?0:overX,inertia);
  vertical=damp(vertical,reduce.matches?0:overY,inertia);
  scroll=damp(scroll,clamp((innerHeight*.5-bounds.top-bounds.height*.5)/innerHeight,-.48,.48),k);
  rx=damp(rx,tx+breathe*(.135*sin(elapsed*.877)+vertical*.485+.21*scroll),k);
  ry=damp(ry,ty+breathe*(.273*sin(elapsed*.749)+horizontal*.75+.31*scroll),k);
  rz=damp(rz,tz+breathe*(.084*cos(elapsed*.91)+.085*scroll-.059*horizontal),k);
  if(reduce.matches){dolly=boost;spread=opened?1:0}
  else{
    dolly+=clamp(boost-dolly,-dt*1.43,dt*1.43);
    spread=clamp(spread+(opened?1:-1)*dt*1.08);
  }
  zoom=ease(dolly)*(1-ease(spread/.53));
  const y=breathe*(.077*sin(elapsed*1.08)+.115*scroll);
  if(out){
    const dx=ease(t/.63);
    pose(out,y,0,dx,-sign);
    if(dx>=1){out.pivot.visible=false;out=null}
  }
  const part=clamp((t-.214)/.786);
  pose(current,y,zoom,(1-ease(part))*(1-part*.68),sign);
  if(soft)clockFace.style.transform='translate(-50%,-50%) rotate('+(ry*.28+sign*(1-b)*PI)+'rad) scale('+(1+.25*(1-b))+')';
  illumination(dt,sin(transition*PI));
  if(!soft)renderer.shadowMap.needsUpdate=true;
  renderer.render(scene,camera);
  if(!soft)optics.render(current,camera,elapsed,phase,track+.42*lightTravel,glow,zoom,ease(spread),
    sin(PI*t)**2,lightColor,horizontal,vertical,rx,ry,reduce.matches?0:clamp(impulse+Math.abs(followThrough)*.27));
  catchLight(current);
  if(!proof&&(!atRest()||transition<1||grab))schedule();
}
function observe(on){
  vis=on;last=0;
  if(vis){setup();schedule()}
  else{cancelAnimationFrame(raf);raf=0}
}
if(proof)observe(true);
else new IntersectionObserver(entries=>observe(entries.at(-1).isIntersecting),{rootMargin:'145px 0px'}).observe(stage);
new ResizeObserver(size).observe(zone);
document.addEventListener('visibilitychange',()=>{last=0;schedule()});
reduce.addEventListener('change',()=>{setAuto(!reduce.matches);schedule()});

