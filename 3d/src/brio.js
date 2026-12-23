import * as T from 'three';
import { waterOptics, fineSpray, caustics } from './water.js';
import { lightDrink,wedgeShadow } from './drink-studio.js';
import { citrus } from './citrus.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';

const { PI,sin,cos,max,min,pow,floor }=Math, tau=PI*2;
const contact=.15,open=.43;
const ease=(x,a=0,b=1)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const add=(parent,geo,mat,x=0,y=0,z=0)=>{
  const item=new T.Mesh(geo,mat);
  parent.add(item);item.position.set(x,y,z);return item;
};

// Move a broad studio light through the final exposure. Multiplication keeps
// pixels outside the products black, including the spaces between droplets.
function lightSweep(scene){
  const progress={value:0};
  const material=new T.ShaderMaterial({
    transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
    blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.ZeroFactor,
    blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
    uniforms:{progress},
    vertexShader:`
      varying vec2 screen;
      void main(){
        screen=position.xy;
        gl_Position=vec4(screen,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 screen;
      uniform float progress;
      void main(){
        float beam=progress*3.54-1.51-dot(screen,vec2(.48,-.52));
        float lit=smoothstep(-.48,.31,beam);
        float glint=1.-smoothstep(.0,.31,abs(beam-.04));
        vec3 exposure=mix(vec3(.028,.012,.016),vec3(1.),lit);
        exposure+=vec3(.24,.18,.11)*glint;
        gl_FragColor=vec4(exposure,1.);
      }`
  });
  const layer=add(scene,new T.PlaneGeometry(2,2),material);
  layer.frustumCulled=false;
  layer.renderOrder=11;
  return value=>{
    progress.value=value;
    layer.visible=value<1;
  };
}
// Each bead retains its original anchor, two radii and the slope of the can.
// Project the curved surface in the shader instead of drawing 1M tiny faces.
function condensation(buffer,labelMap,{keyDir,toWedge,wedgeLight}){
  const geo=new T.InstancedBufferGeometry();
  const beads=new T.InstancedInterleavedBuffer(new Int16Array(buffer),6);
  geo.setIndex([0,1,2,0,2,3]);
  geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));
  geo.setAttribute('centerDew',new T.InterleavedBufferAttribute(beads,3,0));
  geo.setAttribute('shapeDew',new T.InterleavedBufferAttribute(beads,3,3));
  geo.instanceCount=beads.count;
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{label:{value:labelMap},keyDir,toWedge,wedgeLight},
    vertexShader:/* glsl */`
      ${wedgeShadow}
      attribute vec3 centerDew,shapeDew;
      varying float exposed;
      varying vec2 disk;
      varying vec3 N,X,Y,V;
      varying vec4 film;
      void main(){
        vec3 center=centerDew/16000.;
        vec2 radius=shapeDew.xy/500000.;
        float tilt=shapeDew.z/30000.;
        vec2 radial=normalize(center.xz);
        vec3 n=vec3(radial.x*cos(tilt),-sin(tilt),radial.y*cos(tilt));
        vec3 x=vec3(radial.y,0.,-radial.x),y=cross(n,x);
        N=normalize(normalMatrix*n);
        X=normalize(normalMatrix*x);
        Y=normalize(normalMatrix*y);
        V=normalize(-(modelViewMatrix*vec4(center,1.)).xyz);
        exposed=1.;
        if(wedgeLight>0. && center.y<.45){
          vec3 q=(toWedge*modelMatrix*vec4(center,1.)).xyz;
          exposed=(1.-.8*wedgeRay(q,keyDir,.24))*(1.-.6*exp(-2.5*max(0.,cutDistance(q))));
        }
        // Unwrap the actual print. The small correction follows the curved shoulders.
        float u=.5+atan(radial.x,radial.y)*.15915494;
        float v=.49442-center.y*.2676;
        float neck=max(0.,center.y-1.48),foot=max(0.,-center.y-1.55);
        v+=.49*foot*foot-.35*neck*neck;
        film=vec4(u,v,radius.x*.15915494/length(center.xz),-radius.y*.2676);
        // Extra room for the contact shadow only. The water ends at r=1.
        disk=position.xy*1.34;
        vec3 p=center+x*disk.x*radius.x+y*disk.y*radius.y+n*.34*radius.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:/* glsl */`
      varying vec2 disk;
      varying vec3 N,X,Y,V;
      varying vec4 film;
      varying float exposed;
      uniform vec3 keyDir;
      uniform sampler2D label;
      void main(){
        // Antialias using the projected footprint, also for subpixel glints.
        vec2 dx=dFdx(disk),dy=dFdy(disk);
        float px=sqrt(max(dot(dx,dx),dot(dy,dy)));
        float aa=clamp(.53*px,.03,.78);
        float detail=1.-smoothstep(.23,1.72,px);
        float r=length(disk);
        float cover=1.-smoothstep(1.-aa,1.+.56*aa,r);
        vec3 key=keyDir;
        vec2 axis=vec2(dot(X,key),dot(Y,key));
        axis*=inversesqrt(dot(axis,axis)+.035);
        float shadow=1.-smoothstep(.74-aa*.44,1.11+.32*aa,length(disk+.19*axis));
        shadow*=.34*detail*(1.-cover)*exposed;
        if(cover+shadow<.001)discard;
        float h=sqrt(max(0.,1.-r*r));
        vec3 D=X*disk.x+Y*disk.y;
        vec3 n=normalize(.68*D+N*(.18+h));
        // Refract through the cap into the tangent plane of the printed label.
        vec3 ray=refract(-V,n,.7502);
        vec2 bent=disk+vec2(dot(ray,X),dot(ray,Y))*(.70*h/max(.48,-dot(ray,N)));
        vec2 uvPrint=film.xy+bent*film.zw;
        vec3 ink=sRGBTransferOETF(textureGrad(label,uvPrint,dx*film.zw,dy*film.zw)).rgb;
        float lit=clamp(dot(N,key)*.72+.21,.08,.9)*sqrt(exposed);
        float edge=smoothstep(.57,1.,r);
        float down=-dot(disk,axis);
        // Warm light concentrates in a crescent opposite the key.
        float caustic=smoothstep(.07,.86,down)*(1.-smoothstep(.78,1.02,r));
        vec3 base=ink*lit*(.75-.42*edge+.48*caustic)+vec3(.61,.25,.095)*caustic*lit;
        vec3 halfKey=normalize(key+V);
        vec3 halfRim=normalize(vec3(.97,.24,-.29)+V);
        vec3 R=reflect(-V,n);
        float shine=pow(max(0.,dot(n,halfKey)),mix(18.,84.,detail))*exposed;
        shine+=.68*pow(max(0.,dot(n,halfRim)),mix(19.,83.,detail));
        float card=(R.x+.17*R.y+.73)/(.075+.14*(1.-detail));
        shine+=.55*exp(-card*card)*smoothstep(-.2,.5,R.y)*exposed;
        shine=clamp(shine*(.055+1.29*detail)*(.37+.73*lit),0.,1.);
        vec3 color=mix(base,vec3(1.,.99,.963),shine);
        float whiteInk=smoothstep(.36,.89,ink.g);
        float density=mix(1.,.29+.2*detail,whiteInk);
        float surface=cover*mix((.053+detail*(.36+.22*edge+.12*caustic))*density,1.,shine);
        shadow*=density;
        float alpha=surface+shadow;
        gl_FragColor=vec4(color*surface/max(.0001,alpha),alpha);
      }`
  });
  const mesh=new T.Mesh(geo,material);
  mesh.frustumCulled=false;
  mesh.renderOrder=-1;
  return mesh;
}

// Thin film on the orange and the lid. Keep the geometry, avoid an extra
// transmission render pass and its black fringes on a transparent canvas.
function juice(){
  return new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:/* glsl */`
      varying vec3 N;
      void main(){
        N=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:/* glsl */`
      varying vec3 N;
      void main(){
        vec3 n=normalize(N);
        float rim=pow(1.-abs(n.z),3.);
        float light=pow(max(.0,dot(n,normalize(vec3(-.4,.42,.83)))),24.);
        gl_FragColor=vec4(vec3(.99,.95,.87),.012+.148*rim+.69*light);
      }`
  });
}

async function asset(path){
  const response=await fetch(path);
  if(!response.ok)throw new Error(path+' ('+response.status+')');
  return response.arrayBuffer();
}

async function liquidGeometry(decoder,buffer){
  await decoder.ready;
  const [count,total,bytes]=new Uint32Array(buffer,0,3);
  const packed=new Int16Array(count*4);
  const indices=new Uint32Array(total);
  decoder.decodeGltfBuffer(new Uint8Array(packed.buffer),count,8,new Uint8Array(buffer,12,bytes),'ATTRIBUTES');
  decoder.decodeGltfBuffer(new Uint8Array(indices.buffer),total,4,new Uint8Array(buffer,12+bytes),'TRIANGLES');
  const position=new Float32Array(count*3);
  const chord=new Uint8Array(count);
  for(let i=0;i<count;i++){
    for(let k=0;k<3;k++)position[3*i+k]=packed[4*i+k]*.0001;
    chord[i]=packed[4*i+3]||80;
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(position,3));
  geometry.setAttribute('chord',new T.BufferAttribute(chord,1));
  geometry.setIndex(new T.BufferAttribute(indices,1));
  geometry.computeVertexNormals();
  return geometry;
}

export async function createBrio(envTexture,initialRenderer,onCanReady){
  const decoderPath='./media/jbl/meshopt.js';
  const decoder=import(decoderPath).then(module=>module.MeshoptDecoder);
  const loader=decoder.then(meshopt=>new GLTFLoader().setMeshoptDecoder(meshopt));
  const read=async name=>{
    const [reader,bytes]=await Promise.all([loader,asset('./media/'+name+'.bin')]);
    return reader.parseAsync(bytes,'');
  };
  const glass=juice(),fruit=new T.Group();
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(25.8,1,.1,30);
  scene.environment=envTexture;
  camera.position.z=11;
  const product={scene,camera,render};
  const expose=lightSweep(scene);
  let can,light,cascade;
  // Draw the opening frame as soon as the label, lid and dew are ready.
  // All three downloads still run in parallel. Never advance a partial shot.
  const opening=Promise.all([
    read('lata-web'),new T.TextureLoader().loadAsync('./media/lata-lid.webp').catch(()=>null)
  ]).then(async ([cola,lid])=>{
    const dew=await cola.parser.getDependency('bufferView',cola.parser.json.extras.dewView);
    can=cola.scene.getObjectByName('lata_cocacola');
    can.scale.setScalar(1.055);
    can.getObjectByName('rocio_tapa').material=glass;
    light=lightDrink(scene,can,fruit,lid);
    can.add(condensation(dew,can.getObjectByName('cuerpo').material.map,light.uniforms));
    scene.add(can);
    onCanReady?.(product);
  });
  const [,orange,water]=await Promise.all([
    opening,read('naranja-web'),
    Promise.all([decoder,asset('./media/splash.bin')]).then(([meshopt,bytes])=>liquidGeometry(meshopt,bytes))
  ]);
  fruit.add(...orange.scene.getObjectByName('naranja_sanguina').children);
  citrus(fruit,glass,light.uniforms);
  let seed=39322;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);

  cascade=splash(rand,water,light.uniforms,initialRenderer);
  scene.add(cascade.group,fruit);
  if(initialRenderer?.extensions.has('KHR_parallel_shader_compile')){
    initialRenderer.compile(cascade.group,camera,scene);
    initialRenderer.compile(fruit,camera,scene);
  }
  function render(renderer,aspect,progress,t=0,motionX=0,motionY=0,reveal=1){
    const p=max(0,min(1,progress)),turn=min(1,p*2),b=ease(p,.5,1);
    const a=turn*(.5+turn*(2.-1.5*turn));
    // Pass through contact without switching acceleration. Let the lift
    // overlap the end of the plunge so the can never stops at the bottom.
    const descent=min(1,p/.295);
    const plunge=1-(1-descent)**3*(1+2*descent+3*descent*descent);
    const dip=plunge*(1-ease(p,.19,open));
    const impact=ease(p,.07,.29)*(1-ease(p,.29,.57));
    const portrait=ease(aspect,.54,.695)*(1-ease(aspect,.76,.98));
    const approach=1-ease(reveal);
    // Move in on the can on phones, retaining headroom below the signature.
    const phone=1-ease(aspect,.63,.99);
    const zoom=min((1-.062*a-.055*b-.043*(1-plunge))*(1-.036*impact-.105*portrait),aspect*(.89+.21*phone))*(1-.105*approach);
    camera.position.y=(.08+.26*ease(aspect,.53,.71))*(1-ease(aspect,.71,.97));
    if(camera.aspect!==aspect||camera.zoom!==zoom){
      camera.aspect=aspect;
      camera.zoom=zoom;
      camera.updateProjectionMatrix();
    }
    can.rotation.order='ZXY';
    can.rotation.set(.14+.32*a-.22*b+.034*sin(t*.92)+motionY*.066,
      -.045+.105*a-.1*b+.071*sin(.63*t)+motionX*.10,
      .16-.51*a+.48*b+.03*cos(t*.86));
    const fit=min(1,aspect/.94);
    can.position.set(-.025-.14*a+(.53+.13*fit)*b,
      .025-.03*a-.126*impact+.37*(1-plunge)-.145*dip,-.55+.88*a-.68*b);
    const entry=ease(p,.17,.5);
    const arc=4*entry*(1-entry);
    // Keep the tip out of view until the start of the upward arc, even on
    // extra tall screens. Project the lower edge at the fruit's depth.
    const below=max(0,9.95*Math.tan(camera.fov*PI/360)/zoom-camera.position.y-2.84);
    fruit.visible=p>.17;
    fruit.scale.setScalar(.46+.35*entry+.25*b);
    fruit.position.set(.83-.25*entry-1.49*b+.08*motionX+.18*arc,
      -3.35-below+(2.39+below)*entry+.39*b+.05*sin(t+.6),1.54+.19*b+.77*b*(1-b));
    fruit.rotation.order='ZXY';
    fruit.rotation.set(-.61+.245*b+.092*sin(.66*t)-.12*motionY,
      -.47-.14*b+.1*motionX+.085*sin(t*.71),
      -.65+1.06*entry+.16*arc-.42*b+.067*cos(.73*t));
    // Keep the chosen three-quarter view independent of when the viewer
    // scrolled. Retain a small amount of idle motion and pointer response.
    const hold=.84*ease(p,.35,.5)*(1-b);
    if(hold>0){
      const settle=(live,pose)=>live+(pose-live)*hold;
      can.rotation.set(settle(can.rotation.x,.444),settle(can.rotation.y,-.04),settle(can.rotation.z,-.347));
      can.position.y=settle(can.position.y,.048);
      fruit.rotation.set(settle(fruit.rotation.x,-.54),settle(fruit.rotation.y,-.5),settle(fruit.rotation.z,.48));
      // Stabilize the final drift without pulling the whole trajectory
      // up to the resting point while the wedge is still entering.
      fruit.position.x-=hold*(.02+.08*motionX);
      fruit.position.y+=hold*(.02-.05*sin(t+.6));
    }
    // Keep the original float independent of the settled camera framing.
    can.position.y+=.045*sin(.97*t);
    can.rotation.y-=.38*approach;
    can.rotation.z+=.14*approach;
    fruit.position.y-=.22*approach;
    fruit.rotation.z+=.29*approach;
    light.update(camera,p,t,entry,a,b,motionX,motionY);
    light.uniforms.lightPan.value-=.42*approach;
    expose(ease(reveal,0,.82));
    const splashPhase=p-.26*(1-ease(reveal,.08,.96));
    cascade?.update(splashPhase,t,motionX,motionY,aspect,phone,can.matrix);
    cascade?.illuminate(renderer,camera);
    renderer.render(scene,camera);
  }
  return product;
}

// Surface and individual droplets share the scroll clock.
function splash(rand,water,{toCan,toWedge,wedgeLight,keyDir,splashLight},initialRenderer){
  const group=new T.Group();
  const rim=new T.Matrix4(),source=new T.Matrix4(),base=new T.Vector3();
  const uniforms={toCan,toWedge,wedgeLight,keyDir,clock:{value:0},phase:{value:0},rise:{value:0},
    launch:{value:0},rim:{value:rim}};
  const optics=waterOptics(group,uniforms);
  const {sheet,bead}=optics;
  const body=add(group,water,sheet);
  body.frustumCulled=false;
  const spawn=[];
  const points=water.getAttribute('position');
  for(let i=0;i<1390;i++){
    const pt=new T.Vector3().fromBufferAttribute(points,floor(rand()*points.count));
    const d=new T.Vector3(pt.x*.65+rand()-.5,rand()*1.56-.31,rand()-.5).normalize();
    const spread=.175+.62*pow(rand(),1.64);
    pt.x+=spread*(rand()-.5)*2;
    pt.y+=spread*(rand()-.35)*2;
    pt.z+=spread*(rand()+.15);
    const r=.006+.039*pow(rand(),5);
    spawn.push({pt,d,r});
  }
  // The quad bounds each bead. Its curved surface is resolved per pixel.
  const shape=new T.PlaneGeometry(2.32,2.32),drops=new T.InstancedMesh(shape,bead,spawn.length);
  const obj=new T.Object3D(),flight=[];
  spawn.forEach(({pt,d,r},i)=>{
    obj.position.copy(pt);
    obj.scale.set(r*.83,r*(.86+pow(rand(),3)*1.21),r*.91);
    obj.rotation.z=Math.atan2(-d.x,d.y);
    obj.updateMatrix();drops.setMatrixAt(i,obj.matrix);
    const speed=1.13-5.5*r;
    flight.push((.41*pt.x+.85*d.x)*speed,(1.1*d.y+(rand()-.5)*2.44+1.)*speed,.53*rand(),rand()*tau);
  });
  shape.setAttribute('flight',new T.InstancedBufferAttribute(new Float32Array(flight),4));
  drops.frustumCulled=false;drops.renderOrder=2;group.add(drops);
  optics.link();
  group.add(fineSpray(spawn,rand,uniforms,water));
  const illuminate=caustics(water,group,uniforms,splashLight,initialRenderer);
  return {group,illuminate,update(p,t,x,y,aspect,phone,canMatrix){
    const rise=ease(p,.06,.46),drift=ease(p,.5,1);
    group.visible=p>contact;
    if(!group.visible)return;
    uniforms.rise.value=ease(p,contact,contact+.063);
    const compact=1.-ease(aspect,.93,1.32);
    // First the leading edge displaces the water; only then do the jets
    // stretch vertically. Keep a wider wake in landscape.
    group.position.set(.05*x,-2.28*(1-rise)-.205*drift+.048*sin(.93*t)+.055*y,.065*cos(t*.8));
    const radial=.6+.4*rise+.052*drift;
    // Pull in just the lateral jets so the larger product still fits.
    group.scale.set(radial*(1-.24*compact-.09*phone),.19+.81*rise+.052*drift,radial);
    group.rotation.set(.032*sin(t*.73)-.05*y,.12*x+.43*(p-.5),-.25*(1-rise)-.17*drift+.03*sin(t*.62));
    uniforms.launch.value=min(1,(p-contact)/(open-contact));
    if(p<open){
      // Express the moving base in the local coordinates of the splash.
      // Preserve the rotation and width of the fully opened sheets.
      group.updateMatrix();
      base.set(0,-1.765,0).applyMatrix4(canMatrix);
      rim.copy(group.matrix).invert().multiply(source.makeTranslation(base));
    }
    uniforms.clock.value=t;uniforms.phase.value=p-.5;
    optics.begin();
  }};
}
