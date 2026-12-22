// Node.js. Bake static contact occlusion for the untransformed Nike Dunk GLB.
// Usage: node bake-contacts.mjs input.glb media/contact.bin
// Gzip-compressed visibility, in linear light. 255 = fully lit, one byte per vertex
// in glTF mesh / primitive / POSITION accessor order. No viewer dependencies.
import fs from 'node:fs';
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
let cursor=0,far=0;
for(const {name,pos,normal,index,offset,size} of parts){
  // The GLB has double-sided materials. These four shells have inward winding
  // so the part the camera sees is shaded with a flipped normal by Three.js.
  const side=['thread','solethread','rubber','outsole'].includes(name)?-1:1;
  for(let v=0;v<size;v++){
    const i=offset+v;
    px[i]=pos[3*v]*1000;py[i]=pos[3*v+1]*1000;pz[i]=pos[3*v+2]*1000;
    nx[i]=side*normal[3*v];ny[i]=side*normal[3*v+1];nz[i]=side*normal[3*v+2];
    far=Math.max(far,Math.hypot(px[i],py[i],pz[i]));
  }
  for(const id of index)triangles[cursor++]=offset+id;
}

// Parallel cosine-weighted rays. The 2D bins only accelerate candidate search;
// intersections use exact floating point positions rather than pixel centers.
const dirs=192,cell=.72,bias=.041,radius=28;
const center=Math.ceil(far/cell)+3,row=2*center+1;
const bins=new Int32Array(row*row),links=new Int32Array(count);
const u=vec(),v=vec(),z=vec(),rx=vec(),ry=vec(),rz=vec(),hit=vec(),weight=vec(),blocked=vec(),sum=vec();
function project(step){
  const dz=(step+.5)*2/dirs-1,angle=step*Math.PI*(3-Math.sqrt(5)),s=Math.sin(angle),c=Math.cos(angle);
  const r=Math.sqrt(1-dz*dz),dx=r*c,dy=r*s;
  const ax=-s/cell,ay=c/cell,bx=-dz*c/cell,by=-dz*s/cell,bz=r/cell;
  bins.fill(-1);
  for(let i=0;i<count;i++){
    u[i]=center+px[i]*ax+py[i]*ay;
    v[i]=center+px[i]*bx+py[i]*by+pz[i]*bz;
    z[i]=px[i]*dx+py[i]*dy+pz[i]*dz;
    const w=weight[i]=nx[i]*dx+ny[i]*dy+nz[i]*dz;
    if(w<=0)continue;
    rx[i]=u[i]+bias*(nx[i]*ax+ny[i]*ay);
    ry[i]=v[i]+bias*(nx[i]*bx+ny[i]*by+nz[i]*bz);
    rz[i]=z[i]+bias*w;
    hit[i]=radius;
    const cellId=(ry[i]|0)*row+(rx[i]|0);
    links[i]=bins[cellId];bins[cellId]=i;
  }
}
function intersect(){
  for(let j=0;j<indexCount;j+=3){
    const a=triangles[j],b=triangles[j+1],c=triangles[j+2];
    const x=u[a],y=v[a],depth=z[a];
    const x1=u[b]-x,y1=v[b]-y,x2=u[c]-x,y2=v[c]-y,det=x1*y2-y1*x2;
    if(Math.abs(det)<1e-10)continue;
    const inv=1/det,depth1=z[b]-depth,depth2=z[c]-depth;
    const xLo=Math.min(x,u[b],u[c])|0,xHi=Math.max(x,u[b],u[c])|0;
    const yLo=Math.min(y,v[b],v[c])|0,yHi=Math.max(y,v[b],v[c])|0;
    const zLo=Math.min(depth,z[b],z[c]),zHi=Math.max(depth,z[b],z[c]);
    for(let line=yLo*row;line<=yHi*row;line+=row){
      for(let k=line+xLo;k<=line+xHi;k++){
        for(let i=bins[k];i>=0;i=links[i]){
          if(rz[i]>=zHi||rz[i]+hit[i]<zLo||i===a||i===b||i===c)continue;
          const qx=rx[i]-x,qy=ry[i]-y;
          const b1=(qx*y2-qy*x2)*inv;
          if(b1<0||b1>1)continue;
          const b2=(qy*x1-qx*y1)*inv;
          if(b2<0||b1+b2>1)continue;
          const d=depth+b1*depth1+b2*depth2-rz[i];
          if(d>.004&&d<hit[i])hit[i]=d;
        }
      }
    }
  }
}
for(let step=0;step<dirs;step++){
  project(step);intersect();
  for(let i=0;i<count;i++){
    const w=weight[i];if(w<=0)continue;
    const t=hit[i]/radius;
    blocked[i]+=w*(1-t*t)/(1+11*t*t);
    sum[i]+=w;
  }
}
const out=Buffer.alloc(count);
for(let i=0;i<count;i++)out[i]=sum[i]?Math.round(255*(1-blocked[i]/sum[i])):255;
fs.writeFileSync(output,gzipSync(out,{level:9}));
console.log('Mesh, count, percentiles 0/10/25/50/75/90/100');
for(const {name,offset,size} of [...parts,{name:'Total',offset:0,size:count}]){
  const a=Uint8Array.from(out.subarray(offset,offset+size)).sort();
  console.log(name,size,[0,.1,.25,.5,.75,.9,1].map(q=>a[Math.floor(q*(size-1))]).join('/'));
}
