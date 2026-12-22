import * as THREE from 'three';

const {PI, sin, cos, abs, pow, min, max} = Math;
const TAU = PI * 2;
const rounded = (value, power) => Math.sign(value) * pow(abs(value), power);

// A closed sweep with continuous normals and separate coordinates for the
// surface finish and its construction lines. No duplicated wireframe mesh.
function sweep(n, m, point, winding = 1, grid = [n/2,m/2]) {
  const geometry = new THREE.BufferGeometry();
  const vertices = [], channels = [], index = [];
  for (let j=0;j<=m;j++) {
    for (let i=0;i<=n;i++) {
      const u=i/n, v=j/m;
      const [x,y,z,shade=1,materialV=v,materialU=u,gridU=u*grid[0],gridV=v*grid[1]] = point(u*TAU,v,j);
      vertices.push(x,y,z);
      channels.push(materialU,materialV,shade,gridU,gridV);
      if (i<n && j<m) {
        const k=i+j*(n+1);
        if (winding>0) index.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1);
        else index.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);
      }
    }
  }
  const attributes = new THREE.InterleavedBuffer(new Float32Array(channels),5);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('finishUV',new THREE.InterleavedBufferAttribute(attributes,3,0));
  geometry.setAttribute('cageUV',new THREE.InterleavedBufferAttribute(attributes,2,3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  const normals=geometry.getAttribute('normal');
  const a=new THREE.Vector3(),b=new THREE.Vector3();
  for (let row=0;row<=m;row++) {
    const k=row*(n+1);
    a.fromBufferAttribute(normals,k).add(b.fromBufferAttribute(normals,k+n)).normalize();
    normals.setXYZ(k,a.x,a.y,a.z);
    normals.setXYZ(k+n,a.x,a.y,a.z);
  }
  return geometry;
}

// Tileable hide grain. R and G hold surface slope, B is pore depth.
function grainTexture() {
  const n=256, h=new Float32Array(n*n);
  const data=new Uint8Array(n*n*4);
  let state=197;
  function random() {
    state = (1664525*state+1013904223)>>>0;
    return state/4294967296;
  }
  const idx=(x,y)=>(y&255)*n+(x&255);
  for (const size of [16,8,4,2,1]) {
    const dim=n/size;
    const randomGrid=Float32Array.from({length:dim*dim},random);
    const sample=(i,j)=>randomGrid[(j%dim)*dim+(i%dim)];
    for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
      const i=(x/size)|0, j=(y/size)|0, tx=x/size-i, ty=y/size-j;
      const value=(1-ty)*((1-tx)*sample(i,j)+tx*sample(i+1,j))+
        ty*((1-tx)*sample(i,j+1)+tx*sample(i+1,j+1));
      h[idx(x,y)]+=pow(size,.35)*(abs(value-.5)-.15);
    }
  }
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
    const i=idx(x,y)*4;
    const channel=v=>max(0,min(255,128+v*98));
    data[i]=channel(h[idx(x+1,y)]-h[idx(x-1,y)]);
    data[i+1]=channel(h[idx(x,y+1)]-h[idx(x,y-1)]);
    data[i+2]=channel(h[i/4]);
    data[i+3]=255;
  }
  const map=new THREE.DataTexture(data,n,n);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.anisotropy=2;
  map.needsUpdate=true;
  return map;
}

const shaders = {
  declarations: `
    uniform float boundary;
    uniform sampler2D grain;
    varying vec3 surface;
    varying vec2 grid;
    float grainLine(float t) {
      return fract(sin(floor(t)*1.917)*4235.1)-.5;
    }
  `,
  grid: `
    // One opaque pass shares the same depth buffer on the two sides.
    vec2 pixel = max(fwidth(grid),vec2(.0001));
    vec2 edge = abs(fract(grid+.5)-.5) / pixel;
    vec2 lines = (vec2(1.)-smoothstep(vec2(.0), vec2(.87), edge))
               * (vec2(1.)-smoothstep(vec2(.35), vec2(.8), pixel));
    float rim = 1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
    if (gl_FragCoord.x >= boundary) {
      float l = max(lines.x,lines.y);
      float line = .018 + pow(rim,4.)*.14 + l*(.39+.44*rim);
      gl_FragColor = vec4(vec3(line)*(.41+.59*surface.z),1.);
      return;
    }
  `,
  color: `
    diffuseColor.rgb *= surface.z;
    #if defined(MILLED) || defined(GRILLE)
      float brushed = grainLine(surface.y*524.)*.13+grainLine(surface.y*983.)*.17;
      diffuseColor.rgb *= 1. + brushed;
    #endif
    #ifdef HIDE
      vec3 hide = texture2D(grain, surface.xy).rgb-.5;
      diffuseColor.rgb *= 1.+hide.z*.35;
    #endif
    #ifdef CUSHION
      float theta=surface.x*1.570796;
      float curve=surface.y*6.283185;
      float polar = theta*78.+.395*sin(theta*29.)+1.12*sin(theta*17.)+.6*curve;
      float wrinkle = pow(max(0.,sin(polar+hide.y*.35)),7.)*(.55+.45*sin(theta*17.+curve*.7));
      diffuseColor.rgb *= 1.-.24*wrinkle;
      hide.x+=wrinkle*.23;
    #endif
  `,
  normal: `
    #ifdef HIDE
      normal = normalize(normal+vec3(hide.xy*.56,0.));
    #endif
    #if defined(MILLED) || defined(GRILLE)
      normal=normalize(normal+vec3(brushed*.058,brushed*.035,0.));
    #endif
  `,
  shade: `
    outgoingLight *= surface.z;
    #ifdef GRILLE
      // Concentric rows of drilled holes. Compute AA before wrapping the
      // pattern so drill spacing stays stable under perspective.
      float pitch = surface.y*29.;
      float aa = clamp(fwidth(pitch)*.6,.02,.38);
      float row = floor(pitch+.5);
      float around = max(1.,floor(6.2831853*row+.5));
      vec2 point = vec2(fract(surface.x*around+mod(row,2.)*.5)-.5,pitch-row);
      float d = length(point);
      float mask = step(.5,row) * (1.-step(24.,row));
      float hole = (1.-smoothstep(.256-aa,.256+aa,d))*mask;
      float lip  = (1.-smoothstep(.36-aa,.36+aa,d))*mask;
      float shine = .78+.45*sin(surface.x*6.283+atan(point.y,point.x));
      // Circular brushing scatters the strip lights in two opposed lobes.
      float azimuth=.91+6.283185*surface.x+dot(normal,vec3(.4,.15,.18));
      float lobe = pow(abs(sin(azimuth)),9.)+.54*pow(abs(cos(azimuth)),4.);
      outgoingLight = outgoingLight*(.70+.83*lobe)+diffuseColor.rgb*(.065+.36*lobe);
      outgoingLight *= mix(1., shine, lip);
      outgoingLight = mix(outgoingLight,vec3(.004),hole*.997);
    #endif
  `
};

export function createHeadphones(envTexture) {
  const scene=new THREE.Scene();
  scene.environment=envTexture;
  scene.environmentIntensity=.39;
  const camera=new THREE.PerspectiveCamera(25,1,.1,30);
  const root=new THREE.Group();
  scene.add(root);
  const key=new THREE.DirectionalLight(0xfff3e4,1.42);
  const kicker=new THREE.DirectionalLight(0xe8f1ff,2.18);
  const fill=new THREE.HemisphereLight(0xf8f8ff,0x705a49,.19);
  key.position.set(-4,6,3);
  kicker.position.set(2,3,-3);
  scene.add(key,kicker,fill);

  const boundary={value:0}, grain={value:grainTexture()};
  function material(color, roughness, metalness, type) {
    const mat=new THREE.MeshStandardMaterial({color,roughness,metalness,side:THREE.DoubleSide});
    mat.defines={...mat.defines,[type]:1};
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{boundary,grain});
      shader.vertexShader=`
        attribute vec3 finishUV;
        attribute vec2 cageUV;
        varying vec3 surface;
        varying vec2 grid;
      `+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n surface=finishUV; grid=cageUV;');
      shader.fragmentShader=shaders.declarations+shader.fragmentShader
        .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+shaders.grid)
        .replace('#include <color_fragment>','#include <color_fragment>\n'+shaders.color)
        .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+shaders.normal)
        .replace('#include <opaque_fragment>',shaders.shade+'\n#include <opaque_fragment>');
    };
    return mat;
  }
  const satin=material(0xd6d3ce,.255,1,'MILLED');
  const grille=material(0xd4d2ce,.265,.985,'GRILLE');
  const trim=material(0xe7e6e3,.13,1,'MILLED');
  const joint=material(0x33312f,.28,.85,'MILLED');
  const leather=material(0x865a43,.43,.025,'HIDE');
  const cushion=material(0x865a43,.46,.025,'HIDE');
  cushion.defines.CUSHION=1;
  const piping=material(0x79523c,.38,.027,'HIDE');
  const lining=material(0x201c19,.89,0,'HIDE');
  const colors=[0xaeaead,0x383739,0xc3a778].map(c=>new THREE.Color(c));
  const leathers=[0x805941,0x272628,0x926c4a].map(c=>new THREE.Color(c));
  const mesh=(parent,geometry,finish)=>parent.add(new THREE.Mesh(geometry,finish));

  // Headband and two lines of leather piping along its edges.
  const arc=(a,v,welt)=>{
    const angle=(v-.5)*2.48;
    const width=welt ? .014 : .322;
    const height=welt ? .014 : .149;
    const z=width*rounded(sin(a),welt ? 1 : .73)+welt*.322;
    const offset=height*rounded(cos(a),welt ? 1 : .73)+(welt ? .034 : 0);
    const wrinkle=.0025*sin(214*v+sin(v*37)+1.5*a)*max(0,-cos(a));
    const radius=1.564+offset+wrinkle;
    return [radius*sin(angle),.25+radius*cos(angle),z,.725+.275*cos(a),v*5,a/PI];
  };
  mesh(root,sweep(48,128,(a,v)=>arc(a,v,0),1,[26,82]),leather);
  for (const side of [-1,1]) {
    mesh(root,sweep(8,96,(a,v)=>arc(a,v,side),1,[3,48]),piping);
  }

  // Both earcups use the same moulds, mechanically mirrored across the band.
  const side=new THREE.Group();
  const shell=new THREE.Group();
  shell.position.set(1.32,-.65,0);
  shell.rotation.set(0,-.045,-.285);
  side.add(shell);
  const ring=(mat,profile,density=100)=>{
    mesh(shell,sweep(density,profile.length-1,(a,v,i)=>{
      const [x,r,shade=1]=profile[i];
      const shadow=Math.exp(-30*(1-cos(a-.04))-20*(x-.23)**2);
      return [x,r*cos(a),r*sin(a),shade*(1-.67*shadow),v*.64];
    },1,[74,max(2,Math.round((profile.length-1)*.72))]),mat);
  };
  ring(satin,[
    [-.024,.952,.35],[-.018,.981,.48],[-.01,.993,.65],[0,.998,.83],
    [.028,1],[.086,.999],[.14,.994],[.195,.983],[.25,.968],[.286,.951],
    [.302,.94],[.315,.93],[.328,.916],[.354,.876],[.358,.868],[.36,.858],[.36,.84,.58]
  ]);
  ring(trim,[[.357,.869],[.364,.866],[.366,.862],[.367,.846],[.363,.841],[.354,.838,.5]]);
  ring(joint,[[.358,.851],[.36,.837,.5],[.359,.81,.5],[.352,.797,.24]]);
  ring(satin,[[.357,.829],[.367,.829],[.37,.826],[.371,.818],[.368,.815]]);
  mesh(shell,sweep(100,32,(a,v)=>{
    const r=.819*(1-v)+.00001;
    return [.37+.087*(1-(r/.819)**2),r*cos(a),r*sin(a),.97,r];
  },1,[76,22]),grille);
  ring(joint,[[-.027,.956],[-.017,.983],[-.014,.992],[.001,.993],[.002,.972]]);
  ring(piping,Array.from({length:13},(_,i)=>{
    const a=i*TAU/12;
    return [-.047+.036*cos(a),.977+.036*sin(a),.84+.16*sin(a)];
  }));
  mesh(shell,sweep(192,32,(a,v)=>{
    const angle=v*TAU;
    const fold=sin(a*78+.395*sin(29*a)+1.12*sin(17*a)+angle*.6);
    const pressure=pow(max(0,fold),5)*(.54+.46*sin(a*17+angle*.7));
    const taper=.0065*pressure+.002*cos(16*a+angle);
    const r=.807+(.208-taper)*rounded(cos(angle),.81);
    const x=-.28-(.247-taper)*rounded(sin(angle),.85);
    const shade=(.69+.31*cos(angle))*(.88+.12*sin(angle))*(1-pressure*.32);
    return [x,r*cos(a),r*sin(a),shade,v,a*2/PI];
  },1,[104,30]),cushion);
  mesh(shell,sweep(80,13,(a,v)=>{
    const r=.714*v+.0001;
    return [-.109+.038*(1-v*v),r*cos(a),r*sin(a),.6-.44*v*v,r*cos(a)*4,r*sin(a)*4,r*cos(a)*17,r*sin(a)*17];
  },1,[56,10]),lining);

  // Swept rectangular sections form the brushed steel adjustment rail.
  function rail(mat,sections,edges,grid) {
    mesh(side,sweep(32,sections.length-1,(a,v,j)=>{
      const [x,y,w,d,s=1]=sections[j];
      return [x+w*rounded(cos(a),edges),y,d*rounded(sin(a),edges),s,a/TAU];
    },1,grid),mat);
  }
  const collar=[
    [1.176,.01,.44],[1.176,.89,.54],[1.178,.96,.89],[1.182,1],
    [1.221,1],[1.261,1],[1.305,1],[1.346,1],[1.39,1],[1.393,.99],
    [1.395,.97],[1.396,.94],[1.396,.83,.85],[1.396,.01,.50]
  ];
  mesh(side,sweep(40,collar.length-1,(a,v,j)=>{
    const [angle,bevel,shade]=collar[j];
    const r=1.564+.174*bevel*rounded(cos(a),.57);
    return [r*sin(angle),.25+r*cos(angle),.338*bevel*rounded(sin(a),.57),shade,a/TAU];
  },1,[20,10]),satin);
  rail(joint,[[1.56,.564,.123,.244],[1.56,.503,.123,.244],[1.56,.501,.109,.226],[1.56,.498,.001,.001]],.35,[14,3]);
  rail(satin,[
    [1.54,.569,.078,.163,.33],[1.555,.489,.078,.163,.62],[1.575,.437,.078,.163],
    [1.599,.392,.077,.163],[1.628,.362,.076,.162],[1.67,.334,.076,.162],
    [1.717,.31,.076,.162],[1.761,.28,.076,.161],[1.798,.237,.076,.159],
    [1.823,.194,.069,.154],[1.837,.142,.052,.142],[1.844,.102,.045,.128,.83],
    [1.848,.085,.044,.115,.71],[1.848,.067,.032,.092,.5],[1.837,.045,.025,.001,.31]
  ],.34,[18,9]);
  const other=side.clone();
  other.scale.x=-1;
  root.add(side,other);

  const size=new THREE.Vector2();
  const render=(renderer,aspect,split,finish,t,x=0,y=0,detail=0)=>{
    boundary.value=renderer.getDrawingBufferSize(size).x*split;
    const f=Math.min(2,Math.max(0,finish));
    const a=Math.floor(f), b=Math.ceil(f);
    satin.color.copy(colors[a]).lerp(colors[b],f-a);
    satin.roughness=.224-.084*(1-abs(1-f));
    grille.color.copy(satin.color);
    trim.color.copy(satin.color).multiplyScalar(1.62);
    leather.color.copy(leathers[a]).lerp(leathers[b],f-a);
    cushion.color.copy(leather.color);
    piping.color.copy(leather.color).multiplyScalar(.83);
    camera.zoom=1+detail*.34;
    camera.aspect=aspect;
    camera.position.z=9.74*max(1,.99/aspect);
    camera.updateProjectionMatrix();
    root.position.set(.145+.04*detail,-.1+.037*sin(t*.72)+.45*detail,0);
    root.rotation.set(-.049+y*.083,.86+.048*sin(t*.44)+x*.16,-.083+.035*sin(t*.66),'ZXY');
    scene.environmentRotation.set(.26+y*.12,1.27+.16*sin(t*.64)+x*.32,-.25);
    renderer.render(scene,camera);
  };
  return {scene,camera,render};
}
