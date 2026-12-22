import * as T from 'three';

// Perfiles del Tune 720BT del estudio. Color lineal, rugosidad, relieve,
// tamaño de repetición (mm), intensidad de normal, variación, metal opcional.
const finishes = {
  negro:    [[.014, .014, .015 ], .51, 'plast',  10,   .47, .25],
  tapa:     [[.012, .012, .013 ], .46, 'plast',   9,   .35, .29],
  interno:  [[.017, .017, .018 ], .55, 'plast',  10,   .48, .24],
  cuero:    [[.0108,.0105,.0104], .42, 'cuero',  73,  1.45, .53],
  tela:     [[.015, .015, .0165], .86, 'tela',   58,  1.35, .27],
  espuma:   [[.05,  .05,  .053 ], .97, 'espuma', 18,  1.50, .10],
  acero:    [[.58,  .58,  .59  ], .27, 'metal',  16,   .70, .10],
  tornillo: [[.10,  .10,  .105 ], .33, 'metal',   8,   .70, .10],
  iman:     [[.52,  .52,  .53  ], .22, 'metal',  26,   .70, .10],
  oro:      [[.83,  .58,  .26  ], .31, 'metal',   8,   .70, .10],
  logo:     [[.39,  .40,  .42  ], .32, 'metal',  23,   .80, .23, .91],
  cobre:    [[.80,  .33,  .13  ], .26, 'metal',   6,   .40, .10],
  bateria:  [[.60,  .61,  .62  ], .42, 'lamina', 60,   .05, .30, .25],
  kapton:   [[.80,  .47,  .01  ], .14, 'lamina', 40,   .13, .30, .30],
  pet:      [[.42,  .425, .44  ], .17, 'lamina', 50,   .03, .00, .90],
  fieltro:  [[.30,  .30,  .31  ], .85, 'tela',    9,  1.20, .20],
  blanco:   [[.46,  .45,  .43  ], .45, 'plast',  12,   .12, .30],
  rojo:     [[.48,  .012, .012 ], .38, 'plast',   9,   .12, .40],
  azul:     [[.015, .07,  .38  ], .38, 'plast',   9,   .12, .40],
  ceram:    [[.36,  .25,  .15  ], .42, 'plast',   7,   .25, .40],
  chip:     [[.012, .012, .0135], .45, 'plast',   8,   .30, .40],
  hilo:     [[.035, .035, .038 ], .70, 'tela',    5,   .80, .20],
  letra:    [[.22,  .22,  .23  ], .78, 'tela',   58,  1.00, .19],
  pcb:      [[.0145,.17,  .066 ], .34, 'plast',   9,   .30, .20],
  pista:    [[.0145,.17,  .066 ], .34, 'plast',   9,   .30, .20],
};

const fingerprints = { negro:.035, tapa:.085, logo:.045, iman:.07 };
const reflectance = { pcb:.4, pista:.4, chip:.5, pet:.42, tapa:.8, blanco:.6, tela:.66 };
const specular = { negro:.78, tapa:.83, interno:.70, cuero:.86, tela:.38, letra:.45, espuma:.38 };
const grainDepth = { cuero:1.45, tela:.50, letra:.27, espuma:.54, negro:.26, tapa:.20, interno:.22 };
const boards = {
  placa_D: ['placa', new T.Vector4(1000/54,.5,1000/54,.5)],
  plaquita_I: ['plaquita', new T.Vector4(-1000/21,28.5/21,1000/42,16.5/42)],
};

async function loadMaps() {
  const loader = new T.TextureLoader().setPath('media/jbl/tex/');
  const names = ['plast','metal','lamina','cuero','tela','espuma','huella',
    'placa_c','placa_n','plaquita_c','plaquita_n'];
  const textures = {};
  const anisotropy = globalThis.matchMedia?.('(pointer:coarse)').matches ? 2 : 4;
  await Promise.all(names.map(async name => {
    try {
      const texture = await loader.loadAsync(name + '.webp');
      texture.name = name;
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.anisotropy = anisotropy;
      if (name.endsWith('_c')) texture.colorSpace = T.SRGBColorSpace;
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
// de cada pieza. Conservar la escala de cuantización al animar el despiece.
const vertexLayer = `
  #include <begin_vertex>
  jblPosition = vec3(position.x, -position.z, position.y) * jblScale;
  jblNormal = vec3(normal.x, -normal.z, normal.y);
`;
const reliefLayer = `
  vec3 baseN = normalize(jblNormal);
  vec3 weights = baseN * baseN;
  weights *= weights;
  weights /= dot(weights, vec3(1.));
  vec3 p = jblPosition * jblDetail.x;
  vec3 xMap = texture2D(jblSurface, p.yz).rgb;
  vec3 yMap = texture2D(jblSurface, p.xz).rgb;
  vec3 zMap = texture2D(jblSurface, p.xy).rgb;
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
  #ifdef JBL_BOARD
    vec2 boardUV = jblPosition.yz * jblBoard.xz + jblBoard.yw;
    vec3 ink = texture2D(jblInk, boardUV).rgb;
    float front = step(.7, baseN.x * sign(jblBoard.x));
    #ifdef JBL_CHIP
      diffuseColor.rgb = mix(diffuseColor.rgb, ink, front * step(ink.g-ink.r,.015));
    #else
      diffuseColor.rgb = mix(vec3(.16,.17,.055), ink, front);
      vec3 track = texture2D(jblTracks, boardUV).rgb;
      roughnessFactor = mix(roughnessFactor, track.b, front);
      if (front > .5) {
        surfaceN = normalize(baseN + .8 * vec3(0., (track.r*2.-1.)*sign(jblBoard.x), track.g*2.-1.));
      }
    #endif
  #endif
  #ifdef JBL_MEMBRANE
    float radius = length(jblPosition.yz) * 1000.;
    float angle = atan(jblPosition.z, jblPosition.y);
    float surround = smoothstep(8.6,10.2,radius) * (1.-smoothstep(16.8,18.6,radius));
    surfaceN = normalize(baseN + vec3(0.,-sin(angle),cos(angle))
      * sin(angle*54.+radius*.42) * .42 * surround);
  #endif
  normal = normalize(normalMatrix * vec3(surfaceN.x,surfaceN.z,-surfaceN.y)) * faceDirection;
  vec3 variation = fwidth(normal);
  roughnessFactor = clamp(roughnessFactor + min(.18,dot(variation,variation)*.29),.07,1.);
`;
const contactLayer = `
  #include <aomap_fragment>
  #ifdef USE_AOMAP
    // El atlas UV1 ya aporta oclusión indirecta. En costuras y uniones
    // estrechas se oculta además una fracción de las luces de estudio.
    reflectedLight.directDiffuse *= .78+.22*ambientOcclusion;
    reflectedLight.directSpecular *= .70+.30*ambientOcclusion;
  #endif
  float bounce = jblFinish.x;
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
  const [color, roughness, map, mm, bump, variance, metalness = source.metalness] =
    finishes[key] || [source.color.toArray(), source.roughness, 'plast', 9, .3, .2];
  const mat = new T.MeshPhysicalMaterial({
    name:key, color:new T.Color(...color), roughness, metalness, specularIntensity:specular[key] ?? 1,
    side:source.side, aoMap:source.aoMap, aoMapIntensity:source.aoMapIntensity,
  });
  if (key === 'acero' && piece.name.startsWith('bisagra')) {
    mat.roughness = .5;
    mat.color.setRGB(.36,.36,.37);
  }
  if (key === 'kapton') {
    mat.clearcoat = .7;
    mat.clearcoatRoughness = .07;
  }
  if (key === 'pcb' || key === 'pista') {
    mat.clearcoat = .25;
    mat.clearcoatRoughness = .2;
  }
  if (key === 'pet') {
    mat.iridescence = .3;
    mat.iridescenceIOR = 1.38;
    mat.iridescenceThicknessRange = [100,430];
    mat.transparent = true;
    mat.opacity = .78;
    mat.defines.JBL_MEMBRANE = 1;
  }

  const uniforms = {
    jblScale:{value:piece.scale.x},
    jblFinish:{value:new T.Vector3(reflectance[key] ?? 1,grainDepth[key] ?? 0,key==='tela' ? 1 : 0)},
    jblDetail:{value:new T.Vector4(1000/mm,bump,variance,maps.huella ? fingerprints[key] || 0 : 0)},
    jblSurface:{value:maps[map]}, jblPrint:{value:maps.huella || maps[map]},
  };
  const board = boards[piece.name];
  if (board && (key === 'pcb' || key === 'chip')) {
    const [name, projection] = board;
    if (maps[name+'_c'] && maps[name+'_n']) {
      mat.defines.JBL_BOARD = 1;
      if (key === 'chip') mat.defines.JBL_CHIP = 1;
      uniforms.jblBoard = {value:projection};
      uniforms.jblInk = {value:maps[name+'_c']};
      uniforms.jblTracks = {value:maps[name+'_n']};
    }
  }
  const textured = Boolean(maps[map]);
  mat.customProgramCacheKey = () => textured ? 'jbl-relief' : 'jbl-flat';
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = `
      varying vec3 jblPosition, jblNormal;
      uniform float jblScale;
    ` + shader.vertexShader.replace('#include <begin_vertex>', vertexLayer);
    shader.fragmentShader = `
      varying vec3 jblPosition, jblNormal;
      uniform mat3 normalMatrix;
      uniform vec3 jblFinish;
      uniform vec4 jblDetail;
      uniform sampler2D jblSurface, jblPrint;
      #ifdef JBL_BOARD
        uniform vec4 jblBoard;
        uniform sampler2D jblInk, jblTracks;
      #endif
    ` + shader.fragmentShader
      .replace('#include <normal_fragment_maps>', textured ? reliefLayer : '')
      .replace('#include <aomap_fragment>', contactLayer)
      .replace('#include <colorspace_fragment>', `
        #include <colorspace_fragment>
        vec3 c = clamp(gl_FragColor.rgb,0.,1.);
        float grain = fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        gl_FragColor.rgb = mix(c, c*c*(3.-2.*c),.49) + (grain-.5)*(.006+.014*sqrt(c.g));
      `);
  };
  return mat;
}

export async function prepareJBL(model) {
  const maps = await loadMaps();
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
