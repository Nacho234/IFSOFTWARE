import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// In the side elevation the two coordinates are Y and Z. Sample by arc length
// so the pitch of the pins stays constant all the way around the wrist.
const V = (y, z) => new THREE.Vector2(y, z);
const path = new THREE.CurvePath();
const lug = V(.883, -.024), shoulder = V(1.81, -.45);
const far = V(2.224, -1.34), hinge = V(.78, -2.628);
path.add(new THREE.CubicBezierCurve(lug, V(1.215, -.039), V(1.55, -.20), shoulder));
path.add(new THREE.CubicBezierCurve(shoulder, V(2.07, -.70), V(2.224, -.99), far));
path.add(new THREE.CubicBezierCurve(far, V(2.224, -2.09), V(1.655, -2.50), hinge));
const length = path.getLength();
const point = s => path.getPoint(THREE.MathUtils.clamp(s / length, 0, 1));
const smooth = THREE.MathUtils.smoothstep;
function tangent(s) {
  const d = point(s + .012).sub(point(s - .012));
  return Math.atan2(d.y, d.x);
}

// Reuse indexed fillet topologies, with independently sized radii on each
// axis. The long rolled edges of each centre link catch the environment.
const molds = new Map();
function rounded(w, h, d, rx, ry, rz, detail) {
  if (!molds.has(detail)) {
    const source = new RoundedBoxGeometry(4, 4, 4, detail, 1);
    // Brushing comes from object space. Discarding unused UV seams here
    // lets neighbouring faces share the same position and normal.
    source.deleteAttribute('uv');
    molds.set(detail, mergeVertices(source));
    source.dispose();
  }
  const g = molds.get(detail).clone();
  const { position: p, normal: n } = g.attributes;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; ++i) {
    v.fromBufferAttribute(n, i);
    p.setXYZ(i,
      Math.sign(p.getX(i)) * (w / 2 - rx) + v.x * rx,
      Math.sign(p.getY(i)) * (h / 2 - ry) + v.y * ry,
      Math.sign(p.getZ(i)) * (d / 2 - rz) + v.z * rz);
    const face=Math.abs(v.z)>.99;
    v.set(v.x / rx, v.y / ry, v.z / rz).normalize();
    if(face){
      v.x+=p.getX(i)/w*.14;
      v.y+=p.getY(i)/h*.23;
      v.normalize();
    }
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

// AO is a multiplier in linear light, independent of the metal finish.
function occlusion(geometry, value) {
  const rgb = new Uint8Array(3 * geometry.attributes.position.count);
  if (typeof value === 'number') rgb.fill(Math.round(value * 255));
  else for (let i = 0; i < rgb.length; i += 3) {
    const ao = Math.round(value(i / 3) * 255);
    rgb[i] = rgb[i + 1] = rgb[i + 2] = ao;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(rgb, 3, true));
  return geometry;
}

// The polished side and the satin top share both a fillet and the same
// smooth normal at the joint. Keep just the vertices used by each finish.
function portion(g, indices) {
  const out = new THREE.BufferGeometry();
  const remap = new Int32Array(g.attributes.position.count).fill(-1);
  const original = [];
  const local = indices.map(i => {
    if (remap[i] === -1) remap[i] = original.push(i) - 1;
    return remap[i];
  });
  for (const [name, attr] of Object.entries(g.attributes)) {
    const size = attr.itemSize;
    const dst = new attr.array.constructor(original.length * size);
    for (let i = 0; i < original.length; i++) {
      for (let k = 0; k < size; k++) dst[size * i + k] = attr.array[original[i] * size + k];
    }
    out.setAttribute(name, new THREE.BufferAttribute(dst, size, attr.normalized));
  }
  return out.setIndex(local);
}

// A curved folding clasp. The long faces are divided into strips so neither
// its silhouette nor the reflection runs as a flat chord across the wrist.
function plate(width, a, b, z, depth, radius) {
  const verts = [], indices = [], ao = [];
  const rows = Math.max(2, Math.ceil((b - a) / .14));
  const ring = 12;
  const r = Math.min(radius, depth * .46, width * .46, (b - a) * .36);
  for (let j = -1; j <= rows + 1; ++j) {
    const end = j < 0 || j > rows;
    const y = end ? (j < 0 ? a : b) : a + r + (b - a - 2 * r) * j / rows;
    const base = z + .115 * y * y;
    for (let k = 0; k < ring; ++k) {
      const corner = Math.floor(k / 3);
      const t = (corner + (k % 3) * .5) * Math.PI / 2;
      const bevel = end ? r * .20 : r;
      const x = (corner === 0 || corner === 3 ? 1 : -1) * (width / 2 - r) + bevel * Math.cos(t);
      const dz = (corner < 2 ? 1 : -1) * (depth / 2 - r) + bevel * Math.sin(t);
      verts.push(x, y, base + dz);
      const inside = z > -2.65;
      const facing = Math.sin(t) * (inside ? 1 : -1);
      const lip = z < -2.70 && z > -2.75 && y > .28 && y < .42;
      ao.push((.62 + .38 * smooth(facing, -.88, .88)) *
        (inside ? .84 : 1) * (end ? .84 : 1) * (lip ? .89 : 1));
      if (j < rows + 1) {
        const i0 = (j + 1) * ring + k, i1 = (j + 1) * ring + (k + 1) % ring;
        indices.push(i0, i0 + ring, i1, i1, i0 + ring, i1 + ring);
      }
    }
  }
  const last = (rows + 2) * ring;
  for (let k = 1; k < ring - 1; ++k) {
    indices.push(0, k, k + 1, last, last + k + 1, last + k);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return occlusion(g, i => ao[i]);
}

// A bevelled, pierced coronet and five domed tips follow the outer shell.
// Local +Z is the face of the relief; the assembled clasp faces world -Z.
function coronet(add, polish, steel, dark, jubilee) {
  const size = jubilee ? .193 : .245;
  const y0 = jubilee ? .664 : .584;
  const z0 = jubilee ? -2.770 : -2.7905;
  const shape = new THREE.Shape();
  shape.moveTo(-.264, -.334);
  const tips = [[-.453, .255], [-.236, .396], [0, .459], [.236, .396], [.453, .255]];
  const valleys = [[-.209, -.078], [-.082, -.036], [.082, -.036], [.209, -.078]];
  for (let i = 0; i < tips.length; ++i) {
    const [x, y] = tips[i];
    shape.lineTo(x - .012, y);
    shape.lineTo(x + .012, y);
    if (i < valleys.length) shape.lineTo(...valleys[i]);
  }
  shape.lineTo(.264, -.334);
  shape.bezierCurveTo(.228, -.493, -.228, -.493, -.264, -.334);
  const hole = new THREE.Path();
  hole.absellipse(0, -.316, .182, .063, 0, 2 * Math.PI, false);
  shape.holes.push(hole);
  function mount(g, relief = true) {
    g.scale(size, size * .88, size).rotateY(Math.PI).translate(0, y0, z0);
    const { position: p, normal: n } = g.attributes;
    const normal = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const convexity = relief ? .24 : 0;
      p.setZ(i, p.getZ(i) + .115 * y * y + convexity * x * x);
      normal.fromBufferAttribute(n, i);
      normal.x -= 2 * convexity * x * normal.z;
      normal.y -= .23 * y * normal.z;
      normal.normalize();
      n.setXYZ(i, normal.x, normal.y, normal.z);
    }
    return g;
  }
  const inset = new THREE.ShapeGeometry(shape, 5);
  inset.scale(1.035, 1.035, 1).translate(0, 0, .006);
  add(dark, mount(inset, false));
  const relief = new THREE.ExtrudeGeometry(shape, {
    depth: .040, bevelEnabled: true, bevelThickness: .009,
    bevelSize: .007, bevelSegments: 1, curveSegments: 5, steps: 1
  });
  const crest = mergeVertices(relief);
  relief.dispose();
  occlusion(crest, i => .56 + .44 * smooth(crest.attributes.position.getZ(i), 0, .042));
  add(polish, mount(crest));
  for (const [x, y] of tips) {
    const bead = new THREE.SphereGeometry(.051, 9, 5);
    bead.scale(1, 1.136, .65).translate(x, y, .032);
    occlusion(bead, i => .60 + .40 * smooth(bead.attributes.position.getZ(i), 0, .039));
    add(steel, mount(bead));
  }
}

export function* assembleBracelet(model, metals) {
  const group = new THREE.Group();
  const jubilee = model === 2;
  group.name = jubilee ? 'Jubilee' : 'Oyster';
  const { steel, polish, dark, brush } = metals;
  const centerFinish = model === 0 ? steel : polish;
  const batches = new Map();
  function add(m, g, pair = false) {
    if (!batches.has(m)) batches.set(m, []);
    g.deleteAttribute('uv');
    if (!g.hasAttribute('color')) occlusion(g, m === dark ? .68 : 1);
    const batch = batches.get(m);
    batch.push(g);
    if (pair) batch.push(g.clone().rotateZ(Math.PI));
  }

  const first = .286;
  const count = jubilee ? 16 : 10;
  const pitch = (length - first) / count;
  const centerWidth = jubilee ? .478 : .455;
  const edge = centerWidth / 2 + .005;
  // The outside rails taper from a 20 mm lug opening toward the clasp.
  const halfWidth = s => .495 - (jubilee ? .098 : .095) * THREE.MathUtils.smoothstep(s, first, 2.19);
  function mount(g, s) {
    const c = point(s);
    return g.rotateX(tangent(s)).translate(0, c.x, c.y);
  }

  function link(a, b, side, xCenter = 0) {
    const outer = side !== 0;
    const s = (a + b) / 2;
    const w = outer ? halfWidth(s) - edge : jubilee ? (centerWidth - .010) / 3 : centerWidth;
    const h = b - a - (jubilee ? .005 : .007);
    const d = outer ? (jubilee ? .163 : .182) : (jubilee ? .177 : .189);
    const rx = jubilee && !outer ? .013 : .009;
    const ry = Math.min(h * .47, jubilee ? (outer ? .061 : .107) : (outer ? .063 : .076));
    const rz = jubilee && !outer ? .082 : .047;
    const g = rounded(w, h, d, rx, ry, rz, s < 1.45 ? 2 : 1);
    const { position: p, normal: n } = g.attributes;
    const normal = new THREE.Vector3();
    const flank = outer ? new Float32Array(p.count) : null;
    const ao = new Float32Array(p.count);
    const curvature = (tangent(s - .045) - tangent(s + .045)) / .09;
    for (let i = 0; i < p.count; ++i) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      normal.fromBufferAttribute(n, i);
      // Evaluate accessibility in the link's local coordinates. The open
      // outer flank receives much more light than its opposed inner rail.
      const along = smooth(Math.abs(y), h / 2 - ry, h / 2);
      const across = smooth(Math.abs(x), w / 2 - rx, w / 2);
      const back = smooth(-z, -.008, d / 2);
      const outside = outer && side * x > 0;
      const inLug = 1 - smooth(s + y, first - .08, first + .04);
      const cavity = outside ? .075 + .28 * inLug : .425;
      const caseLip = a === 0 && y < 0 ? .11 : 0;
      ao[i] = (1 - .155 * back) * (1 - cavity * across) *
        (1 - (.33 + caseLip) * along) * (1 - caseLip * .47);
      if (outer) {
        flank[i] = outside ? across : 0;
        const f = .5 + side * x / w;
        const width = halfWidth(s + y) - edge;
        const slope = (halfWidth(s + y + .002) - halfWidth(s + y - .002)) / .004;
        x = side * (edge + f * width);
        normal.x *= w / width;
        normal.y -= normal.x * side * slope * f;
      } else {
        x += xCenter;
        z += jubilee ? .009 : .003;
      }
      // Concave first row nests under the circular case. The inside faces
      // shorten at the bends, leaving a fine but consistent articulated seam.
      if (a === 0 && y < 0) {
        y += Math.max(0, Math.sqrt(.993 ** 2 - x * x) - lug.x) * Math.min(1, -2 * y / h);
      }
      const ky = curvature * y;
      const scale = 1 + z * curvature;
      p.setXYZ(i, x, y * scale, z - ky * y * .45);
      const ny = normal.y, nz = normal.z;
      const jac = scale + .9 * ky * ky;
      normal.y = (ny + .9 * ky * nz) / jac;
      normal.z = (scale * nz - ky * ny) / jac;
      normal.normalize();
      n.setXYZ(i, normal.x, normal.y, normal.z);
    }
    occlusion(g, i => ao[i]);
    mount(g, s);
    if (!outer) {
      add(centerFinish, g, true);
      return;
    }
    const top = [], rim = [], triangles = g.index.array;
    for (let i = 0; i < triangles.length; i += 3) {
      const a = triangles[i], b = triangles[i + 1], c = triangles[i + 2];
      const dst = flank[a] + flank[b] + flank[c] > 2.58 ? rim : top;
      dst.push(a, b, c);
    }
    add(brush, portion(g, top), true);
    add(polish, portion(g, rim), true);
    g.dispose();
  }

  function screw(x, y, z, radius, slope, angle, placement, slot) {
    const axis = new THREE.Vector3(Math.sign(x), -slope, 0).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), axis);
    const transform = (g, offset) => placement(g.translate(0, 0, offset)
      .applyQuaternion(q).translate(x, y, z));
    const bezel = new THREE.CylinderGeometry(radius * .744, radius * .892, .004, 12, 1, true);
    const head = new THREE.CircleGeometry(radius * .745, 12);
    bezel.rotateX(Math.PI / 2);
    occlusion(bezel, i => bezel.attributes.position.getZ(i) < 0 ? .65 : 1);
    add(polish, transform(bezel, .0036), true);
    add(steel, transform(head, .0056), true);
    if (slot) {
      const cut = new THREE.PlaneGeometry(radius * 1.45, radius * .197);
      cut.rotateZ(angle);
      add(dark, transform(cut, .006), true);
    }
  }

  function pin(s) {
    const half = halfWidth(s);
    const fixed = s < 1.63;
    const pinR = jubilee ? .027 : .033;
    const axle = new THREE.CylinderGeometry(pinR, pinR, 2 * half + (fixed ? -.044 : .004), 12);
    add(dark, mount(axle.rotateZ(Math.PI / 2), s), true);
    if (fixed) return;
    const slope = (halfWidth(s + .002) - halfWidth(s - .002)) / .004;
    for (const side of [-1, 1]) {
      screw(side * half, 0, 0, pinR, slope, 8.7 * s, g => mount(g, s), side > 0);
    }
  }

  // The two adjacent columns share a hinge, yet their seams are offset by
  // half a pitch. On the Jubilee, both inner flanking columns are offset.
  for (let i = 0; i <= count; ++i) {
    const a = i ? first + (i - 1) * pitch : 0;
    const b = first + i * pitch;
    link(a, b, -1);
    link(a, b, 1);
    if (jubilee) link(a, b, 0);
    if (i) pin((a + b) / 2);
    if (i === Math.floor(count / 3) || i === Math.floor(2 * count / 3)) yield;
  }
  yield;
  for (let i = 0; i <= count; ++i) {
    const a = i ? first + (i - .5) * pitch : 0;
    const b = i < count ? first + (i + .5) * pitch : length;
    if (jubilee) {
      const dx = (centerWidth + .005) / 3;
      link(a, b, 0, -dx);
      link(a, b, 0, dx);
      if (i === count / 2) yield;
    } else link(a, b, 0);
  }
  yield;

  // The polished edge of the folding blade remains visible underneath the
  // satin shell; the end of the safety catch overlaps its forward hinge.
  add(steel, plate(.716, -.865, .866, -2.626, .064, .021));
  add(dark, plate(.763, -.789, .789, -2.665, .037, .012));
  add(polish, plate(.829, -.787, .787, -2.695, .068, .023));
  add(brush, plate(.801, -.774, .774, -2.729, .027, .011));
  if (model) add(polish, plate(centerWidth, -.757, .757, -2.744, .013, .005));
  for (const side of [-1, 1]) {
    const flute = plate(.021, -.688, .657, -2.594, .009, .003);
    add(steel, flute.translate(.294 * side, 0, 0));
    const rim = plate(.013, -.721, jubilee ? .507 : .343, -2.742, .006, .0026);
    add(polish, rim.translate(.382 * side, 0, 0));
  }
  if (!jubilee) {
    add(dark, plate(.824, .368, .762, -2.748, .024, .011));
    add(model === 1 ? polish : steel, plate(.846, .385, .775, -2.767, .046, .017));
    add(dark, plate(.464, .378, .408, -2.783, .017, .007));
    add(polish, plate(.628, .393, .43, -2.789, .022, .010));
  } else {
    add(steel, plate(.782, .548, .779, -2.751, .037, .015));
  }
  coronet(add, polish, steel, dark, jubilee);
  const barrel = new THREE.CylinderGeometry(.043, .043, .836, 16);
  add(steel, barrel.rotateZ(Math.PI / 2).translate(0, .786, -2.626), true);
  for (const side of [-1, 1]) {
    const sleeve = new THREE.CylinderGeometry(.046, .046, .158, 16);
    add(polish, sleeve.rotateZ(Math.PI / 2).translate(side * .325, .786, -2.626), true);
    const washer = new THREE.CircleGeometry(.033, 12);
    add(dark, washer.rotateY(side * Math.PI / 2).translate(side * .419, .786, -2.626), true);
    screw(side * .418, .786, -2.626, .033, 0, .53, g => g, side < 0);
  }
  yield;
  for (const [material, pieces] of batches) {
    const geometry = mergeGeometries(pieces, false);
    geometry.computeBoundingSphere();
    const finish = material.clone();
    finish.vertexColors = true;
    finish.userData.bracelet=true;
    const mesh = new THREE.Mesh(geometry, finish);
    const name = Object.keys(metals).find(key => metals[key] === material);
    finish.name = name;
    mesh.name = group.name + ' / ' + name;
    group.add(mesh);
    for (const piece of pieces) piece.dispose();
  }
  return group;
}

// Keep the synchronous entry point for static product previews.
export function bracelet(model, metals) {
  const steps = assembleBracelet(model, metals);
  let step = steps.next();
  while (!step.done) step = steps.next();
  return step.value;
}
