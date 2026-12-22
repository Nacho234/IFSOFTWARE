// Inverso del filtro de pack.mjs. Datos exactos, sin cuantización.
export async function unpack(response) {
  if (!response.ok) throw new Error('No se pudo cargar el modelo (' + response.status + ')');
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
  const glb = await new Response(stream).arrayBuffer();
  const header = new DataView(glb);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(8, true) !== glb.byteLength)
    throw new Error('Archivo GLB incompleto');
  const size = header.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(glb, 20, size)));
  const scratch = new Uint8Array(Math.max(...json.bufferViews.map(view => view.byteLength)));
  for (const a of json.accessors) {
    if (a.normalized) continue;
    const view = json.bufferViews[a.bufferView];
    const bytes = new Uint8Array(glb, 28 + size + (view.byteOffset || 0), view.byteLength);
    const stride = bytes.length / a.count;
    scratch.set(bytes);
    // Cada canal es una sucesión de deltas sobre el byte del vértice anterior.
    let p = 0;
    for (let channel = 0; channel < stride; channel++) {
      let value = 0;
      for (let i = channel; i < bytes.length; i += stride)
        bytes[i] = value += scratch[p++];
    }
  }
  return glb;
}
