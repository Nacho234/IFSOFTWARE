import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintDial } from './dials.js';
import { assembleBracelet } from './bracelet.js';
import { handSet } from './hands.js';
import { indices } from './indices.js';
import { finishMetal, crystal, enamel } from './finishes.js';

const tau=Math.PI*2, {sin,cos}=Math;
const metal=(color,roughness,metalness=1)=>new T.MeshStandardMaterial({color,roughness,metalness});
const ink=color=>new T.MeshBasicMaterial({color,toneMapped:false});
const materials={
  steel:metal(0xc1c4c8,.21,.977), polish:metal(0xe8e9ec,.112,.99),
  dark:metal(0x45484e,.24,.92), brush:metal(0x93979b,.315,.96)
};
const {steel,polish,dark,brush}=materials;
const black=metal(0x17181a,.27,.62), ivory=ink(0xf3f2df);
// The caseback and engraved print are identical across all three variants.
// Only immutable GPU resources are shared; each watch owns its transforms.
let casebackTemplate,flangePrint;
function mapMat(sz,draw,height=sz){
  const cvs=document.createElement('canvas');cvs.width=sz;cvs.height=height;
  draw(cvs.getContext('2d'),sz);
  return canvasMaterial(cvs);
}
function canvasMaterial(cvs){
  const tex=new T.CanvasTexture(cvs);
  tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;
  return new T.MeshBasicMaterial({map:tex,toneMapped:false});
}
function bezel(ctx,model,s){
  const mid=s*.5,R=mid-2;
  const sporty=model===0;
  ctx.translate(mid,mid);ctx.scale(R/500,R/500);
  const grad=ctx.createLinearGradient(-480,410,340,-490);
  const colors=sporty?['#073125','#126145','#0b3927','#154f37','#258158']:['#050609','#19191b','#050605','#151519','#28292b'];
  colors.forEach((c,i)=>grad.addColorStop(i/4,c));
  ctx.fillStyle=grad;ctx.fillRect(-520,-520,1040,1040);
  // Recessed ceramic insert. Both lips sit below a thin polished retaining edge.
  const inner=sporty?382:396;
  const lip=ctx.createRadialGradient(0,0,inner,0,0,500);
  for(const [offset,opacity] of [[0,.68],[.025,.28],[.105,.03],[.39,0],[.865,0],[.968,.18],[1,.61]]){
    lip.addColorStop(offset,'rgba(1,3,5,'+opacity+')');
  }
  ctx.fillStyle=lip;ctx.fillRect(-510,-510,1020,1020);
  const numerals=ctx.createLinearGradient(-310,-490,390,485);
  ['#d2d4d5','#ffffff','#a8aaa9','#fff','#c4c8cb'].forEach((v,i)=>numerals.addColorStop(i/4,v));
  ctx.fillStyle=ctx.strokeStyle=numerals;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.shadowColor='#000a';ctx.shadowBlur=3;ctx.shadowOffsetY=1.8;
  function mark(a,fn){ctx.save();ctx.rotate(a);fn();ctx.restore()}
  function dot(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
  if(sporty){
    for(let i=0;i<60;i++)mark(tau*i/60,()=>{
      if(i===0){
        ctx.beginPath();ctx.moveTo(-37,-477);ctx.lineTo(37,-477);ctx.lineTo(0,-407);ctx.fill();
        ctx.fillStyle='#282b2c';dot(0,-451,19);ctx.fillStyle='#f6f4df';dot(0,-451,14);
      }else if(i%10===0){
        ctx.font='bold 68px Arial';ctx.fillText(i+'',0,-442);
      }else if(i%5===0){ctx.fillRect(-10,-477,20,65)}
      else if(i<=15)ctx.fillRect(-4,-479,8,29);
    });
  }else{
    const numbers=[60,65,70,75,80,85,90,100,110,120,130,140,150,160,180,200,240,300,400];
    const inscription='UNITS PER HOUR';
    [...inscription].forEach((ch,i)=>mark(.45+(i-6.5)*.0308,()=>{ctx.font='bold 20px Arial';ctx.fillText(ch,0,-454)}));
    for(let j=0;j<numbers.length;j++){
      const n=numbers[j],a=tau*60/n;
      mark(a,()=>{
        ctx.font='bold 39px Arial';ctx.fillText(String(n),0,-453);
        ctx.beginPath();ctx.moveTo(-7,-430);ctx.lineTo(7,-430);ctx.lineTo(0,-414);ctx.fill();
      });
      let end=numbers[j+1]||460;
      for(let v=n+(end-n)/5;v<end-.1;v+=(end-n)/5)mark(tau*60/v,()=>dot(0,-426,3));
    }
    ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,403,0,tau);ctx.stroke();
  }
}
function join(group){
  const batches=new Map();
  for(const child of [...group.children]){
    if(!child.isMesh || child.material.transparent||child.material.map)continue;
    child.updateMatrix();
    const g=child.geometry;
    g.deleteAttribute('uv');
    g.applyMatrix4(child.matrix);
    if(!batches.has(child.material))batches.set(child.material,[]);
    batches.get(child.material).push(g);
    group.remove(child);
  }
  for(const [mat,list] of batches){
    if(list.length===1){
      group.add(new T.Mesh(list[0],mat));
      continue;
    }
    // Retain shared vertices on the turned surfaces. Only flat-shaded
    // pieces in a mixed batch need a sequential index to join the rest.
    if(list.some(g=>g.index))for(const g of list){
      if(g.index)continue;
      const count=g.attributes.position.count;
      const indices=count<65536?new Uint16Array(count):new Uint32Array(count);
      for(let i=0;i<count;i++)indices[i]=i;
      g.setIndex(new T.BufferAttribute(indices,1));
    }
    const geo=mergeGeometries(list);
    group.add(new T.Mesh(geo,mat));
    for(const g of list)g.dispose();
  }
}

// An integral case flank is lofted from one end link to the other. Each
// station runs around the lug's XZ section, including its polished chamfer.
// Adjacent materials receive the same analytical normals at their seam.
function caseFlanks(model,add) {
  const diver=model===0, classic=model===2;
  const finish=(base,roughness)=>{
    const mat=metal(base.color,roughness,base.metalness);
    mat.vertexColors=true;
    return mat;
  };
  const side=finish(polish,.139), face=finish(diver?steel:polish,diver?.273:.167);
  const edge=finish(polish,.09),sole=finish(brush,.29);
  const batches=new Map([side,face,edge,sole].map(mat=>[mat,{v:[],n:[],occ:[],indices:[],nodes:new Map()}]));
  const clamp=(x)=>Math.min(1,Math.max(0,x));
  const curve=T.MathUtils.smoothstep;
  const stations=[0,.095,.18,.245,.306,.37,.435,.50,.56,.61,.652,.68,.706,
    .728,.756,.786,.819,.85,.878,.91,.954,1.005,1.056,1.103,1.13,1.143,1.153,1.159,1.161];
  function slice(y) {
    const d=Math.abs(y);
    const t=clamp((d-.245)/.916), v=clamp((d-.4)/.76);
    const length=d<.245?Math.sqrt(.984**2-d*d):
      .953-.235*t-.197*t*t+.119*t*t*t-(diver?0:classic?.028:.018)*Math.sin(t*2.33);
    const inset=d<=1.143?0:.018-Math.sqrt(Math.max(0,.018**2-(d-1.143)**2));
    const outer=length-inset;
    const inside=Math.max(.501,Math.sqrt(Math.max(0,.86**2-d*d)))+inset*.62;
    const top=.097-.031*v*v-.046*v*v*v-inset*.85;
    const base=-.181-.036*v*v-.035*v*v*v+inset;
    const lean=.029-.012*v;
    const chamfer=(diver?.017:.012)*(1-.26*v);
    const span=outer-inside-chamfer;
    const normalTip=Math.asin(clamp((d-1.143)/.018));
    const row=[];
    function point(x,z,nx,nz,mat,shade=1){
      const u=clamp((x-inside)/(outer-inside));
      const roll=(d>.92?curve(d,.92,1.161):0)*(.013*u*u+.004*(1-u)**3);
      const shoulder=1-.61*(1-curve(Math.hypot(x,y),.973,1.047))*curve(z,.016,.098);
      const link=1-.53*(1-curve(x,.50,.525))*curve(d,.79,1);
      row.push({p:[x,y-Math.sign(y)*roll,z],nx,nz,mat,
        ao:shade*shoulder*link,tip:normalTip});
    }
    // Satin shoulder. Its crown is shallow across the lug and progressively
    // rolls down towards the wrist. The inner wall leaves the bracelet free.
    point(inside,top-.026,-1,.03,edge,.67);
    point(inside+.002,top-.014,-.82,.61,edge,.79);
    point(inside+.008,top-.008,-.43,.90,edge);
    point(inside+.014,top-.006,-.135,1,face);
    for(const u of [.26,.51,.745,.92,1]){
      const q=(u-.39);
      point(inside+span*u,top-.002-.022*q*q,.044*q/span,1,u===1?edge:face);
    }
    point(outer-chamfer*.71,top-.012,.485,.875,edge);
    point(outer-chamfer*.19,top-.018,.78,.67,edge);
    point(outer-.0008,top-.022,.965,.27,side);
    point(outer,top-.031,1,.038,side);
    point(outer+.002,top-.069,1,.002,side);
    point(outer+.001,base+.107,1,-.039,side);
    point(outer-.004,base+.055,1,-.119,side);
    point(outer-.008,base+.03,.937,-.35,side);
    point(outer-lean*.63,base+.012,.694,-.73,edge);
    point(outer-lean,base+.004,.21,-.984,sole);
    point(inside+span*.5,base,.007,-1,sole);
    point(inside+.014,base+.003,-.23,-.976,sole);
    point(inside+.004,base+.011,-.82,-.58,sole);
    point(inside,base+.023,-1,-.06,side,.68);
    return row;
  }
  const rows=stations.slice(1).reverse().map(v=>-v).concat(stations).map(slice);
  const count=rows[0].length;
  for(let i=0;i<rows.length;i++) for(let j=0;j<count;j++){
    const a=rows[Math.max(0,i-1)][j].p,b=rows[Math.min(rows.length-1,i+1)][j].p;
    const node=rows[i][j],{nx,nz,tip}=node;
    const y=-(nx*(b[0]-a[0])+nz*(b[2]-a[2]))/(b[1]-a[1]);
    const n=new T.Vector3(nx,y,nz).normalize();
    if(tip>0)n.lerp(new T.Vector3(0,Math.sign(node.p[1]),0),Math.pow(sin(tip),1.33)).normalize();
    node.n=n;
  }
  for(const sign of [-1,1]){
    // Each material has its own vertex buffer. Share a loft node within
    // one finish and one side only, retaining the exact facet boundaries.
    for(const batch of batches.values())batch.nodes.clear();
    function tri(a,b,c,mat){
      const g=batches.get(mat);
      for(const point of (sign===1?[a,b,c]:[a,c,b])){
        const index=g.nodes.get(point);
        if(index!==undefined){g.indices.push(index);continue}
        const next=g.v.length/3;
        g.nodes.set(point,next);g.indices.push(next);
        const {p,n,ao}=point;
        g.v.push(sign*p[0],p[1],p[2]);g.n.push(sign*n.x,n.y,n.z);g.occ.push(ao,ao,ao);
      }
    }
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<count;j++){
      const k=(j+1)%count,a=rows[i][j],b=rows[i][k],c=rows[i+1][j],d=rows[i+1][k];
      tri(a,b,c,a.mat);tri(c,b,d,a.mat);
    }
    for(const row of [rows[0],rows[rows.length-1]]){
      const cap={p:[(row[0].p[0]+row[12].p[0])/2,row[0].p[1],(row[0].p[2]+row[count-1].p[2])/2],
        n:row[0].n,ao:1};
      for(let j=0;j<count;j++){
        const a=row[j],b=row[(j+1)%count];
        if(a.p[1]>0)tri(cap,a,b,side);else tri(cap,b,a,side);
      }
    }
  }
  for(const [material,data] of batches){
    const g=new T.BufferGeometry();
    g.setIndex(data.indices);
    for(const [attr,items] of [['position',data.v],['normal',data.n],['color',data.occ]]){
      g.setAttribute(attr,new T.Float32BufferAttribute(items,3));
    }
    add(g,material);
  }
}

// A cut is defined at several radii and heights. Keeping separate facet
// normals preserves the sharp transition across a flute at grazing angles.
function cutFlutes(stations,teeth,profile,rolled=false){
  const vertices=[],normals=[],indices=[];
  const point=([r,z,dr,dz],[phase,t],i)=>{
    const a=tau*(i+phase)/teeth;
    return [(r+t*dr)*cos(a),(r+t*dr)*sin(a),z+t*dz];
  };
  for(let i=0;i<teeth;i++){
    const rows=stations.map(s=>profile.map(q=>point(s,q,i)));
    // Blend the radial tool path only. Each ridge still has two independent,
    // polished faces meeting along a narrow crest.
    const patches=[];
    if(rolled)for(let j=1;j<rows.length;j++){
      patches[j]=[];
      for(let k=1;k<profile.length;k++){
        const from=new T.Vector3(...rows[j-1][k-1]);
        const across=new T.Vector3(...rows[j-1][k]).sub(from);
        const along=new T.Vector3(...rows[j][k-1]).sub(from);
        patches[j][k]=across.cross(along).normalize();
      }
    }
    for(let j=1;j<rows.length;j++)for(let k=1;k<profile.length;k++){
      const a=rows[j-1][k-1],b=rows[j-1][k],c=rows[j][k-1],d=rows[j][k];
      if(rolled){
        const i=vertices.length/3;
        vertices.push(...a,...b,...c,...d);
        indices.push(i,i+1,i+2,i+1,i+3,i+2);
        const N=patches[j][k];
        const lo=N.clone().lerp(patches[j-1]?.[k]||N,j===2?.25:.5).normalize().toArray();
        const hi=N.clone().lerp(patches[j+1]?.[k]||N,j===1?.75:.5).normalize().toArray();
        normals.push(...lo,...lo,...hi,...hi);
      }else vertices.push(...a,...b,...c,...b,...d,...c);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  if(rolled)g.setIndex(indices).setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  else g.computeVertexNormals();
  return g;
}
export function timepiece(model){
  const steps=assemble(model);
  let step=steps.next();
  while(!step.done)step=steps.next();
  return step.value;
}

// The carousel can pause construction between batches. No partial scene
// escapes this generator, so abandoning a pending selection is safe.
export function* assemble(model){
  const compact=typeof matchMedia==='function'&&matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1024px)').matches;
  const printSize=compact?1024:1536;
  const group=new T.Group(),body=new T.Group(),rim=new T.Group(),dial=new T.Group(),needles=new T.Group();
  const back=new T.Group();
  const band=yield* assembleBracelet(model,materials);
  group.add(body,rim,dial,needles,back,band);
  yield;
  let layer=body;
  const dj=model===2,daytona=model===1;
  const face=dj?.805:daytona?.751:.724;
  function add(geo,mat,x=0,y=0,z=0,parent=layer){
    const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  function box(x,y,z,w,h,d,r,mat,parent){
    return add(new RoundedBoxGeometry(w,h,d,1,r),mat,x,y,z,parent);
  }
  function disc(radius,z,mat,parent,r2=0){
    return add(new T.RingGeometry(r2,radius,radius>.4?160:36),mat,0,0,z,parent);
  }
  function lathe(p,mat,steps=128){
    const g=new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),steps);
    g.rotateX(Math.PI/2);return add(g,mat);
  }
  function torus(r,t,z,mat){return add(new T.TorusGeometry(r,t,t<.006?5:8,t<.006?112:144),mat,0,0,z)}
  function ribs(r0,r1,z0,z1,count,mat,deep=0){
    const vertices=[];
    for(let i=0;i<count;i++){
      const a=i*tau/count,b=(i+1)*tau/count,c=(a+b)*.5;
      const pt=(r,t,z)=>[r*cos(t),r*sin(t),z];
      const v=pt(r0,a,z0),q=pt(r0,b,z0),m=pt(r1,a,z1),n=pt(r1,b,z1);
      const o=pt(r0+deep,c,z0+.008),p=pt(r1+deep,c,z1+.015);
      vertices.push(...v,...o,...p,...v,...p,...m,...o,...q,...n,...o,...n,...p);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    g.computeVertexNormals();add(g,mat);
  }
  // Carrura, fondo atornillado y cuatro asas macizas.
  lathe([[.779,-.22],[.822,-.218],[.862,-.212],[.918,-.195],[.945,-.175],[.957,-.145],
    [.966,-.104],[.967,.047],[.961,.082],[.946,.094],[.904,.095],[.871,.092],
    [.836,.087],[.803,.079],[.79,.052],[.752,.04],[.752,-.196],[.779,-.22]],steel);
  lathe([[.862,.089],[.927,.085],[.956,.086],[.975,.092],[.978,.095],[.975,.099],[.921,.101],[.862,.089]],dark);
  caseFlanks(model,add);
  yield;
  torus(.852,.007,.088,dark);torus(.811,.006,.079,polish);
  torus(.755,.01,.038,dark);
  torus(.781,.016,-.218,black);torus(.969,.0048,.098,black);
  for(let k=0;k<4;k++)torus(.752,.004,-.199+.01*k,brush);
  for(let i=0;i<4;i++){
    const a=(i+.5)*tau/4, x=.864*sin(a),y=.864*cos(a);
    add(new T.CylinderGeometry(.041,.041,.008,24).rotateX(Math.PI/2),dark,x,y,.093);
    add(new T.CylinderGeometry(.035,.035,.008,24).rotateX(Math.PI/2),steel,x,y,.097);
    box(x,y,.101,.057,.008,.002,.001,dark).rotation.z=a;
  }
  if(casebackTemplate)back.copy(casebackTemplate);
  else{
    layer=back;
    lathe([[0,-.326],[.54,-.326],[.6,-.323],[.66,-.3],[.69,-.271],[.749,-.267],[.789,-.231],[.786,-.22],[.745,-.21],[.738,-.174],[.714,-.17],[.708,-.244],[.62,-.279],[0,-.279]],brush);
    torus(.66,.012,-.295,polish);torus(.783,.012,-.228,polish);
    torus(.708,.006,-.197,dark);torus(.62,.006,-.275,steel);
    ribs(.753,.781,-.271,-.237,114,polish,.014);
    for(let k=0;k<5;k++)torus(.74,.004,-.215+k*.009,polish);
    join(back);
    casebackTemplate=back.clone();
  }
  layer=rim;
  yield;
  // Undercut seat, gasket and outside skirt. The insert contacts the
  // shoulder at two lips so there is no exposed geometry in the chamfers.
  const lip=dj?.981:daytona?.997:.989;
  lathe([[face,.101],[.913,.1],[.959,.1],[lip-.012,.104],[lip-.002,.112],[lip,.127],
    [lip,.154],[lip-.003,.169],[lip-.012,.177],[face+.013,.215],
    [face,.194],[face,.101]],polish);
  torus(lip-.012,.0038,.106,black);
  if(!daytona&&!dj){
    add(cutFlutes([
      [.984,.109,.009,-.002],[.986,.117,.019,-.002],[.986,.159,.019,.001],
      [.982,.17,.018,.002],[.974,.178,.009,.003]
    ],120,[[0,0],[.17,.19],[.365,.96],[.635,.96],[.83,.19],[1,0]]),steel);
    torus(.983,.0038,.174,polish);
    yield;
  }
  if(dj){
    add(cutFlutes([
      [.968,.142,.011,0],[.979,.161,.013,.006],[.979,.174,.01,.014],
      [.956,.185,.004,.014],[.87,.212,.002,.013],[.827,.229,0,.0105],[.817,.234,0,.003]
    ],84,[[0,0],[.052,.041],[.452,.965],[.50,1],[.548,.965],[.948,.041],[1,0]],true),polish);
    torus(.822,.0065,.235,polish);
    torus(.815,.0025,.239,dark);
  }else{
    const material=enamel(mapMat(printSize,(ctx,s)=>bezel(ctx,model,s)),model,true);
    const geom=new T.RingGeometry(face+.018,.97,160,5);
    const pos=geom.attributes.position;
    for(let k=0;k<pos.count;k++){
      const r=Math.hypot(pos.getX(k),pos.getY(k)),p=(.97-r)/(.952-face);
      pos.setZ(k,.189+(.97-r)*.21+.0034*Math.sin(p*Math.PI));
    }
    geom.computeVertexNormals();add(geom,material);
    torus(.969,.0025,.189,black);
    torus(.979,.0101,.187,polish);
    torus(face+.019,.0029,.235,dark);
    if(!daytona){
      add(new T.TorusGeometry(.036,.009,9,32),polish,0,.875,.216);
      add(new T.SphereGeometry(.032,16,10),ivory,0,.875,.216).scale.z=.57;
    }
  }
  yield;
  lathe([[face+.016,.237],[face,.234],[face-.012,.223],[face-.024,.164],[face-.024,.104]],steel);
  torus(face+.015,.008,.235,polish);torus(face-.026,.006,.169,dark);
  // Unwrap the engraving into a narrow strip. The seam runs between
  // inscriptions, with ROLEX at twelve and SWISS at six.
  const divisions=60,segments=divisions*3,stride=64;
  const engraving=new T.RingGeometry(face-.016,face+.004,segments,1,Math.PI/2-Math.PI/divisions);
  const uv=engraving.attributes.uv;
  for(let i=0;i<=segments;i++){
    uv.setXY(i,1-i/segments,0);
    uv.setXY(i+segments+1,1-i/segments,1);
  }
  flangePrint??=mapMat(divisions*stride,(ctx,n)=>{
    ctx.fillStyle='#aaaeb0';ctx.fillRect(0,0,n,16);
    ctx.fillStyle='#4c5155';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='bold 11px Arial';
    for(let i=0;i<divisions;i++)ctx.fillText(i===30?'SWISS':'ROLEX',(i+.5)*stride,8,45);
  },16);
  add(engraving,flangePrint,0,0,.236,rim);
  layer=dial;
  lathe([[0,.123],[face-.021,.123],[face-.019,.158],[face-.022,.167],[0,.167]],dark);
  torus(face-.026,.004,.159,polish);
  yield;
  const dialCanvas=document.createElement('canvas');
  dialCanvas.width=dialCanvas.height=printSize;
  yield* paintDial(dialCanvas.getContext('2d'),model,printSize);
  const dialPaint=enamel(canvasMaterial(dialCanvas),model,false);
  disc(face-.022,.168,dialPaint);
  yield;
  const marks=indices(model,face-.022,materials);marks.position.z=.168;dial.add(marks);
  const cover=crystal(model,face,dialPaint.map);
  group.add(cover);
  yield;
  layer=body;
  // Turned stems, screw-down collars and slightly domed pusher ends.
  function winding(y,r,xx,len){
    const button=y!==0,level=-.018;
    const mount=(geo,mat)=>add(geo.rotateY(Math.PI/2),mat,xx,y,level);
    function section(points,mat){
      const profile=points.map(([a,b])=>new T.Vector2(r*a,len*b));
      mount(new T.LatheGeometry(profile,48).rotateX(Math.PI/2),mat);
    }
    section([[.55,-.95],[.61,-.95],[.63,-.38],[.8,-.37],[.82,.18],[.6,.22]],dark);
    section([[.65,-.61],[.87,-.59],[.91,-.55],[.91,-.52],[.78,-.49]],polish);
    section([[.67,-.48],[.83,-.48],[.91,-.44],[.938,-.37],[.938,button?.13:.36],
      [.912,button?.19:.438],[.77,button?.218:.49],[.7,button?.222:.52]],steel);
    const end=button?.135:.356;
    const grip=cutFlutes([
      [r*.888,-len*.443,r*.033,0],[r*.928,-len*.373,r*.085,0],
      [r*.928,len*end,r*.085,0],[r*.904,len*(end+.064),r*.018,0]
    ],button?30:36,[[0,0],[.32,.94],[.42,1],[.58,1],[.68,.94],[1,0]]);
    mount(grip,polish);
    if(button){
      section([[.6,.132],[.82,.16],[.82,.292],[.64,.32]],black);
      section([[.72,.245],[.86,.266],[.916,.318],[.925,.46],
        [.908,.515],[.86,.56],[.77,.581],[.42,.603],[0,.61]],polish);
    }else{
      section([[.84,.391],[.932,.43],[.94,.462],[.904,.514],
        [.812,.562],[.694,.581],[.49,.591],[.23,.598],[0,.6]],polish);
      const k=r*.0098;
      const silhouette=[[-28,-30],[-45,24],[-22,-9],[-24,38],[-10,-6],[0,44],
        [10,-6],[24,38],[22,-9],[45,24],[28,-30]];
      const crest=new T.Shape(silhouette.map(([x,y])=>new T.Vector2(x*k,y*k)));
      crest.bezierCurveTo(24*k,-43*k,-24*k,-43*k,-28*k,-30*k);
      const opening=new T.Path();
      opening.absellipse(0,-29*k,21*k,6*k,0,tau,false,0);
      crest.holes.push(opening);
      const stamp=new T.ExtrudeGeometry(crest,{depth:.004,bevelEnabled:true,
        bevelThickness:.0016,bevelSize:.001,bevelSegments:1,curveSegments:8});
      mount(stamp.translate(0,.005,.59*len),steel);
      for(let i=1;i<10;i+=2){
        const [x,y]=silhouette[i];
        mount(new T.SphereGeometry(k*5.2,10,6).scale(1,1,.71)
          .translate(x*k,y*k+.005,len*.596),steel);
      }
      if(dj)mount(new T.CapsuleGeometry(.005,.034,3,7).rotateZ(Math.PI/2)
        .translate(0,-.065,.593*len),steel);
      else for(let i=-1;i<=1;i++)mount(new T.SphereGeometry(.006,8,5)
        .translate(i*.022,-.066,.594*len),steel);
    }
  }
  winding(0,dj?.128:.143,1.061,.164);
  if(daytona){winding(.365,.112,.992,.186);winding(-.365,.112,.992,.186)}
  if(!dj)for(const s of [-1,1]){
    const outline=new T.Shape();
    outline.moveTo(.876,s*.16);outline.lineTo(1.042,s*.155);
    outline.bezierCurveTo(1.075,s*.153,1.093,s*.162,1.093,s*.184);
    outline.bezierCurveTo(1.094,s*.228,1.027,s*.217,.973,s*.252);
    outline.quadraticCurveTo(.946,s*.268,.914,s*.319);outline.lineTo(.876,s*.16);
    const guard=new T.ExtrudeGeometry(outline,{depth:.18,steps:1,
      bevelEnabled:true,bevelThickness:.017,bevelSize:.008,bevelSegments:3,curveSegments:6});
    const p=guard.attributes.position;
    for(let i=0;i<p.count;i++){
      const v=T.MathUtils.smoothstep(p.getX(i),.952,1.123);
      p.setZ(i,(p.getZ(i)-.09)*(1-.51*v)-.021);
    }
    guard.computeVertexNormals();add(guard,polish);
  }
  yield;
  const {hands,hub}=handSet(model,face,materials);
  needles.add(...hands,hub);
  yield;
  join(body); join(rim); join(dial);
  finishMetal(group);
  return {group,hands,body,rim,dial,needles,cover,face,band,back,model};
}
