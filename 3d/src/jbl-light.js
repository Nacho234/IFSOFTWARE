import * as T from 'three';

// Baked reflection cards. A long burnt-orange strip behind the far cup,
// narrow silver strip on the other side and two broad graded softboxes.
export function lightCards(renderer,compact){
  const rig=new T.Scene(),plane=new T.PlaneGeometry(1,1);
  rig.background=new T.Color(.005,.005,.006);
  const n=128, data=new Uint8Array(n*n*4);
  for(let i=0;i<n*n;i++){
    const x=(i%n-63.5)/63.5,y=(Math.floor(i/n)-63.5)/63.5;
    const edge=Math.min(1,(1-Math.abs(x))*7)*Math.min(1,(1-Math.abs(y))*7);
    const c=255*edge*(.39+.61*Math.exp(-1.5*(x*x+y*y)));
    data.set([c,c,c,255],i*4);
  }
  const gradient=new T.DataTexture(data,n,n);
  gradient.magFilter=T.LinearFilter;gradient.minFilter=T.LinearFilter;gradient.needsUpdate=true;
  function card(x,y,z,width,height,rgba,gain,roll=0){
    const material=new T.MeshBasicMaterial({map:gradient,color:new T.Color(...rgba).multiplyScalar(gain),side:T.DoubleSide});
    const panel=new T.Mesh(plane,material);
    panel.scale.set(width,height,1);panel.position.set(x,y,z);
    panel.lookAt(0,0,0);panel.rotateZ(roll);rig.add(panel);
  }
  card(1.15,.25,-1.05,.53,2.1,[1,.175,.024],30,-.06);
  card(.84,.21,-1.13,.075,1.9,[1,.42,.07],14);
  card(-1.2,.45,-.95,.4,2,[.86,.93,1],18);
  card(-.15,1.35,-.15,1.74,.6,[1,.98,.93],8);
  card(-1.05,.55,.95,.6,1.3,[1,.98,.93],11,-.15);
  card(.9,-.7,.9,1.2,.8,[1,.62,.42],1.5);
  card(-.55,.95,1.25,1.5,.9,[1,.97,.94],6);
  card(.7,.1,1.5,.7,1.6,[1,.95,.9],2.6,.15);
  card(1.38,.08,.12,.95,1.9,[1,.92,.8],5.6,-.09);
  const generator=new T.PMREMGenerator(renderer);
  const result=generator.fromScene(rig,.008,.05,20,{size:compact?128:256});
  generator.dispose();
  for(const panel of rig.children)panel.material.dispose();
  plane.dispose();gradient.dispose();
  return result;
}

// Specks are behind the product, at different focal distances. One draw call.
export function motes(scene){
  const particles=[],n=68;
  let state=4219;
  const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  for(let k=0;k<n;k++)particles.push(2.2*rnd()-1.1,2.2*rnd()-1.1,rnd());
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(particles,3));
  const uniforms={time:{value:0},size:{value:1},shift:{value:0},light:{value:1}};
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms,
    vertexShader:`uniform float time,size,shift;varying float focal,brightness;
      void main(){
        float s=position.z;
        vec2 xy=position.xy+.046*vec2(sin(time*.33+s*30.),cos(time*.21+s*71.));
        xy.x+=shift*(.11+.08*s);
        focal=s*s;
        brightness=(.5+.5*sin(time*.38+s*43.))*(.08+.85*pow(1.-s,5.));
        gl_Position=vec4(xy,.999,1.);
        gl_PointSize=max(1.5,(2.+focal*18.)*size);
      }`,
    fragmentShader:`uniform float light;varying float focal,brightness;
      void main(){
        float r=length(gl_PointCoord-.5);
        float core=1.-smoothstep(.04+.22*focal,.5,r);
        gl_FragColor=vec4(vec3(1.,.7,.42),core*brightness*light);
      }`
  });
  const dust=new T.Points(geometry,material);
  dust.renderOrder=-5;dust.frustumCulled=false;scene.add(dust);
  return uniforms;
}
