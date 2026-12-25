import * as T from 'three';

// La toma final desarmada en las cuatro etapas del trabajo. Es la misma escena,
// la misma cámara y el mismo instante: cada franja la dibuja con otra técnica.
const ruido=/* glsl */`
  float azar(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float ruido(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+vec2(1.,1.)),f.x),f.y);
  }
`;
// Grafito: una línea ocupa más papel cuanto más oscura es la zona.
const lapiz=/* glsl */`
  uniform float densidad;
  vec3 papel(vec2 px){
    float fibra=ruido(px*.55)*.5+ruido(px*.13)*.3+ruido(px*vec2(.9,.04))*.2;
    return vec3(.925,.902,.855)*(.965+.055*fibra);
  }
  float trazo(float x,float grosor){
    float w=fwidth(x);
    float d=abs(fract(x)-.5)*2.;
    return smoothstep(1.-grosor-w*1.6,1.-grosor+w*1.6,d)*(1.-smoothstep(.34,.9,w));
  }
  float tramado(vec2 q,float tono,vec2 px){
    // El pulso varía despacio a lo largo del trazo. El grano del papel lo corta apenas.
    float tiembla=(ruido(q*vec2(.9,.55))-.5)*.9;
    float a=trazo(q.x+q.y*.30+tiembla,.08+.62*smoothstep(.24,.98,tono));
    float b=trazo(q.x*.78-q.y*.74+tiembla*.8,.50*smoothstep(.52,1.,tono));
    float grano=.74+.36*ruido(px*.62);
    return clamp((a*smoothstep(.12,.42,tono)+b*smoothstep(.5,.85,tono)*.75)*grano,0.,1.);
  }
`;
const linea=/* glsl */`
  float raya(float x,float px){
    float w=fwidth(x);
    float d=abs(fract(x-.5)-.5)/max(w,1e-5);
    return (1.-smoothstep(px-.6,px+.6,d))*(1.-smoothstep(.22,.62,w));
  }
`;

// Contorno de la impresión, medido sobre la textura y no entre píxeles vecinos.
const filoFirma=/* glsl */`
  float firma(vec2 q){return smoothstep(.25,.6,texture2D(mapa,q).g);}
  float filo(vec2 q,float px){
    vec2 dx=dFdx(q)*px,dy=dFdy(q)*px;
    float a=firma(q+dx)-firma(q-dx),b=firma(q+dy)-firma(q-dy);
    return smoothstep(.25,.9,length(vec2(a,b)));
  }
`;
const vSolido=/* glsl */`
  uniform mat4 aLocal;
  varying vec3 N,V,L;varying vec2 vUv2;
  #ifdef CON_MAPA
    #define UV_PIEZA uv
  #else
    #define UV_PIEZA vec2(0.)
  #endif
  void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;V=-mv.xyz;
    L=(aLocal*modelMatrix*vec4(position,1.)).xyz;
    vUv2=UV_PIEZA;
    gl_Position=projectionMatrix*mv;
  }`;
const cabeza=/* glsl */`
  precision highp float;
  uniform vec3 keyDir;uniform sampler2D mapa;
  varying vec3 N,V,L;varying vec2 vUv2;
`;
const fragmentos={
  boceto:cabeza+ruido+lapiz+filoFirma+`
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V);
      vec2 px=gl_FragCoord.xy/densidad;
      float mira=abs(dot(n,v)),luz=clamp(dot(n,keyDir)*.62+.42,0.,1.);
      float tono=1.-luz,tinta=0.;
      vec2 q;
      #if FORMA==0
        // Cuerpo: la firma queda en blanco y el resto se trama siguiendo la curva.
        q=vec2(atan(L.x,L.z)*16.,L.y*13.);
        float blanca=firma(vUv2);
        tono=mix(clamp(tono*1.05+.10,0.,1.),.02,blanca);
        tinta=max(tinta,filo(vUv2,.9*densidad)*.92);
      #elif FORMA==1
        float r=length(L.xz);
        q=abs(n.y)>.55?vec2(atan(L.z,L.x)*r*15.,r*9.):vec2(atan(L.z,L.x)*17.,L.y*20.);
        tono=tono*.72+.10+.32*pow(1.-mira,2.);
      #elif FORMA==2
        vec3 c=texture2D(mapa,vUv2).rgb;
        q=vec2(atan(L.y,L.x)*11.,length(L.xy)*10.);
        tono=clamp(1.12-dot(c,vec3(.38,.62,.2))*1.25,0.,1.)*.86;
      #else
        q=vec2(atan(L.y,L.x)*12.,L.z*13.);tono=tono*.6+.26;
      #endif
      tinta=max(tinta,tramado(q,tono,px)*.78);
      // Contorno en dos pasadas, con la presión irregular de la mano.
      float borde=1.-mira,mano=.75+.5*ruido(px*.045);
      tinta=max(tinta,smoothstep(.80,.93,borde)*mano);
      tinta=max(tinta,(smoothstep(.62,.66,borde)-smoothstep(.68,.73,borde))*.35*mano);
      vec3 col=mix(papel(px),vec3(.135,.125,.12),clamp(tinta,0.,1.)*.93);
      gl_FragColor=vec4(col,1.);
    }`,
  malla:cabeza+linea+filoFirma+`
    uniform float densidad;
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V);
      float r=length(L.xz),a=atan(L.x,L.z)*.15915494,m=0.;
      #if FORMA==0
        m=max(raya(a*60.,.55*densidad),raya(L.y*8.8,.55*densidad));
        m=max(m*.72,filo(vUv2,.7*densidad));
      #elif FORMA==1
        float plano=smoothstep(.45,.75,abs(n.y));
        m=max(raya(a*60.,.5*densidad),mix(raya(L.y*26.,.5*densidad),raya(r*13.,.5*densidad),step(.5,plano)))*.8;
      #elif FORMA==4
        m=max(raya(L.x*19.,.5*densidad),max(raya(L.z*19.,.5*densidad),raya(L.y*34.,.5*densidad)))*.85;
      #elif FORMA==2
        m=max(raya(atan(L.y,L.x)*7.6394,.55*densidad),raya(length(L.xy)*9.,.55*densidad))*.85;
      #else
        m=max(raya(atan(L.y,L.x)*7.6394,.55*densidad),raya(L.z*9.,.55*densidad))*.85;
      #endif
      float borde=pow(1.-abs(dot(n,v)),3.);
      vec3 col=vec3(.022,.022,.025)+vec3(.96,.955,.93)*m*(.62+.38*max(0.,dot(n,v)))+vec3(.5)*borde*.5;
      gl_FragColor=vec4(min(col,1.),1.);
    }`,
  material:cabeza+`
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V);
      float cielo=.5+.5*n.y,frente=max(0.,dot(n,v)),borde=pow(1.-frente,4.);
      vec3 c;
      #if FORMA==0
        c=texture2D(mapa,vUv2).rgb;c=mix(c,c*c*(3.-2.*c),.25);
        c*=.62+.40*frente+.10*cielo;c+=vec3(.16)*borde;
      #elif FORMA==1 || FORMA==4
        float banda=.5+.5*sin(n.y*5.2+n.x*2.1+1.1);
        c=mix(vec3(.30,.305,.315),vec3(.80,.81,.82),banda*.72+.18*cielo);c+=vec3(.18)*borde;
      #else
        c=texture2D(mapa,vUv2).rgb*(.70+.36*frente+.1*cielo);
      #endif
      gl_FragColor=vec4(min(c,1.),1.);
    }`
};
// El agua conserva su propio vértice (la deformación del golpe). Solo cambia la tinta.
const agua={
  boceto:ruido+lapiz+`
    varying vec3 W,norm,rest;varying float thickness;
    void main(){
      vec3 n=normalize(norm),v=normalize(cameraPosition-W);
      vec2 px=gl_FragCoord.xy/densidad;
      float tinta=0.;
      #ifdef BEADS
        float r=length(rest.xy);if(r>1.)discard;
        tinta=smoothstep(.66,.8,r)*.9+.25*smoothstep(.2,.9,dot(rest.xy,vec2(.6,-.8)));
      #else
        float borde=1.-abs(dot(n,v));
        float onda=n.y*3.4+n.x*2.2+.5*ruido(rest.xy*4.);
        float w=fwidth(onda),d=abs(fract(onda)-.5);
        tinta=smoothstep(.74,.9,borde)*.95;
        tinta=max(tinta,(1.-smoothstep(w*.5,w*1.7,d))*(1.-smoothstep(.12,.5,w))*.6);
        tinta=max(tinta,.13*smoothstep(.1,.9,borde));
      #endif
      tinta*=.70+.42*ruido(px*.6);
      if(tinta<.03)discard;
      gl_FragColor=vec4(vec3(.15,.145,.15),clamp(tinta,0.,1.)*.92);
    }`,
  malla:linea+`
    uniform float densidad;
    varying vec3 W,norm,rest;varying float thickness;
    void main(){
      vec3 n=normalize(norm),v=normalize(cameraPosition-W);
      float m;
      #ifdef BEADS
        float r=length(rest.xy);if(r>1.)discard;
        m=smoothstep(.7,.9,r)*.75;
      #else
        m=max(raya(rest.x*13.,.45*densidad),max(raya(rest.y*13.,.45*densidad),raya(rest.z*13.,.45*densidad)))*.62;
        m=max(m,pow(1.-abs(dot(n,v)),3.)*.42);
      #endif
      if(m<.03)discard;
      gl_FragColor=vec4(vec3(.80,.88,.95),m);
    }`,
  material:`
    varying vec3 W,norm,rest;varying float thickness;
    void main(){
      vec3 n=normalize(norm),v=normalize(cameraPosition-W);
      float a,b=1.-abs(dot(n,v));
      #ifdef BEADS
        float r=length(rest.xy);if(r>1.)discard;
        a=.28+.5*smoothstep(.5,1.,r);
      #else
        a=.20+.62*pow(b,1.8);
      #endif
      vec3 c=mix(vec3(.50,.62,.70),vec3(.88,.94,.97),smoothstep(-.2,.9,n.y)*.6+.4*b);
      gl_FragColor=vec4(c,a);
    }`
};
const fondos={
  boceto:ruido+lapiz+`
    uniform vec2 centro;uniform vec2 lado;
    float guia(float d,float px){return 1.-smoothstep(px*.4,px*1.5,abs(d));}
    void main(){
      vec2 px=gl_FragCoord.xy/densidad;
      vec3 c=papel(px);
      // Ejes y elipses de construcción, muy suaves.
      vec2 q=px-centro*lado;float h=lado.y,g=0.;
      mat2 m=mat2(.9405,-.3398,.3398,.9405);vec2 e=m*q;
      g=max(g,guia(e.x,1.)*step(abs(e.y),h*.56));
      g=max(g,guia(e.y,1.)*step(abs(e.x),h*.40)*.7);
      g=max(g,guia(e.x-h*.205,1.)*step(abs(e.y),h*.5)*.6);
      g=max(g,guia(e.x+h*.205,1.)*step(abs(e.y),h*.5)*.6);
      g=max(g,guia(length(q)-h*.47,1.)*.5);
      float mano=.45+.75*ruido(px*.03);
      c=mix(c,vec3(.34,.33,.32),g*.30*mano);
      float vin=length((gl_FragCoord.xy/densidad/lado-.5)*vec2(1.1,1.2));
      c*=1.-.13*smoothstep(.35,.95,vin);
      gl_FragColor=vec4(c,1.);
    }`,
  malla:linea+`
    uniform float densidad;uniform vec2 centro;uniform vec2 lado;
    void main(){
      vec2 q=(gl_FragCoord.xy/densidad-centro*lado)/lado.y;
      float g=max(raya(q.x*14.,.5*densidad),raya(q.y*14.,.5*densidad));
      float cae=1.-smoothstep(.25,.95,length(q));
      gl_FragColor=vec4(vec3(.014,.014,.016)+vec3(.105)*g*cae,1.);
    }`,
  material:ruido+`
    uniform float densidad;uniform vec2 centro;uniform vec2 lado;
    void main(){
      vec2 q=(gl_FragCoord.xy/densidad-centro*lado)/lado.y;
      float d=length(q*vec2(.8,1.));
      vec3 c=mix(vec3(.235,.235,.245),vec3(.085,.085,.09),smoothstep(.1,1.05,d));
      c+=(azar(gl_FragCoord.xy)-.5)/200.;
      gl_FragColor=vec4(c,1.);
    }`
};

export function crearPasadas(escena){
  const {scene,camera,can,fruit,light}=escena,u=light.uniforms;
  const comunes={keyDir:u.keyDir,densidad:{value:1},centro:{value:new T.Vector2(.5,.5)},lado:{value:new T.Vector2(1,1)}};
  const cambios=[];   // {malla, boceto, malla, material}
  const nada=null;
  const formaDe=nombre=>nombre==='cuerpo'?0:['anilla','remache'].includes(nombre)?4:1;
  const solido=(malla,forma,aLocal,mapa)=>{
    const o={m:malla};
    for(const tipo in fragmentos)o[tipo]=new T.ShaderMaterial({
      defines:{FORMA:tipo==='boceto'&&forma===4?1:forma,...(mapa?{CON_MAPA:1}:{})},
      uniforms:{...comunes,aLocal,mapa:{value:mapa||null}},
      vertexShader:vSolido,fragmentShader:fragmentos[tipo],side:T.DoubleSide
    });
    cambios.push(o);
  };
  for(const m of can.children){
    if(!m.isMesh)continue;
    if(m.name==='rocio_tapa'){cambios.push({m,boceto:nada,malla:nada,material:nada});continue}
    if(!m.name){cambios.push({m,boceto:nada,malla:nada,material:m.material});continue}   // condensación
    solido(m,formaDe(m.name),u.toCan,m.name==='cuerpo'?m.material.map:null);
  }
  for(const m of fruit.children){
    if(m.name==='jugo'){cambios.push({m,boceto:nada,malla:nada,material:nada});continue}
    solido(m,m.name==='cascara'?3:2,u.toWedge,m.material.map);
  }
  for(const m of escena.cascada.group.children){
    if(m.isPoints){cambios.push({m,boceto:nada,malla:nada,material:nada});continue}
    const o={m},base=m.material;
    for(const tipo in agua)o[tipo]=new T.ShaderMaterial({
      defines:{...base.defines},uniforms:Object.assign({},base.uniforms,{densidad:comunes.densidad}),
      vertexShader:base.vertexShader,fragmentShader:agua[tipo],transparent:true,depthWrite:false,side:T.DoubleSide
    });
    cambios.push(o);
  }
  // Fondo, grano y barrido de luz son parte de la iluminación.
  for(const m of scene.children)if(m.isMesh)cambios.push({m,boceto:nada,malla:nada,material:nada});

  const plano=new T.Mesh(new T.PlaneGeometry(2,2));plano.frustumCulled=false;
  const escenaFondo=new T.Scene();escenaFondo.add(plano);
  const papeles={};
  for(const tipo in fondos)papeles[tipo]=new T.ShaderMaterial({uniforms:comunes,depthTest:false,depthWrite:false,
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fondos[tipo]});

  function dibujar(renderer,tipo){
    const previos=[];
    for(const o of cambios){
      previos.push([o.m,o.m.material,o.m.visible]);
      if(o[tipo])o.m.material=o[tipo];else o.m.visible=false;
    }
    plano.material=papeles[tipo];
    renderer.render(escenaFondo,camera);
    renderer.render(scene,camera);
    for(const [m,mat,ver] of previos){m.material=mat;m.visible=ver}
  }
  // Compila todo por adelantado para que el cierre no se trabe la primera vez.
  function preparar(renderer){
    for(const tipo of ['boceto','malla','material']){
      const previos=cambios.map(o=>[o.m,o.m.material]);
      for(const o of cambios)if(o[tipo])o.m.material=o[tipo];
      plano.material=papeles[tipo];
      renderer.compile(scene,camera);renderer.compile(escenaFondo,camera);
      for(const [m,mat] of previos)m.material=mat;
    }
  }
  // cortes [a,b,c] en fracción del ancho: [0,a] boceto, [a,b] malla, [b,c] material, [c,1] luz.
  function pintar(renderer,[a,b,c],centro,H){
    const lienzo=renderer.domElement,cw=lienzo.width,ch=lienzo.height,d=ch/H;
    comunes.densidad.value=d;comunes.lado.value.set(cw/d,H);comunes.centro.value.set(centro[0],1-centro[1]);
    const auto=renderer.autoClear;
    renderer.autoClear=false;
    renderer.setScissorTest(true);
    // La luz va primero: el agua copia de ahí lo que refracta.
    for(const [tipo,x0,x1] of [['luz',c,1],['boceto',0,a],['malla',a,b],['material',b,c]]){
      const p=Math.round(x0*cw),q=Math.round(x1*cw);
      if(q-p<1)continue;
      renderer.setScissor(p,0,q-p,ch);
      renderer.clear();
      if(tipo==='luz')renderer.render(scene,camera);else dibujar(renderer,tipo);
    }
    renderer.setScissorTest(false);
    renderer.autoClear=auto;
  }
  return {pintar,preparar};
}
