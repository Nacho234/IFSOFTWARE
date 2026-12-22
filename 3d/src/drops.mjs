import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

// Offline extractor for the unquantized lata.glb. Coordinates are those of
// the original child mesh, before the parent scale. Each fitted ellipsoid is
// a unit sphere scaled by (rx,ry,rz) and rotated with Euler(tilt,yaw,0,'YXZ').
export function extractDrops(input) {
  const glb = Buffer.isBuffer(input) ? input : readFileSync(input);
  assert.equal(glb.toString('ascii',0,4), 'glTF');
  const end = 20 + glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20,end));
  assert(!json.extensionsUsed.includes('EXT_meshopt_compression'), 'Use lata.glb, not lata-web.glb');
  const base = glb.byteOffset + end + 8;
  function array(id,type,components,C) {
    const a = json.accessors[id], v = json.bufferViews[a.bufferView];
    assert.equal(a.componentType,type);
    assert(!v.byteStride && !a.sparse);
    return new C(glb.buffer,base + (v.byteOffset||0) + (a.byteOffset||0),components*a.count);
  }
  const mesh = json.meshes.find(m=>m.name==='rocio');
  assert.equal(mesh.primitives.length,1);
  const p = mesh.primitives[0];
  const xyz = array(p.attributes.POSITION,5126,3,Float32Array);
  const indices = array(p.indices,5125,1,Uint32Array);
  const droplets = [];
  let first = 0, start = 0;
  while(start < indices.length) {
    // Blender kept each icosphere contiguous. Every closed triangulated
    // sphere in this mesh has F=2V-4 triangles and no duplicated UV seams.
    let vertices = 0, last = first-1, cursor = start;
    for(const size of [12,42,162]) {
      const stop = start + 3*(2*size-4);
      assert(stop <= indices.length);
      for(;cursor<stop;cursor++) {
        const id = indices[cursor];
        assert(id>=first);
        last = Math.max(last,id);
      }
      if(last+1 === first+size) { vertices=size; break; }
    }
    assert(vertices,'Unexpected topology in rocio');
    let x=0, y=0, z=0;
    for(let i=first*3;i<3*(first+vertices);i+=3) {
      x+=xyz[i]; y+=xyz[i+1]; z+=xyz[i+2];
    }
    x/=vertices; y/=vertices; z/=vertices;
    const yaw=Math.atan2(x,z), s=Math.sin(yaw), c=Math.cos(yaw);
    // The tangent plane tilts in the shoulder and neck of the can.
    // Recover the longitudinal and depth axes from the two eigenvalues
    // of the local Y/radial covariance, leaving X tangent to the cylinder.
    let xx=0, yy=0, zz=0, yz=0;
    for(let i=first*3;i<3*(first+vertices);i+=3) {
      const dx=xyz[i]-x, dy=xyz[i+1]-y, dz=xyz[i+2]-z;
      const u=c*dx-s*dz, w=s*dx+c*dz;
      xx+=u*u; yy+=dy*dy; zz+=w*w; yz+=dy*w;
    }
    const tilt=.5*Math.atan2(2*yz,yy-zz);
    const mid=.5*(yy+zz), delta=Math.hypot(.5*(yy-zz),yz);
    const rx=Math.sqrt(3*xx/vertices), ry=Math.sqrt(3*(mid+delta)/vertices), rz=Math.sqrt(3*(mid-delta)/vertices);
    assert(rx>0 && ry>0 && rz>0);
    droplets.push({x,y,z,rx,ry,rz,yaw,tilt,vertices});
    first += vertices;
    start = cursor;
  }
  assert.equal(first*3,xyz.length);
  return droplets;
}
