import * as T from 'three';

// Acabados del JBL para el recorrido. Es la misma receta de headphones.js con
// tres controles más, que mueve el scroll:
//   estudio  0 = solo contorno, 1 = la luz de estudio de siempre
//   contorno filo de luz sobre la silueta (el «silencio» del comienzo)
//   rebote   luz naranja que devuelve la onda sobre los bordes
const finishUniforms = `
  uniform float tintPhase,estudio,contorno,rebote,apaga;
  uniform vec4 ondas;   // centro de los anillos (x, y, z) y momento del golpe
  #if defined(JBL_CARCASA) || defined(JBL_CAP)
    uniform sampler2D molde;
  #endif
  #if defined(JBL_PLASTIC) || defined(JBL_BADGE)
    uniform float panelDrift;
  #endif
  #ifdef JBL_PALETTE
    uniform vec3 blueBase;
    uniform vec2 blueFinish;
    uniform float finishDelay;
  #endif
`;
const materialPass = `
  vec3 local=jblPosition.xzy*vec3(1000.,1000.,-1000.);
  float sheen=0.;
  #ifdef JBL_PALETTE
    if(tintPhase>0.){
      float blue=1.;
      if(tintPhase<1.){
        float curve=length(vec2(local.z,local.y*.77))*.0011;
        float height=.625-.0033*local.y+.00085*local.x-.0007*local.z;
        float front=height+curve*(1.-smoothstep(36.,78.,local.y))+finishDelay;
        float delta=mix(-.12,1.12,tintPhase)-clamp(front,.115,.90);
        blue=smoothstep(-.19,.19,delta);
        sheen=exp2(-68.*delta*delta)*smoothstep(0.,.13,min(tintPhase,1.-tintPhase));
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,blueBase,blue);
      roughnessFactor=mix(roughnessFactor,blueFinish.x,blue)-.022*sheen;
      metalnessFactor=mix(metalnessFactor,blueFinish.y,blue);
    }
  #endif
`;
const softbox = `
  #ifdef JBL_PLASTIC
    vec3 view=normalize(vViewPosition);
    vec3 reflected=reflect(-view,normal);
    float facing=clamp(dot(normal,view),0.,1.);
    float occlusion=1.-.75*jblShadow;
    #ifdef USE_AOMAP
      occlusion*=ambientOcclusion;
    #endif
    vec3 offset=reflected-vec3(-.69+.14*panelDrift,.50,.49);
    float softKey=exp2(-dot(offset*offset,vec3(2.,3.,2.2)));
    vec3 edgeOffset=reflected-vec3(.89,.18+.18*panelDrift,-.3);
    float edgeCard=exp2(-dot(edgeOffset*edgeOffset,vec3(5.,1.85,7.)));
    float fresnel=1.-facing;
    float satin=(.009+.022*softKey)*max(0.,dot(normal,vec3(-.46,.64,.615)));
    satin+=edgeCard*(.016+.038*fresnel*fresnel);
    outgoingLight+=mix(vec3(1.,.982,.96),vec3(.78,.88,1.),tintPhase)*satin*occlusion*estudio;
  #endif
  #ifdef JBL_CUP
    float footprint=min(1.5,.5*fwidth(local.x));
    float gap=abs(abs(local.x)-61.16);
    outgoingLight*=.49+.51*smoothstep(.05-footprint,2.05+footprint,gap);
    #ifdef JBL_PAD
      float seam=abs(abs(local.x)-38.65);
      float inner=1.-smoothstep(28.,32.,length(local.yz*vec2(.818,1.)));
      outgoingLight*=1.-inner*.28*(1.-smoothstep(.18-footprint,1.3+footprint,seam));
    #endif
  #elif defined(JBL_CAP)
    float radius=length(local.yz);
    vec3 mirror=reflect(-normalize(vViewPosition),normal);
    float sweep=dot(mirror,vec3(-.11,.965,.238))+.015*local.y+.005*local.z-.37;
    float card=exp2(-4.2*sweep*sweep);
    outgoingLight*=.79+.26*card;
    outgoingLight+=vec3(.93,.96,1.)*(.024+.003*tintPhase)*card*card*(1.-.68*jblShadow)*estudio;
    float rimWidth=min(1.,.5*fwidth(radius));
    outgoingLight*=1.-.44*smoothstep(28.12-rimWidth,29.+rimWidth,radius);
  #endif
  #if defined(JBL_CARCASA) || defined(JBL_CAP)
    // Del lado de adentro se ven los nervios, las torres y sus sombras.
    float dentro=smoothstep(.15,.5,-normalize(jblNormal).x)*step(0.,local.x);
    if(dentro>0.){
      const float e=1./512.;
      #ifdef JBL_CAP
        vec2 uv=local.zy/60.+.5;
        #define NERVIO(d) (1.-texture2D(molde,vec2(.5+(uv.x+d.x)*.5,uv.y+d.y)).r)
        float hueco=texture2D(molde,vec2(.5+uv.x*.5,uv.y)).r;
        vec2 cae=vec2(NERVIO(vec2(e,0.))-NERVIO(vec2(-e,0.)),NERVIO(vec2(0.,e))-NERVIO(vec2(0.,-e)));
        float alto=0.;
      #else
        vec2 uv=local.zy*.01+.5;
        #define NERVIO(d) texture2D(molde,vec2(.5+(uv.x+d.x)*.5,uv.y+d.y)).g
        float hueco=texture2D(molde,vec2(uv.x*.5,uv.y)).b;
        vec2 cae=vec2(NERVIO(vec2(e,0.))-NERVIO(vec2(-e,0.)),NERVIO(vec2(0.,e))-NERVIO(vec2(0.,-e)));
        float alto=NERVIO(vec2(0.));
      #endif
      hueco*=hueco;
      float ladera=dot(cae,vec2(.55,-.83));       // la luz llega desde arriba
      outgoingLight*=mix(1.,hueco*(1.+1.4*ladera)*(1.+.5*alto),dentro);
      outgoingLight+=vec3(.93,.96,1.)*max(0.,ladera)*.050*dentro*estudio;
    }
  #endif
  #ifdef JBL_BADGE
    vec3 domeN=normalize(normalMatrix*vec3(sign(local.x),.0024*local.yz));
    vec3 eyeDir=normalize(vViewPosition);
    vec3 badgeRay=reflect(-eyeDir,domeN);
    float acrossLogo=-sign(local.x)*local.z;
    float sweep=9.*badgeRay.y-1.5*badgeRay.z+2.35-3.*panelDrift;
    float horizon=local.y+.12*acrossLogo+sweep*inversesqrt(1.+.032*sweep*sweep);
    float feather=1.9+min(1.8,.55*fwidth(horizon));
    float silver=(1.-smoothstep(-feather,feather,horizon))*exp2(-.003*horizon*horizon);
    float face=smoothstep(.76,.98,abs(normalize(jblNormal).x));
    float visible=smoothstep(.15,.70,dot(eyeDir,domeN))*(1.-.58*jblShadow);
    #ifdef USE_AOMAP
      visible*=.65+.35*ambientOcclusion;
    #endif
    vec3 foil=sqrt(6.8*diffuseColor.rgb);
    outgoingLight*=.22+.14*face;
    outgoingLight+=foil*(.011+.163*silver)*face*visible*estudio;
  #endif
  if(sheen>.001){
    vec3 eye=normalize(vViewPosition);
    vec3 ray=reflect(-eye,normal);
    float across=dot(ray,vec3(.34,.923,.18));
    float gloss=1.-clamp(roughnessFactor,0.,1.);
    float strip=exp2(-across*across*(5.+14.*gloss));
    float grazing=1.-clamp(dot(normal,eye),0.,1.);
    float response=.012+.074*gloss+.12*grazing*grazing+.16*metalnessFactor;
    outgoingLight+=mix(vec3(1.,.94,.86),vec3(.77,.87,1.),tintPhase)
       *sheen*response*(.14+.86*strip)*estudio;
  }
  {
    vec3 ojo=normalize(vViewPosition);
    float canto=1.-clamp(abs(dot(normal,ojo)),0.,1.);
    float abierto=1.-.6*jblShadow;
    #ifdef USE_AOMAP
      abierto*=ambientOcclusion;
    #endif
    // Dos tiras detrás del producto, una a cada lado y una arriba.
    float lado=smoothstep(.28,.92,abs(normal.x))+.85*smoothstep(.45,1.,normal.y);
    float filo=pow(canto,3.4)*min(1.,lado);
    outgoingLight+=vec3(.93,.96,1.)*filo*contorno*abierto;
    if(rebote>0.){
      // El mundo naranja se refleja de verdad: se busca qué anillo ve cada punto.
      vec3 rayo=reflect(-ojo,normal);
      float atras=smoothstep(.12,-.45,rayo.z);
      vec3 punto=cameraPosition-vViewPosition;
      vec2 toca=punto.xy+rayo.xy*(ondas.z-punto.z)/min(rayo.z,-.12)-ondas.xy;
      float orden=log(max(length(toca),.0206)/.0206)/.157,f=fract(orden*.155-ondas.w);
      float cresta=min(f,1.-f);cresta=exp(-cresta*cresta*30.);
      float junta=smoothstep(.0,.12,abs(fract(orden)-.5)*2.-.0);
      float brillo=1.-clamp(roughnessFactor,0.,1.);
      float espejo=(.022+.06*brillo)+mix(.55,1.25,brillo)*pow(canto,4.2);
      outgoingLight+=vec3(1.,.048,.0)*atras*espejo*(.62+.75*cresta)*rebote*(.25+.75*abierto);
    }
  }
`;
const neutralGrade = `
  float lum=clamp(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
  float mid=4.*lum*(1.-lum);
  vec3 printRGB=mix(gl_FragColor.rgb,vec3(.471,.473,.476),.012+.018*mid);
  printRGB+=.09*(printRGB-.50)*mid;
  gl_FragColor.rgb=clamp(printRGB,0.,1.)*(1.-apaga);
`;
const palettes={
  shell: [[0x2f3032,.53,.02],[0x495671,.55,.02]],
  plate: [[0x29292b,.405,.06],[0x424f67,.44,.05]],
  leather: [[0x202022,.455,0],[0x303c54,.49,0]],
  seam: [[0x1d1c1f,.68,0],[0x2b3954,.67,0]],
  logo: [[0x676a6f,.32,.76],[0x7184a2,.33,.73]],
  fabric: [[0x1c1d20,.84,0],[0x273856,.83,0]],
  buttons: [[0x232326,.46,.10],[0x374661,.48,.11]],
};
const finishDelay={plate:-.025,leather:.046,fabric:.065,logo:-.035};

export function acabados(model,control){
  const variants=new Set();
  for(const part of model.children){
    const name=part.name.split('_')[0];
    part.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const mat=mesh.material;
      if(variants.has(mat))return;
      variants.add(mat);
      const k=mat.name;
      const finish=k==='logo'?'logo':k==='hilo'?'seam':k==='cuero'?'leather':
        k==='tela'?'fabric':k==='tapa'?(name==='tapa'?'plate':'buttons'):k==='negro'?'shell':null;
      const uniforms={tintPhase:control.tinte,estudio:control.estudio,contorno:control.contorno,rebote:control.rebote,ondas:control.ondas,
        // La tapa y el logo siguen encendidos: son los que se convierten en el disco.
        apaga:name==='tapa'||name==='logo'?{value:0}:control.apaga};
      if(mat.defines.JBL_PLASTIC||k==='logo')uniforms.panelDrift=control.deriva;
      if(finish){
        const [[black,rough,metal],[blue,blueRough,blueMetal]]=palettes[finish];
        mat.color.setHex(black);
        mat.roughness=rough;
        mat.metalness=metal;
        mat.defines.JBL_PALETTE=1;
        uniforms.blueBase={value:new T.Color(blue)};
        uniforms.blueFinish={value:new T.Vector2(blueRough,blueMetal)};
        uniforms.finishDelay={value:finishDelay[finish]??0};
      }
      if(['almohadilla','carcasa','marco'].includes(name))mat.defines.JBL_CUP=1;
      if(name==='tapa')mat.defines.JBL_CAP=1;
      if(name==='carcasa'&&k==='negro')mat.defines.JBL_CARCASA=1;
      if(mat.defines.JBL_CAP||mat.defines.JBL_CARCASA)uniforms.molde=control.molde;
      if(k==='logo')mat.defines.JBL_BADGE=1;
      const prepare=mat.onBeforeCompile;
      mat.onBeforeCompile=(shader,renderer)=>{
        prepare(shader,renderer);
        Object.assign(shader.uniforms,uniforms);
        shader.fragmentShader=finishUniforms+shader.fragmentShader
          .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+materialPass)
          .replace('#include <opaque_fragment>',softbox+'\n#include <opaque_fragment>')
          .replace('#include <dithering_fragment>',neutralGrade+'\n#include <dithering_fragment>');
      };
      const clave=mat.customProgramCacheKey();
      mat.customProgramCacheKey=()=>clave+':recorrido';
    });
  }
}
