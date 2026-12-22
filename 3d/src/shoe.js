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
    colors.push({material:mesh.material,palette,from:palette[0].clone()});
  });
  const matrix=new T.Matrix4(), sample=new T.Vector3();
  let tone=0,phase=1,twist=1,fit=1;
  return {
    scene,
    restore(){shadow.needsUpdate=true},
    setColor(index,direction) {
      for(const item of colors)item.from.copy(item.material.color);
      tone=index;phase=0;twist=direction;
    },
    render(renderer,aspect,dt,sec,x,y,yaw,tilt,scroll,reduced){
      phase=reduced?1:Math.min(1,phase+dt/.94);
      const weight=phase**2*(3-2*phase), kick=Math.sin(weight*pi);
      for (const {material,palette,from} of colors) material.color.lerpColors(from,palette[tone],weight);
      const idle=reduced?0:Math.sin(sec*.75);
      const base=.52+.072*idle;
      pivot.rotation.set(.29-y*.09+tilt,0,base*.035+.228+x*.02+.02*idle+kick*.05-.21*scroll,'ZXY');
      orbit.rotation.y=pi+base+yaw+x*.21+twist*.57*kick+.82*scroll;
      pivot.position.set(-.025+.039*x, .084+.036*idle-.014*y-.015*kick+.16*scroll,0);
      camera.aspect=aspect;
      camera.position.z=4.52*(1+.1*kick+.055*scroll);
      camera.zoom=Math.min(1,aspect/1.18);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      asset.updateWorldMatrix(true,false);
      matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(asset.matrixWorld);
      let needed=1;
      for(const point of outline){
        sample.copy(point).applyMatrix4(matrix);
        needed=Math.max(needed,Math.abs(sample.x)/.95,Math.abs(sample.y)/.95);
      }
      fit=reduced?needed:Math.max(needed,fit+(needed-fit)*(1-Math.exp(-6*dt)));
      camera.zoom/=fit;
      camera.updateProjectionMatrix();
      scene.environmentRotation.set(.1*y, .27*Math.sin(sec*.55)+x*.22+.42*kick, -.085*x);
      key.intensity=1.64+.095*Math.sin(sec*.46);
      bounce.position.x=-.8+.76*Math.sin(sec*.51);
      toe.position.y=.55+Math.sin(sec*.58)*1.15;
      strip.position.x=2.1*Math.cos(sec*.68)+x;
      const refresh=!shadow.map||shadow.needsUpdate;
      if(refresh)shadow.needsUpdate=true;
      else shadow.matrix.multiplyMatrices(lightMatrix,localInverse.copy(orbit.matrixWorld).invert());
      const settings=renderer.shadowMap;
      const enabled=settings.enabled,previous=settings.type;
      settings.enabled=true;
      settings.type=T.PCFSoftShadowMap;
      try{
        renderer.render(scene,camera);
        if(refresh)lightMatrix.multiplyMatrices(shadow.matrix,orbit.matrixWorld);
      } finally {
        settings.enabled=enabled;
        settings.type=previous;
      }
    }
  };
}
