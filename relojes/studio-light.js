import * as T from 'three';
const {sin,cos,PI,min,max,exp}=Math;
const TAU=2*PI;
const compact=typeof matchMedia==='function'&&matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1024px)').matches;
const soft=(t,a,b)=>{
  const f=max(0,min(1,(t-a)/(b-a)));
  return f*f*(3-2*f);
};
const windowFn=(t,a,b,d)=>soft(t,a-d,a)*(1-soft(t,b,b+d));
// Studio environment in scene-linear light. Diffusers have bright inner
// seams, cool overhead scrims and a warmer return below the lens. Negative
// fill between the cards separates the polished and satin-finished surfaces.
export function studioEnvironment(renderer){
  const w=compact?512:1024,h=w/2,pixels=new Float32Array(w*h*4);
  const longitudeX=new Float64Array(w),longitudeZ=new Float64Array(w);
  for(let i=0;i<w;i++){
    const a=((i+.5)/w-.5)*TAU;
    longitudeX[i]=cos(a);longitudeZ[i]=sin(a);
  }
  let k=0;
  for(let j=0;j<h;j++){
    const b=((j+.5)/h-.5)*PI;
    const y=sin(b),c=cos(b);
    const face=windowFn(y,-.73,.79,.094);
    const returnLight=.32+1.2*soft(y,-.41,.66);
    const fillLight=.012+.037*soft(y,.4,.97);
    const pinDistance=(y-.336)**2;
    for(let i=0;i<w;i++){
      const x=c*longitudeX[i],z=c*longitudeZ[i];
      const rail=x+.18*y-.048*z;
      const shelf=y-.087*x+.176*z;
      const roof=y+x*.25;
      let r=.018+.022*(y+1),g=r,b=r*1.06;
      let v=windowFn(roof,.5,.79,.105)*(.69+.51*z+.195*y);
      v+=windowFn(roof,.825,.93,.024)*(3.1+2.2*z);
      v+=windowFn(y-.26*x,.57,.94,.09)*windowFn(z,-.98,.06,.14)*1.33;
      v*=1.-.91*windowFn(rail,-.495,-.421,.027);
      r+=v*.962;g+=v;b+=v*1.065;
      // Wide, graded softbox on one side, narrow strip on the other.
      let front=windowFn(rail,.39,.728,.026)*face*(.75+2.14*soft(rail,.395,.66));
      front+=windowFn(rail,.755,.776,.012)*face*4.45;
      front+=windowFn(rail,-.878,-.802,.03)*3.25;
      front+=windowFn(rail,-.75,-.555,.07)*(.39+1.3*soft(-rail,.554,.71));
      front+=windowFn(x-.125*y,-.39,-.143,.019)*soft(z,.55,.77)*returnLight;
      r+=front;g+=front*1.005;b+=front*1.018;
      const bottom=windowFn(shelf,-.65,-.325,.09)*(.705+.43*soft(z,-.8,.2))+
        windowFn(shelf,-.708,-.676,.011)*4.76+
        windowFn(shelf,-.125,-.078,.018)*windowFn(x,-.83,.22,.16)*.81;
      r+=bottom*1.039;g+=bottom*.998;b+=bottom*.946;
      const flag=(1.-.957*windowFn(x+.14*y,.19,.337,.035))*
        (1.-.971*windowFn(rail,-.565,-.422,.028))*
        (1.-.963*windowFn(y+.093*x,-.36,-.194,.036)*soft(z,.05,.45));
      const fill=fillLight+.068*windowFn(y-.11*x,-.625,-.39,.09);
      // A small bright pin light off the left strip and its narrow reflector.
      const pin=5.34*exp(-440*((x+.615)**2+pinDistance))*soft(z,.16,.56)+
        3.76*windowFn(rail,.621,.637,.007)*soft(z,.18,.68);
      pixels[k++]=(r*flag+fill+pin)*.95;
      pixels[k++]=(g*flag+fill+pin)*.954;
      pixels[k++]=(b*flag+fill+pin)*.956;
      pixels[k++]=1;
    }
  }
  const map=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType);
  map.mapping=T.EquirectangularReflectionMapping;map.needsUpdate=true;
  const pmrem=new T.PMREMGenerator(renderer);
  const env=pmrem.fromEquirectangular(map).texture;
  pmrem.dispose();map.dispose();
  return env;
}
export function studioRig(scene,renderer){
  scene.environment=studioEnvironment(renderer);
  const key=new T.DirectionalLight(0xfffaf5,1.04);
  const skim=new T.DirectionalLight(0xb8e4ff,1.28);
  const bounce=new T.HemisphereLight(0xf3f6ff,0x696263,.245);
  scene.add(bounce,key,skim);
  key.castShadow=true;key.shadow.mapSize.setScalar(compact?512:1024);
  Object.assign(key.shadow.camera,{left:-2.88,right:2.88,top:2.88,bottom:-2.88,near:1,far:24});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.00017;key.shadow.normalBias=.0027;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  const tint=new T.Color(),silver=new T.Color(0xe9f3ff);
  return function illuminate(sec,phase,change,dir,x,y,energy,color){
    // Localised side light travels in lockstep with the caustic behind the
    // case. The main lamp remains high enough to keep the dial readable.
    tint.setRGB(color[0]/255,color[1]/255,color[2]/255);
    skim.color.copy(silver).lerp(tint,.46);
    skim.position.set(cos(phase)*8,sin(phase)*8,-2.44+1.24*energy);
    skim.intensity=.67+.98*energy;
    key.position.set(-6+1.58*sin(sec*.62)+1.9*x,8+.72*cos(sec*.53)-1.6*y,10);
    key.intensity=.953+.135*energy;
    scene.environmentRotation.set(.078*sin(sec*.43)+.077*y,
      .242*sin(.73*sec)+.153*cos(.335*sec)+.615*dir*change+.185*x,
      -.065*cos(sec*.515)-.057*x+.086*dir*change);
  };
}

