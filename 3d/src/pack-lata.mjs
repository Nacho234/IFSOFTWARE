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

// El cuerpo presenta una superficie cerrada hacia el frente de la toma.
// El centro cóncavo de la base queda detrás de su borde. La anilla, el aro
// y la tapa conservan su malla completa para admitir reflejos rasantes.
const blocks=new Map([[lidView,packed]]);
function unpack(view){
  const e=view.extensions.EXT_meshopt_compression;
  const out=Buffer.alloc(view.byteLength);
  // No aplicar el filtro OCTAHEDRAL. Conservamos las normales codificadas.
  MeshoptDecoder.decodeGltfBuffer(out,e.count,e.byteStride,bin.subarray(e.byteOffset,e.byteOffset+e.byteLength),e.mode);
  return out;
}
function repack(view,bytes){
  const e=view.extensions.EXT_meshopt_compression;
  view.byteLength=bytes.length;
  e.count=bytes.length/e.byteStride;
  const out=MeshoptEncoder.encodeGltfBuffer(bytes,e.count,e.byteStride,e.mode);
  e.byteLength=out.length;
  blocks.set(view,out);
}
const shared=views[accessors[meshes[0].primitives[0].indices].bufferView];
const indexBytes=unpack(shared),kept=[];
let cursorIdx=0;
for(const mesh of meshes){
  const primitive=mesh.primitives[0],ia=accessors[primitive.indices];
  if(views[ia.bufferView]!==shared)continue;
  assert.equal(ia.componentType,5123);
  const ids=new Uint16Array(indexBytes.buffer,indexBytes.byteOffset+ia.byteOffset,ia.count);
  let draw=ids;
  if(['cuerpo','base','rocio_tapa'].includes(mesh.name)){
    const node=nodes.find(n=>n.mesh===meshes.indexOf(mesh));
    const pos=accessors[primitive.attributes.POSITION];
    assert(pos.normalized&&pos.componentType===5122&&pos.byteOffset===0);
    const xyz=unpack(views[pos.bufferView]);
    const points=Array.from({length:pos.count},(_,id)=>[0,1,2].map(k=>
      node.translation[k]+node.scale[k]*Math.max(-1,xyz.readInt16LE(id*8+k*2)/32767)));
    const remap=new Int32Array(pos.count).fill(-1);
    const vertices=[],indices=[];
    for(let i=0;i<ids.length;i+=3){
      const a=points[ids[i]],b=points[ids[i+1]],c=points[ids[i+2]];
      if(mesh.name==='base'&&[a,b,c].every(([x,,z])=>Math.hypot(x,z)<.68))continue;
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      // Cota máxima de la cara contra la cámara, con el margen del rocío.
      const upper=3.7*Math.abs(nx)+Math.max(-1.2*ny,7.2*ny)+Math.max(7.4*nz,11.7*nz);
      if(upper+.15*Math.hypot(nx,ny,nz)<nx*a[0]+ny*a[1]+nz*a[2])continue;
      for(let k=i;k<i+3;k++){
        const id=ids[k];
        if(remap[id]<0)remap[id]=vertices.push(id)-1;
        indices.push(remap[id]);
      }
    }
    draw=Uint16Array.from(indices);
    for(const attr of Object.values(primitive.attributes)){
      const a=accessors[attr],view=views[a.bufferView],stride=view.byteStride;
      const source=attr===primitive.attributes.POSITION?xyz:unpack(view);
      const target=Buffer.alloc(stride*vertices.length);
      assert(a.byteOffset===0&&source.length===stride*a.count);
      vertices.forEach((id,k)=>source.copy(target,k*stride,id*stride,(id+1)*stride));
      if(a.min&&a.max){
        for(let k=0;k<a.min.length;k++){
          const channel=vertices.map(id=>source.readInt16LE(id*stride+k*2));
          a.min[k]=Math.min(...channel);a.max[k]=Math.max(...channel);
        }
      }
      a.count=vertices.length;
      repack(view,target);
    }
  }
  ia.count=draw.length;
  ia.byteOffset=cursorIdx;
  kept.push(Buffer.from(draw.buffer,draw.byteOffset,draw.byteLength));
  cursorIdx+=draw.byteLength;
}
repack(shared,Buffer.concat(kept));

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
  const block=blocks.get(view)??bin.subarray(offset,offset+source.byteLength);
  assert.equal(block.length,source.byteLength);
  source.byteOffset=length;
  chunks.push(block,Buffer.alloc(align(block.length)-block.length));
  length+=align(block.length);
}
// Datos de instancia en coordenadas locales de la lata, antes de la
// escala del padre. La orientación horizontal se recupera con atan2(x,z).
// Durante toda la toma, incluso en los extremos del puntero, la cámara
// en coordenadas de la lata queda dentro de |x|<3.7, -1.2<y<7.2, z>7.4.
// Límites holgados para la escala 1.055 y los giros ZXY de brio.js.
// Los cuadrados de condensación son FrontSide. Solo se descartan si el
// producto n·(cámara-centro) es negativo en TODA esa caja, con margen.
// Revisar estos límites al cambiar la trayectoria o habilitar el giro libre.
function visibleDew(bytes){
  let write=0;
  for(let i=0;i<bytes.length;i+=12){
    const x=bytes.readInt16LE(i)/16000,y=bytes.readInt16LE(i+2)/16000,z=bytes.readInt16LE(i+4)/16000;
    const tilt=bytes.readInt16LE(i+10)/30000;
    const radial=Math.cos(tilt)/Math.hypot(x,z);
    const nx=x*radial,ny=-Math.sin(tilt),nz=z*radial;
    const upper=3.7*Math.abs(nx)+Math.max(-1.2*ny,7.2*ny)+7.4*nz;
    if(nz<0 && upper+.15<nx*x+ny*y+nz*z)continue;
    if(write!==i)bytes.copy(bytes,write,i,i+12);
    write+=12;
  }
  return bytes.subarray(0,write);
}
const drops=extractDrops(raw);
const instances=Buffer.alloc(12*drops.length);
let cursor=0;
for(const {x,y,z,rx,ry,tilt} of drops){
  for(const value of [x*16000,y*16000,z*16000,rx*500000,ry*500000,tilt*30000]){
    assert(Number.isFinite(value));
    cursor=instances.writeInt16LE(Math.round(value),cursor);
  }
}
const dew=visibleDew(instances);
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
console.log({meshes:meshes.length,drops:dew.length/12,original:file.length,bytes:result.length});
