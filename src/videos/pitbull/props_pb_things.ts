// OWNER: agent b (props). The chunky glossy THINGS of "Pitbull" outside THE MAP (each place's group sits at its PLACE_O offset; local
// coordinates = the story contract positions):
//   THE ISLE: THE SUITCASE (a glossy red hard-shell case lying flat: rounded corners, a yellow band, dark corner caps, two gold latches, round
//     travel stickers without text, a FLAT strap handle on its far side: never a stick; it squashes with dropAt on the landing), THE GLOBE
//     (globeAt: a giant glossy cartoon globe: painted blue seas, green-gold continents with inked coasts, white poles, NO labels, a golden
//     equator ring; rises out of the sea behind the store 1556-1579, spins, sinks 1612-1632).
//   THE DEN: THE DESK (warm wood, a SOLID front panel: the writer's legs hidden), THE LAPTOP (open, lid toward the writer: the lens sees a
//     BLANK lid back), a round mushroom desk lamp (no thin arm), a little potted plant + two books, THE CHAIR back behind him.
//   KODIAK: THE PLANE (planeAt: a small generic twin-prop, white + a blue stripe, round windows, NO logo / text: a smooth superellipse
//     fuselage, a high wing, two engines with blurred propeller discs, a tail fin, fat wheels; approach PLANE_FROM -> PLANE_TOUCH (touchdown
//     ON 1249) -> PLANE_STOP (1278), a slight nose-up flare, a touchdown dip; the door swings open 1276-1284 and a SOLID stair block (a
//     landing at the sill + 3 steps) slides out for Pitbull (PB_DOOR)).
//   THE HANGAR: THE TABLE (a cloth top + a navy skirt to the stage floor, a gold trim), THE CARE PACKAGE (packageAt: a cardboard box with a
//     red ribbon cross + a bow, NO text; the bow pops off and the two lid flaps spring OPEN 1366-1372), THE BEAR-REPELLENT CAN (a generic
//     orange can with a cute bear-face label, a white round cap; no brand, no text; rises out 1384-1390 with a soft glow), THE BELLS (three
//     little round golden bells on a red ribbon round the can's neck, swinging ON 1392 + re-jingles).
//   THE TOWN: two low snowy benches (solid block legs) + two round wooden planters with snowy round shrubs, set back + wide of the actors.
// Rules: no logos, no words, nothing stick- / tube-shaped at a character's hip height, nothing pops on one frame.
import * as THREE from "three";
import {
  PB_PAL, ISLE, DEN, KODIAK, HANGAR, TOWN, SUIT_C, SUIT_W, SUIT_H, SUIT_D, GLOBE_C, GLOBE_R, DESK_C, DESK_W, DESK_H, DESK_D, LAPTOP_C,
  WRITER_SEAT, planeAt, PLANE_FROM, PLANE_TOUCH, PLANE_STOP, PB_DOOR, TABLE_C, TABLE_W, TABLE_H, TABLE_D, PKG_C, PKG_W, PKG_H, packageAt,
  globeAt, dropAt, along3, WF, wob, spring, k1, cycSin, V3, Place, SHOTS,
} from "./story";
import { Batch, rbox, sph, lathe, T, cylY, cylZ, ringY, extrude, mesh, pmat, tint, merge, canvasTex, glowSprite, hotMat, decal, TAU } from "./props_kit";
import { NOINK } from "../bridge/ink";

const P = PB_PAL;
const grp = (parent: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

// ---------------------------------------------------------------- THE GLOBE texture (equirect, NO labels)
const LANDS: [number, number][][] = [
  [[-168, 66], [-140, 70], [-95, 72], [-80, 62], [-62, 56], [-55, 48], [-70, 43], [-76, 36], [-81, 30], [-80, 25], [-90, 29], [-97, 26], [-97, 19], [-88, 16], [-83, 9], [-78, 8], [-92, 14], [-105, 20], [-112, 28], [-117, 32], [-124, 40], [-125, 49], [-133, 56], [-148, 60], [-158, 57], [-165, 60]],
  [[-52, 60], [-42, 60], [-22, 70], [-20, 80], [-40, 83], [-62, 82], [-72, 77], [-60, 70]],
  [[-80, 9], [-62, 11], [-50, 2], [-35, -6], [-39, -20], [-48, -26], [-57, -36], [-65, -42], [-68, -54], [-74, -50], [-72, -30], [-71, -18], [-81, -6]],
  [[-10, 36], [-9, 43], [-2, 46], [0, 50], [8, 54], [10, 58], [5, 62], [14, 68], [22, 71], [32, 70], [42, 67], [44, 58], [40, 46], [28, 41], [24, 38], [16, 40], [12, 44], [6, 43], [3, 42]],
  [[-17, 15], [-16, 25], [-9, 33], [-5, 36], [10, 37], [20, 32], [32, 31], [36, 22], [43, 12], [51, 11], [44, 0], [40, -10], [40, -16], [33, -26], [26, -34], [18, -34], [12, -18], [13, -6], [9, 3], [-4, 5], [-12, 7]],
  [[40, 46], [44, 58], [42, 67], [60, 70], [80, 73], [105, 77], [130, 72], [160, 70], [180, 67], [172, 60], [160, 58], [156, 51], [141, 52], [135, 43], [128, 37], [121, 31], [120, 23], [109, 19], [106, 10], [100, 3], [99, 12], [93, 20], [87, 22], [80, 15], [77, 8], [72, 20], [66, 25], [57, 25], [56, 18], [44, 12], [36, 28], [35, 36], [36, 41]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [140, -38], [132, -32], [116, -35]],
  [[-6, 50], [2, 51], [-2, 56], [-5, 58], [-7, 55]],
  [[130, 31], [140, 35], [142, 41], [137, 38]],
  [[95, 5], [105, -6], [115, -8], [118, 0], [110, 2], [102, 2]],
  [[44, -14], [50, -16], [48, -25], [44, -22]],
];
const globeTex = () => canvasTex("pbGlobe", 2048, 1024, (g) => {
  const W = 2048, H = 1024, X = (lo: number) => ((lo + 180) / 360) * W, Y = (la: number) => ((90 - la) / 180) * H;
  const sea = g.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, "#3aa8e8"); sea.addColorStop(0.5, P.ocean); sea.addColorStop(1, "#2a8ad0");
  g.fillStyle = sea; g.fillRect(0, 0, W, H);
  // soft wave dashes
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 6; g.lineCap = "round";
  for (let i = 0; i < 160; i++) { const x = ((i * 397) % W), y = ((i * 211) % (H - 120)) + 60; g.beginPath(); g.arc(x, y, 26, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
  for (const L of LANDS) {
    g.beginPath(); L.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); g.closePath();
    const lg = g.createLinearGradient(0, Y(70), 0, Y(-40)); lg.addColorStop(0, "#c8d86a"); lg.addColorStop(0.45, P.mapLand); lg.addColorStop(1, "#e8c85a");
    g.fillStyle = lg; g.fill(); g.lineJoin = "round"; g.lineWidth = 9; g.strokeStyle = P.ink; g.stroke();
  }
  // the poles: white caps
  g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, W, Y(80)); g.fillRect(0, Y(-68), W, H - Y(-68));
  g.strokeStyle = P.ink; g.lineWidth = 8; g.beginPath(); g.moveTo(0, Y(80)); g.lineTo(W, Y(80)); g.moveTo(0, Y(-68)); g.lineTo(W, Y(-68)); g.stroke();
});
// ---------------------------------------------------------------- THE CAN label (a cute bear face; no text)
const canTex = () => canvasTex("pbCanLabel", 512, 256, (g) => {
  g.fillStyle = "#fff4dc"; g.fillRect(0, 0, 512, 256);
  g.fillStyle = P.canDk; g.fillRect(0, 0, 512, 22); g.fillRect(0, 234, 512, 22);
  const cx = 256, cy = 132, s = 74;
  const circ = (x: number, y: number, r: number, c: string, st = true) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = c; g.fill(); if (st) { g.lineWidth = 9; g.strokeStyle = P.ink; g.stroke(); } };
  circ(cx - s * 0.62, cy - s * 0.6, s * 0.3, P.bear); circ(cx + s * 0.62, cy - s * 0.6, s * 0.3, P.bear);
  circ(cx - s * 0.62, cy - s * 0.6, s * 0.13, P.bearMuzzle, false); circ(cx + s * 0.62, cy - s * 0.6, s * 0.13, P.bearMuzzle, false);
  g.beginPath(); g.ellipse(cx, cy, s * 0.92, s * 0.8, 0, 0, TAU); g.fillStyle = P.bear; g.fill(); g.lineWidth = 9; g.strokeStyle = P.ink; g.stroke();
  g.beginPath(); g.ellipse(cx, cy + s * 0.28, s * 0.42, s * 0.3, 0, 0, TAU); g.fillStyle = P.bearMuzzle; g.fill(); g.lineWidth = 6; g.stroke();
  g.beginPath(); g.ellipse(cx, cy + s * 0.15, s * 0.15, s * 0.1, 0, 0, TAU); g.fillStyle = P.bearNose; g.fill();
  circ(cx - s * 0.34, cy - s * 0.14, s * 0.1, P.ink, false); circ(cx + s * 0.34, cy - s * 0.14, s * 0.1, P.ink, false);
  circ(cx - s * 0.31, cy - s * 0.18, s * 0.035, "#ffffff", false); circ(cx + s * 0.37, cy - s * 0.18, s * 0.035, "#ffffff", false);
  g.beginPath(); g.arc(cx, cy + s * 0.32, s * 0.12, 0.2 * Math.PI, 0.8 * Math.PI); g.lineWidth = 6; g.strokeStyle = P.ink; g.stroke();
  // little round dots either side (a friendly pattern)
  for (const x of [70, 120, 392, 442]) circ(x, cy, 14, "#ffc83a", false);
});

// ---------------------------------------------------------------- THE PLANE: a superellipse fuselage (nose toward -x)
const FUS = { x0: -4.7, x1: 5.3, n: 5 };
const fusProf = (x: number) => {
  // returns [centre y, half height, half width]
  if (x < -2.8) { const u = (x + 2.8) / (FUS.x0 + 2.8), e = Math.sqrt(Math.max(0, 1 - u * u)); return [2.02 - 0.12 * u, 1.1 * e, 1.1 * e]; }
  if (x < 2.0) return [2.05, 1.1, 1.1];
  const u = (x - 2.0) / (FUS.x1 - 2.0), s = u * u * (3 - 2 * u), tip = x > FUS.x1 - 0.35 ? Math.sqrt(Math.max(0, 1 - ((x - (FUS.x1 - 0.35)) / 0.35) ** 2)) : 1;
  return [2.05 + 0.7 * s, (1.1 - 0.75 * s) * tip, (1.1 - 0.82 * s) * tip];
};
const se = (a: number, n: number): [number, number] => { const c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), n) + Math.pow(Math.abs(s), n), -1 / n); return [c * k, s * k]; };
/** a patch of the fuselage surface: x in [xa, xb], angle a (0 = +z, PI/2 = +y) in [aa, ab], offset o (x the radii) */
const fusPatch = (xa: number, xb: number, aa: number, ab: number, o = 1, nx = 60, na = 48, col?: (x: number, y: number, z: number) => string) => {
  const pos: number[] = [], cols: number[] = [], idx: number[] = [], c = new THREE.Color();
  for (let i = 0; i <= nx; i++) {
    const x = xa + ((xb - xa) * i) / nx, [cy, ry, rz] = fusProf(x);
    for (let j = 0; j <= na; j++) {
      const a = aa + ((ab - aa) * j) / na, [cz, sy] = se(a, FUS.n);
      const y = cy + ry * sy * o, z = rz * cz * o;
      pos.push(x, y, z);
      c.set(col ? col(x, y, z) : "#ffffff"); cols.push(c.r, c.g, c.b);
      if (i < nx && j < na) { const p = i * (na + 1) + j; idx.push(p, p + na + 1, p + 1, p + 1, p + na + 1, p + na + 2); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  g.setIndex(idx); g.computeVertexNormals(); return g;
};
/** the door (local x range on the +z side) + its sill: PB_DOOR relative to PLANE_STOP */
const DOOR_X = PB_DOOR[0] - PLANE_STOP[0], DOOR_W = 0.98, SILL_Y = PB_DOOR[1], DOOR_TOP = 2.92;
/** the hull angle whose superellipse height is y at station x (bisection) */
const angAt = (x: number, y: number) => {
  const [cy, ry] = fusProf(x), v = Math.max(-0.999, Math.min(0.999, (y - cy) / ry));
  let lo = -Math.PI / 2, hi = Math.PI / 2;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (se(m, FUS.n)[1] < v) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

export class Things {
  root = new THREE.Group();
  private by: [Place, THREE.Group][] = [];
  private suit: THREE.Group; private globe: THREE.Group; private globeBall: THREE.Group;
  private plane: THREE.Group; private door: THREE.Group; private stairs: THREE.Group; private discs: THREE.Mesh[] = []; private blades: THREE.Group[] = [];
  private flapL: THREE.Group; private flapR: THREE.Group; private bow: THREE.Group; private can: THREE.Group; private canGlow: THREE.Sprite; private bells: THREE.Group[] = [];
  constructor() {
    const isle = grp(this.root, ...ISLE), den = grp(this.root, ...DEN), kod = grp(this.root, ...KODIAK), hg = grp(this.root, ...HANGAR), town = grp(this.root, ...TOWN);
    this.by = [["isle", isle], ["den", den], ["kodiak", kod], ["hangar", hg], ["town", town]];

    // ======== THE SUITCASE (origin at its bottom centre; squashes about the bottom)
    this.suit = grp(isle, SUIT_C[0], SUIT_C[1], SUIT_C[2]);
    {
      const b = new Batch(0.28), w = SUIT_W, h = SUIT_H, d = SUIT_D;
      b.add(T(rbox(w, h, d, 0.07, 4), 0, h / 2, 0), P.case, "gloss");
      b.add(T(rbox(w + 0.016, 0.07, d + 0.016, 0.03, 3), 0, h * 0.52, 0), P.caseBand, "gloss");
      b.add(T(rbox(0.07, h + 0.014, d + 0.014, 0.03, 3), -w * 0.28, h / 2, 0), P.caseBand, "gloss");
      b.add(T(rbox(0.07, h + 0.014, d + 0.014, 0.03, 3), w * 0.28, h / 2, 0), P.caseBand, "gloss");
      for (const sx of [-1, 1]) for (const sy of [0, 1]) for (const sz of [-1, 1]) b.add(sph(0.05, sx * (w / 2 - 0.035), 0.035 + sy * (h - 0.07), sz * (d / 2 - 0.035), 1, 1, 1, 12), P.caseDk, "gloss");
      for (const sx of [-1, 1]) b.add(T(rbox(0.07, 0.06, 0.03, 0.01), sx * w * 0.14, h * 0.66, d / 2 + 0.008), P.gold, "chrome");
      // the FLAT strap handle on the far side (-z): a short flat loop, never a stick
      b.add(T(rbox(0.26, 0.05, 0.025, 0.012), 0, h * 0.55, -d / 2 - 0.016), P.caseDk, "soft");
      // round travel stickers (no text)
      b.add(T(cylZ(0.055, 0.006, 0, 0, 0, 24), -w * 0.38, h * 0.3, d / 2 + 0.004), P.star, "paint");
      b.add(T(cylZ(0.045, 0.006, 0, 0, 0, 24), w * 0.4, h * 0.26, d / 2 + 0.004), P.crowdHatC, "paint");
      b.add(T(cylZ(0.035, 0.006, 0, 0, 0, 24), w * 0.43, h * 0.78, d / 2 + 0.004), "#ffffff", "paint");
      b.build(this.suit);
    }
    // ======== THE GLOBE (behind the store, out at sea)
    this.globe = grp(isle, GLOBE_C[0], GLOBE_C[1], GLOBE_C[2]);
    {
      const tilt = grp(this.globe); tilt.rotation.z = 0.4; tilt.rotation.x = 0.15;
      this.globeBall = grp(tilt);
      const m = new THREE.MeshPhongMaterial({ map: globeTex(), specular: new THREE.Color(0.45, 0.45, 0.45), shininess: 60, emissive: new THREE.Color(0.25, 0.25, 0.25), emissiveMap: globeTex() });
      this.globeBall.add(mesh(new THREE.SphereGeometry(GLOBE_R, 64, 40), m));
      const rb = new Batch(0.35);
      rb.add(ringY(GLOBE_R * 1.07, 0.2, 0, 0, 0, 96, 14), P.gold, "chrome");
      rb.add(sph(0.45, 0, GLOBE_R * 1.02, 0, 1, 0.6, 1, 16), P.gold, "chrome");
      rb.build(tilt);
    }

    // ======== THE DEN: desk, laptop, lamp, plant, books, chair
    {
      const b = new Batch(0.26), z0 = DESK_C[2], zc = z0 - DESK_D / 2;
      b.add(T(rbox(DESK_W + 0.08, 0.06, DESK_D + 0.06, 0.025), DESK_C[0], DESK_H - 0.03, zc), P.desk, "gloss");
      b.add(T(rbox(DESK_W, DESK_H - 0.06, 0.05, 0.02), DESK_C[0], (DESK_H - 0.06) / 2, z0 - 0.03), P.deskDk, "paint");
      for (const sx of [-1, 1]) b.add(T(rbox(0.06, DESK_H - 0.06, DESK_D - 0.04, 0.02), sx * (DESK_W / 2 - 0.03), (DESK_H - 0.06) / 2, zc), P.deskDk, "paint");
      // a drawer line + two round knobs on the front panel
      b.add(T(rbox(DESK_W * 0.42, 0.2, 0.012, 0.01), DESK_C[0] + DESK_W * 0.22, DESK_H - 0.2, z0 - 0.002), P.desk, "paint");
      b.add(sph(0.022, DESK_C[0] + DESK_W * 0.22, DESK_H - 0.2, z0 + 0.012, 1, 1, 0.6, 12), P.gold, "chrome");
      // THE LAPTOP: the base runs from the hinge toward the writer; the lid stands at the hinge, leaning back toward the lens
      const lx = LAPTOP_C[0], ly = LAPTOP_C[1], lz = LAPTOP_C[2];
      b.add(T(rbox(0.42, 0.022, 0.29, 0.01), lx, ly + 0.011, lz - 0.145), P.laptopDk, "gloss");
      b.build(grp(den));
      const lid = new Batch(0.26); lid.add(T(rbox(0.42, 0.29, 0.018, 0.012), 0, 0.145, 0), P.laptop, "gloss");
      const piv = grp(den, lx, ly + 0.02, lz); piv.rotation.x = 0.26; lid.build(piv);
      const scr = mesh(new THREE.PlaneGeometry(0.38, 0.25), hotMat("#bfe8ff", 1.1), false); scr.position.set(0, 0.145, -0.011); scr.rotation.y = Math.PI; piv.add(scr);
      // the round mushroom lamp (screen-right of the writer, no thin arm)
      const L = new Batch(0.3), lpx = 0.6, lpz = -0.88;
      L.add(T(lathe([[0.0001, 0], [0.09, 0], [0.095, 0.02], [0.06, 0.04], [0.0001, 0.045]], 28), lpx, DESK_H, lpz), P.caseBand, "gloss");
      L.add(cylY(0.03, 0.16, lpx, DESK_H + 0.12, lpz, 16), P.caseBand, "gloss");
      L.add(T(lathe([[0.0001, 0.17], [0.07, 0.165], [0.13, 0.11], [0.155, 0.04], [0.15, 0.0], [0.0001, 0.02]], 32), lpx, DESK_H + 0.17, lpz), P.crowdHatA, "gloss");
      L.build(grp(den));
      const bulb = mesh(sph(0.05, lpx, DESK_H + 0.18, lpz, 1, 0.6, 1, 14), hotMat("#fff2c0", 1.6), false); den.add(bulb);
      // a potted round plant + two books (screen-left)
      const D = new Batch(0.28);
      D.add(T(lathe([[0.0001, 0], [0.065, 0], [0.08, 0.11], [0.085, 0.12], [0.0001, 0.12]], 24), -0.58, DESK_H, -0.9), P.case, "gloss");
      D.add(sph(0.09, -0.58, DESK_H + 0.17, -0.9, 1, 0.9, 1, 16), P.plant, "soft");
      D.add(sph(0.06, -0.52, DESK_H + 0.22, -0.88, 1, 1, 1, 14), P.plant, "soft");
      D.add(T(rbox(0.26, 0.045, 0.19, 0.01), -0.36, DESK_H + 0.0225, -0.95, 0, 0.2), P.crowdHatC, "paint");
      D.add(T(rbox(0.23, 0.04, 0.17, 0.01), -0.36, DESK_H + 0.065, -0.95, 0, -0.1), P.houseC, "paint");
      // THE CHAIR back (behind him: only its rounded shoulders show)
      const ws = WRITER_SEAT;
      D.add(T(rbox(0.66, 0.66, 0.12, 0.08, 4), ws[0], ws[1] + 0.42, ws[2] - 0.32), "#d8603a", "soft");
      D.add(T(rbox(0.58, 0.56, 0.02, 0.06, 3), ws[0], ws[1] + 0.42, ws[2] - 0.255), "#f08a5a", "soft");
      D.build(grp(den));
    }

    // ======== THE PLANE (origin = the wheels' ground point under the fuselage centre; nose toward -x)
    this.plane = grp(kod);
    {
      const pg = grp(this.plane);
      const stripe = (x: number, y: number) => { const [cy] = fusProf(x); return y > cy - 0.16 && y < cy + 0.02 ? P.planeStripe : y < cy - 0.75 ? "#dde4f0" : P.plane; };
      const fm = pmat("gloss", 0.28);
      const body = mesh(fusPatch(FUS.x0, FUS.x1, 0, TAU, 1, 90, 64, (x, y) => stripe(x, y)), fm); pg.add(body);
      const b = new Batch(0.28);
      // the cockpit windshield (dark glossy) + round cabin windows (+z side; the -z side too)
      for (const sz of [-1, 1]) {
        b.add(sph(0.36, -3.45, 2.55, sz * 0.52, 1.2, 0.55, 0.62, 18), P.planeWin, "chrome");
        for (const x of [-2.3, -1.4, -0.5, 2.2]) { const [cy, , rz] = fusProf(x); b.add(sph(0.2, x, cy + 0.38, sz * rz * 0.985, 1, 1, 0.35, 16), P.planeWin, "chrome"); }
      }
      // the high wing + engines
      b.add(T(rbox(2.0, 0.24, 14.5, 0.11, 3), -0.5, 3.2, 0), P.plane, "gloss");
      b.add(T(rbox(2.02, 0.08, 1.4, 0.04, 2), -0.5, 3.2, 6.55), P.planeStripe, "gloss");
      b.add(T(rbox(2.02, 0.08, 1.4, 0.04, 2), -0.5, 3.2, -6.55), P.planeStripe, "gloss");
      for (const sz of [-1, 1]) {
        b.add(sph(0.42, -1.2, 3.0, sz * 2.9, 2.3, 1, 1, 22), P.plane, "gloss");
        b.add(T(lathe([[0.0001, 0], [0.18, 0.02], [0.22, 0.12], [0.0001, 0.34]], 20), -2.15, 3.0, sz * 2.9, 0, 0, Math.PI / 2), P.ribbon, "gloss");
      }
      // the tail: a rounded fin + the stabiliser
      const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(1.7, 0); fin.quadraticCurveTo(1.6, 1.4, 1.25, 1.9); fin.quadraticCurveTo(0.9, 2.05, 0.7, 1.8); fin.quadraticCurveTo(0.3, 0.8, 0, 0);
      b.add(T(extrude(fin, 0.16, 0.05), 3.4, 2.45, 0), P.planeStripe, "gloss");
      b.add(T(rbox(1.2, 0.14, 4.6, 0.06, 2), 4.55, 2.85, 0), P.plane, "gloss");
      // the gear: fat round wheels + chunky fairings
      for (const sz of [-1, 1]) {
        b.add(T(rbox(1.0, 0.5, 0.42, 0.2, 3), -0.6, 0.95, sz * 1.0), "#dde4f0", "gloss");
        b.add(cylZ(0.4, 0.28, -0.6, 0.4, sz * 1.25, 24), "#24262e", "soft");
        b.add(cylZ(0.2, 0.3, -0.6, 0.4, sz * 1.25, 18), "#9aa0b0", "chrome");
      }
      b.add(cylZ(0.3, 0.24, -3.3, 0.3, 0, 22), "#24262e", "soft");
      b.add(T(rbox(0.36, 0.5, 0.3, 0.12), -3.3, 0.75, 0), "#dde4f0", "gloss");
      // the doorway: a dark interior patch on the hull (hidden behind the closed door)
      b.add(T(fusPatch(DOOR_X - DOOR_W / 2, DOOR_X + DOOR_W / 2, angAt(DOOR_X, SILL_Y), angAt(DOOR_X, DOOR_TOP), 1.006, 8, 10), 0, 0, 0), "#2a2438", "matte");
      b.build(pg);
      // propellers: blurred discs (NOINK) + 3 blades each
      for (const sz of [-1, 1]) {
        const disc = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), new THREE.MeshBasicMaterial({ color: "#eef4ff", transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }));
        disc.layers.set(NOINK); disc.rotation.y = Math.PI / 2; disc.position.set(-2.4, 3.0, sz * 2.9); pg.add(disc); this.discs.push(disc);
        const bl = grp(pg, -2.3, 3.0, sz * 2.9), bb = new Batch(0.25);
        for (let i = 0; i < 3; i++) bb.add(T(rbox(0.06, 1.05, 0.16, 0.03), 0, 0.55, 0, 0, 0, 0).rotateX((i * TAU) / 3), "#3a3e4a", "soft");
        bb.build(bl); this.blades.push(bl);
      }
      // THE DOOR: hinged at its front edge (toward the nose), swings outward
      this.door = grp(pg, DOOR_X - DOOR_W / 2, 0, 1.3); // (fix) the leaf sits just proud of the doorway: Pitbull waits between it + the dark doorway
      const dd = new Batch(0.28);
      dd.add(T(rbox(DOOR_W, DOOR_TOP - SILL_Y, 0.07, 0.06), DOOR_W / 2, (SILL_Y + DOOR_TOP) / 2, 0.0), P.plane, "gloss");
      dd.add(T(rbox(DOOR_W * 0.98, 0.12, 0.075, 0.02), DOOR_W / 2, (SILL_Y + DOOR_TOP) / 2 - 0.12, 0.0), P.planeStripe, "gloss");
      dd.add(sph(0.17, DOOR_W / 2, DOOR_TOP - 0.55, 0.04, 1, 1, 0.3, 16), P.planeWin, "chrome");
      dd.build(this.door);
      // THE STAIRS: a SOLID block (a landing at the sill + 3 steps down), sliding out from the hull
      this.stairs = grp(pg, DOOR_X, 0, 0.95);
      const sb = new Batch(0.26), sd = 0.34, hs = [SILL_Y, SILL_Y * 0.72, SILL_Y * 0.46, SILL_Y * 0.2];
      sb.add(T(rbox(DOOR_W + 0.1, SILL_Y, 0.72, 0.04), 0, SILL_Y / 2, 0.36), "#c8ccd8", "paint");
      for (let i = 1; i < 4; i++) sb.add(T(rbox(DOOR_W + 0.1, hs[i], sd, 0.04), 0, hs[i] / 2, 0.72 + sd * (i - 0.5)), "#c8ccd8", "paint");
      for (let i = 0; i < 4; i++) sb.add(T(rbox(DOOR_W + 0.12, 0.04, i ? sd : 0.72, 0.015), 0, hs[i] - 0.01, i ? 0.72 + sd * (i - 0.5) : 0.36), P.ribbon, "soft");
      sb.build(this.stairs);
    }

    // ======== THE HANGAR: table, package, can, bells
    {
      const b = new Batch(0.28), tx = TABLE_C[0], ty = TABLE_C[1], tz = TABLE_C[2];
      b.add(T(rbox(TABLE_W, TABLE_H - 0.04, TABLE_D, 0.04), tx, ty + (TABLE_H - 0.04) / 2, tz), "#2a3a7a", "soft");
      b.add(T(rbox(TABLE_W + 0.1, 0.05, TABLE_D + 0.1, 0.025), tx, ty + TABLE_H - 0.025, tz), "#fff8ec", "soft");
      b.add(T(rbox(TABLE_W + 0.11, 0.07, TABLE_D + 0.11, 0.02), tx, ty + TABLE_H - 0.09, tz), P.gold, "gloss");
      for (let i = 0; i < 7; i++) b.add(sph(0.035, tx - TABLE_W / 2 + 0.07 + (i * (TABLE_W - 0.14)) / 6, ty + TABLE_H - 0.13, tz + TABLE_D / 2 + 0.05, 1, 1, 0.6, 10), P.gold, "gloss");
      // THE BOX (cardboard; an open top: walls + a dark inside; the lid = two flaps)
      const w = PKG_W, h = PKG_H, d = PKG_W * 0.8, px = PKG_C[0], py = PKG_C[1], pz = PKG_C[2];
      b.add(T(rbox(w, h - 0.01, d, 0.025), px, py + (h - 0.01) / 2, pz), P.box, "paint");
      b.add(T(rbox(w - 0.05, 0.01, d - 0.05, 0.004), px, py + h - 0.012, pz), "#4a3020", "matte");
      for (let i = 0; i < 5; i++) b.add(sph(0.05, px - 0.13 + i * 0.065, py + h - 0.02, pz + (i % 2 ? 0.05 : -0.04), 1, 0.6, 1, 10), "#ffe27a", "soft");
      // the ribbon down the walls (front / back / sides)
      b.add(T(rbox(0.05, h, d + 0.012, 0.01), px, py + h / 2, pz), P.ribbon, "gloss");
      b.add(T(rbox(w + 0.012, h, 0.05, 0.01), px, py + h / 2, pz), P.ribbon, "gloss");
      b.build(grp(hg));
      // the two flaps: hinged on the left / right top edges
      const flap = (s: number) => {
        const g = grp(hg, px + s * w / 2, py + h, pz), fb = new Batch(0.28);
        fb.add(T(rbox(w / 2, 0.016, d, 0.006), -s * w / 4, 0.008, 0), P.box, "paint");
        fb.add(T(rbox(w / 2, 0.02, 0.05, 0.006), -s * w / 4, 0.012, 0), P.ribbon, "gloss");
        if (s < 0) fb.add(T(rbox(0.05, 0.02, d, 0.006), -s * (w / 2 - 0.026), 0.013, 0), P.ribbon, "gloss");
        fb.build(g); return g;
      };
      this.flapL = flap(-1); this.flapR = flap(1);
      // the bow: two round loops + a knot + two short tails
      this.bow = grp(hg, px, py + h + 0.02, pz);
      const bw = new Batch(0.3);
      for (const s of [-1, 1]) bw.add(T(new THREE.TorusGeometry(0.06, 0.022, 10, 20), s * 0.065, 0.05, 0, 0, 0, s * 0.5), P.ribbon, "gloss");
      bw.add(sph(0.035, 0, 0.035, 0, 1, 0.9, 1, 12), P.ribbon, "gloss");
      for (const s of [-1, 1]) bw.add(T(rbox(0.03, 0.012, 0.09, 0.005), s * 0.03, 0.012, 0.06, 0, s * 0.4), P.ribbon, "gloss");
      bw.build(this.bow);
      // THE CAN (its base at the group origin) + the label + the cap + the bells on a ribbon
      this.can = grp(hg, px, py, pz + 0.02);
      // (fix) a clearly SQUAT SPRAY CAN: a fat straight cylinder, a flat rim, a wide white DOME cap with a little side nozzle (never a bottle neck)
      const cb = new Batch(0.3), cr = 0.098, chh = 0.2;
      cb.add(cylY(cr, chh, 0, chh / 2, 0, 32), P.can, "gloss");
      cb.add(T(new THREE.TorusGeometry(cr * 0.97, 0.012, 8, 32), 0, 0.008, 0, Math.PI / 2), P.canDk, "gloss");
      cb.add(T(lathe([[cr, 0], [cr * 0.97, 0.012], [cr * 0.9, 0.018], [0.0001, 0.018]], 28), 0, chh, 0), P.canDk, "gloss");
      cb.add(T(lathe([[0.0001, 0], [cr * 0.86, 0], [cr * 0.84, 0.03], [cr * 0.66, 0.065], [cr * 0.34, 0.085], [0.0001, 0.09]], 28), 0, chh + 0.012, 0), "#ffffff", "gloss");
      cb.add(T(rbox(0.05, 0.026, 0.03, 0.01), cr * 0.45, chh + 0.07, 0.02), P.canDk, "gloss");
      cb.add(T(new THREE.TorusGeometry(cr * 1.02, 0.012, 8, 32), 0, chh - 0.035, 0, Math.PI / 2), P.ribbon, "gloss");
      cb.build(this.can);
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(cr * 1.012, cr * 1.012, chh * 0.6, 40, 1, true, -1.15, 2.3), new THREE.MeshPhongMaterial({ map: canTex(), emissive: new THREE.Color(0.3, 0.3, 0.3), emissiveMap: canTex(), shininess: 50, specular: new THREE.Color(0.3, 0.3, 0.3) }));
      lab.position.y = chh * 0.48; this.can.add(lab);
      for (let i = 0; i < 3; i++) {
        const a = [-1.0, 1.0, 2.0][i], g = grp(this.can, Math.sin(a) * cr * 1.05, chh - 0.04, Math.cos(a) * cr * 1.05), bb = new Batch(0.32);
        bb.add(T(lathe([[0.0001, -0.055], [0.03, -0.052], [0.034, -0.035], [0.028, -0.015], [0.018, -0.005], [0.0001, 0]], 20), 0, 0, 0.012), P.bell, "chrome");
        bb.add(sph(0.009, 0, -0.058, 0.012, 1, 1, 1, 8), P.goldDk, "chrome");
        bb.build(g); this.bells.push(g);
      }
      this.canGlow = glowSprite("can", "rgba(255,230,170,0.8)", "rgba(255,160,80,0.3)");
      this.canGlow.position.set(0, 0.14, -0.06); this.canGlow.scale.setScalar(0.5); this.can.add(this.canGlow);
    }

    // ======== THE TOWN: benches + planters, set back + wide
    {
      const b = new Batch(0.26);
      for (const s of [-1, 1]) {
        const bx = s * 3.3, bz = -5.2;
        b.add(T(rbox(1.7, 0.1, 0.5, 0.04), bx, 0.46, bz), "#a8744a", "paint");
        b.add(T(rbox(1.7, 0.42, 0.09, 0.04), bx, 0.78, bz - 0.22), "#a8744a", "paint");
        for (const e of [-1, 1]) b.add(T(rbox(0.16, 0.42, 0.46, 0.04), bx + e * 0.7, 0.21, bz), "#5a4a5a", "paint");
        b.add(T(rbox(1.62, 0.06, 0.44, 0.03), bx, 0.53, bz), P.snow, "soft");
        b.add(T(rbox(1.62, 0.05, 0.1, 0.025), bx, 1.01, bz - 0.22), P.snow, "soft");
        const qx = s * 2.15, qz = -3.6;
        b.add(T(lathe([[0.0001, 0], [0.4, 0], [0.44, 0.5], [0.46, 0.52], [0.0001, 0.52]], 32), qx, 0, qz), "#8a5a3a", "paint");
        b.add(T(new THREE.TorusGeometry(0.43, 0.03, 8, 32), qx, 0.2, qz, Math.PI / 2), "#5a3a24", "paint");
        b.add(sph(0.42, qx, 0.78, qz, 1, 0.85, 1, 20), P.palmDk, "soft");
        b.add(sph(0.3, qx, 1.02, qz, 1.1, 0.5, 1.1, 18), P.snow, "soft");
      }
      b.build(grp(town));
    }
  }

  update(id: number, t: number, f: number) {
    const place = SHOTS[id - 1].place;
    for (const [p, g] of this.by) g.visible = p === place;
    if (place === "isle") {
      const sq = dropAt(t).squash;
      this.suit.scale.set(1 + 0.05 * sq, 1 - 0.09 * sq, 1 + 0.05 * sq);
      const G = globeAt(t);
      this.globe.visible = G.rise > 0.001;
      this.globe.position.y = GLOBE_C[1] - GLOBE_R * 2.2 * (1 - G.rise);
      this.globeBall.rotation.y = G.spin;
    }
    if (place === "kodiak") {
      const A = planeAt(t);
      const p = A.u < 1 ? along3([PLANE_FROM, PLANE_TOUCH], A.u) : along3([PLANE_TOUCH, PLANE_STOP], A.roll);
      // the flare (nose up on the approach), the touchdown dip
      const dip = -0.08 * wob(f, WF.landed, 1, 3) * Math.sin(Math.max(0, f - WF.landed) * 0.9);
      this.plane.position.set(p[0], p[1] + dip, p[2]);
      this.plane.rotation.z = A.u < 1 ? -0.07 * Math.min(1, A.u * 1.5) : -0.07 * (1 - k1(f, [[WF.landed, 0], [WF.landed + 8, 1]]));
      // propellers: the discs while spinning; the blades turn (slowing as the engines wind down)
      for (const d of this.discs) (d.material as THREE.MeshBasicMaterial).opacity = 0.42 * A.props;
      const ang = f * (0.35 + 1.1 * A.props);
      this.blades.forEach((b, i) => { b.rotation.x = ang + i; });
      // the door swings open, the stairs slide out
      this.door.rotation.y = -1.75 * (A.door < 1 ? A.door * (1 + 0.06 * Math.sin(Math.PI * A.door)) : 1); // (fix) an eased swing 1276-1284: the leaf wipes Pitbull into view
      this.stairs.visible = A.door > 0.001;
      this.stairs.scale.set(1, 1, Math.max(1e-3, Math.min(1, A.door * 1.15)));
    }
    if (place === "hangar") {
      const K = packageAt(t);
      const th = 2.05 * Math.min(1.08, spring(f, 1366, 0.55, 2.5)) * (f >= 1366 ? 1 : 0);
      this.flapL.rotation.z = th; this.flapR.rotation.z = -th;
      // the bow pops off (up + away) as the flaps open
      const bu = k1(f, [[1365, 0], [1371, 1]]);
      this.bow.visible = bu < 0.999;
      this.bow.position.y = PKG_C[1] + PKG_H + 0.02 + 0.25 * bu;
      this.bow.scale.setScalar(Math.max(1e-3, 1 + 0.3 * bu - 1.3 * bu * bu));
      // the can rises out of the box (hidden inside before)
      const c = K.can;
      this.can.visible = c > 0.001;
      this.can.position.y = PKG_C[1] + PKG_H * 0.1 + (PKG_H * 0.9 + 0.05) * c;
      this.can.rotation.y = 0.25 * (1 - Math.min(1, c)) + 0.05 * cycSin(f, 1 / 2);
      (this.canGlow.material as THREE.SpriteMaterial).opacity = 0.75 * Math.min(1, c) * (0.6 + 0.4 * wob(f, 1390, 1, 10));
      this.bells.forEach((g, i) => { g.rotation.z = 0.55 * K.bells * Math.sin(f * 1.6 + i * 1.9); g.rotation.x = 0.3 * K.bells * Math.cos(f * 1.3 + i); });
    }
    void tint; void merge; void decal;
  }
}
export type { V3 };
