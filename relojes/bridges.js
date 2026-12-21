import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const {PI,sin,cos}=Math, TAU=PI*2;
const finishes=new Map();

// In-plane coordinates are shared by all bridge faces, so the Côtes remain
// registered across adjoining plates. Engravings stay on the part they follow.
function finish(chrono,rotor){
  const key=(chrono?2:0)+(rotor?1:0);
  if(finishes.has(key))return finishes.get(key);
  const cv=document.createElement('canvas'),S=1536;
  cv.width=cv.height=S;
  const c=cv.getContext('2d');
  c.translate(S/2,S/2);c.scale(S/2,S/2);
  let state=67149;
  const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
  const gray=n=>'rgb('+n+','+(n+1)+','+(n+3)+')';
  function fill(g){
    c.fillStyle=g;c.fillRect(-1,-1,2,2);
  }
  function field(gradient,values){
    values.forEach(([t,v])=>gradient.addColorStop(t,gray(v)));
    fill(gradient);
  }
  function ray(gradient){
    field(gradient,[[0,157],[.072,218],[.143,184],[.19,126],[.304,200],[.355,228],[.43,195],
      [.5,157],[.572,218],[.643,184],[.69,126],[.804,200],[.855,228],[.93,195],[1,157]]);
  }
  if(rotor&&c.createConicGradient){
    ray(c.createConicGradient(-.18,0,0));
    for(let i=0;i<1040;i++){
      c.beginPath();c.arc(0,0,i/1024,0,TAU);
      c.lineWidth=.0009;c.strokeStyle=random()>.46?'rgba(255,255,255,.16)':'rgba(20,28,34,.09)';c.stroke();
    }
    for(const [r,g] of [[.928,91],[.924,232],[.891,125],[.887,234],[.744,97],[.741,245]]){
      c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle=gray(g);c.lineWidth=.0028;c.stroke();
    }
  }else{
    field(c.createLinearGradient(-.95,-.97,.91,1),[[0,178],[.17,226],[.395,155],[.632,223],[.77,183],[1,134]]);
  }
  if(chrono&&!rotor){
    c.save();c.rotate(-.18);
    for(let x=-1.36;x<1.32;x+=.131){
      const g=c.createLinearGradient(x,0,x+.132,0);
      for(const [offset,n] of [[0,88],[.014,249],[.037,225],[.225,203],[.64,168],[.925,152],[.97,141],[1,89]])g.addColorStop(offset,gray(n));
      c.globalAlpha=.72;c.fillStyle=g;c.fillRect(x,-1.25,.132,2.5);c.globalAlpha=1;
      for(let j=0;j<930;j++){
        const y=j*.00267-1.25;c.beginPath();c.moveTo(x+.006,y);
        c.quadraticCurveTo(x+.062,y-.019,x+.129,y-.005);
        c.lineWidth=.0011;c.strokeStyle=random()>.45?'rgba(250,250,255,.16)':'rgba(25,25,30,.08)';c.stroke();
      }
    }
    c.restore();
  }else if(!rotor){
    c.save();c.rotate(-.68);
    for(let j=0;j<2200;j++){
      c.fillStyle=random()>.36?'rgba(255,255,255,.15)':'rgba(15,20,23,.09)';
      c.fillRect(-1.43,j*.0013-1.43,2.86,.0009);
    }
    c.restore();
  }
  c.save();
  const glow=c.createRadialGradient(0,0,.15,0,0,1);
  glow.addColorStop(0,'rgba(10,14,25,.14)');glow.addColorStop(.45,'rgba(10,14,25,0)');
  glow.addColorStop(.91,'rgba(30,34,37,0)');glow.addColorStop(1,'rgba(12,16,20,.33)');fill(glow);
  c.restore();
  // The bottom of the dial corresponds to positive y in the canvas.
  function type(str,x,y,h,width,rotate=0,bend=0,color='#785120',serif=false){
    c.save();c.translate(x,y);c.rotate(rotate);c.textAlign='center';c.textBaseline='middle';
    const pitch=width/str.length;
    for(let i=0;i<str.length;i++){
      const off=pitch*(i-(str.length-1)/2);
      c.save();
      if(bend){c.translate(0,-bend);c.rotate(-off/bend);c.translate(0,bend)}
      else c.translate(off,0);
      c.scale(.001,.001);c.font='bold '+h*1000+'px '+(serif?'"Times New Roman", serif':'Arial, sans-serif');
      const print=(v,y)=>{c.fillStyle=v;c.fillText(str[i],0,y,pitch*895)};
      print('#f5f2e7',1.7);print('#372d25',-1.6);print(color,0);
      c.restore();
    }
    c.restore();
  }
  if(rotor){
    // Swept satin shadow on the inner edges makes the thickness of the
    // oscillating mass legible against the silver automatic works.
    const shade=c.createLinearGradient(0,-.13,0,.741);
    shade.addColorStop(0,'rgba(15,20,27,.31)');
    shade.addColorStop(.26,'rgba(15,20,27,.15)');
    shade.addColorStop(.6,'rgba(15,20,27,.21)');
    shade.addColorStop(1,'rgba(15,20,27,.08)');fill(shade);
    if(chrono){
      type('CHRONOMETER',-.433,.681,.059,.565,.566,.807);
      type('PERPETUAL',.433,.681,.059,.493,-.566,.807);
      type('DAYTONA',0,.68,.048,.322,0,.676,'#9f1e18');
    }else{
      type('GENEVA',-.456,.672,.06,.36,.593,.811);
      type('SWISS',.456,.672,.06,.31,-.593,.811);
      type('3235',0,.686,.062,.208,0,.683,'#594321');
      c.save();c.translate(0,.423);c.scale(.00176,.00176);
      const points=[[-28,30],[-45,-24],[-23,9],[-24,-38],[-10,6],[0,-44],
        [10,6],[24,-38],[23,9],[45,-24],[28,30]];
      c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
      c.bezierCurveTo(24,42,-24,42,-28,30);c.closePath();
      c.moveTo(22,29);c.ellipse(0,29,22,6,0,0,TAU);
      for(let i=1;i<10;i+=2){let [x,y]=points[i];c.moveTo(x+5.5,y);c.arc(x,y,5.5,0,TAU)}
      const stamp=c.createLinearGradient(-43,34,45,-30);
      for(const [p,color] of [[0,'#79531a'],[.21,'#ffdd8a'],[.4,'#875e21'],[.69,'#ebc776'],[1,'#47321c']])stamp.addColorStop(p,color);
      c.fillStyle=stamp;c.fill('evenodd');c.strokeStyle='#6c4c13';c.lineWidth=.96;c.stroke();c.restore();
    }
    type('ROLEX',0,.815,.078,.309,0,.812,'#7c5215',true);
  }else{
    type(chrono?'SUPERLATIVE':'THIRTY-ONE',-.404,-.692,.046,.414,-.535,-.793);
    type(chrono?'ADJUSTED':'31 JEWELS',-.375,-.636,.039,.322,-.535,-.735);
    type(chrono?'4131':'3235',.668,-.463,.063,.191,.899,0,'#28282b');
    type(chrono?'GENEVA SWISS':'GENEVA',.093,.802,.043,.428,-.106,.804);
  }
  const tex=new T.CanvasTexture(cv);
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const mat=new T.MeshStandardMaterial({map:tex,metalness:rotor?.66:.52,roughness:rotor?.293:.34});
  finishes.set(key,mat);return mat;
}

export function bridges(chrono,m){
  const {steel,polish,brush,dark,gold,ruby,black}=m;
  const bridge=new T.Group(),rotor=new T.Group(),reversers=[];
  bridge.name=chrono?'4131 · chronograph bridges':'3235 · train bridges';
  rotor.name='Perpetual · oscillating weight';
  const [bx,by]=chrono?[-.473,-.31]:[-.445,-.325];
  const batches=new Map();
  let target=bridge;
  function add(g,mat,x=0,y=0,z=0,rot=0){
    if(g.index){const h=g;g=h.toNonIndexed();h.dispose()}
    if(!mat.map)g.deleteAttribute('uv');
    if(rot)g.rotateZ(rot);g.translate(x,y,z);
    if(!batches.has(target))batches.set(target,new Map());
    const batch=batches.get(target);
    if(!batch.has(mat))batch.set(mat,[]);
    batch.get(mat).push(g);
  }
  // Profiles run up the outside then inward across the finished face.
  function lathe(x,y,profile,mat,n=28,arc=TAU,start=0){
    const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n,start,arc);
    g.rotateX(PI/2);add(g,mat,x,y);
  }
  function disc(x,y,z,r,mat,n=24){
    add(new T.CircleGeometry(r,n),mat,x,y,z);
  }
  function line(x,y,z,w,h,d,rot,mat){
    add(new T.BoxGeometry(w,h,d),mat,x,y,z,rot);
  }
  function path(nodes,flip=1){
    const p=new T.Shape();
    for(let i=0;i<nodes.length;i++){
      const v=nodes[i].map((a,j)=>j%2?a:flip*a);
      if(i===0)p.moveTo(...v);
      else if(v.length===2)p.lineTo(...v);
      else if(v.length===4)p.quadraticCurveTo(...v);
      else p.bezierCurveTo(...v);
    }
    p.closePath();return p;
  }
  function hole(p,x,y,r){
    const b=new T.Path();b.absarc(x,y,r,0,TAU,false);p.holes.push(b);
  }
  function part(shape,low,top,bevel=.008,mat=null,x=0,y=0,rot=0){
    const edge=new T.ExtrudeGeometry(shape,{depth:top-low-2*bevel,bevelEnabled:true,
      bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,curveSegments:7});
    edge.rotateZ(rot);edge.translate(x,y,low+bevel);
    const p=edge.attributes.position,n=edge.attributes.normal;
    const cap=[],side=[],lip=[],uv=[];
    for(let i=0;i<p.count;i+=3){
      const dz=n.getZ(i);
      const list=dz>.9999?cap:Math.abs(dz)>.15?lip:side;
      for(let j=i;j<i+3;j++){
        const x=p.getX(j),y=p.getY(j);
        list.push(x,y,p.getZ(j));
        if(list===cap)uv.push(x*.5+.5,y*.5+.5);
      }
    }
    edge.dispose();
    for(const [vertices,material] of [[side,brush],[lip,polish],[cap,mat||finish(chrono,target===rotor)]]){
      if(!vertices.length)continue;
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      if(material.map)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.computeVertexNormals();add(g,material);
    }
  }
  function screw(x,y,z,r=.043,rot=.63,head=steel){
    lathe(x,y,[[r,z-.004],[r,z+.002],[r*.92,z+.004],[r*.8,z+.001]],polish,21);
    disc(x,y,z+.001,r*.83,black,21);
    lathe(x,y,[[r*.724,z+.0012],[r*.72,z+.0052],[r*.61,z+.008],[0,z+.0085]],head,20);
    line(x,y,z+.0087,r*1.39,r*.185,.0013,rot,black);
    line(x-sin(rot)*r*.11,y+cos(rot)*r*.11,z+.0089,r*1.29,r*.035,.0008,rot,polish);
  }
  function jewel(x,y,z,r=.034){
    lathe(x,y,[[r,z],[r*.95,z+.002],[r*.8,z+.004],[r*.73,z+.002]],polish,20);
    lathe(x,y,[[r*.74,z+.002],[r*.63,z+.005],[r*.52,z+.0052]],gold,16);
    lathe(x,y,[[r*.57,z+.004],[r*.44,z+.009],[r*.26,z+.01],[r*.18,z+.006]],ruby,14);
    disc(x,y,z+.007,r*.19,dark,12);
    disc(x-r*.25,y+r*.24,z+.0104,r*.087,polish,8);
  }
  // Train bridge under two ruby bearings with an opening for the first wheel.
  const train=path([[-.893,.147],[-.862,.345,-.746,.531,-.603,.669],
    [-.416,.863,-.211,.9,-.076,.902],[-.014,.903,.018,.859,.006,.799],
    [-.016,.717,-.046,.661,-.15,.649],[-.344,.629,-.325,.44,-.184,.389],
    [-.072,.344,-.058,.244,-.134,.181],[-.191,.14,-.25,.072,-.337,.052],
    [-.389,.037,-.472,.066,-.512,.112],[-.573,.177,-.668,.144,-.693,.066],
    [-.754,-.027,-.913,-.002,-.893,.147]]);
  train.holes.push(path([[-.647,.279],[-.6,.492,-.436,.562,-.387,.494],
    [-.364,.458,-.37,.363,-.431,.302],[-.511,.206,-.646,.201,-.647,.279]]));
  part(train,.191,.232);
  screw(-.808,.15,.232,.054,.48);screw(-.137,.781,.232,.048,-.63);
  jewel(-.19,.25,.232,.042);jewel(-.373,.077,.232,.032);
  jewel(-.729,.409,.232,.038);

  // Two scalloped windows reveal the ratchet wheel and its arbor.
  const [barX,barY]=chrono?[.31,.425]:[.33,.408];
  const barrel=path([[.05,.837],[.057,.938,.188,.897,.312,.855],
    [.568,.777,.777,.561,.872,.317],[.892,.266,.853,.224,.808,.228],
    [.66,.274,.571,.217,.527,.168],[.446,.086,.336,.076,.265,.186],
    [.203,.288,.094,.245,.063,.345],[.007,.518,.102,.58,.05,.837]]);
  barrel.holes.push(path([[.154,.681],[.204,.781,.483,.712,.569,.563],
    [.599,.51,.553,.457,.49,.49],[.401,.561,.29,.569,.182,.595],
    [.152,.602,.129,.639,.154,.681]]));
  barrel.holes.push(path([[.403,.329],[.444,.399,.499,.382,.554,.378],
    [.615,.35,.514,.279,.46,.266],[.399,.243,.376,.292,.403,.329]]));
  part(barrel,.191,.225);
  screw(barX,barY,.225,.065,.8);screw(.771,.34,.225,.042,-.3);
  screw(.35,.779,.225,.049,-.35);jewel(.162,.374,.225,.035);
  jewel(.388,.179,.225,.035);

  const heel=path([[.886,.163],[.957,-.081,.846,-.446,.636,-.63],
    [.435,-.842,.116,-.983,-.248,-.882],[-.35,-.859,-.335,-.76,-.279,-.742],
    [-.123,-.691,-.036,-.583,-.032,-.371],[-.031,-.256,.054,-.205,.163,-.179],
    [.326,-.135,.328,-.035,.433,.014],[.556,.087,.539,-.067,.73,-.012],
    [.839,.011,.802,.108,.886,.163]]);
  if(chrono){
    hole(heel,.42,-.574,.181);
    heel.holes.push(path([[.304,-.231],[.384,-.094,.547,-.094,.649,-.15],
      [.736,-.206,.697,-.369,.568,-.341],[.462,-.296,.299,-.34,.304,-.231]]));
  }else{
    heel.holes.push(path([[.111,-.581],[.228,-.52,.355,-.454,.482,-.489],
      [.68,-.691,.223,-.738,.11,-.661],[.072,-.642,.072,-.604,.111,-.581]]));
  }
  part(heel,.191,.222);
  screw(.837,-.104,.222,.044,1.12);screw(.642,-.504,.222,.042,.72);
  screw(-.189,-.789,.222,.049,-1.18);jewel(.114,-.421,.222,.036);
  jewel(.746,-.313,.222,.036);jewel(.003,-.691,.222,.031);
  if(chrono){
    screw(.321,-.13,.222,.036,-.4);jewel(.488,-.052,.222);
    lathe(.42,-.574,[[.185,.222],[.183,.225],[.176,.224],[.173,.221]],polish,52);
  }
  // The automatic works run beneath a raised central carrier.
  const carrier=path([[-.143,.147],[-.096,.254,.019,.27,.079,.211],
    [.138,.159,.172,.077,.321,.064],[.424,.042,.447,-.035,.408,-.094],
    [.334,-.198,.16,-.234,.072,-.216],[-.02,-.19,-.026,-.102,-.122,-.089],
    [-.193,-.064,-.2,.089,-.143,.147]]);
  part(carrier,.228,.247,.0046);
  screw(.057,.18,.247,.033,.4);jewel(.267,-.036,.247,.039);
  lathe(0,0,[[.151,.247],[.147,.26],[.12,.268],[.105,.267],[.097,.26]],polish,48);
  lathe(0,0,[[.099,.247],[.096,.276],[.089,.28],[.049,.28],[.047,.267]],dark,44);
  disc(0,0,.273,.047,brush);
  if(!chrono){
    const red=new T.MeshStandardMaterial({color:0xb52532,metalness:.53,roughness:.27,emissive:0x4d0c12});
    for(const [x,y] of [[.293,-.253],[.528,-.255]]){
      const w=new T.Group();w.position.set(x,y,0);bridge.add(w);reversers.push(w);target=w;
      lathe(0,0,[[.114,.249],[.112,.253],[.103,.256],[.095,.256],[.087,.253],[.042,.253],[.039,.252]],red,36);
      for(let i=0;i<30;i++){
        const a=i*TAU/30;
        line(.114*cos(a),.114*sin(a),.252,.011,.011,.007,a,red);
      }
      for(let i=0;i<6;i++){
        const a=i*TAU/6;disc(.068*cos(a),.068*sin(a),.2538,.011,black,11);
      }
      lathe(0,0,[[.04,.249],[.036,.257],[.018,.259],[0,.259]],gold,16);
      disc(0,0,.26,.016,steel,14);
      target=bridge;
    }
  }
  // The balance cock spans the free-sprung oscillator at two ends. Its
  // underside clears the hairspring even at the tips of the overcoil.
  const distance=chrono?.38:.413, a=-.98;
  const cock=path([[-distance,.068],[-.26,.058,-.19,.024,-.082,.064],
    [-.027,.095,.035,.09,.083,.065],[.19,.028,.28,.049,distance,.067],
    [distance+.077,.059,distance+.083,-.052,distance,-.065],
    [.19,-.07,.168,-.024,.083,-.061],[.031,-.098,-.046,-.097,-.084,-.062],
    [-.192,-.033,-.23,-.068,-distance,-.067],
    [-distance-.078,-.059,-distance-.078,.06,-distance,.068]]);
  part(cock,.23,.249,.0045,null,bx,by,a);
  for(const sign of [-1,1]){
    const x=bx+sign*distance*cos(a),y=by+sign*distance*sin(a);
    lathe(x,y,[[.061,.19],[.061,.23],[.052,.232]],brush,20);
    screw(x,y,.249,.051,a+.29*sign,sign===1?gold:steel);
  }
  jewel(bx,by,.249,.064);
  lathe(bx,by,[[.064,.25],[.063,.254],[.056,.257],[.051,.255]],gold,34);
  for(let i=0;i<3;i++){
    const a=TAU*i/3+.11;
    lathe(bx,by,[[.054,.256],[.054,.26],[.047,.26],[.046,.256]],gold,9,1.66,a);
    line(bx+.044*cos(a),by+.044*sin(a),.259,.017,.008,.003,a,gold);
  }

  target=rotor;
  // Heavy semicircular rim. The central carrier and apertures share a
  // single contour, with different cutouts for the two winding systems.
  const weight=new T.Shape();
  weight.moveTo(-.944,-.068);
  weight.bezierCurveTo(-.918,-.025,-.419,-.075,-.213,.062);
  weight.bezierCurveTo(-.11,.27,.11,.27,.213,.062);
  weight.bezierCurveTo(.419,-.075,.918,-.025,.944,-.068);
  weight.bezierCurveTo(.928,-.559,.492,-.942,0,-.942);
  weight.bezierCurveTo(-.492,-.942,-.928,-.559,-.944,-.068);weight.closePath();
  for(const sx of [-1,1]){
    weight.holes.push(path(chrono?[
      [.151,-.259],[.166,-.178,.264,-.109,.36,-.127],[.535,-.151,.64,-.12,.728,-.158],
      [.773,-.203,.677,-.45,.485,-.564],[.371,-.635,.217,-.66,.17,-.586],
      [.142,-.535,.116,-.334,.151,-.259]
    ]:[
      [.223,-.289],[.205,-.207,.308,-.146,.425,-.157],[.574,-.175,.697,-.14,.708,-.238],
      [.687,-.406,.439,-.565,.335,-.539],[.288,-.534,.236,-.405,.223,-.289]
    ],sx));
  }
  if(chrono){
    weight.holes.push(path([[-.06,-.302],[-.069,-.426,-.029,-.553,0,-.553],
      [.029,-.553,.069,-.426,.06,-.302],[.054,-.236,-.054,-.236,-.06,-.302]]));
  }
  hole(weight,0,0,.172);
  part(weight,.31,.363,.009);
  lathe(0,0,[[.942,.302],[.958,.313],[.958,.35],[.947,.367],[.921,.371],[.915,.365]],
    polish,104,PI-.166,-PI/2+.083);
  lathe(0,0,[[.907,.362],[.904,.369],[.894,.369],[.89,.362]],steel,92,PI-.19,-PI/2+.095);
  lathe(0,0,[[.94,.304],[.934,.3],[.785,.3],[.78,.307],[.78,.31]],brush,84,PI-.19,-PI/2+.095);
  // Ball race with exposed rolling elements. Leave room above and below
  // the silver cage so each element catches the moving studio highlights.
  lathe(0,0,[[.194,.321],[.188,.366],[.176,.374],[.16,.374],[.149,.358]],polish,52);
  lathe(0,0,[[.159,.315],[.153,.345],[.095,.345],[.082,.319]],dark,48);
  const n=chrono?16:12;
  for(let i=0;i<n;i++){
    const a=i*TAU/n;
    add(new T.SphereGeometry(chrono?.0203:.023,9,6),polish,.125*cos(a),.125*sin(a),.358);
  }
  lathe(0,0,[[.102,.309],[.102,.365],[.092,.378],[.063,.38],[.057,.371]],steel,40);
  screw(0,0,.376,.066,1.04);
  for(const [parent,batch] of batches){
    for(const [mat,array] of batch){
      const g=mergeGeometries(array,false);
      if(parent!==rotor){
        // Preserve the .230 underside of the balance bridge, with a
        // hard .250 limit on the highest jewel and the automatic carrier.
        const v=g.attributes.position,n=g.attributes.normal;
        for(let i=0;i<v.count;i++)if(v.getZ(i)>.230){
          v.setZ(i,.230+(v.getZ(i)-.230)*.399);
          const x=n.getX(i),y=n.getY(i),z=n.getZ(i)/.399;
          const d=Math.hypot(x,y,z)||1;n.setXYZ(i,x/d,y/d,z/d);
        }
      }
      parent.add(new T.Mesh(g,mat));
      for(const geometry of array)geometry.dispose();
    }
  }
  return {bridge,rotor,reversers};
}
