// OWNER: agent b (interior). BACKSTAGE's gag machines (body.ts holds the contracts + the Body class). Coordinates LOCAL TO MOUTH.
//   StageFloor  the honey PLANK stage (ink seams + nail heads), a rounded apron lip + a velvet skirt, the FOOTLIGHTS (brass hoods, round warm
//               bulbs + soft glows) and the LOWER TEETH row (big rounded cream blocks behind the lower lip): all ride the jaw (lift)
//   MicStand    a THIN DARK stand on a round heavy base (a chrome collar), a swivel clip, a dark tapered handle, a chrome band and the classic
//               ROUND chrome BALL grille (its centre = micAt.head); it leans a little toward the singer while he tugs
//   Gum         THE GUM BLOB (a ROUND glossy hot-pink ball: falls, squashes, hops), THE SPLAT (a lumpy round wrap of the mic head + his
//               hands, round drips that sag slowly: never strings), THE MIC BUBBLE (a round glossy pink bubble 552-558) + THE POP (round
//               droplets) + the skin that slaps back onto the mic
//   Curtain     THE SIDE CURTAIN: red velvet pleats rebuilt per frame (the pleats bunch as it opens, a ripple + a lagging hem on the whip),
//               a gold fringe, brass rings on a brass rail with finials
//   Horns       the two brass gramophone HORNS hanging from the palate (flared bells facing down + toward the lens, rolled rims, dark
//               throats, curved neck pipes up into the palate)
import * as THREE from "three";
import { EW_PAL, V3, MO_X0, MO_X1, MO_BACK_Z, FOOTLIGHT_Z, LIPS_C, LIPS_W, TEETH_BOT_Y, MIC_L, MIC_C, CURTAIN_X0, CURTAIN_X1, CURTAIN_Z, HORN_IN, HORN_OUT } from "./story";
import { Batch, cylY, cylZ, sph, torusZ, rod3, sweep } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { mk, texMat, hotMat, lathe, glowDot, colMat } from "./body_ewkit";
const TOOTH_A = colMat("#fff1d2", { shininess: 60 }, 0.45), TOOTH_B = colMat("#ffeccb", { shininess: 60 }, 0.45);
import { plankTex, velvetTex, fringeTex, meshTex } from "./body_ewart";

const APRON_Z = FOOTLIGHT_Z + 0.07;
export class StageFloor {
  root = new THREE.Group();
  private bulbs: THREE.MeshBasicMaterial; private glows: THREE.Sprite[] = [];
  constructor() {
    const r = this.root, W = MO_X1 - MO_X0, D = APRON_Z - MO_BACK_Z, zc = (APRON_Z + MO_BACK_Z) / 2;
    const pt = plankTex().clone(); pt.needsUpdate = true; pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(2, D / 1.3);
    const top = mk(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), texMat(pt, 0.14)); top.position.set(0, 0, zc); r.add(top);
    const B = new Batch(0.14);
    B.add(place(new THREE.BoxGeometry(W, 0.5, D), 0, -0.252, zc), EW_PAL.plankDk, "paint");
    B.add(place(rbox(W, 0.1, 0.1, 0.04), 0, -0.04, APRON_Z), "#c88a4a", "paint");                       // the rounded apron lip
    B.add(place(new THREE.BoxGeometry(W, 0.5, 0.02), 0, -0.34, APRON_Z + 0.03), EW_PAL.velvetDk, "matte");   // the velvet skirt
    // the footlights: brass hoods (open toward the stage) + round bulbs
    const n = 9;
    for (let i = 0; i < n; i++) {
      const x = MO_X0 + 0.35 + (i * (W - 0.7)) / (n - 1);
      B.add(place(rbox(0.15, 0.045, 0.05, 0.02), x, 0.022, FOOTLIGHT_Z + 0.04), EW_PAL.brass, "brass");
      B.add(cylY(0.022, 0.02, x, 0.01, FOOTLIGHT_Z, 12), EW_PAL.brassDk, "brass");
    }
    // THE LOWER TEETH (behind the lower lip at the back opening; they show above it and rise with the jaw)
    const tn = 8, tw = LIPS_W / tn;
    for (let i = 0; i < tn; i++) {
      const x = LIPS_C[0] - LIPS_W / 2 + (i + 0.5) * tw, h = 0.62 - 0.03 * Math.abs(i - 3.5) * 0.4;
      r.add(mk(place(rbox(tw - 0.035, h, 0.12, 0.075, 4), x, TEETH_BOT_Y - h / 2, MO_BACK_Z - 0.07), i % 2 ? TOOTH_A : TOOTH_B));   // cam pass: CREAM (self-lit: the red stage light read them pink)
    }
    B.build(r);
    this.bulbs = hotMat(EW_PAL.lamp, 2.4);
    for (let i = 0; i < n; i++) {
      const x = MO_X0 + 0.35 + (i * (W - 0.7)) / (n - 1);
      const b = mk(new THREE.SphereGeometry(0.032, 14, 10), this.bulbs, false); b.position.set(x, 0.05, FOOTLIGHT_Z); r.add(b);
      const gl = glowDot("foot", "rgba(255,240,200,0.8)", "rgba(255,180,90,0.25)"); gl.position.set(x, 0.05, FOOTLIGHT_Z - 0.01); gl.scale.setScalar(0.2); r.add(gl); this.glows.push(gl);
    }
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(lift: number, f: number) {
    this.root.position.y = lift;
    this.glows.forEach((g, i) => g.scale.setScalar(0.2 + 0.02 * Math.sin(f * 0.21 + i * 1.7)));
  }
}

// ======================================================================= THE MIC STAND
/** the mic's handle direction from the ball centre (down + toward the lens + screen-left: the ball faces the singer's mouth) */
export const MIC_DIR = new THREE.Vector3(-0.35, -0.75, 0.55).normalize();
export const MIC_BALL_R = 0.042;
export class MicStand {
  root = new THREE.Group();
  constructor() {
    const r = this.root, B = new Batch(0.12), head = new THREE.Vector3(0, MIC_C[1] - MIC_L[1], 0), d = MIC_DIR;
    const clip = head.clone().addScaledVector(d, 0.1), rodTop = clip.clone().add(new THREE.Vector3(0, -0.03, 0));
    B.add(cylY(0.1, 0.022, 0, 0.011, 0, 32), "#2a2630", "gloss");
    B.add(torusZ(0.1, 0.006, 0, 0, 0, 32, 6).rotateX(Math.PI / 2).translate(0, 0.022, 0), EW_PAL.chrome, "chrome");
    B.add(cylY(0.016, 0.03, 0, 0.035, 0, 12), EW_PAL.chrome, "chrome");
    B.add(rod3([0, 0.04, 0], [rodTop.x, rodTop.y, rodTop.z], 0.009, 10), "#34303c", "gloss");
    const mid: V3 = [rodTop.x * 0.55, 0.04 + (rodTop.y - 0.04) * 0.55, rodTop.z * 0.55];
    B.add(sph(0.016, mid[0], mid[1], mid[2], 1, 1.3, 1, 12), EW_PAL.chrome, "chrome");
    B.add(sph(0.017, rodTop.x, rodTop.y, rodTop.z, 1, 1, 1, 12), EW_PAL.chrome, "chrome");                       // the swivel
    B.add(rod3([rodTop.x, rodTop.y, rodTop.z], [clip.x, clip.y, clip.z], 0.008, 8), "#34303c", "gloss");
    const h0 = head.clone().addScaledVector(d, 0.03), h1 = head.clone().addScaledVector(d, 0.165);
    B.add(rod3([h0.x, h0.y, h0.z], [h1.x, h1.y, h1.z], 0.019, 16, 0.012), "#24222c", "gloss");                   // the handle (tapered)
    B.add(rod3([h0.x, h0.y, h0.z], [h0.x + d.x * 0.02, h0.y + d.y * 0.02, h0.z + d.z * 0.02], 0.022, 18), EW_PAL.chrome, "chrome");   // the band
    const cl = clip.clone(); B.add(place(rbox(0.03, 0.03, 0.045, 0.008), cl.x, cl.y - 0.012, cl.z), "#34303c", "gloss");
    B.build(r);
    const mt = meshTex().clone(); mt.needsUpdate = true; mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(4, 2);
    const ball = mk(new THREE.SphereGeometry(MIC_BALL_R, 24, 16), new THREE.MeshPhongMaterial({ map: mt, specular: new THREE.Color(0.9, 0.9, 0.95), shininess: 90, emissive: new THREE.Color(0.08, 0.08, 0.1) }));
    ball.position.copy(head); r.add(ball);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** foot (local to MOUTH, lifted), lean (the quaternion that tips the stand about its foot) */
  update(foot: V3, lean: THREE.Quaternion) { this.root.position.set(...foot); this.root.quaternion.copy(lean); }
}

// ======================================================================= THE GUM (blob, splat, bubble, pop)
const gumMat = () => new THREE.MeshPhongMaterial({ color: EW_PAL.gum, specular: new THREE.Color(0.9, 0.85, 0.9), shininess: 85, emissive: new THREE.Color(EW_PAL.gum).multiplyScalar(0.6) });
export type GumState = { ball: { on: boolean; P: V3; r: number; sq: number }; splat: { k: number; head: V3; sag: number; slap: number }; bubble: { r: number; C: V3 }; pop: { k: number; C: V3; r0: number } };
export class Gum {
  root = new THREE.Group();
  private ball: THREE.Mesh; private splat = new THREE.Group(); private drips: THREE.Mesh[] = []; private main: THREE.Mesh; private bubble: THREE.Mesh; private drops: THREE.Mesh[] = [];
  constructor() {
    const r = this.root, m = gumMat(), sg = new THREE.SphereGeometry(1, 28, 20);
    this.ball = mk(sg, m); r.add(this.ball);
    r.add(this.splat); this.main = mk(sg, m); this.splat.add(this.main);
    for (let k = 0; k < 5; k++) { const d = mk(sg, m); this.splat.add(d); this.drips.push(d); }
    this.bubble = mk(sg, new THREE.MeshPhongMaterial({ color: "#ff8ac4", specular: new THREE.Color(1, 1, 1), shininess: 110, transparent: true, opacity: 0.9, emissive: new THREE.Color("#ff6ab4").multiplyScalar(0.62), depthWrite: false }), false);
    this.bubble.renderOrder = 5; r.add(this.bubble);
    for (let k = 0; k < 9; k++) { const d = mk(sg, m, false); r.add(d); this.drops.push(d); }
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(S: GumState) {
    const B = S.ball; this.ball.visible = B.on;
    if (B.on) { this.ball.position.set(...B.P); this.ball.scale.set(B.r * (1 + 0.45 * B.sq), B.r * (1 - 0.4 * B.sq), B.r * (1 + 0.45 * B.sq)); }
    const Sp = S.splat; this.splat.visible = Sp.k > 0;
    if (Sp.k > 0) {
      const k = Sp.k, sl = 1 + 0.18 * Sp.slap;
      this.splat.position.set(...Sp.head);
      // (QA A2) ONE smooth ROUND ball centred ON the mic ball (wrapping it + the gripping fingers): no side lobes, no drips below
      const rr = 0.07 * sl * (0.85 + 0.15 * k);
      this.main.position.set(0, 0, 0.008); this.main.scale.set(rr * 1.04, rr, rr);
      this.drips.forEach((d) => { d.visible = false; });
    }
    const Bb = S.bubble; this.bubble.visible = Bb.r > 0.003;
    if (this.bubble.visible) { this.bubble.position.set(...Bb.C); this.bubble.scale.setScalar(Bb.r); }
    const P = S.pop;
    this.drops.forEach((d, i) => {
      if (P.k <= 0 || P.k >= 1) { d.visible = false; return; }
      const a = (i / this.drops.length) * Math.PI * 2 + 0.4, e = 1 - (1 - P.k) ** 2, R = P.r0 * (0.8 + 1.4 * e);
      d.visible = true; d.position.set(P.C[0] + Math.cos(a) * R, P.C[1] + Math.sin(a) * R * 0.85 - 0.12 * P.k * P.k, P.C[2] + 0.04 * Math.sin(a * 2));
      d.scale.setScalar(Math.max(0.001, (0.022 + 0.01 * (i % 2)) * (1 - P.k)));
    });
  }
}

// ======================================================================= THE SIDE CURTAIN
const CUR_TOP = 2.15, CUR_BOT = 0.2, FRINGE_H = 0.09, NU = 64, NV = 10, PLEATS = 9;
export class Curtain {
  root = new THREE.Group();
  private cloth: THREE.Mesh; private fringe: THREE.Mesh; private rings: THREE.Mesh[] = [];
  constructor() {
    const r = this.root, B = new Batch(0.2);
    B.add(cylZ(0.016, 1, 0, 0, 0, 12).rotateY(Math.PI / 2).scale(CURTAIN_X1 - CURTAIN_X0 + 0.3, 1, 1).translate((CURTAIN_X0 + CURTAIN_X1) / 2, CUR_TOP + 0.04, CURTAIN_Z), EW_PAL.brass, "brass");
    for (const x of [CURTAIN_X0 - 0.15, CURTAIN_X1 + 0.15]) B.add(sph(0.035, x, CUR_TOP + 0.04, CURTAIN_Z, 1, 1, 1, 14), EW_PAL.brass, "brass");
    for (const x of [CURTAIN_X0 - 0.12, CURTAIN_X1 + 0.12]) B.add(cylY(0.01, 0.2, x, CUR_TOP + 0.14, CURTAIN_Z, 8), EW_PAL.brassDk, "brass");
    B.build(r);
    const vt = velvetTex().clone(); vt.needsUpdate = true; vt.wrapS = vt.wrapT = THREE.RepeatWrapping; vt.repeat.set(4, 1);
    this.cloth = mk(new THREE.PlaneGeometry(1, 1, NU, NV), texMat(vt, 0.16, { side: THREE.DoubleSide, shininess: 30, specular: new THREE.Color(0.18, 0.1, 0.12) }));
    r.add(this.cloth);
    const ft = fringeTex();
    this.fringe = mk(new THREE.PlaneGeometry(1, 1, NU, 1), texMat(ft, 0.25, { side: THREE.DoubleSide, alphaTest: 0.5, transparent: false }), false);
    r.add(this.fringe);
    const rg = new THREE.TorusGeometry(0.03, 0.007, 6, 16);
    for (let k = 0; k < 10; k++) { const m = mk(rg, new THREE.MeshPhongMaterial({ color: EW_PAL.brass, specular: new THREE.Color(1, 0.9, 0.6), shininess: 90 }), false); r.add(m); this.rings.push(m); }
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** edge (local x of the leading edge: covers [edge, CURTAIN_X1]), vel (edge speed, m/frame: the hem lags + ripples), f (frame) */
  update(edge: number, vel: number, f: number) {
    const w = Math.max(0.1, CURTAIN_X1 - edge), full = CURTAIN_X1 - CURTAIN_X0, amp = 0.025 + 0.075 * (1 - w / full), ripple = Math.min(1, Math.abs(vel) * 6);
    const lay = (geo: THREE.BufferGeometry, y0: number, y1: number, nv: number) => {
      const p = geo.getAttribute("position") as THREE.BufferAttribute;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= NU; i++) {
        const u = i / NU, vv = j / nv, y = y1 + (y0 - y1) * vv, down = (CUR_TOP - y) / (CUR_TOP - CUR_BOT);
        const lag = Math.max(-0.08, Math.min(0.08, -vel * 7 * down * (1 - u))), xe = edge + lag;   // the hem trails the moving leading edge (clamped: it never sweeps back over the singer's face)
        const x = xe + (CURTAIN_X1 - xe) * u;
        const z = CURTAIN_Z + amp * Math.sin(u * PLEATS * Math.PI * 2) * (0.85 + 0.15 * down) + 0.06 * ripple * down * Math.sin(u * 7 - f * 0.9) + 0.008 * Math.sin(f * 0.07 + u * 3) * down;
        p.setXYZ(j * (NU + 1) + i, x, y, z);
      }
      p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
    };
    lay(this.cloth.geometry, CUR_BOT, CUR_TOP, NV);
    lay(this.fringe.geometry, CUR_BOT - FRINGE_H, CUR_BOT + 0.005, 1);
    this.rings.forEach((m, k) => { const u = (k + 0.25) / PLEATS; m.visible = u <= 1; const x = edge + (CURTAIN_X1 - edge) * Math.min(1, u); m.position.set(x, CUR_TOP + 0.04, CURTAIN_Z + amp * Math.sin(u * PLEATS * Math.PI * 2)); });
  }
}

// ======================================================================= THE HORNS
/** each horn's bell axis tips toward the lens (rad about x: the mouth faces down + forward) */
export const HORN_TIP = -0.3;
/** each horn swings its bell sideways TOWARD the singer (IN: down-right, OUT: down-left) so the flare reads in profile */
export const hornRot = (H: V3) => new THREE.Matrix4().makeRotationZ(H[0] < 0.3 ? 0.78 : -0.78).multiply(new THREE.Matrix4().makeRotationX(HORN_TIP));
/** the bell MOUTH centre (local to MOUTH) of a horn hung at H */
export const hornMouth = (H: V3): V3 => [H[0] + (H[0] < 0.3 ? 0.12 : -0.12), H[1] - 0.22, H[2] + 0.1];
const HORN_LEN = 0.58;
export class Horns {
  root = new THREE.Group();
  constructor() {
    const r = this.root, B = new Batch(0.24), prof: [number, number][] = [], rad = (y: number) => 0.03 + 0.21 * Math.exp(-y * 7.5);
    for (let i = 0; i <= 30; i++) { const y = (i / 30) * HORN_LEN; prof.push([rad(y), y]); }
    const inner = prof.map(([rr, y]) => [rr * 0.93, y + 0.006] as [number, number]);
    for (const H of [HORN_IN, HORN_OUT]) {
      const M = hornMouth(H), rot = hornRot(H), T = new THREE.Matrix4().makeTranslation(...M);
      const xf = (g: THREE.BufferGeometry) => g.applyMatrix4(rot).applyMatrix4(T);
      B.add(xf(lathe(prof, 48)), EW_PAL.brass, "brass", THREE.DoubleSide);
      B.add(xf(lathe(inner, 48)), "#6a4418", "matte", THREE.DoubleSide);
      B.add(xf(new THREE.TorusGeometry(prof[0][0], 0.014, 10, 56).rotateX(Math.PI / 2)), "#f6d070", "brass");
      // the petal seams (8 raised ribs along the flare: the classic fluted gramophone bell)
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2, pts = prof.filter((_, i) => i % 3 === 0 && i < 24).map(([rr, y]) => new THREE.Vector3(Math.cos(a) * (rr + 0.004), y, Math.sin(a) * (rr + 0.004)));
        const pr: [number, number][] = []; for (let i = 0; i < 6; i++) { const b = (i / 6) * Math.PI * 2; pr.push([Math.cos(b) * 0.0065, Math.sin(b) * 0.0065]); }
        B.add(xf(sweep(new THREE.CatmullRomCurve3(pts), 16, pr, true)), "#b8862a", "brass");
      }
      B.add(xf(new THREE.TorusGeometry(0.036, 0.01, 8, 20).rotateX(Math.PI / 2).translate(0, HORN_LEN, 0)), EW_PAL.brassDk, "brass");
      // the neck pipe: from the bell's neck BACK + up into the palate (low in frame: clear of the watermark corner)
      const nk = new THREE.Vector3(0, HORN_LEN, 0).applyMatrix4(rot).add(new THREE.Vector3(...M)), dir = new THREE.Vector3(0, 1, 0).applyMatrix4(rot);
      const c = new THREE.CatmullRomCurve3([nk, nk.clone().addScaledVector(dir, 0.1), new THREE.Vector3(nk.x + 0.02 * Math.sign(-nk.x + H[0]), 2.3, nk.z - 0.3), new THREE.Vector3(nk.x, 2.45, -1.5)]);
      const pr: [number, number][] = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; pr.push([Math.cos(a) * 0.03, Math.sin(a) * 0.03]); }
      B.add(sweep(c, 30, pr, true), EW_PAL.brass, "brass");
    }
    B.build(r);
    r.traverse((o) => { o.frustumCulled = false; });
  }
}
