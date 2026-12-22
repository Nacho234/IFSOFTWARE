import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { prepareJBL } from './jbl-materials.js';
import { lightCards, motes } from './jbl-light.js';

const {sin,cos,PI,exp}=Math;
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const mix=(a,b,x)=>a+(b-a)*x;
const curve=x=>x*x*x*(10+x*(-15+6*x));
const ease=(t,start,end)=>curve(clamp((t-start)/(end-start)));
const wrap=angle=>Math.atan2(sin(angle),cos(angle));

// Offsets in mm with a shared origin for the two cups. The hinges travel
// with their arms, logos with covers, and sockets with the right shell.
const dx={almohadilla:-6,tela:16,marco:34,tornillos:52,bafle:72,diafragma:92,bobina:108,iman:124,
  carcasa:162,botones:162,placa:198,plaquita:190,bateria:204,brazo:238,bisagra:238,tapa:278,logo:278,terminal:40};
const dy={bisagra:26,vincha:92,fleje:70,espuma:50,acolchado:22,terminal:50};
const tracks=[
  'tapa logo','brazo bisagra','placa bateria plaquita','carcasa botones',
  'iman','bobina','diafragma','bafle tornillos','marco','tela','almohadilla',
];
const arch={terminal:2,vincha:3.1,fleje:4.6,espuma:6.1,acolchado:7.6};
function choreograph(model){
  const boxes=new Map();
  const parts=model.children.map(node=>{
    const [name,suffix]=node.name.split('_');
    const side=suffix==='D'?1:suffix==='I'?-1:0;
    const track=arch[name]??tracks.findIndex(names=>names.split(' ').includes(name));
    const pair=track+':'+side;
    const box=new T.Box3().setFromObject(node,true);
    if(!boxes.has(pair))boxes.set(pair,new T.Box3());
    boxes.get(pair).union(box);
    return {node,track,side,box,pair,name,
      offset:new T.Vector3((dx[name]||0)*side,dy[name]||0,0).multiplyScalar(.001)};
  });
  for(const part of parts){
    part.center=boxes.get(part.pair).getCenter(new T.Vector3());
    part.phase=part.track*1.37+part.side*.49;
  }
  return parts;
}

export async function createHeadphones(stage,renderer,wake,reduced){
  const section=stage.closest('#audio'),$=selector=>section.querySelector(selector);
  const action=$('.jblAction'),hint=$('.jblHint'),inside=$('.jblInside');
  const lines=Array.from(section.querySelectorAll('.jblTitle span,.jblTitle p'));
  const decoderPath='./media/jbl/meshopt.js';
  const [decoder,binary]=await Promise.all([import(decoderPath),fetch('media/jbl/jbl_tune720bt.bin').then(res=>{
    if(!res.ok)throw Error('No se pudo cargar el JBL');
    return res.arrayBuffer();
  })]);
  const gltf=await new GLTFLoader().setMeshoptDecoder(decoder.MeshoptDecoder).parseAsync(binary,'');
  const model=await prepareJBL(gltf.scene);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(22,1,.004,12);
  const parts=choreograph(model);
  const compact=matchMedia('(pointer:coarse), (max-width:760px)').matches;
  let reflections=lightCards(renderer,compact);
  scene.environment=reflections.texture;
  const dust=motes(scene);
  const key=new T.DirectionalLight(new T.Color(1,.97,.93),3.5);
  const rim=new T.DirectionalLight(new T.Color(1,.187,.024),4);
  const bounce=new T.DirectionalLight(new T.Color(1,.955,.89),1);
  const glow=new T.PointLight(new T.Color(1,.219,.044),.12);
  const center=new T.Vector3(0,.051,0),inv=new T.Quaternion(),point=new T.Vector3();
  scene.add(model,key,key.target,rim,bounce,glow);
  key.castShadow=true;
  const shadow=key.shadow;
  shadow.mapSize.setScalar(compact?896:1536);
  shadow.camera.near=.01;shadow.camera.far=3;
  shadow.autoUpdate=false;

  // The product always moves as a whole under the pointer. Only the one
  // explicit control starts a shot. No mesh raycasts or invisible tap areas.
  let phase='entry',seconds=0,grab=null,spin=0,pitch=0,yawOffset=0,pitchOffset=0,speed=0;
  let width=0,height=0,distance=0,lastShadow=-1,previousTime=0,clock=0,lastPhase='';
  const duration={entry:2.36,opening:3.18,closing:3.38};
  let closeYaw=0,closePitch=0,closeDistance=0;
  const atRest=()=>phase==='closed'||phase==='open';
  function label(open){
    const mode=open?'open':'closed';
    if(section.dataset.mode===mode)return;
    section.dataset.mode=mode;
    action.querySelector('span').textContent=open?'Volver a armar':'Desarmar';
  }
  function resting(open){
    phase=open?'open':'closed';
    label(open);
    action.disabled=false;
    action.removeAttribute('aria-disabled');
    section.removeAttribute('aria-busy');
    $('#jblStatus').textContent=open?'Auriculares desarmados':'Auriculares armados';
    stage.setAttribute('aria-label','JBL Tune 720BT en 3D, '+(open?'desarmados':'armados'));
    stage.style.cursor='';
  }
  function start(){
    if(!atRest())return;
    const bounds=section.getBoundingClientRect();
    if(bounds.height<=innerHeight+1&&(bounds.top<-2||bounds.bottom>innerHeight+2)){
      section.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
    }
    action.style.opacity='1';action.setAttribute('aria-disabled','true');
    section.setAttribute('aria-busy','true');
    phase=phase==='open'?'closing':'opening';
    seconds=0;grab=null;speed=0;spin=pitch=0;
    if(phase==='closing'){
      // Keep the view chosen by the visitor. Do not whip the camera back
      // to its initial orientation after a drag.
      closeYaw=yawOffset;closePitch=pitchOffset;closeDistance=distance;
      spin=closeYaw*ease(Math.abs(closeYaw),.42,1.1);
    }
    stage.style.cursor='default';wake();
  }
  action.onclick=start;
  stage.addEventListener('pointerdown',e=>{
    if(!atRest()||!e.isPrimary||e.button!==0||!stage.classList.contains('live'))return;
    grab={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
    speed=0;stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{
    if(!grab||grab.id!==e.pointerId)return;
    const delta=(e.clientX-grab.x)*5/Math.min(stage.clientWidth,970);
    spin=wrap(spin-delta);
    if(e.pointerType!=='touch')pitch=clamp(pitch+(e.clientY-grab.y)*.004,-.78,.64);
    speed=clamp(-delta*1000/Math.max(12,e.timeStamp-grab.time),-4,4);
    Object.assign(grab,{x:e.clientX,y:e.clientY,time:e.timeStamp});wake();
  });
  stage.addEventListener('lostpointercapture',e=>{
    if(!grab||grab.id!==e.pointerId)return;
    if(e.timeStamp-grab.time>90||reduced.matches)speed=0;
    grab=null;wake();
  });
  action.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();spin=wrap(spin+(e.key==='ArrowLeft'?.28:-.28));wake();
    }
    if(e.key==='Escape'&&phase==='open')start();
  };
  function typeFrame(){
    const open=phase==='open',entry=phase==='entry',opening=phase==='opening',closing=phase==='closing';
    // In the spot, JBL rises first, Tune follows ~220 ms later and the
    // tagline fades up last, as the product settles into the right third.
    const show=entry?seconds-.88:closing?seconds-2.16:0;
    lines.forEach((el,i)=>{
      const delay=[0,.22,.56][i];
      const f=entry||closing?ease(show,delay,delay+.46):opening?1-ease(seconds,0,.35):open?0:1;
      el.style.opacity=f.toFixed(3);el.style.translate='0 '+((1-f)*(opening?-15:17)).toFixed(1)+'px';
    });
    const caption=opening?ease(seconds,2.45,3.04):closing?1-ease(seconds,0,.4):Number(open);
    inside.style.opacity=caption.toFixed(3);
    inside.style.transform='translateY('+((1-caption)*16).toFixed(1)+'px)';
    if(!atRest()&&seconds>.42)label(opening);
    const cta=atRest()?1:Math.max(entry?0:1-ease(seconds,0,.29),ease(seconds,duration[phase]-.44,duration[phase]));
    action.style.opacity=cta.toFixed(3);
    hint.style.opacity=section.dataset.mode==='open'?'0':String(cta);
  }
  const shadows=renderer.shadowMap,save={enabled:shadows.enabled,type:shadows.type};
  let compilation;
  try{
    shadows.enabled=true;shadows.type=T.PCFSoftShadowMap;
    compilation=renderer.compileAsync?.(scene,camera);
  }finally{Object.assign(shadows,save)}
  await compilation;
  let typed=false;
  return {
    scene,
    restore(){
      reflections.dispose();reflections=lightCards(renderer,compact);
      scene.environment=reflections.texture;lastShadow=-1;
    },
    render(renderer,w,h,dt,t,x,y){
      const fixed=reduced.matches,portrait=w<=h;
      const now=performance.now()/1000;
      const step=dt===0?0:previousTime&&now-previousTime<.25?Math.min(.12,now-previousTime):dt;
      previousTime=now;
      if(!fixed)clock+=step;
      if(!atRest()){
        seconds+=step;typed=false;
        if(fixed||seconds>=duration[phase])resting(phase==='opening');
      }
      if(!typed){typeFrame();typed=atRest()}
      if(!section.hasAttribute('data-ready'))section.dataset.ready='';
      const follow=(a,b,rate)=>fixed?b:mix(a,b,1-exp(-rate*step));
      const resized=w!==width||h!==height;
      width=w;height=h;
      if(!grab&&Math.abs(speed)>.012){
        speed*=exp(-5.5*step);spin=wrap(spin+speed*step);
      }
      yawOffset=wrap(yawOffset+follow(0,wrap(spin-yawOffset),grab?28:7));
      pitchOffset=follow(pitchOffset,pitch,grab?25:7);
      const open=phase==='open',opening=phase==='opening',closing=phase==='closing',entry=phase==='entry';
      const p=atRest()?1:seconds/duration[phase];
      const spread=opening?ease(p,.17,.94):closing?1-ease(p,.09,.647):Number(open);
      const centerShot=opening?ease(p,.02,.37):closing?1-ease(p,.58,.965):entry?1-ease(p,.28,.89):Number(open);
      // Pass through a near-frontal view as the cups meet. Finish the
      // move toward the label only after the outer covers are seated.
      const align=closing?ease(p,0,.55):0;
      const reveal=closing?ease(p,.54,.98):0;
      if(closing){
        yawOffset=mix(closeYaw,spin,align);
        pitchOffset=closePitch*(1-align);
      }
      const arc=closing?(align-reveal)*(1-ease(Math.abs(closeYaw),.12,.85)):0;
      const spring=opening?sin(PI*ease(p,.12,.90)):0;
      const incoming=entry?1-ease(p,0,.78):0;
      const look=fixed?0:sin(clock*.66);
      const yaw=mix(.785,portrait?.68:.795,spread)+yawOffset+x*.062+.063*look
        -.59*incoming-.56*spring-.48*arc;
      const angle=mix(.049,.243,spread)+pitchOffset-.047*y+.14*spring+.08*incoming;
      const bank=closing&&portrait?1-ease(p,.255,.76):spread;
      const roll=mix(.045,portrait?.91:-.026,bank)+.012*look+.095*incoming+.072*spring;
      camera.rotation.set(-angle,yaw,roll,'YXZ');
      // Lift covers, release the hinges and fan out the smaller parts in
      // a travelling sequence. Closing seats the diaphragm before the shell.
      const hover=fixed?0:.0022*sin(clock*1.17);
      for(const part of parts){
        const {node,side,track,offset,center:pivot,phase:seed}=part;
        const lag=track*.022+(side===-1?.018:0);
        const seat=.022*(10-track);
        const u=opening?ease(p,.137+lag,.681+lag):closing?1-ease(p,.046+seat,.411+seat):Number(open);
        const lift=sin(u*PI)*(closing?.15:1);
        const weight=1-track*.054;
        const breathe=fixed?0:u*.012;
        const twist=(track<=1?.37:.125)*lift*side;
        node.rotation.set(lift*.078*cos(seed),twist+breathe*sin(clock*.53+seed),
          .095*lift*side+breathe*cos(clock*.64+seed));
        node.position.copy(pivot).sub(point.copy(pivot).applyQuaternion(node.quaternion)).addScaledVector(offset,u);
        node.position.y+=hover+weight*lift*(track===0?.021:.012)+.0012*u*(fixed?0:sin(clock*.7+seed));
        node.position.z+=lift*.024*side*weight;
        if(arch[part.name]!==undefined)node.position.y+=lift*.009;
      }
      // Protect the silhouette while pulling in behind the last pair of covers.
      const aspect=w/h,tan=Math.tan(camera.fov*Math.PI/360);
      const cx=portrait?.5:mix(.684,.5,centerShot);
      const cy=portrait?mix(.347,.455,centerShot):mix(.486,.456,centerShot);
      const frameW=portrait?.94:mix(.512,.93,centerShot);
      const frameH=portrait?mix(.58,.729,centerShot):mix(.824,.806,centerShot);
      center.set(.024*spread*sin(yaw)*cos(yaw)*2,.051+spread*.028,0);
      inv.copy(camera.quaternion).invert();
      let needed=mix(.204,portrait?.368:.585,spread)/(2*tan*(portrait?aspect*frameW:Math.max(.935,aspect*frameW)));
      for(const {node,box} of parts){
        for(let j=0;j<8;j++){
          point.set(j&1?box.min.x:box.max.x,j&2?box.min.y:box.max.y,j&4?box.min.z:box.max.z);
          point.applyQuaternion(node.quaternion).add(node.position).sub(center).applyQuaternion(inv);
          needed=Math.max(needed,point.z+Math.max(Math.abs(point.x)/(aspect*frameW),Math.abs(point.y)/frameH)/tan);
        }
      }
      if(resized&&closing)closeDistance=needed;
      if(closing)needed=Math.max(needed,closeDistance*(1-ease(p,.29,.85)));
      if(!distance||resized||fixed)distance=needed;
      else distance=Math.max(needed*.964,follow(distance,needed,needed>distance?14:6));
      const push=opening?.05*sin(PI*ease(p,0,.26)):0;
      const zoom=1+.115*spring+.12*incoming-push+.042*arc;
      camera.position.set(0,0,distance*zoom).applyQuaternion(camera.quaternion).add(center);
      camera.setViewOffset(w,h,(.5-cx)*w,(.5-cy)*h,w,h);camera.updateMatrixWorld();

      // Lighting follows the lens with a second, offset sweep at the lock.
      const lock=closing?sin(Math.PI*ease(p,.51,.744)):0;
      const light=1-.76*incoming;
      scene.environmentIntensity=(1.07+.17*spread+.13*spring)*light;
      scene.environmentRotation.setFromQuaternion(camera.quaternion).y+=.09*look+spring*.36-.20*lock;
      key.target.position.copy(center);
      key.position.set(-.8+.3*spring,.85,1.05).applyQuaternion(camera.quaternion).add(center);
      key.intensity=(3.15+.18*look+1.15*lock)*light;
      rim.position.set(1.1+.15*spring,.27+.17*cos(clock*.48),-.78).applyQuaternion(camera.quaternion);
      rim.intensity=(7.2+1.75*spring+2.1*lock)*light;
      bounce.position.set(.94+.16*look,.17,.69).applyQuaternion(camera.quaternion);
      bounce.intensity=(1.24+1.08*spread+.24*look)*light;
      glow.position.set(.15+.075*spread,.081,-.19).applyQuaternion(camera.quaternion).add(center);
      glow.intensity=(.17+.28*spread+.10*spring+.09*lock)*light;
      if(fixed||resized||grab||clock-lastShadow>(atRest()?.09:.034)){
        const span=.154+.273*(opening?ease(p,.09,.65):closing?1-ease(p,.39,.82):spread);
        Object.assign(shadow.camera,{left:-span,right:span,top:span,bottom:-span});
        shadow.normalBias=span*.0023;shadow.bias=-span*.00085;
        shadow.camera.updateProjectionMatrix();shadow.needsUpdate=true;lastShadow=clock;
      }
      dust.time.value=clock;
      dust.size.value=Math.min(1.5,renderer.domElement.height/810);
      dust.light.value=light*(1.22+.65*spring+.32*lock);
      dust.shift.value=sin(yaw)-.66;
      if(!atRest()||resized||lastPhase!==phase){
        section.style.setProperty('--light-x',(cx*100).toFixed(1)+'%');
        section.style.setProperty('--light',(.65*light+.09*spring+.12*lock).toFixed(2));
        lastPhase=phase;
      }
      const settings=renderer.shadowMap,enabled=settings.enabled,type=settings.type,exposure=renderer.toneMappingExposure;
      try{
        settings.enabled=true;settings.type=T.PCFSoftShadowMap;renderer.toneMappingExposure=1.12;
        renderer.render(scene,camera);
      }finally{settings.enabled=enabled;settings.type=type;renderer.toneMappingExposure=exposure}
    }
  };
}
