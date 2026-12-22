// node src/bake-jbl.mjs media/jbl/jbl_tune720bt.bin media/jbl-light.bin
// Trace the studio diffuser in the fitted headset's local frame, offline.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from '../media/jbl/meshopt.js';
import {exterior,restingFit,keyDirection} from './jbl-fit.js';
import {visibility} from './visibility.mjs';

const [input,output]=process.argv.slice(2);
assert(input&&output&&path.resolve(input)!==path.resolve(output));
const glb=fs.readFileSync(input);
const end=20+glb.readUInt32LE(12);
const json=JSON.parse(glb.subarray(20,end));
// Node only needs the geometry. Keep the original binary chunk and its offsets.
delete json.images;
delete json.textures;
for(const mat of json.materials)delete mat.occlusionTexture;
glb.fill(32,20,end);
glb.write(JSON.stringify(json),20,end-20);
const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  .parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'');
exterior(scene);
restingFit(scene);
scene.updateMatrixWorld(true);
let count=0,indexCount=0;
const parts=[];
scene.traverse(mesh=>{
  if(!mesh.isMesh)return;
  const geom=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
  const size=geom.attributes.position.count;
  // El relieve del logo (0,15 mm) es menor que los triángulos de la tapa.
  // Conservamos sus vértices como receptores y el contacto del atlas UV,
  // pero no proyectamos las letras sobre la malla gruesa del plástico.
  const index=mesh.material.name==='logo'?[]:geom.index.array;
  parts.push({mesh,geom,size,index,offset:count});
  count+=size;
  indexCount+=index.length;
});
const pos=Array.from({length:6},()=>new Float64Array(count));
const triangles=new Uint32Array(indexCount);
let cursor=0;
for(const {geom,size,offset,index} of parts){
  const p=geom.attributes.position,n=geom.attributes.normal;
  for(let v=0;v<size;v++){
    for(let a=0;a<3;a++){
      pos[a][offset+v]=1000*p.getComponent(v,a);
      pos[a+3][offset+v]=n.getComponent(v,a);
    }
  }
  for(const i of index)triangles[cursor++]=offset+i;
}
const light=keyDirection();
const right=new T.Vector3().crossVectors(light,new T.Vector3(0,1,0)).normalize();
const up=new T.Vector3().crossVectors(right,light);
const dirs=128;
const result=visibility(pos,triangles,{
  dirs,cell:.78,bias:.055,radius:300,
  direction(i){
    const angle=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt((i+.5)/dirs);
    const l=light.clone().addScaledVector(right,.46*r*Math.cos(angle))
      .addScaledVector(up,.34*r*Math.sin(angle)).normalize();
    const xy=Math.hypot(l.x,l.y);
    return [l.z,l.y/xy,l.x/xy];
  },
  attenuation:t=>t<1?1:0
});
// 64 steps per vertex. Fade out the discontinuity on unlit, grazing faces.
for(let i=0;i<count;i++){
  const n=pos[3][i]*light.x+pos[4][i]*light.y+pos[5][i]*light.z;
  result[i]=Math.round((255-result[i])*T.MathUtils.smoothstep(n,-.14,.18)*.247);
}
const compressed=gzipSync(result,{level:9});
fs.writeFileSync(output,compressed);
console.log(count,'vertices,',compressed.length,'bytes');
