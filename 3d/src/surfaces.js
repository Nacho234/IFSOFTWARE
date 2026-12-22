import * as T from 'three';

// Four repeating scales of microstructure stored in one small mip-mapped texture.
// All sampling coordinates are relative to the shoe, never to the display.
function grainTexture(){
  const side=256, texels=new Uint8Array(side*side*4);
  let seed=341;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const layer=n=>{
    const a=Float32Array.from({length:n*n},random);
    return (x,y)=>{
      const px=x*n/side, py=y*n/side,i=px|0,j=py|0;
      const f=px-i,g=py-j,u=f*f*(3-2*f),v=g*g*(3-2*g);
      const x1=(i+1)%n,r=j*n,t=(j+1)%n*n;
      return (a[r+i]*(1-u)+a[r+x1]*u)*(1-v)+(a[t+i]*(1-u)+a[t+x1]*u)*v;
    };
  };
  const broad=layer(6), mid=layer(18), tiny=layer(70);
  for(let y=0;y<side;y++)for(let x=0;x<side;x++){
    const i=4*(y*side+x);
    texels[i]=(broad(x,y)*.46+mid(x,y)*.33+tiny(x,y)*.21)*255;
    texels[i+1]=random()*255;
    texels[i+2]=random()*255;
    texels[i+3]=(.42*random()+.58*tiny(x,y))*255;
  }
  const tex=new T.DataTexture(texels,side,side,T.RGBAFormat);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;
  tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  return tex;
}

export async function loadOcclusion(){
  try{
    const response=window.ifContacts
      ? new Response(Uint8Array.from(atob(window.ifContacts),v=>v.charCodeAt(0)))
      : await fetch('media/contact.bin');
    delete window.ifContacts;
    if(!response.ok)return null;
    const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    return data.byteLength===116455 ? new Uint8Array(data) : null;
  }catch{return null}
}

// The textile weave, pebble grain and stitching supplied with the model stay
// in the original tangent space. Molded rubber has its own dry matte finish.
export function makeSurfaces(parser,contacts){
  const materialGrain=grainTexture();
  const offsets=[];
  let offset=0;
  for(const mesh of parser.json.meshes){
    offsets.push(offset);
    offset+=parser.json.accessors[mesh.primitives[0].attributes.POSITION].count;
  }
  return mesh=>{
    const mat=mesh.material, g=mesh.geometry, name=mat.name;
    const leather=name==='white'||name==='color';
    const edging=name==='thread'||name==='solethread';
    const rubber=name==='rubber'||name==='outsole'||name==='tread';
    const cloth=['lace','lining','tongue','embro'].includes(name);
    const index=parser.associations.get(mesh).meshes;
    const count=g.attributes.position.count, first=offsets[index];
    const values=contacts?contacts.subarray(first,first+count):new Uint8Array(count).fill(255);
    g.setAttribute('visibility',new T.BufferAttribute(values,1,true));
    if(rubber)mat.normalMap=null;
    if(mat.normalMap){
      mat.normalMap.anisotropy=4;
      mat.normalMap.repeat.setScalar(leather?.74:.76);
      mat.normalScale.multiplyScalar(leather?1.56:1.44);
    }
    if(name==='white')mat.color.setRGB(.682,.666,.63);
    if(name==='rubber')mat.color.setRGB(.615,.598,.551);
    if(name==='tongue')mat.color.multiplyScalar(.66);
    mat.roughness=leather?(name==='color'?.535:.49):rubber?.745:cloth?.886:edging?.77:.84;
    // The cavity channel shades both diffuse light and the reflections in
    // occluded regions. The model already contains a broad vertex tint.
    const response=new T.Vector4(
      rubber?.58:edging?.18:cloth?.6:.66,
      leather?.18:rubber?.17:cloth?.15:.07,
      rubber?.1:cloth?.26:leather?.115:.05,
      rubber?.092:cloth?.074:leather?.032:.01
    );
    mat.onBeforeCompile=shader=>{
      shader.uniforms.surfaceDetail={value:materialGrain};
      shader.uniforms.finishProfile={value:response};
      shader.vertexShader='attribute float visibility; varying vec4 vShoe; varying vec3 vPanel;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vShoe=vec4(position*1000.,visibility);
        vPanel=abs(normal);
        `
      );
      shader.fragmentShader=`uniform mat3 normalMatrix;
        uniform sampler2D surfaceDetail;
        uniform vec4 finishProfile;
        varying vec4 vShoe;
        varying vec3 vPanel;
      `+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 p=vShoe.xyz;
        vec3 w=vPanel*vPanel;
        w/=max(dot(w,vec3(1.)),.00001);
        vec4 grain=texture2D(surfaceDetail,p.xz/54.)*w.y
                  +texture2D(surfaceDetail,p.xy/54.)*w.z
                  +texture2D(surfaceDetail,p.zy/54.)*w.x;
        grain-=.5;
        float occluded=1.-vShoe.a;
        float shelter=1.-finishProfile.x*occluded;
        diffuseColor.rgb*=1.+finishProfile.z*(grain.a*1.9+grain.r*.95);
      `)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+finishProfile.y*(1.85*grain.r+.65*grain.b)+.093*occluded,.32,.99);
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec3 irregular=(normalMatrix*vec3(grain.g,grain.b,grain.a))/length(normalMatrix[0]);
        normal=normalize(normal+finishProfile.w*irregular);
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight*=shelter;
        #include <opaque_fragment>
      `);
    };
    mat.customProgramCacheKey=()=> 'dunk:grain';
  };
}
