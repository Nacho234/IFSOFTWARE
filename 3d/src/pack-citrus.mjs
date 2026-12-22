// Requires Node 20+ and sharp. Usage: node pack-citrus.mjs original.glb cut.png web.bin
// Both pulp cuts share a single atlas. Centre .5, radius .48 (2% mip gutter).
// Map u=.5+.96*(u-.5), v=.5+.48*v on corte, v=.5-.48*v/.95 on corte2.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const sharp=createRequire(import.meta.url)('sharp');
const [source,image,dest]=process.argv.slice(2);
assert(source&&image&&dest&&!([source,image].map(p=>path.resolve(p)).includes(path.resolve(dest))));
const original=fs.readFileSync(source);
assert.equal(original.toString('ascii',0,4),'glTF');
assert.equal(original.readUInt32LE(4),2);
assert.equal(original.readUInt32LE(8),original.length);
const end=20+original.readUInt32LE(12);
const gltf=JSON.parse(original.subarray(20,end));
const bin=original.subarray(end+8);
assert.equal(bin.length,gltf.buffers[0].byteLength);
const {data,info}=await sharp(image).toColourspace('srgb').removeAlpha().raw().toBuffer({resolveWithObject:true});
const {width:w,height:h}=info;
assert.equal(info.channels,3);
const n=1536, tau=Math.PI*2, rays=4096;
const cx=w*.499,cy=h*.488;
const rim=new Float32Array(rays),radii=new Float32Array(rays);
// The reference is photographed against black. Trace the outer orange rim
// from the centre of the pith and stop several pixels inside the matte.
for(let k=0;k<rays;k++){
  const theta=tau*k/rays,dx=Math.cos(theta),dy=Math.sin(theta);
  for(let r=Math.ceil(Math.max(w,h)*.62);r>0;r--){
    const x=Math.round(cx+r*dx),y=Math.round(cy+r*dy);
    if(x<0||x>=w||y<0||y>=h)continue;
    const i=3*(y*w+x);
    if(data[i]>158&&data[i+1]>53){rim[k]=r;break;}
  }
  assert(rim[k]>Math.min(w,h)*.43,'Expected a tightly framed citrus disk');
}
for(let i=0;i<rays;i++){
  let sum=0;
  for(let k=-18;k<=18;k++)sum+=rim[(i+k+rays)%rays]*(19-Math.abs(k));
  radii[i]=Math.min(sum/361-4,rim[i]-2.5);
}
const color=Buffer.alloc(3*n*n);
const height=new Float32Array(n*n);
for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=(x+.5-n/2)/(.48*n),v=(y+.5-n/2)/(.48*n);
  const r=Math.hypot(u,v);
  const k=(Math.atan2(v,u)/tau+1)*rays,a=Math.floor(k),f=k-a;
  const outside=radii[a%rays]*(1-f)+radii[(a+1)%rays]*f;
  // Extend the last row of peel into the gutter. Both sides of the UV
  // seam sample the same photo. Distortion fades to zero at the origin.
  const radius=(.49*w+(outside-.49*w)*Math.min(1,r*r))/Math.max(1,r);
  const sx=Math.max(0,Math.min(w-1.001,cx+u*radius));
  const sy=Math.max(0,Math.min(h-1.001,cy+v*radius));
  const i=Math.floor(sx),j=Math.floor(sy),fx=sx-i,fy=sy-j;
  const dst=3*(y*n+x);
  for(let c=0;c<3;c++){
    const t=(j*w+i)*3+c,b=t+3*w;
    color[dst+c]=Math.round((1-fy)*(data[t]*(1-fx)+data[t+3]*fx)
                                  +fy*(data[b]*(1-fx)+data[b+3]*fx));
  }
  height[dst/3]=(.213*color[dst]+.715*color[dst+1]+.072*color[dst+2])/255;
}
// Two-scale luminance slopes. Texture V and the local bitangent both point
// down in this atlas. Use positive normalScale.xy on the two shared materials.
const normal=Buffer.alloc(color.length);
for(let i=0;i<height.length;i++){
  const x=i%n,y=Math.floor(i/n);
  let dx=0,dy=0;
  if(x>2&&x<n-3&&y>2&&y<n-3){
    dx=1.02*(height[i-1]-height[i+1])+.43*(height[i-3]-height[i+3]);
    dy=1.02*(height[i-n]-height[i+n])+.43*(height[i-3*n]-height[i+3*n]);
  }
  const len=127.5/Math.hypot(dx,dy,1);
  normal[i*3]=Math.round(127.5+len*dx);
  normal[i*3+1]=Math.round(127.5+len*dy);
  normal[i*3+2]=Math.round(127.5+len);
}
const encode=(pixels,quality)=>sharp(pixels,{raw:{width:n,height:n,channels:3}})
  .webp({quality,smartSubsample:true,effort:6}).toBuffer();
const [rgb,norm]=await Promise.all([encode(color,96),encode(normal,96)]);
const replacements=new Map([['pulpa_c',rgb],['pulpa_n',norm]].map(([name,bytes])=>{
  const image=gltf.images.find(x=>x.name===name);
  assert.equal(image.mimeType,'image/webp');
  return [image.bufferView,bytes];
}));
// Preserve all Meshopt blocks, fallback offsets and accessor indices verbatim.
const align=n=>4*Math.ceil(n/4);
const chunks=[];
let offset=0;
for(const [index,view] of gltf.bufferViews.entries()){
  const src=view.extensions?.EXT_meshopt_compression||view;
  assert.equal(src.buffer,0);
  const start=src.byteOffset||0;
  const bytes=replacements.get(index)??bin.subarray(start,start+src.byteLength);
  assert(bytes.length>0);
  chunks.push(bytes,Buffer.alloc(align(bytes.length)-bytes.length));
  src.byteOffset=offset;
  src.byteLength=bytes.length;
  offset+=align(bytes.length);
}
gltf.buffers[0].byteLength=offset;
const json=Buffer.from(JSON.stringify(gltf));
const header=Buffer.from(original.subarray(0,20));
const binHeader=Buffer.from(original.subarray(end,end+8));
header.writeUInt32LE(28+align(json.length)+offset,8);
header.writeUInt32LE(align(json.length),12);
binHeader.writeUInt32LE(offset,0);
const packed=Buffer.concat([header,json,Buffer.alloc(align(json.length)-json.length,32),binHeader,...chunks]);
assert.equal(packed.readUInt32LE(8),packed.length);
fs.writeFileSync(dest,packed);
console.log({source:[w,h],radius:[Math.min(...radii),Math.max(...radii)],atlas:n,color:rgb.length,normal:norm.length,bytes:packed.length});
