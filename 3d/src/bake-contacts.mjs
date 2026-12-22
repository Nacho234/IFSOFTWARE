// Node.js. Bake static contact occlusion for the untransformed Nike Dunk GLB.
// Usage: node bake-contacts.mjs input.glb media/contact.bin
// Gzip-compressed visibility, in linear light. 255 = fully lit, one byte per vertex
// in glTF mesh / primitive / POSITION accessor order. No viewer dependencies.
import fs from 'node:fs';
import {visibility} from './visibility.mjs';
import { gzipSync } from 'node:zlib';
import { laceClearance } from './laces.js';
import path from 'node:path';
import assert from 'node:assert/strict';
const [input,output]=process.argv.slice(2);
assert(input && output && path.resolve(input)!==path.resolve(output),'Usage: node bake-contacts.mjs input.glb media/contact.bin');
const data=fs.readFileSync(input);
assert.equal(data.readUInt32LE(0),0x46546c67);
const bytes=data.readUInt32LE(12), bin=28+bytes;
const json=JSON.parse(data.subarray(20,20+bytes));
for(const node of json.nodes) assert(!(node.matrix||node.translation||node.rotation||node.scale||node.skin),'Requires baked transforms');
function read(id,type) {
  const a=json.accessors[id],v=json.bufferViews[a.bufferView];
  assert(!v.buffer&&!v.byteStride&&!a.sparse&&a.type===type);
  const T=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
  return new T(data.buffer,data.byteOffset+bin+(v.byteOffset||0)+(a.byteOffset||0),a.count*(type==='VEC3'?3:1));
}
const parts=[];
let count=0,indexCount=0;
for(const mesh of json.meshes)for(const p of mesh.primitives){
  assert((p.mode??4)===4);
  const pos=read(p.attributes.POSITION,'VEC3'),normal=read(p.attributes.NORMAL,'VEC3'),index=read(p.indices,'SCALAR');
  if(mesh.name==='lace')laceClearance(pos);
  const size=pos.length/3;
  parts.push({name:mesh.name,pos,normal,index,offset:count,size});
  count+=size;indexCount+=index.length;
}
const vec=()=>new Float64Array(count);
const px=vec(),py=vec(),pz=vec(),nx=vec(),ny=vec(),nz=vec();
const triangles=new Uint32Array(indexCount);
let cursor=0;
for(const {name,pos,normal,index,offset,size} of parts){
  // The GLB has double-sided materials. These four shells have inward winding
  // so the part the camera sees is shaded with a flipped normal by Three.js.
  const side=['thread','solethread','rubber','outsole'].includes(name)?-1:1;
  for(let v=0;v<size;v++){
    const i=offset+v;
    px[i]=pos[3*v]*1000;py[i]=pos[3*v+1]*1000;pz[i]=pos[3*v+2]*1000;
    nx[i]=side*normal[3*v];ny[i]=side*normal[3*v+1];nz[i]=side*normal[3*v+2];
  }
  for(const id of index)triangles[cursor++]=offset+id;
}

const dirs=192;
const out=visibility([px,py,pz,nx,ny,nz],triangles,{
  dirs,cell:.72,bias:.041,radius:28,
  direction(step){
    const dz=(step+.5)*2/dirs-1,angle=step*Math.PI*(3-Math.sqrt(5));
    return [dz,Math.sin(angle),Math.cos(angle)];
  },
  attenuation:t=>(1-t*t)/(1+11*t*t)
});
fs.writeFileSync(output,gzipSync(out,{level:9}));
console.log('Mesh, count, percentiles 0/10/25/50/75/90/100');
for(const {name,offset,size} of [...parts,{name:'Total',offset:0,size:count}]){
  const a=Uint8Array.from(out.subarray(offset,offset+size)).sort();
  console.log(name,size,[0,.1,.25,.5,.75,.9,1].map(q=>a[Math.floor(q*(size-1))]).join('/'));
}
