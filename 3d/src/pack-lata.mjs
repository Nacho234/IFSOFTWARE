// node src/pack-lata.mjs ruta/lata-web.glb ruta/lata.glb media/lata-web.bin
// Solo al empaquetar se requiere meshoptimizer@0.25.0.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { extractDrops } from './drops.mjs';

const [web, raw, output] = process.argv.slice(2);
assert(web && raw && output);
assert(new Set([web,raw,output].map(p=>path.resolve(p))).size===3);
const file=fs.readFileSync(web);
assert.equal(file.toString('ascii',0,4),'glTF');
assert.equal(file.readUInt32LE(4),2);
assert.equal(file.readUInt32LE(8),file.length);
const end=20+file.readUInt32LE(12);
const gltf=JSON.parse(file.subarray(20,end));
const bin=file.subarray(end+8);
assert(!gltf.skins && !gltf.animations && gltf.buffers.length===2);
assert(gltf.buffers[1].extensions.EXT_meshopt_compression.fallback);

// El rocío del cuerpo y la tapa de aluminio comparten una vista TRIANGLES.
// Recodificamos solo los índices de la tapa y verificamos el orden exacto.
const primitive=name=>gltf.meshes.find(m=>m.name===name).primitives[0];
const lid=gltf.accessors[primitive('tapa').indices];
const oldDew=gltf.accessors[primitive('rocio').indices];
assert.equal(lid.bufferView,oldDew.bufferView);
const lidView=gltf.bufferViews[lid.bufferView];
const indices=lidView.extensions.EXT_meshopt_compression;
assert.equal(indices.mode,'TRIANGLES');
assert.equal(indices.byteStride,4);
assert.equal(lid.componentType,5125);
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready]);
const unpacked=Buffer.alloc(lidView.byteLength);
const encoded=bin.subarray(indices.byteOffset,indices.byteOffset+indices.byteLength);
MeshoptDecoder.decodeGltfBuffer(unpacked,indices.count,4,encoded,indices.mode);
const selected=unpacked.subarray(lid.byteOffset,lid.byteOffset+4*lid.count);
const packed=MeshoptEncoder.encodeGltfBuffer(selected,lid.count,4,indices.mode);
const check=Buffer.alloc(selected.length);
MeshoptDecoder.decodeGltfBuffer(check,lid.count,4,packed,indices.mode);
assert(check.equals(selected));
lid.byteOffset=0;
lidView.byteLength=selected.length;
indices.count=lid.count;
indices.byteLength=packed.length;

// Conservar el nodo padre, su escala original y cada pieza restante.
function subset(items) {
  const kept=[], ids=new Map();
  function keep(i) {
    assert(items[i]);
    if(!ids.has(i))ids.set(i,kept.push(items[i])-1);
    return ids.get(i);
  }
  return [kept,keep];
}
const [nodes,nodeId]=subset(gltf.nodes);
const [meshes,meshId]=subset(gltf.meshes);
const [accessors,accessorId]=subset(gltf.accessors);
const [views,viewId]=subset(gltf.bufferViews);
const withoutDew=ids=>ids.filter(i=>gltf.nodes[i].name!=='rocio').map(nodeId);
for(const scene of gltf.scenes)scene.nodes=withoutDew(scene.nodes);
for(const node of nodes){
  if(node.children)node.children=withoutDew(node.children);
  if(node.mesh!==undefined)node.mesh=meshId(node.mesh);
}
for(const mesh of meshes)for(const p of mesh.primitives){
  assert(!p.targets);
  p.indices=accessorId(p.indices);
  for(const key in p.attributes)p.attributes[key]=accessorId(p.attributes[key]);
}
for(const image of gltf.images)image.bufferView=viewId(image.bufferView);
for(const a of accessors){
  assert(!a.sparse);
  if(gltf.bufferViews[a.bufferView]===lidView)assert.equal(a,lid);
  a.bufferView=viewId(a.bufferView);
}
Object.assign(gltf,{nodes,meshes,accessors,bufferViews:views});
assert.equal(meshes.length,7);
assert(meshes.some(m=>m.name==='rocio_tapa'));

const align=n=>Math.ceil(n/4)*4;
const chunks=[];
let length=0,virtual=0;
for(const view of views){
  const ext=view.extensions?.EXT_meshopt_compression;
  if(ext){
    assert.equal(view.buffer,1);
    view.byteOffset=virtual;
    virtual+=align(view.byteLength);
  }
  const source=ext||view;
  assert.equal(source.buffer,0);
  const offset=source.byteOffset??0;
  const block=view===lidView?packed:bin.subarray(offset,offset+source.byteLength);
  assert.equal(block.length,source.byteLength);
  source.byteOffset=length;
  chunks.push(block,Buffer.alloc(align(block.length)-block.length));
  length+=align(block.length);
}
// Datos de instancia en coordenadas locales de la lata, antes de la
// escala del padre. La orientación horizontal se recupera con atan2(x,z).
const drops=extractDrops(raw);
const dew=Buffer.alloc(12*drops.length);
let cursor=0;
for(const {x,y,z,rx,ry,tilt} of drops){
  for(const value of [x*16000,y*16000,z*16000,rx*500000,ry*500000,tilt*30000]){
    assert(Number.isFinite(value));
    cursor=dew.writeInt16LE(Math.round(value),cursor);
  }
}
gltf.extras={...gltf.extras,dewView:views.length};
views.push({buffer:0,byteOffset:length,byteLength:dew.length});
chunks.push(dew);
length+=dew.length;
gltf.buffers[0].byteLength=length;
gltf.buffers[1].byteLength=virtual;
const json=Buffer.from(JSON.stringify(gltf));
const header=Buffer.from(file.subarray(0,20));
const binHeader=Buffer.from(file.subarray(end,end+8));
header.writeUInt32LE(28+align(json.length)+length,8);
header.writeUInt32LE(align(json.length),12);
binHeader.writeUInt32LE(length,0);
const result=Buffer.concat([header,json,Buffer.alloc(align(json.length)-json.length,32),binHeader,...chunks]);
assert.equal(header.readUInt32LE(8),result.length);
fs.writeFileSync(output,result);
console.log({meshes:meshes.length,drops:drops.length,original:file.length,bytes:result.length});
