import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { unpack } from './unpack.js';
import { laceClearance } from './laces.js';
import { loadOcclusion, makeSurfaces } from './surfaces.js';

const pi=Math.PI, tau=pi*2;
export const wrap=a=>a-tau*Math.floor((a+pi)/tau);

export async function createShoe(environment) {
  const occlusion=loadOcclusion();
  const file = window.ifDunk
    ? new Response(Uint8Array.from(atob(window.ifDunk),c=>c.charCodeAt(0)))
    : await fetch('media/nike_dunk.bin');
  delete window.ifDunk;
  const data = await unpack(file);
  const {scene:asset,parser}=await new GLTFLoader().parseAsync(data,'');
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(28,1,.1,30);
  scene.environment=environment;
  scene.environmentIntensity=.27;
  const key=new T.DirectionalLight(0xfff6ea,1.69);
  const strip=new T.DirectionalLight(0xe1ebff,3.65);
  const rim=new T.DirectionalLight(0xfff4e7,.94);
  const bounce=new T.DirectionalLight(0xd5e3f4,.73);
  bounce.position.set(-1,-5,1.9);
  const toe=new T.DirectionalLight(0xeaf2ff,1.7);
  toe.position.set(-4,.55,-3);
  const fill=new T.HemisphereLight(0xf1f6ff,0xa79a85,.14);
  // The main softbox travels with the turntable. Its shadow projection in
  // shoe space is constant, so render the depth texture once per GL context.
  key.castShadow=true;
  const shadow=key.shadow;
  shadow.autoUpdate=false;
  shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches?768:1280);
  shadow.bias=-.00048;
  shadow.normalBias=.0029;
  shadow.intensity=.87;
  Object.assign(shadow.camera,{left:-1.58,right:1.58,bottom:-1.58,top:1.58,near:1,far:7});
  shadow.camera.updateProjectionMatrix();
  const lightMatrix=new T.Matrix4(),localInverse=new T.Matrix4();
  key.position.set(-4.6,6,2.6).normalize().multiplyScalar(.5)
    .applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(.29,pi+.52,.246,'ZXY')).invert());
  strip.position.set(1,2,-4);
  rim.position.set(5,.12,-2);
  const pivot=new T.Group(), orbit=new T.Group();
  scene.add(strip,rim,toe,bounce,fill,pivot);
  key.target=orbit;
  orbit.add(key);
  pivot.add(orbit);
  orbit.add(asset);
  const bounds=new T.Box3().setFromObject(asset);
  asset.position.copy(bounds.getCenter(new T.Vector3())).negate();
  orbit.scale.setScalar(2.55/(bounds.max.x-bounds.min.x));
  // A sparse silhouette keeps the toe and the heel in view during a free turn.
  const outline=[];
  const colors=[];
  const surface=makeSurfaces(parser,await occlusion);
  // The file's variants share the same textures, normals, stitches and roughness.
  // Read every variant mapping so the laces and outsole also follow the leather.
  const variants=parser.json.extensions.KHR_materials_variants.variants;
  const names=['Negro','Rojo','Verde'];
  asset.traverse(mesh=>{
    if(!mesh.isMesh)return;
    mesh.castShadow=mesh.receiveShadow=true;
    const pos=mesh.geometry.attributes.position;
    if(mesh.material.name==='lace'){
      laceClearance(pos.array);
      mesh.geometry.computeVertexNormals();
      mesh.geometry.computeBoundingBox();
      mesh.geometry.computeBoundingSphere();
    }
    for(let i=0;i<pos.count;i+=79)outline.push(new T.Vector3().fromBufferAttribute(pos,i));
    const ref=parser.associations.get(mesh);
    const prim=parser.json.meshes[ref.meshes].primitives[ref.primitives];
    const map=prim.extensions?.KHR_materials_variants?.mappings;
    surface(mesh);
    if(!map)return;
    const palette=names.map(name=>{
      const index=variants.findIndex(v=>v.name===name);
      const id=map.find(item=>item.variants.includes(index))?.material??prim.material;
      return new T.Color().fromArray(parser.json.materials[id].pbrMetallicRoughness.baseColorFactor);
    });
    if(mesh.material.name==='thread')for(const tint of palette)tint.multiplyScalar(1.04);
    if(mesh.material.name==='outsole')palette[0].multiplyScalar(1.85);
    mesh.material.color.copy(palette[0]);
    colors.push({material:mesh.material,palette});
  });
  const matrix=new T.Matrix4(), sample=new T.Vector3();
  let tone=0,next=0,requested=0,direction=1,requestedDirection=1,phase=1,fit=1;

  // Measure the projected silhouette before shifting the lens. The distance
  // between shoes then follows the actual width of a side, toe or heel view.
  let left,right,vertical;
  function measure(){
    asset.updateWorldMatrix(true,false);
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(asset.matrixWorld);
    left=right=vertical=0;
    for(const point of outline){
      sample.copy(point).applyMatrix4(matrix);
      left=Math.max(left,-sample.x);
      right=Math.max(right,sample.x);
      vertical=Math.max(vertical,Math.abs(sample.y));
    }
  }
  function drawShoe(renderer,index,travel,exposure,leaving=false){
    if(travel){
      // Bank into the turn and drift back in depth, keeping the center pose
      // and the user's current angle intact as the new color settles.
      const distance=Math.abs(travel);
      const bank=Math.sin(distance*pi*.5);
      pivot.rotation.x+=.075*travel;
      pivot.rotation.z-=.145*travel;
      pivot.position.y+=.17*travel;
      pivot.position.z-=.83*bank;
      orbit.rotation.y-=.32*travel;
      camera.updateProjectionMatrix();
      measure();
      const edge=travel>0?left:right;
      const shift=(2*edge+.045)*distance+(1.24-edge)*distance**5;
      if(shift>1.045+edge)return false;
      // Off-axis projection keeps the leather and proportions intact at the
      // edges of the viewport, including on very wide and portrait screens.
      camera.projectionMatrix.elements[8]=-Math.sign(travel)*shift;
    }
    // Fall out of the key light at the wings. A brief highlight rolls over
    // the arriving upper before its normal studio exposure takes over.
    const amount=Math.abs(travel);
    const light=leaving?1-.66*amount**1.5:1-.46*amount**2+.13*Math.sin(pi*amount);
    renderer.toneMappingExposure=exposure*light;
    for(const {material,palette} of colors)material.color.copy(palette[index]);
    const refresh=!shadow.map||shadow.needsUpdate;
    if(refresh)shadow.needsUpdate=true;
    else shadow.matrix.multiplyMatrices(lightMatrix,localInverse.copy(orbit.matrixWorld).invert());
    renderer.render(scene,camera);
    if(refresh)lightMatrix.multiplyMatrices(shadow.matrix,orbit.matrixWorld);
    return true;
  }
  return {
    scene,
    restore(){shadow.needsUpdate=true},
    setColor(index,step=1,instant=false){
      requested=index;
      requestedDirection=step;
      if(instant){tone=next=requested;phase=1}
    },
    render(renderer,aspect,dt,sec,x,y,yaw,tilt,scroll,reduced,frameWidth=1){
      // Keep just the last request during a crossing. Never recolor a visible
      // shoe, even when the user taps all three swatches in quick succession.
      if(reduced){tone=next=requested;phase=1}
      if(phase===1&&tone!==requested){
        next=requested;direction=requestedDirection;phase=0;
      }
      if(phase<1){
        phase=Math.min(1,phase+dt/(next===requested?1.24:.82));
        if(phase===1)tone=next;
      }
      const p=phase*phase*(3-2*phase+2*(1-phase)**2);
      const idle=reduced?0:Math.sin(sec*.75);
      const base=.52+.072*idle;
      function center(){
        pivot.rotation.set(.29-y*.09+tilt,0,base*.035+.228+x*.02+.02*idle-.21*scroll,'ZXY');
        orbit.rotation.y=pi+base+yaw+x*.21+.82*scroll;
        pivot.position.set(-.025+.039*x,.084+.036*idle-.014*y+.16*scroll,0);
      }
      center();
      camera.aspect=aspect;
      camera.position.z=4.52*(1+.055*scroll);
      camera.zoom=Math.min(1,aspect*frameWidth/1.18);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      measure();
      const needed=Math.max(1,Math.max(left,right)/(.95*frameWidth),vertical/.95);
      fit=reduced?needed:Math.max(needed,fit+(needed-fit)*(1-Math.exp(-6*dt)));
      camera.zoom/=fit;
      camera.updateProjectionMatrix();
      scene.environmentRotation.set(.1*y,.27*Math.sin(sec*.55)+x*.22+.34*direction*Math.sin(p*pi),-.085*x);
      key.intensity=1.64+.095*Math.sin(sec*.46);
      bounce.position.x=-.8+.76*Math.sin(sec*.51);
      toe.position.y=.55+Math.sin(sec*.58)*1.15;
      strip.position.x=2.1*Math.cos(sec*.68)+x;
      const settings=renderer.shadowMap;
      const enabled=settings.enabled,previous=settings.type,clear=renderer.autoClear;
      const exposure=renderer.toneMappingExposure;
      settings.enabled=true;
      settings.type=T.PCFSoftShadowMap;
      try{
        // Render the same mesh twice only while both variants are in flight.
        // Geometry, textures, material shaders and the shadow atlas stay shared.
        if(phase<1){
          if(drawShoe(renderer,tone,direction*p,exposure,true)){
            renderer.autoClear=false;
            renderer.clearDepth();
          }
          center();
        }
        drawShoe(renderer,next,direction*(p-1),exposure);
      }finally{
        renderer.toneMappingExposure=exposure;
        renderer.autoClear=clear;
        settings.enabled=enabled;
        settings.type=previous;
      }
    }
  };
}
