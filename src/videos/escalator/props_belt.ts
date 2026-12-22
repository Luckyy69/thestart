// OWNER: agent b (props). THE ESCALATOR (metro) + the three moving ones of the ride: one design. Wide grooved metal steps with a yellow safety edge, a comb plate, glossy wide flat side walls under a
// broad dark belt, brass lines, little round-ended lenses that are OFF while it sleeps. ONE MOTION FUNCTION: set(on, off, wake) with off = the step phase 0..1 (story beltOff / rideLevel): step k stands
// at level c = k + off; its tread = clamp(c) x RISE; it rises out of the comb plate at the foot and slides under the landing at the top; the belt glides with the same phase. wake(i) = lens i's glow 0..1.
import * as THREE from "three";
import { Batch, T, rbox, cylY, sph, extrude, mesh, tmat, glowSprite } from "./props_kit";
import { EscCol, stepTex, combTex, wallTex, beltTex, stepGeo, beltGeo, roundPath, PANEL, WALL_V } from "./props_metal";
import { NOINK } from "../bridge/ink";
import { V3, RUN, RISE } from "./story";
export type { EscCol };
/** foot / head = how far the walls + plates reach past the first / last step (m); near = the lens-side wall (false: a low panel under the treads, so the shoes stay in view) */
export type EscDef = { o: V3; deg: number; n: number; w: number; col: EscCol; nearWall: boolean; foot: number; head: number };
const SL = Math.atan2(RISE, RUN), PITCH_L = Math.hypot(RUN, RISE), TW = 0.4, BT = 0.085, UP = 0.4;
const LAMPC = new THREE.Color("#7dffae"), OFFC = new THREE.Color("#5c6a62"), ONC = new THREE.Color("#a8ffc4").multiplyScalar(1.55);
/** a plate in the (s, y) plane, `t` thick, standing at q; its uv = (s / PANEL, height below the wall's top line / WALL_V) */
const plate = (pts: [number, number][], t: number, q: number, top: (s: number) => number, bev = 0.02) => {
  const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const g = extrude(s, t, bev, 3), p = g.getAttribute("position"), uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / PANEL, Math.max(0.01, Math.min(0.99, 1 - (top(p.getX(i)) - p.getY(i)) / WALL_V))); return T(g, q, 0, 0, 0, Math.PI / 2, 0);
};
const pill = (w: number, h: number, t: number) => { const s = new THREE.Shape(), r = h / 2, a = w / 2 - r; s.moveTo(-a, -r); s.lineTo(a, -r); s.absarc(a, 0, r, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-a, r); s.absarc(-a, 0, r, Math.PI / 2, Math.PI * 1.5, false); return extrude(s, t, Math.min(0.008, t * 0.3), 2); };
/** a lens: unlit, without an ink line of its own (its brass bezel carries it) */
const lit = (g: THREE.BufferGeometry, m: THREE.Material) => { const o = mesh(g, m, false); o.receiveShadow = false; o.layers.set(NOINK); return o; };
export class Escal {
  root = new THREE.Group(); private steps: THREE.Group[] = []; private belts: THREE.Texture; private lens: THREE.MeshBasicMaterial[] = []; private y0: number; private skin: { m: THREE.MeshPhongMaterial; e: number }[] = []; private lamp = new THREE.MeshPhongMaterial({ color: "#a9b8a4", specular: new THREE.Color(0.7, 0.7, 0.7), shininess: 70 }); private glow = glowSprite("esWake", "rgba(190,255,210,.85)", "rgba(110,240,170,.28)");
  constructor(parent: THREE.Object3D, public d: EscDef) {
    const { n, w, col } = d, S = n * RUN, H = n * RISE; this.root.position.set(...d.o); this.y0 = d.o[1]; this.root.rotation.y = -(d.deg * Math.PI) / 180; parent.add(this.root);
    const metal = { specular: new THREE.Color(0.32, 0.32, 0.3), shininess: 46 }, gloss = { specular: new THREE.Color(0.55, 0.55, 0.5), shininess: 80 };
    // one step
    const proto = new THREE.Group(), b = new Batch(0.2); b.add(T(rbox(w - 0.02, 0.5, RUN - 0.012, 0.01), 0, -0.262, -RUN / 2 - 0.002), col.riserLo); b.build(proto);
    proto.add(mesh(stepGeo(w, RUN), tmat(stepTex(col, w, RUN), 0.2, metal))); for (let k = 0; k <= n + 1; k++) { const c = proto.clone(); this.root.add(c); this.steps.push(c); }
    // the walls: the belt's top line = the steps' nose line + UP, level at the foot and on the landing, round at both ends
    const nose = (s: number) => (s / RUN + 1) * RISE, yf = nose(-0.2) + UP, long = d.foot > 0.5, yt = long ? H + 0.5 : nose(-d.foot) + UP + H, st = ((yt - UP) / RISE - 1) * RUN, top = (s: number) => Math.max(long ? yf : -9, Math.min(yt, nose(s) + UP));
    const hi: [number, number][] = long ? [[-d.foot, 0.06], [-d.foot, yf], [-0.2, yf], [st, yt], [S + d.head, yt], [S + d.head, H - 0.1]] : [[-d.foot, yt - H], [st, yt], [S + d.head, yt]], hr = long ? [0.24, 0.3, 0.4, 0.16] : [0.3];   // (the ride: open ends that butt against the next belt)
    const lo: [number, number][] = [[-d.foot, -1.6], [-d.foot, -0.05], [0.0, -0.05], [S, H - 0.06], [S + d.head, H - 0.06], [S + d.head, H - 1.6]], lr = [0.05, 0.1, 0.1, 0.05];
    const wm = tmat(wallTex(col), 0.24, gloss), bt = beltTex(col).clone(); bt.needsUpdate = true; this.belts = bt; const bm = tmat(bt, 0.2, { specular: new THREE.Color(0.22, 0.2, 0.26), shininess: 30, side: THREE.DoubleSide }), B = new Batch(0.24); this.skin = [{ m: wm as THREE.MeshPhongMaterial, e: 0.24 }, { m: bm as THREE.MeshPhongMaterial, e: 0.2 }];
    const wall = (q: number, low: boolean) => {
      const sg = Math.sign(q), t = low ? 0.16 : TW, y = q + sg * (t / 2 + 0.012), P = roundPath(low ? lo : hi, low ? lr : hr), tp = low ? (s: number) => Math.max(-0.05, Math.min(H - 0.06, nose(s) - RISE - 0.05)) + 0.03 : top;
      // (the body = the same outline, a hair inside the belt, down to the floor)
      const inn = P.map(([s, h], i): [number, number] => { const A = P[Math.max(0, i - 1)], C = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(C[0] - A[0], C[1] - A[1]) || 1; return [s + ((C[1] - A[1]) / l) * BT * 0.7, h - ((C[0] - A[0]) / l) * BT * 0.7]; });
      this.root.add(mesh(plate([[inn[0][0], low ? -1.6 : long ? 0 : -1.2], ...inn, ...(low ? [] : [[inn[inn.length - 1][0], 0]] as [number, number][])], t, y, tp), wm)); this.root.add(mesh(beltGeo(P, y, t + (low ? 0.05 : 0.09), BT, PITCH_L), bm));
      if (low) return; const m = Math.max(2, Math.round(S / PANEL)); for (let i = 0; i < m; i++) { const s = PANEL * (i + 0.5), h = top(s) - 0.215; for (const sd of [-1, 1]) B.add(T(T(pill(0.36, 0.15, 0.024), 0, 0, 0, 0, 0, SL), y + sd * (t / 2 + 0.008), h, -s, 0, Math.PI / 2, 0), col.brass, "gloss"); const L = this.mat(i); for (const sd of [-1, 1]) this.root.add(lit(T(T(pill(0.28, 0.078, 0.03), 0, 0, 0, 0, 0, SL), y + sd * (t / 2 + 0.014), h, -s, 0, Math.PI / 2, 0), L)); }
    };
    wall(-w / 2, false); wall(w / 2, !d.nearWall);
    // the comb plates: the comb's yellow teeth reach into the grooves
    const plateT = (len: number) => tmat(combTex(col, w, len), 0.22, metal), pl = (len: number, y: number, z: number, flip: boolean) => { const g = new THREE.PlaneGeometry(w, len); g.rotateX(-Math.PI / 2); if (flip) g.rotateY(Math.PI); this.root.add(mesh(T(g, 0, y, z), plateT(len), false)); };
    const lf = Math.min(0.62, d.foot), lh = Math.min(0.5, d.head + 0.1); pl(lf, 0.0135, lf / 2, true); B.add(T(rbox(w, 0.03, lf, 0.004), 0, -0.002, lf / 2), col.rib); pl(lh, H + 0.0085, -S - lh / 2, false); B.add(T(rbox(w, 0.1, lh, 0.008), 0, H - 0.042, -S - lh / 2), col.nose); 
    // THE LITTLE LAMP on the landing (the last lens): a squat round dome on a flat square brass plate; off, until the machine wakes
    if (long) { const x = -w / 2 + 0.24, z = -S - 0.27; B.add(T(rbox(0.24, 0.05, 0.24, 0.02), x, H + 0.03, z), col.brass, "gloss"); B.add(cylY(0.094, 0.03, x, H + 0.065, z, 32), col.sideLo); this.root.add(mesh(sph(0.078, x, H + 0.08, z, 1, 0.62, 1, 28), this.lamp, false)); this.glow.position.set(x, H + 0.12, z + 0.02); this.root.add(this.glow); }
    B.build(this.root);
  }
  private mat(i: number) { while (this.lens.length <= i) this.lens.push(new THREE.MeshBasicMaterial({ color: OFFC.clone(), toneMapped: true })); return this.lens[i]; }
  /** off = the step phase 0..1; wake(i) = lens i's glow (0 = asleep), i counts from the foot; jig = the waking jolt (m) */
  set(on: boolean, off: number, wake: (i: number) => number = () => 1, jig = 0, cool = 0) {
    this.root.visible = on; if (!on) return; const { n } = this.d; this.root.position.y = this.y0 + jig; this.belts.offset.x = -off;
    // (the covered hall: walls + belt take the cool blue light instead of their own warm glow)
    for (const { m, e } of this.skin) { m.color.setRGB(1 - 0.5 * cool, 1 - 0.2 * cool, 1 + 0.3 * cool); m.emissive.setRGB(e * (1 - 0.75 * cool), e * (1 - 0.35 * cool), e * (1 + 0.5 * cool)); }
    this.lens.forEach((m, i) => m.color.copy(OFFC).lerp(ONC, wake(i)));
    { const k = wake(this.lens.length); this.lamp.color.set("#a9b8a4").lerp(LAMPC, k); this.lamp.emissive.set("#2c3830").lerp(LAMPC, k); this.glow.visible = this.d.foot > 0.5 && k > 0.01; this.glow.scale.setScalar(0.62 * (0.6 + 0.4 * k)); this.glow.material.opacity = 0.8 * k; }
    this.steps.forEach((g, k) => { const c = k + off, s0 = Math.max(0, c - 1), s1 = Math.min(n, c), dep = s1 - s0; g.visible = dep > 0.02; if (!g.visible) return; g.position.set(0, Math.min(n, c) * RISE, -s0 * RUN); g.scale.set(1, 1, dep); });
  }
}
