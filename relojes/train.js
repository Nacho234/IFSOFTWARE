import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const {PI,sin,cos,hypot,atan2}=Math, tau=2*PI;
const polar=(r,a,z)=>[r*cos(a),r*sin(a),z];

// Geometry is local to each moving arbor. Batch all fixed pieces of an
// arbor by finish so the same model works with the Canvas2D fallback.
function assembly(parent,x,y,name){
  const part=new THREE.Group(),sets=new Map();
  part.name=name;part.position.set(x,y,0);parent.add(part);
  function add(mat,g){
    if(!sets.has(mat))sets.set(mat,[]);
    const b=g.index?g.toNonIndexed():g;
    b.deleteAttribute('uv');
    if(!b.attributes.normal)b.computeVertexNormals();
    sets.get(mat).push(b);
  }
  function facets(mat,arr){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));
    add(mat,g);
  }
  function disc(mat,x,y,r,z,h,n=24){
    const g=new THREE.CylinderGeometry(r,r,h,n,1);
    g.rotateX(PI/2);g.translate(x,y,z+.5*h);add(mat,g);
  }
  function ring(mat,x,y,ri,ro,z,h,n=40){
    const p=[[ri,z],[ro,z],[ro,z+h],[ri,z+h],[ri,z]];
    const g=new THREE.LatheGeometry(p.map(([x,y])=>new THREE.Vector2(x,y)),n);
    g.rotateX(PI/2);g.translate(x,y,0);add(mat,g);
  }
  function bar(mat,x,y,X,Y,w,z,h){
    const g=new THREE.BoxGeometry(hypot(X-x,Y-y),w,h);
    g.rotateZ(atan2(Y-y,X-x));g.translate((x+X)*.5,(y+Y)*.5,z+h*.5);add(mat,g);
  }
  function plate(mat,pts,z,h){
    const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));
    const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,steps:1});
    g.translate(0,0,z);add(mat,g);
  }
  function finish(){
    for(const [mat,set] of sets){
      const solid=mergeGeometries(set,false);
      part.add(new THREE.Mesh(solid,mat));
      for(const g of set)g.dispose();
    }
    sets.clear();
    return part;
  }
  return {disc,ring,bar,plate,facets,add,part,finish};
}
function stone(a,m,x,y,r,z){
  a.disc(m.brass,x,y,r*1.35,z,.004,16);
  a.ring(m.polish,x,y,r*.96,r*1.22,z+.004,.003,16);
  const gem=new THREE.SphereGeometry(r,12,4,0,tau,0,PI/2);
  gem.rotateX(PI/2);gem.scale(1,1,.36);gem.translate(x,y,z+.004);
  a.add(m.ruby,gem);
  a.disc(m.dark,x,y,r*.32,z+.004+r*.33,.002,10);
}
function screw(a,m,x,y,r,z,theta=0){
  a.disc(m.dark,x,y,r,z,.004,18);
  a.disc(m.polish,x,y,r*.89,z+.004,.004,18);
  const dx=r*.84*cos(theta),dy=r*.84*sin(theta);
  a.bar(m.black,x-dx,y-dy,x+dx,y+dy,r*.25,z+.008,.0018);
}
function arms(a,mat,r,hub,n,w,z,h,phase=0){
  for(let j=0;j<n;j++){
    const p=tau*j/n+phase,c=cos(p),s=sin(p);
    const coords=[[hub*.84,-w*.79],[hub*1.38,-w*.52],[r*.91,-w*.39],
      [r,-w*.68],[r,w*.68],[r*.91,w*.39],[hub*1.38,w*.52],[hub*.84,w*.79]];
    a.plate(mat,coords.map(([x,y])=>[x*c-y*s,x*s+y*c]),z,h);
  }
}
// Flanks, tooth tips, root lands, front and back are a single closed rim.
// The mating pitch radii sum to the true pivot separation.
function gear(a,mat,r,count,z,h,inner,phase=0,escape=false){
  const alpha=tau/count,mod=2*r/count;
  const shape=escape?
    [[-.48,.74],[-.23,.74],[.169,1],[.287,.97],[.346,.746]]:
    [[-.32,1-.76*mod/r],[-.121,1+.61*mod/r],[.121,1+.61*mod/r],[.32,1-.76*mod/r]];
  const pts=[];
  for(let j=0;j<count;j++)for(const [d,s] of shape){
    const angle=phase+alpha*(j+d);
    const inside=inner||r*.36;
    pts.push([polar(r*s,angle,z),polar(r*s,angle,z+h),
      polar(inside,angle,z),polar(inside,angle,z+h)]);
  }
  const triangles=[];
  function quad(a,b,c,d){triangles.push(...a,...b,...c,...a,...c,...d);}
  for(let i=0;i<pts.length;i++){
    const [a,b,c,d]=pts[i],[A,B,C,D]=pts[(i+1)%pts.length];
    quad(a,A,B,b);quad(b,B,D,d);quad(c,C,A,a);quad(c,d,D,C);
  }
  a.facets(mat,triangles);
  if(!inner)a.disc(mat,0,0,r*.38,z+.0003,h,12);
}
function wheel(a,m,r,n,z,armsN,phase=0){
  const inner=r*.82;
  gear(a,m.brass,r,n,z,.009,inner,phase);
  a.ring(m.gold,0,0,inner,inner+.006,z+.008,.0025,48);
  arms(a,m.gold,inner+.003,r*.174,armsN,.018,z+.0006,.0078,phase);
  a.disc(m.brass,0,0,r*.18,z-.001,.013,22);
}
function pair(p,q,first,second){
  const dx=q[0]-p[0],dy=q[1]-p[1];
  const scale=hypot(dx,dy)/(first+second),axis=atan2(dy,dx);
  return {big:first*scale,small:second*scale,phase:axis,mesh:axis+PI+PI/second};
}

// A single barrel with a cutaway lid, a coiled steel spring and a ratchet.
function barrel(a,m,pitch,phase,ratchet){
  const r=pitch;
  gear(a,m.brass,r,96,.086,.013,r-.038,phase);
  a.disc(m.dark,0,0,r-.035,.084,.012,68);
  a.ring(m.gold,0,0,r-.051,r-.026,.095,.019,72);
  const wire=[];
  for(let i=0;i<=230;i++){
    const u=i/230,t=tau*6.35*u,rr=.046+(r-.104)*u;
    const v=polar(rr,t,.102),w=polar(rr+.009,t,.102);
    if(i){
      const s=(i-1)/230,k=tau*6.35*s,R=.046+(r-.104)*s;
      const j=polar(R,k,.102),l=polar(R+.009,k,.102);
      wire.push(...j,...l,...w,...j,...w,...v);
    }
  }
  a.facets(m.brush,wire);
  gear(a,m.steel,ratchet.big,56,.114,.012,ratchet.big-.048,ratchet.phase);
  a.ring(m.polish,0,0,ratchet.big-.049,ratchet.big-.043,.125,.002,60);
  arms(a,m.brush,ratchet.big-.044,.084,5,.052,.115,.010,.17);
  a.disc(m.steel,0,0,.088,.101,.024,36);
  a.ring(m.polish,0,0,.057,.081,.125,.003,32);
  screw(a,m,0,0,.049,.126,.65);
}

// Double-roller pallet lever. The two red stones and the two horns on the
// fork are separate solids. Its pivot is fixed while the lever shuttles.
function escapement(wheels,m,E,B,pinion){
  const esc=assembly(wheels,...E,'Chronergy');
  gear(esc,m.steel,.129,15,.104,.009,.085,.13,true);
  arms(esc,m.polish,.088,.021,5,.009,.105,.007);
  gear(esc,m.polish,pinion.small,6,.0702,.011,0,pinion.mesh);
  esc.disc(m.steel,0,0,.019,.071,.059,16);
  stone(esc,m,0,0,.014,.128);
  const dx=B[0]-E[0],dy=B[1]-E[1],dist=hypot(dx,dy);
  const axis=atan2(dy,dx),d=.176;
  const fork=assembly(wheels,E[0]+d*cos(axis),E[1]+d*sin(axis),'Áncora');
  const tip=dist-d-.019;
  fork.plate(m.steel,[[-.03,-.017],[.037,-.014],[tip-.055,-.009],
    [tip-.043,.009],[.039,.014],[-.03,.017]],.11,.01);
  for(const j of [-1,1]){
    const x=j<0?-.082:-.076;
    fork.bar(m.steel,-.008,0,-.009,j*.087,.017,.106,.012);
    fork.bar(m.polish,-.009,j*.087,x,j*.082,.018,.106,.012);
    fork.bar(m.ruby,x+.012,j*.082,x-.021,j*.077,.017,.105,.015);
    fork.bar(m.steel,tip-.059,0,tip-.036,j*.015,.015,.11,.013);
    fork.bar(m.polish,tip-.036,j*.015,tip,j*.021,.012,.11,.022);
  }
  stone(fork,m,0,0,.014,.119);
  return {escape:esc.finish(),lever:fork.finish(),axis};
}

// Blue overcoil. A thin rectangular ribbon, with one stationary stud and
// one end attached to the rotating collet. Redistribute radius during the
// swing so the spiral breathes without scaling or spinning the outer end.
function spring(parent,m,r){
  const turns=10.6,t=turns*tau,count=360;
  const data=new Float32Array((count+1)*12),idx=[];
  for(let i=0;i<count;i++){
    const j=i*4;
    for(const [a,b] of [[0,1],[1,2],[2,3],[3,0]])idx.push(j+a,j+b+4,j+b,j+a,j+a+4,j+b+4);
  }
  const geo=new THREE.BufferGeometry();
  const pos=new THREE.BufferAttribute(data,3).setUsage(THREE.DynamicDrawUsage);
  const normal=new THREE.BufferAttribute(new Float32Array(data.length),3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position',pos);
  geo.setAttribute('normal',normal);
  geo.setIndex(idx);
  const material=m.blue.clone();
  material.side=THREE.DoubleSide;
  material.color.setHex(0x236df0);
  if(material.isMeshStandardMaterial)material.metalness=.42;
  if(material.emissive){material.emissive.setHex(0x0344ab);material.emissiveIntensity=.76;}
  const mesh=new THREE.Mesh(geo,material);
  mesh.name='Parachrom';mesh.frustumCulled=false;parent.add(mesh);
  const rad0=.036,dr=.64*r-rad0,theta0=1.18-t;
  function deform(angle){
    const change=6*angle*(rad0+dr/3)/(t-angle);
    for(let i=0;i<=count;i++){
      const u=i/count,a=theta0+t*u+angle*(1-u)*(1-u);
      const raise=Math.min(1,Math.max(0,(u-.925)/.021));
      const bend=Math.min(1,Math.max(0,(u-.95)/.05));
      const radius=rad0+dr*u+change*u*(1-u)-r*.148*bend*bend*(3-2*bend);
      const z=.192+.020*raise*raise*(3-2*raise);
      const c=cos(a),s=sin(a);
      const p=4*i;
      pos.setXYZ(p,(radius-.003)*c,(radius-.003)*s,z);
      pos.setXYZ(p+1,(radius+.003)*c,(radius+.003)*s,z);
      pos.setXYZ(p+2,(radius+.003)*c,(radius+.003)*s,z+.009);
      pos.setXYZ(p+3,(radius-.003)*c,(radius-.003)*s,z+.009);
      normal.setXYZ(p,-.6*c,-.6*s,-.8);
      normal.setXYZ(p+1,.6*c,.6*s,-.8);
      normal.setXYZ(p+2,.6*c,.6*s,.8);
      normal.setXYZ(p+3,-.6*c,-.6*s,.8);
    }
    pos.needsUpdate=normal.needsUpdate=true;
  }
  deform(0);
  const stud=assembly(parent,.492*r*cos(1.18),.492*r*sin(1.18),'Pitón');
  stud.disc(m.steel,0,0,.014,.194,.026,14);
  stud.disc(m.polish,0,0,.011,.22,.006,12);
  stud.finish();
  return deform;
}
function oscillator(balance,m,B,r){
  const frame=new THREE.Group();frame.position.set(B[0],B[1],0);balance.add(frame);
  const wheel=assembly(frame,0,0,'Volante Microstella');
  wheel.ring(m.brass,0,0,r-.024,r,.137,.036,88);
  wheel.ring(m.gold,0,0,r-.022,r-.002,.172,.004,88);
  wheel.ring(m.gold,0,0,r-.028,r-.015,.145,.008,76);
  arms(wheel,m.gold,r-.016,.058,4,.03,.146,.015,.14);
  wheel.disc(m.brass,0,0,.062,.142,.021,32);
  for(let j=0;j<4;j++){
    const t=tau*j/4+.64,R=r-.062,dx=cos(t),dy=sin(t);
    wheel.bar(m.gold,dx*(R-.009),dy*(R-.009),dx*(r-.014),dy*(r-.014),.011,.151,.01);
    const screw=new THREE.CylinderGeometry(.017,.017,.023,8);
    screw.rotateZ(-PI*.5+t);
    screw.translate((R+.009)*dx,(R+.009)*dy,.157);wheel.add(m.gold,screw);
    wheel.bar(m.polish,dx*(R-.006),dy*(R-.006),dx*(R+.019),dy*(R+.019),.004,.174,.002);
  }
  wheel.disc(m.steel,0,0,.033,.13,.065);
  wheel.disc(m.blue,0,0,.039,.19,.012,20);
  wheel.disc(m.brass,0,0,.028,.202,.007,20);
  wheel.disc(m.polish,0,0,.014,.208,.016,16);
  wheel.disc(m.ruby,.021,.027,.008,.13,.018,12);
  const swing=wheel.finish(),breathe=spring(frame,m,r);
  return angle=>{swing.rotation.z=angle;breathe(angle);};
}

// Upper chronograph mechanism: vertical clutch at the seconds arbor,
// reduction pair, castellated column wheel and two resting control levers.
function chronoWorks(wheels,m){
  const clutch=assembly(wheels,0,0,'Embrague vertical');
  const counter=assembly(wheels,.268,-.262,'Contador del cronógrafo');
  const counter2=assembly(wheels,.039,-.572,'Arrastre del totalizador');
  const A=pair([0,0],[.268,-.262],36,48),D=pair([.039,-.572],[.268,-.262],60,12);
  gear(clutch,m.steel,A.big,36,.103,.009,A.big-.036,A.phase);
  arms(clutch,m.brush,A.big-.031,.055,6,.027,.104,.007);
  clutch.disc(m.brush,0,0,.102,.096,.021,32);
  clutch.ring(m.polish,0,0,.065,.094,.117,.004,28);
  wheel(counter,m,A.small,48,.103,5,A.mesh);
  gear(counter,m.polish,D.small,12,.13,.012,0,D.mesh);
  counter.disc(m.steel,0,0,.026,.084,.066,18);
  stone(counter,m,0,0,.018,.149);
  wheel(counter2,m,D.big,60,.131,6,D.phase);
  stone(counter2,m,0,0,.024,.145);
  const pillar=assembly(wheels,.42,-.574,'Rueda de pilares');
  gear(pillar,m.steel,.131,16,.131,.012,.084);
  pillar.disc(m.dark,0,0,.116,.119,.023,36);
  pillar.ring(m.polish,0,0,.114,.119,.14,.004,32);
  for(let i=0;i<8;i++){
    const a=i*tau/8;
    const body=[[.071,-.185],[.108,-.19],[.115,-.132],[.115,.136],[.109,.19],[.071,.185]];
    const cap=body.map(([r,t])=>[r*.965*cos(a+t*.92),r*.965*sin(a+t*.92)]);
    pillar.plate(m.steel,body.map(([r,t])=>[r*cos(a+t),r*sin(a+t)]),.141,.029);
    pillar.plate(m.polish,cap,.17,.003);
  }
  pillar.ring(m.polish,0,0,.041,.055,.142,.011,24);
  screw(pillar,m,0,0,.038,.147,.64);
  pillar.finish();
  const act=assembly(wheels,0,0,'Báscula y martillo');
  act.plate(m.brush,[[.519,-.643],[.624,-.568],[.724,-.343],[.818,-.276],
    [.842,-.301],[.758,-.379],[.656,-.596],[.587,-.676]],.147,.014);
  act.bar(m.polish,.616,-.605,.739,-.371,.008,.161,.002);
  act.plate(m.steel,[[.418,-.451],[.447,-.398],[.445,-.26],[.374,-.146],
    [.188,-.059],[.117,-.079],[.084,-.036],[.18,-.02],[.418,-.116],
    [.49,-.258],[.487,-.419],[.447,-.483]],.146,.012);
  act.bar(m.polish,.201,-.042,.391,-.119,.007,.158,.002);
  screw(act,m,.727,-.367,.035,.161,2.05);
  screw(act,m,.456,-.283,.032,.158,-.38);
  act.finish();
  // The column wheel indexes only on a pusher event, not on each beat.
  const co=clutch.finish(),one=counter.finish(),two=counter2.finish();
  return sec=>{co.rotation.z=sec;one.rotation.z=-sec*36/48;two.rotation.z=-one.rotation.z*12/60;};
}

// Crown stem, the right-angle winding pinion, and the click with a curved
// return spring. The 4131 leaves the lower right clear for the chronograph.
function winding(wheels,m,winder,ratchet,chrono){
  const pitch=ratchet.small/27,dx=.133;
  const x=winder[0]+dx,y=winder[1]-Math.sqrt((pitch*46)**2-dx*dx);
  const angle=atan2(y-winder[1],dx);
  const phase=angle+PI+PI/19+(angle-ratchet.mesh)*27/19;
  const pinion=assembly(wheels,x,y,'Piñón de remontuar');
  const gearR=pitch*19;
  gear(pinion,m.polish,gearR,19,.113,.012,gearR-.035,phase);
  pinion.disc(m.brush,0,0,gearR-.034,.111,.013,26);
  pinion.ring(m.brass,0,0,.032,.045,.123,.005,20);
  screw(pinion,m,0,0,.029,.127,.38);
  const gear1=pinion.finish(),fixed=assembly(wheels,0,0,'Tija y trinquete');
  function shaft(a,b,r,mat,n=14){
    const g=new THREE.CylinderGeometry(r,r,b-a,n);
    g.rotateZ(PI/2);g.translate((a+b)*.5,0,.149);fixed.add(mat,g);
  }
  shaft(.768,.978,.011,m.steel);
  shaft(.784,.842,.022,m.brush,10);
  shaft(.835,.849,.024,m.polish);
  shaft(.885,.925,.023,m.dark);
  for(let j=0;j<6;j++)shaft(.888+.006*j,.891+.006*j,.024,m.polish);
  if(chrono){
    fixed.finish();
    return turn=>{gear1.rotation.z=-turn*27/19;};
  }
  const beta=-2.237,r=pitch*35;
  const xx=x+(gearR+r)*cos(beta),yy=y+(gearR+r)*sin(beta);
  const stop=assembly(wheels,xx,yy,'Rueda de carga');
  wheel(stop,m,r,35,.114,5,beta+PI+PI/35+(beta-phase)*19/35);
  stop.ring(m.steel,0,0,.049,.063,.122,.007,28);
  stop.disc(m.dark,0,0,.051,.123,.006,24);
  screw(stop,m,0,0,.04,.129,1.17);
  const gear2=stop.finish();
  const cx=.31,cy=-.574;
  fixed.plate(m.brush,[[cx-.041,cy+.01],[.404,-.422],[xx-r+.007,yy-.044],
    [xx-r-.008,yy-.111],[.38,-.535],[.324,-.618],[.261,-.607]],.106,.019);
  fixed.bar(m.polish,.303,-.557,.419,-.386,.007,.125,.0025);
  fixed.disc(m.dark,cx,cy,.056,.084,.021,24);
  screw(fixed,m,cx,cy,.038,.125,.89);
  const spring=[];
  for(let i=0;i<=22;i++){
    const a=-1.64+i*.028;
    spring.push([.823*cos(a),.823*sin(a)]);
  }
  spring.push([.467,-.659],[.359,-.583],[.355,-.597],[.436,-.674]);
  for(let i=22;i>=0;i--){
    const a=-1.64+i*.028;
    spring.push([.804*cos(a),.804*sin(a)]);
  }
  fixed.plate(m.steel,spring,.094,.013);
  fixed.disc(m.dark,-.044,-.811,.052,.079,.016,24);
  screw(fixed,m,-.044,-.811,.041,.107,-.61);
  fixed.finish();
  return turn=>{gear1.rotation.z=-turn*27/19;gear2.rotation.z=turn*27/35;};
}

export function train(chrono,m){
  const wheels=new THREE.Group(),balance=new THREE.Group();
  wheels.name=chrono?'Cronógrafo 4131':'Rodaje 3235';balance.name='Oscilador';
  const B=chrono?[-.473,-.31]:[-.445,-.325],R=chrono ? .313 : .342;
  const cylinder=chrono?[.31,.425]:[.33,.408],A=chrono?[-.063,.49]:[-.083,.474];
  const M=[-.19,.25],C=[0,0],E=[-.373,.077],winder=[.679,.126];
  const P=pair(cylinder,A,96,12),Q=pair(A,M,72,9),J=pair(M,C,75,10),K=pair(C,E,96,6);
  const ratchet=pair(cylinder,winder,56,27);
  const drum=assembly(wheels,...cylinder,'Barrilete');
  barrel(drum,m,P.big,P.phase,ratchet);
  const first=assembly(wheels,...A,'Primera rueda');
  gear(first,m.steel,P.small,12,.085,.015,0,P.mesh);
  first.disc(m.steel,0,0,.019,.073,.071,16);
  wheel(first,m,Q.big,72,.13,5,Q.phase);
  stone(first,m,0,0,.018,.142);
  const third=assembly(wheels,...M,'Rueda de media');
  gear(third,m.steel,Q.small,9,.128,.014,0,Q.mesh);
  wheel(third,m,J.big,75,.155,5,J.phase);
  third.disc(m.steel,0,0,.018,.106,.061,16);
  stone(third,m,0,0,.014,.164);
  const seconds=assembly(wheels,0,0,'Segundero');
  wheel(seconds,m,K.big,96,.0712,6,K.phase);
  seconds.disc(m.steel,0,0,.018,.076,.094,18);
  gear(seconds,m.polish,J.small,10,.153,.014,0,J.mesh);
  seconds.disc(m.brass,0,0,.021,.166,.008,16);
  seconds.disc(m.polish,0,0,.013,.173,.0018,16);
  const crown=assembly(wheels,...winder,'Carga');
  gear(crown,m.steel,ratchet.small,27,.113,.012,ratchet.small-.028,ratchet.mesh);
  crown.disc(m.brush,0,0,ratchet.small-.026,.111,.014,36);
  crown.ring(m.polish,0,0,.052,.063,.125,.004,24);
  screw(crown,m,0,0,.041,.126,.87);
  const drive=drum.finish(),minute=first.finish(),intermediate=third.finish(),
    fourth=seconds.finish(),charge=crown.finish();
  const {escape,lever,axis}=escapement(wheels,m,E,B,K);
  const oscillate=oscillator(balance,m,B,R);
  const wind=winding(wheels,m,winder,ratchet,chrono);
  const chronograph=chrono?chronoWorks(wheels,m):null;
  function update(seconds){
    // 4 Hz balance, two unlocks per cycle. The 15-tooth escape wheel
    // travels half a tooth on each unlock, giving the fourth wheel 1 rpm.
    const beats=seconds*8;
    const phase=sin(PI*beats);
    const tick=floorBeat(beats);
    const sec=tick*tau/480;
    fourth.rotation.z=sec;
    intermediate.rotation.z=-sec/7.5;
    minute.rotation.z=sec/60;
    drive.rotation.z=-sec/480;
    charge.rotation.z=-drive.rotation.z*56/27;
    wind(charge.rotation.z);
    escape.rotation.z=-sec*16;
    lever.rotation.z=axis+.072*Math.tanh(7*phase);
    oscillate(4.28*phase);
    if(chronograph)chronograph(sec);
  }
  update(0);
  return {wheels,balance,update};
}
function floorBeat(beats){
  const n=Math.floor(beats+.5),k=Math.max(0,Math.min(1,(beats-n+.084)/.168));
  return n+k*k*(3-2*k)-.5;
}

