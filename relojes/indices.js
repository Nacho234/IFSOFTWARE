import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// X and Y use the artwork's 1,000-unit diameter, with +Y toward 12.
// Z is measured from the lacquer itself, independent of the dial diameter.
const TAU=2*Math.PI;
const ceramic=new T.MeshStandardMaterial({
  color:0xf0f6ee, roughness:.53, metalness:.015,
  emissive:0xd7e2d8, emissiveIntensity:.61
});
const shoulder=new T.MeshStandardMaterial({
  color:0xb6c5bf, roughness:.57, metalness:.025,
  emissive:0x9cafa8, emissiveIntensity:.32
});
const lacquer=new T.MeshStandardMaterial({color:0x14161a, roughness:.29, metalness:.24});
const {cos,sin}=Math;

export function indices(model,radius,materials) {
  const {steel,polish,brush,dark}=materials;
  const u=radius/500, panda=model===1;
  const group=new T.Group(), batches=new Map();
  group.name='Applied dial furniture';
  let x=0,y=0,angle=0;
  function centre(tx,ty,theta=0){ x=tx; y=ty; angle=theta; }
  function place(h,distance){
    const a=TAU*h/12; centre(distance*sin(a),distance*cos(a),-a);
  }
  function add(g,mat){
    g.deleteAttribute('uv');
    if(g.index){
      const source=g;
      g=source.toNonIndexed(); source.dispose();
    }
    if(!g.attributes.normal)g.computeVertexNormals();
    if(angle)g.rotateZ(angle);
    g.translate(x*u,y*u,0);
    if(!batches.has(mat))batches.set(mat,[]);
    batches.get(mat).push(g);
  }
  function piece(coords,mat,normals){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
    if(normals)g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    add(g,mat);
  }
  // Revolved cross-sections have continuous normals around the circumference,
  // but the sharp breaks at each polished bevel remain independent.
  function turn(profile,segments){
    const angles=Array.from({length:segments+1},(_,i)=>[cos(i*TAU/segments),sin(i*TAU/segments)]);
    for(let j=1;j<profile.length;j++){
      const [r0,z0]=profile[j-1], [r1,z1,mat]=profile[j];
      const dz=z1-z0,dr=(r0-r1)*u,n=Math.hypot(dz,dr);
      const v=[],normals=[];
      const point=(i,r,z)=>{
        const [a,b]=angles[i];
        v.push(r*u*a,r*u*b,z);
        normals.push(a*dz/n,b*dz/n,dr/n);
      };
      for(let i=0;i<segments;i++){
        point(i,r0,z0);point(i+1,r0,z0);point(i,r1,z1);
        if(r1>0){point(i+1,r0,z0);point(i+1,r1,z1);point(i,r1,z1)}
      }
      piece(v,mat,normals);
    }
  }
  function rect(w,h,cut){
    const a=w/2,b=h/2;
    return [[-a+cut,-b],[a-cut,-b],[a,-b+cut],[a,b-cut],
      [a-cut,b],[-a+cut,b],[-a,b-cut],[-a,-b+cut]];
  }
  // Parallel closed loops form the machined facets. The final cap sits
  // slightly below the metal ridge, like a luminous compound in a channel.
  function facets(profile,cap){
    for(let j=1;j<profile.length;j++){
      const [outer,z0]=profile[j-1], [inner,z1,mat]=profile[j], v=[];
      for(let i=0;i<outer.length;i++){
        const next=(i+1)%outer.length;
        const a=outer[i],b=outer[next],c=inner[i],d=inner[next];
        const pt=(p,z)=>v.push(p[0]*u,p[1]*u,z);
        pt(a,z0);pt(b,z0);pt(c,z1);pt(b,z0);pt(d,z1);pt(c,z1);
      }
      piece(v,mat);
    }
    if(cap){
      const [pts,z]=profile[profile.length-1],v=[];
      for(let i=1;i<pts.length-1;i++){
        for(const p of [pts[0],pts[i],pts[i+1]])v.push(p[0]*u,p[1]*u,z);
      }
      piece(v,cap);
    }
  }
  function baton(w,h,inset){
    const step=(margin,z,mat)=>[rect(w-2*margin,h-2*margin,panda?2.2:1.1),z,mat];
    facets([
      step(0,.0001), step(.2,.0052,dark),
      step(3.3,.0098,polish),step(inset-2,.0114,panda?dark:steel),
      step(inset-.7,.0102,polish),step(inset,.0078,dark),
      step(inset+1.2,.00877,shoulder),step(inset+2.34,.00935,ceramic)
    ],ceramic);
  }
  function dots(){
    turn([[42.7,.0001],[42.5,.0053,dark],[41.8,.0088,steel],
      [39.2,.0115,polish],[37.9,.0113,steel],[36.9,.01025,polish],
      [36.4,.0078,dark],[34.7,.0087,shoulder],[32.7,.00923,ceramic],
      [27.8,.00962,ceramic],[0,.00981,ceramic]],48);
  }
  function triangle(){
    centre(0,0);
    const tri=(x,y,b)=>[[0,b],[x,y],[-x,y]];
    facets([
      [tri(66,437,315),.0001],[tri(65.8,436.8,315.3),.0052,dark],
      [tri(60.6,433.5,321),.0106,polish],[tri(56.5,431,328),.0114,steel],
      [tri(55,430,330),.0091,polish],[tri(54.4,429.8,331),.008,dark],
      [tri(53,429,333),.0088,shoulder],[tri(51,427.8,335),.00955,ceramic]
    ],ceramic);
  }
  function dateFrame(){
    centre(351,0);
    facets([
      [rect(149,112.5,4.5),.00015],[rect(148,111.5,4),.0024,dark],
      [rect(145,108.5,3),.0043,polish],[rect(142,105.5,2),.0046,brush],
      [rect(140,103.5,1.45),.00405,polish],[rect(137,100.5,1.2),.0016,steel],
      [rect(136,99.5,.85),.00025,dark]
    ]);
  }
  function crown(yy,w){
    centre(0,yy);
    const k=w*u/100;
    const points=[[-28,-30],[-45,24],[-23,-9],[-24,38],[-10,-6],[0,44],
      [9,-6],[24,38],[23,-9],[45,24],[28,-30]];
    const outline=new T.Shape(points.map(([a,b])=>new T.Vector2(a*k,b*k)));
    outline.bezierCurveTo(24*k,-43*k,-24*k,-43*k,-28*k,-30*k);
    const bore=new T.Path();
    bore.absellipse(0,-29*k,22*k,6.3*k,0,TAU,false,0);
    outline.holes.push(bore);
    const bevel=Math.min(.00108,k*.92);
    const g=new T.ExtrudeGeometry(outline,{depth:.0046,bevelEnabled:true,
      bevelSize:bevel,bevelThickness:.00175,bevelSegments:2,curveSegments:12});
    g.translate(0,0,.00185);
    // The convex face picks up a changing band of studio light as the
    // wrist turns. Apply the same bend to its normals, including the bevel.
    const p=g.attributes.position,n=g.attributes.normal;
    const a=51*k, height=.0032, slope=height/.0082;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),q=1+slope*(1-(x/a)**2);
      const nz=n.getZ(i)/q,nx=n.getX(i)+nz*2*z*slope*x/(a*a),ny=n.getY(i);
      const length=Math.hypot(nx,ny,nz)||1;
      p.setZ(i,z*q);
      n.setXYZ(i,nx/length,ny/length,nz/length);
    }
    add(g,polish);
    for(let i=1;i<=9;i+=2){
      const [a,b]=points[i];
      const stone=new T.SphereGeometry(1,12,8);
      stone.scale(5.55*k,5.55*k,.0056);
      stone.translate(a*k,b*k,.00585);
      add(stone,polish);
    }
  }
  function register(cx,cy,angle){
    centre(cx,cy);
    turn([[135,.00015],[134.6,.0014,dark],[133.2,.0039,polish],
      [132.4,.0042,brush],[131.3,.00375,polish],[130.2,.0004,steel]],96);
    turn([[92.7,.0002],[91.1,.0022,steel],[89.6,.00248,polish],
      [88.4,.00155,brush],[87.6,.0001,dark]],80);
    centre(cx,cy,-angle);
    // The counter hand is a stepped, tapered pointer on a tiny steel pivot.
    facets([
      [[[-3.25,-40],[3.25,-40],[4,10],[1.1,120],[-1.1,120],[-4,10]],.00455],
      [[[-3,-39.5],[3,-39.5],[3.7,10],[.96,119.5],[-.96,119.5],[-3.7,10]],.0057,steel],
      [[[-2.53,-38.9],[2.53,-38.9],[3.31,10],[.66,118],[-.66,118],[-3.31,10]],.0064,polish],
      [[[-.59,-38.1],[.59,-38.1],[.7,10],[.24,117],[-.24,117],[-.7,10]],.0071,lacquer]
    ],lacquer);
    turn([[10.4,.0001],[10,.0075,lacquer],[9.4,.00887,dark],[8.4,.00965,polish],
      [6.6,.00987,steel],[5.5,.0091,polish],[4.35,.00815,lacquer],
      [3.45,.00815,lacquer],[3.25,.0097,polish],[2.5,.01031,steel],[0,.0105,brush]],28);
  }

  if(model===0){
    triangle();
    for(let i=1;i<12;i++)if(i!==3){
      if(i%3===0){place(i,383);baton(58,113,6.3)}
      else{place(i,397);dots()}
    }
    crown(256,72);
  }else{
    crown(383,panda?99:109);
    for(let i=1;i<12;i++)if(panda||i!==3){
      const h=panda?(i%3===0?45:88):122;
      place(i,439-h/2);
      baton(panda?36:39,h,panda?8.5:7.8);
    }
  }
  if(panda){
    register(-235,35,-.46);register(235,35,.48);register(0,-235,2.29);
  }else dateFrame();
  for(const [mat,list] of batches){
    const merged=mergeGeometries(list,false);
    group.add(new T.Mesh(merged,mat));
    for(const g of list)g.dispose();
  }
  return group;
}
