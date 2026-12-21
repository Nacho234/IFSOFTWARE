import * as T from 'three';

// Sample the resolved, antialiased image of the watch after the exposure
// and filmic mapping. Keep the background separate from its reflections.
const vertexShader=`
  varying vec2 st;
  void main(){
    st=position.xy*.5+.5;
    gl_Position=vec4(position.xy,0.,1.);
  }
`;
// La esfera anterior y la nueva comparten el mismo eje durante el reflejo.
// Se conserva el último fotograma de producto, sin repetir el render 3D.
const sampleProduct=`
  uniform sampler2D product;
  uniform sampler2D outgoing;
  uniform vec2 shift;
  uniform vec4 sweep;
  vec4 sampleProduct(vec2 uv){
    vec4 nextPixel=texture2D(product,uv);
    if(sweep.w>=1.)return nextPixel;
    vec4 prior=texture2D(outgoing,uv-shift);
    float d=sweep.z-dot(uv-.5,sweep.xy);
    float blend=smoothstep(-.235,.235,d);
    vec4 color=mix(prior,nextPixel,blend);
    float returnLight=.105*exp2(-d*d*105.)+.054*exp2(-d*d*13.);
    color.rgb+=vec3(.93,.97,1.)*returnLight*max(vec3(0.),vec3(color.a)-color.rgb);
    return color;
  }
`;
const reducePass=`
  varying vec2 st;
  ${sampleProduct}
  uniform vec2 pitch;
  vec2 measure(vec2 uv) {
    vec4 c=sampleProduct(uv);
    float l=dot(c.rgb,vec3(.26,.63,.11));
    // Separate point-like returns from broad highlights on a white dial.
    float peak=smoothstep(.79,.998,l);
    return vec2(c.a,peak*peak);
  }
  void main(){
    vec2 o=pitch*1.02;
    vec2 mask=.25*(measure(st+o)+measure(st-o)+measure(st+vec2(o.x,-o.y))+measure(st+vec2(-o.x,o.y)));
    gl_FragColor=vec4(mask,0.,1.);
  }
`;
const finalPass=`
  varying vec2 st;
  ${sampleProduct}
  uniform sampler2D levels;
  uniform vec2 pitch;
  uniform vec3 spectral;
  uniform vec2 pupil;
  uniform vec2 tilt;
  uniform vec2 anchor;
  uniform vec2 action;
  uniform vec4 path;
  uniform vec2 size;
  uniform float printGrain;

  const float tau=6.28318530718;
  const vec3 pearl=vec3(.93,.974,1.);
  float sat(float x){return clamp(x,0.,1.);}
  float radial(float x,float radius){x/=radius;return exp2(-x*x);}
  float line(float x,float w,float pixel){
    return (1.-smoothstep(max(0.,w-.68*pixel),w+.68*pixel,abs(x)))*min(1.,w/pixel*1.62);
  }
  // Neutral negative grain, in display pixels. Keep the pattern fixed between
  // frames so the static areas never shimmer when the watch is at rest.
  uniform vec2 sensorPitch;
  float grainAt(vec2 p){
    vec3 q=fract(vec3(p.x,p.y,p.x)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z)-.5;
  }
  float silver(vec2 xy){
    vec2 p=xy*sensorPitch;
    float fine=grainAt(floor(p*1.17));
    float dust=grainAt(floor(p*.754+17.932));
    float cluster=grainAt(floor(p*.463+43.12));
    return fine+.64*dust+.29*cluster;
  }
  mat2 rot(float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c);}
  vec2 unitAngle(float angle){return vec2(cos(angle),sin(angle));}
  float spec(float x,float n){return pow(max(x,0.),n);}
  // Collimated light grazing a set of lathe-cut arcs. Width and pitch vary
  // across the arcs, gently opening up on the far side as the watch turns.
  vec3 caustic(vec2 v,float phase,float direction,float time,float px,vec3 ice,float impulse){
    float r=length(v);
    if(r>1.15||r<.265)return vec3(0.);
    vec2 n=v/max(r,.0001);
    float facing=dot(n,unitAngle(phase));
    float trailing=dot(n,unitAngle(phase+direction*.74));
    float turn=dot(n,unitAngle(time*.38+direction*.6));
    float kink=dot(n,unitAngle(time*.67-1.47));
    float d=r-(.694+.056*turn+.029*turn*kink+.05*impulse);
    float band=.026+.066*(.5-.5*trailing)+.041*impulse;
    float light=spec(facing,9.)+.53*spec(-facing,10.);
    float trail=spec(trailing,2.6)+.44*spec(-trailing,5.);
    float blade=line(d,.0014,px)*(.08+.23*trail+.51*light);
    float returnLine=line(d+band*.42,.00086,px)*(.035+.14*trail+.21*light);
    float edge=radial(d,.013)*(.045*trail+.14*light);
    float fan=radial(d-band*.26,band*.51)*(.027*trail+.083*light);
    float x=d/band;
    float filaments=0.;
    if(abs(x)<1.6){
      for(int i=1;i<=8;i++){
        float u=float(i)/8.;
        float bend=u*u*(.7+.32*turn)+u*.14;
        float fall=(1.-u)*(.4+.6*cos(3.25*u+time*.12));
        filaments+=line(d-bend*band,.00095,px)*(.066+.045*fall)*(1.-u*.83);
      }
      filaments*=trail+.75*light;
    }
    float hot=spec(facing,68.)+.72*spec(-facing,103.);
    float tight=radial(d,.0053)*hot*.52;
    float flare=radial(d,.058)*hot*.088;
    return mix(spectral,ice,.24)*(fan+edge+filaments+flare)+ice*(blade+returnLine+tight)+pearl*(.62*tight);
  }

  // Small, alternating polished facets evoke a fluted bezel. The changing
  // illumination crosses the markings, the markings themselves turn slowly.
  vec3 milledScale(vec2 p,float t,float target,float px,vec3 metal,float impulse){
    float r=length(p);
    if(r<.715||r>.995)return vec3(0.);
    vec2 n=p/r;
    float a=atan(p.y,p.x);
    float index=(a+t)/tau;
    float k=fract(index*120.+.5)-.5;
    float major=1.-smoothstep(.01,.08,abs(fract(index*12.+.5)-.5));
    float minor=1.-smoothstep(.01,.19,abs(fract(index*60.+.5)-.5));
    float distance=r-.854;
    float reach=.008+.012*minor+.022*major;
    float stripe=line(k*.0447,.00118+.0005*major,px);
    float ring=smoothstep(-reach-px,-reach+px,distance)*(1.-smoothstep(.002,.002+px,distance));
    float f=dot(n,unitAngle(target));
    float sweep=spec(f,17.)+.79*spec(-f,33.);
    float farEdge=spec(dot(n,unitAngle(target+1.6)),6.);
    float brushed=radial(distance+.011,.015)*(.018+.033*sweep);
    float li=stripe*ring*(.105+.068*minor+.09*major+.425*sweep+.13*farEdge);
    float outer=line(distance-.013,.00076,px)*(.055+.25*sweep);
    float accent=line(distance-.018,.00112,px)*(.37*spec(f,11.)+.24*spec(-f,14.));
    return metal*(li+brushed+outer+accent)*(.8+.26*impulse);
  }

  vec4 sharpSample(vec2 uv){return sampleProduct(uv);}
  // Soft rolloff beyond the focus plane. Labels and the crystal stay sharp.
  vec4 focus(vec4 mainSample,float radius){
    if(radius<.16||mainSample.a<.23)return mainSample;
    vec2 d=radius*pitch;
    vec2 u=d*vec2(.866,.5),v=d*vec2(-.866,.5),w=d*vec2(0.,1.);
    vec4 softened=(mainSample*2.+sharpSample(st+u)+sharpSample(st-u)+sharpSample(st+v)+sharpSample(st-v)+sharpSample(st+w)+sharpSample(st-w))*.125;
    return mix(mainSample,softened,smoothstep(.16,.97,radius));
  }
  void main(){
    float Tm=action.x, motion=action.y;
    float phase=path.x;
    float px=2./min(size.x,size.y);
    vec2 uv=(st-.5)*size*px;
    vec2 axis=unitAngle(phase);
    vec2 n=uv/max(length(uv),.0001);
    float energy=dot(n,axis);
    vec3 ice=mix(spectral,pearl,.51);
    vec3 metal=mix(spectral,pearl,.79);
    float power=path.y;
    // Roll off the entire halo radially, then feather each edge independently.
    // Straight viewport edges must never become part of a reflection.
    vec2 inset=min(st,1.-st);
    float edge=(1.-smoothstep(.79,1.13,length(uv)))
      *smoothstep(.005,.15,inset.x)*smoothstep(.005,.105,inset.y);
    // Derive reflections from the silhouette of the active watch.
    float base=max(0.,log2(min(size.x,size.y)/520.));
    vec2 offset=axis*(.013+.011*power)*min(size.x,size.y)*pitch;
    vec4 lo=textureLod(levels,st,base+.65);
    vec4 mid=textureLod(levels,st-offset*.46,base+1.9);
    vec4 raw=sharpSample(st);
    float radialDepth=length(uv-anchor);
    float blur=smoothstep(.55,.995,radialDepth)*min(1.53,.00165*min(size.x,size.y));
    vec4 body=focus(raw,blur);
    float rim=(.38+spec(energy,3.)+.49*spec(-energy,5.))*(.73+.57*power);
    float opacity=clamp(body.a,0.,1.);

    // Fully covered fragments and the zero-weight border contribute no
    // background. Keep all fractional coverage, including the entire sweep.
    vec3 back=vec3(0.);
    if(opacity<1.&&edge>0.){
      float spin=path.z;
      float spread=path.w;
      vec2 center=(anchor*.19+pupil*.092);
      vec2 v=uv-center;
      // The scales behind the dial and the inner caustics have separate axes.
      vec2 dial=rot(-.27-.13*tilt.y)*v;
      dial.x*=1.035-.075*tilt.x;
      dial.y*=1.012+.048*tilt.y;
      dial*=1.-.057*spread;
      vec2 plate=rot(.39+tilt.x*.3)*(v-.069*pupil);
      plate.y*=1.13-.114*tilt.y+.043*sin(Tm*.59);
      plate.x*=.983+.061*tilt.x;
      float angular=phase+.57;
      vec3 orbit=caustic(plate,angular,1.,Tm,px,ice,spread);
      vec2 rear=rot(-.61-.28*tilt.y)*(v+.043*pupil);
      rear.x*=1.14+.064*cos(Tm*.55);rear.y*=.901+.056*tilt.x;
      orbit+=.52*caustic(rear,1.68-.68*spin,-1.,Tm+.96,px,metal,spread*.41);
      orbit+=milledScale(dial,.033*Tm+.135*tilt.x+.26*spread,phase,px,metal,spread);
      back=orbit*(1.14+.46*power+.51*spread);
      // A tightly spaced reflection opens and contracts as the case rolls.
      // It is intentionally limited to two grazing arcs rather than a disc.
      float rr=length(plate);
      float sweepDot=dot(n,unitAngle(phase+.18));
      float brushedArc=spec(sweepDot,4.5)+.69*spec(-sweepDot,6.);
      float reed=.575+.038*sin(Tm*.81)+.038*dot(n,pupil)+.14*spread;
      float sheen=radial(rr-reed,.062+.027*motion)*brushedArc;
      float whiteHot=radial(rr-reed,.019)*spec(sweepDot,22.);
      float groove=.5+.5*cos((rr-reed)*min(506.,3.1/px)+3.1*dot(n,axis)-phase*4.);
      float foil=(.031+.095*groove)*sheen+.16*whiteHot;
      back+=mix(spectral,ice,.246)*foil*(1.+motion*.92);

      vec4 wide=textureLod(levels,st-offset,base+3.1);
      float spill=(.45*lo.r+.309*mid.r+.173*wide.r)*rim;
      back+=(spectral*.88+metal*.12)*spill;
      back+=ice*lo.g*.129+metal*mid.g*.081;
      float spot=radial(length(uv-.49*axis-center),.41)+.44*radial(length(uv+.51*axis),.36);
      back+=spectral*(.042+.031*power)*spot;
      back+=metal*.019*radial(length(uv-center),.78);
      back*=edge;
    }

    // Crystal highlight bloom follows bright pixels only. The small cool
    // edge bounce is strongest on the side facing the passing strip light.
    float rimDist=sat(1.-lo.r);
    float response=.035+.14*rim;
    vec3 rgb=body.rgb;
    float grey=dot(rgb,vec3(.254,.65,.096));
    rgb=mix(rgb,rgb*vec3(.983,.993,1.019),.62);
    rgb+=body.a*response*rimDist*ice*(1.-.68*grey);
    rgb+=metal*body.a*max(0.,lo.g-.76*mid.g)*.091;
    vec3 surface=rgb;
    if(opacity>.001){
      vec3 c=clamp(surface/opacity,vec3(0.),vec3(1.));
      float l=sat(dot(c,vec3(.2126,.7152,.0722)));
      // A thin neutral veil, less dense in deep blacks and on glints.
      // Keep colored bezels and dial printing intact.
      float halftone=4.*l*(1.-l);
      float veil=.030+.043*halftone;
      c=mix(c,vec3(.471,.473,.476),veil);
      c+=.09*(c-.50)*halftone;
      c+=vec3(1.,.955,.88)*(.045*lo.g+.023*mid.g)*(1.-l);
      float grain=silver(gl_FragCoord.xy)*printGrain*(.50+.50*halftone);
      surface=clamp(c+grain,vec3(0.),vec3(1.))*opacity;
    }
    // Premultiplied output over the site's charcoal gradient.
    float air=clamp(max(max(back.r,back.g),back.b)*1.15,0.,1.);
    gl_FragColor=vec4(surface+max(back,vec3(0.))*(1.-opacity),opacity+(1.-opacity)*air);
  }
`;
export function opticalStage(renderer){
  const root=new T.Scene(), camera=new T.Camera();
  const u={
    product:{value:null},outgoing:{value:null},levels:{value:null},pitch:{value:new T.Vector2()},
    shift:{value:new T.Vector2()},sweep:{value:new T.Vector4(0,0,0,1)},
    spectral:{value:new T.Vector3()},pupil:{value:new T.Vector2()},
    tilt:{value:new T.Vector2()},anchor:{value:new T.Vector2()},
    action:{value:new T.Vector2()},path:{value:new T.Vector4()},
    size:{value:new T.Vector2()},sensorPitch:{value:new T.Vector2(1,1)},printGrain:{value:.055}
  };
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const material=fragmentShader=>new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,toneMapped:false,depthTest:false,depthWrite:false,blending:T.NoBlending});
  const reduce=material(reducePass),compose=material(finalPass);
  const quad=new T.Mesh(geometry,reduce);quad.frustumCulled=false;root.add(quad);
  let surface=null,prior=null,lastModel=null;
  const origin=new T.Vector2();
  function buffer(w,h){
    const tex=new T.FramebufferTexture(w,h);
    tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;
    return tex;
  }
  // Only coverage and bright highlights enter the reflection pyramid.
  const mip=new T.WebGLRenderTarget(1,1,{format:T.RGFormat,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const center=new T.Vector3();
  function resize(w,h){
    if(w===u.size.value.x&&h===u.size.value.y)return;
    surface?.dispose();prior?.dispose();prior=null;lastModel=null;
    surface=buffer(w,h);
    mip.setSize(Math.max(1,Math.ceil(w*.25)),Math.max(1,Math.ceil(h*.25)));
    u.product.value=surface;u.levels.value=mip.texture;
    u.size.value.set(w,h);u.pitch.value.set(1/w,1/h);
  }
  function render(piece,cam,t,phase,spin,glow,change,color,mx,my,rx,ry,velocity,cssWidth,cssHeight,blend=1,sign=1){
    const w=renderer.domElement.width,h=renderer.domElement.height;
    resize(w,h);
    if(lastModel!==null&&piece.model!==lastModel&&blend<1){
      const spare=prior??buffer(w,h);
      prior=surface;surface=spare;
      origin.copy(u.anchor.value);
    }
    lastModel=piece.model;
    u.product.value=surface;
    u.outgoing.value=prior??surface;
    u.sensorPitch.value.set(cssWidth/w,cssHeight/h);
    renderer.copyFramebufferToTexture(surface);
    center.set(0,0,.19).applyMatrix4(piece.body.matrixWorld).project(cam);
    const ratio=Math.min(w,h);
    u.anchor.value.set(center.x*w/ratio,center.y*h/ratio).clampScalar(-.71,.71);
    const anchor=u.anchor.value;
    u.shift.value.set((anchor.x-origin.x)*ratio/(2*w),(anchor.y-origin.y)*ratio/(2*h));
    u.sweep.value.set(sign*1.54*w/ratio,.88*h/ratio,2.04*blend-1.02,prior?blend:1);
    u.action.value.set(t,velocity);
    u.pupil.value.set(mx,my);
    u.tilt.value.set(Math.sin(ry),Math.sin(rx));
    u.path.value.set(phase,glow,spin,change);
    u.spectral.value.set(color[0]/255,color[1]/255,color[2]/255);
    quad.material=reduce;renderer.setRenderTarget(mip);renderer.render(root,camera);
    quad.material=compose;renderer.setRenderTarget(null);renderer.render(root,camera);
  }
  return {render};
}

