(()=>{
 const root=document.querySelector('.n5'),rows=[...root.querySelectorAll('.n5-item button')],cv=root.querySelector('.n5-art');
 const proof=document.documentElement.classList.contains('proof'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),ctx=cv.getContext('2d');
 const {sin,cos,PI,pow,sqrt}=Math,TAU=PI*2;
 let seed=342546;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
 const point=u=>{
  if(u<.64){const a=PI+u/.64*PI*1.335;return [Math.cos(a)*.196,-.151+sin(a)*.177,.024*sin(a*1.6)]}
  const v=(u-.64)/.36,t=1-v,px=.196*cos(PI*2.335),py=-.151+.177*sin(PI*2.335);
  return [t*t*t*px+3*t*t*v*.018,t*t*t*py+3*t*t*v*(py+.04)+3*t*v*v*.043+v*v*v*.108,.024*sin(2.335*PI*1.6)*t+.04*v]
 };
 const dots=[];let i,j;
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
 const loose=Array.from({length:1900},()=>{const d=dots[Math.floor(rand()*dots.length)],s=rand()*.15,r=TAU*rand();return [d[0]+s*sin(r),d[1]+s*cos(r),d[2]+s,rand(),rand(),r]});
 const ink=Array.from({length:64},(_,i)=>'rgba(242,242,239,'+(.018+.982*(i/63))+')');
 const layers=Array.from({length:65},()=>new Float32Array(3*dots.length)),count=new Uint16Array(65);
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
   count.fill(0);
   for(let i=0;i<dots.length;i+=small?2:1){
    if(small&&i<10088&&(Math.floor(i/52)&1))continue;
    const e=dots[i],v=e[6],spark=wave>1.5?0:Math.exp(-Math.pow((v-wave+.12)*8,2)),q=.0027*sin(clock*1.4+v*14+e[7])+.063*spark*e[8];
    const x=(e[0]+e[3]*q)*ca+(e[2]+e[5]*q)*sa, y=e[1]+e[4]*q+.004*cos(clock*1.7+v*9);
    const nz=e[5]*ca-e[3]*sa,nx=e[3]*ca+e[5]*sa;
    const light=Math.max(0,Math.min(1,(-nx*.31-e[4]*.54+nz*.8)*.95)),edge=Math.pow(1-Math.abs(nz),3);
    const band=.5+.5*cos(e[7]*3+clock*1.5+v*9);
    const shine=.065+.83*light+.43*edge+.24*band*(nz>0?.85:.08)+.42*spark;
    const s=(.47+.44*shine+.4*e[8])*d;
    const level=e[9]&&nz>0?64:Math.min(63,Math.floor(shine*(nz>0?59:17)));
    const xx=cx+(x*a-y*b)*R,yy=top+(x*b+y*a)*R;
    const list=layers[level],pos=count[level];
    list[pos]=xx;list[pos+1]=yy;list[pos+2]=s*.48;count[level]+=3;
   }
   for(let k=0;k<count.length;k++){
    if(!count[k])continue;
    const layer=layers[k];
    ctx.beginPath();ctx.fillStyle=k===64?'#ff612a':ink[k];
    for(let j=0;j<count[k];j+=3){
     const x=layer[j],y=layer[j+1],r=layer[j+2];ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU);
    }
    ctx.fill();
   }
   if(!still)schedule();
 }
 function schedule(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
 function size(){if(!cv.clientWidth)return; const ratio=Math.min(2,1580/cv.clientHeight);cv.width=Math.round(cv.clientWidth*ratio);cv.height=Math.round(cv.clientHeight*ratio);last=0;schedule()}
 if(proof){active=true;size();draw(0)}
 else{new ResizeObserver(()=>{if(active)size()}).observe(cv);new IntersectionObserver(es=>{active=es.at(-1).isIntersecting;if(active)size()}).observe(cv)}
 rows.forEach(btn=>btn.onclick=()=>{
  const was=btn.getAttribute('aria-expanded')==='true';
  rows.forEach(b=>{const set=b===btn&&!was;b.setAttribute('aria-expanded',set);b.nextElementSibling.setAttribute('aria-hidden',!set)});
  wave=0;schedule();
 });
 root.onpointermove=e=>{const box=root.getBoundingClientRect();mx=(e.clientX-box.left)/box.width-.5;my=(e.clientY-box.top)/box.height-.5};
 root.onpointerleave=()=>mx=my=0;
 document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',schedule);
})();
