// OWNER: agent a (sets). THE FAIR, the ONE backdrop every place shares (it moves with the place's origin): the WET boardwalk (it mirrors the sky + the wheel), the sea to the horizon, striped tents (WIDE
// cones, no finials, lamp-lit eaves, a warm glow in the doorway), pastel stalls, round planters, THE FERRIS WHEEL (a solid double rim, broad spokes, a striped heart, round cabins with lit windows),
// the lamp ARCS (round lamps, NO cables). The wheel + the lamps are placed per cut: sets_stagecraft. Their light: story bulbK / wheelK.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, cylY } from "./props_kit";
import { hm, hp, um, wetMat, WET } from "./sets_mat";
import { ramp, mul, mixH, bush } from "./sets_phkit";
import { Bulbs, BulbItem } from "./lightfx_kit";
import { nightK } from "./sets_sky";
import { ORIGIN, Place, EG_PAL as P, bulbK, wheelK, wheelA, hash2, cycSin } from "./story";
import { ARCS, fromScr, inCorner, wheelPos } from "./sets_stagecraft";
type Grp = "L" | "C" | "R" | "T" | "P";
/** [x, z, radius, wall height, roof height, colour, group: L = only where the sea may be covered at the left; T = the two roofs of the sunset, P = the roofs behind the terrace wall] */
const sunL = fromScr(205, 0.5, 0.6, 14).p, sunR = fromScr(205, 0.885, 0.6, 16).p;
const pA = fromScr(680, 0.52, 0.72, 13).p, pB = fromScr(680, 0.02, 0.7, 15).p, pC = fromScr(680, 1.02, 0.69, 14).p;
const TENTS: [number, number, number, number, number, string, Grp][] = [[-10.5, -15, 3.4, 2.6, 3.0, P.coral, "L"], [-5.4, -17, 2.8, 2.6, 2.6, P.violet, "L"], [4.6, -15.5, 3.0, 2.6, 2.8, P.coral, "C"], [10.6, -13, 3.6, 2.8, 3.2, P.teal, "R"], [16, -9, 3.2, 2.6, 2.8, P.pink, "R"], [-15.5, -8, 3.2, 2.6, 2.8, P.teal, "L"], [sunL[0], sunL[2], 1.75, sunL[1] + 0.1, 1.9, P.coral, "T"], [sunR[0], sunR[2], 1.75, sunR[1] + 0.1, 2.0, P.teal, "T"], [pA[0], pA[2], 1.5, pA[1] + 0.1, 1.55, P.coral, "P"], [pB[0], pB[2], 2.0, pB[1] + 0.1, 1.9, P.teal, "P"], [pC[0], pC[2], 2.1, pC[1] + 0.1, 1.8, P.pink, "P"]];
const STALLS: [number, number, string, Grp][] = [[-6.2, -8.6, P.mint, "L"], [6.4, -8.2, P.pink, "R"], [2.2, -9.6, "#ffd98a", "C"]];
const LAMP = ["#ffc85a", "#ff9f5a", "#ffe08a"];
/** a flat ring r0..r1 with a small bevel (unit wheel) */
const band = (r0: number, r1: number, d: number, z: number) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(h); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 72 }); g.translate(0, 0, z - d / 2); return g; };
class Wheel {
  g = new THREE.Group(); private rot = new THREE.Group(); private cab: THREE.Group[] = []; private bulbs: Bulbs; private N = 12; private win = um("phWheelWin", { color: "#ffd98a", fog: false }) as THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D) {   // unit wheel: R = 1
    parent.add(this.g); this.g.add(this.rot); const m = hm("phWheel", { vertexColors: true }), b = new Bat(), N = this.N;
    // the double rim, tied by chunky pads
    b.add(band(0.955, 1.02, 0.07, 0), m, undefined, P.cream); b.add(band(0.835, 0.885, 0.07, 0), m, undefined, P.coral); for (let i = 0; i < 24; i++) { const a = ((i + 0.5) / 24) * Math.PI * 2; b.add(rbox(0.1, 0.075, 0.05, 0.018, 3), m, TRS(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0, 0, 0, a), i % 2 ? P.gold : P.pink); }
    // broad tapered spokes
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, s = new THREE.Shape(); s.moveTo(0.3, -0.03); s.lineTo(0.85, -0.02); s.lineTo(0.85, 0.02); s.lineTo(0.3, 0.03); s.closePath(); b.add(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), m, TRS(0, 0, -0.03, 0, 0, a), i % 2 ? P.cream : "#ffcf6a"); }
    // the striped heart: twelve painted sectors, a scalloped edge, a round boss
    for (let i = 0; i < N; i++) { const a0 = (i / N) * Math.PI * 2, c = i % 2 ? P.cream : [P.coral, P.teal, P.violet][(i / 2) % 3]; b.add(new THREE.CircleGeometry(0.37, 12, a0, (Math.PI * 2) / N), m, TRS(0, 0, 0.045), c); const am = a0 + Math.PI / N; b.add(sph(0.098, 0, 0, 0, 1, 1, 0.3, 18), m, TRS(Math.cos(am) * 0.37, Math.sin(am) * 0.37, 0.01), c); }
    b.add(band(0.335, 0.365, 0.05, 0.05), m, undefined, P.gold); b.add(sph(0.13, 0, 0, 0.05, 1, 1, 0.45, 30), m, undefined, P.coral); b.add(sph(0.075, 0, 0, 0.1, 1, 1, 0.45, 22), m, undefined, P.goldHi); b.build(this.rot);
    // the cabins: a round bowl, a band of lit windows, a wide round roof
    for (let i = 0; i < N; i++) { const c = new THREE.Group(), q = new Bat(), col = [P.coral, P.teal, P.gold, P.pink][i % 4]; q.add(ramp(sph(0.112, 0, 0, 0, 1, 0.82, 0.85, 24), TRS(0, -0.125, 0.06), mul(col, 0.62), col), m); q.add(cylY(0.1, 0.075, 0, -0.085, 0.06, 26), this.win); q.add(cylY(0.117, 0.02, 0, -0.12, 0.06, 26), m, undefined, P.goldHi); q.add(ramp(sph(0.124, 0, 0, 0, 1, 0.62, 0.95, 24), TRS(0, -0.035, 0.06), mul(P.cream, 0.82), P.cream), m); q.build(c); this.g.add(c); this.cab.push(c); }
    const it: BulbItem[] = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; it.push({ p: [Math.cos(a) * 0.988, Math.sin(a) * 0.988, 0.06], r: 0.021, u: i / 48, col: i % 2 ? "#ffe9a8" : "#ffb648" }); } for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; it.push({ p: [Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0.06], r: 0.0145, u: i / 24, col: "#ff9a6a" }); } for (let s = 0; s < 12; s++) for (let j = 0; j < 3; j++) { const a = (s / 12) * Math.PI * 2, r = 0.51 + j * 0.115; it.push({ p: [Math.cos(a) * r, Math.sin(a) * r, 0.03], r: 0.0125, u: j / 3, col: "#ffd070" }); }
    this.bulbs = new Bulbs(this.rot, it, 7.5, 0.5, 0.7);
    // the stand: one broad solid painted foot with a gold edge (never two thin legs), its base always far below the picture
    const tri = (w0: number, w1: number, y1: number, z: number, d: number) => { const sh = new THREE.Shape(); sh.moveTo(-w1, y1); sh.lineTo(-w0, 0.02); sh.absarc(0, 0.02, w0, Math.PI, 0, true); sh.lineTo(w1, y1); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 20 }); g.translate(0, 0, z); return g; };
    const st = new Bat(); st.add(ramp(tri(0.2, 1.05, -2.4, -0.2, 0.06), TRS(0, 0, 0), "#4a2a8c", "#6a4ac0"), m); st.add(ramp(tri(0.15, 0.96, -2.4, -0.13, 0.03), TRS(0, 0, 0), "#5a38a4", "#8a6ae0"), m); st.build(this.g);
  }
  update(f: number, w: [number, number, number, number] | null) {
    this.g.visible = !!w; if (!w) { this.bulbs.update(() => 0, false); return; }
    const A = wheelA(f), k = wheelK(f), gl = Math.min(1, k) * 0.16 + Math.max(0, k - 1) * 0.5; hm("phWheel").color.setRGB(1 + gl, 1 + 0.7 * gl, 1 + 0.25 * gl); this.g.position.set(w[0], w[1], w[2]); this.g.scale.setScalar(w[3]); this.rot.rotation.z = A; this.cab.forEach((c, i) => { const a = A + ((i + 0.5) / this.N) * Math.PI * 2; c.position.set(Math.cos(a) * 0.988, Math.sin(a) * 0.988, 0.02); c.rotation.z = 0.05 * cycSin(f, 0.5, i / 12); });
    this.win.color.set("#8a6a9a").lerp(new THREE.Color("#ffcf70"), Math.min(1, k)).multiplyScalar(0.9 + 0.5 * k); this.bulbs.gain = 1 + 1.6 * Math.max(0, k - 1.1); this.bulbs.update((u, i) => (k <= 0 ? 0 : k * (0.9 + 0.1 * Math.sin(i * 1.3 + f * 0.13)) * (k < 1 && f < 240 ? Math.min(1, Math.max(0, (k * 1.35 - 0.35 * u) / 0.9)) : 1)), true);
  }
}
export class Fair {
  root = new THREE.Group(); private grp: Record<Grp, THREE.Group> = { L: new THREE.Group(), C: new THREE.Group(), R: new THREE.Group(), T: new THREE.Group(), P: new THREE.Group() }; private eaves: Partial<Record<Grp, Bulbs>> = {}; private wheel: Wheel; private arcs: { a: number; b: number; l: Bulbs }[]; private low = new THREE.Group(); private door = um("phDoor", { color: "#ffb45a", fog: false }) as THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D) {
    parent.add(this.root); this.root.add(this.grp.L, this.grp.C, this.grp.R, this.grp.T, this.grp.P, this.low); const m = hm("phFair", { vertexColors: true }), gl = wetMat("phWet"), b = new Bat(); void hp;
    // the wet boards (they run toward the sea: wide, warm, three tones, staggered ends) + the round sea wall
    for (let i = 0; i < 46; i++) for (let j = 0; j < 3; j++) { const k = (i * 2 + j * 3 + Math.floor(3 * hash2(i, j))) % 4, L = 5.2, z0 = 3.4 - 1.7 * (i % 3) + (i % 3 === 0 ? 0 : 1.7) - j * L; b.add(ramp(rbox(0.705, 0.1, L + 0.01, 0.02, 2), TRS(-16 + i * 0.7, -0.05, z0 - L / 2), [P.plankDk, "#93504a", "#7f4450", "#8c4c4a"][k], [P.plank, "#c87c54", "#a85e4c", "#d08a58"][k]), gl); }
    b.add(ramp(rbox(34, 0.62, 0.6, 0.28, 5), TRS(0, 0.2, -12.6), mul(P.violet, 0.6), "#a88ae8"), m); b.build(this.low);
    // the sea: a far plane, warm at the horizon
    const sg = new THREE.PlaneGeometry(900, 500, 1, 24); sg.rotateX(-Math.PI / 2); sg.translate(0, -1.1, -262); const sp = sg.getAttribute("position"), sc = new Float32Array(sp.count * 3), A = new THREE.Color(P.sea), Z = new THREE.Color(P.seaHi), c = new THREE.Color(); for (let i = 0; i < sp.count; i++) { c.copy(A).lerp(Z, Math.min(1, Math.max(0, (-sp.getZ(i) - 20) / 260))); sc.set([c.r, c.g, c.b], i * 3); } sg.setAttribute("color", new THREE.BufferAttribute(sc, 3)); const sea = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true })); sea.layers.set(NOINK); this.root.add(sea);
    for (const G of ["L", "C", "R", "T", "P"] as const) {
      const t = new Bat(), fl = new Bat(), ev: BulbItem[] = [];
      for (const [x, z, r, h, rh, col, k] of TENTS) if (k === G) {
        const n = 16, y0 = -0.1, da = (Math.PI * 2) / n;
        for (let i = 0; i < n; i++) {
          const a0 = i * da, cc = i % 2 ? P.cream : col, am = a0 + da / 2, sn = Math.sin(am), cs = Math.cos(am);
          t.add(ramp(new THREE.CylinderGeometry(r, r, h, 3, 1, true, a0, da), TRS(x, y0 + h / 2, z), mul(cc, 0.55), cc), m);
          // the roof: two steps (a soft hanging curve), a cream-gold band, big scallops
          t.add(ramp(new THREE.CylinderGeometry(r * 0.52, r * 1.16, rh * 0.42, 3, 1, true, a0, da), TRS(x, y0 + h + rh * 0.21, z), mul(cc, 0.8), cc), m); t.add(ramp(new THREE.CylinderGeometry(0.05, r * 0.52, rh * 0.58, 3, 1, true, a0, da), TRS(x, y0 + h + rh * 0.71, z), mul(cc, 0.88), mixH(cc, "#ffffff", 0.12)), m);
          t.add(sph(0.62 * (r / 3), 0, 0, 0, 1.17, 0.7, 0.3, 16), m, TRS(x + sn * r * 1.12, y0 + h - 0.06, z + cs * r * 1.12, am), i % 2 ? col : P.cream);
          ev.push({ p: [x + sn * r * 1.2, y0 + h + 0.09, z + cs * r * 1.2], r: 0.042 * (r / 3) + 0.025, u: 0.5 + 0.5 * hash2(i, x), col: LAMP[i % 3] });
        }
        // the doorway toward the lens: a wide round-topped opening, warm inside, two drapes
        const dw = r * 0.34, dh = Math.min(h * 0.72, dw * 2.3), sh = new THREE.Shape(); sh.moveTo(-dw, 0); sh.lineTo(-dw, dh - dw); sh.absarc(0, dh - dw, dw, Math.PI, 0, true); sh.lineTo(dw, 0); sh.closePath(); const at = Math.atan2(-x, 2.4 - z); t.add(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false, curveSegments: 20 }), this.door, TRS(x + Math.sin(at) * r * 0.99, y0, z + Math.cos(at) * r * 0.99, at));
        for (const s of [-1, 1]) t.add(ramp(sph(dw * 0.62, 0, 0, 0, 0.72, 1.9, 0.26, 18), TRS(x + Math.sin(at) * r * 1.03 + s * Math.cos(at) * dw * 0.95, y0 + dh * 0.45, z + Math.cos(at) * r * 1.03 - s * Math.sin(at) * dw * 0.95, at), mul(col, 0.6), col), m);
      }
      for (const [x, z, col, k] of STALLS) if (k === G) {
        t.add(ramp(rbox(2.3, 1.0, 1.1, 0.14, 4), TRS(x, 0.5, z), mul(col, 0.62), col), m); for (let i = 0; i < 4; i++) t.add(ramp(rbox(0.44, 0.56, 0.06, 0.09, 4), TRS(x - 0.81 + i * 0.54, 0.46, z + 0.55), mul(P.cream, 0.7), P.cream), m); t.add(rbox(2.5, 0.14, 1.3, 0.07, 3), m, TRS(x, 1.05, z), P.cream); t.add(rbox(2.1, 1.5, 0.3, 0.1, 3), this.door, TRS(x, 1.8, z - 0.5)); for (const s of [-1, 1]) t.add(ramp(rbox(0.3, 1.6, 0.9, 0.1, 3), TRS(x + s * 1.08, 1.8, z - 0.1), mul(col, 0.6), col), m);
        for (let i = 0; i < 7; i++) { const cc = i % 2 ? P.cream : mixH(col, P.coral, 0.75), xi = x - 1.14 + i * 0.38; t.add(ramp(rbox(0.385, 0.16, 1.7, 0.07, 3), TRS(xi, 2.62, z + 0.1, 0, 0.32), mul(cc, 0.86), cc), m); t.add(sph(0.192, 0, 0, 0, 1, 0.8, 0.4, 14), m, TRS(xi, 2.3, z + 0.95), cc); ev.push({ p: [xi, 2.47, z + 1.02], r: 0.045, u: 0.5 + i / 14, col: LAMP[i % 3] }); }
        for (let j = 0; j < 2; j++) for (let i = 0; i < 5 - j; i++) { const cc = [P.gold, P.pink, P.teal, P.coral][(i + j) % 4]; t.add(ramp(sph(0.21, 0, 0, 0, 1, 1, 1, 18), TRS(x - 0.86 + (i + j * 0.5) * 0.43, 1.32 + j * 0.34, z - 0.02 - 0.1 * j), mul(cc, 0.7), cc), m); }
      }
      const sx = G === "L" ? -1 : 1; if (G === "L" || G === "R") for (const [x, z, s] of [[3.6, -6.4, 0.9], [8.6, -6.6, 1.1]]) { t.add(ramp(cylY(0.56 * s, 0.6 * s, 0, 0, 0, 30, 0.8 * s), TRS(sx * x, 0.3 * s, z), mul(P.coral, 0.55), P.coral), m); t.add(cylY(0.84 * s, 0.13 * s, sx * x, 0.58 * s, z, 34), m, undefined, P.goldHi); bush(t, m, sx * x, 0.6 * s, z, 0.95 * s, "#166a68", "#7fd08a", P.pink, fl, m); }
      t.build(this.grp[G]); fl.build(this.grp[G], false, NOINK); if (ev.length) this.eaves[G] = new Bulbs(this.grp[G], ev, 6, 0.36);
    }
    this.wheel = new Wheel(this.root);
    this.arcs = ARCS.map(({ a, b: e, ref, arcs }) => ({ a, b: e, l: new Bulbs(this.root, arcs.flatMap((q) => Array.from({ length: q.n }, (_, i): BulbItem => { const u = (i + 0.5) / q.n, s = fromScr(ref, q.x0 + (q.x1 - q.x0) * u, q.y0 + (q.y1 - q.y0) * u + q.sag * 4 * u * (1 - u), q.d); return { p: s.p, r: s.w * q.r * (0.94 + 0.12 * hash2(i, a)), u: (q.u0 ?? 0) + ((q.u1 ?? 1) - (q.u0 ?? 0)) * u, col: LAMP[i % 3] }; })).filter((q) => !inCorner(a, e, q.p)), 7, 0.62) }));
  }
  update(f: number, pl: Place) {
    this.root.position.set(...ORIGIN[pl]); const on = pl !== "stage", vis: Record<Grp, boolean> = { L: pl === "walk" || (f >= 270 && f < 311), C: (pl === "walk" || pl === "booth") && !(f >= 189 && f < 230), R: on, T: f >= 189 && f < 230, P: pl === "pier" }, n = nightK(f); this.root.visible = on;
    for (const G of ["L", "C", "R", "T", "P"] as const) { this.grp[G].visible = vis[G]; this.eaves[G]?.update((u, i) => (f < 260 ? bulbK(f, u) : 1 + 0.06 * cycSin(f, 1, hash2(i, 2))), on && vis[G]); }
    const w = on ? wheelPos(f) : null, k = wheelK(f); this.wheel.update(f, w); for (const q of this.arcs) q.l.update((u, i) => { const v = bulbK(f, u); return v > 1.02 || f < 260 ? v : v * (0.97 + 0.05 * cycSin(f, 1, hash2(i, 4))); }, on && f >= q.a && f < q.b);
    this.door.color.set("#c4603c").lerp(new THREE.Color("#ffb050"), n).multiplyScalar(0.8 + 0.45 * n);
    // what lies in the wet boards
    const o = ORIGIN[pl], st = pl === "stage"; WET.uW0.value.set(st ? "#c85a78" : "#ffc070").lerp(new THREE.Color(st ? "#c85a78" : "#ff6a80"), n); WET.uW1.value.set(st ? "#8a3a80" : "#ff8a90").lerp(new THREE.Color(st ? "#8a3a80" : "#b83ab8"), n); WET.uW2.value.set(st ? "#5a2468" : "#8a7ae0").lerp(new THREE.Color(st ? "#5a2468" : "#43309c"), n); WET.uWetK.value = st ? 0.5 : 0.85;
    if (w) WET.uWh.value.set(o[0] + w[0], o[1] + w[1], o[2] + w[2], w[3]); WET.uWhK.value = w ? k : 0; WET.uWhA.value = wheelA(f);
  }
}
