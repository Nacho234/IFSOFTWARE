(function(api){
 'use strict';
 const N=80, W=N+1, count=W*W, stride=7;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const gauss=v=>Math.exp(-v*v);
 const makeBuffer=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const meshes=new WeakMap();
 function prepare(texture,buffer){
   const source=texture.currentSrc||texture.src;
   const saved=meshes.get(texture);
   if(saved&&saved.source===source)return saved;
   const tmp=buffer(W,W),paint=tmp.getContext('2d',{willReadFrequently:true});
   paint.imageSmoothingQuality='high';paint.drawImage(texture,0,0,W,W);
   const pixels=paint.getImageData(0,0,W,W).data;
   // Relieve en el plano de la foto. La cámara frontal conserva cada filamento.
   const height=new Float32Array(count),brightness=new Float32Array(count);
   for(let k=0;k<count;k++)brightness[k]=(pixels[4*k]+pixels[4*k+1]+pixels[4*k+2])/765;
   // El filtro de relieve es separable. Mantener doble precisión hasta guardar la altura.
   const filter=Float64Array.from({length:9},(_,i)=>gauss((i-4)/2.25));
   const vertical=new Float64Array(count);
   for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
     let sum=0;
     for(let b=-4;b<=4;b++)sum+=brightness[i+clamp(j+b,0,N)*W]*filter[b+4];
     vertical[i+W*j]=sum;
   }
   for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
     let light=0;
     for(let a=-4;a<=4;a++)light+=vertical[clamp(i+a,0,N)+W*j]*filter[a+4];
     light/=15.78;
     const u=i*2/N-1,v=j*2/N-1;
     const x=u-.115,y=(v-.05)*1.1,r=Math.hypot(x,y),phi=Math.atan2(y,x);
     const fold=phi+1.22*r;
     const lip=.37+.05*Math.cos(5*fold+.5)+.04*Math.sin(3*fold);
     const inner=gauss((r-lip)/.212),outer=gauss((r-.705-.055*Math.cos(7*fold))/.185);
     const falloff=clamp((1.07-Math.hypot(u,v))/.34,0,1);
     height[i+W*j]=.018+falloff*falloff*(3-2*falloff)*(
       .028+inner*(.272+.036*Math.sin(6*fold))+outer*(.097+.039*Math.cos(10*fold))+.147*light
     );
   }
   // Puntos de flexión sobre el borde de cada pétalo en la imagen de 1260 px.
   const tips=[
     [105,466],[289,203],[436,48],[720,157],[927,238],[1128,380],
     [1210,662],[1021,973],[749,1085],[468,1192],[254,981],[55,742],
     [425,355],[652,257],[874,357],[979,537],[887,798],[683,936],
     [457,801],[261,659],[539,486],[724,393],[836,577],[722,758],[564,688]
   ];
   const bones=tips.map(([px,py],j)=>{
     const x=px/630-1,y=py/630-1,r=Math.hypot(x-.115,y-.05);
     return {x,y,r,dx:(x-.115)/r,dy:(y-.05)/r,width:j<12?.33:j<20?.217:.157,
       phase:Math.atan2(y-.05,x-.115)*2.0+j*.33-2.9*r,twist:j*2.4,ax:0,ay:0,az:0};
   });
   const index=new Uint16Array(6*N*N),wave=new Float32Array(count);
   const joint=new Uint8Array(count*4),weight=new Float32Array(count*4);
   const nearest=new Float64Array(4);
   let it=0;
   for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
     const k=i+W*j,offset=k*4;
     const u=i*2/N-1,v=j*2/N-1,dx=u-.115,dy=v-.05;
     const r=Math.hypot(dx,dy),theta=Math.atan2(dy,dx);
     wave[k]=(r-.495)*1.85+.22*Math.sin(3*theta-3.4*r)*Math.min(r*3,1)+.13*u;
     // Las cuatro distancias menores dan los mismos cuatro pesos gaussianos mayores.
     nearest.fill(Infinity);
     for(let m=0;m<bones.length;m++){
       const b=bones[m],d=((u-b.x)**2+(v-b.y)**2)/(b.width*b.width);
       if(d>=nearest[3])continue;
       let pos=3;
       while(pos&&d<nearest[pos-1]){
         nearest[pos]=nearest[pos-1];joint[offset+pos]=joint[offset+pos-1];pos--;
       }
       nearest[pos]=d;joint[offset+pos]=m;
     }
     let total=0;
     for(let m=0;m<4;m++){
       nearest[m]=Math.exp(-nearest[m]);total+=nearest[m];
     }
     const root=clamp((r-.018)/.35,0,1);
     for(let m=0;m<4;m++)weight[offset+m]=root*root*(3-2*root)*nearest[m]/total;
     if(i<N&&j<N){index[it++]=k;index[it++]=k+1;index[it++]=k+W+1;index[it++]=k;index[it++]=k+W+1;index[it++]=k+W}
   }
   const mesh={source,height,bones,index,wave,joint,weight,lift:new Float32Array(count)};
   meshes.set(texture,mesh);
   return mesh;
 }
 function crearFlor(canvas,texture,makeCanvas){
   const buffer=makeCanvas||makeBuffer;
   const mesh=prepare(texture,buffer);
   const {height,bones,index,wave,joint,weight,lift}=mesh;
   const verts=new Float32Array(count*stride);
   for(let j=0,k=0;j<=N;j++)for(let i=0;i<=N;i++,k+=stride){
     verts[k]=i/N;verts[k+1]=j/N;
   }
   const render=(!makeCanvas&&accelerated(canvas,texture,verts,index))||software(canvas,texture,buffer,verts,index);
   function dibujar(x=0,y=0,time=null){
     const den=Math.max(1,Math.hypot(x,y));x/=den;y/=den;
     const still=time==null&&!x&&!y;
     // Con una misma mirada se comparte la deformación, pero cada pantalla
     // mantiene su propio buffer para dibujar y recuperar su contexto WebGL.
     if(mesh.time===time&&mesh.x===x&&mesh.y===y){
       if(mesh.last!==verts)verts.set(mesh.last);
       render(still);return;
     }
     mesh.time=time;mesh.x=x;mesh.y=y;mesh.last=verts;
     if(still){
       for(let o=0;o<verts.length;o+=stride){
         verts[o+2]=verts[o];verts[o+3]=verts[o+1];verts[o+4]=verts[o+5]=1;verts[o+6]=0;
       }
       render(true);return;
     }
     const ax=x*.192,ay=y*.17, ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay);
     const motion=time!=null,t=motion?time*Math.PI/6:0;
     const intensity=motion?1:0;
     const chroma=intensity*(1-.91*gauss((1-Math.cos(t))/.18));
     // La raíz queda anclada. Cada borde se abre, se curva y se eleva con su propio desfase.
     for(const b of bones){
       const phase=b.phase, swing=3*t+phase, tilt=b.dx*x+b.dy*y;
       const a=.68*Math.sin(swing)+.32*Math.sin(2*t+b.twist);
       const bellow=Math.sin(2*t-2.33*b.r+.23*Math.sin(b.twist));
       const bend=.041*a+.031*bellow+.012*tilt;
       const curl=.043*Math.cos(swing+.5)+.017*Math.sin(4*t+b.twist);
       const scale=.61+.39*b.r;
       b.ax=scale*(b.dx*bend-b.dy*curl);
       b.ay=scale*(b.dy*bend+b.dx*curl);
       b.az=scale*(.052*Math.sin(swing-.88)-.033*bellow+.015*tilt);
     }
     for(let k=0;k<count;k++){
       const o=k*stride;
       const u0=verts[o]*2-1,v0=verts[o+1]*2-1;
       let du=0,dv=0,dz=0;
       for(let h=k*4;h<k*4+4;h++){
         const b=bones[joint[h]],w=weight[h];
         du+=w*b.ax;dv+=w*b.ay;dz+=w*b.az;
       }
       const u=u0+intensity*(du-.049*u0),v=v0+intensity*(dv-.049*v0);
       const z=lift[k]=height[k]+intensity*dz;
       verts[o+2]=.5+.5*(ca*u+sa*z+.028*x);
       verts[o+3]=.5+.5*(cb*v+sb*(ca*z-sa*u)+.028*y);
     }
     // La onda de tono viaja del centro al borde. Los blancos quedan neutros.
     for(let j=0,k=0;j<=N;j++)for(let i=0;i<=N;i++,k++){
       const o=k*stride,u=verts[o]*2-1,v=verts[o+1]*2-1;
       const nx=(lift[i?k-1:k]-lift[i<N?k+1:k])*N*.25;
       const ny=(lift[j?k-W:k]-lift[j<N?k+W:k])*N*.25;
       const light=(nx*x+ny*y)/Math.sqrt(1+nx*nx+ny*ny);
       const glint=gauss((u*.78-v*.36-.45*x-.33*y)/.13);
       const shift=t-wave[k]+.115*(x*u+y*v);
       const hue=1.172*chroma*Math.sin(shift);
       const pulse=Math.cos(3*shift-wave[k]+.47*v-.31*u);
       const sheen=.211*gauss((1-pulse)/.19)+.061*Math.sin(4*t+2*u+3*v)-.037;
       verts[o+4]=1+.116*light+.137*glint*(x*x+y*y)+intensity*sheen;
       verts[o+5]=Math.cos(hue);verts[o+6]=.577350269*Math.sin(hue);
     }
     render(false);
   }
   dibujar.accelerated=!!render.gpu;
   return dibujar;
 }
 // Ambas rutas usan la misma malla, textura y luz.

 function accelerated(canvas,texture,v,indices){
   const gl=canvas.getContext('webgl2',{alpha:false,depth:false,antialias:false,powerPreference:'low-power'});
   if(!gl)return null;
   function setup(){
     const program=gl.createProgram();
     function shader(type,src){
       const s=gl.createShader(type);
       gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s);
       if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
       gl.attachShader(program,s);gl.deleteShader(s);
     }
     shader(gl.VERTEX_SHADER,`
       layout(location=0) in vec2 uv;
       layout(location=1) in vec3 pos;
       layout(location=2) in vec2 tone;
       out vec2 shift;
       out vec2 coords;
       out float gain;
       void main(){
         coords=uv;gain=pos.z;shift=tone;
         gl_Position=vec4(2.0*pos.x-1.0,1.0-2.0*pos.y,0.0,1.0);
       }`);
     shader(gl.FRAGMENT_SHADER,`
       precision highp float;
       uniform sampler2D flower;
       in vec2 coords;
       in vec2 shift;
       in float gain;
       out vec4 pixel;
       void main(){
         vec3 c=texture(flower,coords).rgb;
         vec3 g=vec3(dot(c,vec3(1.0/3.0)));
         pixel=vec4((g+(c-g)*shift.x+(c.brg-c.gbr)*shift.y)*gain,1.0);
       }`);
     gl.linkProgram(program);
     if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
     gl.useProgram(program);
     gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture);
     gl.generateMipmap(gl.TEXTURE_2D);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
     gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
     gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
     gl.bufferData(gl.ARRAY_BUFFER,v.byteLength,gl.DYNAMIC_DRAW);
     gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,28,0);
     gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,8);
     gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,28,20);
   }
   function render(){
     if(gl.isContextLost())return;
     gl.viewport(0,0,canvas.width,canvas.height);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.bufferSubData(gl.ARRAY_BUFFER,0,v);
     gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   }
   setup();
   canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
   canvas.addEventListener('webglcontextrestored',()=>{setup();render()});
   render.gpu=true;
   return render;
 }
 function software(canvas,texture,buffer,v,indices){
   const ctx=canvas.getContext('2d',{alpha:false});
   let S=0,src,frame,clear;
   return function render(still){
     if(canvas.width!==S){
       S=canvas.width;
       const p=buffer(S,S).getContext('2d',{willReadFrequently:true});
       p.imageSmoothingQuality='high';p.drawImage(texture,0,0,S,S);
       src=p.getImageData(0,0,S,S);frame=ctx.createImageData(S,S);clear=new Uint32Array(frame.data.buffer);
     }
     if(still){ctx.putImageData(src,0,0);return}
     const dest=frame.data,tex=src.data;
     clear.fill(0xff000000);
     for(let k=0;k<indices.length;k+=3){
       const a=7*indices[k],b=7*indices[k+1],c=7*indices[k+2];
       const x=v[a+2]*S-.5,y=v[a+3]*S-.5;
       const bx=v[b+2]*S-.5-x,by=v[b+3]*S-.5-y,cx=v[c+2]*S-.5-x,cy=v[c+3]*S-.5-y;
       const det=bx*cy-cx*by;
       if(det<=0)continue;
       const i0=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),i1=Math.min(S-1,Math.floor(x+Math.max(0,bx,cx)));
       const j0=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),j1=Math.min(S-1,Math.floor(y+Math.max(0,by,cy)));
       const db=cy/det,dc=-by/det;
       for(let j=j0;j<=j1;j++){
         let B=(i0-x)*db-(j-y)*cx/det,C=(i0-x)*dc+(j-y)*bx/det;
         for(let i=i0;i<=i1;i++,B+=db,C+=dc){
           const A=1-B-C;
           if(A<-.000001||B<-.000001||C<-.000001)continue;
           const u=(A*v[a]+B*v[b]+C*v[c])*S-.5,f=(A*v[a+1]+B*v[b+1]+C*v[c+1])*S-.5;
           if(u<0||f<0||u>=S-1||f>=S-1)continue;
           const m=u|0,n=f|0, du=u-m,dv=f-n;
           const q=(n*S+m)*4,t=q+S*4,o=(j*S+i)*4;
           const g=A*v[a+4]+B*v[b+4]+C*v[c+4];
           const g0=(1-du)*(1-dv)*g,g1=du*(1-dv)*g,g2=(1-du)*dv*g,g3=du*dv*g;
           const r=g0*tex[q]+g1*tex[q+4]+g2*tex[t]+g3*tex[t+4];
           const green=g0*tex[q+1]+g1*tex[q+5]+g2*tex[t+1]+g3*tex[t+5];
           const blue=g0*tex[q+2]+g1*tex[q+6]+g2*tex[t+2]+g3*tex[t+6];
           const gray=(r+green+blue)/3,cos=A*v[a+5]+B*v[b+5]+C*v[c+5],sin=A*v[a+6]+B*v[b+6]+C*v[c+6];
           dest[o]=gray+(r-gray)*cos+(blue-green)*sin;
           dest[o+1]=gray+(green-gray)*cos+(r-blue)*sin;
           dest[o+2]=gray+(blue-gray)*cos+(green-r)*sin;
         }
       }
     }
     ctx.putImageData(frame,0,0);
   }
 }
 crearFlor.preparar=texture=>{prepare(texture,makeBuffer)};
 api.crearFlor=crearFlor;
})(typeof module!=='undefined'&&module.exports?module.exports:window);
