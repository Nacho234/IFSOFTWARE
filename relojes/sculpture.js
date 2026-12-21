import * as T from 'three';
const {PI,cos,sin,min,max,abs,exp,sqrt}=Math,tau=PI*2;
const canvas=document.getElementById('formation'),holder=canvas.parentElement;
const section=document.getElementById('estudio'),proof=document.documentElement.classList.contains('proof');
const count=document.getElementById('kcount'),rows=[...section.querySelectorAll('.svcRow')];
const buttons=rows.map(r=>r.querySelector('button'));
const minimal=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a=0,b=1)=>max(a,min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
let active=0,shown=false,raf=0,last=0,time=1.25,arrival=0,delay=2;
let mx=0,my=0,ax=0,ay=0,scroll=0,near=0,field=0;
let renderer=null,ctx,painted=false;
const loading=()=>!proof&&document.documentElement.classList.contains('if-loading');
const main=128*96,rim=480,second=320,dust=1140,total=main+rim+second+dust;
const floats=n=>new Float32Array(n);
const globe=floats(total*6),bag=floats(total*6),stack=floats(total*6),wind=floats(total*5);
// Una sola transferencia con XY, tamaño, opacidad, color y estela XY.
// La profundidad se usa en la proyección, no se envía al shader.
const particles=floats(total*7);
const trig=new Float64Array(total*4),radii=new Float64Array(total);
const layers=36,paths=floats(layers*12),order=new Uint8Array(total);
let seed=45812;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function put(arr,i,x,y,z,size=1,a=1,r=0){
  const k=i*6;arr[k]=x;arr[k+1]=y;arr[k+2]=z;
  arr[k+3]=size;arr[k+4]=a;arr[k+5]=r;
}
function edge(t,w,d,r){
  const a=cos(t*tau),b=sin(t*tau),m=1/Math.pow(a**12+b**12,1/12);
  return [(w-r)*a*m+r*a,(d-r)*b*m+r*b];
}
function brand(x,y){
  x=(x+.31)*85;y=(.035-y)*85;
  return (y>=3&&y<39&&x>=12-y*.278&&x<=22-y*.278)||
    (y>=3&&y<39&&x>=27-y*.278&&x<=37-y*.278)||
    (x>30&&y>3&&y<12&&x<56-y*.278)||(x>27&&y>18&&y<26&&x<46-y*.278);
}
function generate(){
  for(let j=0;j<layers;j++)paths[12*j]=1;
  for(let i=0;i<total;i++){
    const col=i%128,row=i>>7,u=col/128,v=(row+.5)/96,t=tau*u;
    const j=5*i,a=tau*rand(),radius=.095+rand()**2*.42;
    wind[j]=radius*cos(a);wind[j+1]=radius*sin(a);wind[j+2]=rand()*tau;
    wind[j+3]=.71+.58*rand();wind[j+4]=rand();
    order[i]=Math.floor((.19*rand()+.49*v*main/total+.16*(1+sin(2*t+v*2.5)))*layers);
    if(i<main){
      // A changing latitude grid. Every point retains its identity through all three objects.
      const f=(v-.5)*PI,phi=t+.415*sin(4*f)+.065*sin(7*t+f*6)+.012*(row%2);
      const lat=f+.055*cos(f)*sin(3*t+f*5);
      const x=cos(lat)*cos(phi),y=sin(lat),z=cos(lat)*sin(phi);
      const weight=.89+.15*cos(lat*13-t*2)+.2*(col%12===0);
      put(globe,i,x,y,z,weight*(.6+.52*cos(f)),.64+.41*cos(f));
      if(row<80){
        const y=.427-1.357*(row/79),w=.786+.112*row/79;
        const side=col%64,dir=col<64?1:-1;
        let x,z;
        if(side<47){x=w*(2*side/47-1);z=.332}
        else{
          const q=(side-47)/17;
          z=.332*(1-q*2);x=w-.15*(1-abs(1-q*2))*(1-row/79);
        }
        x*=dir;z*=dir;
        const logo=z>.32&&brand(x,y);
        const border=row<2||row>77||side===0||side===47;
        put(bag,i,x,y,z,logo?1.66:border?1.24:.92,logo||border?1:side>46?.89:.78,logo?1:0);
      }else{
        const q=col*PI/127,h=(row%8)*tau/8;
        put(bag,i,(.382+.027*sin(h))*cos(q),.337+(.722+.033*sin(h))*sin(q),((row<88)?1:-1)*(.31+.033*cos(h)),1.03);
      }
      const k=row%24,plate=row/24|0,cy=(plate-1.5)*.486;
      if(k<9){
        const [x,z]=edge(u,.866,.813,.111);
        const port=(col>19&&col<25&&k>1&&k<7&&plate===2);
        put(stack,i,x,cy+(k-4)*.017,z,k===0||k===8?1.32:1.01,.98,port?1:0);
      }else{
        const x=(i%48-23.5)*.0352,z=(((k-9)*128+col)/48|0)*.039-.765;
        const die=abs(x)<.32&&abs(z)<.32,plinth=abs(x)<.39&&abs(z)<.39;
        put(stack,i,x,cy+.068+(die?.048:0),z,die?1.18:plinth?.28:.92,die?.99:.81,plate===3&&die?1:0);
      }
    }else if(i<main+rim+second){
      const hot=i<main+rim,h=hot?(i-main)/rim:(i-main-rim)/second;
      const angle=tau*h,r=hot?1.364:1.283;
      put(globe,i,r*cos(angle),hot?0:.068*sin(2*angle),r*sin(angle),hot?.83:.72,hot?1:.72,hot?1:0);
      const [x,z]=edge(h,hot?.845:.918,hot?.344:.368,.038);
      put(bag,i,x,hot?.423:-.914,z,.89,.96,hot?1:0);
      const [dx,dz]=edge(h,.875,.82,.09);
      put(stack,i,dx,(hot?.244:-.242)+.08,dz,.89,1,hot?1:0);
    }else{
      const f=Math.asin(2*rand()-1),ang=rand()*tau,d=1.035+.335*rand()**2;
      const x=cos(f)*cos(ang),y=sin(f),z=cos(f)*sin(ang);
      put(globe,i,d*x,d*y,d*z,.6,.62);
      put(bag,i,d*x,d*y,.68*d*z,.58,.44);
      put(stack,i,d*x,d*y,d*z,.58,.47);
    }
    // Fases fijas de la onda sobre la esfera. Se calculan sobre las mismas
    // coordenadas Float32 que usa la proyección, sin redondear hasta el final.
    const p=4*i,k=i*6,A=7*globe[k+1]+4*globe[k],B=globe[k+2]*4;
    trig[p]=sin(A);trig[p+1]=cos(A);trig[p+2]=cos(B);trig[p+3]=sin(B);
  }
}
// Exact critically damped response. Retargeting a moving cloud preserves position and velocity.
function waves(dt,still){
  delay+=dt;
  for(let j=0;j<layers;j++){
    const k=j*12,u=j/(layers-1),rate=8.45+2.4*(1-u),f=exp(-rate*dt);
    if(still||delay>u*.39)paths[k+6]=active;
    let motion=0;
    for(let i=0;i<3;i++){
      const dest=paths[k+6]===i?1:0,d=paths[k+i]-dest,v=paths[k+i+3],dv=(v+rate*d)*dt;
      paths[k+i]=still?dest:dest+(d+dv)*f;
      paths[k+i+3]=still?0:(v-rate*dv)*f;
      motion+=paths[k+i+3]**2;
    }
    const start=1-smooth((arrival-u*.32)/.96);
    const mix=min(1,sqrt(motion)*.19),pulse=mix*.84+start*.95;
    const angle=pulse*(.81+u*1.07);
    paths[k+7]=sin(angle);paths[k+8]=cos(angle);paths[k+9]=pulse;
    paths[k+10]=1-start*.94;paths[k+11]=1.-.175*mix-.51*start;
  }
}
const ma=floats(9),mb=floats(9),mc=floats(9),md=floats(9);
function rotate(m,yaw,pitch,roll){
  const a=cos(yaw),b=sin(yaw),c=cos(pitch),d=sin(pitch),e=cos(roll),f=sin(roll);
  m[0]=a*e+b*d*f;m[1]=-f*c;m[2]=b*e-a*d*f;
  m[3]=a*f-b*d*e;m[4]=e*c;m[5]=b*f+a*d*e;
  m[6]=-b*c;m[7]=-d;m[8]=a*c;
}
const stageScale=.35;
function updateRadii(){
  // Sin contribución de la esfera, ni la bolsa ni los sistemas necesitan
  // este cálculo. Durante una transición se revisan todas las capas.
  let web=false;
  for(let j=0;j<layers;j++)if(paths[j*12]>.00001){web=true;break}
  if(!web)return;
  // sin(A + 1.66 t) * cos(B - 0.8 t) con sólo cuatro funciones por cuadro.
  const sA=sin(1.66*time),cA=cos(1.66*time),sB=sin(time*.8),cB=cos(time*.8);
  for(let i=0,h=0;i<total;i++,h+=4){
    radii[i]=1.+.021*(trig[h]*cA+trig[h+1]*sA)*(trig[h+2]*cB+trig[h+3]*sB);
  }
}
function arrange(shutter=0){
  const h=canvas.height,w=canvas.width;
  const yaw=ax*.97+scroll*.71,pitch=ay*.54;
  rotate(ma,time*.265+yaw,-.29+.096*cos(time*.57)+pitch,.44+.102*sin(time*.65));
  rotate(md,time*.098, .264+.09*sin(.65*time)+pitch*.71,.338+.071*cos(time*.57)+yaw*.32);
  rotate(mb,-.47+.15*sin(time*.83)+yaw*.62,-.263+.073*cos(time*.73)+pitch*.53,-.074+.047*cos(time*.98));
  rotate(mc,.63+.26*sin(time*.55)+yaw,-.465+.052*cos(time*.66)+pitch*.5,.048*sin(time*.66));
  const lift=.049+.037*sin(time*1.23),zoom=1+.016*sin(time*1.14);
  const phase=(time*.189+.158)%1;
  const px=ax*w/h/stageScale,py=-ay/stageScale;
  updateRadii();
  const cW=cos(time*.54),sW=sin(time*.54),stretch=.871+.046*sin(time*1.68);
  for(let i=0;i<total;i++){
    const k=i*6,p=i*7,j=i*5,g=order[i]*12;
    const web=paths[g],shop=paths[g+1],sys=paths[g+2],wave=paths[g+9];
    const orbit=i>=main&&i<main+rim+second,halo=i>=main+rim+second;
    const m=orbit?md:ma;
    let x=0,y=0,z=0;
    if(web>.00001){
      const a=globe[k],b=globe[k+1],c=globe[k+2];
      const radius=orbit?web:web*radii[i];
      x=(a*m[0]+b*m[1]+c*m[2])*radius;
      y=(a*m[3]+b*m[4]+c*m[5])*radius;
      z=(a*m[6]+b*m[7]+c*m[8])*radius;
    }
    if(shop>.00001){
      const a=bag[k],b=bag[k+1]-.048,c=bag[k+2];
      x+=shop*(a*mb[0]+b*mb[1]+c*mb[2]);
      y+=shop*(a*mb[3]+b*mb[4]+c*mb[5]);
      z+=shop*(a*mb[6]+b*mb[7]+c*mb[8]);
    }
    if(sys>.00001){
      const a=stack[k]*.929,b=stack[k+1]*stretch,c=stack[k+2]*.929;
      x+=sys*(a*mc[0]+b*mc[1]+c*mc[2]);
      y+=sys*(a*mc[3]+b*mc[4]+c*mc[5]);
      z+=sys*(a*mc[6]+b*mc[7]+c*mc[8]);
    }
    if(wave>.00001||halo){
      const strength=wave+(halo?.45:0),u=wind[j],v=wind[j+1];
      const rx=x+strength*(u*cW-v*sW),ry=y+strength*(u*sW+v*cW);
      x=rx*paths[g+8]-ry*paths[g+7];
      y=rx*paths[g+7]+ry*paths[g+8];
      z+=strength*.31*sin(wind[j+2]+time);
    }
    const q=(zoom+.062*z)*paths[g+11];
    x*=q;y=y*q+lift;
    let local=0;
    if(field>.001){
      const dx=x-px,dy=y-py,r2=dx*dx+dy*dy;
      if(r2<.42){
        local=field*(1-r2/.42)**3;
        const power=local*(.31+.6*wind[j+4]);
        x+=power*(dx-dy*.53);y+=power*(dy+dx*.53);
      }
    }
    const fade=clamp(.66+z*.58),front=clamp(z*1.9+.68);
    let alpha=(globe[k+4]*web+bag[k+4]*shop+stack[k+4]*sys)*(.12+.87*fade);
    let size=(globe[k+3]*web+bag[k+3]*shop+stack[k+3]*sys);
    let color=globe[k+5]*web+bag[k+5]*shop+stack[k+5]*sys;
    if(orbit){
      alpha*=.13+.97*front;
      if(i<main+rim){
        const d=(phase-(i-main)/rim+1)%1;
        size+=2.88*exp(-130*d)+.43*exp(-13*d);
      }
    }else if(halo){
      alpha*=.72+.34*cos(wind[j+2]+time*1.64);
      alpha*=clamp((1.4-max(abs(x),abs(y)))*6);
    }
    // A short, frame-rate independent exposure gives each moving dot a tapered tail.
    particles[p+5]=(x-particles[p])*shutter;
    particles[p+6]=(y-particles[p+1])*shutter;
    particles[p]=x;particles[p+1]=y;
    particles[p+2]=size*(.55+.53*fade)*wind[j+3]*(1+.24*local);
    particles[p+3]=min(1,alpha*paths[g+10]);
    particles[p+4]=local?max(color,local*.95*smooth((wind[j+4]-.82)*7)):color;
  }
}
const geometry=new T.BufferGeometry();
const buffer=new T.InterleavedBuffer(particles,7).setUsage(T.DynamicDrawUsage);
geometry.setAttribute('position',new T.InterleavedBufferAttribute(buffer,2,0));
geometry.setAttribute('tone',new T.InterleavedBufferAttribute(buffer,3,2));
geometry.setAttribute('trace',new T.InterleavedBufferAttribute(buffer,2,5));
const material=new T.ShaderMaterial({
  transparent:true,depthTest:false,depthWrite:false,
  uniforms:{scale:{value:new T.Vector2()},diameter:{value:1}},
  vertexShader:`
    attribute vec3 tone;
    attribute vec2 trace;
    uniform vec2 scale;
    uniform float diameter;
    varying vec4 ink;
    varying vec4 pen;
    void main(){
      vec3 color=mix(vec3(.043,.042,.04),vec3(1.,.277,.066),tone.z);
      float width=diameter*tone.x;
      float speed=length(trace);
      float tail=min(max(0.,speed-.33),width*2.4);
      ink=vec4(color,tone.y*min(1.,width*1.37)*width/(width+.63*tail+.001));
      gl_PointSize=max(1.65,width+1.16+2.*tail);
      pen=vec4(trace*tail/max(.001,speed),gl_PointSize,.5*width);
      gl_Position=vec4(position.xy*scale,0.,1.);
    }`,
  fragmentShader:`
    varying vec4 ink;
    varying vec4 pen;
    void main(){
      vec2 p=(gl_PointCoord-vec2(.5))*pen.z*vec2(1.,-1.);
      float t=clamp(-dot(p,pen.xy)/(dot(pen.xy,pen.xy)+.001),0.,1.);
      float r=length(p+pen.xy*t);
      float a=(1.-smoothstep(pen.w-.53,pen.w+.58,r))*(1.-.57*t);
      gl_FragColor=vec4(ink.rgb,ink.a*a);
    }`
});
const cloud=new T.Points(geometry,material),scene=new T.Scene(),camera=new T.Camera();
cloud.frustumCulled=false;scene.add(cloud);
function fallback(){
  const w=canvas.width,h=canvas.height,scale=h*stageScale;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#0b0b0b';
  let orange=false;
  for(let i=0;i<total;i++){
    const p=i*7,d=material.uniforms.diameter.value*particles[p+2];
    if(particles[p+3]<.055)continue;
    const hot=particles[p+4]>.5;
    if(hot!==orange){ctx.fillStyle=hot?'#ff5020':'#0b0b0b';orange=hot}
    ctx.globalAlpha=particles[p+3];
    ctx.fillRect(w/2+scale*particles[p]-d/2,h/2-scale*particles[p+1]-d/2,d,d);
  }
}
function init(){
  if(renderer||ctx)return;
  generate();
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:proof});
  if(gl)renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:false,preserveDrawingBuffer:proof});
  else ctx=canvas.getContext('2d');
  resize();
}
function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h||(!ctx&&!renderer))return;
  const q=min(2,1460/max(w,h),proof?2:max(1.35,devicePixelRatio));
  const width=Math.round(w*q),height=Math.round(h*q);
  if(canvas.width!==width||canvas.height!==height){
    if(renderer)renderer.setSize(width,height,false);
    else{canvas.width=width;canvas.height=height}
  }
  material.uniforms.scale.value.set(2*stageScale*h/w,2*stageScale);
  material.uniforms.diameter.value=canvas.height*.00457;
  queue();
}
function queue(){
  if(!raf&&shown&&!document.hidden&&!loading())raf=requestAnimationFrame(draw);
}
function draw(now){
  raf=0;if(!shown||document.hidden)return;
  const dt=last?clamp((now-last)*.001,.001,.075):.016;
  const still=proof||minimal.matches;
  const shutter=(!last||still||!renderer)?0:canvas.height*stageScale*.0085/dt;last=now;
  if(!still){
    time+=dt;arrival+=dt;
    const z=1-exp(-dt*6.4),box=holder.getBoundingClientRect();
    ax+=(mx-ax)*z;ay+=(my-ay)*z;field+=(near-field)*(1-exp(-dt*8.4));
    scroll+=(clamp((innerHeight*.5-box.y-box.height*.5)/innerHeight,-.7,.7)-scroll)*z;
  }else{arrival=2;ax=ay=scroll=field=0}
  waves(dt,still);arrange(shutter);
  paint();
  if(!still)queue();
}
function paint(){
  if(renderer){
    buffer.needsUpdate=true;
    renderer.render(scene,camera);
  }else fallback();
  painted=true;
}
function select(index){
  if(active===index)return;
  active=index;delay=0;
  buttons.forEach((b,i)=>{
    b.setAttribute('aria-expanded',String(i===active));
    rows[i].classList.toggle('live',i===active);
    rows[i].querySelector('.svcText').inert=i!==active;
  });
  count.textContent='0'+(active+1)+' / 03';
  queue();
}
buttons.forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();const k=(i+(e.key==='ArrowUp'?2:1))%3;
  buttons[k].focus({preventScroll:true});select(k);
}});
holder.onpointermove=e=>{
  near=1;const r=holder.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;
};
holder.onpointerleave=()=>{mx=my=near=0};
let finger=null;
holder.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0){finger=null;return}
  finger={x:e.clientX,y:e.clientY,id:e.pointerId};
  canvas.setPointerCapture(e.pointerId);
};
holder.onpointercancel=()=>{finger=null;mx=my=near=0};
holder.onpointerup=e=>{
  if(!finger||finger.id!==e.pointerId)return;
  if(e.pointerType==='touch'){mx=my=near=0}
  const dx=e.clientX-finger.x,dy=e.clientY-finger.y;
  finger=null;
  if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy))select((active+(dx<0?1:2))%3);
  else if(Math.hypot(dx,dy)<10)select((active+1)%3);
};
function observe(value){
  shown=value;last=0;
  if(shown&&!loading()){init();queue()}
}
if(proof)observe(true);else new IntersectionObserver(es=>observe(es.at(-1).isIntersecting),{rootMargin:'95px'}).observe(section);
new ResizeObserver(resize).observe(holder);
minimal.addEventListener('change',queue);
document.addEventListener('visibilitychange',()=>{last=0;queue()});
window.addEventListener('if:reveal',()=>observe(shown),{once:true});
window.ifIntro?.prepare('services',async()=>{
  if(painted||proof)return;
  init();
  await new Promise(resolve=>setTimeout(resolve,0));
  if(painted||!canvas.width||!canvas.height)return;
  // Preparar buffers y el shader sin consumir tiempo de entrada ni abrir un RAF fuera de vista.
  waves(0,false);arrange();paint();
});

