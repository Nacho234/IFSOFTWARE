import * as T from 'three';

// The wedge is a quarter ellipsoid cut at y=0 and z=0. Work in its own
// coordinates so both the soft shadow and the glossy reflection follow
// the same moving silhouette. Spread is the angular size of the diffuser.
export const wedgeShadow=/* glsl */`
  uniform mat4 toWedge;
  uniform vec3 keyDir;
  uniform float wedgeLight;
  float cutDistance(vec3 p){
    return max(length(p*vec3(1.,1.,1.053))-1.,max(p.y,p.z));
  }
  float wedgeRay(vec3 q,vec3 ray,float spread){
    vec3 d=normalize(mat3(toWedge)*ray);
    float t=dot(vec3(0.,-.35,-.33)-q,d);
    float penumbra=.045+max(t,0.)*spread;
    vec3 p=q+d*max(0.,t);
    float dist=min(cutDistance(p),min(cutDistance(p-.28*d),cutDistance(p+.28*d)));
    float disk=1.-smoothstep(-penumbra,penumbra,dist);
    return disk*smoothstep(-.36,.32,t)*wedgeLight;
  }
`;

// Stable, mip-filtered variation on the finish, sampled in object coordinates.
// All three products still share the same PMREM and a single WebGL context.
function microtexture(){
  const n=256,data=new Uint8Array(n*n*4);
  let s=107319;
  for(let i=0;i<data.length;i++){
    s=(Math.imul(1664525,s)+1013904223)>>>0;
    data[i]=s>>>24;
  }
  const texture=new T.DataTexture(data,n,n);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.generateMipmaps=true;
  texture.minFilter=T.LinearMipmapLinearFilter;
  texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

// Apply the same exposure variation to all three channels after the spray.
// dst * (.5 + grain) + dst * (1 - .5) preserves blacks without a frame copy.
function filmGrain(scene,micro){
  const shift=new T.Vector2();
  const size=micro.value.image.width;
  const material=new T.ShaderMaterial({
    uniforms:{micro,shift:{value:shift}},
    transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
    blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneMinusSrcAlphaFactor,
    blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
    vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      uniform sampler2D micro;
      uniform vec2 shift;
      void main(){
        vec2 pixel=1./vec2(textureSize(micro,0));
        vec2 uv=gl_FragCoord.xy*pixel;
        vec3 fine=textureLod(micro,uv+shift,0.).rgb-.5;
        vec2 soft=textureLod(micro,uv.yx*.53-shift,0.).ga-.5;
        float grain=dot(fine,vec3(.081))+dot(soft,vec2(.072));
        gl_FragColor=vec4(vec3(.5+grain),.5);
      }`
  });
  const layer=new T.Mesh(new T.PlaneGeometry(2,2),material);
  layer.name='Grano de película';
  layer.frustumCulled=false;
  layer.renderOrder=10;
  scene.add(layer);
  // Reseed at film cadence without scrolling the texture. Reduced motion
  // keeps the same exposure because its scene clock is fixed at zero.
  return t=>{
    const frame=Math.floor(t*24)%size;
    shift.set(frame*(2*frame+73)%size,frame*(4*frame+109)%size).divideScalar(size);
  };
}

function backdrop(scene,print){
  const uniforms={frame:{value:new T.Vector2()},time:{value:0},impact:{value:0},finish:{value:0},
    glow:{value:new T.Vector2()},mark:{value:print},offset:{value:new T.Vector2()}};
  const mat=new T.ShaderMaterial({
    depthWrite:false,depthTest:true,uniforms,
    vertexShader:`
      varying vec2 tile;
      void main(){
        tile=position.xy;
        gl_Position=vec4(position.xy,1.,1.);
      }`,
    fragmentShader:`
      varying vec2 tile;
      uniform vec2 frame,glow,offset;
      uniform sampler2D mark;
      uniform float time,impact,finish;
      float falloff(vec2 p){return exp(-dot(p,p));}
      // Use the white ink already in the GLB. The label wraps vertically,
      // with a different pixel pitch along the two axes of the cylinder.
      vec3 signature(float sweep){
        float ratio=frame.x/frame.y;
        float tall=1.-smoothstep(.734,1.09,ratio);
        float width=min(.921,2.59/ratio)*(.978+.022*impact-.035*finish);
        vec2 local=tile-offset;
        local.y-=mix(.076+.067*impact,.66-.034*finish,tall);
        local.y/=ratio;
        float roll=.052+.02*impact+.016*sweep;
        local=mat2(1.,-roll,roll,1.)*local/width;
        vec2 coord=local*vec2(1.,3.1975);
        // Keep the entire derivative quad around the fade for mip selection.
        // Outside it the logo contributes zero, including its bevel.
        if(any(greaterThan(abs(coord),vec2(1.033)+fwidth(coord))))return vec3(0.);
        vec2 uv=(vec2(2037.5,1933.)-coord.yx*vec2(265.5,1424.))/4096.;
        float clip=1.-smoothstep(1.,1.032,max(abs(coord.x),abs(coord.y)));
        vec2 span=vec2(.00079,.00105);
        float d=texture2D(mark,uv,.76).g;
        float bevel=texture2D(mark,uv+span,.79).g-texture2D(mark,uv-span,.79).g;
        float ink=smoothstep(.037,.71,d);
        float edge=max(0.,bevel);
        float light=falloff(vec2(coord.x+.6-.19*impact,coord.y-.35)*vec2(2.4,.81));
        light+=falloff(vec2(coord.x-.67+sweep,coord.y-.4)*vec2(2.6,.71));
        float shade=1.-.76*falloff(vec2(coord.x*2.45,0.))*(1.-tall);
        float strip=coord.x-.11*coord.y+sweep+.14*impact-.19*finish;
        float gloss=falloff(vec2((strip+.73)*6.7,coord.y*.61))
                   +falloff(vec2((strip-.83)*7.1,coord.y*.9));
        vec3 pigment=mix(vec3(.064,.001,.004),vec3(.36,.006,.014),min(light,1.));
        pigment+=vec3(.105,.014,.012)*smoothstep(-.42,1.,coord.y);
        pigment+=vec3(.155,.029,.024)*gloss;
        vec3 glint=vec3(.28,.047,.029)*edge*(.34+.5*light+.92*gloss);
        return clip*shade*(pigment*ink+glint);
      }
      void main(){
        vec2 p=tile*frame;
        float sweep=.065*sin(time*.64);
        vec2 key=p-vec2(1.04-.44*finish+sweep,.36+.32*impact);
        vec2 fill=p+vec2(1.02-.25*finish,.54-.71*impact+sweep);
        key.x-=key.y*(.16+.22*impact);
        fill.x-=fill.y*.28;
        float crimson=falloff(key*vec2(.99,.64));
        float warm=falloff(key*vec2(1.8,.92));
        float cool=falloff(fill*vec2(1.32,.81));
        float bounce=falloff((p-glow)*vec2(1.12,1.36));
        vec3 color=vec3(.096,.006,.006)*crimson+vec3(.137,.018,.007)*warm;
        color+=cool*mix(vec3(.033,.042,.065),vec3(.059,.084,.108),impact);
        // Bounce from the orange and a narrow pool of light behind the spray.
        color+=vec3(.22,.048,.006)*bounce;
        vec2 pool=p-vec2(1.62-.28*finish,1.09+sweep);
        color+=vec3(.152,.041,.017)*falloff(pool*vec2(1.83,1.65))*impact;
        float vignette=1.-smoothstep(.68,1.,max(abs(tile.x),abs(tile.y)));
        float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        color=color*vignette+signature(sweep);
        gl_FragColor=vec4(max(vec3(0.),color+dither/255.),1.);
      }`
  });
  const light=new T.Mesh(new T.PlaneGeometry(2,2),mat);
  // Draw at far depth after opaque products, before the refraction capture.
  light.name='Luz de fondo';light.frustumCulled=false;light.renderOrder=9;scene.add(light);
  return (camera,clock,a,b,position,x,y)=>{
    const half=11*Math.tan(camera.fov*Math.PI/360)/camera.zoom;
    uniforms.frame.value.set(half*camera.aspect,half);
    uniforms.time.value=clock;
    uniforms.impact.value=a;
    uniforms.finish.value=b;
    uniforms.offset.value.set(-.018*x+.008*Math.sin(clock*.4),.012*y);
    uniforms.glow.value.set(position.x,position.y-camera.position.y-.33).multiplyScalar(11/(11-position.z));
  };
}

// Extra lighting is applied to scene-linear radiance before ACES. Keep the
// printed white ink and brushed metal distinct from the coloured varnish.
function varnish(material,uniforms){
  material.map.anisotropy=4;
  material.roughness=1;
  material.metalness=.79;
  material.clearcoat=.21;
  material.clearcoatRoughness=.19;
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.fragmentShader=`
      uniform sampler2D micro,splashLight;
      ${wedgeShadow}
      uniform mat4 toCan;
      float panel(float p,float w){float k=p/w;return exp(-k*k);}
      uniform float lightPan;
    `+shader.fragmentShader
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float ink=smoothstep(.055,.65,diffuseColor.g);
      vec2 grainUV=vMapUv*vec2(3.9,2.24);
      vec4 tooth=texture2D(micro,grainUV)-.5;
      vec2 orangePeel=texture2D(micro,grainUV*.37).xy-.5;
      roughnessFactor=clamp(roughnessFactor+.077*tooth.z+.035*orangePeel.y+.072*ink,.18,.64);
      float brushing=texture2D(micro,grainUV*vec2(.135,1.24)).b-.5;
      diffuseColor.rgb*=1.+.108*tooth.w+.032*orangePeel.x+.113*brushing;`)
    .replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(.023*tooth.xy+.011*orangePeel,0.));`)
    .replace('#include <opaque_fragment>',`
      vec3 v=normalize(vViewPosition);
      // Project the light cards across the cylinder as it tips toward the lens.
      vec3 axis=normalize(vec3(toCan[0].y,toCan[1].y,toCan[2].y));
      vec3 across=normalize(cross(axis,v));
      float x=dot(across,normal);
      float y=.5-vMapUv.y;
      float slope=dot(axis,normal);
      float beam=x+.23*lightPan+.14*slope-.147*axis.x;
      float body=1.-smoothstep(.22,.72,abs(slope));
      float left=beam+.56-.12*y;
      float right=beam-.87+.04*y;
      float rolloff=.08+.92*panel(y-.21,.325);
      float key=panel(left,.215)*rolloff;
      float fill=panel(right,.053)*(.81-.53*y);
      float strip=panel(left+.078,.026)*rolloff;
      float rim=panel(x+.993,.023)*(.45+y*.74)+panel(x-.984,.020)*(.51-y*.55);
      float shoulder=panel(slope-.51,.127)*panel(beam+.33,.48);
      float foot=panel(slope+.53,.196)*panel(beam-.41,.41);
      // Dark flags give the lacquer contrast between the diffusers and rims.
      float flag=1.-.91*panel(beam+.85,.15)-.87*panel(beam-.48,.32);
      float fresnel=1.-clamp(dot(v,normal),0.,1.);
      float facing=smoothstep(-.32,.83,dot(normal,keyDir));
      float feather=.19+.81*panel(y-.16,.36);
      vec3 red=outgoingLight*vec3(.64,.31,.32);
      red=red/(1.+.28*red);
      red+=diffuseColor.rgb*(.026+.125*facing+.58*key+.18*fill);
      red*=mix(1.,flag,body);
      vec3 paint=mix(red,outgoingLight*(1.07+key*.19),ink);
      paint*=mix(1.,feather,body*.9);
      paint+=vec3(.78,.87,1.)*(.061*key+.23*strip)*body;
      paint+=vec3(1.,.35,.2)*(.18*fill*body+.37*pow(fresnel,9.));
      paint+=mix(vec3(.64,.86,1.),vec3(1.,.6,.35),step(0.,x))*rim*1.06;
      paint+=vec3(1.,.91,.78)*(.21*shoulder+.08*foot);
      paint*=smoothstep(-.08,.028,min(vMapUv.y,1.-vMapUv.y));
      outgoingLight=paint;
      vec3 point=(toCan*vec4(cameraPosition-vViewPosition,1.)).xyz;
      vec2 mapUV=vec2(atan(point.x,point.z),point.y)*.25+.5;
      vec2 flux=texture2D(splashLight,mapUV).rg;
      vec3 focus=flux.x*vec3(.57,.77,1.)+flux.y*vec3(1.,.5,.21);
      outgoingLight+=focus*(diffuseColor.rgb*.19+.036)*(1.-.72*ink);
      // Soft occlusion and warm spill from the moving segment. Evaluate
      // in wedge coordinates so its shadow tracks the actual cut surfaces.
      vec3 q=(toWedge*vec4(cameraPosition-vViewPosition,1.)).xyz;
      if(wedgeLight>0.){
        float proximity=wedgeLight*exp(-2.5*max(.0,cutDistance(q)));
        float shade=wedgeRay(q,keyDir,.28);
        float reflection=wedgeRay(q,reflect(-v,normal),.22);
        outgoingLight*=(1.-.84*proximity)*(1.-shade*(.57+.34*facing));
        outgoingLight*=1.-.36*reflection;
        outgoingLight+=vec3(.075,.016,.001)*proximity;
        outgoingLight+=vec3(.154,.032,.002)*reflection*(.54+fresnel)*(1.-.76*ink);
      }
      #include <opaque_fragment>`)
    .replace('#include <tonemapping_fragment>',`
      #include <tonemapping_fragment>
      // Hold pigment saturation through the ACES shoulder, excluding ink and glints.
      float satin=(1.-ink)*(1.-smoothstep(.14,.73,gl_FragColor.g));
      gl_FragColor.gb*=mix(vec2(1.),vec2(.45,.51),satin);`);
  };
}

// Bake directions are in the can's own coordinate frame. The tab and rivet
// each use their own channel, independent of the shadow on the lid below.
function aluminium(can,lid,{micro,keyDir,toCan}){
  if(lid){lid.flipY=false;lid.anisotropy=4}
  for(const part of can.children){
    const m=part.material;
    if(!m?.name?.startsWith('aluminio'))continue;
    m.color.multiplyScalar(.31);
    m.roughness+=.056;
    if(!lid||part.name==='base')continue;
    const channel=part.name==='anilla'?1:part.name==='remache'?2:0;
    const mask=new T.Vector3().setComponent(channel,1);
    const fit=new T.Vector4(part.scale.x,part.scale.z,part.position.x,part.position.z);
    m.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{lid:{value:lid},mask:{value:mask},fit:{value:fit},micro,keyDir,toCan});
      shader.vertexShader='uniform vec4 fit; varying vec2 face;\n'+shader.vertexShader
        .replace('#include <begin_vertex>',`
          #include <begin_vertex>
          face=(position.xz*fit.xy+fit.zw)/1.72+.5;`);
      shader.fragmentShader=`
        uniform sampler2D lid,micro;
        uniform vec3 mask,keyDir;
        uniform mat4 toCan;
        varying vec2 face;
        float roundedBox(vec2 pos,vec2 sides,float radius){
          vec2 q=abs(pos)-sides+radius;
          return length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
        }
      `+shader.fragmentShader
        .replace('#include <opaque_fragment>',`
          float cavity=dot(texture2D(lid,face).rgb,mask);
          float polish=texture2D(micro,vec2(length(face-.5)*3.,face.y*.23)).x;
          // Local heights from the can mesh, in units of the 1.72-wide lid.
          // Cast both the open tab and the rolled rim onto the recessed top.
          vec3 sun=normalize(mat3(toCan)*keyDir);
          vec2 tilt=sun.xz/max(.19,sun.y);
          vec2 f=face-.5;
          float radius=length(f);
          vec2 t=f+tilt*.058;
          float tab=roundedBox(t+vec2(0.,.09),vec2(.144,.23),.13);
          float hole=roundedBox(t+vec2(0.,.2),vec2(.076,.061),.05);
          float shade=1.-smoothstep(-.024,.027,max(tab,-hole));
          float lip=smoothstep(.421,.467,length(f+tilt*.077));
          float inside=mask.x*(1.-smoothstep(.395,.431,radius));
          float visibility=1.-inside*max(.72*shade,.69*lip);
          float streak=dot(f,normalize(sun.xz+vec2(.001)));
          float soft=exp(-pow(abs(streak-.18)*6.,2.));
          outgoingLight*=(.42+.98*soft)*mix(.085,1.,pow(cavity,1.59));
          outgoingLight*=visibility*(.86+.28*polish);
          outgoingLight+=vec3(1.,.46,.22)*(.095*pow(radius*2.,4.))*max(f.x,0.);
          #include <opaque_fragment>`);
    };
  }
}

export function lightDrink(scene,can,fruit,lid){
  const uniforms={
    keyDir:{value:new T.Vector3()},micro:{value:microtexture()},lightPan:{value:0},splashLight:{value:null},
    toWedge:{value:new T.Matrix4()},toCan:{value:new T.Matrix4()},wedgeLight:{value:0}
  };
  const lacquer=can.getObjectByName('cuerpo').material;
  const backdropFrame=backdrop(scene,lacquer.map);
  const grainFrame=filmGrain(scene,uniforms.micro);
  varnish(lacquer,uniforms);
  aluminium(can,lid,uniforms);
  const key=new T.DirectionalLight(0xffefdf,1.2);
  const edge=new T.DirectionalLight(0xff703a,3.1);
  const fill=new T.DirectionalLight(0xc4dfff,1.18);
  const sky=new T.HemisphereLight(0xfffaff,0xffbaa4,.09);
  edge.position.set(4.7,2.4,-8.4);
  fill.position.set(-4,2.6,-6.7);
  scene.add(key,edge,fill,sky);
  scene.environmentIntensity=.19;

  function update(camera,p,t,entry,a,b,x,y){
    key.position.set(-4.8+1.35*a-1.95*b+.22*Math.sin(t*.54),5.25-2.19*b,5+1.32*b);
    uniforms.keyDir.value.copy(key.position).normalize();
    const pan=.06*Math.sin(t*.47)+p*.22;
    scene.environmentRotation.y=.34+pan+.27*a;
    uniforms.lightPan.value=pan;
    uniforms.wedgeLight.value=entry;
    can.updateMatrix();fruit.updateMatrix();
    uniforms.toWedge.value.copy(fruit.matrix).invert();
    uniforms.toCan.value.copy(can.matrix).invert();
    backdropFrame(camera,t,a,b,fruit.position,x,y);
    grainFrame(t);
  }
  return {update,uniforms};
}
