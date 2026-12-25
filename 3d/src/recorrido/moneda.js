import * as T from 'three';

// La tapa redonda del auricular se suelta, gira como una moneda y se vuelve el disco
// de aluminio con el que empieza la lata. El disco termina en el lugar, el tamaño y la
// inclinación del primer cuadro, y con esa misma imagen pintada encima.
const GRUESO=.0011;

// Mide la elipse que dibuja en pantalla el borde de un disco: centro, semiejes y ángulo.
function elipse(cam,matriz,R,W,H,z=GRUESO*.5){
  const p=new T.Vector3(),pts=[],n=64;
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2;p.set(Math.cos(a)*R,Math.sin(a)*R,z).applyMatrix4(matriz).project(cam);
    pts.push([(p.x*.5+.5)*W,(.5-p.y*.5)*H]);
  }
  let A=0,cx=0,cy=0,xx=0,yy=0,xy=0;
  const [ox,oy]=pts[0];
  for(let i=0;i<n;i++){
    const [x0,y0]=[pts[i][0]-ox,pts[i][1]-oy],[x1,y1]=[pts[(i+1)%n][0]-ox,pts[(i+1)%n][1]-oy],k=x0*y1-x1*y0;
    A+=k/2;cx+=(x0+x1)*k/6;cy+=(y0+y1)*k/6;
    xx+=(x0*x0+x0*x1+x1*x1)*k/12;yy+=(y0*y0+y0*y1+y1*y1)*k/12;xy+=(x0*y1+2*x0*y0+2*x1*y1+x1*y0)*k/24;
  }
  cx/=A;cy/=A;xx=xx/A-cx*cx;yy=yy/A-cy*cy;xy=xy/A-cx*cy;
  const m=(xx+yy)/2,d=Math.hypot((xx-yy)/2,xy);
  return {x:cx+ox,y:cy+oy,a:2*Math.sqrt(m+d),b:2*Math.sqrt(Math.max(0,m-d)),ang:.5*Math.atan2(2*xy,xx-yy)};
}

export function crearMoneda(radio=.0287){
  // Disco fino con el canto apenas redondeado.
  const g=new T.CylinderGeometry(radio,radio,GRUESO,160,1);
  g.rotateX(Math.PI/2);
  const u={cuadro:{value:null},hay:{value:0},pinta:{value:0},aCuadro:{value:new T.Matrix4()},caja:{value:new T.Vector4(0,0,1,1)},corre:{value:0}};
  const material=new T.MeshPhysicalMaterial({color:0xc9cbce,metalness:1,roughness:.30});
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u);
    s.vertexShader='uniform mat4 aCuadro;varying vec4 vCuadro;varying vec3 vP;varying float vLado;\n'+s.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vLado=1.-abs(normal.z);vCuadro=aCuadro*vec4(position.xy,'+(GRUESO/2).toFixed(6)+',1.);');
    s.fragmentShader='#define RADIO '+radio.toFixed(5)+'\n'+`uniform sampler2D cuadro;uniform float hay,pinta,corre;uniform vec4 caja;uniform mat3 normalMatrix;varying vec4 vCuadro;varying vec3 vP;varying float vLado;
      float azar(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      vec4 marca;vec2 enCuadro;
      `+s.fragmentShader
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        enCuadro=((vCuadro.xy/vCuadro.w*vec2(.5,-.5)+.5)-caja.xy)/caja.zw;
        // Cepillado: sale de la foto del disco. Sin ella, rayas al azar en la misma dirección.
        float cepillo;
        if(hay>.5){marca=texture2D(cuadro,enCuadro);cepillo=dot(marca.rgb,vec3(.333))/max(.06,dot(textureLod(cuadro,enCuadro,5.).rgb,vec3(.333)));}
        else{vec2 q=mat2(.95,.31,-.31,.95)*vP.xy;cepillo=.8+.4*azar(floor(q*vec2(900.,9000.)));}
        cepillo=mix(clamp(cepillo,.4,1.7),1.,vLado);
        vec3 raya=normalize(normalMatrix*vec3(.95,-.31,0.));
        `)
      .replace('#include <opaque_fragment>',`
        {
          // Brillo estirado, cruzado a las rayas del cepillado.
          vec3 mira=normalize(vViewPosition),l1=normalize(mira+normalize(vec3(-.35,.85,.55))),l2=normalize(mira+normalize(vec3(.75,.10,.45)));
          float c1=dot(raya,l1),n1=max(0.,dot(normal,l1)),c2=dot(raya,l2),n2=max(0.,dot(normal,l2));
          float e1=sqrt(max(0.,1.-c1*c1)),e2=sqrt(max(0.,1.-c2*c2));
          float reflejo=.75*pow(e1,22.)*pow(n1,7.)+.40*pow(e2,40.)*pow(n2,14.);
          // Una franja de luz cruza el disco mientras gira y deja el resto en degradado.
          vec2 plano=vP.xy/RADIO;float franja=dot(plano,vec2(.30,.954))-corre;
          float luz=.16+.62*exp(-franja*franja*5.)+.30*smoothstep(-1.,1.,franja+.4);
          outgoingLight=(outgoingLight*.42+vec3(1.,.985,.96)*reflejo)*mix(luz*1.6,1.,vLado)+vec3(.86,.90,.95)*.10*luz*(1.-vLado);
          outgoingLight*=mix(1.,cepillo,.9);
        }
        #include <opaque_fragment>`)
      // La foto ya está revelada: se mezcla al final, tal cual es.
      .replace('#include <colorspace_fragment>',`#include <colorspace_fragment>
        if(pinta>0.){
          if(marca.a>.02)gl_FragColor.rgb=mix(gl_FragColor.rgb,marca.rgb/marca.a,pinta*(1.-vLado)*smoothstep(.02,.5,marca.a));
          gl_FragColor.rgb*=1.-pinta*smoothstep(.3,.7,vLado);
        }`);
  };
  const disco=new T.Mesh(g,material);disco.matrixAutoUpdate=false;disco.visible=false;disco.name='disco';
  const lienzo=document.createElement('canvas');let textura=null;

  // Imagen del disco de aluminio cepillado, con el encuadre de la pose final.
  function pintar(imagen){
    if(textura||!imagen)return;
    lienzo.width=960;lienzo.height=1080;
    const x=lienzo.getContext('2d');x.drawImage(imagen,0,0,960,1080);
    textura=new T.CanvasTexture(lienzo);textura.colorSpace=T.NoColorSpace;textura.generateMipmaps=true;textura.minFilter=T.LinearMipmapLinearFilter;textura.anisotropy=4;textura.premultiplyAlpha=true;textura.flipY=false;
    u.cuadro.value=textura;u.hay.value=1;
  }

  // Busca la pose final: la que proyecta sobre la elipse del cuadro.
  const pos=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),uno=new T.Vector3(1,1,1),M=new T.Matrix4();
  let final=null,firma='';
  function calzar(cam,W,H,meta,caja){
    const clave=[W,H,meta.x,meta.y,meta.a,cam.position.z,cam.view?.offsetX,cam.view?.offsetY].map(v=>(+v||0).toFixed(3)).join();
    if(clave===firma)return final;
    firma=clave;
    let D=.24,tau=-.74,rho=-meta.ang,X=0,Y=0;
    const poner=()=>M.compose(pos.set(cam.position.x+X,cam.position.y+Y,cam.position.z-D),q.setFromEuler(e.set(tau,0,rho,'ZXY')),uno);
    for(let i=0;i<40;i++){
      const o=elipse(cam,poner(),radio,W,H),px=o.a/radio;
      X+=(meta.x-o.x)/px;Y-=(meta.y-o.y)/px;
      D*=o.a/meta.a;
      tau-=(Math.acos(Math.min(1,meta.b/meta.a))-Math.acos(Math.min(1,o.b/o.a)))*.9;
      let da=meta.ang-o.ang;while(da>Math.PI/2)da-=Math.PI;while(da<-Math.PI/2)da+=Math.PI;
      rho-=da;
    }
    poner();
    final={x:X,y:Y,d:D,tau,rho,error:elipse(cam,M,radio,W,H)};
    u.aCuadro.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(M);
    // «caja»: dónde cae el cuadro en la pantalla, en fracciones.
    u.caja.value.set(caja.x/W,caja.y/H,caja.w/W,caja.h/H);
    return final;
  }
  return {disco,u,pintar,calzar,radio,get final(){return final}};
}
