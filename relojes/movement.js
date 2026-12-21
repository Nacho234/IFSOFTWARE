import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {train} from './train.js';
import {bridges} from './bridges.js';

const PI=Math.PI,TAU=2*PI,{sin,cos}=Math;
const mk=(color,roughness,metalness=.91)=>new T.MeshStandardMaterial({color,metalness,roughness});
const m={
  steel:mk(0xd9d8d5,.265),polish:mk(0xf9fafb,.138,.989),brush:mk(0xb9bdc0,.365),
  dark:mk(0x555960,.29),black:mk(0x191b21,.37,.62),gold:mk(0xefbc70,.218,.94),
  brass:mk(0xd4a45f,.32,.92),ruby:mk(0xdc1350,.15,.36),blue:mk(0x2856c8,.206,.64)
};
m.ruby.emissive.setHex(0x690326);
m.blue.emissive.setHex(0x122f78);

// Circular graining. The overlapping cuts share their pitch, with individual
// offsets in the fine circular tool lines, gritted surface and highlights.
function paint(n,draw){
  const el=document.createElement('canvas');el.width=el.height=n;
  const c=el.getContext('2d');c.translate(n/2,n/2);c.scale(n/2,n/2);draw(c);
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}
let graining,dateInk;
function plateFinish(){
  if(graining)return graining;
  const map=paint(1024,c=>{
    c.fillStyle='#646568';c.fillRect(-1,-1,2,2);
    for(let row=0;row<15;row++){
      const rad=1.03-row*.073, count=Math.floor(TAU*rad/.081)+1;
      for(let j=0;j<count;j++){
        const a=TAU*(j+row*.39)/count;
        c.save();c.translate(rad*sin(a),rad*cos(a));c.rotate(.28*sin(7*a+row));
        let grd=c.createLinearGradient(-.051,-.023,.048,.027);
        ['#474d57','#929295','#595a63','#a3a3a3','#666871'].forEach((col,i)=>grd.addColorStop(i*.25,col));
        c.fillStyle=grd;c.beginPath();c.arc(0,0,.071,0,TAU);c.fill();
        c.lineWidth=.0017;
        for(let q=1;q<=15;q++){
          c.strokeStyle=(q%3)?'#eeeeee21':'#08090b50';
          c.beginPath();c.arc(0,0,q*.0047,0,TAU);c.stroke();
        }
        c.restore();
      }
    }
    const data=c.getImageData(0,0,1024,1024),p=data.data;
    let seed=3257;
    for(let i=0;i<p.length;i+=4){
      const grain=((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>28)-8;
      p[i]+=grain;p[i+1]+=grain;p[i+2]+=grain;
    }
    c.resetTransform();c.putImageData(data,0,0);
  });
  graining=mk(0xf3f3f3,.415,.62);graining.map=map;return graining;
}
function calendarInk(){
  if(dateInk)return dateInk;
  const map=paint(1536,c=>{
    const g=c.createLinearGradient(-.75,-1,.35,1);
    ['#fffefd','#dddcd8','#fffefa','#ebebe5'].forEach((col,i)=>g.addColorStop(i/3,col));
    c.fillStyle=g;c.fillRect(-1,-1,2,2);
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#17191e';
    c.scale(.001,.001);
    c.font='bold 108px Arial';
    for(let j=0;j<31;j++){
      c.save();c.rotate((j-27)*TAU/31);c.fillText(String(j+1),890,5,138);c.restore();
    }
  });
  dateInk=mk(0xffffff,.44,.1);dateInk.map=map;return dateInk;
}
function batch(group){
  const batches=new Map();
  for(const mesh of [...group.children]){
    if(!mesh.isMesh||mesh.material.map)continue;
    const mat=mesh.material;
    mesh.updateMatrix();
    const geo=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry;
    geo.deleteAttribute('uv');geo.applyMatrix4(mesh.matrix);
    if(!batches.has(mat))batches.set(mat,[]);
    batches.get(mat).push(geo);group.remove(mesh);
  }
  for(const [mat,geos] of batches)group.add(new T.Mesh(mergeGeometries(geos),mat));
}
function foundation(chrono){
  const plate=new T.Group(),under=new T.Group();
  // The other face of the main plate carries the work under the dial.
  under.rotation.x=PI;
  let side=plate;
  function add(geo,mat,x,y,z,angle=0){
    const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);obj.rotation.z=angle;side.add(obj);return obj;
  }
  function pin(x,y,r,z,depth,mat,n=24){
    return add(new T.CylinderGeometry(r,r,depth,n).rotateX(PI/2),mat,x,y,z);
  }
  function ring(x,y,r,t,z,mat,n=30){
    return add(new T.TorusGeometry(r,t,6,n),mat,x,y,z);
  }
  function slot(x,y,z,len,w,h,a,mat){
    return add(new T.BoxGeometry(len,w,h),mat,x,y,z,a);
  }
  function screw(x,y,r,z,a){
    pin(x,y,r*1.18,z,.002,m.black);
    ring(x,y,r*1.09,r*.105,z+.0006,m.polish);
    pin(x,y,r*.90,z+.001,.005,m.steel);
    slot(x,y,z+.004,1.79*r,.22*r,.001,a,m.black);
    slot(x-.115*r*sin(a),y+.115*r*cos(a),z+.0045,1.77*r,.048*r,.001,a,m.polish);
  }
  function grained(z){
    add(new T.CircleGeometry(.965,160),plateFinish(),0,0,z);
  }
  pin(0,0,.998,.03,.06,m.steel,160);
  grained(.0604);
  ring(0,0,.985,.015,.053,m.polish,160);
  ring(0,0,.955,.008,.06,m.dark,160);
  ring(0,0,.971,.006,.06,m.brush,160);
  ring(0,0,.99,.009,.011,m.polish,160);
  for(let i=0;i<19;i++){
    let a=i*TAU/19+.105;
    const x=.916*cos(a),y=.916*sin(a);
    if(i%3===0)screw(x,y,.023,.061,a*3.45);
    else{
      pin(x,y,.018,.061,.002,m.black,16);
      ring(x,y,.019,.002,.062,m.steel,16);
    }
  }
  const wells=chrono?[[.31,.425,.354],[-.473,-.31,.32],[.42,-.574,.145]]:[[.33,.408,.389],[-.445,-.325,.347]];
  for(const [x,y,r] of [...wells,[0,0,.206],[-.19,.25,.136],[-.373,.077,.096]]){
    pin(x,y,r,.062,.002,m.dark,64);
    ring(x,y,r,.004,.064,m.polish,64);
    for(let j=0;j<3;j++)ring(x,y,r*(.93-.055*j),.002,.063,m.black,56);
    pin(x,y,r*.32,.064,.002,m.brush,32);
    ring(x,y,.037,.005,.066,m.brass);
    pin(x,y,.034,.066,.004,m.ruby);
  }
  batch(plate);
  side=under;
  grained(.00035);ring(0,0,.962,.011,.002,m.polish,128);
  ring(0,0,.94,.006,.004,m.dark,128);
  // A shallow gear with a turned boss, openings and teeth.
  function wheel(x,y,r,n,level,metal){
    pin(x,y,r*.94,level,.009,metal,64);
    ring(x,y,r*.89,.003,level+.005,m.polish,52);
    ring(x,y,r*.47,.003,level+.005,m.dark,40);
    for(let i=0;i<n;i++){
      const a=TAU*i/n;
      slot(x+r*.97*cos(a),y+r*.97*sin(a),level,r*.129,2.45*r/n,.009,a,metal);
    }
    for(let i=0;i<6;i++){
      const a=TAU*i/6;
      pin(x+r*.662*cos(a),y+r*.662*sin(a),r*.144,level+.005,.001,m.dark,16);
    }
    pin(x,y,r*.31,level+.005,.013,m.steel);
    ring(x,y,r*.29,.003,level+.012,m.polish);
    pin(x,y,r*.10,level+.011,.004,m.black,16);
  }
  if(!chrono){
    const inner=.686,outer=.889;
    add(new T.RingGeometry(inner,outer,160),calendarInk(),0,0,.019);
    for(const r of [inner,outer]){
      ring(0,0,r,.004,.019,m.polish,160);
      ring(0,0,r,.006,.009,m.dark,160);
    }
    for(let j=0;j<31;j++){
      const a=(j+.5)*TAU/31;
      slot(.67*cos(a),.67*sin(a),.013,.045,.033,.008,a,m.steel);
    }
    wheel(-.365,.154,.241,52,.008,m.steel);
    wheel(-.071,.349,.115,24,.01,m.brass);
    wheel(-.342,-.255,.165,34,.008,m.brass);
    pin(-.365,.154,.134,.018,.008,m.brush,48);
    screw(-.365,.154,.03,.023,0);
    slot(-.538,.234,.024,.26,.035,.009,-.31,m.polish);
    screw(-.433,.2,.016,.029,-.31);
  }else{
    for(const [x,y] of [[-.495,.018],[.495,.018],[0,-.51]]){
      wheel(x,y,.225,52,.009,m.steel);
      pin(x,y,.054,.021,.019,m.brass);
      ring(x,y,.041,.006,.029,m.polish);
      pin(x,y,.016,.026,.014,m.dark);
    }
    wheel(-.242,.315,.168,36,.009,m.brass);
    wheel(.1,.42,.177,40,.01,m.steel);
    ring(0,0,.85,.008,.008,m.brush,140);
  }
  wheel(0,0,.219,48,.008,m.brass);
  wheel(.308,-.216,.153,35,.021,m.steel);
  wheel(.262,.179,.103,21,.009,m.brass);
  ring(0,0,.065,.006,.022,m.polish);
  pin(0,0,.034,.019,.034,m.brass);
  for(let i=0;i<9;i++){
    const a=(i+.2)*TAU/9;
    screw(.584*cos(a),.584*sin(a),.023,.021,a*5);
  }
  batch(under);
  plate.add(under);
  return plate;
}
export function movement(chrono){
  const group=new T.Group(),plate=foundation(chrono);
  const {wheels,balance,update:tick}=train(chrono,m);
  const {bridge,rotor,reversers=[]}=bridges(chrono,m);
  group.add(plate,wheels,balance,bridge,rotor);
  const root=new T.Group();root.add(group);
  root.rotation.x=PI;root.scale.setScalar(.73);
  const pairs=[wheels,balance,bridge,rotor].map(obj=>[obj,obj.position.z]);
  // Let the cutouts, bevels and spokes shadow the layers beneath them,
  // even in reflections of the studio, while sharing the same shadow map.
  group.traverse(o=>{
    if(!o.isMesh)return;
    o.castShadow=o.receiveShadow=true;
    const mat=o.material;
    if(!mat.isMeshStandardMaterial||mat.userData.internalShadow)return;
    mat.userData.internalShadow=true;
    mat.onBeforeCompile=s=>{
      s.fragmentShader=s.fragmentShader
        .replace('#include <shadowmap_pars_fragment>','#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
        .replace('#include <opaque_fragment>','outgoingLight*=mix(.455,1.,getShadowMask());\n#include <opaque_fragment>');
    };
  });
  let last=0,angle=1.12,angularSpeed=0;
  function update(sec,f,velocity,reduced){
    tick(sec);
    const dt=Math.max(0,Math.min(.08,sec-last));last=sec;
    if(!reduced){
      // Under gravity, the rotor lags after a flick and then settles.
      const goal=1.02+.86*sin(sec*.89)+.57*sin(sec*1.63+.8);
      angularSpeed+=(8.7*sin(goal-angle)+velocity*1.25)*dt;
      angularSpeed*=Math.exp(-2.72*dt);
      angle+=angularSpeed*dt;
    }
    rotor.rotation.z=angle;
    reversers.forEach((rev,i)=>rev.rotation.z=(i?-1:1)*angle*1.52);
    const rise=[.355,.49,.83,1.23];
    for(let i=0;i<pairs.length;i++){
      const [layer,z]=pairs[i];layer.position.z=z+f*rise[i];
    }
  }
  return {root,group,update};
}

