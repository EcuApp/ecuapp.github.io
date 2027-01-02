/*
 * Crea assets/figuras.bin: la figura de Fitness y el rostro de Helios como puntos sobre la superficie de un cuerpo 3D.
 * Origen: fitness-body-v2.bin del proyecto Fitness, derivado de la malla HM08 de MakeHuman (CC0 1.0).
 * Uso: node scripts/build-figuras.mjs <ruta de fitness-body-v2.bin>
 * El orden de los datos es el que lee assets/figuras.js.
 */
import { readFileSync, writeFileSync } from "node:fs";

const CUERPO = 2800, PASO = .0285;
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
let seed = 20270101;
const random = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const materialOf = triangle => header.materials.findIndex(({ start: s, count }) => triangle * 3 >= s && triangle * 3 < s + count);
/* Puntos repartidos sin amontonarse: candidatos al azar por área y una distancia mínima que se ajusta hasta tener `total`. */
function sample(points, total, keep) {
  const triangles = [], areas = [];
  let area = 0;
  for (let t = 0; t < indices.length / 3; t++) {
    const [a, b, c] = [0, 1, 2].map(k => indices[t * 3 + k] * 3);
    if (!keep(points, a, t)) continue;
    const e = [0, 1, 2].map(k => points[b + k] - points[a + k]), f = [0, 1, 2].map(k => points[c + k] - points[a + k]);
    area += Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2;
    triangles.push(t); areas.push(area);
  }
  const candidates = Array.from({ length: total * 14 }, () => {
    const goal = random() * area;
    let low = 0, high = areas.length - 1;
    while (low < high) { const mid = (low + high) >> 1; if (areas[mid] < goal) low = mid + 1; else high = mid; }
    let u = random(), v = random(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    return { t: triangles[low], u, v };
  });
  const at = (array, { t, u, v }) => [0, 1, 2].map(k => { const [a, b, c] = [0, 1, 2].map(j => array[indices[t * 3 + j] * 3 + k]); return a + u * (b - a) + v * (c - a); });
  const places = candidates.map(c => at(points, c));
  const pick = radius => {
    const grid = new Map(), chosen = [];
    places.forEach((p, i) => {
      const cell = p.map(value => Math.floor(value / radius));
      for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++)
        for (const q of grid.get(`${cell[0] + x},${cell[1] + y},${cell[2] + z}`) ?? []) if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < radius) return;
      const key = cell.join(); grid.set(key, [...grid.get(key) ?? [], p]); chosen.push(i);
    });
    return chosen;
  };
  let low = 0, high = Math.sqrt(area / total) * 2, best;
  for (let i = 0; i < 16; i++) { const mid = (low + high) / 2, chosen = pick(mid); if (chosen.length >= total) { low = mid; best = chosen; } else high = mid; }
  return { at, list: best.slice(0, total).map(i => candidates[i]).sort((a, b) => at(points, b)[1] - at(points, a)[1]) };
}

const hoy = shape({ female: 1, "female-averagemuscle-maxweight": 2.1, "waist-incr": 1.5, "hip-incr": 1.1, "thigh-incr": .9, "arm-incr": .8, "chest-incr": .5 });
const meta = shape({ female: 1, "female-maxmuscle-averageweight": .9, "waist-decr": .5 });
const cara = shape({ male: .55, female: .45 });
const names = header.materials.map(({ name }) => name);
const top = Math.max(...base.filter((_, i) => i % 3 === 1)), low = Math.min(...base.filter((_, i) => i % 3 === 1));
console.log("alto", low, top);
const neck = top - (top - low) * .172;
const body = sample(hoy, CUERPO, (_, __, t) => !["brow", "browFringe", "eye", "iris"].includes(names[materialOf(t)]));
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
for (const { s, shapes } of [{ s: body, shapes: [hoy, meta] }, { s: head, shapes: [cara] }]) {
  const first = s.list.map(c => s.at(shapes[0], c)), { min, max } = limits(first), half = (max[1] - min[1]) / 2, center = min.map((v, k) => (v + max[k]) / 2);
  for (const points of shapes) parts.push(Buffer.from(Int16Array.from(s.list.flatMap(c => s.at(points, c).map((v, k) => Math.max(-32767, Math.min(32767, Math.round((v - center[k]) / half * 24000)))))).buffer));
  const n = normals(shapes[0]);
  parts.push(Buffer.from(Int8Array.from(s.list.flatMap(c => { const v = s.at(n, c), l = Math.hypot(...v) || 1; return v.map(x => Math.round(x / l * 127)); })).buffer));
  parts.push(Buffer.from(Uint8Array.from(s.list.map(c => group[names[materialOf(c.t)]]))));
  console.log("límites", min, max);
}
/* Las dos cantidades van al principio. */
parts.unshift(Buffer.from(Uint16Array.of(CUERPO, head.list.length).buffer));
writeFileSync("assets/figuras.bin", Buffer.concat(parts));
console.log(`assets/figuras.bin: ${CUERPO} + ${head.list.length} puntos, ${Buffer.concat(parts).length} bytes`);
