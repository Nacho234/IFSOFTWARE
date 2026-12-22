import * as T from 'three';

// Perfiles del Tune 720BT del estudio. Color lineal, rugosidad, relieve,
// tamaño de repetición (mm), intensidad de normal, variación, metal opcional.
const finishes = {
  negro:    [[.014, .014, .015 ], .51, 'satin', 32, .010, .032],
  tapa:     [[.012, .012, .013 ], .46, 'satin', 32, .008, .027],
  interno:  [[.017, .017, .018 ], .55, 'satin', 32, .010, .032],
  cuero:    [[.0108,.0105,.0104], .42, 'cuero',  94,  1.35, .49],
  tela:     [[.015, .015, .0165], .86, 'tela',   58,  1.35, .27],
  acero:    [[.58,  .58,  .59  ], .27, 'metal',  16,   .70, .10],
  tornillo: [[.10,  .10,  .105 ], .33, 'metal',   8,   .70, .10],
  logo:     [[.39,  .40,  .42  ], .32, 'metal',  23,   .38, .13, .91],
  blanco:   [[.46,  .45,  .43  ], .45, null],
  hilo:     [[.035, .035, .038 ], .70, 'tela',    5,   .80, .20],
  letra:    [[.22,  .22,  .23  ], .78, 'tela',   58,  1.00, .19],
};

const fingerprints = { logo:.026 };
const reflectance = { tapa:.8, blanco:.6, tela:.66 };
const specular = { negro:.78, tapa:.83, interno:.70, cuero:.74, tela:.38, letra:.45 };
const grainDepth = { cuero:1.45, tela:.50, letra:.27, negro:.11, tapa:.09, interno:.11 };

// Un solo grano de 0,25 mm, fijo en cada pieza. Los mipmaps lo atenúan
// a distancia. RG controla la normal y B la rugosidad del plástico.
function satinGrain(){
  const size=128,data=new Uint8Array(size*size*4);
  let seed=92171;
  for(let i=0;i<data.length;i+=4){
    for(let c=0;c<3;c++){
      seed=Math.imul(seed,1664525)+1013904223;
      data[i+c]=seed>>>24;
    }
    data[i+3]=255;
  }
  const map=new T.DataTexture(data,size,size);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.generateMipmaps=true;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.magFilter=T.LinearFilter;
  map.needsUpdate=true;
  return map;
}

// The covering gathers where it wraps around the cushion. Bake a small
// periodic height field once, in millimetres. RG stores the two slopes,
// B stores compression for the silhouette and contact shading.
function cushionRelief(){
  const width=1024,height=112,dx=280/width,dy=24/height;
  const depth=new Float32Array(width*height);
  let seed=373;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<86;i++){
    const start=rand()*width, edge=rand()<.58?4:22;
    const span=4+rand()*13, lean=(rand()-.5)*.7;
    const radius=i<18?1.3+rand()*1.6:.39+.48*rand();
    const strength=(i<18?.22:.11)+rand()*.28;
    for(let y=0;y<height;y++){
      const x=(y+.5)*dy;
      const d=Math.abs(edge-x)/span;
      const amount=strength*T.MathUtils.smootherstep(x,1.8,5.8)
        *(1-T.MathUtils.smootherstep(x,19.7,23))*(1-T.MathUtils.smootherstep(d,0,1));
      if(!amount)continue;
      const centre=start+(lean*(x-edge)+.37*Math.sin(.4*x+i))/dx;
      const size=radius*(1-.38*d)/dx;
      for(let k=Math.floor(centre-3*size);k<=centre+3*size;k++){
        const r=(k-centre)/size;
        depth[y*width+((k+width)%width)]+=amount*Math.exp(-.5*r*r);
      }
    }
  }
  const data=new Uint8ClampedArray(width*height*4);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const p=y*width+x;
    const du=depth[y*width+(x+1)%width]-depth[y*width+(x+width-1)%width];
    const dv=y>0&&y<height-1?depth[p+width]-depth[p-width]:0;
    data[p*4]=128+120*du/dx;
    data[p*4+1]=128+120*dv/dy;
    data[p*4+2]=depth[p]*490;
    data[p*4+3]=255;
  }
  const map=new T.DataTexture(new Uint8Array(data.buffer),width,height);
  map.wrapS=T.RepeatWrapping;
  map.generateMipmaps=true;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.magFilter=T.LinearFilter;
  map.needsUpdate=true;
  return map;
}
// Un valor de sombra por vértice del exterior, en el orden del GLB.
// Si falta la precarga se conserva el atlas de oclusión original.
async function loadSoftbox(){
  try{
    const response=await fetch('media/jbl-light.bin');
    if(response.ok){
      const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      return new Uint8Array(bytes);
    }
  }catch{ /* Soporte opcional de DecompressionStream. */ }
}
function attachSoftbox(model,data){
  const geometries=[];
  let total=0;
  model.traverse(mesh=>{
    if(!mesh.isMesh)return;
    geometries.push(mesh.geometry);
    total+=mesh.geometry.attributes.position.count;
  });
  if(data?.length!==total)data=new Uint8Array(total);
  let offset=0;
  for(const g of geometries){
    const next=offset+g.attributes.position.count;
    g.setAttribute('softOcclusion',new T.BufferAttribute(data.subarray(offset,next),1));
    offset=next;
  }
}
async function loadMaps() {
  const loader = new T.TextureLoader().setPath('media/jbl/tex/');
  const names = ['metal','cuero','tela','huella'];
  const textures = {folds:cushionRelief(),satin:satinGrain()};
  const anisotropy = globalThis.matchMedia?.('(pointer:coarse)').matches ? 2 : 4;
  await Promise.all(names.map(async name => {
    try {
      const texture = await loader.loadAsync(name + '.webp');
      texture.name = name;
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.anisotropy = anisotropy;
      textures[name] = texture;
    } catch {
      // Los materiales y la oclusión del GLB pueden seguir funcionando solos.
      console.warn('No se pudo cargar el mapa JBL ' + name);
    }
  }));
  return textures;
}

// El archivo sólo incluye UV1 (oclusión). Las microtexturas del estudio
// contienen normal en RG y rugosidad en B, proyectadas en el espacio local
// de cada pieza. Conservan la escala de cuantización del modelo.
const cushionUV = `
  #ifdef JBL_PAD
    uniform sampler2D jblFolds;
    vec2 padUV(vec3 mm){
      return vec2(atan(mm.z,mm.y*.818)*.15915494+.5+.359*step(0.,mm.x),
                  (abs(mm.x)-37.)/24.);
    }
  #endif
`;
const vertexLayer = `
  #include <begin_vertex>
  jblShadow=softOcclusion/63.;
  jblPosition = vec3(position.x, -position.z, position.y) * jblScale;
  jblNormal = vec3(normal.x, -normal.z, normal.y);
  #ifdef JBL_PAD
    float tuck=textureLod(jblFolds,padUV(position*jblScale*1000.),1.).b;
    transformed-=normal*(.00045*tuck/jblScale);
  #endif
`;
const reliefLayer = `
  vec3 baseN = normalize(jblNormal);
  #ifdef JBL_BADGE
    // The subpixel bevel shares vertices with the flat letter faces. Let
    // those faces follow the curved cap while retaining the actual rim.
    vec3 dome = normalize(vec3(sign(baseN.x), 2.4*jblPosition.yz));
    baseN = normalize(mix(baseN,dome,.72*smoothstep(.89,.972,abs(baseN.x))));
    nonPerturbedNormal = normalize(normalMatrix * vec3(baseN.x,baseN.z,-baseN.y)) * faceDirection;
  #endif
  vec3 weights = baseN * baseN;
  weights *= weights;
  weights /= dot(weights, vec3(1.));
  vec3 p = jblPosition * jblDetail.x;
  // Filter fine normal and roughness variations before lighting them.
  vec3 xMap = texture2D(jblSurface, p.yz, .38).rgb;
  vec3 yMap = texture2D(jblSurface, p.xz, .38).rgb;
  vec3 zMap = texture2D(jblSurface, p.xy, .38).rgb;
  vec3 delta = vec3(0.,xMap.rg*2.-1.) * weights.x
             + vec3(yMap.r*2.-1.,0.,yMap.g*2.-1.) * weights.y
             + vec3(zMap.rg*2.-1.,0.) * weights.z;
  // El relieve sigue la superficie al rotar las piezas. Las grietas del
  // cuero son más rugosas y devuelven menos luz que las zonas pulidas.
  delta -= baseN * dot(baseN,delta);
  vec3 surfaceN = normalize(baseN + delta * jblDetail.y);
  float grainHeight = dot(weights,vec3(xMap.b,yMap.b,zMap.b))-.5;
  roughnessFactor += grainHeight * jblDetail.z;
  diffuseColor.rgb *= clamp(1. - grainHeight * jblFinish.y,.58,1.24);
  if (jblDetail.w > 0.) {
    roughnessFactor += (texture2D(jblPrint,jblPosition.yz*13.3).r-.5) * jblDetail.w;
  }
  vec3 pieceN = vec3(surfaceN.x,surfaceN.z,-surfaceN.y);
  #ifdef JBL_PAD
    vec3 padP=jblPosition.xzy*vec3(1000.,1000.,-1000.);
    vec3 fold=texture2D(jblFolds,padUV(padP)).rgb;
    vec2 slope=(fold.rg-vec2(.50196))*.88;
    vec3 crease=normalize(vec3(0.,-padP.z,padP.y))*slope.x+vec3(sign(padP.x)*slope.y,0.,0.);
    pieceN=normalize(pieceN+crease-pieceN*dot(crease,pieceN));
    diffuseColor.rgb*=1.-.37*fold.b;
    roughnessFactor+=.09*fold.b;
  #endif
  normal = normalize(normalMatrix * pieceN) * faceDirection;
  // Three already filters geometric curvature. Only broaden highlights
  // where the extra surface detail varies rapidly within a pixel.
  vec3 variation = fwidth(normal - nonPerturbedNormal);
  roughnessFactor = clamp(roughnessFactor + min(.15,dot(variation,variation)*.55),.07,1.);
`;
const contactLayer = `
  #include <aomap_fragment>
  #ifdef USE_AOMAP
    // El atlas UV1 ya aporta oclusión indirecta. En costuras y uniones
    // estrechas se oculta además una fracción de las luces de estudio.
    reflectedLight.directDiffuse *= .78+.22*ambientOcclusion;
    reflectedLight.directSpecular *= .70+.30*ambientOcclusion;
  #endif
  // La luz de recorte y el rebote siguen llegando donde se oculta el difusor.
  reflectedLight.directDiffuse *= 1.-.64*jblShadow;
  reflectedLight.directSpecular *= 1.-.40*jblShadow;
  float bounce = jblFinish.x*(1.-.17*jblShadow);
  if (jblFinish.z > 0.) {
    // Abertura elíptica de la almohadilla (50 x 68 mm) sobre la tela.
    vec2 cup = jblPosition.yz * vec2(40.,29.412);
    float edge = smoothstep(.27,1.,dot(cup,cup));
    bounce *= 1.-.56*edge;
    reflectedLight.directDiffuse *= 1.-.38*edge;
  }
  reflectedLight.indirectDiffuse *= bounce;
  reflectedLight.indirectSpecular *= bounce;
  #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect *= bounce;
  #endif
`;

function surface(source, piece, maps) {
  const key = source.name;
  const profile=finishes[key];
  const [color, roughness, map, mm, bump, variance, metalness = source.metalness] =
    profile || [source.color.toArray(), source.roughness, null];
  const mat = new T.MeshPhysicalMaterial({
    name:key, color:new T.Color(...color), roughness, metalness, specularIntensity:specular[key] ?? 1,
    side:source.side, aoMap:source.aoMap, aoMapIntensity:source.aoMapIntensity,
  });
  if (key === 'acero' && piece.name.startsWith('bisagra')) {
    mat.roughness = .5;
    mat.color.setRGB(.36,.36,.37);
  }
  const uniforms = {
    jblScale:{value:piece.scale.x},
    jblFinish:{value:new T.Vector3(reflectance[key] ?? 1,grainDepth[key] ?? 0,key==='tela' ? 1 : 0)},
  };
  if(key==='cuero'&&piece.name.startsWith('almohadilla')){
    mat.defines.JBL_PAD=1;
    uniforms.jblFolds={value:maps.folds};
  }
  if(map==='satin')mat.defines.JBL_PLASTIC=1;
  const textured=Boolean(map && maps[map]);
  if(textured){
    uniforms.jblDetail={value:new T.Vector4(1000/mm,bump,variance,maps.huella ? fingerprints[key] || 0 : 0)};
    uniforms.jblSurface={value:maps[map]};
    uniforms.jblPrint={value:maps.huella || maps[map]};
  }
  mat.customProgramCacheKey = () => textured ? 'jbl-local-relief' : 'jbl-local-flat';
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = cushionUV+`
      attribute float softOcclusion;
      varying float jblShadow;
      centroid varying vec3 jblPosition, jblNormal;
      uniform float jblScale;
    ` + shader.vertexShader.replace('#include <begin_vertex>', vertexLayer);
    shader.fragmentShader = cushionUV+`
      varying float jblShadow;
      centroid varying vec3 jblPosition, jblNormal;
      uniform mat3 normalMatrix;
      uniform vec3 jblFinish;
      uniform vec4 jblDetail;
      uniform sampler2D jblSurface, jblPrint;
    ` + shader.fragmentShader
      .replace('#include <normal_fragment_maps>', textured ? reliefLayer : '')
      .replace('#include <aomap_fragment>', contactLayer)
      .replace('#include <colorspace_fragment>', `
        #include <colorspace_fragment>
        vec3 c = clamp(gl_FragColor.rgb,0.,1.);
        gl_FragColor.rgb = mix(c, c*c*(3.-2.*c),.235);
      `);
  };
  return mat;
}

export async function prepareJBL(pendingModel) {
  const [model,maps,light] = await Promise.all([pendingModel,loadMaps(),loadSoftbox()]);
  attachSoftbox(model,light);
  // Los lados derecho e izquierdo suelen compartir acabado, escala y AO.
  const materials = new Map();
  for (const piece of model.children) {
    const profile = piece.name.replace(/_[DI]$/, '') + ':' + piece.scale.x;
    const adapt = src => {
      const id = profile + ':' + src.id;
      if (!materials.has(id)) materials.set(id, surface(src, piece, maps));
      return materials.get(id);
    };
    piece.traverse(mesh => {
      if (!mesh.isMesh) return;
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(adapt) : adapt(mesh.material);
      mesh.castShadow = mesh.material.name !== 'pet';
      mesh.receiveShadow = true;
    });
  }
  return model;
}
