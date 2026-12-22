import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { prepareJBL } from './jbl-materials.js';
import { exterior, restingFit, keyDirection, openingPose } from './jbl-fit.js';
import { createSoundWaves } from './sound-waves.js';

const finishUniforms = `
  uniform float tintPhase;
  #if defined(JBL_PLASTIC) || defined(JBL_BADGE)
    uniform float panelDrift;
  #endif
  #ifdef JBL_PALETTE
    uniform vec3 blueBase;
    uniform vec2 blueFinish;
    uniform float finishDelay;
  #endif
`;
// Work in linear colour before the lighting and texture passes. A soft
// front crosses the band and wraps around the two cups at different times.
const materialPass = `
  vec3 local=jblPosition.xzy*vec3(1000.,1000.,-1000.);
  float sheen=0.;
  #ifdef JBL_PALETTE
    if(tintPhase>0.){
      float blue=1.;
      if(tintPhase<1.){
        float curve=length(vec2(local.z,local.y*.77))*.0011;
        float height=.625-.0033*local.y+.00085*local.x-.0007*local.z;
        float front=height+curve*(1.-smoothstep(36.,78.,local.y))+finishDelay;
        float delta=mix(-.12,1.12,tintPhase)-clamp(front,.115,.90);
        blue=smoothstep(-.19,.19,delta);
        sheen=exp2(-68.*delta*delta)*smoothstep(0.,.13,min(tintPhase,1.-tintPhase));
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,blueBase,blue);
      roughnessFactor=mix(roughnessFactor,blueFinish.x,blue)-.022*sheen;
      metalnessFactor=mix(metalnessFactor,blueFinish.y,blue);
    }
  #endif
`;
// Two broad reflectors follow the moulded surfaces in view space.
// The leather and fabric retain their own studio response.
const softbox = `
  #ifdef JBL_PLASTIC
    vec3 view=normalize(vViewPosition);
    vec3 reflected=reflect(-view,normal);
    float facing=clamp(dot(normal,view),0.,1.);
    float occlusion=1.-.75*jblShadow;
    #ifdef USE_AOMAP
      occlusion*=ambientOcclusion;
    #endif
    // Large soft key high on the left. A second, taller strip on the
    // right picks up the shoulders of the band as the product turns.
    vec3 offset=reflected-vec3(-.69+.14*panelDrift,.50,.49);
    float softKey=exp2(-dot(offset*offset,vec3(2.,3.,2.2)));
    vec3 edgeOffset=reflected-vec3(.89,.18+.18*panelDrift,-.3);
    float edgeCard=exp2(-dot(edgeOffset*edgeOffset,vec3(5.,1.85,7.)));
    float fresnel=1.-facing;
    float satin=(.009+.022*softKey)*max(0.,dot(normal,vec3(-.46,.64,.615)));
    satin+=edgeCard*(.016+.038*fresnel*fresnel);
    outgoingLight+=mix(vec3(1.,.982,.96),vec3(.78,.88,1.),tintPhase)*satin*occlusion;
  #endif
  // The cushions meet the shell at x = 61 mm. Contact shading stays on
  // the real junction, including when the earcup turns away from the key.
  #ifdef JBL_CUP
    float footprint=min(1.5,.5*fwidth(local.x));
    float gap=abs(abs(local.x)-61.16);
    outgoingLight*=.49+.51*smoothstep(.05-footprint,2.05+footprint,gap);
    #ifdef JBL_PAD
      float seam=abs(abs(local.x)-38.65);
      float inner=1.-smoothstep(28.,32.,length(local.yz*vec2(.818,1.)));
      outgoingLight*=1.-inner*.28*(1.-smoothstep(.18-footprint,1.3+footprint,seam));
    #endif
  #elif defined(JBL_CAP)
    float radius=length(local.yz);
    // A feathered reflector breaks up the almost flat face of the cap.
    // Its position follows the reflected ray as the cup tilts.
    vec3 mirror=reflect(-normalize(vViewPosition),normal);
    float sweep=dot(mirror,vec3(-.11,.965,.238))+.015*local.y+.005*local.z-.37;
    float card=exp2(-4.2*sweep*sweep);
    outgoingLight*=.79+.26*card;
    outgoingLight+=vec3(.93,.96,1.)*(.024+.003*tintPhase)*card*card*(1.-.68*jblShadow);
    float rimWidth=min(1.,.5*fwidth(radius));
    outgoingLight*=1.-.44*smoothstep(28.12-rimWidth,29.+rimWidth,radius);
  #endif
  #ifdef JBL_BADGE
    // The polished lettering reflects a dark flag above a silver bounce
    // card. Trace its edge on the continuous dome, not the tiny bevels.
    vec3 domeN=normalize(normalMatrix*vec3(sign(local.x),.0024*local.yz));
    vec3 eyeDir=normalize(vViewPosition);
    vec3 badgeRay=reflect(-eyeDir,domeN);
    float acrossLogo=-sign(local.x)*local.z;
    // Ease the sweep near the tips so both finishes remain visible in profile.
    float sweep=9.*badgeRay.y-1.5*badgeRay.z+2.35-3.*panelDrift;
    float horizon=local.y+.12*acrossLogo+sweep*inversesqrt(1.+.032*sweep*sweep);
    float feather=1.9+min(1.8,.55*fwidth(horizon));
    float silver=(1.-smoothstep(-feather,feather,horizon))*exp2(-.003*horizon*horizon);
    float face=smoothstep(.76,.98,abs(normalize(jblNormal).x));
    float visible=smoothstep(.15,.70,dot(eyeDir,domeN))*(1.-.58*jblShadow);
    #ifdef USE_AOMAP
      visible*=.65+.35*ambientOcclusion;
    #endif
    vec3 foil=sqrt(6.8*diffuseColor.rgb);
    outgoingLight*=.22+.14*face;
    outgoingLight+=foil*(.011+.163*silver)*face*visible;
  #endif
  if(sheen>.001){
    vec3 eye=normalize(vViewPosition);
    vec3 ray=reflect(-eye,normal);
    float across=dot(ray,vec3(.34,.923,.18));
    float gloss=1.-clamp(roughnessFactor,0.,1.);
    float strip=exp2(-across*across*(5.+14.*gloss));
    float grazing=1.-clamp(dot(normal,eye),0.,1.);
    float response=.012+.074*gloss+.12*grazing*grazing+.16*metalnessFactor;
    outgoingLight+=mix(vec3(1.,.94,.86),vec3(.77,.87,1.),tintPhase)
       *sheen*response*(.14+.86*strip);
  }
`;
// Keep the neutral watch grade. All texture is part of the material.
const neutralGrade = `
  float lum=clamp(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
  float mid=4.*lum*(1.-lum);
  vec3 printRGB=mix(gl_FragColor.rgb,vec3(.471,.473,.476),.012+.018*mid);
  printRGB+=.09*(printRGB-.50)*mid;
  gl_FragColor.rgb=clamp(printRGB,0.,1.);
`;

// Black and Blue, matched to the Tune 720BT product photos in neutral light.
const palettes={
  shell: [[0x2f3032,.53,.02],[0x495671,.55,.02]],
  plate: [[0x29292b,.405,.06],[0x424f67,.44,.05]],
  leather: [[0x202022,.455,0],[0x303c54,.49,0]],
  seam: [[0x1d1c1f,.68,0],[0x2b3954,.67,0]],
  logo: [[0x676a6f,.32,.76],[0x7184a2,.33,.73]],
  fabric: [[0x1c1d20,.84,0],[0x273856,.83,0]],
  buttons: [[0x232326,.46,.10],[0x374661,.48,.11]],
};
const finishDelay={plate:-.025,leather:.046,fabric:.065,logo:-.035};
function setup(scene,tintPhase,panelDrift){
  const variants=new Set();
  for(const part of scene.children){
    const name=part.name.split('_')[0];
    part.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const mat=mesh.material;
      if(variants.has(mat))return;
      const k=mat.name;
      const finish=k==='logo'?'logo':k==='hilo'?'seam':k==='cuero'?'leather':
        k==='tela'?'fabric':k==='tapa'?(name==='tapa'?'plate':'buttons'):k==='negro'?'shell':null;
      variants.add(mat);
      const uniforms={tintPhase};
      if(mat.defines.JBL_PLASTIC||k==='logo')uniforms.panelDrift=panelDrift;
      if(finish){
        const [[black,rough,metal],[blue,blueRough,blueMetal]]=palettes[finish];
        mat.color.setHex(black);
        mat.roughness=rough;
        mat.metalness=metal;
        mat.defines.JBL_PALETTE=1;
        uniforms.blueBase={value:new T.Color(blue)};
        uniforms.blueFinish={value:new T.Vector2(blueRough,blueMetal)};
        uniforms.finishDelay={value:finishDelay[finish]??0};
      }
      if(['almohadilla','carcasa','marco'].includes(name))mat.defines.JBL_CUP=1;
      if(name==='tapa')mat.defines.JBL_CAP=1;
      if(k==='logo')mat.defines.JBL_BADGE=1;
      const prepare=mat.onBeforeCompile;
      mat.onBeforeCompile=(shader,renderer)=>{
        prepare(shader,renderer);
        Object.assign(shader.uniforms,uniforms);
        shader.fragmentShader=finishUniforms+shader.fragmentShader
          .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+materialPass)
          .replace('#include <opaque_fragment>',softbox+'\n#include <opaque_fragment>')
          .replace('#include <dithering_fragment>',neutralGrade+'\n#include <dithering_fragment>');
      };
    });
  }
}

// Sample the silhouette once. Frame the projected shape instead of orbiting
// around the empty centre of the headband, especially on narrow screens.
function productFrame(model,camera){
  model.updateMatrixWorld(true);
  const points=[],v=new T.Vector3();
  model.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const positions=mesh.geometry.attributes.position;
    const stride=Math.max(1,Math.floor(positions.count/175));
    for(let i=0;i<positions.count;i+=stride){
      points.push(new T.Vector3().fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld));
    }
  });
  camera.position.z=.52;
  const aperture=2*Math.tan(camera.fov*Math.PI/360);
  const phone=matchMedia('(max-width:760px), (pointer:coarse) and (max-width:960px) and (max-height:520px)');
  let scale=0,cx=0,cy=0,lastAspect=0;
  return (root,aspect,dt,reset)=>{
    let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
    for(const p of points){
      v.copy(p).applyQuaternion(root.quaternion);
      const depth=camera.position.z-v.z;
      const x=v.x/depth,y=v.y/depth;
      left=Math.min(left,x);right=Math.max(right,x);
      bottom=Math.min(bottom,y);top=Math.max(top,y);
    }
    const width=right-left,height=top-bottom;
    const fit=(phone.matches ? .87 : 1)*Math.min(.85/height,.88*aspect/Math.max(width,height*.74));
    const alpha=reset||lastAspect!==aspect?1:1-Math.exp(-dt*9);
    lastAspect=aspect;
    scale+=(fit-scale)*alpha;
    scale=Math.min(scale,fit*1.065);
    cx+=((left+right)*.5-cx)*alpha;
    cy+=((bottom+top)*.5-cy)*alpha;
    camera.zoom=scale*aperture;
    camera.setViewOffset(aspect,1,cx*scale,-cy*scale,aspect,1);
  };
}

async function loadModel(){
  // The compact GLB contains the original Meshopt blocks for the visible parts.
  // Keep the full model as a fallback for older browsers and partial deployments.
  if(typeof DecompressionStream!=='undefined'){
    try{
      const res=await fetch('media/jbl-exterior.bin');
      if(res.ok){
        const bytes=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
        if(new DataView(bytes).getUint32(0,true)===0x46546c67)return bytes;
      }
    }catch{ /* Try the original GLB below. */ }
  }
  const res=await fetch('media/jbl/jbl_tune720bt.bin');
  if(!res.ok)throw Error('No se pudo cargar el JBL');
  return res.arrayBuffer();
}
async function loadHeadset(){
  const decoderPath='./media/jbl/meshopt.js';
  const [decoder,binary]=await Promise.all([import(decoderPath),loadModel()]);
  const {scene:model}=await new GLTFLoader().setMeshoptDecoder(decoder.MeshoptDecoder).parseAsync(binary,'');
  exterior(model);
  return model;
}
export async function createHeadphones(env,renderer){
  const model=await prepareJBL(loadHeadset());
  restingFit(model);
  const tintPhase={value:0},panelDrift={value:0};
  setup(model,tintPhase,panelDrift);
  const scene=new T.Scene();
  scene.environment=env;
  scene.environmentIntensity=.41;
  const camera=new T.PerspectiveCamera(25,1,.01,4);
  const root=new T.Group();
  model.position.y=-.052;
  root.add(model);
  const frame=productFrame(model,camera);
  const waves=createSoundWaves(scene);
  const key=new T.DirectionalLight(0xfff5ed,1.78);
  const kicker=new T.DirectionalLight(0xe8f1ff,2.45);
  const edge=new T.DirectionalLight(0xffb989,1.18);
  const amber=new T.Color(0xffb989),ice=new T.Color(0x80bfff);
  const fill=new T.HemisphereLight(0xf8f8ff,0x705a49,.22);
  // La luz se mueve con el modelo para conservar la penumbra precalculada.
  key.position.copy(keyDirection());
  key.target=root;
  root.add(key);
  kicker.position.set(2.8,2,-3.5);
  edge.position.set(-3,-1.7,-3.6);
  scene.add(root,kicker,fill,edge);
  // One pass from the opening three-quarter view back to that same angle.
  const angles=new T.Euler(0,0,0,'ZXY');
  const shots=[
    new T.Quaternion().setFromEuler(angles.set(...openingPose)),
    new T.Quaternion().setFromEuler(angles.set(-.64,1.13,.415)),
    new T.Quaternion().setFromEuler(angles.set(0,Math.PI/2,0))
  ];
  await renderer.compileAsync?.(scene,camera);
  const hold=7,turn=3,shotDuration=hold+turn;
  const duration=shots.length*shotDuration;
  const sway=new T.Quaternion();
  root.rotation.order='ZXY';
  let tour=0,hover=0,reset=true;
  return {
    scene,
    render(renderer,aspect,finish,inView,dt,fixed){
      const step=dt/1.95;
      tintPhase.value=fixed||reset?finish:
        tintPhase.value+T.MathUtils.clamp(finish-tintPhase.value,-step,step);
      const tint=tintPhase.value,wash=4*tint*(1-tint);

      // Count time only while the product is in view. Scrolling away or
      // choosing another finish never restarts the sequence.
      if(inView&&!fixed)tour=Math.min(duration,tour+dt);
      if(fixed||tour>=duration){
        root.quaternion.copy(shots[0]);
      }else{
        const i=Math.floor(tour/shotDuration);
        const blend=T.MathUtils.smootherstep(tour-i*shotDuration,hold,shotDuration);
        root.quaternion.slerpQuaternions(shots[i],shots[(i+1)%shots.length],blend);
      }

      // Float the whole model by a few millimetres. The independent clock
      // keeps the motion continuous through holds and finish changes.
      if(!fixed)hover+=dt;
      const phase=hover*Math.PI/3;
      const amount=fixed?0:1;
      root.position.set(.00058*Math.sin(.6*phase)*amount,.00245*Math.sin(phase)*amount,0);
      sway.setFromEuler(angles.set(.012*Math.sin(.8*phase+.4)*amount,
        .019*Math.sin(.6*phase+.8)*amount,.012*Math.sin(phase-.44)*amount));
      root.quaternion.premultiply(sway);
      frame(root,aspect,dt,reset||fixed);
      reset=false;
      const arc=root.rotation.y-.86;
      const pass=Math.sin(.57*hover);
      panelDrift.value=pass;
      scene.environmentRotation.set(.26+.045*pass,1.27+.28*Math.sin(arc)+.16*pass+.27*wash,-.25);
      scene.environmentIntensity=.41+.05*wash;
      kicker.position.set(2.75+.65*pass,2.35+.56*Math.cos(.48*hover),-3.5);
      edge.color.lerpColors(amber,ice,tint);
      edge.intensity=1.18+.38*wash+.13*Math.sin(hover*1.3);
      waves(camera,root,model.position,hover,tint,renderer.domElement.height);
      renderer.render(scene,camera);
    }
  };
}
