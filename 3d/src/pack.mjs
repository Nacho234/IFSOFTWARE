// Uso: node pack.mjs archivo.glb salida.bin
// Exportación específica del modelo de Nike Dunk con vistas simples de Blender.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { unpack } from './unpack.js';

const [, , source, destination] = process.argv;
if (!source || !destination) throw new Error('Indicá el GLB de origen y el archivo .bin de salida.');
const original = fs.readFileSync(source);
const data = Buffer.from(original);
const size = data.readUInt32LE(12);
const json = JSON.parse(data.subarray(20, 20 + size));
assert.equal(data.readUInt32LE(0), 0x46546c67);
assert.equal(data.readUInt32LE(4), 2);
assert.equal(data.readUInt32LE(8), data.length);
assert.equal(json.buffers.length, 1);
const used = new Set(json.images.map(image => image.bufferView));
for (const a of json.accessors) {
  assert(!used.has(a.bufferView) && !a.sparse && !a.byteOffset);
  used.add(a.bufferView);
  if (a.normalized) continue;
  const view = json.bufferViews[a.bufferView];
  const offset = 28 + size + (view.byteOffset || 0);
  const stride = view.byteLength / a.count;
  assert(!view.buffer && !view.byteStride && Number.isInteger(stride) && stride > 0 && a.count > 0);
  let p = offset;
  for (let channel = 0; channel < stride; channel++) {
    let last = 0;
    for (let i = offset + channel; i < offset + view.byteLength; i += stride) {
      data[p++] = original[i] - last;
      last = original[i];
    }
  }
}
const compressed = zlib.gzipSync(data, {level: 9});
const restored = await unpack(new Response(compressed));
assert(Buffer.from(restored).equals(original), 'La descompresión debe ser exacta');
fs.writeFileSync(destination, compressed);
console.log({original: original.length, gzip: zlib.gzipSync(original).length, filteredGzip: compressed.length,
  saving: (100-100*compressed.length/original.length).toFixed(1) + '%', variants: json.extensions.KHR_materials_variants.variants});
