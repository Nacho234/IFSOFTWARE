import * as THREE from 'three';

// Software path for the orthographic product viewer. All attachments are
// private to this renderer, so it also works when two viewers coexist.
const {min,max,ceil,floor,abs,sqrt}=Math;
const S=512;
let studio;
function reflectionMap(){
  if(studio)return studio;
  const m=new Float32Array(S*S);
  const ramp=(a,b,v)=>{
    const t=max(0,min(1,(v-a)/(b-a)));
    return t*t*(3-2*t);
  };
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){
    const nx=(i+.5-S/2)/(S/2-2),ny=(j+.5-S/2)/(S/2-2);
    const nz=sqrt(max(0,1-nx*nx-ny*ny));
    const x=2*nx*nz,y=2*ny*nz,z=2*nz*nz-1;
    let v=.05+.04*(1-z)+.022*y;
    // Long softboxes and flags in the reflected hemisphere. A narrow
    // second light catches the polished edges of the crown and bracelet.
    let u=y+.23*x-.045*z;
    v+=ramp(.38,.84,u)*(1-ramp(.92,.97,u))*(.95+.23*z+.15*x);
    u=.91*x+.28*y+.13*z;
    v+=ramp(.67,.698,u)*(1-ramp(.74,.92,u))*(.58+.31*z);
    v+=ramp(.645,.651,u)*(1-ramp(.658,.672,u))*.55;
    u=.27*x-y+.08*z;
    v+=ramp(.15,.75,u)*(1-ramp(.654,.721,u))*(.82+.26*z);
    v+=(.59+.46*z)*ramp(.842,.875,u)*(1-ramp(.886,.919,u));
    u=-x-.11*y+.2*z;
    v+=ramp(.57,.91,u)*(1-ramp(.885,.964,u))*(.92-.14*y);
    v*=.22+.78*ramp(.014,.22,1+z);
    v+=.66*ramp(.004,.053,nz)*(1-ramp(.065,.09,nz));
    v+=.43*ramp(.17,.205,nz)*(1-ramp(.213,.236,nz));
    // A graduated white panel is visible on nearly flat, front-facing faces.
    u=-x+.46*y;
    v+=ramp(-.36,.175,u)*(1-ramp(.16,.255,u))*.73*ramp(.55,.94,z);
    // A dark diagonal screen interrupts the lower panel, keeping the
    // reflected edges separate on the broad steel lugs.
    u=-x*.7-y*.69;
    v*=1-.87*ramp(.73,.89,u)*(1-ramp(.95,.992,u));
    u=.78*x-.48*y+.18*z;
    v+=.72*ramp(-.42,-.385,u)*(1-ramp(-.36,-.314,u))*ramp(0,.7,z);
    m[j*S+i]=v>.79 ? .79+.54*(v-.79)/(v-.25) : v;
  }
  return studio=m;
}

export function softRenderer(canvas){
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)throw Error('El visor necesita un lienzo 2D disponible.');
  const env=reflectionMap(),textures=new WeakMap();
  const transform=new THREE.Matrix4(),local=new THREE.Matrix4(),normal=new THREE.Matrix3();
  const color=new THREE.Color(),accent=new THREE.Color();
  let w=0,h=0,aa=1,image,depth,rgba,vertices=new Float32Array(0);
  // The same neutral grain and lifted black point as the WebGL path.
  // Build one fixed negative per size, rather than animating random noise.
  let negative;
  const density=new Float32Array(256),tone=new Float32Array(256);
  for(let i=0;i<256;i++){
    const x=i/255,m=4*x*(1-x);
    density[i]=.5+.5*m;
    tone[i]=i+(120-i)*(.030+.043*m)+.09*(i-127.5)*m;
  }
  function makeNegative(width,height){
    const sx=canvas.clientWidth/width,sy=canvas.clientHeight/height;
    negative=new Float32Array(width*height);
    const sample=(x,y)=>{
      let n=Math.imul(x,13007)^Math.imul(y,11939);
      n=Math.imul(n^(n>>>13),0x27d4eb2d);n^=n>>>15;
      return (n>>>0)/4294967296-.5;
    };
    for(let j=0;j<height;j++)for(let i=0;i<width;i++){
      const x=(i+.5)*sx,y=(j+.5)*sy;
      negative[j*width+i]=.055*255*(sample(floor(x*1.17),floor(y*1.17))
        +.64*sample(floor(x*.754+17.93),floor(y*.754+17.93))
        +.29*sample(floor(x*.463+43.12),floor(y*.463+43.12)));
    }
  }
  function expose(){
    const data=image.data;
    for(let p=0,i=0;p<data.length;p+=4,i++){
      if(data[p+3]===0)continue;
      const r=data[p],g=data[p+1],b=data[p+2];
      const grain=density[(54*r+183*g+19*b)>>8]*negative[i];
      data[p]=tone[r]+grain;
      data[p+1]=tone[g]+grain;
      data[p+2]=tone[b]+grain;
    }
  }
  let projX,projY,offX,offY;

  function texture(map){
    const source=map?.image;
    if(!source?.getContext||!source.width||!source.height)return null;
    const prev=textures.get(map);
    if(prev&&prev.version===map.version&&prev.image===source)return prev;
    const src=source.getContext('2d');
    if(!src)return null;
    const {width,height}=source;
    const tex={version:map.version,image:source,levels:[src.getImageData(0,0,width,height)]};
    textures.set(map,tex);return tex;
  }
  // Small lettering on the dial stays stable at oblique angles. Mips are
  // created only on demand and shared by all triangles using that texture.
  function mip(tex,density){
    const level=max(0,min(7,floor(Math.log2(density)-.13)));
    const levels=tex.levels;
    while(levels.length<=level){
      const src=levels[levels.length-1];
      if(src.width<4||src.height<4)break;
      const width=src.width>>1,height=src.height>>1;
      const data=new Uint8ClampedArray(width*height*4),srcData=src.data,row=src.width*4;
      for(let y=0,k=0;y<height;y++)for(let x=0;x<width;x++){
        const p=y*row*2+x*8;
        for(let c=p;c<p+4;c++)data[k++]=(srcData[c]+srcData[c+4]+srcData[c+row]+srcData[c+row+4]+2)>>2;
      }
      levels.push({width,height,data});
    }
    return levels[min(levels.length-1,level)];
  }
  function project(geometry,map){
    const {position:p,normal:n,uv,color:ao}=geometry.attributes;
    const count=p.count;
    if(vertices.length<count*8)vertices=new Float32Array(count*8);
    const v=vertices,a=transform.elements,b=normal.getNormalMatrix(transform).elements;
    if(map?.matrixAutoUpdate)map.updateMatrix();
    const uvMatrix=map?.matrix?.elements;
    for(let i=0,j=0;i<count;i++,j+=8){
      let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      v[j]=(a[0]*x+a[4]*y+a[8]*z+a[12])*projX+offX;
      v[j+1]=(a[1]*x+a[5]*y+a[9]*z+a[13])*projY+offY;
      v[j+2]=a[2]*x+a[6]*y+a[10]*z+a[14];
      if(n){
        x=n.getX(i);y=n.getY(i);z=n.getZ(i);
        const nx=b[0]*x+b[3]*y+b[6]*z,ny=b[1]*x+b[4]*y+b[7]*z,nz=b[2]*x+b[5]*y+b[8]*z;
        const s=1/sqrt(nx*nx+ny*ny+nz*nz||1);
        v[j+3]=nx*s;v[j+4]=ny*s;v[j+5]=nz*s;
      }else{v[j+3]=v[j+4]=0;v[j+5]=1;}
      if(ao&&!map)v[j+6]=sqrt(ao.getX(i));
      if(uv&&map){
        x=uv.getX(i);y=uv.getY(i);
        let u=x,t=y;
        if(uvMatrix){
          u=uvMatrix[0]*x+uvMatrix[3]*y+uvMatrix[6];
          t=uvMatrix[1]*x+uvMatrix[4]*y+uvMatrix[7];
        }
        v[j+6]=u;v[j+7]=map.flipY===false?t:1-t;
      }
    }
  }

  function raster(geo,mat,mesh,inst,start,end){
    if(!mat||!mat.visible)return;
    const tex=geo.attributes.uv?texture(mat.map):null;
    if(mat.transparent&&!tex)return; // Skip the transparent glass cover.
    if(mat.color)color.copy(mat.color);else color.setRGB(1,1,1);
    if(mesh.instanceColor){mesh.getColorAt(inst,accent);color.multiply(accent);}
    color.convertLinearToSRGB();
    const cr=color.r,cg=color.g,cb=color.b;
    const metal=(mat.metalness||0)>.45;
    const shade=!!geo.attributes.color&&!!mat.vertexColors;
    const rough=min(1,max(0,mat.roughness??.35)),contrast=1-.34*rough;
    const ks=.22+.78*max(cr,cg,cb),matte=mat.isMeshBasicMaterial;
    const alphaCut=max(1,255*(mat.alphaTest||0));
    const mirrored=transform.determinant()<0;
    const p=vertices,idx=geo.index?.array,out=rgba;
    for(let tri=start;tri+2<end;tri+=3){
      const i=(idx?idx[tri]:tri)*8,j=(idx?idx[tri+1]:tri+1)*8,k=(idx?idx[tri+2]:tri+2)*8;
      const x=p[i],y=p[i+1],x1=p[j],y1=p[j+1],x2=p[k],y2=p[k+1];
      const dx1=x1-x,dy1=y1-y,dx2=x2-x,dy2=y2-y;
      const det=dx1*dy2-dx2*dy1,back=(det>0)!==mirrored;
      if(abs(det)<1e-7||(back?mat.side===THREE.FrontSide:mat.side===THREE.BackSide))continue;
      const ya=max(0,ceil(min(y,y1,y2))),yb=min(h-1,floor(max(y,y1,y2)));
      const xa=max(0,ceil(min(x,x1,x2))),xb=min(w-1,floor(max(x,x1,x2)));
      if(ya>yb||xa>xb)continue;
      const inv=1/det,ax=dy2*inv,ay=-dx2*inv,bx=-dy1*inv,by=dx1*inv;
      const z=p[i+2],za=p[j+2]-z,zb=p[k+2]-z;
      const base=tex?6:3;
      const u=p[i+base],ua=p[j+base]-u,ub=p[k+base]-u;
      const v=p[i+base+1],va=p[j+base+1]-v,vb=p[k+base+1]-v;
      const l=p[i+5],la=p[j+5]-l,lb=p[k+5]-l;
      let tw=0,th=0,bitmap;
      if(tex){
        const d=tex.levels[0];
        const ux=(ax*ua+bx*ub)*d.width,uy=(ay*ua+by*ub)*d.width;
        const vx=(ax*va+bx*vb)*d.height,vy=(ay*va+by*vb)*d.height;
        const layer=mip(tex,sqrt(abs(ux*vy-uy*vx)));
        tw=layer.width;th=layer.height;bitmap=layer.data;
      }
      // Crop wide triangles to their exact horizontal span. In particular
      // a radial fan must not visit the whole dial for every triangle.
      const spans=xb-xa>16;
      let xl=x,yl=y,xm=x1,ym=y1,xr=x2,yr=y2;
      if(spans){
        if(yl>ym){let t=xl;xl=xm;xm=t;t=yl;yl=ym;ym=t;}
        if(ym>yr){let t=xm;xm=xr;xr=t;t=ym;ym=yr;yr=t;}
        if(yl>ym){let t=xl;xl=xm;xm=t;t=yl;yl=ym;ym=t;}
      }
      const slope0=(xr-xl)/(yr-yl||1),slope1=(xm-xl)/(ym-yl||1),slope2=(xr-xm)/(yr-ym||1);
      for(let row=ya;row<=yb;row++){
        let left=xa,right=xb;
        if(spans){
          const e=xl+(row-yl)*slope0,f=row<ym?xl+(row-yl)*slope1:xm+(row-ym)*slope2;
          left=max(xa,ceil(min(e,f)-.001));right=min(xb,floor(max(e,f)+.001));
        }
        let a=ax*(left-x)+ay*(row-y),b=bx*(left-x)+by*(row-y),loc=row*w+left;
        for(let col=left;col<=right;col++,a+=ax,b+=bx,loc++){
          if(a<-.00002||b<-.00002||a+b>1.00002)continue;
          const zz=z+a*za+b*zb;
          if(zz<depth[loc])continue;
          const id=loc*4;
          if(tex){
            const s=min(tw-1,max(0,(u+a*ua+b*ub)*tw-.5));
            const t=min(th-1,max(0,(v+a*va+b*vb)*th-.5));
            const ix=s|0,iy=t|0,fx=s-ix,fy=t-iy;
            const tl=(iy*tw+ix)*4,tr=tl+(ix<tw-1?4:0);
            const dy=iy<th-1?tw*4:0;
            const wa=(1-fx)*(1-fy),wb=fx*(1-fy),wc=(1-fx)*fy,wd=fx*fy;
            const alpha=bitmap[tl+3]*wa+bitmap[tr+3]*wb+bitmap[tl+dy+3]*wc+bitmap[tr+dy+3]*wd;
            if(alpha<alphaCut)continue;
            for(let ch=0;ch<3;ch++){
              out[id+ch]=bitmap[tl+ch]*wa+bitmap[tr+ch]*wb+bitmap[tl+dy+ch]*wc+bitmap[tr+dy+ch]*wd;
            }
            out[id+3]=255;
          }else{
            let nx=u+ua*a+ub*b,ny=v+va*a+vb*b,nz=l+la*a+lb*b;
            const invLen=(back?-1:1)/sqrt(nx*nx+ny*ny+nz*nz||1);
            nx*=invLen;ny*=invLen;nz*=invLen;
            let power=255,white=0;
            if(metal){
              // A slight shift of the virtual studio across the object
              // makes a polished flat surface catch a broad light sweep.
              nx+=(col/w-.5)*.61*nz;ny+=(.5-row/h)*.52*nz;
              const scale=(S/2-2)/sqrt(nx*nx+ny*ny+nz*nz||1);
              const sx=S*.5-.5+nx*scale,sy=S*.5-.5+ny*scale;
              const ix=sx|0,iy=sy|0,texel=iy*S+ix,fx=sx-ix,fy=sy-iy;
              const a0=env[texel]+fx*(env[texel+1]-env[texel]);
              const a1=env[texel+S]+fx*(env[texel+S+1]-env[texel+S]);
              const refl=.55+contrast*(a0+fy*(a1-a0)-.55);
              power=13+refl*244;
              white=ks*max(0,refl-.83)*171+11*(1-abs(nz));
            }else if(!matte){
              power=208+47*max(0,.87*nz-.26*nx+.42*ny);
            }
            if(shade){
              const sh=p[i+6]*(1-a-b)+p[j+6]*a+p[k+6]*b;
              power*=sh;white*=sh;
            }
            out[id]=power*cr+white;out[id+1]=power*cg+white;out[id+2]=power*cb+white;
            out[id+3]=255;
          }
          depth[loc]=zz;
        }
      }
    }
  }

  function renderMesh(mesh){
    if(!mesh.isMesh)return;
    const geo=mesh.geometry;
    if(!geo?.attributes?.position)return;
    const mats=mesh.material,multi=Array.isArray(mats);
    if(!multi&&mats.transparent&&!mats.map)return;
    const first=geo.drawRange.start;
    const last=min(first+geo.drawRange.count,geo.index?.count??geo.attributes.position.count);
    const count=mesh.isInstancedMesh?mesh.count:1;
    for(let i=0;i<count;i++){
      transform.multiplyMatrices(viewMatrix,mesh.matrixWorld);
      if(mesh.isInstancedMesh){mesh.getMatrixAt(i,local);transform.multiply(local);}
      if(multi){
        for(const group of geo.groups){
          const mat=mats[group.materialIndex];
          if(!mat?.visible)continue;
          project(geo,mat.map);
          raster(geo,mat,mesh,i,max(first,group.start),min(last,group.start+group.count));
        }
      }else{
        project(geo,mats.map);
        raster(geo,mats,mesh,i,first,last);
      }
    }
  }
  // Resolve four samples into one pixel, keeping a transparent silhouette.
  function resolve(){
    const out=image.data,src=rgba,row=w*4;
    for(let y=0,dst=0;y<h;y+=2){
      for(let p=y*row,lim=p+row;p<lim;p+=8,dst+=4){
        const n=src[p+3]+src[p+7]+src[p+row+3]+src[p+row+7];
        if(!n){out[dst+3]=0;continue;}
        const k=255/n;
        out[dst]=(src[p]+src[p+4]+src[p+row]+src[p+row+4])*k;
        out[dst+1]=(src[p+1]+src[p+5]+src[p+row+1]+src[p+row+5])*k;
        out[dst+2]=(src[p+2]+src[p+6]+src[p+row+2]+src[p+row+6])*k;
        out[dst+3]=n*.25;
      }
    }
  }
  const viewMatrix=new THREE.Matrix4();
  // Fusión para navegadores sin WebGL. Sólo se guarda el último cuadro
  // durante el cambio. Trabajamos con alfa premultiplicado en los bordes.
  let previous=null;
  function dissolve(amount,sign){
    const out=image.data,width=image.width,height=image.height;
    const size=min(width,height),step=sign*1.54/size;
    for(let y=0,p=0;y<height;y++){
      let d=2.04*amount-1.02+.88*(y-height*.5)/size+step*width*.5;
      for(let x=0;x<width;x++,p+=4,d-=step){
        if(d>=.235)continue;
        if(!out[p+3]&&!previous[p+3])continue;
        const t=max(0,(d+.235)/.47),b=t*t*(3-2*t);
        const a0=previous[p+3]*(1-b),a1=out[p+3]*b,alpha=a0+a1;
        out[p+3]=alpha;
        if(alpha>0)for(let k=p;k<p+3;k++)out[k]=(previous[k]*a0+out[k]*a1)/alpha;
      }
    }
  }
  function render(scene,camera,blend=1,sign=1){
    const width=canvas.width,height=canvas.height;
    if(!width||!height)return;
    if(blend===1)previous=null;
    else if(!previous&&image)previous=image.data.slice();
    if(!image||width!==image.width||height!==image.height){
      previous=null;
      aa=width*height<=139000?2:1;
      w=width*aa;h=height*aa;
      image=ctx.createImageData(width,height);
      makeNegative(width,height);
      rgba=aa===1?image.data:new Uint8ClampedArray(w*h*4);
      depth=new Float32Array(w*h);
    }
    rgba.fill(0);depth.fill(-Infinity);
    scene.updateMatrixWorld();
    camera.updateWorldMatrix(true,false);
    viewMatrix.copy(camera.matrixWorldInverse);
    const pe=camera.projectionMatrix.elements;
    projX=pe[0]*w*.5;projY=-pe[5]*h*.5;
    offX=(1+pe[12])*w*.5-.5;offY=(1-pe[13])*h*.5-.5;
    scene.traverseVisible(renderMesh);
    if(aa===2)resolve();
    expose();
    if(previous)dissolve(blend,sign);
    ctx.putImageData(image,0,0);
  }
  return {render};
}

