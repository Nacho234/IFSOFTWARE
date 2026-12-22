import fs from 'node:fs';
import sharp from 'sharp';
import {MeshoptDecoder} from '../media/jbl/meshopt.js';
import {visibility} from './visibility.mjs';

const model=fs.readFileSync(new URL('../media/lata-web.bin',import.meta.url));
const end=20+model.readUInt32LE(12),gltf=JSON.parse(model.subarray(20,end)),bin=model.subarray(end+8);
await MeshoptDecoder.ready;
const buffers=new Map();
function accessor(index){
  const a=gltf.accessors[index],ext=gltf.bufferViews[a.bufferView].extensions.EXT_meshopt_compression;
  if(!buffers.has(ext)){
    const bytes=new Uint8Array(ext.count*ext.byteStride);
    MeshoptDecoder.decodeGltfBuffer(bytes,ext.count,ext.byteStride,bin.subarray(ext.byteOffset,ext.byteOffset+ext.byteLength),ext.mode,ext.filter);
    buffers.set(ext,bytes.buffer);
  }
  const type=a.componentType===5125?Uint32Array:a.componentType===5123?Uint16Array:Int16Array;
  return new type(buffers.get(ext),a.byteOffset||0,a.count*ext.byteStride/type.BYTES_PER_ELEMENT);
}
// Closest surface viewed along -Y per channel. UV=0.5+canPosition.xz/1.72; flipY=false.
// R lid/rim, G tab, B rivet. Positions are in mm, centred at the lid.
const size=512,area=size*size,extent=1.72*34,step=extent/size,half=(size-1)/2;
const height=new Float64Array(3*area).fill(-1e3);
const X=[],Y=[],Z=[],triangles=[];
let sumArea=0;
for(const n of gltf.nodes){
  const channel=({tapa:0,aro:0,anilla:1,remache:2})[n.name];
  if(channel===undefined)continue;
  for(const p of gltf.meshes[n.mesh].primitives){
    const pos=accessor(p.attributes.POSITION),idx=accessor(p.indices),base=X.length;
    let rmin=1e5,rmax=0;
    for(let i=0;i<pos.length;i+=4){
      const x=(n.translation[0]+n.scale[0]*pos[i]/32767)*34;
      const y=(n.translation[1]-1.74+n.scale[1]*pos[i+1]/32767)*34;
      const z=(n.translation[2]+n.scale[2]*pos[i+2]/32767)*34;
      X.push(x);Y.push(y);Z.push(z);
      const radius=Math.hypot(x,z);rmin=Math.min(rmin,radius);rmax=Math.max(rmax,radius);
    }
    console.log(n.name,pos.length/4,idx.length/3,rmin/34,rmax/34);
    for(let t=0;t<idx.length;t+=3){
      const a=base+idx[t],b=base+idx[t+1],c=base+idx[t+2];
      triangles.push(a,b,c);
      const x=X[a],z=Z[a],dx=X[b]-x,dz=Z[b]-z,ex=X[c]-x,ez=Z[c]-z;
      const det=dx*ez-dz*ex;
      if(Math.abs(det)<1e-11)continue;
      const left=Math.ceil(half+Math.min(x,X[b],X[c])/step),right=Math.floor(half+Math.max(x,X[b],X[c])/step);
      const top=Math.ceil(half+Math.min(z,Z[b],Z[c])/step),bottom=Math.floor(half+Math.max(z,Z[b],Z[c])/step);
      sumArea+=(right-left+1)*(bottom-top+1);
      for(let v=top;v<=bottom;v++)for(let u=left;u<=right;u++){
        const i=channel*area+v*size+u;
        const rx=(u-half)*step-x,rz=(v-half)*step-z;
        const s=(rx*ez-rz*ex)/det,f=(rz*dx-rx*dz)/det;
        if(s<0||f<0||s+f>1)continue;
        const y=Y[a]+s*(Y[b]-Y[a])+f*(Y[c]-Y[a]);
        height[i]=Math.max(height[i],y);
      }
    }
  }
}
console.log('bbox area',sumArea);
const samples=[];
for(let i=0;i<height.length;i++)if(height[i]>-999)samples.push(i);
console.log('samples',samples.length);
const n=X.length+samples.length,positions=Array.from({length:6},()=>new Float64Array(n));
positions[0].set(X);positions[1].set(Y);positions[2].set(Z);
for(let j=0;j<samples.length;j++){
  const i=samples[j],k=j+X.length,u=i%size,v=(i%area/size)|0;
  positions[0][k]=(u-half)*step;positions[1][k]=height[i];positions[2][k]=(v-half)*step;
  const slope=d=>height[i-d]<-999||height[i+d]<-999?0:Math.max(-2,Math.min(2,(height[i-d]-height[i+d])/(2*step)));
  const sx=slope(1),sz=slope(size),length=Math.hypot(sx,1,sz);
  positions[3][k]=sx/length;positions[4][k]=1/length;positions[5][k]=sz/length;
}
const dirs=Number(process.argv[2]||256);
console.time('ao');
const baked=visibility(positions,new Uint32Array(triangles),{
  dirs,cell:.19,radius:16,bias:.018,
  direction(i){
    const y=(i+.5)/dirs,a=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-y*y);
    const z=Math.sin(a)*r,x=Math.cos(a)*r,l=Math.hypot(x,y);
    return [z,y/l,x/l];
  },
  attenuation:t=>Math.max(0,1-t*t)**2
});
console.timeEnd('ao');
let ao=new Int16Array(3*area).fill(-1);
for(let j=0;j<samples.length;j++)ao[samples[j]]=baked[X.length+j];
// Dilate AO values over empty texels to avoid white seams in mip levels.
for(let step=0;step<5;step++){
  const next=ao.slice();
  for(let i=0;i<ao.length;i++){
    if(ao[i]>=0)continue;
    let sum=0,hits=0;
    for(const d of [1,-1,size,-size])if(ao[i+d]>=0){sum+=ao[i+d];hits++}
    if(hits)next[i]=Math.round(sum/hits);
  }
  ao=next;
}
const rgb=Buffer.alloc(3*area,255);
for(let i=0;i<area;i++)for(let k=0;k<3;k++)if(ao[i+k*area]>=0)rgb[i*3+k]=ao[i+k*area];
const make=()=>sharp(rgb,{raw:{width:size,height:size,channels:3}}).blur(.72);
const webp=await make().webp({nearLossless:true,quality:72}).toBuffer();
fs.writeFileSync(new URL('../media/lata-lid.webp',import.meta.url),webp);
