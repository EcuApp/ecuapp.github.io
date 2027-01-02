/*
 * Crea assets/figuras.bin: el rostro de Helios como puntos sobre la superficie de una cabeza 3D.
 * Origen: fitness-body-v2.bin del proyecto Fitness, derivado de la malla HM08 de MakeHuman (CC0 1.0).
 * Uso: node scripts/build-figuras.mjs <ruta de fitness-body-v2.bin>
 * El orden de los datos es el que lee assets/figuras.js.
 */
import { readFileSync, writeFileSync } from "node:fs";

const PASO = .0285;
const source = readFileSync(process.argv[2]);
const jsonLength = source.readUInt32LE(8);
const header = JSON.parse(source.subarray(12, 12 + jsonLength));
const start = Math.ceil((12 + jsonLength) / 4) * 4;
const data = source.buffer.slice(source.byteOffset + start, source.byteOffset + source.length);
const slice = (Kind, offset, count) => new Kind(data, offset, count);
const base = Float64Array.from(slice(Int16Array, header.positions.offset, header.vertexCount * 3), value => value * header.positions.scale);
const indices = slice(Uint16Array, header.indices.offset, header.indices.count);
const cuts = slice(Uint16Array, header.cuts.offset, header.cuts.count * 4);

function shape(weights) {
  const out = base.slice();
  for (const [name, weight] of Object.entries(weights)) {
    const target = header.targets[name], ids = slice(Uint16Array, target.indices, target.count), deltas = slice(Int16Array, target.deltas, target.count * 3);
    ids.forEach((id, i) => { for (let a = 0; a < 3; a++) out[id * 3 + a] += deltas[i * 3 + a] * target.scale * weight; });
  }
  for (let i = 0; i + 3 < cuts.length; i += 4) for (let a = 0; a < 3; a++) {
    const from = out[cuts[i + 1] * 3 + a];
    out[cuts[i] * 3 + a] = from + cuts[i + 3] / 65535 * (out[cuts[i + 2] * 3 + a] - from);
  }
  return out;
}
function normals(points) {
  const out = new Float64Array(points.length);
  for (let i = 0; i < indices.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map(k => indices[i + k] * 3), e = [0, 1, 2].map(k => points[b + k] - points[a + k]), f = [0, 1, 2].map(k => points[c + k] - points[a + k]);
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    for (const v of [a, b, c]) for (let k = 0; k < 3; k++) out[v + k] += n[k];
  }
  return out;
}
const materialOf = triangle => header.materials.findIndex(({ start: s, count }) => triangle * 3 >= s && triangle * 3 < s + count);
const cara = shape({ male: .55, female: .45 });
const names = header.materials.map(({ name }) => name);
const top = Math.max(...base.filter((_, i) => i % 3 === 1)), low = Math.min(...base.filter((_, i) => i % 3 === 1));
const neck = top - (top - low) * .172;
/* El rostro es una rejilla de puntos proyectada de frente, como la de un lector biométrico: de cada lugar queda la superficie más cercana. */
function project(points) {
  const cells = new Map(), rowHeight = PASO * .87;
  for (let t = 0; t < indices.length / 3; t++) {
    const [a, b, c] = [0, 1, 2].map(k => [0, 1, 2].map(j => points[indices[t * 3 + k] * 3 + j]));
    if (Math.max(a[1], b[1], c[1]) < neck) continue;
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
    if (area <= 1e-9) continue;
    for (let row = Math.ceil(Math.min(a[1], b[1], c[1]) / rowHeight); row * rowHeight <= Math.max(a[1], b[1], c[1]); row++) {
      const y = row * rowHeight, shift = row % 2 ? .5 : 0;
      for (let col = Math.ceil(Math.min(a[0], b[0], c[0]) / PASO - shift); (col + shift) * PASO <= Math.max(a[0], b[0], c[0]); col++) {
        const x = (col + shift) * PASO, u = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / area, v = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / area;
        if (u < 0 || v < 0 || u + v > 1 || y < neck || Math.abs(x) > 1.5) continue;
        const z = a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]), key = `${row},${col}`;
        if (!(cells.get(key)?.z > z)) cells.set(key, { t, u, v, z, y });
      }
    }
  }
  const at = (array, { t, u, v }) => [0, 1, 2].map(k => { const [a, b, c] = [0, 1, 2].map(j => array[indices[t * 3 + j] * 3 + k]); return a + u * (b - a) + v * (c - a); });
  return { at, list: [...cells.values()].sort((a, b) => b.y - a.y) };
}
const head = project(cara);
const limits = points => { const min = [9e9, 9e9, 9e9], max = [-9e9, -9e9, -9e9]; for (const p of points) p.forEach((v, k) => { min[k] = Math.min(min[k], v); max[k] = Math.max(max[k], v); }); return { min, max }; };

const parts = [];
const group = { skin: 0, top: 1, topBand: 1, shorts: 1, shortsBand: 1, hair: 2, brow: 3, browFringe: 3, eye: 3, iris: 3 };
const first = head.list.map(c => head.at(cara, c)), { min, max } = limits(first), half = (max[1] - min[1]) / 2, center = min.map((v, k) => (v + max[k]) / 2);
parts.push(Buffer.from(Int16Array.from(first.flatMap(p => p.map((v, k) => Math.round((v - center[k]) / half * 24000)))).buffer));
const n = normals(cara);
parts.push(Buffer.from(Int8Array.from(head.list.flatMap(c => { const v = head.at(n, c), l = Math.hypot(...v) || 1; return v.map(x => Math.round(x / l * 127)); })).buffer));
parts.push(Buffer.from(Uint8Array.from(head.list.map(c => group[names[materialOf(c.t)]]))));
/* La cantidad va al principio. */
parts.unshift(Buffer.from(Uint16Array.of(head.list.length).buffer));
writeFileSync("assets/figuras.bin", Buffer.concat(parts));
console.log(`assets/figuras.bin: ${head.list.length} puntos, ${Buffer.concat(parts).length} bytes`);
