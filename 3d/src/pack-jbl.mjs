// node src/pack-jbl.mjs media/jbl/jbl_tune720bt.bin media/jbl-exterior.bin
// Exportación sin pérdida del Tune 720BT de glTF-Transform con EXT_meshopt_compression.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync, gunzipSync } from 'node:zlib';
import { isExterior } from './jbl-parts.js';

const [input, output] = process.argv.slice(2);
assert(input && output && path.resolve(input) !== path.resolve(output));
const original = fs.readFileSync(input);
assert.equal(original.toString('ascii', 0, 4), 'glTF');
assert.equal(original.readUInt32LE(4), 2);
assert.equal(original.readUInt32LE(8), original.length);
const end = 20 + original.readUInt32LE(12);
const gltf = JSON.parse(original.subarray(20, end));
const bin = original.subarray(end + 8);
assert.equal(gltf.scenes.length, 1);
assert.equal(gltf.buffers.length, 2);
assert(gltf.buffers[1].extensions.EXT_meshopt_compression.fallback);
assert(!gltf.animations && !gltf.skins && gltf.nodes.every(n => !n.children));

// Renumerar referencias sin alterar el orden de las piezas de jbl-light.bin.
function subset(items) {
  const selected = [], indices = new Map();
  function keep(id) {
    assert(items[id]);
    if (!indices.has(id)) indices.set(id, selected.push(items[id]) - 1);
    return indices.get(id);
  }
  return [selected, keep];
}
const scene = gltf.scenes[0];
gltf.nodes = scene.nodes.map(i => gltf.nodes[i]).filter(n => isExterior(n.name));
scene.nodes = gltf.nodes.map((_, i) => i);
const [meshes, meshId] = subset(gltf.meshes);
const [accessors, accessorId] = subset(gltf.accessors);
const [views, viewId] = subset(gltf.bufferViews);
for (const node of gltf.nodes) node.mesh = meshId(node.mesh);
for (const mesh of meshes) for (const p of mesh.primitives) {
  assert(!p.targets);
  p.indices = accessorId(p.indices);
  for (const name in p.attributes) p.attributes[name] = accessorId(p.attributes[name]);
}
for (const image of gltf.images) image.bufferView = viewId(image.bufferView);
for (const accessor of accessors) {
  assert(!accessor.sparse);
  accessor.bufferView = viewId(accessor.bufferView);
}
Object.assign(gltf, { meshes, accessors, bufferViews: views });

// Copiar bloques enteros, incluso el de índices compartidos. Los offsets de los
// accesores dentro de cada bloque y los datos Meshopt se conservan byte a byte.
const align = n => Math.ceil(n / 4) * 4;
const chunks = [];
let bytes = 0, decoded = 0;
for (const view of views) {
  const ext = view.extensions?.EXT_meshopt_compression;
  if (ext) {
    assert.equal(view.buffer, 1);
    view.byteOffset = decoded;
    decoded += align(view.byteLength);
  }
  const source = ext || view;
  assert.equal(source.buffer, 0);
  const offset = source.byteOffset ?? 0;
  const block = bin.subarray(offset, offset + source.byteLength);
  assert.equal(block.length, source.byteLength);
  source.byteOffset = bytes;
  chunks.push(block, Buffer.alloc(align(block.length) - block.length));
  bytes += align(block.length);
}
gltf.buffers[0].byteLength = bytes;
gltf.buffers[1].byteLength = decoded;
const json = Buffer.from(JSON.stringify(gltf));
const header = Buffer.from(original.subarray(0, 20));
const binHeader = Buffer.from(original.subarray(end, end + 8));
header.writeUInt32LE(28 + align(json.length) + bytes, 8);
header.writeUInt32LE(align(json.length), 12);
binHeader.writeUInt32LE(bytes, 0);
const model = Buffer.concat([header, json, Buffer.alloc(align(json.length) - json.length, 32), binHeader, ...chunks]);
const packed = gzipSync(model, {level: 9});
assert(gunzipSync(packed).equals(model));
fs.writeFileSync(output, packed);
console.log({pieces: gltf.nodes.length, views: views.length, original: original.length, exterior: model.length, gzip: packed.length});
