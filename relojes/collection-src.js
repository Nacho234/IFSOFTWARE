import * as T from 'three';
import {timepiece,assemble} from './watch-model.js';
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
let manual=false,period=0,rx=.21,ry=-.34,rz=-.25,altitude=0,painted=false;
let current=null,rig=null,optics=null,phase=.28,track=.28;
let entry=reduce.matches?1:0,entryActive=false,handOff=1;
const duration=1.85,startMix=.34,endMix=.66;
let selected=0,label=0,blending=false,blend=1;
const title=$('#watchName'),facts=$('.facts');
const cache=[],builders=[],clockFace=$('#ticks');
const flare=document.createElement('span'),position=new T.Vector3(),worldNormal=new T.Vector3(),axis=new T.Vector3(0,0,1);
flare.setAttribute('aria-hidden','true');flare.className='glint';zone.appendChild(flare);
function catchLight(piece,left,top){
  if(reduce.matches){flare.style.opacity='0';return}
  const mat=piece.rim.matrixWorld;
  worldNormal.copy(axis).transformDirection(mat);
  const arc=phase-rz-.17*worldNormal.x;
  position.set(.975*cos(arc),.975*sin(arc),.195).applyMatrix4(mat).project(camera);
  const inc=.5+.5*cos(phase*2.04+worldNormal.x*3.1+worldNormal.y*1.45);
  const intensity=clamp((.57*Math.pow(inc,17)+.69*Math.pow(sin(pulse*PI),9))*ease((worldNormal.z-.32)*1.92)*ease(entry*1.5));
  const w=left+W*(position.x+1)/2,h=top+H*(1-position.y)/2;
  flare.style.opacity=String(intensity);
  flare.style.transform='translate3d('+w.toFixed(2)+'px,'+h.toFixed(2)+'px,0) translate(-50%,-50%) rotate('+(-.27+sin(arc)*.095-worldNormal.x*.20)+'rad) scale('+(intensity*.54+.46)+')';
}
function mount(p){
  p.group.position.z=1.15;
  // Sólo giran el pivote y las tres agujas. Las matrices locales de las
  // demás piezas son constantes, aunque su matriz mundial siga cambiando.
  p.group.traverse(o=>{
    if(!p.hands.includes(o)){o.updateMatrix();o.matrixAutoUpdate=false}
  });
  if(!soft){
    p.band.traverse(o=>{if(o.isMesh)o.receiveShadow=true});
    for(const part of [p.body,p.rim,p.back])part.traverse(o=>{
      if(o.isMesh&&!o.material.transparent)o.castShadow=true;
    });
  }
  p.pivot=new T.Group();p.pivot.add(p.group);
  return p;
}
// Construir el próximo modelo por partes y subir una textura por turno.
// El reloj en pantalla sigue dibujándose durante toda la preparación.
function* prepare(i,initial=false){
  const p=mount(yield* assemble(i));
  if(!soft&&renderer.initTexture){
    const maps=new Set();
    p.group.traverse(o=>{if(o.material?.map)maps.add(o.material.map)});
    for(const map of maps){yield;renderer.initTexture(map)}
    if(!initial){
      yield;
      renderer.compileAsync?.(p.pivot,camera,scene).catch(()=>{});
    }
  }
  return p;
}
function prepareStep(i){
  if(cache[i])return;
  const build=builders[i]??=prepare(i);
  const deadline=performance.now()+4;
  do{
    const part=build.next();
    if(part.done){cache[i]=part.value;builders[i]=null;return}
  }while(performance.now()<deadline);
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
}
function setup(){
  // Si se libera la portada durante la preparación, su tarea sigue siendo
  // la única propietaria del armado y programa el primer frame al terminar.
  if(current||builders[idx])return;
  ensureRenderer();
  current=cache[idx]??=mount(timepiece(idx));scene.add(current.pivot);
  size();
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
function startChange(i){
  previous=current.model;
  idx=i;
  sign=(idx-previous+3)%3===1?1:-1;
  transition=0;handOff=0;period=0;blending=false;
}
function switchTo(i,fromUser){
  if(!current)setup();
  if(fromUser){
    if(!manual)stage.style.setProperty('--progress','1');
    manual=true;period=0;
  }
  selected=i;
  models.forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)));
  if(!current)return;
  // Antes del reflejo se puede cambiar de destino. Durante el barrido se
  // conserva sólo la última selección, sin cortar el giro a mitad de camino.
  if(transition<startMix)idx=i;
  else if(transition===1&&i!==current.model)startChange(i);
  schedule();
}
function caption(t){
  const i=t<.5?previous:idx;
  if(label!==i){
    label=i;title.textContent=info[i][0];facts.textContent=info[i][1];
    canvas.setAttribute('aria-label','Rolex '+info[i][0]+' en 3D');
  }
  if(t===1&&!title.style.transform)return;
  for(const el of [title,facts]){
    const sub=el===facts;
    const distance=t<.5?-ease((t-(sub?.20:.14))/(sub?.28:.32)):1-ease((t-(sub?.55:.50))/(sub?.37:.36));
    el.style.opacity=t===1?'':String(1-Math.abs(distance));
    el.style.transform=t===1?'':'translate3d(0,'+(distance*(sub?9:15)).toFixed(2)+'px,0)';
  }
}
function advance(dt){
  if(reduce.matches){
    idx=selected;transition=1;
    if(!cache[idx]){cache[idx]=mount(timepiece(idx));builders[idx]=null}
  }
  else if(transition===1&&selected!==idx)startChange(selected);
  if(!cache[idx])prepareStep(idx);
  // No pasar al reflejo hasta que exista la geometría. Ante un dispositivo
  // lento, la vista saliente sigue flotando en lugar de quedar en blanco.
  transition=min(cache[idx]?1:startMix-.001,transition+min(.05,dt)/duration);
  if(transition>=startMix&&current.model!==idx){
    scene.remove(current.pivot);current=cache[idx];scene.add(current.pivot);
    blending=!reduce.matches;
  }
  blend=blending?clamp((transition-startMix)/(endMix-startMix)):1;
  if(blend===1)blending=false;
  caption(transition);
}
function keepProductInSight(){
  const box=zone.getBoundingClientRect();
  if(box.top>=-12&&box.bottom<=innerHeight+12)return;
  const target=stage.offsetHeight<=innerHeight+10?stage:zone;
  target.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
}
models.forEach((el,i)=>el.onclick=()=>{switchTo(i,true);keepProductInSight()});
function ease(t){t=clamp(t);return t*t*(3-2*t)}
function pose(piece,y,lift=0){
  const arrive=(1-entry)**3,spring=sin(PI*entry*1.54)*arrive;
  piece.pivot.rotation.set(rx-.19*arrive,ry-.85*arrive-.38*spring,rz-.35*arrive,'YXZ');
  piece.pivot.position.set(sign*.12*(transition-.5)*lift,y+.105*lift-.4*arrive,-.12*lift-2.8*arrive);
  piece.pivot.scale.setScalar(1-.035*lift);
  const [hour,minute,second]=piece.hands;
  hour.rotation.z=-tau*(10+10/60+seconds/3600)/12;
  minute.rotation.z=-tau*(10+seconds/60)/60;
  second.rotation.z=-tau*(Math.floor(seconds*8)/8+31)/60;
}
function illumination(dt,delta){
  const staticMode=reduce.matches;
  pulse=staticMode?1:clamp(pulse+dt*.64);
  const sweep=staticMode?0:sin(pulse*PI);
  const activity=staticMode?0:clamp(.23+sweep*.51+.12*sin(elapsed*1.82)+.28*delta);
  const k=staticMode?1:1-Math.exp(-dt*6.8);
  glow=damp(glow,activity,k);
  const dst=ease(transition);
  if(!staticMode){
    track+=dt*(.65+.24*cos(elapsed*.86)+.075*sin(elapsed*1.28))+sign*(dst-handOff)*1.12;
    handOff=dst;
  }
  phase=staticMode?.61:track+scroll*.66+.42*sin(ry)+.2*sin(rx);
  const ray=pulse<1?damp(-1.79,1.79,ease(pulse)):1.74*sin(phase+.613);
  const tintMix=ease((transition-.19)/.62);
  for(let i=0;i<3;i++)lightColor[i]=damp(info[previous][2][i],info[idx][2][i],tintMix);
  lightingPhase(elapsed,ray,staticMode?0:(pulse===1?.38:.76)*(.67+.33*glow),lightColor);
  if(!soft){
    rig(elapsed,phase,delta,sign,0,0,glow,lightColor);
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
  const idle=innerWidth<=760&&transition===1&&entry===1;
  const fps=soft?24:idle?30:60;
  if(last&&gap<1000/fps-.9){schedule();return}
  const dt=min(gap*.001,.085);
  last=now;
  if(proof){
    entry=1;entryActive=true;rx=.186;ry=-.368;rz=-.245;elapsed=2.03;seconds=0;track=2.64;glow=.56;pulse=.68;
  }else if(!reduce.matches){elapsed+=dt;seconds+=dt}
  const bounds=zone.getBoundingClientRect();
  const left=canvas.offsetLeft,top=canvas.offsetTop;
  if(!entryActive&&bounds.top<innerHeight*.96&&bounds.bottom>0)entryActive=true;
  const auto=!manual&&!reduce.matches;
  if(auto&&entryActive&&bounds.bottom>0&&bounds.top<innerHeight){
    period+=dt;
    if(period>8.5)switchTo((idx+1)%3,false);
  }
  if(!manual)stage.style.setProperty('--progress',auto?String(period/8.5):'1');
  advance(dt);
  const t=transition,up=ease(t/.395),down=ease((t-.585)/.415),lift=up-down;
  const from=poses[previous],to=poses[idx],sway=reduce.matches?0:1-.92*lift;
  const k=reduce.matches?1:1-Math.exp(-dt*(8+lift*6));
  if(entryActive)entry=reduce.matches?1:clamp(entry+dt*.62);
  scroll=damp(scroll,clamp((innerHeight*.5-bounds.top-bounds.height*.5)/innerHeight,-.48,.48),k);
  // Una sola trayectoria. Ambos modelos pasan por la misma orientación de
  // frente durante el reflejo, sin reiniciar la altura ni el ángulo al cambiar.
  const x=from[0]*(1-up)+.098*lift+to[0]*down;
  const y=from[1]*(1-up)+sign*(t-.5)*.19*lift+to[1]*down;
  const z=from[2]*(1-up)-.058*lift+to[2]*down;
  rx=damp(rx,x+sway*(.135*sin(elapsed*.877)+.21*scroll),k);
  ry=damp(ry,y+sway*(.273*sin(elapsed*.749)+.31*scroll),k);
  rz=damp(rz,z+sway*(.084*cos(elapsed*.91)+.085*scroll),k);
  altitude=reduce.matches?0:damp(altitude,.077*sin(elapsed*1.08)+.115*scroll,1-Math.exp(-dt*5));
  pose(current,altitude,lift);
  if(soft)clockFace.style.transform='translate(-50%,-50%) rotate('+(ry*.28+track*.16)+'rad) scale('+(1+.05*lift)+')';
  paint(dt,t);
  catchLight(current,left,top);
  if(!proof&&(!reduce.matches||transition<1))schedule();
}
function paint(dt,t){
  illumination(dt,sin(t*PI)**2);
  if(!soft)renderer.shadowMap.needsUpdate=true;
  if(soft)renderer.render(scene,camera,blend,sign);
  else renderer.render(scene,camera);
  if(!soft)optics.render(current,camera,elapsed,phase,track,glow,
    sin(PI*t)**2,lightColor,0,0,rx,ry,0,W,H,blend,sign);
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
reduce.addEventListener('change',()=>{period=0;schedule()});
window.addEventListener('if:reveal',()=>observe(vis),{once:true});
window.ifIntro?.prepare('watch',async()=>{
  if(painted||proof)return;
  const yieldTurn=()=>new Promise(resolve=>setTimeout(resolve,0));
  ensureRenderer();
  const first=idx;
  if(!cache[first]){
    builders[first]??=prepare(first,true);
    do{
      await yieldTurn();
      prepareStep(first);
    }while(!cache[first]);
  }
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

