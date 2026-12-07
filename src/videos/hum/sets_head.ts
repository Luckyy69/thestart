// OWNER: agent a (sets). THE HEAD HOUSE (local to HEAD, sets_layout HEADD; shots 4 "head", 5 "head" -> "onair" 542-554 (THE TURN), 6-7
// "onair"). Technique: blind's sets_eye / finger's sets_theatre (painted interiors, merged Bat batches, sets_mat two-tone, ink) + a
// profile-outline SHELL builder (the head's silhouette sampled as a smooth curve, offset inward, extruded in z as an outer skin, an inner
// skin + a cut-face band), one PAINTED BACK-WALL canvas carrying every room's wallpaper (crisp, inked, no words).
//   BEAN'S HEAD AS A GIANT CUT-AWAY DOLL'S HOUSE in PROFILE (facing +x), the cut face on z = 0 toward the cameras, rooms 1.2 m deep:
//   his bean-shaped skin silhouette with the cut edge a thick inked band (skin outside, cream plaster inside), his messy brown HAIR as
//   a thatched roof with his crown spikes, his big round RED NOSE as THE NOSE TOWER (glossy), his chin + jaw, standing on his STRIPED
//   TEE (shoulders + collar = the basement, the tee runs on down out of frame: never floating).
//   Rooms (back wall = one painted canvas): the BASEMENT (brick: body's bellows at LUNGS_L), the THROAT stairwell in the neck (rosy
//   stripes; zig-zag stair flights at the back, the VOICE-BOX STAGE landing at VOX_L: a round dais, footlights, a little red curtain),
//   the JUNCTION hall (cream + teal wainscot, the slow PENDULUM CLOCK (gag), a ladder up), the soft-palate TRAPDOOR hatch (VELUM_L: body's
//   flap fills it), the MOUTH room (rose wallpaper; the round CHEEK arch in its back wall with a pink alcove beyond (body's balloon);
//   the MOUTH DOOR opening in the face at MOUTH_DOOR_L (body's lip doors)), the NOSE CORRIDOR (teal wallpaper, a red carpet runner,
//   two glowing sconces, a pot plant), THE NOSE TOWER: the vestibule over the NOSTRIL holes (NOSTRIL_L +- NOSTRIL_DZ in its flat
//   underside, inked rims) + THE NOSE STUDIO above (egg-crate foam walls) with its TWO BRIDGE WINDOWS + blue louvred SHUTTERS in the far
//   wall (HEADD.shutterWin: closed with glowing slits until turnAt.shutters flings them open into the room 541-546 with an overshoot:
//   THE TURN's cause; the hot sky beyond), the ATTIC + EYE ROOM under the hair (warm boards, THE EYE WINDOW at EYE_WIN_L with curtains
//   that BREATHE (gag) and his brow as a pelmet, a hammock with a sleepy thought-bean (gag)). Outside: the LEDGE (GERM_LEDGE_Y) hung
//   under the nose on struts (the germ walks in on it), a warm hazy sky with painted clouds.
// THE TURN (C5studio): the windows + shutters face the camera from the studio's far wall: cause (shutters) + effect (the sun beyond,
// lightfx shafts) in one frame. Every gag a pure function of t. CAMERA SPACE z > 0.4 EMPTY. No words, no logos.
import * as THREE from "three";
import { HEAD, FPS, turnAt } from "./story";
import { HEADD, SHUTTER_WIN, SHUTTER_RAIL_Y } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng, planksHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2, ZB = 1.2, ZO = 1.32, BAND = 0.1;
type P2 = [number, number];
// ---------------------------------------------------------------- the profile outline (local xy; facing +x)
/** curve U: the nose underside's front corner, round the nose, the forehead, over the crown, down the back of the head + neck */
const CU: P2[] = [[2.12, 2.86], [2.3, 3.0], [2.38, 3.3], [2.33, 3.7], [2.13, 4.1], [1.82, 4.42], [1.45, 4.62], [1.12, 4.72], [0.5, 4.88], [-0.2, 4.86], [-0.82, 4.58], [-1.22, 4.06], [-1.4, 3.4], [-1.38, 2.7], [-1.2, 2.06], [-0.99, 1.56], [-0.95, 0.95]];
/** curve L: the nose underside's back corner, the upper lip, the mouth, the chin, the jaw, down the throat to the collar */
const CL: P2[] = [[1.5, 2.86], [1.47, 2.78], [1.51, 2.62], [1.55, 2.42], [1.52, 2.22], [1.44, 2.07], [1.37, 1.86], [1.18, 1.68], [0.7, 1.6], [0.25, 1.63], [0.17, 1.35], [0.2, 0.95]];
const smoothPts = (c: P2[], n: number): P2[] => new THREE.CatmullRomCurve3(c.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getSpacedPoints(n).map((v) => [v.x, v.y]);
/** inward offset: s = +1 for a counter-clockwise run (interior on the left), -1 for clockwise */
const offset = (P: P2[], d: number, s: number): P2[] => P.map((p, i) => {
  const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
  return [p[0] + (-ty / l) * d * s, p[1] + (tx / l) * d * s];
});
const OU = smoothPts(CU, 150), OL = smoothPts(CL, 70);
const IU = offset(OU, BAND, 1), IL = offset(OL, BAND, -1);
/** the closed polygons (outer / inner): U, the collar line, L reversed, the nose underside */
const closed = (U: P2[], L: P2[]): P2[] => [...U, ...[...L].reverse()];
const OUTER = closed(OU, OL), INNER = closed(IU, IL);
/** the inner wall's x span at height y (min, max of the polygon's crossings) */
const spanAt = (poly: P2[], y: number): [number, number] => {
  let lo = 1e9, hi = -1e9;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if ((a[1] - y) * (b[1] - y) > 0 || a[1] === b[1]) continue;
    const x = a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]); lo = Math.min(lo, x); hi = Math.max(hi, x);
  }
  return [lo, hi];
};
/** is a profile point part of THE NOSE (red, glossy) */
const isNose = (p: P2) => p[0] > 1.4 && p[1] > 2.82 && p[1] < 4.66;
/** the mouth door opening (local): y range, z range (the doors = body at MOUTH_DOOR_L) */
const DOOR = { y0: 2.2, y1: 2.66, z0: -0.6 };
/** the nostril holes (local, in the nose's flat underside at y NOSE_Y0) */
const NOSE_Y0 = 2.86, NOSTRIL_R = 0.13;
/** the floors (top y) */
export const HH_FLOORS = { basement: 0.2, neck: 0.95, stage: 1.45, junction: 2.1, corridor: 3.0, studio: 3.32, attic: 3.56 };

// ---------------------------------------------------------------- painted textures
const BW = { x0: -1.8, x1: 2.6, y0: -0.2, y1: 5.0, px: 380 };
/** THE BACK WALL: every room's wallpaper on one canvas (local xy -> uv) */
const backTex = () => ctex("hhBack", Math.round((BW.x1 - BW.x0) * BW.px), Math.round((BW.y1 - BW.y0) * BW.px), (g, r) => {
  const W = (BW.x1 - BW.x0) * BW.px, H = (BW.y1 - BW.y0) * BW.px, X = (x: number) => (x - BW.x0) * BW.px, Y = (y: number) => H - (y - BW.y0) * BW.px, M = (m: number) => m * BW.px;
  const rect = (x0: number, y0: number, x1: number, y1: number, c: string) => { g.fillStyle = c; g.fillRect(X(x0), Y(y1), M(x1 - x0), M(y1 - y0)); };
  const clip = (x0: number, y0: number, x1: number, y1: number, fn: () => void) => { g.save(); g.beginPath(); g.rect(X(x0), Y(y1), M(x1 - x0), M(y1 - y0)); g.clip(); fn(); g.restore(); };
  g.fillStyle = "#fff0d8"; g.fillRect(0, 0, W, H);
  // the basement: warm bricks
  clip(-1.9, -0.2, 1.2, 0.95, () => {
    rect(-1.9, -0.2, 1.2, 0.95, "#e8b89a");
    const bw = 0.24, bh = 0.08;
    for (let y = 0.2, row = 0; y < 0.95; y += bh, row++) for (let x = -1.9 - (row % 2) * bw / 2; x < 1.2; x += bw) {
      g.fillStyle = ["#d8846a", "#cc7a62", "#e09070", "#c87058"][Math.floor(r() * 4)]; g.fillRect(X(x) + 3, Y(y + bh) + 3, M(bw) - 6, M(bh) - 6);
    }
  });
  // the throat: rosy stripes
  clip(-1.0, 0.95, 0.25, 2.06, () => { rect(-1.0, 0.95, 0.25, 2.06, "#f6b0a8"); for (let x = -1.0; x < 0.25; x += 0.12) rect(x, 0.95, x + 0.05, 2.06, "#ee9a94"); });
  // the junction: cream plaster + a teal wainscot + dado rail
  clip(-1.5, 2.06, 0.0, 2.97, () => { rect(-1.5, 2.1, 0.0, 2.42, "#5ab0a0"); for (let x = -1.5; x < 0; x += 0.2) { g.strokeStyle = "rgba(20,60,60,0.35)"; g.lineWidth = 4; g.strokeRect(X(x + 0.03), Y(2.38), M(0.14), M(0.24)); } rect(-1.5, 2.42, 0.0, 2.45, "#fff8ec"); });
  // the mouth room: rose wallpaper with little cream dots
  clip(0.0, 2.06, 1.6, 2.97, () => { rect(0.0, 2.06, 1.6, 2.97, "#f39aa6"); g.fillStyle = "#ffe8e0"; for (let y = 2.14; y < 2.97; y += 0.1) for (let x = (Math.round(y * 10) % 2) * 0.05; x < 1.6; x += 0.1) { g.beginPath(); g.arc(X(x), Y(y), M(0.014), 0, TAU); g.fill(); } });
  // the nose corridor: teal-green paper with gold diamonds, a dado, two little framed pictures (a drawn note + a drawn hill: no words)
  clip(-1.5, 2.97, 1.45, 3.53, () => {
    rect(-1.5, 2.97, 1.45, 3.53, "#3f9a8a"); g.fillStyle = "#e8c050";
    for (let y = 3.05; y < 3.5; y += 0.09) for (let x = (Math.round(y * 11) % 2) * 0.06; x < 1.45; x += 0.12) { g.beginPath(); g.moveTo(X(x), Y(y + 0.018)); g.lineTo(X(x + 0.012), Y(y)); g.lineTo(X(x), Y(y - 0.018)); g.lineTo(X(x - 0.012), Y(y)); g.fill(); }
    rect(-1.5, 3.0, 1.45, 3.17, "#2a6a5e"); rect(-1.5, 3.17, 1.45, 3.19, "#f4e8d0");
    for (const [cx, kind] of [[-0.2, 0], [0.5, 1]] as [number, number][]) {
      rect(cx - 0.1, 3.24, cx + 0.1, 3.44, "#c8943a"); rect(cx - 0.08, 3.26, cx + 0.08, 3.42, kind ? "#a8d8f0" : "#fff4dc");
      g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(X(cx - 0.1), Y(3.44), M(0.2), M(0.2));
      if (kind) { g.fillStyle = "#6ab048"; g.beginPath(); g.moveTo(X(cx - 0.08), Y(3.26)); g.quadraticCurveTo(X(cx), Y(3.4), X(cx + 0.08), Y(3.3)); g.lineTo(X(cx + 0.08), Y(3.26)); g.fill(); }
      else { g.fillStyle = INK; g.beginPath(); g.ellipse(X(cx - 0.02), Y(3.3), M(0.025), M(0.018), -0.4, 0, TAU); g.fill(); g.fillRect(X(cx + 0.002), Y(3.4), M(0.01), M(0.1)); g.fillRect(X(cx + 0.002), Y(3.4), M(0.05), M(0.015)); }
    }
  });
  // the nose: the vestibule (deep pink) + THE STUDIO (egg-crate foam)
  clip(1.38, 2.8, 2.5, 3.3, () => rect(1.38, 2.8, 2.5, 3.3, "#e87a8a"));
  clip(1.38, 3.3, 2.5, 4.8, () => {
    rect(1.38, 3.3, 2.5, 4.8, "#6a5a8e"); const s = 0.075;
    for (let y = 3.3; y < 4.8; y += s) for (let x = 1.38; x < 2.5; x += s) {
      const cx = X(x + s / 2), cy = Y(y + s / 2), gr = g.createRadialGradient(cx - M(0.012), cy - M(0.012), 1, cx, cy, M(s * 0.55));
      gr.addColorStop(0, "#a898c8"); gr.addColorStop(0.7, "#7a6aa0"); gr.addColorStop(1, "#4a3a6a"); g.fillStyle = gr; g.fillRect(X(x), Y(y + s), M(s), M(s));
    }
  });
  // the attic + eye room: warm vertical boards
  clip(-1.5, 3.53, 1.4, 5.0, () => { rect(-1.5, 3.53, 1.4, 5.0, "#eac48e"); for (let x = -1.5; x < 1.4; x += 0.16) { g.fillStyle = "rgba(120,70,30,0.35)"; g.fillRect(X(x), 0, 3, H); g.fillStyle = `rgba(255,240,210,${0.1 * r()})`; g.fillRect(X(x) + 4, 0, M(0.06), H); } });
  // grime-free paint grain
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "90,50,50"},${0.04 * r()})`; g.fillRect(r() * W, r() * H, 3, 3); }
});
/** the shutter leaves: blue louvres (inner face) + an emissive map: the hot sun glowing through the slits */
const louvreTex = (glow: boolean) => ctex("hhLouvre" + (glow ? "G" : ""), 128, 384, (g) => {
  g.fillStyle = glow ? "#000000" : "#3a7ab8"; g.fillRect(0, 0, 128, 384);
  for (let y = 24; y < 360; y += 22) {
    if (glow) { g.fillStyle = "#ffc070"; g.fillRect(18, y + 12, 92, 5); continue; }
    g.fillStyle = "#5a9ad8"; g.fillRect(14, y, 100, 12); g.fillStyle = "#1e4a7a"; g.fillRect(14, y + 12, 100, 5);
  }
  if (!glow) { g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 120, 376); g.fillStyle = "#e8c050"; g.beginPath(); g.arc(100, 192, 7, 0, TAU); g.fill(); }
});
/** the tee stripes (red / cream, horizontal: v = y metres / 0.36) */
const stripeTex = () => ctex("hhStripe", 64, 256, (g) => { g.fillStyle = "#fff4e8"; g.fillRect(0, 0, 64, 256); g.fillStyle = "#e8403a"; g.fillRect(0, 0, 64, 128); });
/** hair strokes (u along the outline, v across the depth) */
const hairTex = () => ctex("hhHair", 512, 256, (g, r) => {
  g.fillStyle = "#6a3a22"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 256; g.strokeStyle = r() < 0.5 ? "rgba(40,18,10,0.45)" : "rgba(160,100,60,0.35)"; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y + 20, x + 4, y + 46); g.stroke(); }
});
/** the sleepy thought-bean (attic gag): eyes shut, a nightcap; two sizes of the same drawing via scale (breathing) */
const sleeperTex = () => ctex("hhSleeper", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#fbd0e8"; g.beginPath(); g.ellipse(128, 150, 70, 84, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#7a8ae0"; g.beginPath(); g.moveTo(66, 108); g.quadraticCurveTo(120, 30, 210, 40); g.lineTo(190, 70); g.quadraticCurveTo(150, 70, 190, 108); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(212, 42, 14, 0, TAU); g.fill(); g.stroke();
  g.lineWidth = 6; g.lineCap = "round"; for (const x of [104, 152]) { g.beginPath(); g.arc(x, 150, 14, 0.2, Math.PI - 0.2); g.stroke(); }
  g.fillStyle = "#ff9ab0"; for (const x of [88, 168]) { g.beginPath(); g.ellipse(x, 178, 14, 8, 0, 0, TAU); g.fill(); }
  g.beginPath(); g.arc(128, 196, 8, 0, TAU); g.stroke();
});
/** the clock face (tick marks only: no numerals) */
const clockTex = () => ctex("hhClock", 256, 256, (g) => {
  g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(128, 128, 118, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  g.lineCap = "round"; for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + 84 * Math.cos(a), 128 + 84 * Math.sin(a)); g.lineTo(128 + 102 * Math.cos(a), 128 + 102 * Math.sin(a)); g.stroke(); }
  g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 64); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(176, 150); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 9, 0, TAU); g.fill();
});

// ---------------------------------------------------------------- geometry helpers
/** a skin ribbon between two outline runs A, B extruded z0..z1 (a quad strip per segment); skip(seg midpoint, z mid) drops quads */
const strip = (A: P2[], z0: number, z1: number, flip: boolean, skip?: (p: P2, z: number) => boolean, nz = 1) => {
  const pos: number[] = [], uv: number[] = [];
  let u = 0;
  for (let i = 0; i < A.length - 1; i++) {
    const a = A[i], b = A[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let k = 0; k < nz; k++) {
      const za = z0 + ((z1 - z0) * k) / nz, zb = z0 + ((z1 - z0) * (k + 1)) / nz;
      if (skip && skip([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], (za + zb) / 2)) continue;
      const q = [[a[0], a[1], za, u, za], [b[0], b[1], za, u + l, za], [b[0], b[1], zb, u + l, zb], [a[0], a[1], zb, u, zb]];
      for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { pos.push(q[j][0], q[j][1], q[j][2]); uv.push(q[j][3], -q[j][4]); }
    }
    u += l;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  return g;
};
/** a flat band at z between two runs A (outer) + B (inner, same count) */
const band = (A: P2[], B: P2[], z: number, flip: boolean, skip?: (p: P2) => boolean) => {
  const pos: number[] = [];
  for (let i = 0; i < A.length - 1; i++) {
    if (skip && skip([(A[i][0] + A[i + 1][0]) / 2, (A[i][1] + A[i + 1][1]) / 2])) continue;
    const q = [A[i], A[i + 1], B[i + 1], B[i]];
    for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) pos.push(q[j][0], q[j][1], z);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2));
  return g;
};
/** split a run into maximal sub-runs by a predicate on the points (each sub-run shares its end point with the next) */
const runs = (P: P2[], f: (p: P2) => boolean): { pts: P2[]; on: boolean; i0: number }[] => {
  const out: { pts: P2[]; on: boolean; i0: number }[] = [];
  let cur: P2[] = [P[0]], on = f(P[0]), i0 = 0;
  for (let i = 1; i < P.length; i++) {
    const o = f(P[i]); cur.push(P[i]);
    if (o !== on) { out.push({ pts: cur, on, i0 }); cur = [P[i]]; on = o; i0 = i; }
  }
  if (cur.length > 1) out.push({ pts: cur, on, i0 });
  return out;
};
const shapeOf = (poly: P2[], holes: P2[][] = []) => { const s = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, y))); for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))); return s; };
const circle = (cx: number, cy: number, r: number, n = 40): P2[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * TAU), cy + r * Math.sin((i / n) * TAU)] as P2);
/** a rounded-top window outline (local xy) */
const archWin = (cx: number, y0: number, w: number, h: number): P2[] => {
  const r = w / 2, pts: P2[] = [[cx - r, y0], [cx + r, y0]];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; pts.push([cx + r * Math.cos(a), y0 + h - r + r * Math.sin(a)]); }
  return pts;
};
/** a horizontal slab (top y, thickness t) over x0..x1, z from z0 to z1, with polygon holes in xz */
const slab = (x0: number, x1: number, y: number, t: number, z0: number, z1: number, holes: P2[][] = []) => {
  const s = shapeOf([[x0, -z0], [x1, -z0], [x1, -z1], [x0, -z1]], holes.map((h) => h.map(([x, z]) => [x, -z] as P2)));
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false });
  g.rotateX(-Math.PI / 2); g.translate(0, y - t, 0);   // shape y = -z -> after rotateX(-90): world z = -shape y... fix below
  const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { uv.setXY(i, p.getX(i), p.getZ(i)); }
  return g;
};

export class HeadShell {
  root = new THREE.Group();
  private leaves: { g: THREE.Group; s: number }[] = [];
  private pend = new THREE.Group(); private curt: { geo: THREE.BufferGeometry; base: Float32Array; side: number }[] = [];
  private sleeper!: THREE.Mesh; private hammock = new THREE.Group();
  private slitM!: THREE.MeshLambertMaterial;
  private ledge = new THREE.Group();
  private holeM = new THREE.MeshBasicMaterial({ map: ctex("hhNostrilHole", 256, 256, (g) => {
    const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, "#14030a"); gr.addColorStop(0.7, "#3a0a14"); gr.addColorStop(1, "#6a1420");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  }), transparent: true, side: THREE.DoubleSide, fog: false }); // depthWrite stays on: it stays inked (never NOINK)
  constructor() {
    const R = this.root, D = HEADD;
    R.position.set(...HEAD);
    const near = new Bat(), nc = new Bat();
    const plain = hm("hhPlainV", { vertexColors: true }), gloss = hp("hhGlossV", { vertexColors: true, shininess: 50, specular: "#fff0e0" });
    const skin = hm("hhSkin", { color: "#ffcfa6" }), noseM = hp("hhNose", { color: "#ff5a5a", shininess: 70, specular: "#ffd8d0" });
    const plaster = hm("hhPlaster", { color: "#fff0d8" }), cutPink = hm("hhCutPink", { color: "#f4a0a0" });
    const wood = hm("hhFloor", { map: rep2(planksHD(), 0.9, 0.9), color: "#ffe0c0" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE SHELL: outer skin, inner skin, the cut-face band (skin + plaster), the far side
    {
      const doorSkip = (p: P2, z: number) => p[0] > 1.3 && p[1] > DOOR.y0 && p[1] < DOOR.y1 && z > DOOR.z0;
      const doorSkipB = (p: P2) => p[0] > 1.3 && p[1] > DOOR.y0 && p[1] < DOOR.y1;
      for (const [O, I, ccw] of [[OU, IU, true], [OL, IL, false]] as [P2[], P2[], boolean][]) {
        const MID = offset(O, BAND * 0.62, ccw ? 1 : -1);
        for (const rn of runs(O, isNose)) {
          const n = rn.pts.length, Ii = I.slice(rn.i0, rn.i0 + n), Mi = MID.slice(rn.i0, rn.i0 + n);
          addM(strip(rn.pts, 0, -ZO, !ccw, doorSkip, 4), rn.on ? noseM : skin);                     // the outer skin (facing out)
          addM(strip(Ii, 0, -ZB, ccw, doorSkip, 4), rn.on ? cutPink : plaster);                    // the inner skin (facing in)
          addM(band(rn.pts, Mi, 0, !ccw, doorSkipB), rn.on ? noseM : skin);                         // the cut band: skin ...
          addM(band(Mi, Ii, 0.0005, !ccw, doorSkipB), rn.on ? cutPink : plaster);                   // ... + its plaster inner face
        }
      }
      // the mouth door's jambs (top + bottom faces + the back reveal at z DOOR.z0)
      const jy = (y: number) => { const o = spanAt(OUTER, y)[1], i = spanAt(INNER, y)[1]; return [i, o] as const; };
      for (const y of [DOOR.y0, DOOR.y1]) { const [i, o] = jy(y); near.box(plaster, i, y - 0.01, DOOR.z0, o, y + 0.01, 0); }
      { const [i, o] = jy((DOOR.y0 + DOOR.y1) / 2); near.box(plaster, i - 0.01, DOOR.y0, DOOR.z0 - 0.02, o, DOOR.y1, DOOR.z0); }
      // THE BACK WALL (painted canvas, holes: the eye window, the cheek arch, the two studio windows) + the far side's outer plate
      const holes: P2[][] = [circle(D.eyeWin[0], D.eyeWin[1], 0.3), circle(D.cheek[0], D.cheek[1], 0.33), ...SHUTTER_WIN.map((w) => archWin(w.x, w.y0, w.w, w.h))];
      const bg = new THREE.ShapeGeometry(shapeOf(INNER, holes), 1); bg.translate(0, 0, -ZB);
      const bp = bg.getAttribute("position") as THREE.BufferAttribute, buv = bg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < bp.count; i++) buv.setXY(i, (bp.getX(i) - BW.x0) / (BW.x1 - BW.x0), (bp.getY(i) - BW.y0) / (BW.y1 - BW.y0));
      const backT = backTex(); backT.wrapS = backT.wrapT = THREE.ClampToEdgeWrapping;
      addM(bg, hm("hhBackM", { map: backT }));
      const og = new THREE.ShapeGeometry(shapeOf(OUTER, holes), 1); og.rotateY(Math.PI); og.scale(-1, 1, 1); og.translate(0, 0, -ZO);
      addM(og, skin);
      // hole reveals (the wall's thickness ZB..ZO)
      nc.add(new THREE.CylinderGeometry(0.3, 0.3, ZO - ZB, 40, 1, true).rotateX(Math.PI / 2), plaster, TRS(D.eyeWin[0], D.eyeWin[1], -(ZB + ZO) / 2), "#fff0d8");
      for (const w of SHUTTER_WIN) {
        const ys = w.y0 + w.h - w.w / 2;
        nc.add(new THREE.CylinderGeometry(w.w / 2, w.w / 2, ZO - ZB, 24, 1, true, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2), plaster, TRS(w.x, ys, -(ZB + ZO) / 2), "#e8d8f0");
        near.box(plaster, w.x - w.w / 2 - 0.004, w.y0, -ZO, w.x - w.w / 2, ys, -ZB, "#e8d8f0"); near.box(plaster, w.x + w.w / 2, w.y0, -ZO, w.x + w.w / 2 + 0.004, ys, -ZB, "#e8d8f0");
        near.box(plain, w.x - w.w / 2 - 0.04, w.y0 - 0.04, -ZB, w.x + w.w / 2 + 0.04, w.y0, -ZB + 0.07, "#fff6e8");        // the sill
        near.box(plain, w.x - 0.01, w.y0, -ZB - 0.06, w.x + 0.01, ys + w.w / 2, -ZB - 0.04, "#fff6e8");                     // the glazing bar (outside the leaves)
      }
      // the nose's flat underside: a plate with the twin NOSTRIL holes (+ inked rims)
      const ux0 = spanAt(OUTER, NOSE_Y0 + 0.002)[1] - 0.02;
      const nh = [-1, 1].map((s) => circle(D.nostril[0], -(D.nostril[2] + s * D.nostrilDZ), NOSTRIL_R, 32).map(([x, z]) => [x, -z] as P2));
      addM(slab(1.44, ux0, NOSE_Y0 + 0.04, 0.08, 0, -ZO, nh), noseM);
      for (const s of [-1, 1]) {
        nc.torus(plain, NOSTRIL_R + 0.012, 0.018, TRS(D.nostril[0], NOSE_Y0 - 0.04, D.nostril[2] + s * D.nostrilDZ, 0, Math.PI / 2), "#c8303a", TAU, 8);
        nc.add(new THREE.CylinderGeometry(NOSTRIL_R, NOSTRIL_R, 0.08, 32, 1, true), cutPink, TRS(D.nostril[0], NOSE_Y0, D.nostril[2] + s * D.nostrilDZ), "#f4a0a0");
        // THE MATCH CUT (251): a dark nostril-hole read (= BEAN's dark nostrils at 250), fading as the pull-back reveals the doors (QA A2)
        const hole = new THREE.Mesh(new THREE.CircleGeometry(NOSTRIL_R + 0.01, 36).rotateX(Math.PI / 2), this.holeM);
        hole.position.set(D.nostril[0], NOSE_Y0 - 0.04, D.nostril[2] + s * D.nostrilDZ); R.add(hole);
      }
      // the cheek alcove beyond its arch (a pink half-dome: body's balloon swells into it)
      addM(new THREE.SphereGeometry(0.42, 28, 14, 0, TAU, 0, Math.PI / 2).rotateX(-Math.PI / 2).translate(D.cheek[0], D.cheek[1], -ZO + 0.001), hm("hhCheekAlc", { color: "#f8a0b0", side: THREE.BackSide }));
      nc.add(new THREE.CylinderGeometry(0.33, 0.33, ZO - ZB, 40, 1, true).rotateX(Math.PI / 2), plaster, TRS(D.cheek[0], D.cheek[1], -(ZB + ZO) / 2), "#f8b0bc");
      nc.torus(plain, 0.345, 0.025, TRS(D.cheek[0], D.cheek[1], -ZB + 0.01), "#ff7a8a", TAU, 8);
    }
    // ================================================== THE STRIPED TEE: the shoulders (the basement's walls) + the body running down
    {
      const st = hm("hhTee", { map: rep2(stripeTex(), 1, 1 / 0.36) });
      const SL: P2[] = [[-1.78, 0.2], [-1.76, 0.55], [-1.55, 0.84], [-1.2, 0.95], [-0.95, 0.97]], SR: P2[] = [[0.2, 0.97], [0.62, 0.93], [0.95, 0.78], [1.08, 0.5], [1.1, 0.2]];
      for (const [S, ccw] of [[smoothPts(SL, 24), false], [smoothPts(SR, 24), false]] as [P2[], boolean][]) {
        const I = offset(S, BAND, ccw ? 1 : -1), g = strip(S, 0, -ZO, true, undefined, 2);
        const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getY(i));
        addM(g, st); addM(strip(I, 0, -ZB, false, undefined, 2), plaster); addM(band(S, I, 0, true), st); void ccw;
      }
      const tee = new THREE.BoxGeometry(3.4, 4.2, 1.72).translate(-0.34, -2.0, -0.66);
      const tp = tee.getAttribute("position") as THREE.BufferAttribute, tuv = tee.getAttribute("uv") as THREE.BufferAttribute, tn = tee.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i); const w = 1 + 0.08 * Math.max(0, -y); tp.setX(i, -0.34 + (x + 0.34) * w); tuv.setXY(i, Math.abs(tn.getX(i)) > 0.5 ? z : x, tn.getY(i) > 0.5 ? 0.27 : y); }
      tee.computeVertexNormals(); addM(tee, st);
      // the basement's back wall + the collar ring + the neck floor (a hole above the bellows: the air comes up there)
      const basePoly: P2[] = [[-1.7, 0.2], [1.02, 0.2], [1.02, 0.6], [0.6, 0.86], [0.2, 0.9], [-0.95, 0.9], [-1.5, 0.82], [-1.7, 0.55]];
      const bb = new THREE.ShapeGeometry(shapeOf(basePoly), 1); bb.translate(0, 0, -ZB);
      const bbp = bb.getAttribute("position") as THREE.BufferAttribute, bbu = bb.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < bbp.count; i++) bbu.setXY(i, (bbp.getX(i) - BW.x0) / (BW.x1 - BW.x0), (bbp.getY(i) - BW.y0) / (BW.y1 - BW.y0));
      addM(bb, hm("hhBackM", {}));
      near.box(wood, -1.68, 0.14, -ZB, 1.0, HH_FLOORS.basement, 0.0);
      near.box(plain, -1.02, 0.95, -ZO - 0.02, 0.27, 1.03, 0.03, "#fff4e8");                                     // the collar (front + back strips)
      const [nx0, nx1] = spanAt(INNER, 1.0);
      addM(slab(nx0 - 0.02, nx1 + 0.02, HH_FLOORS.neck, 0.07, 0, -ZB, [circle(-0.66, 0.36, 0.24, 28).map(([x, z]) => [x, -z] as P2)]), wood);
    }
    // ================================================== THE THROAT: zig-zag flights at the back, THE VOICE-BOX STAGE landing, a ladder up
    {
      const stepRun = (xa: number, ya: number, xb: number, yb: number, n: number) => {
        for (let k = 0; k < n; k++) {
          const u0 = k / n, u1 = (k + 1) / n, xs = xa + (xb - xa) * u0, xe = xa + (xb - xa) * u1, y = ya + (yb - ya) * u1;
          near.box(wood, Math.min(xs, xe), y - 0.035, -ZB + 0.02, Math.max(xs, xe), y, -0.68, undefined);
          near.box(plain, Math.min(xs, xe), ya + (yb - ya) * u0, -0.7, Math.max(xs, xe), y - 0.035, -0.68, "#a86a40");
        }
        near.rod(plain, V3(xa, ya + 0.32, -0.68), V3(xb, yb + 0.32, -0.68), 0.016, 6, "#8a5232");                         // the hand rail
        for (const u of [0.15, 0.5, 0.85]) { const x = xa + (xb - xa) * u, y = ya + (yb - ya) * u; near.rod(plain, V3(x, y, -0.68), V3(x, y + 0.32, -0.68), 0.01, 5, "#8a5232"); }
      };
      const [l0, l1] = spanAt(INNER, 1.25);
      stepRun(l0 + 0.03, HH_FLOORS.neck, l1 - 0.05, HH_FLOORS.stage, 6);                                              // flight 1 (left -> right)
      const [s0, s1] = spanAt(INNER, HH_FLOORS.stage + 0.01);
      near.box(wood, s0 - 0.02, HH_FLOORS.stage - 0.06, -ZB, s1 + 0.02, HH_FLOORS.stage, 0.0);                     // the landing
      const [m0] = spanAt(INNER, 1.8);
      stepRun(s1 - 0.08, HH_FLOORS.stage, m0 + 0.05, HH_FLOORS.junction, 6);                                         // flight 2 (right -> left)
      // the stage: a round dais at VOX_L (its top = the singer's soles), footlights, a little red curtain behind it
      const V = D.vox;
      near.cyl(plain, 0.32, 0.34, V[1] - HH_FLOORS.stage, 32, TRS(V[0], (V[1] + HH_FLOORS.stage) / 2, V[2] - 0.05), "#c8943a");
      near.cyl(plain, 0.33, 0.33, 0.012, 32, TRS(V[0], V[1] - 0.004, V[2] - 0.05), "#e8c050");
      for (const a of [-0.9, -0.3, 0.3, 0.9]) {
        const x = V[0] + Math.sin(a) * 0.3, z = V[2] - 0.05 + Math.cos(a) * 0.3;
        near.cyl(gloss, 0.025, 0.035, 0.035, 10, TRS(x, V[1] + 0.017, z), "#d8a83a");
        near.sph(hm("hhFoot", { color: "#fff4c8", emissive: "#ffd890", emissiveIntensity: 0.6 }), TRS(x, V[1] + 0.04, z, 0, 0, 0, 0.02), 8);
      }
      const cg = new THREE.PlaneGeometry(0.72, 0.62, 24, 1), cp = cg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < cp.count; i++) cp.setZ(i, 0.025 * Math.sin(cp.getX(i) * 52));
      cg.computeVertexNormals(); addM(cg.translate(V[0], V[1] + 0.33, -0.63), hm("hhCurtain", { color: "#c8283a", side: THREE.DoubleSide }));
      near.box(plain, V[0] - 0.4, V[1] + 0.62, -0.66, V[0] + 0.4, V[1] + 0.7, -0.6, "#e8c050");
      // the ladder: from the junction floor up through the corridor's stair hole (back-left)
      const lx = -0.72, lz = -0.9;
      for (const s of [-1, 1]) near.box(plain, lx + s * 0.11 - 0.015, HH_FLOORS.junction, lz - 0.015, lx + s * 0.11 + 0.015, HH_FLOORS.corridor + 0.3, lz + 0.015, "#9a6a42");
      for (let y = HH_FLOORS.junction + 0.12; y < HH_FLOORS.corridor + 0.2; y += 0.13) near.box(plain, lx - 0.11, y - 0.012, lz - 0.012, lx + 0.11, y + 0.012, lz + 0.012, "#b8844a");
    }
    // ================================================== THE FLOORS: junction + mouth (one, holes for flight 2), the corridor (the TRAPDOOR
    // hatch + the ladder hole), the studio, the attic; their cut edges in cream plaster (the inked doll's-house section)
    {
      const [j0] = spanAt(INNER, HH_FLOORS.junction - 0.03), jx1 = spanAt(INNER, 2.3)[1];
      const [m0] = spanAt(INNER, 1.8);
      addM(slab(j0 - 0.02, jx1, HH_FLOORS.junction, 0.06, 0, -ZB, [[[m0 + 0.04, -ZB + 0.02], [-0.3, -ZB + 0.02], [-0.3, -0.66], [m0 + 0.04, -0.66]]]), wood);
      const [c0] = spanAt(INNER, HH_FLOORS.corridor - 0.03);
      // the TRAPDOOR hatch (x -0.6 .. VELUM_L x, z -0.58 .. -0.02: body's flap hinges at VELUM_L) + the ladder hole behind it
      const vx = D.velum[0];
      addM(slab(c0 - 0.02, 1.47, HH_FLOORS.corridor, 0.06, 0, -ZB, [[[-0.6, -0.02], [vx, -0.02], [vx, -0.58], [-0.6, -0.58]], [[-0.86, -0.72], [-0.58, -0.72], [-0.58, -1.08], [-0.86, -1.08]]]), wood);
      nc.box(plain, -0.62, HH_FLOORS.corridor - 0.065, -0.6, vx + 0.02, HH_FLOORS.corridor - 0.055, -0.0, "#7a4a2a");   // the hatch's dark rim
      // the vestibule floor = the nose underside plate (built with the shell); the studio floor + its back wall (the face inside the nose)
      const sx1 = spanAt(INNER, HH_FLOORS.studio)[1];
      near.box(wood, 1.38, HH_FLOORS.studio - 0.05, -ZB, sx1 + 0.02, HH_FLOORS.studio, 0.0);
      const bx = 1.36, topY = spanAt(INNER, 4.3)[1] > bx ? 4.66 : 4.5;
      near.box(plaster, bx, HH_FLOORS.studio - 0.05, -ZB, bx + 0.06, topY, 0.0, "#fff0d8");
      // the corridor ceiling = the attic floor
      const [a0] = spanAt(INNER, HH_FLOORS.attic);
      near.box(wood, a0 - 0.02, HH_FLOORS.attic - 0.06, -ZB, bx, HH_FLOORS.attic, 0.0);
      // the mouth room's ceiling is the corridor floor; the junction / mouth wall pillar (a cream arch post at x 0)
      near.box(plaster, -0.04, HH_FLOORS.junction, -ZB, 0.04, HH_FLOORS.junction + 0.12, 0.0, "#fff0d8");
      near.box(plaster, -0.04, HH_FLOORS.corridor - 0.2, -ZB, 0.04, HH_FLOORS.corridor - 0.06, 0.0, "#fff0d8");
    }
    // ================================================== THE JUNCTION's PENDULUM CLOCK (gag), THE CORRIDOR's carpet + sconces + plant
    {
      const cx = -0.56, cy = 2.56, cz = -ZB + 0.06; // left of the cheek room: the cheek balloon (r up to 0.78) never swells through it (QA B16)
      near.box(plain, cx - 0.16, cy - 0.38, cz - 0.05, cx + 0.16, cy + 0.2, cz + 0.02, "#8a5232");               // the case
      near.box(plain, cx - 0.12, cy - 0.34, cz + 0.02, cx + 0.12, cy - 0.05, cz + 0.025, "#4a2a1a");
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.13, 32), hm("hhClockF", { map: clockTex() })); face.position.set(cx, cy + 0.05, cz + 0.03); R.add(face);
      nc.torus(gloss, 0.135, 0.015, TRS(cx, cy + 0.05, cz + 0.03), "#e8c050", TAU, 8);
      this.pend.position.set(cx, cy - 0.06, cz + 0.035); R.add(this.pend);
      const rod = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.22, 0.006).translate(0, -0.11, 0), hm("hhPendR", { color: "#e8c050" })); this.pend.add(rod);
      const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.012, 20).rotateX(Math.PI / 2).translate(0, -0.23, 0.004), hp("hhPendB", { color: "#e8c050", shininess: 80 })); this.pend.add(bob);
      // the corridor: a red carpet runner, two sconces (glowing), a pot plant at its back end
      near.box(plain, -0.5, HH_FLOORS.corridor, -0.72, 1.32, HH_FLOORS.corridor + 0.012, -0.2, "#c8303a");
      near.box(plain, -0.5, HH_FLOORS.corridor + 0.012, -0.7, 1.32, HH_FLOORS.corridor + 0.014, -0.66, "#e8c050");
      near.box(plain, -0.5, HH_FLOORS.corridor + 0.012, -0.26, 1.32, HH_FLOORS.corridor + 0.014, -0.22, "#e8c050");
      const glow = hm("hhSconce", { color: "#fff4d0", emissive: "#ffd080", emissiveIntensity: 0.9 });
      for (const x of [0.15, 0.95]) {
        near.box(gloss, x - 0.03, 3.3, -ZB, x + 0.03, 3.36, -ZB + 0.06, "#d8a83a");
        nc.lathe(glow, [[0.0, 0], [0.05, 0], [0.07, 0.08], [0.0, 0.08]], TRS(x, 3.34, -ZB + 0.08), 16);
      }
      near.lathe(plain, [[0, 0], [0.1, 0], [0.12, 0.18], [0, 0.18]], TRS(-1.05, HH_FLOORS.corridor, -0.85), 16, "#c8704a");
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; near.sph(plain, TRS(-1.05 + Math.cos(a) * 0.07, HH_FLOORS.corridor + 0.26 + (i % 2) * 0.05, -0.85 + Math.sin(a) * 0.07, a, 0, 0, [0.06, 0.1, 0.05]), 8, i % 2 ? "#4e9a38" : "#5fa83e"); }
    }
    // ================================================== THE EYE WINDOW: curtains (they BREATHE), the brow pelmet, a sill; the attic hammock
    {
      const E = D.eyeWin, ez = -ZB + 0.05;
      nc.torus(gloss, 0.31, 0.03, TRS(E[0], E[1], -ZB + 0.01), "#fff6e8", TAU, 10);
      near.box(plain, E[0] - 0.36, E[1] - 0.35, -ZB, E[0] + 0.36, E[1] - 0.31, -ZB + 0.12, "#fff6e8");
      nc.torus(plain, 0.42, 0.05, TRS(E[0], E[1] + 0.02, -ZB + 0.06, 0, 0, 0), "#6a3a22", Math.PI * 0.8, 10);       // the brow pelmet (an arc)
      const cm = hm("hhEyeCurt", { color: "#f4e8a8", side: THREE.DoubleSide });
      for (const s of [-1, 1]) {
        const g = new THREE.PlaneGeometry(0.22, 0.7, 6, 12), p = g.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), tie = Math.max(0, 1 - Math.abs(y + 0.12) / 0.2); p.setXYZ(i, E[0] + s * (0.3 + x * (1 - 0.55 * tie)), E[1] + 0.05 + y, ez + 0.02 * Math.sin(x * 40)); }
        g.computeVertexNormals(); const m = new THREE.Mesh(g, cm); m.castShadow = true; m.receiveShadow = true; R.add(m);
        this.curt.push({ geo: g, base: new Float32Array(p.array as Float32Array), side: s });
        near.box(plain, E[0] + s * 0.3 - 0.13, E[1] - 0.09, ez - 0.01, E[0] + s * 0.3 + 0.13, E[1] - 0.06, ez + 0.03, "#c8943a");
      }
      near.rod(gloss, V3(E[0] - 0.52, E[1] + 0.42, ez), V3(E[0] + 0.52, E[1] + 0.42, ez), 0.012, 8, "#d8a83a");
      // the hammock (attic, back-left) + its hooks; the sleepy thought-bean in it (breathing)
      const hy = 4.18, hx0 = -0.98, hx1 = -0.2, hz = -0.62;
      for (const x of [hx0, hx1]) near.cyl(gloss, 0.02, 0.02, 0.12, 8, TRS(x, hy + 0.04, hz), "#d8a83a");
      R.add(this.hammock); this.hammock.position.set((hx0 + hx1) / 2, hy, hz);
      const hp3: number[] = [], hi: number[] = [], hu: number[] = [];
      for (let j = 0; j <= 16; j++) for (let k = 0; k <= 4; k++) {
        const u = j / 16, x = (u - 0.5) * (hx1 - hx0), y = -0.32 * Math.sin(Math.PI * u) ** 0.9, z = (k / 4 - 0.5) * 0.36 * Math.sin(Math.PI * u) ** 0.5;
        hp3.push(x, y, z + 0.08 * (k / 4 - 0.5) ** 2 * 8 * Math.sin(Math.PI * u)); hu.push(u, k / 4);
      }
      for (let j = 0; j < 16; j++) for (let k = 0; k < 4; k++) { const a = j * 5 + k, b = a + 5; hi.push(a, b, a + 1, a + 1, b, b + 1); }
      const hg = new THREE.BufferGeometry(); hg.setAttribute("position", new THREE.Float32BufferAttribute(hp3, 3)); hg.setAttribute("uv", new THREE.Float32BufferAttribute(hu, 2)); hg.setIndex(hi); hg.computeVertexNormals();
      const hmm = new THREE.Mesh(hg, hm("hhHammock", { map: rep2(stripeTex(), 6, 1), side: THREE.DoubleSide })); hmm.castShadow = true; hmm.receiveShadow = true; this.hammock.add(hmm);
      this.sleeper = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), hm("hhSleeperM", { map: sleeperTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
      this.sleeper.position.set(0.02, -0.14, 0.12); this.sleeper.rotation.z = 1.25; this.hammock.add(this.sleeper);
    }
    // ================================================== THE HAIR: a thatched roof over the crown + the back (inked tufts) + his crown spikes
    {
      const hairM = hm("hhHairM", { map: rep2(hairTex(), 1.6, 1.2), color: "#ffffff", side: THREE.DoubleSide }), hairCut = hm("hhHairCutD", { color: "#5a301c", side: THREE.DoubleSide });
      const i0 = OU.findIndex((p) => p[0] < 1.12 && p[1] > 4.5), i1 = OU.findIndex((p) => p[0] < -1.3 && p[1] < 3.05);
      const IN = OU.slice(i0, i1 + 1), OUTH = IN.map((p, k) => {
        const a = IN[Math.max(0, k - 1)], b = IN[Math.min(IN.length - 1, k + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
        const u = k / (IN.length - 1), taper = Math.min(1, u / 0.08, (1 - u) / 0.12), tuft = Math.sqrt(Math.abs(Math.sin((k * Math.PI) / 11)));
        const d = (0.16 + 0.12 * tuft) * taper; return [p[0] + (ty / l) * d, p[1] - (tx / l) * d] as P2;
      });
      addM(strip(OUTH, 0.05, -ZO - 0.05, true, undefined, 3), hairM);
      addM(band(OUTH, IN, 0.05, true), hairCut);
      addM(band(OUTH, IN, -ZO - 0.05, false), hairCut);
      // the crown spikes (the drawing's signature tuft): 3 flat-sided wedges
      for (const [x, y, a, h] of [[0.05, 4.99, 0.35, 0.42], [0.32, 5.0, -0.1, 0.5], [-0.25, 4.95, 0.75, 0.34]] as [number, number, number, number][]) {
        const sh = new THREE.Shape(); sh.moveTo(-0.13, 0); sh.quadraticCurveTo(-0.05, h * 0.5, 0.02, h); sh.quadraticCurveTo(0.02, h * 0.45, 0.13, 0); sh.closePath();
        const g = new THREE.ExtrudeGeometry(sh, { depth: ZO * 0.8, bevelEnabled: false }).translate(0, -0.04, -ZO * 0.9);
        addM(g.applyMatrix4(TRS(x, y, 0, 0, 0, a)), hm("hhHairCut", { color: "#5a301c" }));
      }
    }
    // ================================================== THE STUDIO's SHUTTERS: per window 2 louvred leaves hinged at its outer edges, swinging
    // INTO the room (toward the lens: turnAt.shutters 0 -> 1.06 -> 1); the hot sun glows through their slits while closed
    {
      const face = hm("hhLouvreM", { map: louvreTex(false) });
      this.slitM = hm("hhLouvreSlit", { map: louvreTex(false), emissiveMap: louvreTex(true), emissive: "#ffffff", emissiveIntensity: 1.1 }) as THREE.MeshLambertMaterial;
      for (const w of SHUTTER_WIN) {
        const hh = w.h - 0.02, lw = w.w / 2 - 0.004;
        for (const s of [-1, 1]) {
          const g = new THREE.Group(); g.position.set(w.x + s * (w.w / 2), w.y0 + 0.01 + hh / 2, -ZB + 0.018); R.add(g);
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(lw, hh, 0.022).translate(-s * lw / 2, 0, 0), [face, face, face, face, this.slitM, face]);
          leaf.castShadow = true; leaf.receiveShadow = true; g.add(leaf);
          near.cyl(gloss, 0.012, 0.012, 0.06, 8, TRS(w.x + s * (w.w / 2), w.y0 + 0.06, -ZB + 0.018), "#d8a83a");
          near.cyl(gloss, 0.012, 0.012, 0.06, 8, TRS(w.x + s * (w.w / 2), w.y0 + hh - 0.05, -ZB + 0.018), "#d8a83a");
          this.leaves.push({ g, s });
        }
      }
      // the shutter rail the cord runs from (props hang the cord + handle from SHUTTER_RAIL)
      near.rod(gloss, V3(SHUTTER_WIN[0].x - 0.12, SHUTTER_RAIL_Y, -ZB + 0.06), V3(SHUTTER_WIN[1].x + 0.06, SHUTTER_RAIL_Y, -ZB + 0.06), 0.012, 8, "#d8a83a");
    }
    // ================================================== THE LEDGE under the nose (the germ's walkway: top = GERM_LEDGE_Y) on struts
    {
      const lb = new Bat(), ly = D.germLedgeY, x0 = 1.9, x1 = 4.6;
      lb.box(wood, x0, ly - 0.055, -0.78, x1, ly, 0.0);
      lb.box(plain, x0, ly - 0.07, -0.79, x1, ly - 0.055, 0.01, "#8a5232");
      for (const z of [-0.74]) lb.rod(plain, V3(spanAt(OUTER, 2.12)[1] - 0.02, 2.12, z), V3(x0 + 0.3, ly - 0.06, z), 0.025, 6, "#8a5232");
      lb.rod(plain, V3(2.12, NOSE_Y0, -0.74), V3(2.5, ly - 0.02, -0.74), 0.018, 6, "#6a4a2e");
      for (let x = x0 + 0.5; x < x1; x += 0.6) lb.box(plain, x - 0.02, ly - 0.07, -0.79, x + 0.02, ly - 0.02, 0.01, "#7a4a2a");
      lb.build(this.ledge, true); R.add(this.ledge); // its own group: hidden for the match cut (QA A2: the camera sits just above it, looking up into the nostrils)
    }
    near.build(R, true); nc.build(R, false);
    // ================================================== CLOUDS round the head house (painted billboards, NOINK), low + soft (never top-left)
    {
      const q = rng(733);
      const SPOTS: [number, number, number][] = [[250, 3.5, 300], [262, 9, 220], [276, 2.5, 360], [289, 7.5, 260], [301, 3.2, 320], [238, 6.5, 280], [314, 10, 200], [228, 2.0, 380]];
      SPOTS.forEach(([b, e, w], i) => {
        const d = 2200 + 300 * q(), br = (b * Math.PI) / 180, el = (e * Math.PI) / 180;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(40 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.set(Math.cos(br) * d * Math.cos(el), d * Math.sin(el), Math.sin(br) * d * Math.cos(el)); m.rotation.y = Math.atan2(-m.position.x, -m.position.z); m.scale.set(q() < 0.5 ? -w : w, w, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m);
      });
      // THE CLOUD SEA below the horizon (the head house floats above it: the low frames never show an empty void): rows of big soft
      // gold clouds, the nearest (lowest) rows biggest, drawn far-to-near
      const SEA_PAL = { lit: "#ffe0bc", mid: "#f4b6a0", shade: "#c8a0c8" };
      const rows: [number, number, number][] = [[-1.6, 260, 15], [-4.5, 420, 13], [-9, 620, 11], [-15, 900, 9], [-23, 1300, 8], [-33, 1700, 7]];
      rows.forEach(([e, w, n], ri) => {
        for (let k = 0; k < n; k++) {
          const b = 200 + (140 * (k + 0.5 * (ri % 2) + 0.3 * q())) / n, d = 2000 - ri * 40, br = (b * Math.PI) / 180, el = ((e + 1.6 * (q() - 0.5)) * Math.PI) / 180;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(70 + ((ri * 7 + k) % 12), SEA_PAL), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.cos(br) * d * Math.cos(el), d * Math.sin(el), Math.sin(br) * d * Math.cos(el)); m.rotation.y = Math.atan2(-m.position.x, -m.position.z);
          m.scale.set(q() < 0.5 ? -w : w, w * (0.55 + 0.25 * q()), 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1 + ri * 0.01; R.add(m);
        }
      });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const f = t * FPS;
    // THE TURN: the leaves fly open into the room (0 -> 1.06 overshoot -> 1 = 112 deg)
    const s = turnAt(id, t).shutters, a = THREE.MathUtils.degToRad(112) * s;
    for (const L of this.leaves) L.g.rotation.y = L.s < 0 ? -a : a;
    this.slitM.emissiveIntensity = 1.1 * (1 - Math.min(1, s));
    // the clock's slow pendulum (a 36-frame swing), the eye curtains breathing in the draught (78), the sleeper breathing (52)
    this.pend.rotation.z = 0.32 * Math.sin((TAU * f) / 36);
    for (const c of this.curt) {
      const p = c.geo.getAttribute("position") as THREE.BufferAttribute, b = c.base, k = 0.5 + 0.5 * Math.sin((TAU * f) / 78 + c.side);
      for (let i = 0; i < p.count; i++) { const low = Math.max(0, (HEADD.eyeWin[1] + 0.05 - b[i * 3 + 1]) / 0.7 + 0.5); p.setZ(i, b[i * 3 + 2] + 0.05 * k * low * low); p.setX(i, b[i * 3] + c.side * 0.012 * k * low); }
      p.needsUpdate = true; c.geo.computeVertexNormals();
    }
    const br = 1 + 0.05 * Math.sin((TAU * f) / 52);
    this.sleeper.scale.set(br, 1 / br, 1);
    this.hammock.rotation.x = 0.04 * Math.sin((TAU * f) / 104);
    // the match cut (251) looks up into the nostrils from under the ledge: it is hidden, then slides out of the tower (258-266) as we pull back
    const lk = id === 4 ? THREE.MathUtils.smoothstep(f, 258, 266) : 1;
    this.ledge.visible = lk > 0.001; this.ledge.scale.x = Math.max(0.001, lk); this.ledge.position.x = 1.9 * (1 - lk);
    const hk = id === 4 ? 1 - Math.min(1, Math.max(0, (f - 260) / 10)) : 0; this.holeM.opacity = hk; this.holeM.visible = hk > 0.001; // the dark nostril read fades as the doors come into view
  }
}
