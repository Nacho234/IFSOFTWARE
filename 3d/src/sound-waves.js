import * as T from 'three';

// Las curvas y su luz se dibujan juntas detrás del producto. Cada franja
// tiene dos bordes y el shader mueve sus vértices, sin texturas ni postproceso.
export function createSoundWaves(scene){
  const positions=[],indices=[];
  const lines=21,steps=160;
  for(let i=-1;i<lines;i++){
    const start=positions.length/3;
    const phase=i<0?-2:2*i/(lines-1)-1;
    for(let j=0;j<=steps;j++){
      const x=2*j/steps-1;
      positions.push(x,-1,phase,x,1,phase);
      if(j<steps){
        const n=start+2*j;
        indices.push(n,n+2,n+1,n+1,n+2,n+3);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setIndex(indices);
  const uniforms={
    clock:{value:0},tint:{value:0},alpha:{value:1},compact:{value:0},
    frame:{value:new T.Vector4()}
  };
  const mat=new T.ShaderMaterial({
    uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    toneMapped:false,
    vertexShader:`
      uniform float clock,compact;
      uniform vec4 frame;
      varying vec4 wave;
      void main(){
        float x=position.x, side=position.y;
        bool mist=position.z < -1.5;
        float lane=mist ? 0. : position.z;
        float d=abs(x-frame.x);
        float beat=d*8.3-clock*1.36;
        float crest=d-(.53+.18*compact);
        float envelope=exp(-6.8*crest*crest);
        float phase=beat+.64*sin(clock*.66+1.9*x)+lane*1.48+1.55*x;
        float carrier=sin(phase)+.31*sin(phase*1.9+.72*lane+.48*clock);
        float lift=.044*sin(3.6*x-clock*.48)+.16*x;
        float center=frame.y+frame.z*(lift+envelope*(.128*carrier+.091*lane));
        float spread=mist ? frame.z*.46 : frame.w;
        float light=.43+.57*pow(.5+.5*cos(beat*1.32-lane*2.2+.55*x),3.);
        float fade=(1.-smoothstep(.66+.13*compact,1.,abs(x)))*smoothstep(.03,.30,d);
        wave=vec4(side,mist ? -2. : lane,fade*envelope,light);
        gl_Position=vec4(x,center+spread*side,.9998,1.);
      }
    `,
    fragmentShader:`
      uniform float alpha,tint;
      varying vec4 wave;
      void main(){
        vec3 color=mix(vec3(1.,.305,.080),vec3(.19,.51,1.),tint);
        float luminance=wave.w;
        float power;
        if(wave.y < -1.5){
          power=.15*exp2(-5.4*wave.x*wave.x)*(.65+.35*luminance);
        }else{
          float line=exp2(-5.7*wave.x*wave.x);
          float depth=.24+.76*(1.-wave.y*wave.y);
          float accent=smoothstep(.87,1.,luminance);
          color=mix(color,vec3(1.,.96,.92),accent*.34);
          power=line*depth*(.16+.42*luminance);
        }
        gl_FragColor=vec4(color,power*alpha*wave.z);
      }
    `
  });
  const mesh=new T.Mesh(geo,mat);
  mesh.frustumCulled=false;
  mesh.renderOrder=-1;
  scene.add(mesh);
  const center=new T.Vector3();
  return (camera,root,origin,time,tint,height)=>{
    // La posición proyectada de las copas acompaña las tres poses.
    camera.updateMatrixWorld();
    center.copy(origin).applyQuaternion(root.quaternion).add(root.position).project(camera);
    const compact=1-T.MathUtils.smoothstep(camera.aspect,.62,1.12);
    uniforms.compact.value=compact;
    uniforms.frame.value.set(center.x*.56,center.y*.61,Math.min(1.3,camera.aspect),
      Math.max(.0032,2.65/height));
    uniforms.clock.value=time;
    uniforms.tint.value=T.MathUtils.smoothstep(tint,0,1);
    uniforms.alpha.value=(1+.22*compact)*(.93+.07*Math.sin(time*1.3));
  };
}
