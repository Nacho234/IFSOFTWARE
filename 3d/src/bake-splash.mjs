// Run once with node src/bake-splash.mjs media/splash.bin.
// Build a closed liquid surface. Only quantized vertices, thickness and indices
// go to the browser. The high-resolution density grid stays on the build host.
import fs from 'node:fs';
import {CatmullRomCurve3,Vector3} from 'three';
import {MeshoptEncoder} from 'meshoptimizer';

const {min,max,sqrt,floor,ceil,sin,cos,abs,PI}=Math;
let seed=57391;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const vec=(x=0,y=0,z=0)=>new Vector3(x,y,z);
const step=.022;
const w=322,h=258,d=204,plane=w*h,n=plane*d;
const density=new Float32Array(n).fill(-2.5);
const origin=vec(-3.54,-2.88,-2.18);
const clamp=(x,a,b)=>min(b,max(a,x));

// Union of liquid parcels, smoothed below at the scale of surface tension.
function deposit(p,size){
  const x=(p.x-origin.x)/step,y=(p.y-origin.y)/step,z=(p.z-origin.z)/step;
  const r=size/step,b=r+2.5;
  const left=max(3,ceil(x-b)),right=min(w-4,floor(x+b));
  for(let k=max(3,ceil(z-b));k<=min(d-4,z+b);k++){
    const dz=(k-z)**2;
    for(let j=max(3,ceil(y-b));j<=min(h-4,y+b);j++){
      const dyz=dz+(j-y)**2;
      let id=k*plane+j*w+left;
      for(let i=left;i<=right;i++,id++){
        const s=r-sqrt((i-x)**2+dyz);
        if(s>density[id])density[id]=s;
      }
    }
  }
}

const curve=points=>new CatmullRomCurve3(points.map(a=>vec(...a)));
function width(points,u){
  const t=u*(points.length-1),i=min(points.length-2,floor(t)),v=t-i;
  return points[i][3]+(points[i+1][3]-points[i][3])*v*v*(3-2*v);
}

function tendril(p,dir,length,radius){
  const phase=random()*6.28,bend=(random()-.5)*.34;
  const count=ceil(length/(step*.42));
  for(let i=0;i<=count;i++){
    const t=i/count;
    const q=p.clone().addScaledVector(dir,length*t);
    q.x+=length*t*(.035*sin(6*t+phase)+bend*t);
    q.y-=length*.32*t*t;
    q.z+=length*.105*t*sin(4*t+phase);
    const neck=radius*(.36+.79*(1-t)**2+.14*cos(12*t+phase));
    deposit(q,max(.014,neck));
    if(i===count){
      deposit(q,.86*radius);
      if(random()>.51)deposit(q.addScaledVector(dir,.076+.085*random()),.46*radius);
    }
  }
}
function sheet(points,twist,bulge,fingers){
  const path=curve(points);
  const length=path.getLength(),nu=ceil(length/(step*.53)),phase=6.28*random();
  const rim=[];
  for(let i=0;i<=nu;i++){
    const u=i/nu,pt=path.getPoint(u),t=path.getTangent(u);
    const l=length*u;
    const axis=vec(-t.y,t.x,0).normalize();
    axis.applyAxisAngle(t,twist+.51*sin(l*2.8+phase)+.21*sin(l*5+.7));
    const depth=t.clone().cross(axis);
    const r=width(points,u)*(.765+.087*cos(l*5.3+phase));
    const nv=max(2,ceil(2*r/(step*.52)));
    for(let j=0;j<=nv;j++){
      const v=j/nv*2-1;
      const edge=v**4;
      const wave=sin(l*8.2+v*2.1+phase)+.39*sin(l*17-v*5+.4)+.19*cos(l*35+v*8);
      const curl=sin(l*3.3+v*4+phase)*.24+sin(l*7.71-v*6.8)*.095+sin(l*19.2+v*12.7)*.023;
      const q=pt.clone().addScaledVector(axis,r*v*(1+(.12+.095*edge)*wave))
        .addScaledVector(depth,r*(bulge*v*v+curl+.16*wave));
      // Openings in a stretched membrane are separated by thicker ligaments.
      const stretch=sin(l*9.5+v*3.8+.83*sin(l*12-v*4))+sin(6.7*v-l*3.45)+.38*cos(v*16.7+8.9*l+phase);
      const rimWidth=(.014+.009*cos(15*l+phase+v))*(v**10);
      const radius=(.031+rimWidth+.007*wave+.008*cos(l*4.5+v*3+phase))*
        clamp(r/.125,.43,1.);
      if(stretch<1.13||abs(v)>.96||r<.08)deposit(q,max(.019,radius));
      if(j===nv||j===0)rim.push({q,axis:axis.clone().multiplyScalar(Math.sign(v)),t,depth,r});
    }
  }
  for(let i=0;i<fingers;i++){
    const {q,t,depth,axis,r}=rim[floor(random()*rim.length)];
    if(r<.06)continue;
    const direction=axis.addScaledVector(t,.31+random()*.88)
      .addScaledVector(depth,random()*.82-.41).normalize();
    const size=.022+.021*random();
    tendril(q,direction,.09+.39*random()**2,size);
  }
}
// A low crown of liquid displaced outwards by the impact. Offset the two
// wake sheets in depth and sweep the near crest across the leading edge.
sheet([[-2.98,-.51,.24,.018],[-2.36,-.59,.47,.18],[-1.74,-.89,.62,.32],
       [-1.35,-1.28,.94,.36],[-.94,-1.66,1.37,.21],[-.32,-1.91,1.28,.116],
       [.38,-1.97,1.16,.065],[.91,-2.26,.86,.015]],.46,.49,54);
sheet([[-2.85,.61,-.17,.018],[-2.42,.32,-.08,.12],[-2.03,-.28,.26,.26],
       [-1.62,-.83,.42,.29],[-1.34,-1.16,.76,.11],[-1.22,-1.48,.89,.025]],-.21,.54,36);
sheet([[-2.18,1.04,-.64,.02],[-1.84,.46,-.51,.13],[-1.73,-.23,-.19,.28],
       [-1.58,-.83,.09,.31],[-1.31,-1.31,.61,.11]],.63,.34,26);
sheet([[-1.76,-.86,.14,.06],[-1.37,-.55,-.87,.25],[-.65,-.4,-1.21,.2],
       [.31,-.01,-1.38,.23],[1.18,.24,-.85,.34],[1.6,.67,-.47,.36],
       [1.82,1.21,-.31,.19],[2.14,1.77,-.44,.05],[2.36,1.91,-.33,.012]],.55,.62,49);
sheet([[.4,-1.51,-.83,.04],[1.04,-1.21,-.91,.27],[1.49,-.74,-.56,.36],
       [1.7,-.13,-.37,.26],[1.64,.55,-.54,.21],[1.56,1.17,-.58,.092],
       [1.38,1.72,-.47,.018]],-.23,.44,36);
sheet([[.02,-1.97,1.09,.028],[.59,-1.92,.88,.14],[1.17,-1.65,.81,.26],
       [1.66,-1.18,.42,.24],[1.91,-.84,.25,.27],[2.51,-.4,.21,.12],[3.06,-.28,.19,.013]],.54,.52,39);
sheet([[1.54,-1.22,.55,.045],[1.82,-.77,.27,.15],[2.11,-.08,.14,.155],
       [2.3,.58,.29,.092],[2.57,.95,.44,.018]],-.43,.38,20);
sheet([[-1.77,-.88,.46,.037],[-1.26,-1.3,1.14,.1],[-.77,-1.62,1.42,.085],
       [-.38,-1.78,1.53,.033],[.09,-1.77,1.55,.011]],-.33,.48,15);
// Fine streams breaking away from the heavier, low portion of the splash.
for(const [x,y,z,dx,dy,dz,len,r] of [
  [-1.74,-.87,.62,-.35,1,.24,.8,.044],
  [-1.58,-.83,.09,.13,.99,.46,.77,.039],
  [-1.84,.46,-.51,-.1,1,.16,.82,.045],
  [-2.03,-.28,.26,-.61,.76,.46,.61,.031],
  [-2.36,-.59,.47,-.95,.21,.46,.78,.042],
  [1.60,.67,-.47,-.34,.96,.11,.76,.048],
  [1.82,1.21,-.31,.08,.99,.04,.88,.042],
  [1.91,-.84,.25,.07,1.,.26,.79,.046],
  [1.17,-1.65,.81,.5,.91,.61,.68,.043],
  [2.11,-.08,.14,.78,.88,.28,.92,.042],
  [2.51,-.4,.21,.96,.25,.41,.77,.038]
])tendril(vec(x,y,z),vec(dx,dy,dz).normalize(),len,r);

// Compact convolution to round the surface without destroying the filaments.
const temp=new Float32Array(n);
for(let pass=0;pass<1;pass++){
  for(let i=plane;i<n-plane;i++){
    if(density[i]<-2.49)continue;
    temp[i]=(density[i-1]+density[i+1]+density[i-w]+density[i+w]+
      density[i-plane]+density[i+plane]-6*density[i])*.135;
  }
  for(let i=plane;i<n-plane;i++)density[i]+=temp[i];
}

// Surface nets. A vertex is placed at the mean of all edge crossings in
// a grid cell. Each sign change connects the adjacent four cells into a quad.
const axes=[1,w,plane],corner=[0,1,w,w+1,plane,plane+1,plane+w,plane+w+1];
const ids=new Int32Array(temp.buffer).fill(-1);
const positions=[],indices=[],thickness=[];
// Trilinear density on the build grid. Trace from the surface towards its
// interior until the first exit, never across a gap into another sheet.
function field(x,y,z){
  const i=floor(x),j=floor(y),k=floor(z);
  if(i<0||i>=w-1||j<0||j>=h-1||k<0||k>=d-1)return -1;
  const offset=k*plane+j*w+i;
  const f=x-i,g=y-j,t=z-k;
  const row=a=>density[a]*(1-f)+density[a+1]*f;
  const layer=a=>row(a)*(1-g)+row(a+w)*g;
  return layer(offset)*(1-t)+layer(offset+plane)*t;
}
function chord(x,y,z){
  const dx=field(x+.5,y,z)-field(x-.5,y,z);
  const dy=field(x,y+.5,z)-field(x,y-.5,z);
  const dz=field(x,y,z+.5)-field(x,y,z-.5);
  const inv=1/Math.max(.001,Math.hypot(dx,dy,dz));
  let last=0;
  for(let a=.5;a<=10;a+=.5){
    const u=a*inv;
    const curr=field(x+dx*u,y+dy*u,z+dz*u);
    if(curr<0)return step*(a-.5+.5*last/(last-curr));
    last=curr;
  }
  return step*10;
}
const samples=new Float32Array(8);
for(let z=1;z<d-1;z++)for(let y=1;y<h-1;y++)for(let x=1,id=z*plane+y*w+1;x<w-1;x++,id++){
  if(density[id]<-2.2)continue;
  let code=0;
  for(let k=0;k<8;k++){
    samples[k]=density[id+corner[k]];
    if(samples[k]>0)code|=1<<k;
  }
  if(code===0||code===255)continue;
  let u=0,v=0,r=0,hits=0;
  for(let a=0;a<3;a++){
    const axis=1<<a;
    for(let k=0;k<8;k++){
      if(k&axis)continue;
      const start=samples[k],end=samples[k+axis];
      if((start>0)===(end>0))continue;
      const f=start/(start-end);
      u+=a===0?f:k&1;
      v+=a===1?f:(k>>1)&1;
      r+=a===2?f:(k>>2)&1;
      hits++;
    }
  }
  const current=ids[id]=positions.length/3;
  positions.push(origin.x+step*(x+u/hits),origin.y+step*(y+v/hits),origin.z+step*(z+r/hits));
  thickness.push(chord(x+u/hits,y+v/hits,z+r/hits));
  for(let a=0;a<3;a++){
    if((samples[0]>0)===(samples[1<<a]>0))continue;
    const e=axes[(a+1)%3],f=axes[(a+2)%3];
    const left=ids[id-e],below=ids[id-f],opposite=ids[id-e-f];
    if(min(left,below,opposite)<0)throw Error('Open surface');
    if(samples[0]>0)indices.push(current,left,opposite,current,opposite,below);
    else indices.push(current,below,opposite,current,opposite,left);
  }
}
await MeshoptEncoder.ready;
const triangles=new Uint32Array(indices);
const [remap,count]=MeshoptEncoder.reorderMesh(triangles,true,true);
const packed=new Int16Array(count*4);
for(let i=0;i<remap.length;i++){
  for(let k=0;k<3;k++){
    const v=Math.round(positions[i*3+k]*10000);
    if(abs(v)>32767)throw Error('Outside the packed coordinate range');
    packed[remap[i]*4+k]=v;
  }
  packed[remap[i]*4+3]=Math.round(clamp(thickness[i],.015,.22)*1000);
}
const pos=MeshoptEncoder.encodeGltfBuffer(new Uint8Array(packed.buffer),count,8,'ATTRIBUTES');
const idx=MeshoptEncoder.encodeGltfBuffer(new Uint8Array(triangles.buffer),triangles.length,4,'TRIANGLES');
const header=Buffer.alloc(12);
header.writeUInt32LE(count,0);
header.writeUInt32LE(triangles.length,4);
header.writeUInt32LE(pos.length,8);
fs.writeFileSync(process.argv[2],Buffer.concat([header,pos,idx]));
console.log({vertices:count,faces:triangles.length/3,bytes:12+pos.length+idx.length});
