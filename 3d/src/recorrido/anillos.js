import * as T from 'three';

// El sonido como un parlante gigante: anillos macizos que nacen en el borde de la
// membrana, crecen hacia afuera y suben y bajan con cada golpe. Un anillo puede ser
// negro, con la luz escapándose por las juntas, o naranja. El scroll decide hasta dónde.
const comun=/* glsl */`
  uniform float uT,uR0,uQ,uFlujo,uAmp,uPaso,uFrente,uSilencio,uCresta;
  float pulso(float x){float f=fract(x*uPaso-uT),d=min(f,1.-f);return exp(-d*d*34.);}
  // Altura de un anillo según cuánto creció. «x» es su orden contado desde la membrana.
  float alto(float x){
    float f=fract(x*uPaso-uT),d=min(f,1.-f),cola=1.-f;
    float h=exp(-d*d*22.)+.24*smoothstep(0.,.12,cola)*sin(cola*12.566)*exp(-cola*3.);
    h*=smoothstep(-1.,2.6,x)*(.42+.58*smoothstep(0.,9.,x))*exp(-max(0.,x-10.)*.09)*uAmp;
    float a=(x-uFrente)/1.5,b=(x-uSilencio)/1.5;
    h+=uCresta*exp(-a*a)*step(uFrente,60.);
    h+=uCresta*1.25*exp(-b*b)-.05*smoothstep(uSilencio+.4,uSilencio-2.4,x);
    return h;
  }
  float radio(float x){return x<0.?uR0:uR0*pow(uQ,x);}
`;

export function crearAnillos({movil=false}={}){
  const u={uT:{value:0},uR0:{value:.0206},uQ:{value:1.17},uFlujo:{value:0},uAmp:{value:.010},uPaso:{value:.155},
    uFrente:{value:99},uSilencio:{value:-99},uCresta:{value:0},uLuz:{value:1},uGira:{value:0},
    // Zona de lectura: centro y radios en la pantalla, y cuánto se calma el fondo ahí.
    uCalma:{value:new T.Vector4(-.55,0,.6,.7)},uCalmaK:{value:0},uPantalla:{value:new T.Vector2(1,1)},
    uSombra:{value:null},uSombraMat:{value:new T.Matrix4()},uSombraK:{value:0}};
  const N=movil?23:27,SEG=movil?144:230;
  // Perfil: [lado, ángulo del bisel]. El bisel va de la pared (0) a la tapa (1). -1 es el pie de la pared.
  const perfil=[[-1,-1],[-1,0],[-1,.34],[-1,.67],[-1,1],[1,1],[1,.67],[1,.34],[1,0],[1,-1]],P=perfil.length;
  const pos=[],per=[],ix=[];
  for(let i=-1;i<N;i++)for(let k=0;k<P;k++)for(let s=0;s<=SEG;s++){
    const a=s/SEG*Math.PI*2;pos.push(Math.cos(a),Math.sin(a),i);per.push(...perfil[k]);
  }
  for(let i=0;i<=N;i++)for(let k=0;k<P-1;k++)for(let s=0;s<SEG;s++){
    const a=(i*P+k)*(SEG+1)+s,b=a+SEG+1;ix.push(a,b,a+1,b,b+1,a+1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('perfil',new T.Float32BufferAttribute(per,2));g.setIndex(ix);

  const material=new T.ShaderMaterial({uniforms:u,toneMapped:false,
    vertexShader:comun+/* glsl */`
      attribute vec2 perfil;
      varying vec3 vM,vN,vL;varying vec4 vA;varying vec2 vP;
      // Todo lo que es igual en el anillo entero se calcula acá: alturas y radios vecinos.
      flat varying vec4 vH,vR,vG;
      void main(){
        float x=position.z+fract(uFlujo),ri=radio(x),ro=uR0*pow(uQ,x+1.),an=ro-ri;
        float junta=min(an*.018,.0007)+.00004,b=min(.0019,an*.16);
        float z=alto(x),psi=max(0.,perfil.y)*1.5707963,c=cos(psi),s=sin(psi);
        float r=perfil.x<0.?ri+junta+b*(1.-c):ro-junta-b*(1.-c);
        float zz=perfil.y<0.?-.06:z-b+b*s;
        vP=position.xy*r;
        vec4 m=modelMatrix*vec4(vP,zz,1.);
        vM=m.xyz;vL=vec3(position.xy*perfil.x*c,s);vN=mat3(modelMatrix)*vL;
        vA=vec4(x,zz,z-zz,0.);
        vH=vec4(alto(x-1.),alto(x+1.),alto(x-2.),alto(x+2.));
        vR=vec4(ri,ro,radio(x-1.),ro*uQ);
        vG=vec4(pulso(x),pulso(x-1.),pulso(x+1.),0.);
        gl_Position=projectionMatrix*viewMatrix*m;
      }`,
    fragmentShader:/* glsl */`
      uniform float uFrente,uSilencio,uCresta,uLuz,uGira,uSombraK,uCalmaK;
      uniform vec4 uCalma;uniform vec2 uPantalla;uniform sampler2D uSombra;uniform mat4 uSombraMat;uniform mat4 modelMatrix;
      varying vec3 vM,vN,vL;varying vec4 vA;varying vec2 vP;
      flat varying vec4 vH,vR,vG;
      float caja(vec2 p,vec2 c,vec2 m,float s){vec2 q=abs(p-c)-m;return (1.-smoothstep(-s,s,q.x))*(1.-smoothstep(-s,s,q.y));}
      // Luz que llega a un punto a la altura z0 pasando por encima de un anillo vecino.
      float tapa(vec2 p,vec2 d,float sube,float z0,float R,float Z,float lado){
        float b=dot(p,d),q=b*b-dot(p,p)+R*R;
        if(q<0.)return 1.;
        float t=-b+lado*sqrt(q);
        if(t<0.)return 1.;
        return smoothstep(-.0005-.20*t,.0002+.26*t,z0+t*sube-Z);
      }
      void main(){
        vec3 n=normalize(vN),v=normalize(cameraPosition-vM);
        float plano=normalize(vL).z;                // 1 en la tapa, 0 en la pared
        float x=vA.x,z0=vA.y,r=length(vP);
        vec3 L=normalize(vec3(-.48,.60,.64));
        vec3 l=normalize(L*mat3(modelMatrix));      // la luz, vista desde los anillos
        vec2 d=normalize(l.xy);float sube=max(.15,l.z)/length(l.xy);
        float s=tapa(vP,d,sube,z0,vR.x,vH.x,-1.);
        s=min(s,tapa(vP,d,sube,z0,vR.z,vH.z,-1.));
        s=min(s,tapa(vP,d,sube,z0,vR.y,vH.y,1.));
        s=min(s,tapa(vP,d,sube,z0,vR.w,vH.w,1.));
        // Cielo visible: lo tapan las paredes de los dos vecinos.
        float di=r-vR.x+.0004,de=vR.y-r+.0004,ai=max(0.,vH.x-z0),ae=max(0.,vH.y-z0);
        float ao=(.5+.5*di/sqrt(di*di+ai*ai))*(.5+.5*de/sqrt(de*de+ae*ae));ao*=ao;
        // Detrás del texto el fondo se calma: juntas más claras y sombras más suaves.
        vec2 ndc=gl_FragCoord.xy/uPantalla*2.-1.;
        float calma=uCalmaK*(1.-smoothstep(.55,1.25,length((ndc-uCalma.xy)/uCalma.zw)));
        // Sombra del auricular
        float som=1.;
        if(uSombraK>0.){
          vec4 q=uSombraMat*vec4(vM,1.);vec2 c=q.xy*.5+.5;float a=0.;
          if(all(greaterThan(c,vec2(0.)))&&all(lessThan(c,vec2(1.)))){
            float gira=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;
            for(int i=0;i<9;i++){float g=float(i)*2.4+gira,k=sqrt((float(i)+.5)/9.)*.034;a+=textureLod(uSombra,c+vec2(cos(g),sin(g))*k,3.).a;}
            vec2 b=smoothstep(vec2(0.),vec2(.1),c)*smoothstep(vec2(0.),vec2(.1),1.-c);
            a*=b.x*b.y/9.;
          }
          som=1.-a*uSombraK;
        }
        vec3 R=reflect(-v,n);
        float F=pow(1.-max(0.,dot(n,v)),5.),pared=smoothstep(.9,.2,plano),filo=smoothstep(.985,.60,plano)*smoothstep(.12,.5,plano);
        // Surcos finos, como los de un disco: abren el brillo en abanico.
        vec3 tang=normalize(vec3(-vP.y,vP.x,0.)),mitad=normalize(normalize(L+v)*mat3(modelMatrix));
        float cg=cos(uGira),sg=sin(uGira);
        float tm=dot(tang.xy,mat2(cg,sg,-sg,cg)*mitad.xy);
        float abanico=pow(max(0.,1.-tm*tm),26.);
        const float paso=.0011;float w=fwidth(r)/paso;
        float surco=(.5+.5*sin(r/paso*6.2832))*(1.-smoothstep(.18,.55,w));
        float lejos=smoothstep(.10,.46,r);
        float difusor=caja(R.xy,vec2(-.60,.62),vec2(.36,.30),.10)*step(0.,R.z+.5);

        // ----- naranja -----
        float dl=max(0.,dot(n,L));
        vec3 base=vec3(1.,.0331,0.);
        float claro=mix(s,1.,calma*.75),ao2=mix(ao,1.,calma*.6);
        vec3 nar=base*(.17*ao2+1.01*dl/.64*mix(.10,1.,claro)*mix(.40,1.,ao2));
        nar=mix(nar*vec3(.86,.30,.2),nar,smoothstep(.10,.75,claro*ao2*dl/.64));
        // En la zona de lectura las juntas quedan naranja oscuro, no negras.
        nar=mix(nar,max(nar,base*.46),calma);
        nar*=mix(1.05,.70,lejos)*mix(.20,1.,som);
        nar+=vec3(1.,.20,.055)*.30*abanico*(.55+.45*surco)*smoothstep(.55,1.,plano)*(1.-.6*lejos)*claro*som;
        nar+=vec3(1.,.62,.42)*difusor*(filo*.55+.05+.8*F)*mix(.2,1.,claro)*som*(1.-calma*.7);
        nar+=vec3(1.,.12,.02)*F*.30*ao;

        // ----- negro, con luz por debajo -----
        float hondo=vA.z;                          // cuánto baja la pared desde su tapa
        float luz=uLuz*(1.-.80*calma);
        vec3 neg=vec3(.0055,.0052,.0052)*(.3+dl)*ao;
        neg+=vec3(.75,.82,1.)*(.011*abanico*(.5+.5*surco)*smoothstep(.6,1.,plano)+.060*difusor*filo+.02*F);
        // Las paredes son la fuente. Las tapas vecinas reciben su resplandor.
        float fuente=(vG.x*.92+.08)*smoothstep(.0002,.0045,hondo)*exp(-hondo*28.);
        vec3 fuego=vec3(1.,.062,.0)*fuente*pared*2.0+vec3(1.,.27,.045)*fuente*fuente*pared*.95;
        float recibe=ai/(ai+di*1.6+.0008)*(vG.y+.05)*exp(-di*150.)+ae/(ae+de*1.6+.0008)*(vG.z+.05)*exp(-de*150.);
        fuego+=vec3(1.,.050,.0)*recibe*.80*smoothstep(.3,1.,plano);
        fuego+=vec3(1.,.090,.004)*filo*(vG.x*.7+.02);
        neg=(neg*min(1.,uLuz*1.5)+fuego*luz)*mix(1.,.45,lejos);

        float m=1.-smoothstep(uFrente-.5,uFrente+.5,x);
        vec3 col=mix(neg,nar,m);
        // En el frente, el anillo se pone al rojo vivo.
        float a=(x-uFrente)/1.0;
        col+=vec3(1.,.13,.01)*exp(-a*a)*uCresta*30.*(.10+max(pared,filo))*step(uFrente,60.);
        // El silencio: cada anillo se hunde y se apaga.
        float bb=(x-uSilencio)/1.0;
        col+=vec3(1.,.15,.015)*exp(-bb*bb)*(pared*.9+filo*.7+.05)*step(-50.,uSilencio);
        col*=1.-smoothstep(uSilencio-.1,uSilencio-2.2,x);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`});
  const malla=new T.Mesh(g,material);malla.frustumCulled=false;
  const grupo=new T.Group();grupo.name='anillos';grupo.add(malla);

  // Polvo en el aire: cada golpe lo empuja hacia afuera y lo enciende al pasar.
  const motas=movil?900:2600,pp=new Float32Array(motas*3),az=new Float32Array(motas*2);
  let semilla=720;const azar=()=>((semilla=(Math.imul(1664525,semilla)+1013904223)>>>0)/4294967296);
  for(let i=0;i<motas;i++){
    const r=.0225*Math.pow(9.5,Math.sqrt(azar())),a=azar()*Math.PI*2;
    pp[i*3]=Math.cos(a)*r;pp[i*3+1]=Math.sin(a)*r;pp[i*3+2]=.004+.050*Math.pow(azar(),1.7);
    az[i*2]=azar();az[i*2+1]=azar();
  }
  const gp=new T.BufferGeometry();gp.setAttribute('position',new T.BufferAttribute(pp,3));gp.setAttribute('azar',new T.BufferAttribute(az,2));
  Object.assign(u,{uPolvo:{value:0},uTiempo:{value:0},uPunto:{value:1}});
  const polvo=new T.Points(gp,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,
    vertexShader:comun+/* glsl */`
      attribute vec2 azar;uniform float uPolvo,uTiempo,uPunto;varying vec4 vColor;
      void main(){
        float r=length(position.xy),x=log(r/uR0)/log(uQ),f=fract(x*uPaso-uT);
        // Delante de la onda está quieto; cuando lo alcanza sale disparado y vuelve de a poco.
        float pasa=pulso(x),empuja=exp(-(1.-f)*3.2)*smoothstep(0.,.10,1.-f);
        vec2 dir=position.xy/r;
        vec3 q=vec3(dir*(r+.0085*empuja*(.4+azar.x)),position.z+.010*empuja*azar.y+.002*sin(uTiempo*(.6+azar.x)+azar.y*6.28));
        q.xy+=vec2(-dir.y,dir.x)*.002*sin(uTiempo*.5+azar.x*6.28);
        vec4 m=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*m;
        float tam=(.00028+.00055*azar.x*azar.x)*(1.+.7*pasa);
        gl_PointSize=clamp(tam*projectionMatrix[1][1]*uPunto/-m.z,1.,9.);
        float luz=uPolvo*(.05+1.1*pasa+.30*empuja)*(.35+.65*azar.y)/(1.+r*7.);
        vColor=vec4(mix(vec3(1.,.10,.005),vec3(1.,.42,.12),pasa*pasa),luz);
      }`,
    fragmentShader:`varying vec4 vColor;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,d)*vColor.a;if(a<.004)discard;gl_FragColor=vec4(vColor.rgb*a,a);
      #include <colorspace_fragment>
    }`}));
  polvo.frustumCulled=false;polvo.renderOrder=5;grupo.add(polvo);

  // Sombra del auricular: su silueta vista desde la luz, en baja resolución y desenfocada al leerla.
  const LUZ=new T.Vector3(-.36,.50,.79).normalize(),A=.19,n=movil?192:320;
  const blanco=new T.WebGLRenderTarget(n,n,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false});
  const ojo=new T.OrthographicCamera(-A,A,A,-A,.01,1.2),tinta=new T.MeshBasicMaterial({color:0});
  u.uSombra.value=blanco.texture;
  const viejo=new T.Color();
  function sombrear(renderer,scene,centro,ocultar){
    ojo.position.copy(centro).addScaledVector(LUZ,.5);ojo.lookAt(centro);ojo.updateMatrixWorld(true);
    u.uSombraMat.value.multiplyMatrices(ojo.projectionMatrix,ojo.matrixWorldInverse);
    const antes=renderer.getRenderTarget(),alfa=renderer.getClearAlpha(),estaba=ocultar.map(o=>o.visible);renderer.getClearColor(viejo);
    ocultar.forEach(o=>{o.visible=false});
    scene.overrideMaterial=tinta;renderer.setClearColor(0,0);renderer.setRenderTarget(blanco);renderer.clear();renderer.render(scene,ojo);
    scene.overrideMaterial=null;renderer.setRenderTarget(antes);renderer.setClearColor(viejo,alfa);
    ocultar.forEach((o,i)=>{o.visible=estaba[i]});
  }
  return {grupo,malla,polvo,u,sombrear};
}
