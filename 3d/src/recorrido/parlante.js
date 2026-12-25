import * as T from 'three';

// El parlante, modelado de nuevo para verse de cerca. Las medidas están en milímetros
// y en el mismo lugar que las piezas del modelo: x es el eje y el oído queda en -x.
const {PI,cos,sin,hypot,abs,max}=Math,TAU=PI*2;

// Sólido de revolución a partir de un perfil [x, r]. Mantiene filosos los cantos marcados.
// Las caras miran hacia afuera del perfil. Una lámina abierta mira hacia -x si va del borde al centro.
function torno(perfil,seg=160,corte=.72,lamina=false){
  if(!lamina){
    let area=0;perfil.forEach(([x,r],i)=>{const [x2,r2]=perfil[(i+1)%perfil.length];area+=x*r2-x2*r});
    if(area<0)perfil=perfil.slice().reverse();
  }
  const n=perfil.length,normal=[];
  for(let i=0;i<n-1;i++){const [x0,r0]=perfil[i],[x1,r1]=perfil[i+1],l=hypot(x1-x0,r1-r0)||1;normal.push([(r1-r0)/l,-(x1-x0)/l])}
  const pos=[],nor=[],ix=[];
  const junta=(a,b)=>{const [ax,ar]=normal[a],[bx,br]=normal[b];if(ax*bx+ar*br<corte)return null;const x=ax+bx,r=ar+br,l=hypot(x,r);return [x/l,r/l]};
  for(let i=0;i<n-1;i++){
    const na=(i>0&&junta(i-1,i))||normal[i],nb=(i<n-2&&junta(i,i+1))||normal[i],base=pos.length/3;
    for(const [[x,r],[nx,nr]] of [[perfil[i],na],[perfil[i+1],nb]])for(let s=0;s<=seg;s++){
      const a=s/seg*TAU,c=cos(a),e=sin(a);pos.push(x,r*c,r*e);nor.push(nx,nr*c,nr*e);
    }
    for(let s=0;s<seg;s++){const a=base+s,b=a+seg+1;ix.push(a,b,a+1,b,b+1,a+1)}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos.map(v=>v*.001),3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(ix);return g;
}
function juntar(lista){
  let nv=0,ni=0;for(const g of lista){nv+=g.attributes.position.count;ni+=g.index.count}
  const p=new Float32Array(nv*3),n=new Float32Array(nv*3),ix=new Uint32Array(ni);let a=0,b=0;
  for(const g of lista){
    p.set(g.attributes.position.array,a*3);n.set(g.attributes.normal.array,a*3);
    for(let i=0;i<g.index.count;i++)ix[b+i]=g.index.array[i]+a;
    a+=g.attributes.position.count;b+=g.index.count;
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setIndex(new T.BufferAttribute(ix,1));return g;
}
const bisel=(x0,x1,r0,r1,b)=>{   // corona con cantos redondeados, contada desde el agujero
  const p=[];const arco=(cx,cr,a0,a1)=>{for(let k=0;k<=4;k++){const a=a0+(a1-a0)*k/4;p.push([cx+b*cos(a),cr+b*sin(a)])}};
  arco(x1-b,r0+b,0,-PI/2);arco(x0+b,r0+b,-PI/2,-PI);arco(x0+b,r1-b,PI,PI/2);arco(x1-b,r1-b,PI/2,0);p.push(p[0]);return p;
};

export const RADIO=20.6;            // borde exterior, donde nacen los anillos
const PLIEGUES=52,TANGENTE=7.6;

// Altura de la película sin los pliegues: domo, canal de la bobina, arco y borde pegado.
function pelicula(r){
  if(r<7.9)return 62.35+.0128*r*r;
  if(r<9.3){const t=(r-7.9)/1.4;return 63.149+(63.62-63.149)*(t*t*(3-2*t))}
  if(r<17.8){const t=(r-9.3)/8.5;return 63.62-1.02*sin(PI*t)**.85}
  return 63.62;
}

const comun=/* glsl */`
  varying vec3 vMM;
  uniform float rebote,contorno,interior,golpe;
  float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+vec2(1.),vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
`;
function fabricar(control,nombre,opciones,{relieve='',final='',vertice=''}={}){
  const m=new T.MeshPhysicalMaterial({name:nombre,...opciones});
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{rebote:control.rebote,contorno:control.contorno,interior:control.interior,golpe:control.golpe});
    s.vertexShader='varying vec3 vMM;uniform float golpe;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMM=position*1000.;'+vertice);
    s.fragmentShader=comun+'uniform mat3 normalMatrix;\n'+s.fragmentShader
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nfloat radio=length(vMM.yz),giro=atan(vMM.z,vMM.y);float luzPropia=1.;vec3 brasa=vec3(0.);')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relieve)
      .replace('#include <clearcoat_normal_fragment_maps>','#ifdef USE_CLEARCOAT\nclearcoatNormal=normal;\n#endif')
      .replace('#include <opaque_fragment>',`
        float canto=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
        ${final}
        outgoingLight*=luzPropia*interior*(1.-.62*golpe);
        outgoingLight+=brasa;
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey=()=>'parlante-'+nombre;
  return m;
}

export function crearParlante(control,{movil=false}={}){
  const S=movil?128:224;
  // ---------- película ----------
  const film=[];for(let k=0;k<=(movil?56:88);k++)film.push([0,18.9*k/(movil?56:88)]);
  for(const p of film)p[0]=pelicula(p[1]);
  const gFilm=torno(film.reverse(),S,-2,true);
  const mFilm=fabricar(control,'membrana',{color:0x1c1c20,metalness:0,roughness:.30,transparent:true,depthWrite:false,side:T.DoubleSide,
    clearcoat:.55,clearcoatRoughness:.13,specularIntensity:1,ior:1.62},{
    vertice:`
      {float rr=length(position.yz)*1000.;transformed.x-=golpe*.0011*(1.-smoothstep(9.,17.6,rr));}`,
    relieve:`
      vec3 radial=normalize(vec3(0.,vMM.yz)+vec3(0.,1e-5,0.)),tangente=vec3(0.,-radial.z,radial.y);
      float zona=smoothstep(9.9,11.2,radio)*(1.-smoothstep(15.9,17.3,radio));
      // Los pliegues salen tangentes a la bobina, como en un parlante de verdad.
      float rt=max(radio,${(TANGENTE+.05).toFixed(2)}),fase=${PLIEGUES}.*(giro-acos(${TANGENTE.toFixed(2)}/rt));
      float onda=sin(fase),pend=cos(fase)+.35*cos(2.*fase);
      float ancho=fwidth(fase);float nitido=1.-smoothstep(1.2,2.8,ancho);
      float ds=pend*${PLIEGUES}./radio,dr=-pend*${PLIEGUES}.*${TANGENTE.toFixed(2)}/(rt*sqrt(max(.2,rt*rt-${(TANGENTE*TANGENTE).toFixed(2)})));
      vec3 dn=(tangente*ds+radial*dr)*.088*zona*nitido;
      // Tres escalones finos en el domo y el cordón de pegamento.
      dn+=radial*(.34*exp(-pow((radio-5.2)/.20,2.))-.34*exp(-pow((radio-5.7)/.20,2.)));
      dn+=radial*(.9*exp(-pow((radio-8.35)/.22,2.))-.9*exp(-pow((radio-9.1)/.24,2.)));
      vec3 haciaVista=normalize(normalMatrix*dn+vec3(1e-6))*length(dn);
      normal=normalize(normal-haciaVista);`,
    final:`
      // Interferencia de película delgada: vira apenas del ámbar al violeta y al verde.
      float espesor=fract(.34+.9*canto+.07*sin(fase)*zona+.10*ruido(vMM.yz*.22)+radio*.021);
      vec3 iris=mix(vec3(1.,.74,.50),vec3(1.,.56,.62),smoothstep(0.,.38,espesor));
      iris=mix(iris,vec3(.58,.62,1.),smoothstep(.34,.70,espesor));
      iris=mix(iris,vec3(1.,.74,.50),smoothstep(.74,1.,espesor));
      // La película refleja poco: se tiene que ver el motor de atrás.
      vec3 crudo=outgoingLight*(.55+.45*pow(canto,1.6))*(1.-.55*golpe);
      crudo=crudo/(1.+.55*crudo);
      float lum=dot(crudo,vec3(.3,.5,.2));
      outgoingLight=mix(crudo,lum*iris*1.32,.50+.25*canto);
      outgoingLight*=mix(1.,.45,zona*smoothstep(.5,-1.,onda)*nitido);
      // Cordón de pegamento y borde pegado: ahí la película es opaca.
      float cola=exp(-pow((radio-8.72)/.42,2.)),borde=smoothstep(17.7,18.3,radio);
      float denso=.12+.30*pow(canto,1.3)+.16*zona*(.5-.5*onda)*nitido+.40*cola+.5*borde;
      // Con el golpe la luz sale de la bobina y se reparte por los pliegues.
      float cerca=exp(-abs(radio-8.7)*.42),llega=exp(-max(0.,radio-8.7)*.15)*step(8.7,radio)+step(radio,8.7)*exp(-(8.7-radio)*.30);
      float late=golpe*(1.05*cerca+.46*llega*(1.-borde)*mix(1.,.18+.82*smoothstep(-.6,1.,sin(fase+.9)),zona*nitido));
      brasa=vec3(1.,.078,.0)*late*1.25+vec3(1.,.26,.05)*pow(golpe*cerca,4.)*1.0;
      brasa+=vec3(1.,.078,.0)*pow(canto,2.)*rebote*.30;
      float brilla=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b)*interior;
      diffuseColor.a=clamp(denso+brilla*.95+late*.5,0.,1.);`});
  const pelic=new T.Mesh(gFilm,mFilm);pelic.renderOrder=3;

  // ---------- aro que sujeta la película ----------
  const gAro=torno(bisel(62.75,64.5,18.25,RADIO,.34),S);
  const mAro=fabricar(control,'aro',{color:0x16161a,metalness:.9,roughness:.40},{
    relieve:`
      {vec3 radial=normalize(vec3(0.,vMM.yz));float linea=sin(radio*58.)*(1.-smoothstep(.25,.7,fwidth(radio)*9.));normal=normalize(normal+normalMatrix*radial*linea*.045);}`,
    final:`
      luzPropia=mix(.45,1.,smoothstep(18.25,18.8,radio));
      brasa=vec3(1.,.078,.0)*golpe*.34*smoothstep(18.85,18.25,radio)+vec3(1.,.078,.0)*pow(canto,1.8)*rebote*.7;`});
  const aro=new T.Mesh(gAro,mAro);

  // ---------- hilos de la bobina: van pegados por debajo de la película ----------
  const hilos=[];
  for(const lado of [0,1]){
    const p=[],a0=lado*PI+.5;
    for(let k=0;k<=26;k++){const t=k/26,r=8.8+(18.4-8.8)*t,a=a0+1.15*t+.16*sin(t*PI*2);p.push(new T.Vector3((pelicula(r)+.16)*.001,r*cos(a)*.001,r*sin(a)*.001))}
    hilos.push(new T.TubeGeometry(new T.CatmullRomCurve3(p),60,.000085,7));
  }
  const mCobre=fabricar(control,'cobre',{color:0xe08a4a,metalness:1,roughness:.24},{final:`brasa=vec3(1.,.078,.0)*golpe*.9;`});
  const hilo=new T.Mesh(juntar(hilos),mCobre);
  const diafragma=new T.Group();diafragma.name='diafragma_D';diafragma.add(aro,hilo,pelic);

  // ---------- bobina ----------
  const vueltas=[];const nv=26;
  for(let k=0;k<=nv*6;k++){const t=k/6;vueltas.push([64.25+t*.115,8.42+.052*abs(sin(t*PI))])}
  const gCob=torno([[67.24,8.18],[67.24,8.42],...vueltas.slice().reverse(),[64.25,8.18],[67.24,8.18]],S,.2);
  const mBob=fabricar(control,'bobinado',{color:0xd9762f,metalness:1,roughness:.25},{
    final:`
      // Entre vuelta y vuelta casi no entra luz.
      float v=abs(sin((vMM.x-64.25)/.115*3.14159));float vf=1.-smoothstep(.3,.9,fwidth(vMM.x)/.115);
      luzPropia=mix(1.,.25+.85*v,vf);
      brasa=vec3(1.,.078,.0)*golpe*(1.2+.6*v)+vec3(1.,.34,.08)*pow(golpe,3.)*1.0;`});
  const mForma=fabricar(control,'forma',{color:0x8a3f08,metalness:.35,roughness:.34,transparent:true,opacity:.9,side:T.DoubleSide,clearcoat:.3,clearcoatRoughness:.2},{final:`brasa=vec3(1.,.078,.0)*golpe*1.1;`});
  const bobina=new T.Group();bobina.name='bobina_D';
  bobina.add(new T.Mesh(gCob,mBob),new T.Mesh(torno([[67.5,8.14],[63.62,8.14]],S,.72,true),mForma));

  // ---------- motor: placa de acero, imán, copa y canasto con respiraderos ----------
  const acero={color:0xaeb2b8,metalness:1,roughness:.23};
  const mAcero=fabricar(control,'acero-torneado',acero,{
    relieve:`
      {
        // Marcas de torno: anillos finísimos, con alguna más profunda.
        vec3 radial=normalize(vec3(0.,vMM.yz)+vec3(0.,1e-5,0.));
        float f=1.-smoothstep(.25,.8,fwidth(radio)*7.);
        float t=sin(radio*44.)*.5+sin(radio*17.3+1.)*.35+(ruido(vec2(radio*9.,3.))-.5)*1.2;
        normal=normalize(normal+normalMatrix*radial*t*.040*f);
      }`,
    final:`
      vec3 tang=normalize(normalMatrix*vec3(0.,-vMM.z,vMM.y)),mira=normalize(vViewPosition);
      float tm=dot(tang,normalize(mira+vec3(-.42,.62,.5)));float tn=dot(tang,normalize(mira+vec3(.7,.1,.4)));
      outgoingLight+=vec3(1.,.97,.93)*(.55*pow(1.-tm*tm,60.)+.22*pow(1.-tn*tn,90.))*smoothstep(.5,1.,abs(normal.z));
      luzPropia=mix(.12,1.,smoothstep(68.2,64.9,vMM.x))*mix(1.,.55,smoothstep(6.9,7.55,radio)*step(radio,7.7));
      float gap=exp(-abs(radio-8.35)*1.05);
      brasa=vec3(1.,.078,.0)*golpe*(1.25*gap+.04)+vec3(1.,.078,.0)*pow(canto,2.)*rebote*.4;`});
  const plato=torno([[66,0],[65.2,.9],[65.2,1.35],[64.86,1.62],[64.72,1.8],[64.72,7.25],[64.80,7.46],[64.98,7.58],[66.1,7.58]],S,.9);
  const copa=torno([[68.4,7.4],[68.4,9.35],[64.92,9.35],[64.74,9.52],[64.74,10.12],[64.90,10.32],[65.4,10.32],[69.1,10.32],[69.3,10.1],[69.3,0]],S,.9);
  const mIman=fabricar(control,'neodimio',{color:0x8f9298,metalness:1,roughness:.16},{final:`luzPropia=.4;brasa=vec3(1.,.078,.0)*golpe*.7;`});
  const nucleo=torno([[68.4,7.4],[66.1,7.4]],S,.72,true);
  const remache=torno([[64.5,0],[64.52,.55],[64.62,.82],[64.8,.95],[65.3,.95]],48,.5);
  const mBronce=fabricar(control,'bronce',{color:0xc9964c,metalness:1,roughness:.22},{final:`brasa=vec3(1.,.078,.0)*golpe*.08;`});

  const canasto=new T.Shape();canasto.absarc(0,0,20.45,0,TAU,false);
  const centro=new T.Path();centro.absarc(0,0,10.5,0,TAU,true);canasto.holes.push(centro);
  for(let k=0;k<16;k++){                              // dieciséis ventanas redondeadas
    const a0=k/16*TAU-.128,a1=k/16*TAU+.128,h=new T.Path(),ri=12.3,ro=16.4,c=.55;
    h.absarc(0,0,ro,a0+c/ro,a1-c/ro,false);
    h.quadraticCurveTo(ro*cos(a1),ro*sin(a1),(ro-c)*cos(a1),(ro-c)*sin(a1));
    h.lineTo((ri+c)*cos(a1),(ri+c)*sin(a1));
    h.quadraticCurveTo(ri*cos(a1),ri*sin(a1),ri*cos(a1-c/ri),ri*sin(a1-c/ri));
    h.absarc(0,0,ri,a1-c/ri,a0+c/ri,true);
    h.quadraticCurveTo(ri*cos(a0),ri*sin(a0),(ri+c)*cos(a0),(ri+c)*sin(a0));
    h.lineTo((ro-c)*cos(a0),(ro-c)*sin(a0));
    h.quadraticCurveTo(ro*cos(a0),ro*sin(a0),ro*cos(a0+c/ro),ro*sin(a0+c/ro));
    canasto.holes.push(h);
  }
  let gCan=new T.ExtrudeGeometry(canasto,{depth:1.0,bevelEnabled:true,bevelThickness:.16,bevelSize:.16,bevelSegments:2,curveSegments:movil?48:96,steps:1});
  // Del plano XY al eje x, con la cara hacia el oído.
  gCan.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));
  gCan.translate(64.86,0,0);gCan.scale(.001,.001,.001);
  const mCan=fabricar(control,'canasto',{color:0x0d0d0f,metalness:.05,roughness:.46,clearcoat:.22,clearcoatRoughness:.38},{
    relieve:`
      {vec2 g=vMM.yz*22.;float f=1.-smoothstep(.3,1.,fwidth(vMM.y)*22.);normal=normalize(normal+vec3(ruido(g)-.5,ruido(g+37.)-.5,0.)*.10*f);}`,
    final:`
      // Sombra que dejan la copa de acero, el aro y las propias ventanas.
      float cerca=exp(-(radio-10.4)*1.5),fuera=exp(-(18.7-radio)*.9)*step(radio,18.7);
      luzPropia=(1.-.75*cerca)*(1.-.62*clamp(fuera,0.,1.))*mix(.28,1.,smoothstep(65.6,64.8,vMM.x));
      brasa=vec3(1.,.078,.0)*golpe*(.85*exp(-(radio-9.6)*.42)+.07)*(.5+.5*smoothstep(65.6,64.8,vMM.x))+vec3(1.,.078,.0)*pow(canto,1.8)*rebote*.5;`});
  const mFieltro=fabricar(control,'fieltro',{color:0x4b4743,metalness:0,roughness:.95},{
    relieve:`
      {vec2 t=vMM.yz*7.5;vec2 c=fract(t)-.5;float f=1.-smoothstep(.3,1.1,fwidth(t.x));normal=normalize(normal+vec3(c.x*step(abs(c.y),abs(c.x)),c.y*step(abs(c.x),abs(c.y)),0.)*.9*f);}`,
    final:`
      {vec2 t=vMM.yz*7.5;vec2 c=abs(fract(t)-.5);float f=1.-smoothstep(.3,1.1,fwidth(t.x));
      float trama=mix(.75,.45+.75*smoothstep(.5,.2,max(c.x,c.y)),f);
      float k=radio*.5;float a=fract(giro/6.2832*16.+.5)-.5;float borde=min(min(radio-12.3,16.4-radio),(.128*16./6.2832-abs(a))*6.2832/16.*radio);
      luzPropia=trama*mix(.12,.85,smoothstep(0.,1.3,borde));}
      brasa=vec3(1.,.078,.0)*golpe*.45*luzPropia*exp(-(radio-12.)*.22);`});
  const iman=new T.Group();iman.name='iman_D';
  iman.add(new T.Mesh(juntar([plato,copa]),mAcero),new T.Mesh(nucleo,mIman),new T.Mesh(remache,mBronce),new T.Mesh(gCan,mCan),
    new T.Mesh(torno([[65.95,20.3],[65.95,10.4]],S,.72,true),mFieltro),
    new T.Mesh(torno([[67.2,10.3],[67.2,20.45]],96,.72,true),fabricar(control,'respaldo',{color:0x151517,roughness:.5,metalness:.1})));
  // Lomo del canasto, para que se vea macizo de costado.
  iman.add(new T.Mesh(torno([[67.2,20.45],[64.9,20.45]],S,.72,true),mCan));
  return [diafragma,bobina,iman];
}
