import * as T from 'three';

const light={value:new T.Vector4(0,0,0,0)};
const ice={value:new T.Color()};
// A subtle shared level for marks on the cases, bracelets and crystals.
const wear={value:1};
export function lightingPhase(time,sweep,energy,separation,color){
  light.value.set(time,sweep,energy,separation);
  ice.value.setRGB(color[0]/255,color[1]/255,color[2]/255);
}
// Generated once in linear data space. The same two textures serve all models.
// Their mip chains let markings disappear smoothly as the camera pulls away.
let grain,marks;
function randomSequence(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
function tile(bytes,size,name){
  const tex=new T.DataTexture(bytes,size,size,T.RGBAFormat);
  tex.name=name;
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.generateMipmaps=true;
  tex.magFilter=T.LinearFilter;
  tex.minFilter=T.LinearMipmapLinearFilter;
  tex.anisotropy=4;
  tex.needsUpdate=true;
  return tex;
}
// R: longitudinal strokes, G: fine grain, B: across-grain slope, A: uneven
// finish. Changing pressure breaks up polished lines before they repeat.
function grainMap(){
  if(grain)return grain;
  const n=512,p=new Uint8Array(n*n*4),rnd=randomSequence(32768);
  const cols=Float32Array.from({length:n},()=>rnd()*2-1);
  const pressure=Float32Array.from({length:n*16},()=>rnd()*2-1);
  const patch=Float32Array.from({length:32*32},()=>rnd()*2-1);
  const mix=(a,b,t)=>a+t*(b-a);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const k=(y*n+x)*4, row=y>>5;
    const streak=mix(pressure[row*n+x],pressure[((row+1)&15)*n+x],(y&31)/32);
    const xa=x>>4,xb=(xa+1)&31,ya=(y>>4)*32,yb=(ya+32)&1023,tx=(x&15)/16;
    const cloud=mix(mix(patch[ya+xa],patch[ya+xb],tx),
      mix(patch[yb+xa],patch[yb+xb],tx),(y&15)/16);
    p[k]=128+cols[x]*77+streak*49;
    p[k+1]=255*rnd();
    p[k+2]=128+53*(cols[(x+1)&511]-cols[(x+511)&511])+19*streak;
    p[k+3]=128+115*cloud;
  }
  return grain=tile(p,n,'Acero / cepillado');
}

// Approx. 38 mm per tile. RG encode signed flank slopes of tapered grooves,
// B their roughness mask. A is independent and used only for sapphire dust.
function wearMap(){
  if(marks)return marks;
  const n=1024,p=new Uint8Array(n*n*4),rnd=randomSequence(0x2867c3);
  for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=128;
  function stroke(cx,cy,angle,len,radius,depth){
    const dx=Math.sin(angle),dy=Math.cos(angle),bend=(rnd()-.5)*len*.026;
    const steps=Math.ceil(len*1.45);
    for(let j=1;j<steps;j++){
      const u=j/steps-.5, t=u*len, curve=4*bend*u*u;
      const X=cx+dx*t+dy*curve,Y=cy+dy*t-dx*curve;
      const fade=Math.min(1,(.5-Math.abs(u))*6)*(.78+.22*rnd());
      const x0=Math.floor(X),y0=Math.floor(Y);
      for(let y=y0-1;y<=y0+2;y++)for(let x=x0-1;x<=x0+2;x++){
        const a=x-X,b=y-Y;
        const value=1-(a*a+b*b)/(radius*radius);
        if(value<=0)continue;
        const k=4*((x&1023)+n*(y&1023));
        const cut=depth*fade*value;
        if(cut*255<=p[k+2])continue;
        const tilt=depth*fade*(a*dy-b*dx)/radius*value*2.45;
        p[k]=128+124*tilt*dy;
        p[k+1]=128-124*tilt*dx;
        p[k+2]=255*cut;
      }
    }
  }
  // A few fine pairs made by a single contact, with different leading edges.
  for(let i=0;i<270;i++){
    const x=n*rnd(),y=n*rnd(),angle=(rnd()-.5)*(i%3===0?3.12:.54);
    const len=8+102*rnd()**2, r=.89+.96*rnd(), d=.32+.63*rnd();
    stroke(x,y,angle,len,r,d);
    if(i%7===0)stroke(x+3+3*rnd(),y-5,angle+.026,len*.81,r*.86,d*.57);
  }
  for(let i=0;i<51;i++){
    const cx=n*rnd(),cy=n*rnd(),radius=.69+1.22*rnd(),size=88+163*rnd();
    for(let y=Math.floor(cy)-2;y<=cy+2;y++)for(let x=Math.floor(cx)-2;x<=cx+2;x++){
      const d=((x-cx)**2+(y-cy)**2)/(radius*radius);
      if(d<1)p[4*((x&1023)+n*(y&1023))+3]=size*(1-d);
    }
  }
  return marks=tile(p,n,'Uso / marcas y polvo del zafiro');
}
function inject(material,id,edit){
  material.customProgramCacheKey=()=>id;
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{lightMove:light,edgeTint:ice,millTex:{value:grainMap()}});
    shader.vertexShader='varying vec3 piecePosition; varying vec3 viewN; varying vec3 toEye;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      piecePosition=position;
      viewN=normalize(normalMatrix*normal);
      toEye=normalize(-mvPosition.xyz);`);
    shader.fragmentShader=`
      uniform vec4 lightMove;
      uniform vec3 edgeTint;
      uniform sampler2D millTex;
      varying vec3 piecePosition;
      varying vec3 viewN;
      varying vec3 toEye;
      float lobe(float d,float w){float t=d/w;return exp(-t*t);}
    `+shader.fragmentShader;
    edit(shader);
  };
  return material;
}
// Parameterise every surface in object space. The seam for the bracelet's
// angular coordinate lies under the watch case, never across the clasp.
const bandSurface=`
  vec2 ringYZ=vec2(piecePosition.y,(piecePosition.z+1.34)*1.54);
  float turn=atan(-ringYZ.x,-ringYZ.y);
  float fx=abs(piecePosition.x);
  float radiusShift=length(ringYZ)-2.18;
  float flank=smoothstep(.83,.995,abs(finishN.x));
  float rail=piecePosition.x+sign(piecePosition.x)*flank*radiusShift*.61;
  vec2 surfaceMM=vec2(rail,turn*1.785);
  float clasp=smoothstep(2.51,2.67,-piecePosition.z)*(1.-smoothstep(.67,.875,abs(piecePosition.y)));
  float linkEdge=smoothstep(.315,.425,fx)+.39*lobe(fx-.235,.022);
  float contact=clamp(.30+.44*linkEdge+.57*clasp+.09*flank,0.,1.);
  float directional=1.-.25*flank;
  vec2 marksUV=surfaceMM*.526+vec2(.471,.428);
  marksUV.x+=.028*turn;
`;
const caseSurface=`
  vec2 xy=piecePosition.xy;
  float r=length(xy);
  float phi=atan(xy.y,xy.x+.000001);
  float lug=step(.985,r)*step(.645,abs(xy.y))*(1.-step(.109,piecePosition.z));
  vec2 turned=vec2(r+.79*piecePosition.z,phi*.63661977);
  vec2 linearGrain=vec2(xy.x+sign(xy.x)*.34*piecePosition.z,xy.y-.18*piecePosition.z);
  vec2 surfaceMM=mix(turned,linearGrain,lug);
  float rear=smoothstep(.23,.312,-piecePosition.z);
  float exposed=smoothstep(.81,.965,r);
  float corner=smoothstep(.04,.67,abs(finishN.x));
  float contact=max(.37*rear,exposed*(.32+lug*(.44+.22*corner)));
  float directional=.65+.29*lug+.27*rear;
  vec2 marksUV=mix(vec2(r*.521+piecePosition.z*.415,phi*.318309886),linearGrain*.526,lug)+vec2(.382,.529);
  marksUV+=vec2(.036*rear,0.);
`;

// Three copies userData, but not onBeforeCompile, when cloning a material
// for the next bracelet. Test object identity, not a copied flag.
const treated=new WeakSet();
// Use Three's native anisotropic GGX and environment response. Merged case
// geometry does not carry UVs, so build its tangent frame from the actual
// brushing axis rather than relying on texture-coordinate derivatives.
export function finishMetal(group){
  group.traverse(obj=>{
    if(!obj.isMesh)return;
    const m=obj.material;
    if(!m.isMeshStandardMaterial||m.metalness<.4||m.map||m.transparent||treated.has(m))return;
    treated.add(m);
    const band=m.userData.bracelet===true,brushed=m.roughness>=.25;
    const strength=brushed?1:m.roughness>=.19?.52:.115;
    const key='metal-mill-'+strength+(band?'link':'case');
    const frame=band?
      'vec3 axis=vec3(0.,2.3716*(position.z+1.34),-position.y);':
      `float ear=step(.985,length(position.xy))*step(.645,abs(position.y))*(1.-step(.109,position.z));
       vec3 axis=mix(vec3(-position.y,position.x+.000001,0.),vec3(0.,1.,0.),ear);`;
    m.defines={...m.defines,USE_ANISOTROPY:''};
    inject(m,key,s=>{
      s.uniforms.wearAmount=wear;
      s.uniforms.wearTex={value:wearMap()};
      s.uniforms.anisotropyVector={value:new T.Vector2(.018+.232*strength,0)};
      const varying='varying vec3 finishAxis; varying vec3 finishN;\n';
      s.vertexShader=varying+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
        ${frame}
        finishAxis=normalMatrix*axis;
        finishN=normal;
        vUv=position.xy;
      `);
      s.fragmentShader=varying+'uniform sampler2D wearTex; uniform float wearAmount;\n'+s.fragmentShader;
      if(band)s.fragmentShader=s.fragmentShader.replace('#include <shadowmap_pars_fragment>',
        '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>');
      s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        ${band?bandSurface:caseSurface}
        vec4 gr=texture2D(millTex,surfaceMM*vec2(1.28,.75))-.5;
        vec4 broad=texture2D(millTex,surfaceMM*vec2(.507,.25))-.5;
        vec3 scars=texture2D(wearTex,marksUV).rgb;
        float satin=${strength.toFixed(3)};
        float score=gr.r*.61+broad.r*.30+gr.g*.155;
        float rub=wearAmount*contact;
        float scratch=rub*scars.b*1.43;
        vec2 groove=(scars.rg-vec2(.5019607843))*(2.*rub);
        float varied=(gr.a*.019+broad.a*.032)*(.26+.74*satin);
        float finishDelta=satin*(score*.164+broad.b*.024)+varied;
        float abrasion=scratch*.195+rub*(broad.a*.041+.006-.019*satin);
        roughnessFactor=clamp(roughnessFactor+finishDelta+abrasion,.078,.51);
        diffuseColor.rgb*=1.+(score*.46+gr.g*.11)*satin-.109*scratch;
      `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        vec3 widthDir=cross(finishAxis,normal);
        if(dot(widthDir,widthDir)<.00001){
          widthDir=cross(abs(normal.y)<.95?vec3(0.,1.,0.):vec3(1.,0.,0.),normal);
        }
        widthDir=normalize(widthDir);
        vec3 grainDir=cross(normal,widthDir);
        float furrow=(.025*score+.041*gr.b+.006*broad.b)*satin;
        normal=normalize(normal+widthDir*(furrow+.139*groove.x)+grainDir*(.131*groove.y+.004*satin*gr.g));
        widthDir=normalize(cross(grainDir,normal));
        tbn=mat3(widthDir,cross(normal,widthDir),normal);
      `).replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
        material.anisotropy*=directional*(1.-.47*scratch);
        material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));
      `).replace('#include <opaque_fragment>',`
        float border=pow(1.-clamp(dot(normal,normalize(toEye)),0.,1.),3.);
        float stripe=dot(piecePosition,vec3(.95,.45,.2))+dot(normal,vec3(.21,.12,.06));
        float keylight=lobe(stripe-lightMove.y,.245);
        float line=lobe(stripe-lightMove.y+.055,.022);
        float response=.22+.74*pow(abs(normal.y),2.)+.55*border;
        outgoingLight+=(keylight*.46+line*.092)*lightMove.z*response*diffuseColor.rgb;
        outgoingLight+=edgeTint*border*(.17+.12*sin(lightMove.x*1.8+piecePosition.y*3.));
        outgoingLight+=diffuseColor.rgb*scratch*(.064+.11*border+.27*keylight*lightMove.z);
        ${band?`
        // A closed bracelet is lit through its two openings. Faces turned
        // into the wrist cavity see the other links and the back of the
        // watch instead of the entire white studio.
        vec2 outside=normalize(vec2(piecePosition.y,2.13*(piecePosition.z+1.34)));
        float inner=1.-smoothstep(-.78,.35,dot(outside,finishN.yz));
        float socket=1.-smoothstep(.987,1.32,length(piecePosition.xy));
        socket*=smoothstep(-.41,-.13,piecePosition.z);
        float cavity=1.-.64*inner*(1.-.64*flank);
        float aperture=mix(.63,1.,smoothstep(-2.73,-.76,piecePosition.z));
        float shade=getShadowMask();
        outgoingLight*=cavity*(1.-.39*socket)*mix(1.,aperture,inner)*mix(.49,1.,shade);
        `:`
        // Near the feet of the lugs the case catches a dark reflection
        // from the underside of the bezel, which lifts during disassembly.
        float underside=(1.-smoothstep(.974,1.056,r))*smoothstep(.02,.1,piecePosition.z);
        underside*=1.-smoothstep(.102,.121,piecePosition.z);
        outgoingLight*=1.-.33*underside*(1.-smoothstep(.0,.32,lightMove.w));
        `}
        #include <opaque_fragment>`);
    });
  });
}
// The projected half-vector stays in the dial's local space. This lets the
// fan of light turn across the brushing independently of the printed scale.
export function enamel(m,model,outer){
  return inject(m,'enamel-optic-'+model+'-'+outer,s=>{
    s.vertexShader='uniform vec4 lightMove; varying vec3 dialHalf;\n'+s.vertexShader;
    s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
      vec3 softbox=normalize(vec3(-.54+.095*sin(.76*lightMove.x),.62,.72));
      vec3 halfway=normalize(softbox+normalize(-mvPosition.xyz));
      dialHalf=normalize(halfway*mat3(modelViewMatrix));
    `);
    s.fragmentShader='varying vec3 dialHalf;\n'+s.fragmentShader;
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 p=piecePosition.xy;
      float rad=length(p);
      vec2 radial=p/max(.0001,rad);
      vec3 n=normalize(viewN),eye=normalize(toEye);
      float facing=clamp(dot(n,eye),0.,1.);
      vec3 ray=reflect(-eye,n);
      float u=dot(p,vec2(.95,.45))-.62*n.x-.37*n.y;
      float glint=lobe(u-lightMove.y,.24)*lightMove.z;
      float lit=dot(outgoingLight,vec3(.2126,.7152,.0722));
      float silver=min(outgoingLight.r,min(outgoingLight.g,outgoingLight.b));
      float projection=length(dialHalf.xy);
      float mu=dot(radial,dialHalf.xy/max(.001,projection));
      float fan=pow(abs(mu),4.7);
      float beam=pow(abs(mu),24.);
      float panel=dot(ray,vec3(.27,.86,.17))+.42*p.y-.22*p.x;
      float box=lobe(panel-.74,.215);
      float glance=pow(1.-facing,4.);
      vec3 film=vec3(.83,.904,1.);
      `+(outer?`
        // Enamel sits on a shallow cone. Two bevels catch a narrow line;
        // the pale graduations reflect like metal, not like the ceramic.
        float inner=${model===0?'.742':'.769'};
        float aa=clamp(fwidth(rad),.0012,.005);
        float fillet=lobe(rad-inner-.0045,.0022+aa)+lobe(rad-.965,.0016+aa);
        float lip=lobe(rad-inner,.007)+lobe(rad-.97,.005);
        float foil=smoothstep(.15,.64,silver);
        float key=box*(.72+.28*mu);
        float ribbon=lobe(panel-.49,.038)*(.56+.44*fan);
        float depth=.856+.248*fan+.154*key-.17*lip;
        vec3 enamelBase=outgoingLight*depth;
        float enamelCoat=.038*key+.026*ribbon+.020*beam+.042*glint+.054*glance;
        enamelCoat+=fillet*(.009+.078*key+.037*glint+.026*beam);
        enamelBase+=film*enamelCoat;
        vec3 infill=outgoingLight*(.871+.074*mu+.034*glint)+film*.028*box;
        outgoingLight=mix(enamelBase,infill,foil);
      `:model===2?`
        // Keep the radial colour in the lacquer and protect the neutral ink.
        float angle=atan(p.y,p.x+.000001)*.15915494;
        float fine=texture2D(millTex,vec2(angle*5.,rad*.66)).r-.5;
        float body=smoothstep(.013,.090,outgoingLight.b-outgoingLight.r);
        body*=1.-smoothstep(.135,.46,silver);
        float r=clamp(rad/.783,0.,1.);
        float sheen=smoothstep(.04,.19,projection)*smoothstep(.025,.19,r);
        float sun=mix(.31,fan,sheen);
        float sharp=beam*sheen*(.87+.13*mu);
        vec3 blue=mix(outgoingLight,vec3(.010,.064,.192),.26*(1.-r*r*.48));
        blue*=.76+.63*sun+.16*sharp+fine*.19;
        blue+=vec3(.025,.061,.131)*(.62*sun+.34*sharp+.51*glint+.20*box)*(1.-.58*r*r);
        blue/=1.+max(blue.b-.66,0.)*.78;
        outgoingLight=mix(outgoingLight,blue,body);
      `:model===1?`
        float porcelain=smoothstep(.43,.92,lit);
        outgoingLight*=.962+.018*box+.016*glint;
        outgoingLight+=film*(.006*box+.004*glint)*(1.-porcelain);
      `:`
        float black=1.-smoothstep(.07,.55,lit);
        outgoingLight+=film*(.0062*box+.0058*glint+.003*glance)*black;
      `)+`
      outgoingLight*=.68+.32*sqrt(facing);
      #include <opaque_fragment>`);
  });
}

// A closed optical solid sampled along a meridian. For the date magnifier,
// the cross section is an oval with soft shoulders. The first and last
// vertices are unique poles, avoiding degenerate triangles at the centres.
function opticalProfile(rx,ry,power,profile,segments,rake=0){
  const pos=[],nor=[],idx=[],uv=[];
  let prev=0;
  for(let j=0;j<profile.length;j++){
    const [r,z]=profile[j],base=pos.length/3;
    const pole=r===0;
    let dr=0,dz=0;
    for(const direction of [-1,1]){
      const pt=profile[j+direction];
      if(!pt)continue;
      const u=direction*(pt[0]-r),v=direction*(pt[1]-z);
      const length=Math.hypot(rx*u,v);
      dr+=u/length;dz+=v/length;
    }
    for(let k=0;k<(pole?1:segments);k++){
      const theta=k*2*Math.PI/segments;
      const a=Math.cos(theta),b=Math.sin(theta);
      const f=(Math.abs(a)**power+Math.abs(b)**power)**(-1/power);
      const x=r*rx*f*a,y=r*ry*f*b;
      const nx=pole?0:-dz*Math.sign(a)*Math.abs(a*f)**(power-1)/rx;
      const ny=pole?0:-dz*Math.sign(b)*Math.abs(b*f)**(power-1)/ry;
      const nz=pole?(j===0?1:-1):dr;
      const inv=1/Math.hypot(nx-rake*nz,ny,nz);
      pos.push(x,y,z+rake*x);
      nor.push((nx-rake*nz)*inv,ny*inv,nz*inv);
      uv.push(.5+x/(2*rx),.5+y/(2*ry));
    }
    if(j>0)for(let k=0;k<segments;k++){
      const next=(k+1)%segments;
      if(j===1)idx.push(prev,base+k,base+next);
      else if(pole)idx.push(prev+k,base,prev+next);
      else idx.push(prev+k,base+k,base+next, prev+k,base+next,prev+next);
    }
    prev=base;
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(idx);
  return geometry;
}
const lensX=.209,lensY=.155,lensPower=2.60;
function opticalMaterial(dial,radius,lens,calendar){
  const mat=new T.ShaderMaterial({
    uniforms:{faceMap:{value:dial},radius:{value:radius},lightMove:light,edgeTint:ice,
      wearAmount:wear,wearTex:{value:null}},
    // Only the outward surface is blended. Each solid includes an underside
    // so the crystal is still visible from the back in the exploded view.
    transparent:true,depthWrite:false,side:T.FrontSide,toneMapped:false,
    vertexShader:`
      varying vec3 xyz,vNormal,vEye,viewDir,localN;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vNormal=normalize(normalMatrix*normal);
        localN=normal;
        viewDir=normalize(-mv.xyz);
        vEye=normalize(viewDir*mat3(modelViewMatrix));
        xyz=position;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec4 lightMove;
      uniform vec3 edgeTint;
      uniform sampler2D faceMap;
      uniform sampler2D wearTex;
      uniform float wearAmount;
      uniform float radius;
      varying vec3 xyz,vNormal,vEye,viewDir,localN;
      float softStrip(float v,float a,float b,float w){
        return smoothstep(a-w,a+w,v)*(1.-smoothstep(b-w,b+w,v));
      }
      float oval(vec2 xy){
        vec2 q=abs(xy/vec2(${lensX},${lensY}));
        return pow(pow(q.x,${lensPower})+pow(q.y,${lensPower}),1./${lensPower});
      }
      void main(){
        vec3 e=normalize(viewDir),n=normalize(vNormal);
        vec3 eyeLocal=normalize(vEye),nn=normalize(localN);
        float incidence=clamp(dot(n,e),0.,1.);
        float grazing=1.-incidence;
        float fresnel=.008+.992*pow(grazing,5.);
        vec3 ray=reflect(-e,n);
        float along=dot(xyz.xy,vec2(.9,.38))-.48*n.x+.17*n.y;
        float dist=along-lightMove.y;
        float sweep=exp(-dist*dist*18.)*lightMove.z;
        float drift=.046*sin(.76*lightMove.x);
        float across=.805*ray.y+.315*ray.x+.12*ray.z+.54*xyz.y-.243*xyz.x-drift;
        float side=.91*ray.x-.34*ray.y-.08*ray.z+.43*xyz.x+.18*xyz.y;
        float broad=softStrip(across,.585,.927,.112);
        float seam=softStrip(across,.496,.531,.023);
        float strip=softStrip(side,-.835,-.682,.047)*(1.-smoothstep(.32,.81,across));
        float glow=.055*broad+.029*seam+.038*strip+.059*sweep;
        // Residual blue/violet reflection from the anti-reflective coating.
        // At extreme grazing angles it desaturates toward the softbox colour.
        float indigo=smoothstep(.11,.76,grazing)*(1.-smoothstep(.78,1.,grazing));
        vec3 coat=mix(vec3(.76,.87,1.),vec3(.235,.454,.962),indigo);
        coat=mix(coat,edgeTint,.032);
        float specks=texture2D(wearTex,xyz.xy*.548+vec2(.493,.572)).a;
        float sparkle=wearAmount*specks*smoothstep(.021,.105,glow+.15*fresnel);
        glow+=.11*sparkle;
        `+(lens?`
          // Refract into the curved top, then project to the recessed date.
          // Edge compression leaves the aperture visible and avoids clipping
          // the numerals. The date fades as the two pieces move apart.
          float rho=oval(xyz.xy/radius);
          vec3 transmitted=refract(-eyeLocal,nn,.568);
          vec2 slope=clamp(transmitted.xy/max(-transmitted.z,.41),vec2(-.86),vec2(.86));
          vec2 st=xyz.xy/(2.*radius);
          vec2 bend=slope*((.096+xyz.z)/(2.*radius))*vec2(.49,.356);
          float shoulder=smoothstep(.63,1.,rho);
          vec2 uv=vec2(.851,.5)+st*(.829+.151*shoulder)+bend;
          vec2 split=st*.0065*shoulder;
          vec3 date=texture2D(faceMap,uv).rgb;
          date.r=texture2D(faceMap,uv+split).r;
          date.b=texture2D(faceMap,uv-split).b;
          float attached=(1.-smoothstep(.002,.119,lightMove.w))*smoothstep(.17,.535,eyeLocal.z);
          attached*=smoothstep(.016,.44,nn.z);
          float bevel=smoothstep(.86,.994,rho);
          float edgeLine=softStrip(rho,.915,.964,.022);
          float glint=softStrip(across,.558,.641,.039);
          float aperture=.24+.76*smoothstep(.34,.89,rho);
          float reflectance=min(.83,.71*fresnel+.45*bevel+(.28*glow+.054*glint)*aperture);
          vec3 colour=date*(1.-.27*shoulder);
          colour=mix(colour,coat,reflectance);
          colour+=vec3(.73,.865,1.)*(.079*edgeLine+(.10*glint+glow*.52)*aperture);
          vec3 blank=coat*(.54+.32*bevel)+glow;
          float clearAlpha=min(.80,.022+glow+.48*fresnel+.18*bevel+.11*edgeLine);
          gl_FragColor=vec4(mix(blank,colour,attached),mix(clearAlpha,.993,attached));
        `:`
          float r=length(xyz.xy)/radius;
          float bevel=smoothstep(.981,.999,r);
          float lip=softStrip(r,.964,.987,.004);
          float edgeBar=.25*broad+.16*seam+.20*strip+.12*sweep;
          float ar=.058*indigo+.038*lip+.018*lightMove.w;
          float alpha=min(.73,.002+glow+.47*fresnel+ar+bevel*(.104+edgeBar));
          vec3 colour=coat*(.83+edgeBar)+glow;
          `+(calendar?`
            float lensR=radius-.022;
            float foot=oval((xyz.xy-vec2(.702*lensR,0.))/lensR);
            float contact=softStrip(foot,.939,1.022,.030)*smoothstep(.1,.48,eyeLocal.z);
            colour*=1.-.83*contact;
            alpha=min(.79,alpha+.195*contact);
          `:'')+`
          gl_FragColor=vec4(colour,alpha);
        `)+`
        #include <colorspace_fragment>
      }`
  });
  mat.onBeforeCompile=shader=>{shader.uniforms.wearTex.value=wearMap()};
  return mat;
}
export function crystal(model,radius,texture){
  const group=new T.Group();
  const profile=[
    [0,.0137],[.25,.0135],[.52,.0128],[.75,.0118],[.91,.0109],
    [.970,.01045],[.984,.01025],[.991,.0095],[.997,.007],[1,.0031],
    [1,-.0069],[.998,-.0101],[.992,-.0129],[.982,-.0135],[.92,-.0135],[0,-.0135]
  ];
  const glass=opticalProfile(radius,radius,2,profile,136);
  const cover=new T.Mesh(glass,opticalMaterial(texture,radius,false,model!==1));
  cover.name='Zafiro';
  cover.position.z=.253;
  cover.renderOrder=6;
  group.add(cover);
  if(model!==1){
    const r=radius-.022;
    const dome=[
      [0,.0578],[.13,.05715],[.26,.055],[.39,.0515],[.52,.0464],
      [.64,.0401],[.75,.0329],[.84,.0256],[.913,.0187],[.963,.0124],
      [.991,.0077],[1,.0046],[.997,.0025],[.984,.00065],[.948,-.00032],
      [.82,-.00042],[0,-.00042]
    ];
    const geom=opticalProfile(lensX*r,lensY*r,lensPower,dome,56,-.0062);
    const loupe=new T.Mesh(geom,opticalMaterial(texture,r,true,true));
    loupe.name='Lupa de fecha';
    loupe.position.set(.702*r,0,.2651);
    loupe.renderOrder=8;
    group.add(loupe);
  }
  return group;
}
