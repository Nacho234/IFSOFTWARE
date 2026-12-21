(()=>{
 const root=document.querySelector('.n5'),rows=[...root.querySelectorAll('.n5-item button')],cv=root.querySelector('.n5-art');
 const proof=document.documentElement.classList.contains('proof'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),ctx=cv.getContext('2d');
 const {sin,cos,PI}=Math,TAU=PI*2;
 let seed=342546;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
 const point=u=>{
  if(u<.64){const a=PI+u/.64*PI*1.335;return [Math.cos(a)*.196,-.151+sin(a)*.177,.024*sin(a*1.6)]}
  const v=(u-.64)/.36,t=1-v,px=.196*cos(PI*2.335),py=-.151+.177*sin(PI*2.335);
  return [t*t*t*px+3*t*t*v*.018,t*t*t*py+3*t*t*v*(py+.04)+3*t*v*v*.043+v*v*v*.108,.024*sin(2.335*PI*1.6)*t+.04*v]
 };
 const ink=Array.from({length:64},(_,i)=>'rgba(242,242,239,'+(.018+.982*(i/63))+')');
 // Un único registro por partícula y listas por luminosidad. Mantienen
 // el orden del dibujo sin reservar la figura completa para cada tono.
 let dots,loose,points,next,phases;
 const first=new Int16Array(65),tail=new Int16Array(65);
 function prepare(){
   if(dots)return;
   dots=[];let i,j;
   for(i=0;i<194;i++){
    const k=i/193,p=point(k),p2=point(Math.min(1,k+.001)),p1=point(Math.max(0,k-.001));
    const rot=Math.atan2(p2[1]-p1[1],p2[0]-p1[0]);
    const sideX=-sin(rot),sideY=cos(rot);
    for(j=0;j<52;j++){
     const t=(j/52)*TAU+1.47*k+.049*sin(k*7),r=.073*(1+.055*sin(k*18+t*3))*(1-.18*k);
     const s=sin(t),c=cos(t),d=(rand()-.5)*.0025;
     dots.push([p[0]+sideX*(r*c+d),p[1]+sideY*(r*c+d),p[2]+r*s,sideX*c,sideY*c,s,k,t,rand(),j===6||j===7]);
    }
   }
   for(i=0;i<1280;i++){
    const z=1-i/640,f=Math.sqrt(1-z*z),t=i*2.39996323,x=f*sin(t),y=f*cos(t);
    dots.push([.084*x,.306+.084*y,.084*z,x,y,z,1.14+.065*x,t,rand(),false])
   }
   loose=Array.from({length:1900},()=>{const d=dots[Math.floor(rand()*dots.length)],s=rand()*.15,r=TAU*rand();return [d[0]+s*sin(r),d[1]+s*cos(r),d[2]+s,rand(),rand(),r]});
   points=new Float32Array(dots.length*3);
   next=new Int16Array(dots.length);
   phases=new Float64Array(dots.length*4);
   for(let n=0;n<dots.length;n++){
     const e=dots[n],k=n*4;
     const angle=e[6]*14+e[7],shine=e[7]*3+e[6]*9;
     phases[k]=sin(angle);phases[k+1]=cos(angle);
     phases[k+2]=sin(shine);phases[k+3]=cos(shine);
   }
 }
 let active=false,raf=0,clock=.8,last=0,mx=0,my=0,ax=0,ay=0,wave=2;
 function draw(ms){
   raf=0;if(!cv.width||!active||document.hidden)return;
   const still=proof||reduced.matches,dt=last?Math.min(.06,(ms-last)/1000):.016;last=ms;
   if(!still){clock+=dt;ax+=(mx-ax)*(1-Math.exp(-6*dt));ay+=(my-ay)*(1-Math.exp(-6*dt));wave+=dt*1.14}
   const W=cv.width,H=cv.height,small=H<535,R=H*.99,d=H*(small?.00565:.00315),angle=-.178+.11*sin(clock*.62)+ax*.55,ca=cos(angle),sa=sin(angle),tilt=.168+.045*cos(clock*.77)+ax*.12;
   const a=Math.cos(tilt),b=Math.sin(tilt),top=H*(.495+.009*sin(clock*1.05)+ay*.06),cx=W*.475;
   ctx.clearRect(0,0,W,H);
   for(const e of loose){
    const drift=.009*sin(clock*1.2+e[5]),x=e[0]*ca+e[2]*sa+drift,y=e[1]+drift,r=d*(.21+.58*e[4]);
    ctx.fillStyle=ink[1+Math.floor(20*e[3])];ctx.fillRect(cx+(x*a-y*b)*R,top+(x*b+y*a)*R,r,r);
   }
   first.fill(-1);
   const c1=cos(clock*1.4),s1=sin(clock*1.4),c2=cos(clock*1.5),s2=sin(clock*1.5);
   let lastV=-1,spark=0,offset=0;
   for(let i=0;i<dots.length;i+=small?2:1){
    if(small&&i<10088&&(Math.floor(i/52)&1))continue;
    const e=dots[i],v=e[6],k=i*4;
    if(v!==lastV){
      lastV=v;
      spark=wave>1.5?0:Math.exp(-Math.pow((v-wave+.12)*8,2));
      offset=.004*cos(clock*1.7+v*9);
    }
    const q=.0027*(c1*phases[k]+s1*phases[k+1])+.063*spark*e[8];
    const x=(e[0]+e[3]*q)*ca+(e[2]+e[5]*q)*sa, y=e[1]+e[4]*q+offset;
    const nz=e[5]*ca-e[3]*sa,nx=e[3]*ca+e[5]*sa;
    const light=Math.max(0,Math.min(1,(-nx*.31-e[4]*.54+nz*.8)*.95)),rim=1-Math.abs(nz),edge=rim*rim*rim;
    const band=.5+.5*(c2*phases[k+3]-s2*phases[k+2]);
    const shine=.065+.83*light+.43*edge+.24*band*(nz>0?.85:.08)+.42*spark;
    const s=(.47+.44*shine+.4*e[8])*d;
    const level=e[9]&&nz>0?64:Math.min(63,Math.floor(shine*(nz>0?59:17)));
    const xx=cx+(x*a-y*b)*R,yy=top+(x*b+y*a)*R;
    const pos=i*3;
    points[pos]=xx;points[pos+1]=yy;points[pos+2]=s*.48;
    if(first[level]===-1)first[level]=i;
    else next[tail[level]]=i;
    tail[level]=i;next[i]=-1;
   }
   for(let k=0;k<first.length;k++){
    if(first[k]===-1)continue;
    ctx.beginPath();ctx.fillStyle=k===64?'#ff612a':ink[k];
    for(let i=first[k];i!==-1;i=next[i]){
     const j=i*3,x=points[j],y=points[j+1],r=points[j+2];ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU);
    }
    ctx.fill();
   }
   if(!still)schedule();
 }
 function schedule(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
 function size(){
   const w=cv.clientWidth,h=cv.clientHeight;
   if(!w||!h)return;
   prepare();
   const ratio=Math.min(2,1580/h),width=Math.round(w*ratio),height=Math.round(h*ratio);
   if(cv.width!==width)cv.width=width;
   if(cv.height!==height)cv.height=height;
   last=0;schedule();
 }
 if(proof){active=true;size();draw(0)}
 else{
   const warm=new IntersectionObserver(es=>{
     if(es.at(-1).isIntersecting){prepare();warm.disconnect()}
   },{rootMargin:'500px 0px'});
   warm.observe(cv);
   new ResizeObserver(()=>{if(active)size()}).observe(cv);
   new IntersectionObserver(es=>{
     active=es.at(-1).isIntersecting;
     if(active)size();
   }).observe(cv);
 }
 rows.forEach(btn=>btn.onclick=()=>{
  const was=btn.getAttribute('aria-expanded')==='true';
  rows.forEach(b=>{const set=b===btn&&!was;b.setAttribute('aria-expanded',set);b.nextElementSibling.setAttribute('aria-hidden',!set)});
  wave=0;schedule();
 });
 root.onpointermove=e=>{const box=root.getBoundingClientRect();mx=(e.clientX-box.left)/box.width-.5;my=(e.clientY-box.top)/box.height-.5};
 root.onpointerleave=()=>mx=my=0;
 document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',schedule);
})();
