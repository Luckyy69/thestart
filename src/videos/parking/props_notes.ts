// OWNER: agent b (props). THE MUSIC NOTES + the square confetti puffs = VISIBLE VOLUME. The table's notes (story NOTES / noteAt) in front, and derived from the SAME table: a deep layer behind them (hook,
// 57-92) and the big WAVES (blast 509 + its echoes, full power 772): a dome of notes + squares that bursts out of the boombox toward the lens in 8 frames, then floats.
// Chunky, soft, glossy, each with its own soft neon halo. GUARDS on every single note: it SHRINKS smoothly before a face, a person, the watermark corner; behind the hook text it stays small.
import * as THREE from "three";
import { puff, rbox, sph, T, merge, tint, pmat, mesh, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { NOTES, NOTE_COL, noteAt, Note, V3, Who, BOOM, FPS, BEAT, BEAT_P, shotAt, hookSide, hash2, smooth, clamp01, carPoint, lotPoint, inShot, LOT_CARS, BOX, signAt } from "./story";
import { headScr } from "./cast";
import { camB, ndc, visH, CamB } from "./fx_cam";
type Kind = Note["kind"];
const geo = (k: Kind, c: string) => {
  const g = k === "sq" ? [puff(1, 1, 0.5, 4.6, 8)] : k === "note" ? [T(sph(0.36, 0, 0, 0, 1.18, 0.9, 0.66, 26), -0.17, -0.33, 0, 0, 0, 0.25), T(rbox(0.22, 0.9, 0.27, 0.1, 5), 0.15, 0.08, 0), T(puff(0.56, 0.34, 0.3, 3.4, 8), 0.31, 0.4, 0, 0, 0, -0.3)] : [T(sph(0.28, 0, 0, 0, 1.18, 0.92, 0.7, 24), -0.42, -0.32, 0, 0, 0, 0.25), T(sph(0.28, 0, 0, 0, 1.18, 0.92, 0.7, 24), 0.3, -0.24, 0, 0, 0, 0.25), T(rbox(0.19, 0.76, 0.24, 0.09, 5), -0.2, 0.02, 0), T(rbox(0.19, 0.76, 0.24, 0.09, 5), 0.52, 0.1, 0), T(rbox(0.94, 0.31, 0.26, 0.12, 5), 0.16, 0.42, 0, 0, 0, 0.11)];
  return merge(g.map((q) => { if (q.getAttribute("uv")) q.deleteAttribute("uv"); return tint(q, c); }), true);
};
/** the DEEP layer: the same table, further out, further back, bigger */
const DEEP: { n: Note; z: number }[] = Array.from({ length: 46 }, (_, i) => { const j = i + 400, s = i % 2 ? 1 : -1; return { z: -0.5 - 3.2 * hash2(j, 21), n: { i: j, f0: -46 + i * 2.97, life: 26 + 12 * hash2(j, 1), sd: s as -1 | 1, kind: (["note", "sq", "two", "note", "sq"] as Kind[])[i % 5], col: NOTE_COL[(i * 7 + 2) % 6], s: i % 5 === 1 || i % 5 === 4 ? 0.2 : 0.42 + 0.2 * hash2(j, 2), where: "car", a: 0.35 + 0.95 * hash2(j, 3), r: 0.8 + 1.5 * hash2(j, 4) } }; });
/** the WAVES: [first frame, notes, reach m, size, where, 1 = it opens BEHIND the frog (his close-up 538-562)] */
const WAVES: [number, number, number, number, "lot" | "car", 1?][] = [[BEAT.blast, 120, 5.0, 1.35, "lot"], [523, 56, 4.4, 1.15, "lot"], [542, 34, 2.6, 0.75, "lot"], [532, 46, 2.3, 1, "lot", 1], [544, 46, 2.3, 1, "lot", 1], [542 + BEAT_P, 26, 3.6, 0.7, "lot"], [542 + 2 * BEAT_P, 22, 3.4, 0.6, "lot"], [BEAT.knob, 84, 3.4, 0.82, "car"], [BEAT.knob + BEAT_P, 40, 3.0, 0.75, "car"]];
type St = { free?: boolean; dark?: number;  kind: Kind; col: string; p: V3; s: number; rz: number; id: number };
const waveNote = (w: number, i: number, f: number): St | null => {
  const [f0, n, R, S, where, back] = WAVES[w], h = (q: number) => hash2(w * 131 + i, q), g = f - f0 + 2 - 1.7 * h(1) * (i % 3), life = 21 + 15 * h(2); if (g < 0 || g > life) return null; const u = g / life;
  const az = ((i + 0.5) / n - 0.5) * 3.7 + 0.35 * (h(3) - 0.5), el = 0.1 + 1.25 * h(4), e = 1 - Math.pow(1 - clamp01(g / 15), 3.2), r = 0.35 + R * (0.35 + 0.65 * h(5)) * e + 0.012 * g, org = where === "lot" ? lotPoint(2, f0, BOOM) : carPoint(f0, BOOM), sq = i % 5 === 1 || i % 5 === 3;
  const p: V3 = [org[0] + Math.sin(az) * Math.cos(el) * r + 0.05 * Math.sin(f * 0.3 + i), org[1] + 0.3 + Math.sin(el) * r * 0.8 + 0.25 * Math.sin(Math.PI * u) - 0.55 * u * u, org[2] + (back ? -0.35 : 1) * Math.cos(az) * Math.cos(el) * r];
  return { kind: sq ? "sq" : i % 7 === 2 ? "two" : "note", col: NOTE_COL[Math.floor(hash2(i * 3.7 + w, 61) * 6) % 6], p, s: S * (sq ? 0.12 + 0.1 * h(6) : 0.24 + 0.2 * h(6)) * smooth(g / 3) * (1 - smooth((u - 0.7) / 0.3)), rz: 0.5 * Math.sin(f * 0.2 + i * 2) + (sq ? 0.09 * g * (i % 2 ? 1 : -1) : 0), id: 1000 + w * 200 + i };
};
/** THE LEAVES (92-117, the frog's single): the music hangs in the air for two frames, then every note swings down like a leaf on both sides of the frog and lands on the ledge in front of the boombox (car-local) */
const NL = 13;
const leaf = (i: number, f: number): St & { dark: number } => {
  const h = (q: number) => hash2(i + 77, q), sd = i % 2 ? 1 : -1, j = i >> 1, sq = i % 3 === 1, s = sq ? 0.095 + 0.03 * h(1) : 0.165 + 0.03 * h(1), x0 = 0.39 + 0.17 * ((j * 2) % 3) / 2 + 0.03 * h(2), y0 = 1.78 + 0.114 * j + 0.04 * h(3), x1 = 0.045 + 0.088 * j, yL = 1.2 + s * 0.5, g = f - 93.5 - 2 * h(5), D = 7 + 13 * ((y0 - 1.75) / 0.85) + 2 * h(6), u = clamp01(g / D), y = y0 - (y0 - yL) * Math.pow(u, 1.5), low = smooth((1.64 - y) / 0.35), b = g - D, sw = Math.sin(g * 0.5 + i) * (1 - u) * smooth(g / 3);
  return { kind: sq ? "sq" : i === 4 || i === 9 ? "two" : "note", col: NOTE_COL[[0, 2, 1, 5, 3, 0, 5, 1, 4, 3, 2, 4, 0][i]], p: carPoint(f, [sd * (x0 + (x1 - x0) * low) + 0.035 * sw, y + (b > 0 && b < 6 ? 0.045 * Math.sin((b / 6) * Math.PI) : 0), -0.40 - 0.11 * smooth((1.38 - y) / 0.13) + 0.009 * ((i * 5) % NL)]), s, rz: 0.75 * sw + (sq ? 0.5 * sd * u : (0.35 + 0.5 * h(8)) * sd * smooth((u - 0.6) / 0.4)), id: 3000 + i, dark: smooth((f - 92) / 5) };
};
type Head = { x: number; y: number; r: number; frog: boolean; d: number };
/** the free room (0..1 of the wanted size) of a note at p */
const room = (B: CamB, p: V3, s: number, heads: Head[], text: boolean, keep: number[][] = []): number => {
  const [nx, ny, d] = ndc(B, p); if (d < 0.55) return 0; const x = (nx + 1) * 720, y = (1 - ny) * 1280, r = (s * 0.66 / visH(B, d)) * 2560; if (x < -r || x > 1440 + r || y < -r || y > 2560 + r) return 0;
  const rect = (x0: number, y0: number, x1: number, y1: number) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1)); let k = Math.min(1, 250 / r) * smooth((d - 0.55) / 0.4);
  k = Math.min(k, rect(-400, -400, 0.47 * 1440, 0.135 * 2560) / r);
  for (const h of heads) { k = Math.min(k, (Math.hypot(x - h.x, y - (h.y - 0.12 * h.r)) - h.r * (h.frog ? 1.3 : 1.42)) / r); if (d < h.d + 0.1) k = Math.min(k, rect(h.x - (h.frog ? 1.1 : 1.45) * h.r, h.y, h.x + (h.frog ? 1.1 : 1.45) * h.r, 2700) / r); }
  for (const [a, b, c, e] of keep) k = Math.min(k, rect(a, b, c, e) / r);
  if (text) k = Math.min(k, Math.max(0.42, rect(0.1 * 1440, 0.13 * 2560, 0.9 * 1440, 0.33 * 2560) / r)); k = clamp01(k); return k * smooth((k - 0.2) / 0.22) * smooth((k * r - 37) / 20);
};
const GC = new Map<string, THREE.BufferGeometry>(), HM = new Map<string, THREE.MeshBasicMaterial>();
const halo = (c: string) => { let m = HM.get(c); if (!m) { const map = canvasTex("pkNoteHalo", 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 6, 64, 64, 64); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.35, "rgba(255,255,255,0.5)"); q.addColorStop(0.7, "rgba(255,255,255,0.12)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }); m = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(c).multiplyScalar(0.42), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }); HM.set(c, m); } return m; };
type Item = { g: THREE.Group; body: THREE.Mesh; halo: THREE.Mesh };
export class Notes {
  private pool = new Map<string, Item[]>(); private used = new Map<string, number>(); private root = new THREE.Group(); private hg = new THREE.PlaneGeometry(2.5, 2.5);
  constructor(parent: THREE.Object3D) { parent.add(this.root); }
  private item(k: Kind, c: string): Item {
    const key = k + c, a = this.pool.get(key) ?? [], n = this.used.get(key) ?? 0; this.pool.set(key, a); this.used.set(key, n + 1); if (a[n]) return a[n];
    let g = GC.get(key); if (!g) { g = geo(k, c); GC.set(key, g); } const o = new THREE.Group(), body = mesh(g, pmat("gloss", 0.58), false), h = new THREE.Mesh(this.hg, halo(c)); body.receiveShadow = false; h.position.z = -0.35; h.layers.set(NOINK); h.frustumCulled = false; h.renderOrder = 6; o.add(body, h); this.root.add(o); a.push({ g: o, body, halo: h }); return a[n];
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    this.used.clear(); const id = shotAt(f).id, B = camB(id, f), text = hookSide(f), L: St[] = [];
    NOTES.forEach((n) => { const s = noteAt(n, f); if (s.on) L.push({ kind: n.kind, col: n.col, p: s.p, s: s.s * (n.tiny ? 2.2 : n.where === "lot" ? 1.3 : 1.3), rz: s.rz, id: n.i, free: n.tiny }); });
    if (f >= 92 && f < 118) for (let i = 0; i < NL; i++) L.push({ ...leaf(i, f), free: true });
    if (shotAt(f).place === "street") DEEP.forEach(({ n, z }) => { const s = noteAt(n, f); if (s.on) { const e = smooth((hookSide(f) && f > 700 ? f - 818 - n.f0 : Math.min(f, 92) - n.f0) / 9); L.push({ kind: n.kind, col: n.col, p: [s.p[0], s.p[1], s.p[2] + z * e], s: s.s, rz: s.rz, id: n.i }); } });
    if (id === 4 ? f >= BEAT.blast : f >= BEAT.knob && !text) WAVES.forEach((w, j) => { if ((w[4] === "lot") !== (id === 4)) return; for (let i = 0; i < w[1]; i++) { const s = waveNote(j, i, f); if (s) L.push(s); } });
    if (L.length) {
      const heads: Head[] = []; for (const w of inShot(id) as Who[]) { const [x, y, r] = headScr(id, f / FPS, w); if (isFinite(x + y + r) && r > 0) heads.push({ x, y, r, frog: w === "frog", d: ((w === "frog" ? 0.21 : 0.22) * 2560) / (r * 2 * B.th) }); }
      const M = LOT_CARS[2].p, bank = id === 4 && f < 538, keep = f >= 780 && f < 800 ? [[signAt("eye", f), 1.8, 1.25], [signAt("ear", f), 1.8, 1.25], [BOX, 2.1, 1.0]].map(([p, w, h]) => { const [x, y, d] = ndc(B, p as V3), k = 2560 / visH(B, d); return [(x + 1) * 720 - (w as number) * k, (1 - y) * 1280 - (h as number) * k, (x + 1) * 720 + (w as number) * k, (1 - y) * 1280 + (h as number) * k]; }) : [];   // (780: the ear sign + the jar come back to full: nothing flies across them)
      // the BLAST: a note behind the big dust bank would only show its ink through the cloud: it comes out over the top / past the sides
      const hid = (p: V3) => (bank && p[2] < M[2] + 0.1 ? Math.max(smooth((p[1] - M[1] - 2.1) / 0.35), smooth((Math.abs(p[0] - M[0]) - 2.3) / 0.4)) : 1);
      for (const q of L) { const s = q.free ? q.s : q.s * hid(q.p) * room(B, q.p, q.s, heads, text, keep); if (s < (bank ? 0.1 : 0.012)) continue; const it = this.item(q.kind, q.col); it.g.visible = true; it.halo.visible = (q.dark ?? 0) < 0.99; it.halo.scale.setScalar(1 - 0.9 * (q.dark ?? 0)); it.g.position.set(...q.p); it.g.quaternion.copy(cam.quaternion); it.g.rotateZ(q.rz + (q.free ? 0 : 0.95 * (hash2(q.id, 33) - 0.5))); it.g.scale.setScalar(s); it.body.rotation.set(0.18 * Math.sin(f * 0.17 + q.id * 1.3), 0.42 * Math.sin(f * 0.2 + q.id), 0); }
    }
    for (const [k, a] of this.pool) for (let i = this.used.get(k) ?? 0; i < a.length; i++) a[i].g.visible = false;
  }
}
