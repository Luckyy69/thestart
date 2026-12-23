// OWNER: lead (sets). THE THRONE HALL and its GATE BAY (one long hall): rounded square blocks everywhere, two broad walls for the army, the top step for THE OLD DOG, one giant square window with a stormy sky, broad square banners that turn over, the wide balustrade with gold
// squares, the velvet ledge with the puppy's cushion, the giant square gate with the low sun. EVERY colour is a pair "storm|candy": the wave (pv_mat FL) turns it over. No poles, no torches, no chains, no round columns.
import * as THREE from "three";
import { Bat, TRS } from "./pv_bat";
import { landMat, cleanMat } from "./pv_mat";
import { ramp, CloudCards } from "./pv_skit";
import { rbox, sph, canvasTex } from "./pv_pkit";
import { NOINK } from "../bridge/ink";
import { Glows } from "./pv_glow";
import { K2, RAIL, LEDGE, PUP, TIER, DAIS, SHOTS, LOOK_RAMPS, hash2, bannerK, partAt, frameAt, smooth, ring, flipAt, FPS } from "./story";
const ST = "#474a78|#ffb6d4", ST2 = "#3d4070|#ffc6de", ST3 = "#525688|#ffd2e4", DK = "#23254a|#e27fb4", TRIM = "#6d72a8|#fff1d6", TOPS = "#7478ae|#ffe4c4", GOLD = "#e8a02c|#ffd04a";
/** how much of the sky is candy (0 .. 1) / storm / clear gold */
export const skyMix = (id: number, f: number) => { let k: Record<string, number> = { [SHOTS[id - 1].look]: 1 }; for (const [i, , to, a, b] of LOOK_RAMPS) if (i === id && f > a) { const g = smooth((f - a) / (b - a)); k = Object.fromEntries([...Object.entries(k).map(([q, v]) => [q, v * (1 - g)]), [to, (k[to] ?? 0) * (1 - g) + g]]); } return k; };
/** a wall of rounded square blocks: x0 .. x1, y0 .. y1, its front face at z */
const blocks = (b: Bat, x0: number, x1: number, y0: number, y1: number, z: number, bh = 0.26, bw = 0.5, seed = 0, dep = 0.12) => {
  const L = landMat(); b.box(L, x0, y0, z - 0.4, x1, y1, z - 0.03, DK); const n = Math.max(1, Math.round((y1 - y0) / bh)), h = (y1 - y0) / n;
  for (let r = 0; r < n; r++) { let x = x0 - (r % 2) * bw * 0.5; let i = 0; while (x < x1 - 0.02) { const w = bw * (0.86 + 0.28 * hash2(r + seed, i + 3)), a = Math.max(x0, x), e = Math.min(x1, x + w); if (e - a > 0.07) b.rbox(L, e - a - 0.022, h - 0.022, dep, 0.03, TRS((a + e) / 2, y0 + (r + 0.5) * h, z - dep / 2 + 0.012 * hash2(r, i + seed)), [ST, ST2, ST3][Math.floor(3 * hash2(i + seed, r + 7)) % 3], 2); x += w; i++; } }
};
/** a square moulding round an opening */
const mould = (b: Bat, x0: number, x1: number, y0: number, y1: number, z: number, w = 0.2, d = 0.3) => { const L = landMat(), n = Math.max(2, Math.round((y1 - y0) / 0.52)), h = (y1 - y0) / n; for (const [x, s] of [[x0, -1], [x1, 1]]) for (let i = 0; i < n; i++) b.rbox(L, w + (i % 2 ? 0.07 : 0), h - 0.02, d, 0.035, TRS(x + s * (w / 2 + (i % 2 ? 0.035 : 0)), y0 + (i + 0.5) * h, z), i % 2 ? TRIM : TOPS, 2); const m = 7, W = x1 - x0 + 2 * w + 0.2, q = W / m; for (let i = 0; i < m; i++) b.rbox(L, q - 0.02, w * 1.5 + (i === 3 ? 0.14 : 0), d + (i === 3 ? 0.05 : 0), 0.035, TRS(x0 - w - 0.1 + (i + 0.5) * q, y1 + w * 0.75 + (i === 3 ? 0.03 : 0), z), i % 2 ? TRIM : TOPS, 2); };
const ZB = -4.6;
export class Hall {
  root = new THREE.Group(); private ban: { g: THREE.Group; x: number; y: number; z: number }[] = []; private storm: CloudCards; private candy: CloudCards; private white: CloudCards; private frame = new THREE.Group(); private cush = new THREE.Group(); private sun: Glows; private k2 = new THREE.Group(); private k1 = new THREE.Group(); private led = new THREE.Group();
  constructor() {
    const R = this.root, L = landMat(), G = cleanMat(), b = new Bat(), c = new Bat();
    // ---- THE BALUSTRADE (its broad top = the calm strip under the words)
    const zf = RAIL.z1, zc = (RAIL.z0 + RAIL.z1) / 2; b.box(L, -4, -0.2, RAIL.z0 + 0.02, 7, RAIL.top - 0.09, zf - 0.04, "#2c2f58|#f49ac6"); b.rbox(G, 11, 0.1, RAIL.z1 - RAIL.z0, 0.03, TRS(1.5, RAIL.top - 0.05, zc), "#5a5e94|#f7a6cc", 3); b.rbox(G, 11, 0.05, 0.06, 0.02, TRS(1.5, RAIL.top - 0.13, zf - 0.01), GOLD, 3);
    for (let i = -4; i < 8; i++) { const x = i * 0.9; for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) b.rbox(L, 0.43, 0.23, 0.08, 0.03, TRS(x + q * 0.45 + (r % 2) * 0.22, 0.58 - r * 0.25, zf - 0.03), [ST, ST2, ST3][(i * 2 + q + r + 30) % 3], 2); }
    for (const x of [-0.72, 0.36, 1.44, 2.88, 3.96, 5.04]) { b.rbox(G, 0.5, 0.5, 0.07, 0.05, TRS(x, 0.4, zf + 0.02), GOLD, 4); b.rbox(G, 0.42, 0.42, 0.05, 0.04, TRS(x, 0.4, zf + 0.045), "#8e1836|#ff6fa8", 4); b.rbox(G, 0.19, 0.19, 0.05, 0.025, TRS(x, 0.4, zf + 0.065, 0, 0, Math.PI / 4), "#ffc23a|#fff4d8", 3); }
    // ---- the floor behind it, THE TIERS of the army
    b.box(L, -4, -0.1, -1.4, 7, 0, RAIL.z0, DK);
    TIER.forEach((T, i) => { blocks(b, -3.6, 7, i ? 1.0 : 0.3, T.wt - 0.07, T.wz, 0.24, 0.52, 11 * i + 3); b.rbox(G, 10.8, 0.1, 0.36, 0.03, TRS(1.6, T.wt - 0.05, T.wz - 0.1), i ? "#676ba4|#ffe0c0" : "#5f639a|#ffd8ba", 3); b.box(L, -4, T.y - 0.1, T.wz - 0.75, 7, T.y, T.wz - 0.1, DK); for (let q = 0; q < 12; q++) { const x = -3.3 + q * 0.9 + (i ? 0.45 : 0); b.rbox(G, 0.2, 0.2, 0.04, 0.03, TRS(x, T.wt - 0.27, T.wz + 0.02), GOLD, 3); b.rbox(G, 0.1, 0.1, 0.04, 0.02, TRS(x, T.wt - 0.27, T.wz + 0.035), "#7a2446|#ff8fbc", 2); } });
    // ---- THE TOP STEP with the old dog
    const D = this.k1, d = new Bat(); blocks(d, -1.5, 1.5, 1.7, DAIS[1] - 0.08, -2.72, 0.24, 0.5, 40); d.rbox(G, 3.1, 0.11, 1.0, 0.03, TRS(0, DAIS[1] - 0.055, -3.14), TOPS, 3); d.rbox(G, 1.9, 0.045, 0.86, 0.02, TRS(0, DAIS[1] + 0.012, -3.1), "#8e1836|#ff86b8", 3); d.rbox(G, 1.9, 0.2, 0.03, 0.012, TRS(0, DAIS[1] - 0.08, -2.625), "#8e1836|#ff86b8", 3); d.rbox(G, 1.9, 0.045, 0.036, 0.012, TRS(0, DAIS[1] - 0.17, -2.62), GOLD, 3);
    // ---- THE BACK WALL with the giant square window (K1), its neighbour on the left, THE GATE (K2)
    const W0 = 1.02, GX0 = K2[0] - 1.45, GX1 = K2[0] + 1.45; blocks(b, -4, -3.0, 0, 7, ZB, 0.36, 0.7, 60); blocks(b, -1.84, -W0, 0, 7, ZB, 0.36, 0.7, 61); blocks(b, W0, GX0, 0, 7, ZB, 0.36, 0.7, 62); blocks(b, GX1, 7.5, 0, 7, ZB, 0.36, 0.7, 63); blocks(b, -W0, W0, 0, 2.6, ZB, 0.36, 0.7, 64); blocks(b, -W0, W0, 5.3, 7, ZB, 0.36, 0.7, 65); blocks(b, -3.0, -1.84, 0, 2.6, ZB, 0.36, 0.7, 66); blocks(b, -3.0, -1.84, 5.3, 7, ZB, 0.36, 0.7, 67); blocks(b, GX0, GX1, 5.2, 7.2, ZB, 0.36, 0.7, 68);
    mould(b, -W0, W0, 2.6, 5.3, ZB + 0.05); mould(b, -3.0, -1.84, 2.6, 5.3, ZB + 0.05, 0.16); mould(b, GX0, GX1, 0, 5.0, ZB + 0.08, 0.3, 0.42);
    for (const x of [-0.36, 0.36]) b.rbox(L, 0.075, 2.7, 0.09, 0.02, TRS(x, 3.95, ZB - 0.1), "#2c2f5c|#fff0dc", 2); for (const y of [3.55, 4.45]) b.rbox(L, 2 * W0, 0.075, 0.09, 0.02, TRS(0, y, ZB - 0.1), "#2c2f5c|#fff0dc", 2); b.rbox(L, 0.075, 2.7, 0.09, 0.02, TRS(-2.42, 3.95, ZB - 0.1), "#2c2f5c|#fff0dc", 2); b.rbox(L, 1.16, 0.075, 0.09, 0.02, TRS(-2.42, 4.0, ZB - 0.1), "#2c2f5c|#fff0dc", 2);
    // ---- the wide land behind the gate: the bridge deck + square hills
    const o = new Bat(); o.add(ramp(rbox(3.0, 1.3, 11, 0.03, 2), TRS(K2[0] + 0.1, 0.45, -10.3), "#23264c|#f08ab8", "#585d92|#ffe0c0"), L); for (let i = 0; i < 9; i++) o.rbox(G, 2.9, 0.03, 0.9, 0.012, TRS(K2[0] + 0.1, 1.108, -5.6 - i * 1.15), i % 2 ? "#6a6ea4|#fff0d0" : "#5a5e94|#ffd4c0", 2);
    [[-46, 9, 24, 0], [-24, 7, 22, 1], [-4, 5.2, 20, 0], [14, 6.4, 21, 1], [34, 8.4, 24, 0], [56, 7.4, 26, 1]].forEach(([x, h, r, q], i) => o.add(ramp(sph(1, 0, 0, 0, r, h * 1.3, r * 0.6, 32), TRS(x + 3, -0.5, -70 - 9 * q - i), q ? "#262a58|#c89af0" : "#2e3364|#8fdcc8", q ? "#4c5290|#e8c4ff" : "#565c98|#c4f6dc"), G)); o.build(R, false);
    // ---- THE LEDGE + THE CUSHION
    const lx = (LEDGE.x0 + LEDGE.x1) / 2, lw = LEDGE.x1 - LEDGE.x0; const e = new Bat(); e.rbox(L, lw, LEDGE.top - 0.08, 0.42, 0.03, TRS(lx, (LEDGE.top - 0.08) / 2, -0.02), ST2, 2); e.rbox(G, lw + 0.06, 0.09, 0.5, 0.025, TRS(lx, LEDGE.top - 0.045, 0), TOPS, 3); e.rbox(G, 0.5, 0.02, 0.51, 0.008, TRS(PUP[0], LEDGE.top + 0.006, 0), "#7a4ac8|#a884ff", 2); e.rbox(G, 0.5, 0.075, 0.02, 0.008, TRS(PUP[0], LEDGE.top - 0.035, 0.252), "#7a4ac8|#a884ff", 2);
    const cushion = (q: Bat, y: number, w: number, h: number, col: string) => { q.rbox(G, w, h, 0.38, h * 0.48, TRS(0, y + h / 2, 0), col, 5); for (const s of [-1, 1]) q.rbox(G, 0.05, 0.05, 0.05, 0.015, TRS(s * (w / 2), y + h / 2, 0.16, 0, 0, Math.PI / 4), "#ffc23a|#fff0a0", 2); };
    cushion(c, 0, 0.42, 0.085, "#d01c46|#ff5f9e"); c.build(this.cush, true); this.cush.position.set(PUP[0], LEDGE.top + 0.016, 0); R.add(this.cush); e.build(this.led, true); R.add(this.led); d.build(D, true); R.add(D);
    const hi = new Bat(); cushion(hi, 0.0, 0.46, 0.12, "#7a4ac8|#8f6cf4"); cushion(hi, 0.115, 0.42, 0.1, "#1fa8a0|#38d0c0"); hi.build(this.k2, true); this.k2.position.copy(this.cush.position); R.add(this.k2);
    b.build(R, true);
    // ---- THE BROAD BANNERS: storm side / candy side
    const cloth = (n: Bat, col: string, col2: string, em: string, z: number, ry: number) => { const s = new THREE.Shape(), w = 0.23, h = 1.55; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, -h); s.lineTo(w * 0.36, -h); s.lineTo(w * 0.36, -h + 0.14); s.lineTo(-w * 0.36, -h + 0.14); s.lineTo(-w * 0.36, -h); s.lineTo(-w, -h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }), m = (x: number, y: number, dz: number, rz = 0) => TRS(0, 0, 0, ry).multiply(TRS(x, y, z + dz, 0, 0, rz)); n.add(g, G, m(0, 0, 0), col); n.rbox(G, 2 * w + 0.02, 0.07, 0.03, 0.01, m(0, -0.12, 0.01), col2, 2); n.rbox(G, 0.27, 0.27, 0.03, 0.03, m(0, -0.64, 0.015, Math.PI / 4), col2, 3); n.rbox(G, 0.155, 0.155, 0.03, 0.02, m(0, -0.64, 0.03, Math.PI / 4), em, 3); n.rbox(G, 2 * w + 0.002, 0.05, 0.02, 0.008, m(0, -1.18, 0.008), col2, 2); };
    const put = (x: number, y: number, z: number, i: number) => { const g = new THREE.Group(), n = new Bat(), cc = [["#ff9ccb", "#fff2c0", "#ff5f9e"], ["#8fe6d0", "#ffffff", "#ff8fbc"], ["#bfa4ff", "#fff2c0", "#7a5af0"], ["#ffdb74", "#ffffff", "#ff8a5a"]][i % 4]; cloth(n, "#a01838", "#ffc23a", "#23214a", 0.004, 0); cloth(n, cc[0], cc[1], cc[2], 0.004, Math.PI); n.rbox(G, 0.6, 0.1, 0.1, 0.025, TRS(0, 0.02, 0), "#ffc23a", 3); n.build(g, true); g.position.set(x, y, z); R.add(g); this.ban.push({ g, x, y: y - 0.7, z }); };
    put(-1.12, 4.62, -3.95, 0); put(1.12, 4.62, -3.95, 1); put(-1.82 - 0.02, 4.62, -3.95, 2); put(1.72, 4.62, -4.2, 3); put(GX1 + 0.42, 4.5, -4.2, 0); put(GX0 - 0.0, 9, -4.2, 2);
    // ---- the skies
    const A: [number, number, number][] = [[-46, 12, 40], [-30, 24, 38], [-16, 10, 34], [-7, 21, 34], [4, 32, 40], [6, 12, 32], [17, 23, 36], [27, 11, 36], [36, 26, 40], [48, 14, 40], [-22, 38, 44], [22, 40, 44], [0, 46, 46]];
    this.storm = new CloudCards(R, "pvSto", A, 420, 0, "#7f8cd0", "#4c569c", "#2f356e", "#1a1c44", 0); this.candy = new CloudCards(R, "pvCan", [[-34, 9, 26], [-19, 20, 24], [-9, 8, 20], [2, 24, 26], [12, 9, 22], [22, 20, 24], [33, 10, 26], [-5, 38, 30], [18, 40, 30]], 410, 0, "#ffffff", "#ffe2f0", "#ffb4d8", "#c89cf4", 1); this.white = new CloudCards(R, "pvGol", [[-24, 6, 24], [-13, 13, 22], [10, 8, 20], [21, 13, 24], [32, 6, 26]], 400, 0, "#fff3c0", "#ffc27a", "#f08a7a", "#a45a9c", 2);
    this.sun = new Glows(R, [{ p: new THREE.Vector3(0, 0, 0), s: 1 }, { p: new THREE.Vector3(0, 0, 0), s: 1 }], 0.3, true);
    // ---- THE GOLDEN FRAME of the family portrait
    const F = new Bat(), fw = 1.5, fh = 1.96, bw = 0.105, bl = 0.18, fz = 0; F.rbox(G, fw, bl, 0.07, 0.03, TRS(0, bl / 2, fz), "#ffc23a", 4); F.rbox(G, fw, bw * 1.2, 0.07, 0.03, TRS(0, fh - bw * 0.6, fz), "#ffc23a", 4); for (const s of [-1, 1]) F.rbox(G, bw, fh, 0.065, 0.03, TRS(s * (fw - bw) / 2, fh / 2, fz), "#ffc23a", 4);
    F.rbox(G, fw - 0.2, bl * 0.56, 0.03, 0.02, TRS(0, bl / 2, 0.032), "#b8641e", 3); for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { F.rbox(G, 0.2, 0.2, 0.09, 0.035, TRS(x * (fw / 2 - 0.065), y ? fh - 0.065 : bl / 2, 0), "#ffd65a", 4); F.rbox(G, 0.1, 0.1, 0.04, 0.02, TRS(x * (fw / 2 - 0.065), y ? fh - 0.065 : bl / 2, 0.04, 0, 0, Math.PI / 4), "#ff5f9e", 3); } F.build(this.frame, true); R.add(this.frame);
    void NOINK; void canvasTex; void FPS;
  }
  update(id: number, f: number) {
    const S = SHOTS[id - 1], gate = S.place === "gate", T = f / FPS, m = skyMix(id, f), W = new THREE.Color("#ffffff"), pt = partAt(f); this.k1.visible = !gate; this.cush.visible = this.led.visible = !gate && id !== 20; this.k2.visible = id === 17; this.cush.position.y = LEDGE.top + 0.016 + (id === 17 ? 0.215 : 0);
    const gold = m.gold ?? 0, candy = m.pastel ?? 0, sto = (m.storm ?? 0) + (m.dusk ?? 0) + gold; this.storm.part = 260 * pt; this.storm.update(T * 3, W.clone().lerp(new THREE.Color("#ffb08a"), 0.55 * gold).lerp(new THREE.Color("#c86a9a"), 0.35 * (m.dusk ?? 0)), sto * (1 - 0.85 * smooth((pt - 0.5) * 2))); this.candy.update(T * 3, W, candy); this.white.update(T * 3, W, gold * smooth((pt - 0.4) / 0.6));
    const sk = gold * smooth((pt - 0.2) / 0.7), sx = gate ? K2[0] - 22 : -52; this.sun.pos(0, new THREE.Vector3(sx, 78, -300), 150); this.sun.pos(1, new THREE.Vector3(sx, 78, -299), 34); this.sun.col(0, new THREE.Color("#ff9a3a"), 0.85 * sk); this.sun.col(1, new THREE.Color("#fff0b0"), 3.2 * sk); this.sun.commit(sk > 0.01);
    for (const q of this.ban) { const k = bannerK(q.x, q.y, q.z + 3.2, f), k0 = bannerK(q.x, q.y, q.z + 3.2, f - 3); q.g.rotation.y = Math.PI * (k + 0.14 * (k - k0) * (1 - Math.abs(2 * k - 1)) + 0.03 * Math.sin(f * 0.11 + q.x * 3) * (k > 0.99 || k < 0.01 ? 1 : 0)); }
    const F = frameAt(f); this.frame.visible = F.on; if (F.on) { this.frame.position.set(0.13, 0.74 + F.y + 0.98 * (1 - F.k), 1.02); this.frame.scale.set(F.k, F.k, 1); this.frame.rotation.z = F.rot; }
    void ring; void flipAt;
  }
}
