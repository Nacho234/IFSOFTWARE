import * as T from 'three';

const { PI,sin,cos,max,min,pow,floor }=Math, tau=PI*2;
const ease=(x,a=0,b=1)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const add=(parent,geo,mat,x=0,y=0,z=0)=>{
  const item=new T.Mesh(geo,mat);
  parent.add(item);item.position.set(x,y,z);return item;
};
const lathe=profile=>new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),112);
const metal=(color,roughness=.25,metalness=.94)=>new T.MeshStandardMaterial({color,roughness,metalness});

function wordmark(){
  const cv=document.createElement('canvas');cv.width=1536;cv.height=640;
  const c=cv.getContext('2d');
  c.font='300px BBC,Impact,Arial,sans-serif';
  const label='BRÍO', box=c.measureText(label);
  c.scale(1490/(box.actualBoundingBoxLeft+box.actualBoundingBoxRight),605/(box.actualBoundingBoxAscent+box.actualBoundingBoxDescent));
  c.fillStyle='white';c.fillText(label,box.actualBoundingBoxLeft+6,box.actualBoundingBoxAscent+6);
  const mask=new T.CanvasTexture(cv);mask.anisotropy=4;
  return mask;
}

// Relief in cylindrical coordinates, including the trails left by fast drops.
function dew(rand){
  const W=2048,H=1280,a=new Uint8Array(W*H);
  const bead=(x,y,r,h,amplitude=1)=>{
    for(let j=max(0,floor(y-h));j<min(H,y+h);j++){
      const v=(j-y)/h;
      for(let i=floor(x-r);i<x+r;i++){
        const u=(i-x)/r, d=1-u*u-v*v;
        if(d<=0)continue;
        const k=j*W+(i+W)%W;
        a[k]=max(a[k],floor(252*amplitude*Math.sqrt(d)));
      }
    }
  };
  for(let k=0;k<10900;k++){
    const x=rand()*W,y=rand()*H,r=.64+pow(rand(),6)*5.6;
    bead(x,y,r,r*(1+.4*rand()));
  }
  for(let k=0;k<95;k++){
    const x=rand()*W,y=(.12+rand()*.82)*H,r=2+6*rand();
    const len=pow(rand(),1.9)*220,f=rand()*12;
    for(let n=0;n<len;n+=2){
      const h=r*(.41+.15*sin(n*.17+f)+.1*sin(n*.27)+.2*rand());
      bead(x+2.5*sin(.08*n)+2*sin(.032*n),y+n,h,4+.8*h,.65);
    }
    bead(x,y,r,r*(1.1+rand()*.5));
  }
  const tex=new T.DataTexture(a,W,H,T.RedFormat);
  tex.generateMipmaps=true;tex.wrapS=T.RepeatWrapping;
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  return tex;
}

const common=/* glsl */`
  float sq(float x){return x*x;}
  float gauss(float d,float s){return exp(-sq(d/s));}
  float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
`;
const vertexShader=/* glsl */`
  varying vec3 local,N,world;
  void main(){
    local=position;
    vec4 p=modelMatrix*vec4(position,1.);
    N=normalize(mat3(modelMatrix)*normal);
    world=p.xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`;

function tinMaterial(rand){
  return new T.ShaderMaterial({
    uniforms:{logo:{value:wordmark()},heightMap:{value:dew(rand)}},
    vertexShader,
    fragmentShader:common+/* glsl */`
      uniform sampler2D logo,heightMap;
      varying vec3 local,N,world;
      void main(){
        vec3 v=normalize(cameraPosition-world);
        float angle=atan(local.x,local.z);
        vec2 q=vec2(angle/6.2831853+.5,local.y/3.927+.5);
        vec2 uv=vec2(.5+(local.y-.045)/3.,.5-(angle+.07)/1.24);
        float label=texture2D(logo,clamp(uv,0.,1.)).r;
        float h=texture2D(heightMap,q).r;
        vec2 dx=vec2(1./2048.,0.),dy=vec2(0.,1./1280.);
        vec2 g=vec2(texture2D(heightMap,q-dx).r-texture2D(heightMap,q+dx).r,
                    texture2D(heightMap,q-dy).r-texture2D(heightMap,q+dy).r);
        vec3 n=normalize(N),gn=normalize(n+vec3(g.x,g.y,.0)*1.43);
        float a=dot(n,normalize(vec3(-.77,.34,.77)));
        float visible=max(0.,dot(n,v));
        float key=smoothstep(.10,1.,a);
        float edge=pow(1.-visible,2.);
        float stripe=dot(n,normalize(vec3(.88,-.32,.03)));
        float x=dot(gn,normalize(vec3(.88,-.32,.03)));
        float level=.195+.32*key*key+.4*gauss(stripe+.36,.175)+.25*edge;
        level+=.22*gauss(stripe-.82,.084);
        level*=1.-.32*smoothstep(1.62,1.935,abs(local.y));
        level*=.86+.14*smoothstep(-1.5,.6,local.y);
        vec3 ruby=vec3(1.05,.07,.029)*level+vec3(.046,.0,.0);
        ruby+=vec3(.245,.055,.0)*gauss(x+.76,.067);
        vec3 cream=vec3(1.,.826,.66)*(.49+.625*level);
        vec3 col=mix(ruby,cream,label);
        float shine=gauss(x+.37,.13)*.39+gauss(x+.53,.018)*.26+gauss(x+.85,.025)*.81;
        shine+=gauss(x-.83,.047)*.37+gauss(x-.78,.011)*.18;
        shine+=1.38*pow(max(0.,dot(gn,normalize(vec3(-.5,.48,.68)))),72.);
        col+=vec3(1.,.55,.42)*shine*(1.-label*.73);
        col+=vec3(.61,.096,.025)*edge;
        float wet=smoothstep(.05,.7,h);
        col*=1.-.47*wet+.38*g.y;
        float glitter=pow(max(0.,dot(gn,normalize(vec3(-.46,.52,.79)))),23.)
                      +.65*pow(max(0.,dot(gn,normalize(vec3(.32,-.6,.75)))),32.);
        col+=wet*vec3(1.,.9,.76)*min(1.,1.88*glitter+.4*max(0.,-g.y));
        col*=1.-.34*gauss(local.y-1.942,.047);
        col+=vec3(.047,.034,.028)*(hash(floor(q*vec2(3450.,2150.)))-.5);
        gl_FragColor=vec4(col,1.);
      }
    `
  });
}

// The stamped face and rolled rim pick up different strips of the studio.
function lidSurface(){
  return new T.ShaderMaterial({vertexShader,
    fragmentShader:common+/* glsl */`
      varying vec3 local,N,world;
      void main(){
        vec2 xy=local.xz;
        float r=length(xy),a=atan(xy.y,xy.x);
        vec3 v=normalize(cameraPosition-world);
        float dist=dot(normalize(N),v);
        float strip=xy.x*.79+xy.y*.36+dist*.79-.2;
        float level=.52+.38*gauss(strip+.235,.24)+.14*gauss(strip-.49,.079)-.24*strip;
        level-=.24*smoothstep(.59,.68,r)+.18*gauss(r-.61,.013);
        float lid=length((xy-vec2(0.,-.295))*vec2(.89,1.));
        level-=.16*gauss(lid-.3,.015);
        level+=.039*sin(r*334.+a*.14);
        float shade=length((xy-vec2(.046,.133))*vec2(1.55,1.));
        level-=.31*(1.-smoothstep(.32,.485,shade));
        float speck=(hash(floor(xy*567.))-.5)*.165;
        gl_FragColor=vec4(vec3(1.,.942,.915)*(level+speck),1.);
      }`
  });
}

function buildCan(rand){
  const group=new T.Group();
  add(group,lathe([[.8,-1.965],[.825,-1.95],[.849,-1.913],[.88,-1.873],[.96,-1.816],[.987,-1.784],[.997,-1.747],[1,-1.717],[1,1.69],[.997,1.728],[.986,1.76],[.969,1.785],[.896,1.865],[.867,1.91],[.856,1.946],[.856,1.983]]),tinMaterial(rand));
  const silver=metal(0xb2acac,.255), dull=metal(0x857c7c,.34),dark=metal(0x302626,.26),line=metal(0x63575a,.34);
  add(group,lathe([[.856,1.956],[.876,1.961],[.887,1.973],[.889,2.013],[.882,2.032],[.87,2.041],[.852,2.039],[.836,2.024],[.827,2.007],[.82,1.958],[.813,1.939],[.801,1.93],[.777,1.929],[.759,1.935],[.739,1.95],[.717,1.957],[.686,1.958],[.674,1.954],[.672,1.946],[.666,1.941],[.658,1.945],[.648,1.95],[0,1.95]]),silver);
  add(group,lathe([[0,-1.904],[.526,-1.918],[.64,-1.954],[.71,-1.994],[.73,-2],[.79,-2],[.82,-1.99],[.84,-1.96],[.86,-1.922]]),silver);
  function ring(x,y,z,r,t,mat,ratio=1){
    const o=add(group,new T.TorusGeometry(r,t,8,68),mat,x,y,z);
    o.rotation.x=-PI/2;o.scale.x=ratio;
    return o;
  }
  function plate(x,y,z,r,h,mat,ratio=1){
    const o=add(group,new T.CylinderGeometry(r,r,h,56),mat,x,y,z);
    o.scale.x=ratio;return o;
  }
  const panel=add(group,new T.CircleGeometry(.649,104),lidSurface(),0,1.952,0);
  panel.geometry.rotateX(-PI/2);
  ring(0,1.938,0,.79,.009,dark);
  ring(0,1.955,0,.666,.005,line);
  ring(0,1.956,-.3,.294,.012,line,1.15);
  ring(0,1.959,-.3,.276,.008,silver,1.15);
  plate(0,1.962,.149,.363,.005,dark,.67);
  for(const side of [-1,1]){
    const o=ring(side*.39,1.949,.217,.206,.014,silver,.19);
    o.rotation.z=side*.42;
  }
  const tab=new T.Shape();
  tab.absellipse(0,0,.227,.362,0,tau,false,0);
  for(const [y,w,h] of [[-.09,.132,.08],[.132,.148,.136]]){
    const hole=new T.Path();hole.absellipse(0,y,w,h,0,tau,true,0);tab.holes.push(hole);
  }
  const opener=add(group,new T.ExtrudeGeometry(tab,{depth:.018,bevelEnabled:true,bevelSegments:3,bevelSize:.022,bevelThickness:.014,curveSegments:24}),dull,0,1.995,.148);
  opener.rotation.x=PI/2+.044;
  plate(0,1.987,.055,.079,.03,silver);
  ring(0,2.005,.055,.065,.012,silver);
  ring(0,2.003,.283,.137,.013,dark,1.08);
  const wet=new T.InstancedMesh(new T.SphereGeometry(1,6,4),new T.ShaderMaterial({
    vertexShader:`
      varying vec3 norm;
      void main(){
        norm=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 norm;
      void main(){
        vec3 N=normalize(norm);
        float sun=pow(max(0.,dot(N,normalize(vec3(-.41,.36,.7)))),13.);
        float bottom=pow(max(0.,dot(N,normalize(vec3(.37,-.43,.38)))),8.);
        float edge=pow(1.-max(0.,N.z),2.);
        vec3 color=vec3(.25,.125,.07)*edge+vec3(1.,.93,.85)*(1.43*sun+.84*bottom);
        gl_FragColor=vec4(color,min(1.,.16+.5*edge+sun+bottom));
      }`,
    transparent:true,depthWrite:false
  }),272);
  const item=new T.Object3D();
  let seed=117;
  const pr=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  for(let i=0;i<wet.count;i++){
    const angle=pr()*tau;
    const s=.007+.02*pow(pr(),2.5);
    if(i<96){
      const r=.34+pr()*.449;
      item.position.set(r*cos(angle),1.951,r*sin(angle));
      item.scale.set(s,.76*s,s);
    }else{
      item.position.set(.999*sin(angle),3.39*(pr()-.5),.999*cos(angle));
      item.scale.set(s,s*(1+.56*pr()),s);
    }
    item.updateMatrix();wet.setMatrixAt(i,item.matrix);
  }
  group.add(wet);
  return group;
}


// The same timeline is sampled when the page is scrolled backwards.
export function createBrio(envTexture){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(25.8,1,.1,30);
  scene.environment=envTexture;
  scene.environmentIntensity=.41;
  camera.position.z=11;
  const key=new T.DirectionalLight(0xffe3d8,1.6),rim=new T.DirectionalLight(0xff5d3a,1.96);
  key.position.set(-4,8,3);rim.position.set(6,.2,-5);scene.add(key,rim);
  let seed=39322;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const can=buildCan(rand);
  const cascade=splash(rand),fruit=bloodOrange();
  scene.add(can,cascade.group,fruit);
  function render(renderer,aspect,progress,t=0,motionX=0,motionY=0){
    if(camera.aspect!==aspect){
      camera.aspect=aspect;
      camera.zoom=min(1,aspect*1.19);
      camera.updateProjectionMatrix();
    }
    const p=max(0,min(1,progress)),a=ease(p,0,.5),b=ease(p,.5,1);
    can.rotation.order='ZXY';
    can.rotation.set(.14+.32*a-.22*b+.034*sin(t*.92)+motionY*.066,
      -.045+.105*a-.1*b+.071*sin(.63*t)+motionX*.10,
      .16-.51*a+.48*b+.03*cos(t*.86));
    const fit=min(1,aspect/.94);
    can.position.set(-.025-.12*a+(.46+.13*fit)*b,.025-.03*a+.045*sin(.97*t),-.55+.88*a-.68*b);
    scene.environmentRotation.y=.35+.32*sin(t*.6)+p;
    const entry=ease(p,.23,.55);
    fruit.visible=p>.22;
    fruit.scale.setScalar(.46+.35*entry+.25*b);
    fruit.position.set(.7-.47*entry-1.105*b+.08*motionX,
      -3.35+2.08*entry+.68*b+.05*sin(t+.6),1.54+.19*b);
    fruit.rotation.order='ZXY';
    fruit.rotation.set(-.84+.305*b+.092*sin(.66*t)-.12*motionY,
      -.37-.16*b+.1*motionX+.085*sin(t*.71),
      -.65+.88*entry-.32*b+.067*cos(.73*t));
    cascade.update(p,t,motionX,motionY);
    renderer.render(scene,camera);
  }
  return {scene,camera,render};
}

// A shallow ribbon of water breaks into jets, with a separate ballistics
// pass for beads. Screen-space light strips stay sharp on thin surfaces.
function splash(rand){
  const group=new T.Group();
  const uniforms={clock:{value:0},phase:{value:0},rise:{value:0}};
  function water(kind){
    return new T.ShaderMaterial({
      defines:{[kind]:1},uniforms,
      side:kind==='SHEET'?T.DoubleSide:T.FrontSide,
      transparent:true,depthWrite:false,forceSinglePass:true,
      vertexShader:/* glsl */`
        uniform float clock,phase;
        varying vec3 W,norm;
        #ifdef BEADS
          attribute vec4 flight;
        #endif
        void main(){
          vec3 p=position;
          vec3 normalV=normal;
          #ifdef SHEET
            float u=uv.x*20.;
            float s=sin(u*2.+clock*.48+phase*5.);
            p+=normal*.016*sin(9.*u-clock+uv.y*22.)*(.6+.38*s);
            p.x+=s*.021;
            p.y+=.026*sin(u*1.37-clock*.6);
          #endif
          #ifdef BEADS
            p=(instanceMatrix*vec4(p,1.)).xyz;
            normalV=normalize(mat3(instanceMatrix)*normalV);
            float t=phase+.026*sin(clock*.94+flight.w);
            p+=flight.xyz*t;
            p.y-=2.7*t*t;
          #endif
          vec4 w=modelMatrix*vec4(p,1.);
          W=w.xyz;
          norm=normalize(mat3(modelMatrix)*normalV);
          gl_Position=projectionMatrix*viewMatrix*w;
        }
      `,
      fragmentShader:common+/* glsl */`
        varying vec3 W,norm;
        uniform float rise;
        void main(){
          vec3 n=normalize(norm),v=normalize(cameraPosition-W);
          #ifdef SHEET
            vec3 fn=normalize(cross(dFdx(W),dFdy(W)));
            n=normalize(n+.27*fn*sign(dot(n,fn)));
            n.xy+=vec2(noise(W.xy*39.+W.z*5.)-.5,noise(W.yz*46.+W.x*9.)-.5)*.19;
            n=normalize(n);
          #endif
          vec3 r=reflect(-v,n);
          float fres=pow(1.-abs(dot(v,n)),2.);
          float s=r.x+.18*r.z-.14*r.y;
          float white=1.6*gauss(s+.76,.058)+1.3*gauss(s-.63,.061)
                     +1.9*gauss(r.y+.61,.044)+1.7*gauss(r.y-.78,.078);
          white+=.18*gauss(r.x+.48,.36)+.5*gauss(r.y-.98,.12);
          float side=gauss(s+.12,.14)+.55*gauss(s-.96,.08);
          vec3 ruby=vec3(.98,.18,.07)*side;
          vec3 blue=vec3(.58,.7,1.)*gauss(r.x+.83,.105)*.8;
          vec3 cold=vec3(1.,.915,.892)*white;
          vec3 light=mix(vec3(.115,.077,.076),vec3(.36,.36,.38),fres)+ruby+blue+cold;
          float alpha=.11+.53*fres+.66*white+.43*side+.33*blue.b;
          #ifdef BEADS
            light+=vec3(.95,.7,.58)*pow(max(0.,dot(n,vec3(-.41,.75,.52))),19.);
            alpha+=.19;
          #endif
          gl_FragColor=vec4(light,min(1.,alpha)*rise);
        }
      `
    });
  }
  const sheet=water('SHEET'),bead=water('BEADS');
  const spawn=[];
  // Each path carries a half-width envelope in the fourth coordinate.
  function jet(points,steps,sub,twist,particleCount){
    const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
    const p=new T.PlaneGeometry(1,1,steps,sub),attr=p.getAttribute('position');
    const rng=rand()*14;
    for(let i=0;i<=steps;i++){
      const u=i/steps, pt=path.getPoint(u),d=path.getTangent(u);
      const idx=min(points.length-2,floor(u*(points.length-1)));
      const f=ease(u*(points.length-1)-idx);
      const radius=points[idx][3]*(1-f)+points[idx+1][3]*f;
      const tangent=new T.Vector3(-d.y,d.x,0).normalize();
      const binormal=d.clone().cross(tangent);
      const a=twist+.87*sin(u*19+rng)+.23*sin(u*47+rng)+.11*sin(u*122);
      tangent.applyAxisAngle(d,a);binormal.applyAxisAngle(d,a);
      const w=radius*(.86+.18*sin(u*38+rng)+.09*cos(u*95)+.045*cos(u*175+rng));
      for(let j=0;j<=sub;j++){
        const v=j/sub*2-1;
        const noise=sin(v*2+u*41)+.4*sin(v*9-u*69)+.27*sin(v*16+u*84)+.13*cos(v*42+u*138)+.041*rand();
        const q=pt.clone().addScaledVector(tangent,v*w*(1+.085*noise)).addScaledVector(binormal,w*(noise*.37+.2*v*v));
        attr.setXYZ(j*(steps+1)+i,q.x,q.y,q.z);
      }
    }
    p.computeVertexNormals();add(group,p,sheet);
    for(let k=0;k<particleCount;k++){
      const u=rand(),pt=path.getPoint(u),d=path.getTangent(u);
      const r=.008+.043*pow(rand(),5),spread=.12+.55*pow(rand(),3);
      pt.x+=spread*(rand()-.5)*2;pt.y+=spread*(rand()-.5)*2;pt.z+=spread*rand();
      spawn.push({pt,d,r});
    }
  }
  jet([[.84,-2.8,1.5,.03],[-.68,-2.23,1.58,.26],[-1.72,-1.94,1.36,.38],[-2.16,-1.27,.7,.22],[-2.01,-.59,-.05,.1],[-1.33,-.2,-.43,.17],[-.12,-.41,-1.,.17],[1.14,.08,-.52,.19],[1.71,.67,.19,.17],[2.07,1.49,.13,.09],[2.31,2.51,-.27,.005]],330,14,1.2,300);
  jet([[-1.92,-1.16,.85,.012],[-1.54,-1.09,1.21,.05],[-1.21,-1.43,1.6,.14],[-.86,-1.73,1.7,.089],[-.35,-2.07,1.76,.07],[.44,-2.32,1.77,.012]],154,12,0,130);
  jet([[.39,-.07,-1.38,.16],[1.36,.85,-.9,.094],[1.64,1.61,-.22,.1],[2.11,2.38,.27,.024],[2.14,3.04,.65,.01]],135,9,0,118);
  jet([[.42,-.39,1.16,.004],[.78,.01,.86,.05],[1.2,.043,.63,.087],[1.61,.36,.09,.034],[1.83,.94,.12,.009]],114,8,.5,103);
  jet([[-2.5,-1.58,-.19,.005],[-2.07,-.48,-.45,.034],[-1.48,-.1,-.62,.04],[-1.,.74,-.98,.002]],108,6,.85,78);
  for(let i=0;i<160;i++){
    const angle=rand()*tau,radius=1.36+rand()*.94;
    const pt=new T.Vector3(cos(angle)*radius,sin(angle)*radius,rand()*1.2-.58);
    const d=new T.Vector3(2*rand()-1,1.4*rand()-.32,0).normalize();
    spawn.push({pt,d,r:.009+.055*pow(rand(),6)});
  }
  for(let k=0;k<155;k++){
    const angle=PI*(1+rand()),r=.8+.32*pow(rand(),2);
    const pt=new T.Vector3(.23+r*cos(angle),-1.27+r*sin(angle)*.84,1.22+.85*rand());
    const d=new T.Vector3(-1.,rand()-.5,.08).normalize();
    spawn.push({pt,d,r:.006+.021*pow(rand(),4)});
  }
  const compact=window.matchMedia('(max-width: 760px)').matches;
  const shape=new T.SphereGeometry(1,compact?6:7,compact?4:5), drops=new T.InstancedMesh(shape,bead,spawn.length);
  const obj=new T.Object3D(),flight=[];
  spawn.forEach(({pt,d,r},i)=>{
    obj.position.copy(pt);
    obj.scale.set(r*.8,r*(.86+pow(rand(),3)*1.48),r*.87);
    obj.rotation.z=Math.atan2(-d.x,d.y);
    obj.updateMatrix();drops.setMatrixAt(i,obj.matrix);
    flight.push(.41*pt.x+.85*d.x,1.1*d.y+(rand()-.5)*2.44+1.,.53*rand(),rand()*tau);
  });
  shape.setAttribute('flight',new T.InstancedBufferAttribute(new Float32Array(flight),4));
  drops.frustumCulled=false;drops.renderOrder=2;group.add(drops);
  const ice=new T.IcosahedronGeometry(1,1);
  const attr=ice.getAttribute('position');
  for(let i=0;i<attr.count;i++){
    const f=.88+.2*sin(attr.getX(i)*3.+attr.getY(i)*8.+attr.getZ(i));
    attr.setXYZ(i,attr.getX(i)*f,attr.getY(i)*f,attr.getZ(i)*f);
  }
  ice.computeVertexNormals();
  const chips=[add(group,ice,sheet,-1.5,1.01,.05),add(group,ice,sheet,1.04,-.71,.86)];
  chips[0].scale.set(.29,.13,.145);chips[1].scale.set(.235,.313,.15);
  return {group,update(p,t,x,y){
    const rise=ease(p,.06,.46),drift=ease(p,.5,1);
    group.visible=p>.055;
    if(!group.visible)return;
    uniforms.rise.value=ease(p,.055,.17);
    group.position.set(.05*x,-3.1*(1-rise)-.43*drift+.048*sin(.93*t)+.055*y,.065*cos(t*.8));
    group.scale.setScalar(.67+.33*rise+.086*drift);
    group.rotation.set(.032*sin(t*.73)-.05*y,.12*x+.43*(p-.5),-.25*(1-rise)-.17*drift+.03*sin(t*.62));
    uniforms.clock.value=t;uniforms.phase.value=p-.5;
    chips[0].rotation.set(.4,.31*t+p*5,.5);
    chips[1].rotation.set(.3*t+p*4,.28,-.68);
    chips[1].position.x=1.13+.24*drift;
    chips[0].position.y=1.07+.09*cos(t)+.29*drift;
  }};
}

// Quarter orange, cut along a diameter. Distinct surfaces for the pith,
// exposed pulp and peel keep highlights attached to the rotating wedge.
function bloodOrange(){
  const slice=new T.Group();
  const fruitMat=new T.ShaderMaterial({
    vertexShader,side:T.DoubleSide,
    fragmentShader:common+/* glsl */`
      varying vec3 local,N,world;
      vec2 cells(vec2 p){
        vec2 nearest=vec2(3.);
        vec2 base=floor(p),q=fract(p);
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec2 tile=vec2(float(i),float(j));
          vec2 off=tile+vec2(hash(base+tile),hash(base+tile+67.41))-q;
          float d=dot(off,off);
          if(d<nearest.x) nearest=vec2(d,nearest.x);
          else if(d<nearest.y) nearest.y=d;
        }
        return sqrt(nearest);
      }
      void main(){
        vec3 v=normalize(cameraPosition-world),n=normalize(N);
        vec2 xy=local.xy;
        float r=length(xy),a=atan(xy.x,-xy.y);
        float f=noise(xy*74.),g=noise(xy*118.);
        float soft=noise(xy*17.);
        float pith=r+.028*(soft-.5)+.018*(g-.5);
        vec2 cellSpace=vec2((a+.029*soft)*28.+1.5,r*5.7+soft*.37);
        vec2 cell=cells(cellSpace);
        float wall=cell.y-cell.x;
        float strands=gauss(wall,.082);
        float seam=abs(fract((a+.012*soft+.008*f)*1.59)-.5)*max(r,.05);
        float segment=gauss(seam,.011);
        float flesh=.19+.41*soft+.27*noise(xy*5.)+.15*f+.12*g-.19*cell.x;
        vec3 blood=vec3(.79,.062,.017)*flesh+vec3(.18,.049,.011)*(1.-r);
        blood+=vec3(.42,.22,.16)*strands*(.41+.42*f);
        blood+=vec3(.46,.36,.22)*segment*(.38+.67*g);
        float center=1.-smoothstep(.025,.102,r);
        blood=mix(blood,vec3(1.,.80,.49),center);
        vec3 peel=vec3(1.,.43,.055)*(.76+.19*f+.18*g);
        vec3 white=vec3(1.,.74,.35)*(.86+.15*f+.17*g);
        vec3 col=mix(blood,white,smoothstep(.806,.847,pith));
        col=mix(col,peel,smoothstep(.907,.979,pith));
        float sparkle=pow(max(0.,.7*f+.45*g),9.)*.68;
        col+=vec3(1.,.87,.77)*(sparkle+strands*strands*pow(f,3.6))*(1.-smoothstep(.81,.87,pith));
        float light=.63+.37*max(0.,dot(n,normalize(vec3(-.43,.56,.68))));
        gl_FragColor=vec4(col*light,1.);
      }
    `
  });
  const peelMat=new T.ShaderMaterial({
    vertexShader,side:T.DoubleSide,
    fragmentShader:common+/* glsl */`
      varying vec3 local,N,world;
      void main(){
        vec3 v=normalize(cameraPosition-world);
        vec2 uv=vec2(atan(local.x,-local.y),local.z);
        float a=noise(uv*85.),b=noise(uv*147.);
        vec3 n=normalize(N+vec3(.22*(a-.5),.22*(b-.5),0));
        float key=max(0.,dot(n,normalize(vec3(-.69,.77,.29))));
        float rim=pow(1.-abs(dot(n,v)),2.);
        float shine=pow(max(0.,dot(n,normalize(vec3(-.7,.32,.65)))),34.);
        float soft=.17+.47*gauss(local.z,.23)+.41*key;
        vec3 col=vec3(1.,.297,.061)*soft*(.8+.24*a+.16*b);
        col+=vec3(.95,.35,.12)*rim*.37;
        col+=vec3(1.,.74,.59)*(pow(a,6.)*soft+.57*shine);
        gl_FragColor=vec4(col,1.);
      }
    `
  });
  const cut=new T.CircleGeometry(1,90,PI,PI);
  add(slice,cut,fruitMat);
  const back=add(slice,cut,fruitMat);back.rotation.x=1.46;
  const segments=84,rows=24;
  const surface=new T.PlaneGeometry(1,1,segments,rows);
  const positions=surface.getAttribute('position');
  for(let i=0;i<=segments;i++){
    const theta=PI+i/segments*PI;
    for(let j=0;j<=rows;j++){
      const phi=1.46*j/rows;
      const r=1+.003*sin(i*4+j*.8)+.004*cos(i*2.3-j);
      positions.setXYZ(j*(segments+1)+i,r*cos(theta),r*sin(theta)*cos(phi),r*sin(theta)*sin(phi));
    }
  }
  surface.computeVertexNormals();add(slice,surface,peelMat);
  return slice;
}
