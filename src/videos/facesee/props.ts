// OWNER: agent b (interior / props + overlays). The THINGS in "Facesee"'s kitchen, pure functions of (id, t). The spec (lead):
//   THE OBJECT FACES (every face is made ONLY of the object's REAL parts: no painted-on eyes, no stuck-on cartoon faces; the face-detect
//   rings are fx's):
//     THE TOASTER  (TOASTER_C, TOASTER_SIZE: a retro ROUND-edged toaster, pastel aqua, chrome-ish rounded top, two round-ended slots, a round
//                  lever knob on its side + one round dial; NO cord, NO brand). It JOLTS ka-CHUNK when the toast pops (toastAt.pop 126).
//     THE TOAST    (toastAt: p / spin / sq / inSlot / landed; TOAST_W x TOAST_H: a soft rounded slice, a golden-brown crust; ITS FACE = two
//                  round burn marks (eyes) + one round "o" burn mark (the SHOCKED mouth) on its front; it POPS ON "toast" 126 BY ITSELF,
//                  arcs over (one spin, ends upright) and LANDS standing on THE PLATE on 137 with a squash + spring, then stands there facing
//                  the lens; in the slot (its golden top showing) in shot 1 + frame 0). Nobody touches it.
//     THE PLATE    (PLATE_C, PLATE_R: a round white plate with a soft blue rim on the counter).
//     THE OUTLET   (OUTLET_C, OUTLET_R: a ROUND wall plate on the backsplash: two round holes = the eyes (OUTLET_EYE), one round ground hole
//                  below = an "o" mouth (OUTLET_MOUTH); NO plug, NO cord). outletAt(t).wob: a tiny happy wobble with its ring; .stache:
//                  THE REAL TINY MUSTACHE (shot 4: a little round two-lobed brown mustache sticker between the eyes + the mouth, boings on
//                  570-576, pops off 640-646 before the loop glide).
//     THE WASHER   (WASHER_C under the counter's left part: a rounded white front-loader, ITS FACE = the round DOOR (WASHER_DOOR /
//                  WASHER_DOOR_R: a chunky rounded ring + blue-tinted glass) = an "o" mouth + two round DIALS above it (WASHER_DIAL) = eyes).
// Rules: nothing pops on one frame; NO words anywhere (no brands, no labels, no packaging); nothing tube-, cord-, cable-, stick- or
// pipe-shaped; nothing on BEAN's spots (BEAN_SPOT, BEAN_WIN), PAL's spot + exit lane (PAL_SPOT -> PAL_OUT); nothing in anyone's hands. The
// room / counter / window / car / house / lamp / switch are sets'; the face rings + "!" pops fx's; the meme + bubbles overlays'.
// BUILT (agent b): every part is round + chunky; each face reads from the parts' own shapes (holes, burn marks, dials + door).
import * as THREE from "three";
import {
  KITCHEN, FC_PAL, TOASTER_C, TOASTER_SIZE, TOAST_W, TOAST_H, PLATE_C, PLATE_R, OUTLET_C, OUTLET_R, OUTLET_EYE, OUTLET_MOUTH, WASHER_C, WASHER_DOOR,
  WASHER_DOOR_R, WASHER_DIAL, COUNTER_Z1, toastAt, outletAt, TOAST_POP_F, FPS,
} from "./story";
import { Batch, sph, rbox, cylZ, ringZ, T, lathe, extrude, sm } from "./props_kit";
import { NOINK } from "../bridge/ink";

const P = FC_PAL;
/** local in-between shades (the palette's props colours stay the base) */
const L = {
  toasterBand: "#e8faff", toasterFoot: "#3a5a70", knob: "#fff4dc", dialFace: "#fff8f0", dialDot: "#241726",
  crumb: "#ffe2a0", burnHalo: "#c88a3c", burnCore: "#4a2410",
  outletRim: "#efe6da", holeRim: "#cfc3b4", holeIn: "#1e1416",
  washPanel: "#ecedf8", washKick: "#b8bad0", doorRim: "#dde4f4", doorIn: "#6a9ad0", glassHi: "#e8f6ff", dialCap: "#fff4ec",
};

/** the bread-slice silhouette (centred, w x h): straight sides, round bottom corners, a soft two-lobed crown */
const sliceShape = (w: number, h: number) => {
  const s = new THREE.Shape(), x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2, rb = w * 0.14, ys = y1 - h * 0.3;
  s.moveTo(x0 + rb, y0);
  s.lineTo(x1 - rb, y0); s.quadraticCurveTo(x1, y0, x1, y0 + rb);
  s.lineTo(x1, ys);
  s.bezierCurveTo(x1 + w * 0.1, ys + h * 0.12, x1 + w * 0.02, y1, x1 - w * 0.26, y1);
  s.quadraticCurveTo(0, y1 - h * 0.05, x0 + w * 0.26, y1);
  s.bezierCurveTo(x0 - w * 0.02, y1, x0 - w * 0.1, ys + h * 0.12, x0, ys);
  s.lineTo(x0, y0 + rb); s.quadraticCurveTo(x0, y0, x0 + rb, y0);
  return s;
};

export class Props {
  root = new THREE.Group();
  private toaster = new THREE.Group();
  private toasterBody = new THREE.Group();
  private lever = new THREE.Group();
  private toast = new THREE.Group();
  private toastSq = new THREE.Group();
  private outlet = new THREE.Group();
  private stache = new THREE.Group();
  constructor() {
    this.root.position.set(KITCHEN[0], KITCHEN[1], KITCHEN[2]);
    const [tw, th, td] = TOASTER_SIZE;
    // ---------------- THE TOASTER (local: base centre at TOASTER_C; the toast's slot is the FRONT one, at local z 0) ----------------
    // a chunky rounded body (pastel aqua), a pale chrome-ish rounded top, two round-ended slots (front + back), four round feet, a round
    // dial on the front (a dot = its mark), a round lever knob beside a flush rounded recess on the right side (low while toasting, UP
    // after the pop)
    const bz = -0.035, A = new Batch(0.25);
    A.add(T(rbox(tw, th - 0.02, td, 0.07, 5), 0, (th - 0.02) / 2 + 0.012, bz), P.toaster, "gloss");
    A.add(T(rbox(tw - 0.03, 0.03, td - 0.03, 0.014, 4), 0, th - 0.012, bz), P.toasterHi, "chrome");
    A.add(T(rbox(tw + 0.004, 0.018, td + 0.004, 0.009, 3), 0, th * 0.32, bz), L.toasterBand, "chrome");
    for (const z of [0, -0.07]) {
      A.add(T(rbox(TOAST_W + 0.036, 0.008, 0.044, 0.0039, 3), 0, th - 0.001, z), P.toasterDk, "paint");
      A.add(T(rbox(TOAST_W + 0.022, 0.012, 0.03, 0.0059, 3), 0, th + 0.002, z), P.slot, "matte");
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) A.add(sph(0.018, sx * (tw / 2 - 0.045), 0.008, bz + sz * (td / 2 - 0.035), 1, 0.55, 1, 14), L.toasterFoot, "matte");
    A.add(cylZ(0.024, 0.012, -tw * 0.27, th * 0.55, bz + td / 2 + 0.002, 28), L.dialFace, "gloss");
    A.add(ringZ(0.024, 0.005, -tw * 0.27, th * 0.55, bz + td / 2 + 0.008, 32, 8), P.toasterDk, "paint");
    A.add(sph(0.0055, -tw * 0.27 + 0.011, th * 0.55 + 0.011, bz + td / 2 + 0.009, 1, 1, 0.5, 10), L.dialDot, "matte");
    A.add(T(rbox(0.012, th * 0.58, 0.036, 0.0059, 3), tw / 2 + 0.001, th * 0.5, bz), P.toasterDk, "matte");
    A.build(this.toasterBody);
    const K = new Batch(0.3);
    K.add(sph(0.021, 0, 0, 0, 0.9, 0.8, 1, 18), L.knob, "gloss");
    K.build(this.lever);
    this.lever.position.set(tw / 2 + 0.014, th * 0.3, bz);
    this.toasterBody.add(this.lever);
    this.toaster.add(this.toasterBody);
    this.toaster.position.set(TOASTER_C[0], TOASTER_C[1], TOASTER_C[2]); this.root.add(this.toaster);

    // ---------------- THE TOAST (pivot = its centre (the spin); toastSq pivot = its bottom (the landing squash)) ----------------
    // a soft bread slice: a golden-brown crust shell, the pale crumb inset front + back, ITS FACE on the front = two round burn-mark eyes +
    // one round "o" burn mark (each a dark core in a soft lighter scorch halo): SHOCKED
    const Bt = new Batch(0.32), sh = sliceShape(TOAST_W, TOAST_H), sh2 = sliceShape(TOAST_W * 0.8, TOAST_H * 0.8);
    Bt.add(extrude(sh, 0.02, 0.006), P.toastCrust, "soft");
    for (const z of [1, -1]) Bt.add(T(extrude(sh2, 0.004, 0.0015), 0, -TOAST_H * 0.025, z * 0.0095), L.crumb, "soft");
    Bt.add(T(new THREE.CircleGeometry(TOAST_W * 0.3, 28), 0, -TOAST_H * 0.04, 0.0118), P.toast, "soft");
    const fz = 0.0123;
    for (const dx of [-1, 1]) {
      Bt.add(T(new THREE.CircleGeometry(0.0145, 24), dx * 0.022, 0.014, fz), L.burnHalo, "matte");
      Bt.add(T(new THREE.CircleGeometry(0.0098, 24), dx * 0.022, 0.014, fz + 0.0004), L.burnCore, "matte");
    }
    Bt.add(T(new THREE.CircleGeometry(0.0175, 28), 0, -0.026, fz), L.burnHalo, "matte");
    Bt.add(T(new THREE.CircleGeometry(0.0125, 28), 0, -0.026, fz + 0.0004), L.burnCore, "matte");
    const toastMesh = new THREE.Group(); Bt.build(toastMesh);
    toastMesh.position.y = TOAST_H / 2;
    this.toastSq.position.y = -TOAST_H / 2; this.toastSq.add(toastMesh);
    this.toast.add(this.toastSq); this.root.add(this.toast);

    // ---------------- THE PLATE (a round white plate: a raised rim, a soft blue rim line) ----------------
    const C = new Batch(0.3), pr = PLATE_R;
    const pl = lathe([[0.001, 0.002], [pr * 0.62, 0.002], [pr * 0.7, 0.0045], [pr * 0.86, 0.011], [pr, 0.016], [pr * 1.02, 0.013], [pr * 0.96, 0.0], [0.001, 0.0]], 48);
    C.add(T(pl, PLATE_C[0], PLATE_C[1] + 0.001, PLATE_C[2]), P.plate, "gloss");
    C.add(T(new THREE.TorusGeometry(pr * 0.9, 0.0035, 8, 48), PLATE_C[0], PLATE_C[1] + 0.0125, PLATE_C[2], Math.PI / 2), P.plateRim, "gloss");

    // ---------------- THE WASHER (a rounded white front-loader under the counter: its face = two dial eyes + the round door mouth) ----------
    // (its front sits a hair proud of the counter's cabinet front; the door + dials stand proud of that)
    const wx = WASHER_C[0], wfz = COUNTER_Z1 - 0.005, wd = 0.3, wh = 0.84, ww = 0.6;
    C.add(T(rbox(ww, wh, wd, 0.06, 4), wx, wh / 2 + 0.005, wfz - wd / 2), P.washer, "gloss");
    C.add(T(rbox(ww - 0.06, 0.15, 0.02, 0.009, 3), wx, WASHER_DIAL[1], wfz + 0.003), L.washPanel, "paint");
    C.add(T(rbox(ww - 0.08, 0.05, 0.012, 0.0059, 3), wx, 0.05, wfz + 0.001), L.washKick, "paint");
    const [dx, dy, dz] = WASHER_DOOR, dr = WASHER_DOOR_R;
    C.add(cylZ(dr * 1.18, 0.012, dx, dy, wfz + 0.004, 48), P.washerDk, "paint");
    C.add(ringZ(dr, 0.034, dx, dy, dz + 0.012, 56, 16), L.doorRim, "chrome");
    C.add(cylZ(dr * 0.86, 0.01, dx, dy, dz + 0.006, 48), L.doorIn, "gloss");
    C.add(cylZ(dr * 0.74, 0.01, dx, dy, dz + 0.009, 48), P.doorGlass, "gloss");
    C.add(T(new THREE.CircleGeometry(dr * 0.2, 24), dx - dr * 0.34, dy + dr * 0.34, dz + 0.0146), L.glassHi, "gloss");
    C.add(T(new THREE.CircleGeometry(dr * 0.075, 16), dx - dr * 0.08, dy + dr * 0.5, dz + 0.0146), L.glassHi, "gloss");
    // THE DIALS (the eyes): a coral round knob, a pale cap, a dark round mark (each "looks" a hair inward)
    for (const s of [-1, 1]) {
      const x = wx + s * WASHER_DIAL[0], y = WASHER_DIAL[1], r = WASHER_DIAL[2];
      C.add(cylZ(r, 0.024, x, y, wfz + 0.016, 32), P.dial, "gloss");
      C.add(cylZ(r * 0.66, 0.008, x, y, wfz + 0.03, 28), L.dialCap, "gloss");
      C.add(sph(r * 0.22, x - s * r * 0.16, y - r * 0.08, wfz + 0.034, 1, 1, 0.45, 12), L.dialDot, "matte");
    }
    C.build(this.root);

    // ---------------- THE OUTLET (a round domed wall plate: two round eye holes + a round "o" ground-hole mouth; NO plug, NO cord) ---------
    const D = new Batch(0.3), orr = OUTLET_R, DOME = 0.016;
    // (a flat round face + a rounded torus edge whose top is tangent to it: one smooth surface, no seam or pole for the ink pass to draw)
    const tb = 0.012;
    D.add(T(new THREE.CircleGeometry(orr - tb + 0.0004, 64), 0, 0, DOME), P.outlet, "gloss");
    D.add(T(new THREE.TorusGeometry(orr - tb, tb, 14, 64), 0, 0, DOME - tb), P.outlet, "gloss");
    D.add(T(new THREE.TorusGeometry(orr * 0.985, 0.003, 8, 56), 0, 0, 0.003), L.outletRim, "paint");
    const hole = (x: number, y: number, r: number) => {
      const zs = DOME + 0.0002;
      D.add(T(new THREE.TorusGeometry(r * 1.08, r * 0.2, 10, 28), x, y, zs - 0.0005), L.holeRim, "paint");
      D.add(T(new THREE.CircleGeometry(r * 1.02, 28), x, y, zs + 0.0004), P.hole, "matte");
      D.add(T(new THREE.CircleGeometry(r * 0.72, 24), x, y + r * 0.08, zs + 0.0008), L.holeIn, "matte");
    };
    for (const s of [-1, 1]) hole(s * OUTLET_EYE[0], OUTLET_EYE[1], OUTLET_EYE[2]);
    hole(0, OUTLET_MOUTH[0], OUTLET_MOUTH[1]);
    D.build(this.outlet);
    // THE REAL TINY MUSTACHE (shot 4): a round two-lobed brown sticker, its outer ends curling up into round tips, a soft shine
    // (a warm chestnut, lighter than the dark holes so the eyes + mouth stay readable round it; slim, sitting in the gap between them. It
    // lives on the NOINK layer: at C4ask's size the ink lines of the holes + its own outline merged into one dark blob; a thin dark-brown
    // shell behind it is its own soft outline instead)
    // (QA B5) a BIG clear light HANDLEBAR: two wide flat lobes pinched thin at the middle (no centre blob), each outer end sweeping up into a
    // round tip well outside the eye holes; ~1.6x the old sticker, a light chestnut, sitting in the gap between the eye holes + the mouth hole
    const E = new Batch(0.34), SC = "#9a5a2a", SH = "#e0aa72", SO = "#4a2614";
    const stacheParts = (k: number, dz: number, col: string, hi: boolean) => {
      for (const s of [-1, 1]) {
        E.add(T(sph(0.024 * k, 0, 0, 0, 1.35, 0.36, 0.4, 20), s * 0.026, 0, dz, 0, 0, s * 0.16), col, "soft");
        E.add(T(sph(0.012 * k, 0, 0, 0, 1.3, 0.6, 0.45, 14), s * 0.052, 0.0055, dz, 0, 0, s * 0.85), col, "soft");
        E.add(sph(0.0068 * k, s * 0.061, 0.0135, dz, 1, 1, 0.5, 12), col, "soft");
        if (hi) E.add(T(sph(0.0085, 0, 0, 0, 1.8, 0.4, 0.4, 10), s * 0.024, 0.003, 0.009, 0, 0, s * 0.16), SH, "soft");
      }
    };
    stacheParts(1.16, -0.003, SO, false);
    stacheParts(1, 0, SC, true);
    E.build(this.stache, false);
    this.stache.traverse((o) => o.layers.set(NOINK));
    this.stache.position.set(0, (OUTLET_EYE[1] - OUTLET_EYE[2] + OUTLET_MOUTH[0] + OUTLET_MOUTH[1]) / 2 - 0.003, DOME + 0.004);
    this.outlet.add(this.stache);
    this.outlet.position.set(OUTLET_C[0], OUTLET_C[1], OUTLET_C[2]); this.root.add(this.outlet);
  }
  update(_id: number, t: number, _f: number, _cam?: THREE.Camera) {
    const f = t * FPS, Ts = toastAt(t), O = outletAt(t), th = TOASTER_SIZE[1];
    // ka-CHUNK: the toaster squashes on the pop; the lever knob is LOW while the toast is in, snaps UP on the pop
    const j = Ts.pop;
    this.toasterBody.scale.set(1 + 0.05 * j, 1 - 0.07 * j, 1 + 0.03 * j);
    const up = Ts.inSlot ? 0 : sm((f - TOAST_POP_F + 1) / 2.5);
    this.lever.position.y = th * (0.3 + 0.38 * up);
    // THE TOAST: its centre on toastAt.p, the spin about the lens axis, the squash at its bottom
    this.toast.position.set(Ts.p[0] - KITCHEN[0], Ts.p[1] - KITCHEN[1], Ts.p[2] - KITCHEN[2]);
    this.toast.rotation.z = Ts.spin;
    this.toastSq.scale.set(1 + 0.5 * Ts.sq, 1 - Ts.sq, 1 + 0.2 * Ts.sq);
    // THE OUTLET: its tiny wobble with the ring; THE REAL MUSTACHE (boing: wider than tall on the overshoot)
    this.outlet.rotation.z = 0.05 * O.wob;
    const s = O.stache;
    this.stache.visible = s > 0.01;
    this.stache.scale.set(Math.max(0.01, s), Math.max(0.01, s * (1 - 0.35 * (s - 1))), Math.max(0.01, s));
  }
}
