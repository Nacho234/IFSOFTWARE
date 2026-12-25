import * as T from 'three';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Materiales de las piezas que solo se ven con el auricular abierto. Las sombras de
// contacto, las pistas de la placa y los nervios de los plásticos salen de dos
// texturas proyectadas a lo largo del eje de la copa, en milímetros.
const ruido=/* glsl */`
  uniform sampler2D grano;uniform float escala;
  // Las piezas vienen cuantizadas y con escala propia: acá se compensa.
  vec3 aVista(vec3 v){return normalMatrix*v*escala*.001;}
  vec3 azar(vec3 q,vec3 n,float f){vec2 u=abs(n.x)>.5?q.zy:abs(n.y)>.5?q.xz:q.xy;return texture2D(grano,u*f).rgb-.5;}
`;
// Grano liso y repetible. Los mipmaps lo borran solos cuando queda más chico que un píxel.
function texturaGrano(){
  const n=128,d=new Uint8Array(n*n*4);let s=92171;
  for(let i=0;i<d.length;i++){s=(Math.imul(s,1664525)+1013904223)>>>0;d[i]=s>>>24}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t;
}
const base={
  placa:{color:0x0b1a13,metalness:.1,roughness:.40,clearcoat:.55,clearcoatRoughness:.28},
  oro:{color:0xe0ac4a,metalness:1,roughness:.24},
  acero:{color:0xb9bdc3,metalness:1,roughness:.25},
  ceram:{color:0xa88c66,metalness:0,roughness:.42},
  chip:{color:0x0a0a0c,metalness:0,roughness:.50},
  hueco:{color:0x040404,metalness:0,roughness:.9},
  tornillo:{color:0x9a9da3,metalness:1,roughness:.26},
  blanco:{color:0x9c9a94,metalness:0,roughness:.5},
  tinta:{color:0x0c0c0e,metalness:0,roughness:.6},
  kapton:{color:0xb8690f,metalness:.25,roughness:.24},
  rojo:{color:0x9a1410,metalness:0,roughness:.38},
  azul:{color:0x163a8f,metalness:0,roughness:.38},
  plastico:{color:0x131315,metalness:0,roughness:.60},
};

// «normal» y «luz» son trozos de GLSL. Adentro tienen: q (posición en mm), nO (normal
// de la pieza), frente (1 si mira al oído), placa y molde (texturas), ao, brillo y tinte.
const recetas={
  plastico:canal=>({
    neutro:.92,
    normal:`
      {
        vec2 uv=q.zy*.01+.5;float e=1./512.;
        #if ${canal}==0
          vec2 r=vec2(texture2D(molde,vec2(.5+(uv.x+e)*.5,uv.y)).b-texture2D(molde,vec2(.5+(uv.x-e)*.5,uv.y)).b,texture2D(molde,vec2(.5+uv.x*.5,uv.y+e)).b-texture2D(molde,vec2(.5+uv.x*.5,uv.y-e)).b);
          normal=normalize(normal-aVista(vec3(0.,r.y,r.x))*1.5*frente);
        #endif
        // Textura de molde: un grano fino y otro más ancho encima.
        normal=normalize(normal+aVista(azar(q,nO,.031)*.11+azar(q,nO,.009)*.018));
      }`,
    luz:`
      vec2 uv=q.zy*.01+.5;
      ao=mix(.82,texture2D(molde,vec2(uv.x*.5,uv.y)).${['r','g','b'][canal]},frente);
      ao*=ao;
      // Luz cenital pareja, para que se lean la forma y los nervios.
      suma+=vec3(.0125,.0126,.0130)*(.30+.70*smoothstep(-46.,46.,q.y))*frente*ao;`
  }),
  tapa:{
    neutro:.9,
    normal:`normal=normalize(normal+aVista(azar(q,nO,.031)*.16));`,
    luz:`vec2 uv=q.zy/60.+.5;ao=mix(.8,texture2D(molde,vec2(.5+uv.x*.5,uv.y)).r,frente);ao*=ao*ao;`
  },
  placa:{
    neutro:.8,
    normal:`
      float cara=smoothstep(.5,.8,nO.x);
      vec2 uP=vec2(.5-q.z/58.,.5+q.y/58.);vec4 P=texture2D(placa,uP);
      {
        float e=1./1024.;
        vec2 r=vec2(texture2D(placa,uP+vec2(e,0.)).g-texture2D(placa,uP-vec2(e,0.)).g,texture2D(placa,uP+vec2(0.,e)).g-texture2D(placa,uP-vec2(0.,e)).g);
        normal=normalize(normal-aVista(vec3(0.,r.y,-r.x))*2.6*cara);
        // Trama de fibra de vidrio debajo de la máscara.
        vec2 t=q.yz*3.6;float f=1.-smoothstep(.25,.8,fwidth(t.x));
        normal=normalize(normal+aVista(vec3(0.,sin(t.x*6.283)*step(.5,fract(t.y*.5)),sin(t.y*6.283)*step(.5,fract(t.x*.5))))*.045*f*cara);
      }`,
    luz:`
      ao=mix(.7,P.r,cara);
      float pista=smoothstep(.62,.92,P.g),masa=smoothstep(.2,.45,P.g)*(1.-pista);
      vec3 mira=normalize(vViewPosition),rayo=reflect(-mira,normal);
      float brillo2=pow(max(0.,dot(rayo,normalize(vec3(-.35,.55,.76)))),14.);
      tinte=mix(vec3(.55),vec3(.92,.98,.84),masa);
      suma+=cara*(masa*vec3(.005,.0075,.0055)+pista*vec3(.040,.033,.017)+(masa*.30+pista)*brillo2*vec3(.34,.27,.15))*(.4+.6*ao);
      suma+=cara*P.b*vec3(.50,.50,.48)*(.35+.65*ao);
      // El canto muestra el material de la placa.
      suma+=(1.-cara)*step(abs(nO.x),.5)*vec3(.050,.046,.020);`
  },
  chip:{
    neutro:.8,
    normal:`normal=normalize(normal+aVista(azar(q,nO,.05)*.14));`,
    luz:`
      vec4 P=texture2D(placa,vec2(.5-q.z/58.,.5+q.y/58.));
      ao=mix(P.r,1.,smoothstep(73.7,74.5,q.x));
      suma+=smoothstep(.7,.95,nO.x)*P.b*vec3(.20,.20,.195);`
  },
  suelto:{       // capacitores, conectores, cables: se apoyan sobre la placa
    normal:'',
    luz:`ao=mix(texture2D(placa,vec2(.5-q.z/58.,.5+q.y/58.)).r,1.,smoothstep(73.6,74.6,q.x));ao=.25+.75*ao;`
  },
  libre:{normal:'',luz:''}
};
// Dos de las tres etiquetas QR del modelo se sacan: en su lugar hay cobre y serigrafía.
const sinEtiquetas=`if(q.x<74.3&&((q.z>-5.1&&q.z<5.1&&q.y>11.4&&q.y<21.7)||(q.z>-6.1&&q.z<2.1&&q.y>-22.1&&q.y<-13.8)))discard;`;
// Un tubo suelto cruzaba la rejilla por delante: se quitan sus triángulos.
const esTubo=(x,y,z)=>x<61.02&&Math.abs(z)<1.15&&y<-.4&&y>-22.6;
function sinTubo(g,e){
  const p=g.attributes.position,ix=g.index,o=[];
  for(let i=0;i<ix.count;i+=3){
    const t=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)];
    if(!t.every(k=>esTubo(p.getX(k)*e,p.getY(k)*e,p.getZ(k)*e)))o.push(...t);
  }
  g.setIndex(o);return g;
}

export async function vestirInterior(adentro,modelo,control){
  const cargar=async ruta=>{
    const t=await new T.TextureLoader().loadAsync(ruta).catch(()=>null);
    if(t){t.colorSpace=T.NoColorSpace;t.anisotropy=4;return t}
    const v=new T.DataTexture(new Uint8Array([255,0,0,255]),1,1);v.needsUpdate=true;return v;
  };
  const [placa,molde]=await Promise.all([cargar('media/recorrido/placa.webp'),cargar('media/recorrido/plasticos.webp')]);
  const hechos=new Map(),grano=texturaGrano();
  const material=(estilo,receta,clave,escala,corte='')=>{
    const k=clave+escala.toFixed(6);
    if(hechos.has(k))return hechos.get(k);
    const m=new T.MeshPhysicalMaterial({name:clave,side:T.DoubleSide,...base[estilo]});
    m.onBeforeCompile=s=>{
      Object.assign(s.uniforms,{placa:{value:placa},molde:{value:molde},grano:{value:grano},escala:{value:escala},rebote:control.rebote,interior:control.interior,estudio:control.estudio,golpe:control.golpe});
      s.vertexShader='uniform float escala;varying vec3 q0,n0;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nq0=position*escala;n0=normal;');
      s.fragmentShader='#define NEUTRO '+(receta.neutro||0).toFixed(2)+'\nuniform sampler2D placa,molde;uniform float rebote,interior,estudio,golpe;uniform mat3 normalMatrix;varying vec3 q0,n0;\n'+ruido+s.fragmentShader
        .replace('#include <map_fragment>','#include <map_fragment>\nvec3 q=q0,nO=normalize(n0);float frente=smoothstep(.35,.75,-nO.x);'+corte)
        .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+receta.normal)
        .replace('#include <clearcoat_normal_fragment_maps>','#ifdef USE_CLEARCOAT\nclearcoatNormal=normal;\n#endif')
        .replace('#include <opaque_fragment>',`
          {
            float ao=1.;vec3 tinte=vec3(1.),suma=vec3(0.);
            ${receta.luz}
            vec3 ojo=normalize(vViewPosition);float canto=1.-clamp(abs(dot(normal,ojo)),0.,1.);
            // En caras tan planas el reflejo cálido del estudio se veía como una mancha: se neutraliza.
            float gris=dot(outgoingLight,vec3(.30,.52,.18));
            outgoingLight=mix(outgoingLight,vec3(1.,.99,.975)*gris/(1.+gris*NEUTRO*3.),NEUTRO);
            outgoingLight=outgoingLight*tinte*ao+suma;
            // La misma ventana y la misma tira lateral que iluminan el exterior.
            vec3 r=reflect(-ojo,normal),a=r-vec3(-.66,.50,.52),b=r-vec3(.89,.12,-.3);
            float ventana=exp2(-dot(a*a,vec3(2.,3.,2.2))),tira=exp2(-dot(b*b,vec3(5.,1.85,7.)));
            outgoingLight+=vec3(1.,.985,.96)*(.020*ventana+.05*tira*canto*canto)*ao*estudio;
            outgoingLight*=interior*(1.-.4*golpe);
            outgoingLight+=vec3(1.,.078,0.)*pow(canto,2.2)*rebote*.8*(.4+.6*ao);
          }
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=>'interior-'+clave;
    hechos.set(k,m);return m;
  };
  const vestir=(pieza,elegir)=>{
    if(!pieza)return;
    const nombre=pieza.name.replace(/_[DI]$/,'');
    pieza.traverse(m=>{
      if(!m.isMesh)return;
      const e=elegir(m.material.name);
      if(!e)return;
      const [estilo,receta,corte,filoso]=e,escala=pieza.scale.x*1000;
      if(filoso){
        // Las caras planas venían con normales promediadas: el brillo se veía manchado.
        const g=m.geometry.clone();
        m.geometry=toCreasedNormals(nombre==='bafle'?sinTubo(g,escala):g,.55);
      }
      m.material=material(estilo,receta,nombre+'-'+m.material.name,escala,corte);
    });
  };
  const plano={bafle:0,marco:1};
  for(const n of ['bafle','marco'])
    vestir((n==='marco'?modelo:adentro).getObjectByName(n+'_D'),k=>k==='interno'?['plastico',recetas.plastico(plano[n]),'',true]:k==='hueco'?['hueco',recetas.libre]:null);
  vestir(modelo.getObjectByName('tapa_D'),k=>k==='interno'?['plastico',recetas.tapa,'',true]:null);
  vestir(adentro.getObjectByName('tornillos_D'),k=>[k==='hueco'?'hueco':'tornillo',recetas.libre]);
  const piezaPlaca=adentro.getObjectByName('placa_D');
  vestir(piezaPlaca,k=>k==='pcb'?['placa',recetas.placa,'',true]:k==='chip'?['chip',recetas.chip,'',true]:k==='blanco'||k==='tinta'?[k,recetas.suelto,sinEtiquetas]:k==='pista'?null:[base[k]?k:'acero',recetas.suelto]);
  // Las pistas del modelo eran rayas al azar: las reales están en la textura.
  const viejas=[];piezaPlaca?.traverse(m=>{if(m.isMesh&&m.material.name==='pista')viejas.push(m)});viejas.forEach(m=>m.removeFromParent());
  control.molde.value=molde;
  return {placa,molde};
}
