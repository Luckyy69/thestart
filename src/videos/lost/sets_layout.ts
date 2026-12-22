// OWNER: agent a (sets). WHERE everything stands (pure data). RULE: the lane of THE RING (story LANE), the straight line at DEEP and the glade in front of the owl stay free (contract); no trunk
// straight above / behind a head: `blocked` hides (for a whole shot, never inside one) every tree between the lens and the hero, on the lens, or right behind his head.
import { V3, RING_C, RING_R, LANE, PONDS, MOUTH, DEEP, LANDMARKS, STUMP_P, SEGS, LO_PAL as P, terrAt, camAt, segAt, hash2, BEAT, TOTAL, poseAt, FPS } from "./story";
import type { Item } from "./sets_lokit";
import { CROWN_Y } from "./sets_leafy";
import { camB, fromNdc, ndc } from "./fx_cam";
export const groundAt = terrAt;
export const ringD = (x: number, z: number) => Math.hypot(x - RING_C[0], z - RING_C[1]);
const inDeep = (x: number, z: number) => { const dx = x - DEEP[0], dz = z - DEEP[2]; return dx > -9 && dx < 26 && dz > -15 && dz < 9; };
const jitter = (i: number, j: number, k: number) => hash2(i * 1.37 + k * 5.1, j * 2.11 + k * 3.7);
const T0: Item[] = [], B0: Item[] = [], F0: Item[] = [], R0: Item[] = [], sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** THE SUN'S WINDOW: seen from DEEP nothing grows higher than 19 deg in the north, where the sun and the sleepy cloud stand: the largest size a tree may have there */
const window0 = (x: number, z: number, s: number) => { const q = win0(x, z, s); return q > 0.55 ? q : q > -0.9 ? Math.min(s, 0.5 + 0.1 * jitter(x, z, 9)) : 0; };
const win0 = (x: number, z: number, s: number) => { const dx = x - DEEP[0] - 1.5, dz = z - DEEP[2] - 2.5, d = Math.hypot(dx, dz), az = (Math.atan2(dx, -dz) * 180) / Math.PI; if (az < -26 || az > 36 || d > 90) return s; return Math.min(s, (DEEP[1] + 1.1 + Math.tan((19 * Math.PI) / 180) * (d - 2) - terrAt(x, z)) / 4.0); };
/** the autumn mix: mostly red + orange, with golden, plum and a few moss / teal crowns between (never one colour over a whole frame) */
const MIX = ["#ff4b22", "#ff8a16", "#e0222e", "#ffc01e", "#c01c50", "#8c2a78", "#ff5a2a", "#d8262f", "#ffa51c", "#a82a62", "#ffd23a", "#f0402a", "#5a9a4a", "#e6342c", "#ff7a18", "#2f8a80"], pick = (h: number) => MIX[Math.floor(h * 15.999)];
// ---- near forest (detailed): the wide trees outside the ring + round DEEP; they grow taller away from the lane
for (let i = -13; i <= 31; i++) for (let j = -24; j <= 11; j++) {
  const x = (i + (jitter(i, j, 1) - 0.5) * 0.7) * 3.9, z = (j + (jitter(i, j, 2) - 0.5) * 0.7) * 3.9, d = ringD(x, z), dd = Math.hypot(x - DEEP[0] - 6, z - DEEP[2]), s = 0.86 + 0.3 * jitter(i, j, 3) + 0.55 * sm((Math.min(d - 17, dd - 12) as number) / 12); const q = window0(x, z, s); if (!(d < 42 || dd < 46) || q < 0.42) continue;
  if (d > RING_R + LANE + 1.75 * s && !inDeep(x, z)) T0.push({ x, y: terrAt(x, z) - (q < 0.75 ? 1.15 * q : 0.05), z, s: q, ry: 6.28 * jitter(i, j, 4), c: pick(jitter(i, j, 5)) });
}
/** THE BACKDROP: old giants all round the glade (outside the picture from above): the deep second forest layer behind every glade shot */
for (let k = 0; k < 30; k++) { const a = ((k + 0.6 * hash2(k, 51)) / 30) * 6.283, r = 32 + 7 * hash2(k, 52), x = RING_C[0] + r * Math.sin(a), z = RING_C[1] + r * Math.cos(a); T0.push({ x, y: terrAt(x, z) - 0.15, z, s: 2.3 + 0.8 * hash2(k, 53), ry: a * 7, c: pick(hash2(k, 54)) }); }
/** golden small trees inside the ring: only along the north rim (the smiley's face stays open) */
for (const [a, r, s] of [[150, 9.9, 0.5], [172, 10.2, 0.56], [196, 10.1, 0.52], [218, 9.8, 0.48]]) { const q = (a * Math.PI) / 180, x = RING_C[0] + r * Math.sin(q), z = RING_C[1] + r * Math.cos(q); T0.push({ x, y: terrAt(x, z) - 0.8 * s, z, s, ry: a, c: P.gold[a % 3] }); }
/** GIANTS round DEEP: they frame the sun (the scale beat 327, the cloud 431): crowns high up left and right, a clear gap of sky between them */
for (const [dx, dz, s] of [[-9, -10.5, 2.4], [11.6, -10.5, 2.4], [21.5, -11, 2.5], [-16, -9, 2.3]]) { const x = DEEP[0] + dx, z = DEEP[2] + dz; T0.push({ x, y: terrAt(x, z) - 0.1, z, s, ry: dx, c: dx > 12 ? "#ffb01c" : dx < -10 ? "#a82a62" : dx > 0 ? "#e6342c" : "#ff7a18" }); }
// ---- bushes: a second, lower layer of colour between the trunks (outside), a few golden cushions inside
for (let i = -34; i <= 90; i++) for (let j = -66; j <= 24; j++) {
  const x = (i + (jitter(i, j, 11) - 0.5) * 0.8) * 1.45, z = (j + (jitter(i, j, 12) - 0.5) * 0.8) * 1.45, d = ringD(x, z), s = 0.7 + 0.7 * jitter(i, j, 13), dz = z - DEEP[2], dx = x - DEEP[0], deep = dx > -14 && dx < 30 && dz > -24 && dz < 14; if (jitter(i, j, 14) > (deep ? 0.55 : 0.62)) continue;
  if ((d > RING_R + LANE + 0.55 * s && d < RING_R + 13) || (deep && Math.abs(dz) > 1.9 && !(dx > -6 && dx < 18 && dz > 1.5) && !(dx > -5 && dx < 16 && dz > -5.6 && jitter(i, j, 15) > 0.25) && !LANDMARKS.some((q) => Math.hypot(dx - q.x, dz - q.z) < 1.7)))
    B0.push({ x, y: terrAt(x, z) - 0.05, z, s: s * (deep && dz > -8 ? 0.55 : 1), ry: 6.28 * jitter(i, j, 16), c: jitter(i, j, 17) < 0.34 ? ["#2f8f7a", "#3f9a5c", "#1f7a80"][Math.floor(jitter(i, j, 19) * 3)] : pick(jitter(i, j, 18)) });
}
for (let k = 0; k < 46; k++) { const a = hash2(k, 21) * 6.283, r = RING_R - LANE - 0.45 - 1.3 * hash2(k, 22), x = RING_C[0] + r * Math.sin(a), z = RING_C[1] + r * Math.cos(a), m = Math.hypot(x - MOUTH.x, z - MOUTH.z); if (Math.hypot(x - STUMP_P[0], z - STUMP_P[2]) < 2.4 || PONDS.some((q) => Math.hypot(x - q[0], z - q[1]) < q[2] + 0.9) || (m > MOUTH.r - 1.4 && m < MOUTH.r + 1.4 && z > MOUTH.z + 2)) continue; B0.push({ x, y: terrAt(x, z) - 0.04, z, s: 0.5 + 0.3 * hash2(k, 23), ry: a, c: k % 3 ? P.gold[k % 3] : k % 2 ? "#3f9a6a" : "#e8602a" }); }
// ---- the far forest (simple): the endless red sea for the views from above + far behind DEEP
for (let i = -44; i <= 50; i++) for (let j = -48; j <= 10; j++) { const x = (i + (jitter(i, j, 31) - 0.5) * 0.8) * 4.4 + 10, z = (j + (jitter(i, j, 32) - 0.5) * 0.8) * 4.4, d = ringD(x, z), dd = Math.hypot(x - DEEP[0] - 6, z - DEEP[2]); const s = window0(x, z, 1.05 + 0.6 * jitter(i, j, 33)); if (d < 42 || d > 215 || dd < 46 || s < 0.4) continue; F0.push({ x, y: terrAt(x, z) - 0.1 - (s < 0.75 ? 1.1 * s : 0), z, s, ry: 6.28 * jitter(i, j, 34), c: pick(jitter(i, j, 35)) }); }
// ---- the undergrowth: low rosettes of round teal + moss leaves along the lane, in the glade (hidden for the view from above) and round DEEP's line
const FERN = ["#3fb8a0", "#6cc258", "#2f9aa0", "#a8d048", "#48b884"];
for (let i = 0; i < 1500; i++) {
  const deep = i % 3 === 0, x = deep ? DEEP[0] - 14 + 42 * hash2(i, 61) : RING_C[0] + (hash2(i, 61) * 2 - 1) * 21, z = deep ? DEEP[2] - 14 + 24 * hash2(i, 62) : RING_C[1] + (hash2(i, 62) * 2 - 1) * 21, d = ringD(x, z), patch = Math.sin(x * 0.9 + 1.3 * Math.sin(z * 0.7)) * Math.cos(z * 0.8);
  if (deep ? Math.abs(z - DEEP[2]) < 1.25 : Math.abs(d - RING_R) < LANE - 0.15 || d > RING_R + 6.5) continue; if (hash2(i, 63) > 0.35 + 0.55 * patch) continue;
  const m = Math.hypot(x - MOUTH.x, z - MOUTH.z); if (Math.hypot(x - STUMP_P[0], z - STUMP_P[2]) < 1.5 || Math.hypot(x - 0.6, z) < 1.4 || PONDS.some((q) => Math.hypot(x - q[0], z - q[1]) < q[2] + 0.5) || (Math.abs(m - MOUTH.r) < MOUTH.hw + 0.3 && z > MOUTH.z) || LANDMARKS.some((q) => Math.hypot(x - DEEP[0] - q.x, z - DEEP[2] - q.z) < 1)) continue;
  R0.push({ x, y: terrAt(x, z) - 0.01, z, s: 0.8 + 0.75 * hash2(i, 64), ry: 6.28 * hash2(i, 65), c: FERN[Math.floor(hash2(i, 66) * 5)] });
}
export const TREES = T0, BUSHES = B0, FAR = F0, FERNS = R0;
/** THE BOUGHS: crowns of trees that stand outside the frame, reaching in at the upper edges (screen x, y -1..1 at the middle of the shot; depth m, size). Never over a head, never in the
 *  watermark corner. y < -.4 = a low leafy cushion on the ground in the foreground instead */
const BOUGH: Record<number, [number, number, number, number, string][]> = {
  135: [[1.12, 0.98, 6, 0.42, "#e0222e"], [-1.3, 0.42, 7, 0.42, "#ffb01c"]], 185: [[1.15, 1.0, 6.5, 0.45, "#c01c50"]],
  268: [[1.2, 0.95, 7, 0.55, "#ff7a18"], [-1.35, 0.5, 8, 0.5, "#c01c50"]], 308: [[1.2, 0.9, 7, 0.55, "#ffb01c"]], 327: [],
  475: [[1.3, 0.75, 7, 0.45, "#e0222e"], [-1.4, 0.35, 8, 0.5, "#ff8a16"]],
  457: [[1.2, 0.98, 7, 0.45, "#c01c50"]], 512: [[1.25, 0.95, 8, 0.45, "#e0222e"]], 546: [],
  581: [[1.25, 0.8, 7, 0.4, "#e0222e"], [-1.35, 0.45, 7, 0.4, "#c01c50"]], 613: [[1.3, 0.35, 8, 0.7, "#e0222e"], [-1.4, 0.2, 9, 0.8, "#ff8a16"]], 647: [], 788: [[1.15, 0.98, 6.5, 0.5, "#e0222e"]],
};
export const BOUGHS: (Item & { seg: number })[] = SEGS.flatMap((s) => (BOUGH[s.a] ?? []).map(([nx, ny, d, q, c], i) => { const B = camB(0, (s.a + s.b) / 2), p = fromNdc(B, nx, ny, d); if (ny < -0.4) { let k = d; for (let n = 0; n < 60 && fromNdc(B, nx, ny, k)[1] > terrAt(fromNdc(B, nx, ny, k)[0], fromNdc(B, nx, ny, k)[2]) + 0.1; n++) k += 0.1; const w = fromNdc(B, nx, ny, k); p[0] = w[0]; p[1] = w[1]; p[2] = w[2]; } return { x: p[0], y: p[1], z: p[2], s: q, ry: Math.atan2(B.C[0] - p[0], B.C[2] - p[2]) + 0.3 * i, c, seg: s.a }; }));
/** THE COLOSSI of the scale shock (327): only in that shot: two trees as big as houses, their crowns meeting over the two of them, more behind */
export const COLOSSI: Item[] = [[-7.6, -13, 4.6, "#ff5a2a"], [8.4, -16, 5.2, "#ffc01e"], [-20, -26, 5.2, "#ffa51c"], [21, -30, 5.4, "#e6342c"], [1.5, -42, 5.0, "#d83a6a"]].map(([x, z, s, c], i) => ({ x: DEEP[0] + (x as number), y: terrAt(DEEP[0] + (x as number), DEEP[2] + (z as number)) - 0.1, z: DEEP[2] + (z as number), s: s as number, ry: 1.3 * i + 0.4, c: c as string }));
/** the crowns of the colossi: the two big ones are wide cloud banks piled up from many round crowns (scalloped edges, never one smooth bulge) */
export const PILES_UP: Item[] = COLOSSI.flatMap((q, n) => n > 1 ? [q] : [[-5.4, 0, -0.5, 2.1], [-1.9, -0.3, 1.4, 2.2], [1.9, -0.2, 1.5, 2.1], [5.4, 0.1, -0.4, 2.0], [-3.7, 2.5, 0, 2.1], [0, 2.7, 0.7, 2.2], [3.7, 2.4, 0, 2.0], [-1.8, 4.9, -0.8, 1.9], [1.9, 4.8, -0.8, 1.9]].map(([x, y, z, k], i) => ({ x: q.x + x, y: q.y + CROWN_Y * (q.s - k) + 0.7 + y, z: q.z + z, s: k, ry: 1.9 * i + n, c: (n ? ["#ffc01e", "#ffa51c", "#ffb01c"] : ["#e6342c", "#ff5a2a", "#d8262f"])[(i * 2 + (i > 3 ? 1 : 0)) % 3] })));
/** moss cushions over the stump's rim (not on the walkers' + BEAN's side) */
export const MOSS: Item[] = Array.from({ length: 19 }, (_, i) => { const a = 0.2 + i * 0.331 + 0.15 * hash2(i, 1); return { a, i }; }).filter(({ a }) => !(Math.sin(a) > 0.8 || (Math.sin(a) > -0.3 && Math.cos(a) > 0.2))).map(({ a, i }) => ({ x: STUMP_P[0] + Math.cos(a) * 0.63, y: 0.42, z: STUMP_P[2] + Math.sin(a) * 0.48, s: 0.17 + 0.1 * hash2(i, 2), ry: a * 3, c: ["#8fd048", "#4fae58", "#b8dc4a", "#2f9a80"][i % 4] }));
/** the red flowers of THE MOUTH */
export const FLOWERS: Item[] = Array.from({ length: 760 }, (_, i): Item => {
  const A = (MOUTH.a * Math.PI) / 180, big = i % 4 === 0, u = hash2(i, 41) * 2 - 1, a = A * 1.07 * u, tip = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 6))), wav = 1 + 0.09 * Math.sin(a * 13) + 0.07 * Math.sin(a * 29 + 1), v = hash2(i, 42) * 2 - 1, r = MOUTH.r + Math.sign(v) * Math.pow(Math.abs(v), 0.8) * MOUTH.hw * wav * Math.max(0.12, tip), x = MOUTH.x + r * Math.sin(a), z = MOUTH.z + r * Math.cos(a), s = big ? 0.2 + 0.05 * hash2(i, 44) : 0.11 + 0.06 * hash2(i, 44);
  return { x, y: terrAt(x, z) + 0.1 + 0.17 * hash2(i, 43) + (big ? 0.09 : 0) - 0.05 * Math.abs(v), z, s, ry: i * 2.4, c: big ? [P.flower, "#ff4460", "#ff9aae"][(i / 4) % 3 | 0] : [P.flower, "#e8204a", "#ffb0c0", P.flowerDk, "#ff5a48"][i % 5] };
});
type P3 = V3; const segD = (p: P3, a: P3, b: P3): [number, number] => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, u = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / (L || 1))); return [Math.hypot(p[0] - a[0] - d[0] * u, p[1] - a[1] - d[1] * u, p[2] - a[2] - d[2] * u), u]; };
export type Vis = { trees: Set<number>; near: Set<number>; bushes: Set<number>; ferns: Set<number>; tint: Map<number, string> };
const memo = new Map<number, Vis>();
/** single crowns that would sit on a head like a hat when he ducks (segment -> tree / bush) */
const HATS: Record<number, ["T" | "B", number][]> = { 268: [["T", 483], ["B", 563]], 308: [["B", 512], ["B", 513], ["B", 514]], 362: [["T", 483]], 381: [["T", 483]], 546: [["T", 139]], 788: [["T", 695]], 327: [["B", 504], ["B", 534], ["B", 541], ["T", 496], ["T", 497]] };
/** what stands in the picture for the whole shot segment that holds frame f: trees (near = the fine model), bushes, ferns. Hidden: everything between the lens and the hero, on the lens, right
 *  behind his head, or out of view */
export const visAt = (f0: number): Vis => {
  const s = segAt(f0), hit = memo.get(s.a); if (hit) return hit; const T = new Set<number>(), end = s.a === 647 ? 722 : s.a === 229 ? 268 : s.b, tN = TREES.map(() => 1e9), tS = new Set<number>(), low = [BUSHES, FERNS].map((L) => ({ L, cut: new Set<number>(), see: new Set<number>() })), tint = new Map<number, string>(), low0 = s.a === 475 ? 0.97 : 0.86, top = s.a === 647;
  for (let k = 0; k <= 8; k++) {
    const f = Math.min(end - 1, s.a + ((end - s.a) * k) / 8), g = f < 0 ? f + TOTAL : f, c = camAt(0, g), dir = [c.look[0] - c.pos[0], c.look[2] - c.pos[2]], L = Math.hypot(dir[0], dir[1]) || 1, u = [dir[0] / L, dir[1] / L]; const air = (f > BEAT.lift && f < 268) || (f > 678 && f < 722);
    const half = Math.atan(Math.tan((c.fov * Math.PI) / 360) * 0.5625) + 0.14, sees = (x: number, z: number, r: number) => { const dx = x - c.pos[0], dz = z - c.pos[2], d = Math.hypot(dx, dz); return air || d < r + 7 || Math.acos(Math.max(-1, Math.min(1, (dx * u[0] + dz * u[1]) / d))) < half + Math.asin(Math.min(1, r / d)); };
    const H = (["bean", "pal"] as const).map((w) => poseAt(w, g / FPS)).filter((o) => o.on).map((o) => o.p); if (!H.length || air) H.push(c.look);
    TREES.forEach((t, i) => { const near = Math.hypot(t.x - c.pos[0], t.z - c.pos[2]); if (sees(t.x, t.z, 2.4 * t.s)) { tS.add(i); tN[i] = Math.min(tN[i], (Math.hypot(near, c.pos[1] - t.y - 2.5) - 2 * t.s) / Math.sqrt(t.s)); } if (top && ringD(t.x, t.z) < RING_R) T.add(i); if (T.has(i)) return; const cy = t.y + (CROWN_Y + 0.4) * t.s; if (near < 1.5 * t.s || Math.hypot(near, (cy - c.pos[1]) * 1.4) < 2.6 * t.s) { T.add(i); return; } if (air) return;
      if (poseAt("pal", g / FPS).on && near > 5) { const h = H[H.length - 1], ex = h[0] - c.pos[0], ez = h[2] - c.pos[2], A = Math.atan2(ex, ez), Z = Math.atan2(t.x - c.pos[0], t.z - c.pos[2]), dA = Math.abs(((Z - A + 9.4248) % 6.2832) - 3.1416); if (dA < (2.0 * t.s) / near && !["#ffc01e", "#ffd23a", "#2f8a80", "#5a9a4a"].includes(t.c)) tint.set(i, f > 450 ? (i % 2 ? "#3aa89a" : "#ffc01e") : i % 3 ? "#ffc01e" : "#4aa86a"); }
      for (const h of H) { const a: P3 = [h[0], h[1] + 0.9, h[2]], [d0, u0] = segD([t.x, t.y + 1, t.z], c.pos, a), [d1, u1] = segD([t.x, cy, t.z], c.pos, a); if ((d0 < 1.7 && u0 < 0.99) || (d1 < 2.4 * t.s && u1 < 0.97)) { T.add(i); return; }
        const bx = t.x - c.pos[0], bz = t.z - c.pos[2], fw = bx * u[0] + bz * u[1], hx = h[0] - c.pos[0], hz = h[2] - c.pos[2], hf = hx * u[0] + hz * u[1]; if (fw > hf && fw < hf + 11) { const sx = (-bx * u[1] + bz * u[0]) / fw, hx2 = (-hx * u[1] + hz * u[0]) / hf; if (Math.abs(sx - hx2) < 0.24 / hf + (0.55 * t.s) / fw) { T.add(i); return; } } } });
    low.forEach(({ L: IT, cut: B, see }, fern) => IT.forEach((t, i) => { if (sees(t.x, t.z, 0.8)) see.add(i); if (B.has(i)) return; if (top && ringD(t.x, t.z) < RING_R) { B.add(i); return; } if (air) return; const hh = (fern ? 0.28 : 0.72) * t.s, p: P3 = [t.x, t.y + 0.5 * hh, t.z];
      // (nearer than the hero: only a low foreground cushion under y .86 of the frame may stay)
      { const fx = c.look[0] - c.pos[0], fy = c.look[1] - c.pos[1], fz = c.look[2] - c.pos[2], n = Math.hypot(fx, fy, fz), tp = t.y + hh - c.pos[1], bx = t.x - c.pos[0], bz = t.z - c.pos[2], h = H[0], hd = ((h[0] - c.pos[0]) * u[0] + (h[2] - c.pos[2]) * u[1]), bd = bx * u[0] + bz * u[1]; if (bd > -1.2 && bd < hd - 0.2) { const d = (bx * fx + tp * fy + bz * fz) / n, up = (tp * L - bd * fy) / n; if (d < 0.6 || 0.5 - up / (2 * d * Math.tan((c.fov * Math.PI) / 360)) < low0) { B.add(i); return; } } } if (Math.hypot(t.x - c.pos[0], p[1] - c.pos[1], t.z - c.pos[2]) < 1.1 * t.s + 0.4) { B.add(i); return; } if (!fern) for (const h of H) { const [d, v] = segD(p, c.pos, [h[0], h[1] + 0.5, h[2]]); if (d < 0.75 * t.s + 0.5 && v < 0.99) { B.add(i); return; } } }));
  }
  for (const [w, i] of HATS[s.a] ?? []) (w === "T" ? T : low[0].cut).add(i);
  const ok = (see: Set<number>, cut: Set<number>) => new Set([...see].filter((i) => !cut.has(i))), trees = ok(tS, T), r: Vis = { trees, near: new Set([...trees].filter((i) => tN[i] < 11)), bushes: ok(low[0].see, low[0].cut), ferns: ok(low[1].see, low[1].cut), tint }; memo.set(s.a, r); return r;
};
void ndc;
