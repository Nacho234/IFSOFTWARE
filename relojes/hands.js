import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Each arbor turns around local Z. All dimensions, including the clearances
// between the three wheels, are in the same units as the watch case.
const {PI,cos,sin}=Math;
const phosphor=(color,emissive,intensity)=>new T.MeshStandardMaterial({
  color,emissive,emissiveIntensity:intensity,roughness:.5,metalness:.015
});
const ceramic=phosphor(0xf0f6ee,0xd7e2d8,.61);
const mint=phosphor(0xe5f3ef,0xcfe4dc,.59);
const recess=phosphor(0xb6c5bf,0x9cafa8,.32);
const black = new T.MeshStandardMaterial({color:0x15171b,metalness:.28,roughness:.28});
const enamel = new T.MeshStandardMaterial({color:0x121418,metalness:.12,roughness:.39});
const penumbra = new T.MeshBasicMaterial({
  color:0xffffff,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false
});
penumbra.userData.handShadow=true;

function batch(name){
  const parts=new Map();
  function add(material,geometry){
    const g=geometry.index?geometry.toNonIndexed():geometry;
    g.deleteAttribute('uv');
    if(!g.attributes.normal)g.computeVertexNormals();
    if(!parts.has(material))parts.set(material,[]);
    parts.get(material).push(g);
  }
  function build(){
    const group=new T.Group();
    group.name=name;
    for(const [material,items] of parts){
      const geometry=mergeGeometries(items,false);
      const mesh=new T.Mesh(geometry,material);
      if(material===penumbra)mesh.renderOrder=-3;
      group.add(mesh);
      for(const item of items)item.dispose();
    }
    return group;
  }
  return {add,build};
}

function surface(vertices,colors){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,4));
  return g;
}

// Sweep a cut, peaked section along the hand. Each [y, halfWidth] is a
// station along the blade, so the metal has actual chamfers on both edges.
function blade(b,stations,z,depth,face,bevel,side,turn=0,base=0){
  const s=sin(turn),c=cos(turn);
  const cross=[[-.86,0],[.86,0],[1,.21],[1,.44],[.95,.62],[.81,.8],[0,1],
    [-.81,.8],[-.95,.62],[-1,.44],[-1,.21]];
  const material=[side,side,side,bevel,bevel,face,face,bevel,bevel,side,side];
  const rows=stations.map(([y,w])=>cross.map(([x,k])=>[x*w*c-y*s,base+x*w*s+y*c,z+depth*k]));
  const faces=new Map();
  function tri(mat,a,b,c){
    if(!faces.has(mat))faces.set(mat,[]);
    faces.get(mat).push(...a,...b,...c);
  }
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    for(let j=0;j<cross.length;j++){
      const k=(j+1)%cross.length;
      tri(material[j],a[j],b[j],b[k]);tri(material[j],a[j],b[k],a[k]);
    }
  }
  const first=rows[0],last=rows[rows.length-1];
  for(let j=1;j<cross.length-1;j++){
    tri(side,first[0],first[j],first[j+1]);tri(bevel,last[0],last[j+1],last[j]);
  }
  for(const [mat,points] of faces)b.add(mat,surface(points));
}

// Turn a profile on the local axis of a pin, collar or luminous insert.
function collar(b,mat,y,profile,sides=32){
  const geom=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),sides);
  geom.rotateX(PI/2);geom.translate(0,y,0);b.add(mat,geom);
}
function round(b,mat,y,r,z,n=32){
  const disc=new T.CircleGeometry(r,n);
  disc.translate(0,y,z);b.add(mat,disc);
}
function pearl(b,light,y,r,z,n=36){
  // The material pools just below the polished rim. The small step in
  // its edge keeps a dark seam when the rim catches a white reflection.
  collar(b,recess,y,[[r,z],[r-.0018,z+.00042],[r-.003,z+.00057]],n);
  collar(b,light,y,[[r-.003,z+.00057],[r*.66,z+.00076],[0,z+.00085]],n);
}

// Feathered geometry, not a baked dial texture. Its soft ambient shadow
// travels with the hand and sits just above the raised applied indices.
function shadow(b,stations,z,blur,opacity){
  const first=stations[0],last=stations[stations.length-1];
  const path=[[first[0]-blur,first[1],0],[first[0]-.5*blur,first[1],.19],...stations,
    [last[0]+blur*.5,last[1],.19],[last[0]+blur,last[1],0]];
  const rows=path.map(([y,w,alpha=1])=>[
    [-w-blur,y,0],[-w-.6*blur,y,.1*alpha],[-w-.28*blur,y,.45*alpha],[-w*.78,y,alpha],
    [w*.78,y,alpha],[w+.28*blur,y,.45*alpha],[w+.6*blur,y,.1*alpha],[w+blur,y,0]
  ]);
  const xyz=[],colors=[];
  function put([x,y,weight]){
    xyz.push(x,y,z);colors.push(0,0,0,opacity*weight);
  }
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    for(let j=0;j<a.length-1;j++){
      put(a[j]);put(a[j+1]);put(b[j+1]);put(a[j]);put(b[j+1]);put(b[j]);
    }
  }
  b.add(penumbra,surface(xyz,colors));
}

function luminous(b,y0,y1,halfWidth,endWidth,z,light,border,tip){
  const w=halfWidth,k=endWidth;
  const outline=[[y0-.003,w*.82],[y0,w+.0015],[y1,k+.0015],[y1+tip+.002,tip ? .00045:k*.84]];
  blade(b,outline,z,.0016,border,border,border);
  const fill=[[y0+.0015,w*.86],[y0+.003,w],[y1-.002,k],[y1+tip,tip ? .00028:k*.82]];
  blade(b,fill,z+.0013,.0012,light,recess,recess);
}

export function handSet(model,face,materials){
  const {steel,polish,brush,dark}=materials;
  const diver=model===0,chrono=model===1;
  const cast=chrono?black:steel,edge=chrono?dark:polish;
  const light=diver?mint:ceramic;
  const hour=batch('Hora'),minute=batch('Minuto'),second=batch('Segundo'),pin=batch('Eje');
  // 18.35–19.59, 19.80–21.00 and 21.30–22.46 (hundredths of a case unit).
  const hz=.1835,mz=.198,sz=.213;

  if(diver){
    const center=face*.381,r=face*.098;
    const stem=[[-.034,.013],[0,.028],[.07,.027],[center-.04,.032]];
    const spear=[[center+.024,.031],[center+.062,.028],[face*.554,.00055]];
    blade(hour,stem,hz,.0082,steel,polish,dark);
    blade(hour,spear,hz,.0082,steel,polish,dark);
    luminous(hour,.071,center-r+.002,.017,.022,hz+.008,light,dark,0);
    const base=hz+.0082;
    collar(hour,polish,center,[
      [0,hz+.0001],[r-.004,hz+.0001],[r,hz+.003],[r,base],[r-.003,base+.0035],
      [r-.009,base+.0035],[r-.012,base+.001],[0,base+.001]
    ],44);
    round(hour,dark,center,r-.009,base+.0016,44);
    pearl(hour,light,center,r-.0102,base+.00188,44);
    // Three separately bevelled spokes leave sharp, luminous wedges.
    for(let i=0;i<3;i++){
      blade(hour,[[-.002,.0047],[r-.008,.0059]],base+.0022,.0018,
        dark,polish,dark,i*PI*2/3,center);
    }
    shadow(hour,[[-.033,.014],[.04,.028],[center-r,.031],[center-r*.62,r*.84],
      [center,r],[center+r*.62,r*.84],[center+r,.024],[face*.554,.001]],.1821,.015,.52);
  }else{
    const tip=face*(chrono ? .554:.592),w=face*(chrono ? .032:.034);
    const stem=[[-.031,.009],[-.009,.024],[.044,w],[tip-.027,w*.96],[tip,.00055]];
    blade(hour,stem,hz,.0089,cast,edge,dark);
    luminous(hour,face*(chrono ? .173:.148),tip-.039,w*.54,w*.53,hz+.00865,light,chrono?enamel:dark,0);
    shadow(hour,stem,.1821,.015,chrono ? .46:.53);
  }

  const ml=face*(diver ? .926:chrono ? .89:.91),mw=face*(diver ? .029:chrono ? .023:.024);
  const shoulder=ml-(diver ? .058:.029);
  const minuteBody=[[-.041,.009],[-.015,.021],[.055,mw],[shoulder,mw*.91],[ml,.0005]];
  blade(minute,minuteBody,mz,.0089,cast,edge,dark);
  luminous(minute,face*(diver ? .107:chrono ? .211:.154),shoulder-.012,mw*.55,mw*.49,
    mz+.00865,light,chrono?enamel:dark,diver ? .027:0);
  shadow(minute,minuteBody,.1822,.020,chrono ? .4:.49);

  const length=face*.938;
  if(diver){
    const center=length*.785,r=face*.045;
    const line=[[-.196,.006],[-.021,.0075],[.012,.0063],[length-.025,.0045],[length,.001]];
    blade(second,line,sz,.0056,polish,polish,dark);
    collar(second,polish,-.176,[[0,sz],[.020,sz],[.023,sz+.003],[.021,sz+.007],[0,sz+.007]],24);
    round(second,brush,-.176,.014,sz+.0077,24);
    collar(second,polish,center,[
      [0,sz],[r-.002,sz],[r,sz+.002],[r,sz+.007],[r-.004,sz+.009],
      [r-.006,sz+.009],[r-.008,sz+.006],[0,sz+.006]
    ]);
    round(second,dark,center,r-.006,sz+.008);
    pearl(second,light,center,r-.007,sz+.00816);
    shadow(second,[[-.198,.006],[-.176,.022],[-.15,.006],[center-r,.005],
      [center,r],[center+r,.005],[length,.001]],.1823,.022,.33);
  }else if(chrono){
    // Black lacquer chrono needle and a tapered, flattened counterweight.
    const line=[[-face*.246,.007],[-face*.222,.0145],[-face*.157,.0145],
      [-face*.128,.0058],[.041,.0054],[length-.047,.0037],[length,.0005]];
    blade(second,line,sz,.0062,enamel,dark,black);
    blade(second,[[-face*.225,.005],[-face*.172,.005]],sz+.0063,.0011,dark,dark,black);
    shadow(second,line,.1823,.021,.27);
  }else{
    const line=[[-face*.247,.005],[-face*.228,.0095],[-face*.08,.008],
      [.035,.006],[length-.048,.0038],[length,.0005]];
    blade(second,line,sz,.0062,polish,steel,dark);
    shadow(second,line,.1823,.021,.33);
  }
  // Stepped central sleeve, countersink and a polished domed pivot.
  collar(pin,dark,0,[[0,.1825],[.034,.1825],[.034,.187],[.029,.194],[.029,.2],[.026,.21],
    [.026,.22],[.023,.223],[0,.223]],36);
  collar(pin,chrono?black:brush,0,[[.025,.2196],[.028,.2202],[.0285,.2213],
    [.0277,.22265],[.023,.2234]],40);
  collar(pin,chrono?black:polish,0,[[0,.222],[.022,.222],[.026,.224],[.025,.2285],
    [.021,.2306],[.019,.231],[.014,.231],[.012,.228],[0,.228]],40);
  round(pin,enamel,0,.013,.229,36);
  collar(pin,polish,0,[[0,.2291],[.0089,.2291],[.0094,.232],[.006,.234],[0,.235]],28);
  return {hands:[hour.build(),minute.build(),second.build()],hub:pin.build()};
}

