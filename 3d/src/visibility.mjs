// Parallel cosine-weighted rays. The 2D bins only accelerate candidate search;
// intersections use exact floating point positions rather than pixel centers.
export function visibility([px,py,pz,nx,ny,nz],triangles,{dirs,cell,bias,radius,direction,attenuation}){
  const count=px.length,indexCount=triangles.length;
  const vec=()=>new Float64Array(count);
  let far=0;
  for(let i=0;i<count;i++)far=Math.max(far,Math.hypot(px[i],py[i],pz[i]));
  const center=Math.ceil(far/cell)+3,row=2*center+1;
  const bins=new Int32Array(row*row),links=new Int32Array(count);
  const u=vec(),v=vec(),z=vec(),rx=vec(),ry=vec(),rz=vec(),hit=vec(),weight=vec(),blocked=vec(),sum=vec();
  function project(step){
    const [dz,s,c]=direction(step);
    const r=Math.sqrt(1-dz*dz),dx=r*c,dy=r*s;
    const ax=-s/cell,ay=c/cell,bx=-dz*c/cell,by=-dz*s/cell,bz=r/cell;
    bins.fill(-1);
    for(let i=0;i<count;i++){
      u[i]=center+px[i]*ax+py[i]*ay;
      v[i]=center+px[i]*bx+py[i]*by+pz[i]*bz;
      z[i]=px[i]*dx+py[i]*dy+pz[i]*dz;
      const w=weight[i]=nx[i]*dx+ny[i]*dy+nz[i]*dz;
      if(w<=0)continue;
      rx[i]=u[i]+bias*(nx[i]*ax+ny[i]*ay);
      ry[i]=v[i]+bias*(nx[i]*bx+ny[i]*by+nz[i]*bz);
      rz[i]=z[i]+bias*w;
      hit[i]=radius;
      const cellId=(ry[i]|0)*row+(rx[i]|0);
      links[i]=bins[cellId];bins[cellId]=i;
    }
  }
  function intersect(){
    for(let j=0;j<indexCount;j+=3){
      const a=triangles[j],b=triangles[j+1],c=triangles[j+2];
      const x=u[a],y=v[a],depth=z[a];
      const x1=u[b]-x,y1=v[b]-y,x2=u[c]-x,y2=v[c]-y,det=x1*y2-y1*x2;
      if(Math.abs(det)<1e-10)continue;
      const inv=1/det,depth1=z[b]-depth,depth2=z[c]-depth;
      const xLo=Math.min(x,u[b],u[c])|0,xHi=Math.max(x,u[b],u[c])|0;
      const yLo=Math.min(y,v[b],v[c])|0,yHi=Math.max(y,v[b],v[c])|0;
      const zLo=Math.min(depth,z[b],z[c]),zHi=Math.max(depth,z[b],z[c]);
      for(let line=yLo*row;line<=yHi*row;line+=row){
        for(let k=line+xLo;k<=line+xHi;k++){
          for(let i=bins[k];i>=0;i=links[i]){
            if(rz[i]>=zHi||rz[i]+hit[i]<zLo||i===a||i===b||i===c)continue;
            const qx=rx[i]-x,qy=ry[i]-y;
            const b1=(qx*y2-qy*x2)*inv;
            if(b1<0||b1>1)continue;
            const b2=(qy*x1-qx*y1)*inv;
            if(b2<0||b1+b2>1)continue;
            const d=depth+b1*depth1+b2*depth2-rz[i];
            if(d>.004&&d<hit[i])hit[i]=d;
          }
        }
      }
    }
  }
  for(let step=0;step<dirs;step++){
    project(step);intersect();
    for(let i=0;i<count;i++){
      const w=weight[i];if(w<=0)continue;
      const t=hit[i]/radius;
      blocked[i]+=w*attenuation(t);
      sum[i]+=w;
    }
  }
  const out=Buffer.alloc(count);
  for(let i=0;i<count;i++)out[i]=sum[i]?Math.round(255*(1-blocked[i]/sum[i])):255;
  return out;
}
