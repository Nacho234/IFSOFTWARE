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
