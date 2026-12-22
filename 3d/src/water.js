import * as T from 'three';

// Only the entrance changes. The base displaces a low wave first, followed
// by the two taller jets. The last tangent matches the original motion.
const entry=/* glsl */`
  uniform mat4 rim;
  uniform float launch;
  vec3 fromRim(vec3 target,vec3 site){
    vec2 radial=site.xz+vec2(0.,.32);
    vec2 dir=radial/max(.14,length(radial));
    float delay=.037*(1.+dir.x)+.075*smoothstep(-1.44,1.6,site.y);
    float age=max(0.,(launch-delay)/(1.-delay));
    // A pressure pulse with zero speed and acceleration at both ends.
    // The lip travels outwards before the taller jets are fully open.
    float u=age+.44*age*(1.-age);
    float wave=64.*pow(u*(1.-u),3.);
    float r=.88+.054*length(radial)+wave*(.32+.09*sin(site.x*2.3+site.z));
    float lift=.027*(site.y+1.7)+wave*(.22+.065*sin(site.x*3.6-site.z));
    float unfold=1.-(1.+3.*age)*pow(1.-age,3.);
    vec3 origin=(rim*vec4(dir.x*r,lift,dir.y*r,1.)).xyz;
    return mix(origin,target,unfold);
  }
`;

// Identical surface positions and normals for the optical and lighting passes.
const deformWater=/* glsl */`
    // Curl and spread the crest as it travels outwards. The smooth
    // deformation is shared by both sides of the closed surface.
    float t=phase;
    float h=smoothstep(-2.15,1.65,p.y);
    float wave=dot(p,vec3(3.2,2.1,1.6))-.62*clock+5.4*t;
    float ripple=dot(p,vec3(5.3,-6.1,2.8))+.87*clock-6.3*t;
    float flight=t*(.68+.28*sin(rest.x*2.26+rest.y*1.31));
    // The near lip rolls towards the lens as the can breaks the surface.
    // Leave the two high plumes behind the products.
    float front=smoothstep(.54,1.26,p.z)*(1.-smoothstep(-1.68,-.46,p.y));
    float crest=.94+.22*sin(wave)+.13*cos(ripple);
    vec3 lift=vec3(-.18*t,.28+.3*t,.6);
    p+=lift*front*crest;
    n-=front*dot(n,lift)*(.22*cos(wave)*vec3(3.2,2.1,1.6)-.13*sin(ripple)*vec3(5.3,-6.1,2.8));
    p.x+=.35*p.x*h*flight+.065*sin(wave)+.014*cos(ripple);
    p.y+=h*t*(.91-2.51*t)+.048*sin(.6*wave+t)+.019*sin(ripple);
    p.y+=flight*h*.48*sin(rest.x*2.7-rest.y);
    p.z+=.46*h*t+.071*cos(wave)+.02*sin(ripple);
    n=normalize(n-vec3(3.2,2.1,1.6)*dot(n,vec3(.065*cos(wave),.029*cos(.6*wave+t),-.071*sin(wave))));
    if(launch<1.)p=fromRim(p,rest);
`;

// Gather the light concentrated by the moving splash on an unwrapped can.
// Trace one sample per three vertices to the cylinder, instead of rasterizing
// the full water mesh from both lights. Red and green store the two strips.
export function caustics(water,group,uniforms,splashLight,initialRenderer){
  const size=256, target=new T.WebGLRenderTarget(size,size,{depthBuffer:false});
  const geometry=new T.BufferGeometry();
  for(const name of ['position','normal'])geometry.setAttribute(name,water.getAttribute(name));
  const indices=new Uint32Array(Math.floor(water.attributes.position.count/3));
  for(let i=0;i<indices.length;i++)indices[i]=3*i;
  geometry.setIndex(new T.BufferAttribute(indices,1));
  const material=new T.ShaderMaterial({
    uniforms:{clock:uniforms.clock,phase:uniforms.phase,rise:uniforms.rise,launch:uniforms.launch,rim:uniforms.rim,
      toCan:uniforms.toCan,flow:{value:group.matrix},flowNormal:{value:group.normalMatrix}},
    blending:T.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true,
    vertexShader:/* glsl */`
      uniform mat4 flow,toCan;
      uniform mat3 flowNormal;
      uniform float clock,phase,rise;
      ${entry}
      varying vec2 flux;
      void main(){
        vec3 p=position,n=normal,rest=p;
        ${deformWater}
        vec3 world=(flow*vec4(p,1.)).xyz;
        vec3 N=normalize(flowNormal*n);
        vec3 origin=(toCan*vec4(world,1.)).xyz;
        float side=smoothstep(-.54,.54,world.x);
        vec3 incident=normalize(vec3(-world.x*1.23,.14-.43*world.y,-.72-.49*world.z));
        vec3 ray=refract(incident,faceforward(N,incident,N),.75019);
        vec3 d=normalize(mat3(toCan)*ray);
        float a=max(.001,dot(d.xz,d.xz)),b=dot(d.xz,origin.xz);
        float c=dot(origin.xz,origin.xz)-1.;
        float disc=b*b-a*c;
        float depth=(-b-sqrt(max(0.,disc)))/a;
        float w=smoothstep(0.,.19,disc)*smoothstep(0.,.18,depth)*(1.-smoothstep(1.1,2.2,depth));
        w*=smoothstep(.08,.87,abs(dot(incident,N)));
        // Only unwrap rays that contribute light to the can.
        if(w<=0.){
          gl_Position=vec4(2.,2.,2.,1.);
          gl_PointSize=1.;
          flux=vec2(0.);
          return;
        }
        vec3 hit=origin+depth*d;
        flux=vec2(1.-side,side)*w*rise;
        gl_PointSize=5.8+clamp(depth,0.,2.)*1.6;
        gl_Position=vec4(atan(hit.x,hit.z)*.5,hit.y*.5,0.,1.);
      }`,
    fragmentShader:/* glsl */`
      varying vec2 flux;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(flux,0.,.087*exp(-4.2*dot(d,d)));
      }`
  });
  const scene=new T.Scene(),samples=new T.Points(geometry,material);
  samples.frustumCulled=false;
  scene.background=new T.Color(0);
  scene.add(samples);
  if(initialRenderer?.extensions.has('KHR_parallel_shader_compile')){
    // Warm the offscreen shader with the same output color space it uses on impact.
    const previous=initialRenderer.getRenderTarget();
    try{
      initialRenderer.setRenderTarget(target);
      initialRenderer.compile(scene,new T.Camera());
    }finally{
      initialRenderer.setRenderTarget(previous);
    }
  }
  return (renderer,camera)=>{
    if(!group.visible){splashLight.value=null;return}
    group.updateMatrix();
    group.normalMatrix.getNormalMatrix(group.matrix);
    const old=renderer.getRenderTarget();
    try{
      renderer.setRenderTarget(target);
      renderer.render(scene,camera);
      splashLight.value=target.texture;
    }finally{
      renderer.setRenderTarget(old);
    }
  };
}

// The can, wedge and condensation draw first. Capture those pixels once for
// refraction, without rendering the models or the depth buffer a second time.
export function waterOptics(group,uniforms){
  const size=new T.Vector2();
  const frame=uniforms.plate={value:null};
  uniforms.pixelSize={value:new T.Vector2()};
  let copied=false;
  const capture=renderer=>{
    if(copied)return;
    renderer.getDrawingBufferSize(size);
    const image=frame.value?.image;
    if(image?.width!==size.x||image?.height!==size.y){
      frame.value?.dispose();
      const tex=new T.FramebufferTexture(size.x,size.y);
      tex.minFilter=tex.magFilter=T.LinearFilter;
      frame.value=tex;
      uniforms.pixelSize.value.set(1/size.x,1/size.y);
    }
    renderer.copyFramebufferToTexture(frame.value);
    copied=true;
  };
  const material=kind=>new T.ShaderMaterial({
    defines:{[kind]:1},uniforms,
    transparent:true,depthWrite:kind==='SHEET',
    vertexShader:/* glsl */`
      uniform float clock,phase;
      ${entry}
      varying vec3 W,norm;
      varying vec3 rest;
      varying float thickness;
      #ifdef BEADS
        attribute vec4 flight;
        varying mat3 worldToBall;
      #else
        attribute float chord;
      #endif
      void main(){
        vec3 p=position,n=normal;
        rest=p;
        #ifdef SHEET
          ${deformWater}
          thickness=.001*chord/length(normalMatrix*n);
        #endif
        #ifdef BEADS
          mat3 basis=mat3(instanceMatrix);
          vec3 squared=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
          worldToBall=transpose(normalMatrix*mat3(basis[0]/squared.x,basis[1]/squared.y,basis[2]/squared.z));
          float t=phase+.037*sin(clock*.75+flight.w);
          p=(instanceMatrix*vec4(position.xy,.35,1.)).xyz;
          rest.z=.35;
          p+=flight.xyz*t;
          p.y-=3.95*t*t;
          if(launch<1.){
            vec3 offset=basis*rest;
            p=fromRim(p-offset,instanceMatrix[3].xyz)+offset*smoothstep(.035,.64,launch);
          }
          thickness=sqrt(squared.x)*2.;
        #endif
        vec4 world=modelMatrix*vec4(p,1.);
        W=world.xyz;
        norm=normalize(normalMatrix*n);
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:/* glsl */`
      varying vec3 W,norm;
      varying vec3 rest;
      varying float thickness;
      uniform sampler2D plate;
      uniform float rise,clock,phase;
      uniform mat4 toCan,toWedge;
      uniform vec3 keyDir;
      uniform float wedgeLight;
      uniform vec2 pixelSize;
      #ifdef BEADS
        varying mat3 worldToBall;
      #endif
      float band(float x,float width){
        // Integrate the thin highlights over the pixel footprint. Unfiltered
        // reflections on a small moving bead otherwise flash on and off.
        float blur=min(.19,.32*fwidth(x));
        float variance=width*width+blur*blur;
        return width*inversesqrt(variance)*exp(-x*x/variance);
      }
      // Trace against soft proxies of the products, including their hidden
      // sides. The two components are coverage of the can and of the wedge.
      vec2 products(vec3 c,vec3 f,vec3 d,float softness){
        vec3 l=mat3(toCan)*d;
        float t=max(0.,-dot(l.xz,c.xz)/max(.001,dot(l.xz,l.xz)));
        float h=clamp(c.y+t*l.y,-1.47,1.47);
        t=max(0.,(h*l.y-dot(l,c))/dot(l,l));
        vec3 a=c+t*l;
        float can=max(length(a.xz)-1.,abs(a.y)-1.78);
        vec3 k=mat3(toWedge)*d;
        float u=max(0.,-dot(k,f+vec3(0.,.3,.3))/dot(k,k));
        vec3 b=f+u*k;
        float fruit=max(length(b)-1.,max(b.z,b.y));
        vec2 blur=.045+softness*vec2(t,u);
        vec2 hit=1.-smoothstep(-blur,blur,vec2(can,fruit));
        return hit*vec2(1.,wedgeLight);
      }
      void main(){
        vec3 n=normalize(norm),v=normalize(cameraPosition-W);
        float curvature=1.;
        #ifdef BEADS
          // Intersect the camera ray with the ellipsoid in normalized space.
          // The gradient at the near root gives a smooth, un-faceted glint.
          vec3 eye=normalize(worldToBall*v);
          vec3 closest=rest-dot(eye,rest)*eye;
          float radius=length(closest);
          float aa=clamp(.44*fwidth(radius),.012,.34);
          float silhouette=1.-smoothstep(1.-aa,1.+aa,radius);
          vec3 hit=closest+eye*sqrt(max(0.,1.-dot(closest,closest)));
          n=normalize(transpose(worldToBall)*hit);
        #endif
        #ifdef SHEET
          vec3 q=rest*vec3(42.,49.,46.);
          vec3 ripple=sin(q+1.9*sin(q.yzx*.83+clock*.65)+phase*3.1);
          vec3 micro=cos(2.24*q.zxy+1.83*ripple+clock*.52);
          n=normalize(n+.07*ripple+.027*micro);
          curvature=clamp(.15+thickness*4.+.11*ripple.x+.043*micro.z,.15,.94);
        #endif
        float nv=clamp(dot(n,v),0.,1.);
        float fres=.0204+.9796*pow(1.-nv,5.);
        // Include the return from the back face of the water film.
        fres=2.*fres/(1.+fres);
        vec3 r=reflect(-v,n);
        vec3 inside=refract(-v,n,.75019);
        // An almost parallel exit face for stretched sheets, a spherical
        // chord for droplets. Apply Snell's law separately at each surface.
        vec3 back=normalize(mix(n,-reflect(n,inside),curvature));
        vec3 ray=refract(inside,back,1.333);
        vec2 uv=gl_FragCoord.xy*pixelSize;
        vec2 scale=vec2(pixelSize.x/pixelSize.y,1.);
        vec2 bend=ray.xy+v.xy;
        vec3 behind=texture2D(plate,uv).rgb;
        float distanceToExit=thickness/max(.67,-dot(inside,n));
        vec3 through=texture2D(plate,uv+scale*bend*(.019+distanceToExit)).rgb;
        vec3 c=(toCan*vec4(W,1.)).xyz,f=(toWedge*vec4(W,1.)).xyz;
        vec2 shade=products(c,f,keyDir,.39);
        vec2 mirror=products(c,f,r,.098);
        float key=1.-.94*max(shade.x,shade.y);
        float open=1.-max(mirror.x,mirror.y);
        vec3 paint=vec3(.88,.009,.004)*mirror.x+vec3(1.,.24,.034)*mirror.y;
        float side=smoothstep(-1.3,1.5,W.x);
        vec3 cold=vec3(.49,.74,1.),warm=vec3(1.,.62,.47);
        vec3 tint=mix(cold,warm,side);
        // The rear strip is visible through drops as well as in reflection.
        // Work in approximately linear light, with the display-referred
        // background and highlights converted only at the two boundaries.
        float lamp=ray.x+.17*ray.y+.09*W.x;
        float lit=mix(band(lamp+.59,.052),band(lamp-.56,.047),side);
        float pool=band(ray.y-.48,.075)*band(ray.x,.51);
        vec3 trans=mix(behind*behind,through*through,.8)*exp(-distanceToExit*vec3(1.52,.7,.35));
        trans+=tint*(lit*.19+.27*pool)*(.46+.54*key);
        trans+=vec3(.001,.002,.003)*(.61+.45*key);
        #ifdef SHEET
          // Some of the low strip reaches the lens through the curved back
          // surface, even where the plate behind the water is almost black.
          float lip=smoothstep(-.26,1.17,W.z)*smoothstep(-.37,1.46,-W.y);
          float under=band(ray.y+.23-.24*ray.x,.22);
          float air=smoothstep(.56,1.38,micro.x*.49+ripple.z*.31+ripple.y*.6);
          vec3 returnLight=mix(vec3(.47,.76,1.),vec3(1.,.66,.4),side);
          trans+=returnLight*(.028*under+.078*air)*(.12+.88*lip)*(.4+.6*key);
        #endif
        float card=r.x+.12*r.y+.13*W.x;
        float pin=band(1.-dot(r,keyDir),.026);
        float left=band(card+.84,.11)*smoothstep(-.48,.24,-r.z);
        float right=band(card-.94,.067)*smoothstep(-.46,.29,-r.z);
        float top=band(r.y-.84,.11)*band(r.x,.64);
        float bottom=band(r.y+.69+.14*r.x,.044);
        float rim=band(abs(r.x+.07*r.z+.14*r.y)-.84,.035);
        vec3 light=vec3(1.,.94,.84)*(37.*pin+3.5*top)*key;
        light+=open*(cold*(3.2*left+3.1*bottom)+warm*6.*right);
        light+=vec3(.9,.97,1.)*(.12+.88*open)*9.5*rim;
        light+=paint*1.41+vec3(.009,.017,.026);
        vec3 water=sqrt(trans*(1.-fres)+light*fres);
        // Roll off the reflected panels before the display clips to white.
        vec3 peak=max(water-.79,0.);
        water-=peak*peak/(peak+.25);
        #ifdef BEADS
          // The nearest droplets spread their bright edges out of focus.
          // Blend into the actual sheet underneath instead of cutting holes.
          float defocus=smoothstep(1.19,2.53,W.z);
          float footprint=.54+.46*smoothstep(0.,.056,thickness);
          float coverage=silhouette*footprint*mix(1.,.63*smoothstep(.04,.48,nv),defocus);
          gl_FragColor=vec4(water,coverage*rise);
        #else
          gl_FragColor=vec4(mix(behind,water,rise),1.);
        #endif
      }`
  });

  return {
    sheet:material('SHEET'),bead:material('BEADS'),
    link(){for(const mesh of group.children)mesh.onBeforeRender=capture},
    begin(){copied=false}
  };
}

// A single depth-tested draw for secondary spray. Out-of-focus droplets
// spread the same light over a wider disc as they travel towards the lens.
export function fineSpray(spawn,rand,uniforms,water){
  const position=[],motion=[];
  for(let i=0;i<spawn.length*2;i++){
    const {pt,d}=spawn[i%spawn.length];
    const near=rand()<.073,spread=near ? .53 : .24;
    position.push(pt.x+(rand()-.5)*spread,pt.y+(rand()-.5)*spread,
      near ? 2.45+rand()*1.4 : pt.z-1.92*rand());
    motion.push(d.x*.44+(rand()-.5)*1.1,d.y*.65+rand()*1.6,rand(),rand());
  }
  // Fine air entrained just under the crests, sampled from the same mesh.
  const vertices=water.getAttribute('position');
  for(let i=0;i<3600;i++){
    const k=Math.floor(rand()*vertices.count);
    position.push(vertices.getX(k),vertices.getY(k),vertices.getZ(k));
    motion.push(0.,0.,-rand(),rand());
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
  geo.setAttribute('motion',new T.Float32BufferAttribute(motion,4));
  const mat=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float phase,clock;
      ${entry}
      uniform vec2 pixelSize;
      attribute vec4 motion;
      varying vec4 tint;
      varying float blur;
      vec3 surface(vec3 rest){
        vec3 p=rest,n=vec3(0.,1.,0.);
        ${deformWater}
        return p;
      }
      void main(){
        float t=phase+.046*sin(motion.w*6.28+.76*clock);
        vec3 p=position;
        p.xy+=t*(motion.xy+.39*p.xy);
        p.y-=3.6*t*t;
        p.z+=t*(motion.z+.4);
        bool foam=motion.z<0.;
        if(foam){
          p=surface(position);
          p.z+=.022;
        }else if(launch<1.)p=fromRim(p,position);
        vec4 pos=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*pos;
        float depth=abs(pos.z+10.6);
        blur=smoothstep(.48,3.3,depth);
        float radius=.003+.008*motion.w+.052*blur*max(0.,motion.z*motion.z*motion.z);
        if(foam){
          blur=0.;
          radius=.006+.022*motion.w*motion.w;
        }
        float size=radius*projectionMatrix[1][1]/(-pos.z*pixelSize.y);
        gl_PointSize=max(1.,size);
        vec3 cool=vec3(.64,.83,1.),warm=vec3(1.,.42,.19);
        vec3 color=mix(cool,warm,smoothstep(-1.5,2.,p.x));
        float a=(.15+.79*motion.z)*min(1.,size*size)/(1.+6.*blur);
        if(foam)a=(.18-.64*motion.z)*min(1.,size*size);
        if(launch<1.)a*=smoothstep(.035,.51,launch);
        tint=vec4(mix(color,vec3(1.),motion.w*.56),a);
      }`,
    fragmentShader:`
      uniform float rise;
      varying vec4 tint;
      varying float blur;
      void main(){
        float r=length(gl_PointCoord*2.-1.);
        float disk=1.-smoothstep(.43,1.,r);
        float sparkle=exp(-5.*r*r);
        gl_FragColor=vec4(tint.rgb,tint.a*rise*mix(sparkle,disk,blur));
      }`
  });
  const spray=new T.Points(geo,mat);
  spray.frustumCulled=false;
  spray.renderOrder=3;
  return spray;
}
