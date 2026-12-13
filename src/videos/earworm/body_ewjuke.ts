// OWNER: agent b (interior). THE JUKEBOX ROOM's gag machines (body.ts holds the contracts + the Body class; every update() takes the contract
// state, so nothing here reads the story clock). Coordinates are LOCAL TO HEAD (the Body's head group sits at HEAD).
//   Jukebox       a chunky cartoon jukebox: a cherry-red cabinet with a tall elliptical ARCH top (rounded bevel), an amber NEON band along the
//                 arch (beat-pulsed), two columns of round BUBBLE DOTS (a colour wave rising: dots, never tubes), a chrome-rimmed WINDOW with a
//                 dark plum back panel: THE RECORD on a chrome platter (grooves, gold label), THE SLICE decal (hot yellow, bloom: the hottest
//                 thing in C2record), THE TONEARM (chrome turret, a gentle S arm, a headshell + needle; it HOPS on each jump-back); THE MARQUEE
//                 progress bar (a chrome slot, 20 LED cells: Dyn); THE SPEAKER grille (chrome frame, it pumps on the beat); a chrome plinth;
//                 THE "99%" READOUT: a big lit plate on two chrome stalks that springs up out of the arch top when the bar stalls (>= 6 % of
//                 the frame height in C2wide) and flashes red on "finish" (two drawings, 2 Hz).
//   RepeatButton  THE REPEAT BUTTON: a chrome lectern column + ball joint, a chrome collar housing tilted toward the lens, THE BIG RED CAP
//                 ("REPEAT" + the loop-arrows ring: lit from 179) that sinks into the collar + sticks (a clunk squash), rattles under the heave.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { V3, EW_PAL, RECORD_C, RECORD_R, TONEARM_L, PROGRESS_C, PROGRESS_W, PROGRESS_H, SPEAKER_C, REPEAT_C, REPEAT_R } from "./story";
import { Batch, cylY, cylZ, sph, torusZ, rod3, sweep } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { Dyn } from "./props_tex";
import { mk, hotMat, rrShape, rrPath, extrude, lathe, colMat } from "./body_ewkit";
import { recordTex, sliceTex, grilleTex, drawBar, BAR_PX, BAR_CELLS, pctTex, capTex } from "./body_ewart";

const FRONT_Z = -0.9;                  // the cabinet's front face (JUKE_L z + JUKE_D / 2)
const ARCH_Y = 1.55, ARCH_RY = 0.45;   // the arch: straight sides to ARCH_Y, an elliptical top to ARCH_Y + ARCH_RY
const HALF_W = 0.6;
/** THE NEEDLE (fixed in the jukebox: the record turns under it): the angle on the record face, clockwise from 12 o'clock, at 0.7 R */
export const NEEDLE_PHI = 0.5, NEEDLE_RR = RECORD_R * 0.7;
export const NEEDLE_REST: V3 = [RECORD_C[0] + NEEDLE_RR * Math.sin(NEEDLE_PHI), RECORD_C[1] + NEEDLE_RR * Math.cos(NEEDLE_PHI), RECORD_C[2] + 0.004];
/** the "99%" readout's stalk base (local to HEAD) + its plate size (the text cap ~0.31 m) */
export const PCT_BASE: V3 = [0, ARCH_Y + ARCH_RY + 0.02, -0.98], PCT_W = 1.16, PCT_H = 0.59, PCT_STALK = 0.08;
/** the tonearm's hop swing (rad, outward) per unit jump */
export const ARM_HOP = -0.16;

/** the cabinet outline (x, y) inset by `k` */
const cabShape = (k: number, y0 = 0.1) => {
  const s = new THREE.Shape(), rx = HALF_W - k, ry = ARCH_RY - k * 0.8;
  s.moveTo(-rx, y0 + k); s.lineTo(rx, y0 + k); s.lineTo(rx, ARCH_Y);
  for (let i = 1; i <= 40; i++) { const a = (i / 40) * Math.PI; s.lineTo(rx * Math.cos(a), ARCH_Y + ry * Math.sin(a)); }
  s.lineTo(-rx, y0 + k); return s;
};
/** a ribbon shape along the arch (+ down the sides to y1) between insets k0 (outer) and k1 (inner) */
const archRibbon = (k0: number, k1: number, y1: number) => {
  const pts = (k: number) => { const rx = HALF_W - k, ry = ARCH_RY - k * 0.8, p: THREE.Vector2[] = [new THREE.Vector2(rx, y1)]; for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI; p.push(new THREE.Vector2(rx * Math.cos(a), ARCH_Y + ry * Math.sin(a))); } p.push(new THREE.Vector2(-rx, y1)); return p; };
  const o = pts(k0), n = pts(k1).reverse();
  return new THREE.Shape([...o, ...n]);
};

export type JukeState = { theta: number; slice: number; dim: number; jump: number; beat: number; lit: number; red: boolean; pct: number; pctState: 0 | 1 | 2; f: number };
export class Jukebox {
  root = new THREE.Group();
  private record = new THREE.Group(); private recMat: THREE.MeshPhongMaterial; private sliceMat: THREE.MeshBasicMaterial;
  private arm = new THREE.Group(); private bar = new Dyn(BAR_PX.w, BAR_PX.h); private grille: THREE.Mesh; private neon: THREE.MeshBasicMaterial;
  private dots: { m: THREE.MeshBasicMaterial; col: THREE.Color; k: number }[] = [];
  private pct = new THREE.Group(); private pctMat: THREE.MeshBasicMaterial; private pctTex = [pctTex(0), pctTex(1), pctTex(2)];
  constructor() {
    const r = this.root;
    // ---- the cabinet (an extruded arch, rounded bevel) + the plinth ----
    const B = new Batch(0.16);
    const cab = new THREE.ExtrudeGeometry(cabShape(0.03), { depth: 0.6 - 0.07, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 4, curveSegments: 40 });
    cab.translate(0, 0, FRONT_Z - 0.6 + 0.035); B.add(cab, EW_PAL.juke, "gloss");
    B.add(place(rbox(1.3, 0.11, 0.7, 0.03), 0, 0.055, FRONT_Z - 0.3), EW_PAL.chrome, "chrome");
    B.add(place(rbox(1.22, 0.05, 0.64, 0.02), 0, 0.12, FRONT_Z - 0.3), EW_PAL.jukeDk, "paint");
    // the window housing (a chrome rounded-rect frame standing proud of the front) + its dark plum back panel
    const wf = rrShape(0.96, 0.78, 0.16, 0, 1.14); wf.holes.push(rrPath(0.88, 0.7, 0.12, 0, 1.14));
    B.add(place(extrude(wf, 0.1, 0.012), 0, 0, FRONT_Z + 0.045), EW_PAL.chrome, "chrome");
    B.add(place(new THREE.ShapeGeometry(rrShape(0.9, 0.72, 0.13, 0, 1.14), 12), 0, 0, FRONT_Z + 0.004), "#2a1830", "matte");
    // the platter (a felt disc + a chrome rim) behind the record
    B.add(place(new THREE.CircleGeometry(RECORD_R + 0.012, 48), RECORD_C[0], RECORD_C[1], RECORD_C[2] - 0.006), "#3a2a3e", "matte");
    B.add(torusZ(RECORD_R + 0.014, 0.008, RECORD_C[0], RECORD_C[1], RECORD_C[2] - 0.004, 56, 8), EW_PAL.chrome, "chrome");
    // the marquee slot (a chrome frame round the bar)
    const mf = rrShape(PROGRESS_W + 0.05, PROGRESS_H + 0.05, 0.07, PROGRESS_C[0], PROGRESS_C[1]); mf.holes.push(rrPath(PROGRESS_W + 0.004, PROGRESS_H + 0.004, 0.06, PROGRESS_C[0], PROGRESS_C[1]));
    B.add(place(extrude(mf, 0.045, 0.01), 0, 0, PROGRESS_C[2] + 0.0), EW_PAL.chrome, "chrome");
    // the speaker frame
    const sf = rrShape(0.7, 0.42, 0.12, SPEAKER_C[0], SPEAKER_C[1]); sf.holes.push(rrPath(0.62, 0.35, 0.09, SPEAKER_C[0], SPEAKER_C[1]));
    B.add(place(extrude(sf, 0.05, 0.012), 0, 0, FRONT_Z + 0.02), EW_PAL.chrome, "chrome");
    // the tonearm turret (fixed) + its little rest post
    B.add(cylZ(0.042, 0.05, TONEARM_L[0], TONEARM_L[1], FRONT_Z + 0.03, 24), EW_PAL.chrome, "chrome");
    B.add(cylZ(0.03, 0.02, TONEARM_L[0], TONEARM_L[1], FRONT_Z + 0.062, 20), "#8a8e9a", "chrome");
    // a chrome finial ball on the arch top (the readout's stalks rise behind it)
    B.add(sph(0.045, 0, ARCH_Y + ARCH_RY + 0.01, FRONT_Z - 0.1, 1, 1, 1, 18), EW_PAL.chrome, "chrome");
    B.build(r);
    // ---- the amber NEON band along the arch ----
    this.neon = hotMat(EW_PAL.neon, 1.5);
    const nb = mk(extrude(archRibbon(0.025, 0.07, 1.4), 0.02, 0.006), this.neon, false); nb.position.z = FRONT_Z + 0.008; r.add(nb);
    // ---- the BUBBLE DOTS (two columns of round glowing dots; a colour wave rises through them) ----
    const dg = new THREE.SphereGeometry(0.03, 16, 10);
    for (const sx of [-1, 1]) for (let j = 0; j < 7; j++) {
      const col = new THREE.Color(EW_PAL.note[(j + (sx > 0 ? 2 : 0)) % 4]), m = hotMat("#ffffff", 1); m.color.copy(col);
      const d = mk(dg, m, false); d.position.set(sx * 0.535, 0.36 + j * 0.155, FRONT_Z + 0.006); r.add(d); this.dots.push({ m, col, k: j });
    }
    // ---- THE RECORD (+ THE SLICE decal) ----
    this.record.position.set(...RECORD_C); r.add(this.record);
    this.recMat = new THREE.MeshPhongMaterial({ map: recordTex(), specular: new THREE.Color(0.5, 0.5, 0.55), shininess: 70, emissive: new THREE.Color(0, 0, 0) });
    this.record.add(mk(new THREE.CircleGeometry(RECORD_R, 64), this.recMat, false));
    this.sliceMat = new THREE.MeshBasicMaterial({ map: sliceTex(), transparent: true, toneMapped: false, depthWrite: false, opacity: 0 });
    const sm = mk(new THREE.CircleGeometry(RECORD_R, 64), this.sliceMat, false); sm.position.z = 0.0015; sm.layers.set(NOINK); sm.renderOrder = 3; this.record.add(sm);
    const hub = mk(cylZ(0.012, 0.03, 0, 0, 0.012, 12), colMat(EW_PAL.chrome), false); this.record.add(hub);
    // ---- THE TONEARM (pivot TONEARM_L; the needle at NEEDLE_REST) ----
    this.arm.position.set(TONEARM_L[0], TONEARM_L[1], FRONT_Z + 0.066); r.add(this.arm);
    const v = new THREE.Vector3(NEEDLE_REST[0] - TONEARM_L[0], NEEDLE_REST[1] - TONEARM_L[1], 0), L = v.length(), u = v.clone().normalize(), nrm = new THREE.Vector3(-u.y, u.x, 0);
    const Ba = new Batch(0.2), zA = -0.015;
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, zA), u.clone().multiplyScalar(L * 0.35).add(nrm.clone().multiplyScalar(0.025)).setZ(zA), u.clone().multiplyScalar(L * 0.7).add(nrm.clone().multiplyScalar(-0.012)).setZ(zA - 0.004), u.clone().multiplyScalar(L * 0.9).setZ(zA - 0.008)]);
    const prof: [number, number][] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; prof.push([Math.cos(a) * 0.009, Math.sin(a) * 0.009]); }
    Ba.add(sweep(curve, 30, prof, true), EW_PAL.tonearm, "chrome");
    Ba.add(cylZ(0.022, 0.035, 0, 0, zA + 0.004, 18), EW_PAL.tonearm, "chrome");                                       // the arm's hub
    Ba.add(rod3([-u.x * 0.03, -u.y * 0.03, zA], [-u.x * 0.09, -u.y * 0.09, zA], 0.022, 16), "#5a5e6a", "chrome");      // the counterweight
    const hs = place(rbox(0.065, 0.034, 0.02, 0.008), 0, 0, 0); hs.applyMatrix4(new THREE.Matrix4().makeRotationZ(Math.atan2(u.y, u.x))); hs.translate(u.x * L, u.y * L, zA - 0.01);
    Ba.add(hs, "#3a3a46", "gloss");                                                                                     // the headshell
    const nd = new THREE.ConeGeometry(0.006, 0.02, 8); nd.rotateX(-Math.PI / 2); nd.translate(u.x * L, u.y * L, zA - 0.026); Ba.add(nd, "#ffd23a", "brass");   // the needle
    Ba.build(this.arm);
    // ---- THE MARQUEE bar (Dyn LED cells) ----
    const bar = mk(new THREE.PlaneGeometry(PROGRESS_W, PROGRESS_H), new THREE.MeshBasicMaterial({ map: this.bar.tex, toneMapped: false, color: new THREE.Color(1.15, 1.15, 1.15) }), false);
    bar.position.set(PROGRESS_C[0], PROGRESS_C[1], PROGRESS_C[2] - 0.004); r.add(bar);
    // ---- THE SPEAKER grille (pumps on the beat) ----
    this.grille = mk(new THREE.PlaneGeometry(0.64, 0.38), new THREE.MeshPhongMaterial({ map: grilleTex(), specular: new THREE.Color(0.3, 0.3, 0.3), shininess: 30, emissive: new THREE.Color(0.1, 0.1, 0.1), emissiveMap: grilleTex() }), false);
    this.grille.position.set(SPEAKER_C[0], SPEAKER_C[1], FRONT_Z + 0.006); r.add(this.grille);
    // ---- THE "99%" READOUT (pops up out of the arch top) ----
    this.pct.position.set(...PCT_BASE); r.add(this.pct);
    const Bp = new Batch(0.2);
    for (const sx of [-0.32, 0.32]) Bp.add(cylY(0.016, PCT_STALK + 0.14, sx, (PCT_STALK + 0.14) / 2 - 0.14, 0, 12), EW_PAL.chrome, "chrome");
    const pf = rrShape(PCT_W + 0.06, PCT_H + 0.06, 0.13, 0, PCT_STALK + PCT_H / 2); Bp.add(extrude(pf, 0.07, 0.015), EW_PAL.chrome, "chrome");
    Bp.build(this.pct);
    this.pctMat = new THREE.MeshBasicMaterial({ map: this.pctTex[0], toneMapped: false });
    const pp = mk(new THREE.PlaneGeometry(PCT_W, PCT_H), this.pctMat, false); pp.position.set(0, PCT_STALK + PCT_H / 2, 0.037); this.pct.add(pp);
    this.pct.visible = false;
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(S: JukeState) {
    // the record: clockwise by theta; the rest DIMS (lifted to a flat grey), THE SLICE glows hot (+ a pulse on the beat + a flash on each jump)
    this.record.rotation.z = -S.theta;
    this.recMat.emissive.setRGB(0.16 * S.dim, 0.15 * S.dim, 0.19 * S.dim);
    this.recMat.color.setScalar(1 - 0.35 * S.dim);
    const pulse = (1 - S.beat) ** 2;
    this.sliceMat.opacity = S.slice; this.sliceMat.color.setScalar(1.25 + 0.55 * S.slice * pulse + 0.6 * S.jump);
    // the tonearm hop (outward swing + lift)
    this.arm.rotation.z = ARM_HOP * S.jump; this.arm.position.z = FRONT_Z + 0.066 + 0.025 * S.jump;
    // the marquee + the readout
    this.bar.set(`${S.lit}_${S.red ? 1 : 0}`, (g) => drawBar(g, S.lit, S.red));
    this.pct.visible = S.pct > 0.002; this.pct.scale.setScalar(Math.max(0.001, S.pct));
    this.pctMat.map = this.pctTex[S.pctState]; this.pctMat.color.setScalar(S.pctState === 1 ? 1.35 : S.pctState === 0 ? 1.2 : 1.0);
    // the speaker pumps, the neon breathes, the bubble dots ripple upward
    const pump = 1 + 0.045 * pulse; this.grille.scale.set(pump, pump, 1); this.grille.position.z = FRONT_Z + 0.006 + 0.012 * pulse;
    this.neon.color.set(EW_PAL.neon).multiplyScalar(1.35 + 0.45 * pulse);
    for (const d of this.dots) { const w = 0.5 + 0.5 * Math.sin(2 * Math.PI * (S.f / 30 - d.k / 7)); d.m.color.copy(d.col).multiplyScalar(0.55 + 0.75 * w); }
  }
}

// ======================================================================= THE REPEAT BUTTON
/** the cap tilt toward the lens (rad; story REPEAT_TILT 0.6 -> 0.85: "REPEAT" faces the C2button lens ~20 % more; the rim grips at the cap's
 *  left + right extremes lie on the tilt axis, so repeatAt.grip is unchanged) */
export const BTN_TILT = 0.85;
export const BTN_AXIS: V3 = [0, Math.cos(BTN_TILT), Math.sin(BTN_TILT)];
const HOUSING = 0.27;
/** the ball joint (local to HEAD) under the tilted head; the column stands straight under it */
export const BTN_JOINT: V3 = [REPEAT_C[0], REPEAT_C[1] - HOUSING * BTN_AXIS[1], REPEAT_C[2] - HOUSING * BTN_AXIS[2]];
export type BtnState = { sink: number; lit: number; stuck: number; tug: number; beat: number; f: number };
export class RepeatButton {
  root = new THREE.Group();
  private head = new THREE.Group(); private cap = new THREE.Group(); private top: THREE.MeshPhongMaterial; private texOn = capTex(true); private texOff = capTex(false);
  constructor() {
    const r = this.root, B = new Batch(0.2), [jx, jy, jz] = BTN_JOINT;
    B.add(lathe([[0, 0], [0.21, 0], [0.22, 0.02], [0.2, 0.045], [0.11, 0.07], [0.075, 0.1], [0, 0.1]], 40).translate(jx, 0, jz), EW_PAL.chrome, "chrome");
    B.add(cylY(0.06, jy - 0.1, jx, 0.1 + (jy - 0.1) / 2, jz, 24), EW_PAL.chrome, "chrome");
    B.add(torusZ(0.065, 0.012, 0, 0, 0, 24, 8).rotateX(Math.PI / 2).translate(jx, 0.35, jz), "#8a8e9a", "chrome");
    B.add(sph(0.085, jx, jy, jz, 1, 1, 1, 20), EW_PAL.chrome, "chrome");
    B.build(r);
    // the tilted head (origin = the cap's top centre at rest = REPEAT_C)
    this.head.position.set(...REPEAT_C); this.head.rotation.x = BTN_TILT; r.add(this.head);
    const Bh = new Batch(0.2);
    Bh.add(lathe([[0.204, -0.17], [0.204, -0.075], [0.214, -0.064], [0.246, -0.064], [0.258, -0.076], [0.258, -0.17], [0.15, -0.235], [0.07, -HOUSING + 0.01], [0, -HOUSING + 0.01]], 48), EW_PAL.chrome, "chrome");
    Bh.add(lathe([[0.2, -0.16], [0.204, -0.16], [0.204, -0.074], [0.2, -0.074]], 48), "#2a1a2a", "matte");   // the dark gap inside the collar
    Bh.build(this.head);
    // THE CAP (sinks along the head's axis)
    this.head.add(this.cap);
    const Bc = new Batch(0.25);
    Bc.add(lathe([[0, -0.11], [REPEAT_R, -0.11], [REPEAT_R, -0.014], [REPEAT_R - 0.004, -0.004], [REPEAT_R - 0.012, 0]], 56), EW_PAL.capRed, "gloss");
    Bc.build(this.cap);
    this.top = new THREE.MeshPhongMaterial({ map: this.texOff, specular: new THREE.Color(0.35, 0.3, 0.3), shininess: 60, emissive: new THREE.Color(0, 0, 0), emissiveMap: this.texOn });
    const tg = new THREE.CircleGeometry(REPEAT_R - 0.011, 64); tg.rotateX(-Math.PI / 2); tg.rotateY(0);
    // the circle's uv after rotateX(-90deg): u = +x, v = -z (the word reads left-to-right, upright toward the lens)
    const tm = mk(tg, this.top, false); tm.position.y = -0.0005; this.cap.add(tm);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(S: BtnState) {
    this.cap.position.y = -S.sink;
    this.cap.scale.set(1 + 0.05 * S.stuck, 1 - 0.3 * S.stuck, 1 + 0.05 * S.stuck);
    this.cap.rotation.z = 0.05 * S.tug * Math.sin(S.f * 1.9); this.cap.rotation.x = 0.03 * S.tug * Math.sin(S.f * 1.3 + 1);
    this.top.map = S.lit > 0.3 ? this.texOn : this.texOff;
    const e = S.lit * (0.8 + 0.25 * (1 - S.beat) ** 2); this.top.emissive.setRGB(e, e, e);
  }
}
/** the jukebox -> REPEAT pedestal cable along the floor (local to HEAD) */
export const jukeCable = () => {
  const [jx, , jz] = BTN_JOINT;
  const c = new THREE.CatmullRomCurve3([[jx - 0.04, 0.03, jz - 0.14], [jx - 0.2, 0.02, jz - 0.32], [0.78, 0.02, -0.62], [0.66, 0.02, -0.82], [0.62, 0.12, -0.98]].map((p) => new THREE.Vector3(...p)));
  const prof: [number, number][] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; prof.push([Math.cos(a) * 0.017, Math.sin(a) * 0.017]); }
  const B = new Batch(0.12), g = new THREE.Group(); B.add(sweep(c, 40, prof, true), "#2a2434", "rubber"); B.build(g); return g;
};
