import * as T from 'three';

export function citrus(fruit,film,uniforms){
  // Two halves of the generated atlas meet at the core. The secondary face is
  // slightly shorter than the main cut in the supplied model.
  for(const name of ['corte','corte2']){
    const geometry=fruit.getObjectByName(name).geometry;
    const attr=geometry.getAttribute('uv');
    const uv=new T.BufferAttribute(new Float32Array(attr.count*2),2);
    const range=name==='corte' ? .48 : -.48/.95;
    for(let i=0;i<attr.count;i++)uv.setXY(i,.5+.96*(attr.getX(i)-.5),.5+range*attr.getY(i));
    geometry.setAttribute('uv',uv);
  }
  const peel=fruit.getObjectByName('cascara').material;
  const pulp=fruit.getObjectByName('corte').material;
  // Slight irregularities along the zest and cut. Use the same displacement
  // field on all four parts, including the juice sitting above the pulp.
  const p=new T.Vector3();
  for(const part of fruit.children){
    const g=part.geometry,attr=g.getAttribute('position');
    const positions=new T.BufferAttribute(new Float32Array(attr.count*3),3);
    for(let i=0;i<attr.count;i++){
      p.fromBufferAttribute(attr,i).multiply(part.scale).add(part.position);
      const {x,y,z}=p;
      const d=.009*Math.sin(7*x+3*y+z)*Math.cos(8*y-5*z)+
        .005*Math.cos(21*x+6*z)*Math.sin(19*y-5*x)+.0019*Math.sin(49*x-8*y+52*z);
      p.multiplyScalar(1+d);
      p.y+=.009*Math.sin(x*8+z*3)+.005*Math.sin(x*32);
      // Lift each section between the radial membranes. Taper at the rind
      // so all meshes still meet there, including the cut on the far side.
      const r=Math.hypot(x,y),a=10.7*Math.atan2(Math.max(0,-y),x)-1.88;
      const rise=Math.min(1,5*r,10*Math.max(0,.95-r))*Math.exp(-25*z*z);
      p.z+=rise*(.014*(1-Math.cos(a))+.003*Math.sin(x*56+y*77));
      p.y+=.006*rise*Math.sin(86*x-36*y+Math.cos(35*x));
      // Small torn fibres where the knife passes through the centre.
      const core=Math.exp(-24*x*x-10*(y*y+z*z));
      p.y+=core*(.024+.014*Math.sin(x*67)+.011*Math.cos(x*149));
      p.z+=core*(.013*Math.cos(x*62)-.008*Math.sin(y*85));
      p.sub(part.position).divide(part.scale);
      positions.setXYZ(i,p.x,p.y,p.z);
    }
    g.setAttribute('position',positions);
  }
  for(const m of [peel,pulp]){
    const skin=m===peel;
    m.map.anisotropy=m.normalMap.anisotropy=4;
    m.clearcoatNormalMap=m.normalMap;
    m.color.setRGB(skin ? .89 : .82,skin ? .42 : .62,skin ? .06 : .49);
    m.normalScale.setScalar(skin ? 1.6 : 2.22);
    m.clearcoatNormalScale.setScalar(skin ? 1.35 : 1.63);
    m.clearcoat=skin ? .055 : .19;
    m.roughness=skin ? .61 : .44;
    m.clearcoatRoughness=skin ? .31 : .18;
    m.defines={...m.defines,...(skin?{RIND:1}:{})};
    m.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,uniforms);
      shader.fragmentShader=`
        uniform sampler2D micro;
        uniform mat4 toCan,toWedge;
        uniform vec3 keyDir;
        // Distance of the backlight ray to a capsule within the can.
        float backVisibility(vec3 q,vec3 ray){
          vec3 dir=normalize(mat3(toCan)*ray);
          float t=max(0.,-dot(q.xz,dir.xz)/max(.08,dot(dir.xz,dir.xz)));
          vec3 p=q+t*dir;
          p.y-=clamp(p.y,-1.04,1.04);
          float penumbra=.035+.22*t;
          return smoothstep(.95-penumbra,.95+penumbra,length(p));
        }
      `+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec3 grain=texture2D(micro,vMapUv*vec2(3.2,3.2)).rgb-.5;
        #ifdef RIND
          vec3 zest=texture2D(micro,vMapUv*.37).rgb-.5;
          diffuseColor.rgb*=.88+.36*grain.b+.39*zest.z;
        #else
          float r=length(vMapUv-.5)/.48;
          float flesh=smoothstep(.05,.14,r)*(1.-smoothstep(.85,.93,r))
                      *(1.-smoothstep(.08,.37,diffuseColor.b));
          vec2 radial=(vMapUv-.5)/max(.48*r,.0001);
          float angle=10.7*atan(radial.y,radial.x+.00001)-1.88;
          float crease=1.-smoothstep(.3,.99,cos(angle));
          diffuseColor.rgb*=mix(vec3(1.),vec3(1.11,1.37,.69)*(.76+.24*crease),flesh);
        #endif`)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        #ifdef RIND
          normal=normalize(normal+tbn*vec3(.24*grain.xy+.14*zest.xy,0.));
        #else
          // Broader facets under the fine juice cells, fixed to the slice.
          vec2 cells=texture2D(normalMap,vNormalMapUv,1.35).xy-.5;
          vec2 slope=.136*sin(angle)*vec2(radial.y,-radial.x)/max(.42,r);
          normal=normalize(normal+tbn*vec3((3.6*cells+.11*grain.xy+slope)*flesh,0.));
        #endif`)
      .replace('#include <opaque_fragment>',`
        vec3 v=normalize(vViewPosition);
        vec4 pos=vec4(cameraPosition-vViewPosition,1.);
        vec3 q=(toCan*pos).xyz;
        float d=max(length(q.xz)-1.,abs(q.y)-1.78);
        float nearCan=exp(-max(0.,d)*2.72);
        float rim=pow(max(0.,1.-abs(dot(normal,v))),2.);
        vec3 kicker=normalize(vec3(4.7,2.4,-8.4));
        float visibility=backVisibility(q,kicker);
        float key=saturate(dot(normal,keyDir)*.5+.5);
        vec3 local=(toWedge*pos).xyz;
        vec3 ray=normalize(mat3(toWedge)*kicker);
        float k=dot(local,ray);
        float edgeLight=visibility*smoothstep(-.27,.48,k);
        #ifdef RIND
          float pores=smoothstep(.06,.42,length(mapN.xy));
          float edge=1.-saturate(dot(nonPerturbedNormal,v));
          float dimple=1.-pores*.39;
          outgoingLight*=mix(.26,.95,key)*dimple;
          outgoingLight+=vec3(.24,.061,.001)*rim*(.11+.89*visibility);
          outgoingLight+=vec3(.117,.033,.002)*edge*edge;
          outgoingLight+=vec3(1.08,.39,.06)*edgeLight*(.057+.94*rim)*dimple;
        #else
          // Path to the far side of the wedge, clipped by its other cut.
          float path=sqrt(max(0.,k*k+1.-dot(local,local)))-k;
          if(ray.y>.001)path=min(path,-local.y/ray.y);
          if(ray.z>.001)path=min(path,-local.z/ray.z);
          vec3 scatter=exp(-vec3(3.4,4.4,6.)*max(path,.04));
          float direct=max(0.,dot(-normal,kicker));
          vec3 trans=diffuseColor.rgb*vec3(2.05,1.75,.42)*scatter*visibility;
          // Absorb some of the fill in the thick, deep red cells near the core.
          float dense=(1.-smoothstep(.12,.91,r))*flesh;
          float card=dot(local,normalize(mat3(toWedge)*keyDir));
          float flag=smoothstep(-.45,.24,card);
          outgoingLight*=mix(.31,.95,key)*(1.-.28*dense)*mix(.43,1.,flag);
          outgoingLight+=trans*direct*flesh;
          outgoingLight+=vec3(.051,.013,.0004)*flesh*crease*(.25+.75*flag);
          outgoingLight+=vec3(.6,.26,.056)*smoothstep(.94,1.,r)*edgeLight;
          outgoingLight+=vec3(.092,.018,.002)*rim*r;
          // Two broad diffusion cards break into glints on the wet facets.
          vec3 reflected=reflect(-v,normal);
          float wet=pow(max(0.,dot(reflected,keyDir)),108.);
          wet+=.64*visibility*pow(max(0.,dot(reflected,kicker)),69.);
          outgoingLight+=vec3(1.14,1.07,.94)*wet*flesh;
        #endif
        outgoingLight*=1.-.7*nearCan;
        outgoingLight+=vec3(.041,.002,.0004)*nearCan;
        #include <opaque_fragment>`)
      .replace('#include <tonemapping_fragment>',`
        #include <tonemapping_fragment>
        #ifndef RIND
          gl_FragColor.gb*=mix(vec2(1.),vec2(.96,.74),flesh);
        #endif`);
    };
  }
  fruit.getObjectByName('jugo').material=film;
}
