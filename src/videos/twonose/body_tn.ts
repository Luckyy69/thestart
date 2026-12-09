// OWNER: agent b (interior). THE BRAIN HQ GAG MACHINES of "Two Noses" (body.ts holds the contracts + the Body class):
//   FingerMap  THE FINGER MAP: the BACK of a RIGHT hand, fingers UP, thumb screen-left, drawn as a glowing cyan cartoon map on navy (a faint
//              grid, topographic contour lines, knuckle "mountain ranges", dotted trails + little towns, nails, a compass rose; NO words),
//              the INDEX + MIDDLE brighter. Two 2048 x 1240 canvases (top half = the fingers, crisp in C3pins). Powers on from the wrist up
//              with a scan line (only grows); tap ripples; the two FAR edges (index thumb side, middle ring side) light up hot yellow as
//              the pins land; the SIGNAL rings; the pats (shot 7).
//   MapPin     a fat cartoon map pin (glossy red head, brass needle) stuck in at a finger edge; its head flashes on the SIGNAL.
//   NeverWord  "NEVER": big red hand-lettered caps with ink + cream sticker outlines, above the fingertips; the dashed double ARROW
//              (pin A <-> pin B, arcing over both fingertips, drawing out from its apex) runs behind the word like a dimension line.
//   Marble     a little glass marble that rolls from pin A toward B, stops short, rolls back (it really rolls: rotation = distance / r).
//   Report     THE REPORT on a clipboard on the slanted stamp desk: a face sketch with ONE nose; the SECOND NOSE drawn stroke by stroke;
//              the red "2 NOSES!" rubber-stamp imprint (distressed, multiplied into the paper).
//   TruthNote  THE "TRUTH" NOTE: cream memo, "TRUTH" in fat blue marker; crumples (flat-shaded paper relief + crease lines, still
//              readable), lands on the report, then the red "MAP" stamp imprint is pressed INTO the creased paper.
import * as THREE from "three";
import { TN_PAL, MAP_W, MAP_H, PIN_A_UV, PIN_B_UV, REPORT_W, REPORT_H } from "./story";
import { handLine, stampCanvas, hrnd, rrp } from "./props_hand";
import { Batch, cylY, sph, rod3, boxG } from "./body_mat";
import { rbox } from "./body_kit";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
const INK = TN_PAL.ink, CY = TN_PAL.mapLine, HOT = TN_PAL.mapHot;
const TAU = Math.PI * 2;

// ============================================================ THE FINGER MAP LAYOUT (map-local metres: origin = MAP_L, y up)
/** the hand's fingers (back of a RIGHT hand, thumb screen-left): centre x, half width, base y, tip y, lean (rad, about the base) */
export const FINGERS = [
  { cx: -0.235, hw: 0.145, base: 0.0, tip: 0.955, lean: 0, hot: true },   // INDEX: its thumb-side (left) edge = PIN A
  { cx: 0.079, hw: 0.149, base: 0.04, tip: 1.0, lean: 0, hot: true },     // MIDDLE: its ring-side (right) edge = PIN B
  { cx: 0.388, hw: 0.134, base: 0.02, tip: 0.9, lean: -0.03, hot: false }, // ring
  { cx: 0.652, hw: 0.112, base: -0.08, tip: 0.6, lean: -0.1, hot: false }, // little
];
const mapXY = (uv: [number, number]): P2 => [uv[0] * MAP_W, uv[1] * MAP_H];
export const PIN_A_XY = mapXY(PIN_A_UV), PIN_B_XY = mapXY(PIN_B_UV);
/** where the pointer stick taps (index 461, middle 470) and where the reader pats the map (shot 7: the palm) */
export const TAP_I_XY: P2 = [FINGERS[0].cx, 0.42], TAP_M_XY: P2 = [FINGERS[1].cx, 0.47], PAT_XY: P2 = [0.36, -0.42];
/** the dashed double arrow (quadratic: pin A -> apex -> pin B, ends just above the pin heads) + the NEVER word on its apex */
// (QA fix B12) the arrow arcs LOW between the pins (under the word), NEVER sits above it on the dark map, below the brass rail
export const ARROW: { a: P2; c: P2; b: P2 } = { a: [PIN_A_XY[0], PIN_A_XY[1] + 0.075], c: [(PIN_A_XY[0] + PIN_B_XY[0]) / 2, 0.885], b: [PIN_B_XY[0], PIN_B_XY[1] + 0.075] };
export const NEVER_XY: P2 = [(PIN_A_XY[0] + PIN_B_XY[0]) / 2, 1.005];
export const NEVER = { w: 0.72, h: 0.252, cap: 0.138, z: 0.09 };
/** the marble's track: below the pins' heads, on the map face */
export const MARBLE = { r: 0.058, dy: -0.1, z: 0.05 };
/** the slanted stamp desk: the report (and later the note) lie on a plane tilted REPORT_TILT up from the horizontal, facing the room */
export const REPORT_TILT = (48 * Math.PI) / 180;

const quad = (a: P2, c: P2, b: P2, u: number): P2 => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]];
const rot = (p: P2, o: P2, a: number): P2 => { const c = Math.cos(a), s = Math.sin(a), x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c]; };
/** a finger outline (inset d), as points */
const fingerPts = (F: (typeof FINGERS)[number], d = 0, base = F.base): P2[] => {
  const hw = F.hw - d, ty = F.tip - d - hw, pts: P2[] = [[F.cx - hw, base]];
  for (let i = 0; i <= 18; i++) { const a = Math.PI - (Math.PI * i) / 18; pts.push([F.cx + Math.cos(a) * hw, ty + Math.sin(a) * hw]); }
  pts.push([F.cx + hw, base]);
  return pts.map((p) => rot(p, [F.cx, F.base], F.lean));
};
const THUMB = { a: [-0.33, -0.62] as P2, b: [-0.79, -0.02] as P2, hw: 0.118 };
const thumbPts = (d = 0): P2[] => {
  const { a, b } = THUMB, hw = THUMB.hw - d, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const tc: P2 = [b[0] - ux * (THUMB.hw + d), b[1] - uy * (THUMB.hw + d)], pts: P2[] = [[a[0] - nx * hw, a[1] - ny * hw]];
  for (let i = 0; i <= 18; i++) { const t = -Math.PI / 2 + (Math.PI * i) / 18; pts.push([tc[0] + (ux * Math.cos(t) + nx * Math.sin(t)) * hw, tc[1] + (uy * Math.cos(t) + ny * Math.sin(t)) * hw]); }
  pts.push([a[0] + nx * hw, a[1] + ny * hw]);
  return pts;
};
const PALM: P2[] = [[-0.395, 0.1], [-0.4, -0.3], [-0.42, -0.62], [-0.32, -0.86], [-0.3, -1.25], [0.6, -1.25], [0.6, -0.9], [0.72, -0.62], [0.8, -0.26], [0.79, 0.0], [0.5, 0.12], [0.0, 0.14]];
const smoothPath = (pts: P2[], closed: boolean) => {
  const p = new Path2D(), n = pts.length;
  if (!closed) { p.moveTo(...pts[0]); for (let i = 1; i < n; i++) p.lineTo(...pts[i]); return p; }
  const mid = (i: number): P2 => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
  p.moveTo(...mid(0));
  for (let i = 1; i <= n; i++) p.quadraticCurveTo(pts[i % n][0], pts[i % n][1], ...mid(i));
  p.closePath(); return p;
};
const polyPath = (pts: P2[], close = true) => { const p = new Path2D(); pts.forEach((q, i) => (i ? p.lineTo(...q) : p.moveTo(...q))); if (close) p.closePath(); return p; };

// ------------------------------------------------------------ the map canvases
const MPX = 2048 / MAP_W; // px per metre (1078)
const MCH = Math.round((MAP_H / 2) * MPX); // 1240
/** set a canvas to draw in map-local metres for the half whose top edge is at local y = yTop */
const meters = (g: G, yTop: number) => g.setTransform(MPX, 0, 0, -MPX, (MAP_W / 2) * MPX, yTop * MPX);

/** THE STATIC ART of one half (everything that powers on), drawn once */
const drawArt = (g: G, yTop: number) => {
  const W = MAP_W / 2;
  meters(g, yTop);
  // the lit screen: a navy field with a soft centre glow
  const bg = g.createRadialGradient(0.1, 0.1, 0.1, 0.1, 0.1, 1.5); bg.addColorStop(0, "#13406a"); bg.addColorStop(0.6, "#0e2e52"); bg.addColorStop(1, "#091e38");
  g.fillStyle = bg; g.fillRect(-W, -MAP_H / 2, MAP_W, MAP_H);
  // the grid (every 10 cm; a brighter one every 50 cm)
  g.lineWidth = 0.0032;
  for (let i = -9; i <= 9; i++) { g.strokeStyle = i % 5 ? "rgba(122,240,255,0.07)" : "rgba(122,240,255,0.13)"; g.beginPath(); g.moveTo(i * 0.1, -1.2); g.lineTo(i * 0.1, 1.2); g.stroke(); }
  for (let j = -12; j <= 12; j++) { g.strokeStyle = j % 5 ? "rgba(122,240,255,0.07)" : "rgba(122,240,255,0.13)"; g.beginPath(); g.moveTo(-1, j * 0.1); g.lineTo(1, j * 0.1); g.stroke(); }
  // the compass rose (bottom right: a drawn star, no letters)
  { const cx = 0.78, cy = -0.98, r = 0.1; g.save(); g.strokeStyle = "rgba(122,240,255,0.55)"; g.fillStyle = "rgba(122,240,255,0.16)"; g.lineWidth = 0.005;
    g.beginPath(); g.arc(cx, cy, r * 0.72, 0, TAU); g.stroke();
    const st: P2[] = []; for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16 + Math.PI / 2, rr = i % 4 === 0 ? r * 1.15 : i % 2 === 0 ? r * 0.5 : r * 0.22; st.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    const sp = polyPath(st); g.fill(sp); g.stroke(sp); g.restore(); }
  // ---- the hand: fills
  const fingerP = FINGERS.map((F) => smoothPath(fingerPts(F), false)), thumbP = polyPath(thumbPts()), palmP = smoothPath(PALM, true);
  const all = [palmP, thumbP, ...FINGERS.map((F) => polyPath(fingerPts(F)))];
  g.fillStyle = "#123a64"; for (const p of all) g.fill(p);
  FINGERS.forEach((F) => {
    if (!F.hot) return;
    const gr = g.createLinearGradient(0, F.base, 0, F.tip); gr.addColorStop(0, "rgba(58,216,255,0.10)"); gr.addColorStop(1, "rgba(58,216,255,0.30)");
    g.fillStyle = gr; g.fill(polyPath(fingerPts(F)));
  });
  // ---- topographic contours (inset outlines) on every finger + the thumb; the palm's "hill"
  g.lineWidth = 0.0045;
  FINGERS.forEach((F) => { for (const d of [0.035, 0.07]) { g.strokeStyle = `rgba(122,240,255,${F.hot ? 0.34 : 0.2})`; g.stroke(smoothPath(fingerPts(F, d, F.base + 0.12 + d), false)); } });
  for (const d of [0.035, 0.07]) { g.strokeStyle = "rgba(122,240,255,0.2)"; g.stroke(polyPath(thumbPts(d).slice(1, -1), false)); }
  for (const k of [1, 0.66, 0.34]) { g.strokeStyle = "rgba(122,240,255,0.2)"; g.beginPath(); g.ellipse(0.2, -0.5, 0.36 * k, 0.26 * k, 0.15, 0, TAU); g.stroke(); }
  // ---- the union outline (strokes of every shape minus every fill = the outer half only), glowing
  const lay = document.createElement("canvas"); lay.width = g.canvas.width; lay.height = g.canvas.height; const l = lay.getContext("2d")!; meters(l, yTop);
  l.strokeStyle = CY; l.lineWidth = 0.026; l.lineJoin = "round"; for (const p of all) l.stroke(p);
  l.globalCompositeOperation = "destination-out"; for (const p of all) l.fill(p);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.shadowColor = TN_PAL.mapGlow; g.shadowBlur = 0.03 * MPX; g.drawImage(lay, 0, 0); g.shadowBlur = 0.012 * MPX; g.drawImage(lay, 0, 0); g.restore();
  // the index + middle: a brighter inner rim
  g.save(); g.beginPath(); g.rect(-1, 0.13, 2, 1.2); g.clip();
  FINGERS.forEach((F, i) => { if (!F.hot) return; g.strokeStyle = "#d8fcff"; g.lineWidth = 0.008; g.shadowColor = TN_PAL.mapGlow; g.shadowBlur = 0.02 * MPX; g.stroke(fingerP[i]); });
  g.restore();
  // ---- the knuckle "mountain ranges" (little peaks + snow caps) at each finger's base, the joint creases, the nails
  g.lineCap = "round"; g.lineJoin = "round";
  FINGERS.forEach((F) => {
    const L = F.tip - F.base, P = (y: number, dx = 0): P2 => rot([F.cx + dx, y], [F.cx, F.base], F.lean);
    // mountains on the big knuckle
    const ky = F.base + 0.02, s = F.hw * 0.5;
    for (const [dx, h] of [[-0.45, 0.8], [0, 1.15], [0.45, 0.75]] as [number, number][]) {
      const b0 = P(ky, (dx - 0.32) * F.hw), pk = P(ky + h * s * 0.9, dx * F.hw), b1 = P(ky, (dx + 0.32) * F.hw);
      g.fillStyle = "rgba(122,240,255,0.12)"; g.strokeStyle = `rgba(160,246,255,${F.hot ? 0.85 : 0.6})`; g.lineWidth = 0.006;
      const mp = polyPath([b0, pk, b1], false); g.fill(mp); g.stroke(mp);
      const c0 = P(ky + h * s * 0.62, (dx - 0.1) * F.hw), c1 = P(ky + h * s * 0.55, (dx + 0.0) * F.hw), c2 = P(ky + h * s * 0.64, (dx + 0.1) * F.hw);
      g.beginPath(); g.moveTo(...c0); g.lineTo(...c1); g.lineTo(...c2); g.stroke();
    }
    // the two joint creases (three little wrinkle arcs each)
    for (const k of [0.42, 0.7]) {
      const y = F.base + L * k; g.strokeStyle = `rgba(160,246,255,${F.hot ? 0.75 : 0.5})`; g.lineWidth = 0.0055;
      for (const [o, w] of [[0.018, 0.5], [0, 0.62], [-0.018, 0.46]] as [number, number][]) {
        const a = P(y + o, -w * F.hw), m = P(y + o - 0.012, 0), b = P(y + o, w * F.hw);
        g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...m, ...b); g.stroke();
      }
    }
    // the dotted trail (palm -> nail) + the towns on the joints
    g.save(); g.setLineDash([0.012, 0.02]); g.strokeStyle = `rgba(122,240,255,${F.hot ? 0.7 : 0.45})`; g.lineWidth = 0.006;
    g.beginPath(); g.moveTo(...P(F.base - 0.38, 0)); g.lineTo(...P(F.tip - 0.24, 0)); g.stroke(); g.restore();
    for (const k of [0.25, 0.56, 0.84]) { const c = P(F.base + L * k * 0.92, 0); g.fillStyle = F.hot ? "#d8fcff" : "rgba(160,246,255,0.7)"; g.beginPath(); g.arc(c[0], c[1], 0.013, 0, TAU); g.fill(); }
    // the nail (back of the hand)
    const nw = F.hw * 0.62, nt = F.tip - 0.035, nb = nt - Math.min(0.18, L * 0.2), np: P2[] = [];
    for (let i = 0; i <= 12; i++) { const a = Math.PI - (Math.PI * i) / 12; np.push([F.cx + Math.cos(a) * nw, nt - nw + Math.sin(a) * nw]); }
    np.push([F.cx + nw, nb + 0.02]); np.push([F.cx, nb - 0.012]); np.push([F.cx - nw, nb + 0.02]);
    const npr = np.map((p) => rot(p, [F.cx, F.base], F.lean));
    g.fillStyle = `rgba(122,240,255,${F.hot ? 0.18 : 0.1})`; g.strokeStyle = F.hot ? "#d8fcff" : "rgba(160,246,255,0.75)"; g.lineWidth = 0.007;
    const nP = smoothPath(npr, true); g.fill(nP); g.stroke(nP);
  });
  // the thumb's nail + crease, the wrist creases
  { const { a, b } = THUMB, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, ang = Math.atan2(uy, ux);
    const nc: P2 = [b[0] - ux * 0.13, b[1] - uy * 0.13];
    g.save(); g.translate(...nc); g.rotate(ang); g.fillStyle = "rgba(122,240,255,0.1)"; g.strokeStyle = "rgba(160,246,255,0.75)"; g.lineWidth = 0.007;
    g.beginPath(); g.ellipse(0, 0, 0.08, 0.065, 0, 0, TAU); g.fill(); g.stroke(); g.restore();
    const cc: P2 = [a[0] + ux * L * 0.45, a[1] + uy * L * 0.45]; g.strokeStyle = "rgba(160,246,255,0.5)"; g.lineWidth = 0.0055;
    for (const o of [-0.016, 0, 0.016]) { g.beginPath(); g.moveTo(cc[0] - uy * 0.07 + ux * o, cc[1] + ux * 0.07 + uy * o); g.lineTo(cc[0] + uy * 0.07 + ux * o, cc[1] - ux * 0.07 + uy * o); g.stroke(); } }
  g.strokeStyle = "rgba(160,246,255,0.45)"; g.lineWidth = 0.006;
  for (const y of [-0.98, -1.04]) { g.beginPath(); g.moveTo(-0.28, y); g.quadraticCurveTo(0.15, y - 0.04, 0.58, y); g.stroke(); }
  // a soft vignette to the edges
  const vg = g.createRadialGradient(0, 0.2, 0.7, 0, 0.2, 1.6); vg.addColorStop(0, "rgba(4,12,28,0)"); vg.addColorStop(1, "rgba(4,12,28,0.55)");
  g.fillStyle = vg; g.fillRect(-W, -MAP_H / 2, MAP_W, MAP_H);
};

export type MapState = { on: number; pinA: number; pinB: number; sig: number; f: number; id: number };
const ripple = (g: G, c: P2, age: number, dur: number, col: string, r0: number, r1: number) => {
  if (age < 0 || age > dur) return;
  for (const lag of [0, 0.3]) {
    const u = (age / dur - lag) / (1 - lag); if (u <= 0 || u >= 1) continue;
    g.strokeStyle = col; g.globalAlpha = (1 - u) ** 1.5; g.lineWidth = 0.014 * (1 - u) + 0.004;
    g.beginPath(); g.arc(c[0], c[1], r0 + (r1 - r0) * Math.sqrt(u), 0, TAU); g.stroke();
  }
  g.globalAlpha = 1;
};
export class FingerMap {
  grp = new THREE.Group();
  private halves: { cv: HTMLCanvasElement; tex: THREE.CanvasTexture; art: HTMLCanvasElement | null; yTop: number }[] = [];
  private key = "";
  constructor(parent: THREE.Object3D) {
    for (const yTop of [MAP_H / 2, 0]) {
      const cv = document.createElement("canvas"); cv.width = 2048; cv.height = MCH;
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(MAP_W, MAP_H / 2), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      m.position.set(0, yTop - MAP_H / 4, 0); m.frustumCulled = false; this.grp.add(m);
      this.halves.push({ cv, tex, art: null, yTop });
    }
    parent.add(this.grp);
  }
  update(S: MapState) {
    const q = (x: number) => Math.round(x * 60);
    const age = (f0: number) => S.f - f0;
    const rip = S.id === 3 ? [age(461), age(470)].map((a) => (a >= 0 && a < 20 ? Math.round(a) : -1)) : [-1, -1];
    const sigAge = S.id === 3 && S.f >= 596 && S.f < 614 ? Math.round(S.f - 596) : -1;
    const pat = S.id === 7 ? [age(955), age(961)].map((a) => (a >= 0 && a < 18 ? Math.round(a) : -1)) : [-1, -1];
    const flick = S.on < 1 ? Math.round(S.f) : 0;
    const key = [q(S.on), q(Math.min(1, S.pinA)), q(Math.min(1, S.pinB)), ...rip, sigAge, ...pat, flick].join(",");
    if (key === this.key) return;
    this.key = key;
    for (const H of this.halves) {
      if (!H.art) { const a = document.createElement("canvas"); a.width = 2048; a.height = MCH; drawArt(a.getContext("2d")!, H.yTop); H.art = a; }
      const g = H.cv.getContext("2d")!;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = "#081a30"; g.fillRect(0, 0, 2048, MCH);
      // (QA fix B11) STANDBY before the power-on: the map's lines already faintly there (a dim navy ghost of the hand + grid, breathing
      // slowly), so the panel never reads as a dead black hole
      if (S.on < 1) { g.globalAlpha = (0.2 + 0.05 * Math.sin((S.f / 17) * Math.PI)) * (1 - S.on); g.drawImage(H.art, 0, 0); g.globalAlpha = 1; }
      if (S.on > 0) {
        // POWER ON: the art reveals from the wrist up behind a bright scan line (+ a faint flicker while it warms up)
        const yr = -MAP_H / 2 - 0.05 + (MAP_H + 0.25) * S.on;
        meters(g, H.yTop);
        g.save(); g.beginPath(); g.rect(-1, -1.3, 2, yr + 1.3); g.clip();
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = S.on >= 1 ? 1 : 0.78 + 0.22 * hrnd(Math.round(S.f), 3); g.drawImage(H.art, 0, 0); g.globalAlpha = 1;
        g.restore();
        if (S.on < 1) {
          meters(g, H.yTop);
          // (QA fix C24) a FEATHERED scan band (no hard line at the wipe front)
          const sg = g.createLinearGradient(0, yr - 0.22, 0, yr + 0.12); sg.addColorStop(0, "rgba(122,240,255,0)"); sg.addColorStop(0.6, "rgba(160,250,255,0.32)"); sg.addColorStop(0.72, "rgba(160,250,255,0.3)"); sg.addColorStop(1, "rgba(160,250,255,0)");
          g.fillStyle = sg; g.fillRect(-1, yr - 0.22, 2, 0.34);
        }
      }
      meters(g, H.yTop);
      // the two FAR edges light up hot as their pins land (index thumb side, middle ring side) + the pins' soft shadows
      const edge = (F: (typeof FINGERS)[number], side: -1 | 1, k: number, P: P2) => {
        if (k <= 0.001) return;
        const x = F.cx + side * F.hw, y0 = P[1] - 0.2, y1 = Math.min(P[1] + 0.06, F.tip - F.hw + 0.02);
        g.save(); g.strokeStyle = HOT; g.lineCap = "round"; g.shadowColor = "#ffb030"; g.shadowBlur = 0.03 * MPX; g.globalAlpha = Math.min(1, k) * (0.85 + 0.15 * S.sig);
        g.lineWidth = 0.016 + 0.01 * S.sig; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1);
        // + a little way round the fingertip
        const cy = F.tip - F.hw; for (let i = 1; i <= 6; i++) { const a = side < 0 ? Math.PI - (i * 0.32) / 6 : (i * 0.32) / 6; g.lineTo(F.cx + Math.cos(a) * F.hw, cy + Math.sin(a) * F.hw); }
        g.stroke(); g.restore();
        g.save(); g.fillStyle = "rgba(2,6,16,0.5)"; g.filter = `blur(${Math.round(0.012 * MPX)}px)`;
        g.beginPath(); g.ellipse(P[0] + 0.03, P[1] - 0.05, 0.05 * Math.min(1, k), 0.04 * Math.min(1, k), -0.4, 0, TAU); g.fill(); g.restore();
      };
      edge(FINGERS[0], -1, S.pinA, PIN_A_XY); edge(FINGERS[1], 1, S.pinB, PIN_B_XY);
      // ripples: the stick taps (index 461, middle 470), the SIGNAL (both pins at once, 596), the pats (shot 7)
      ripple(g, TAP_I_XY, rip[0], 18, "#d8fcff", 0.03, 0.2); ripple(g, TAP_M_XY, rip[1], 18, "#d8fcff", 0.03, 0.2);
      if (sigAge >= 0) { ripple(g, PIN_A_XY, sigAge, 16, HOT, 0.05, 0.26); ripple(g, PIN_B_XY, sigAge, 16, HOT, 0.05, 0.26); }
      ripple(g, PAT_XY, pat[0], 16, "#d8fcff", 0.05, 0.3); ripple(g, PAT_XY, pat[1], 16, "#d8fcff", 0.05, 0.3);
      g.setTransform(1, 0, 0, 1, 0, 0);
      H.tex.needsUpdate = true;
    }
  }
}

// ============================================================ THE PINS
const PIN = { r: 0.046, needle: 0.0055 };
export class MapPin {
  grp = new THREE.Group(); private head: THREE.MeshPhongMaterial;
  /** entry = the map-local point where the needle enters (on the finger edge); head centre = entry + (0, 0.02, 0.05) */
  constructor(parent: THREE.Object3D, entry: [number, number, number]) {
    const B = new Batch(0.12);
    B.add(rod3([0, 0, -0.004], [0, 0.02, 0.05], PIN.needle, 8, PIN.needle * 0.6), TN_PAL.brass, "brass");
    B.add(cylY(PIN.r * 0.55, 0.012, 0, 0, 0, 16).rotateX(Math.PI / 2 - 0.38).translate(0, 0.012, 0.03), TN_PAL.brass, "brass"); // the collar
    B.build(this.grp, true);
    this.head = new THREE.MeshPhongMaterial({ color: TN_PAL.pin, specular: new THREE.Color(0.9, 0.9, 0.9), shininess: 90, emissive: new THREE.Color(0, 0, 0) });
    const h = new THREE.Mesh(new THREE.SphereGeometry(PIN.r, 24, 16), this.head); h.position.set(0, 0.02, 0.05); h.castShadow = true; h.frustumCulled = false; this.grp.add(h);
    this.grp.position.set(...entry); parent.add(this.grp);
  }
  set(k: number, flash: number) {
    this.grp.visible = k > 0.002; this.grp.scale.setScalar(Math.max(0.002, k));
    this.head.emissive.setRGB(0.55 * flash + 0.12, 0.42 * flash, 0.12 * flash);
  }
}

// ============================================================ NEVER + THE DASHED DOUBLE ARROW
const neverTex = () => {
  const W = 1200, H = 420, ppm = W / NEVER.w, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d")!;
  const cap = NEVER.cap * ppm;
  handLine(g, "NEVER", W / 2, H / 2 + cap / 2, cap, TN_PAL.never, { sw: 0.21, gap: 0.09, maxW: W - 110, seed: 4, wob: 1.2, under: [[INK, 0.024 * ppm], ["#fff4dc", 0.012 * ppm]] });
  // a brighter top-left glint on each stroke: a second thin pass offset up-left
  g.save(); g.globalAlpha = 0.35; g.translate(-cap * 0.025, -cap * 0.03); handLine(g, "NEVER", W / 2, H / 2 + cap / 2, cap, "#ff8a80", { sw: 0.06, gap: 0.24, maxW: W - 110, seed: 4, wob: 1.2 }); g.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
/** the arrow canvas region (map-local metres) */
const AR = { x0: -0.47, x1: 0.33, y0: 0.8, y1: 1.24, W: 1280 };
export class NeverWord {
  word: THREE.Mesh; arrow: THREE.Mesh; private cv = document.createElement("canvas"); private tex: THREE.CanvasTexture; private key = -1;
  constructor(parent: THREE.Object3D) {
    this.word = new THREE.Mesh(new THREE.PlaneGeometry(NEVER.w, NEVER.h), new THREE.MeshBasicMaterial({ map: neverTex(), transparent: true, depthWrite: false, alphaTest: 0.01, toneMapped: false }));
    this.word.position.set(NEVER_XY[0], NEVER_XY[1], NEVER.z); this.word.rotation.z = (-3 * Math.PI) / 180; this.word.renderOrder = 3; this.word.frustumCulled = false; parent.add(this.word);
    const aw = AR.x1 - AR.x0, ah = AR.y1 - AR.y0; this.cv.width = AR.W; this.cv.height = Math.round((AR.W * ah) / aw);
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.arrow = new THREE.Mesh(new THREE.PlaneGeometry(aw, ah), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, toneMapped: false }));
    this.arrow.position.set((AR.x0 + AR.x1) / 2, (AR.y0 + AR.y1) / 2, 0.035); this.arrow.renderOrder = 2; this.arrow.frustumCulled = false; parent.add(this.arrow);
  }
  set(k: number) {
    this.word.visible = k > 0.002; this.word.scale.setScalar(Math.max(0.002, k));
    const u = Math.min(1, Math.max(0, k)), q = Math.round(u * 40);
    this.arrow.visible = u > 0.002;
    if (q === this.key) return;
    this.key = q;
    const g = this.cv.getContext("2d")!, ppm = AR.W / (AR.x1 - AR.x0);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height);
    g.setTransform(ppm, 0, 0, -ppm, -AR.x0 * ppm, AR.y1 * ppm);
    const half = (to: P2, from: number) => { // from the apex (u = 0.5) outward to `to`'s end
      const pts: P2[] = []; const uE = to === ARROW.a ? 0.5 - 0.5 * u : 0.5 + 0.5 * u;
      for (let i = 0; i <= 30; i++) pts.push(quad(ARROW.a, ARROW.c, ARROW.b, from + ((uE - from) * i) / 30));
      return pts;
    };
    const legs = [half(ARROW.a, 0.5), half(ARROW.b, 0.5)];
    g.lineCap = "round"; g.lineJoin = "round";
    for (const [col, w] of [[INK, 0.03], ["#fff4dc", 0.016]] as [string, number][]) {
      g.setLineDash([0.04, 0.026]); g.strokeStyle = col; g.lineWidth = w;
      for (const L of legs) { g.beginPath(); L.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); }
    }
    g.setLineDash([]);
    // the arrow heads at both pins (grow in over the last 15 %)
    const hk = Math.max(0, (u - 0.85) / 0.15);
    if (hk > 0) for (const [end, near] of [[ARROW.a, quad(ARROW.a, ARROW.c, ARROW.b, 0.04)], [ARROW.b, quad(ARROW.a, ARROW.c, ARROW.b, 0.96)]] as [P2, P2][]) {
      const dx = end[0] - near[0], dy = end[1] - near[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, s = 0.05 * hk;
      const tri: P2[] = [[end[0] + ux * s * 0.4, end[1] + uy * s * 0.4], [end[0] - ux * s - uy * s * 0.7, end[1] - uy * s + ux * s * 0.7], [end[0] - ux * s + uy * s * 0.7, end[1] - uy * s - ux * s * 0.7]];
      const tp = polyPath(tri); g.fillStyle = TN_PAL.never; g.fill(tp); g.strokeStyle = INK; g.lineWidth = 0.009; g.stroke(tp);
    }
    this.tex.needsUpdate = true;
  }
}

// ============================================================ THE MARBLE
const marbleTex = () => {
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128; const g = cv.getContext("2d")!;
  g.fillStyle = "#bfe8ff"; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 3; i++) { g.strokeStyle = ["#ff5a6a", "#ffd23a", "#3a8aff"][i]; g.lineWidth = 16; g.beginPath(); for (let x = 0; x <= 256; x += 8) { const y = 64 + Math.sin((x / 256) * TAU * 2 + i * 2.1) * 34; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
export class Marble {
  mesh: THREE.Mesh;
  constructor(parent: THREE.Object3D) {
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(MARBLE.r, 24, 16), new THREE.MeshPhongMaterial({ map: marbleTex(), specular: new THREE.Color(1, 1, 1), shininess: 120, emissive: new THREE.Color(0.32, 0.32, 0.36) }));
    this.mesh.castShadow = true; this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  /** x, y: map-local centre; on: 0..1 */
  set(x: number, y: number, on: number) {
    this.mesh.visible = on > 0.01; this.mesh.position.set(x, y, MARBLE.z); this.mesh.scale.setScalar(Math.max(0.01, on));
    this.mesh.rotation.set(0, (x - PIN_A_XY[0]) / MARBLE.r, 0); // it really rolls along the map face (axis = normal x velocity)
  }
}

// ============================================================ THE REPORT (clipboard + sheet)
const RPX = 1536 / REPORT_W; // px per metre
const RH = Math.round(REPORT_H * RPX);
/** sheet metres (from the top-left corner, y down) of the sketch: the face, its one nose, the second nose */
export const SKETCH = { head: [REPORT_W / 2, 0.088] as P2, rx: 0.1, ry: 0.074, nose1: [REPORT_W / 2 - 0.004, 0.09] as P2, nose2: [REPORT_W / 2 + 0.05, 0.086] as P2, nr: 0.018 };
/** the stamp imprint: centred on the sheet (= reportAt().P), rotated, w x h metres */
/** (QA-B fix 12) bigger + in the sheet's LOWER half (clear of the sketch's two noses): ox / oy = its centre from the sheet centre (x right, y UP) */
export const STAMP2 = { w: 0.47, h: 0.15, rot: (-4 * Math.PI) / 180, ox: 0.0, oy: -0.093 };
/** the second nose's strokes (sheet metres): the outline (clockwise from the top), then a red fill scribble */
const NOSE2_PATH: P2[] = (() => {
  const [cx, cy] = SKETCH.nose2, r = SKETCH.nr, p: P2[] = [];
  for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * TAU * 1.04; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return p;
})();
const NOSE2_FILL: P2[] = (() => {
  const [cx, cy] = SKETCH.nose2, r = SKETCH.nr * 0.82, p: P2[] = [];
  for (let i = 0; i <= 9; i++) { const y = cy - r + (2 * r * i) / 9, w = Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)); p.push(i % 2 ? [cx + w, y] : [cx - w, y]); }
  return p;
})();
const plen = (p: P2[]) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
const partial = (p: P2[], u: number): P2[] => {
  const L = plen(p) * Math.max(0, Math.min(1, u)), out: P2[] = [p[0]]; let d = 0;
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (d + l >= L) { const k = (L - d) / Math.max(1e-9, l); out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k]); return out; }
    out.push(p[i]); d += l;
  }
  return out;
};
/** the second nose's pen point (sheet metres from the top-left, y down) at draw u (0..1): outline 0-0.7, the fill scribble 0.7-1 */
export const penSheet = (u: number): P2 => { const P = u < 0.7 ? partial(NOSE2_PATH, u / 0.7) : partial(NOSE2_FILL, (u - 0.7) / 0.3); return P[P.length - 1]; };
let paperCv: HTMLCanvasElement | null = null;
const reportPaper = () => {
  if (paperCv) return paperCv;
  const cv = document.createElement("canvas"); cv.width = 1536; cv.height = RH; const g = cv.getContext("2d")!; const W = 1536, H = RH;
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#fffaea"); gr.addColorStop(1, "#f6ead0"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(150,120,80,${0.03 + 0.05 * hrnd(i, 2)})`; g.fillRect(hrnd(i, 3) * W, hrnd(i, 4) * H, 2, 2); }
  g.strokeStyle = "rgba(90,140,220,0.28)"; g.lineWidth = 3; for (let y = 0.05 * RPX; y < H; y += 0.024 * RPX) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.strokeStyle = "rgba(230,70,70,0.45)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0.045 * RPX, 0); g.lineTo(0.045 * RPX, H); g.stroke();
  g.setTransform(RPX, 0, 0, RPX, 0, 0); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = INK;
  // note squiggles top-left + bottom-right (scribbled "handwriting": not letters)
  g.lineWidth = 0.0028; g.globalAlpha = 0.75;
  for (const [x0, y0, n] of [[0.06, 0.03, 0.1], [0.06, 0.052, 0.07], [0.34, 0.3, 0.09], [0.34, 0.322, 0.06]] as [number, number, number][]) {
    g.beginPath(); for (let i = 0; i <= 40; i++) { const x = x0 + (n * i) / 40, y = y0 + 0.004 * Math.sin(i * 1.9) + 0.002 * Math.sin(i * 4.3); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  }
  g.globalAlpha = 1;
  // THE FACE (BEAN, front): the bean head, the tuft, brows, eyes, ONE nose, the grin
  const [hx, hy] = SKETCH.head; g.lineWidth = 0.0042;
  g.beginPath(); g.ellipse(hx, hy, SKETCH.rx, SKETCH.ry, 0, 0, TAU); g.stroke();
  g.beginPath(); g.moveTo(hx - 0.03, hy - SKETCH.ry + 0.004); g.quadraticCurveTo(hx - 0.02, hy - SKETCH.ry - 0.03, hx - 0.004, hy - SKETCH.ry - 0.004); g.quadraticCurveTo(hx + 0.012, hy - SKETCH.ry - 0.034, hx + 0.026, hy - SKETCH.ry + 0.002); g.stroke();
  for (const s of [-1, 1]) {
    g.beginPath(); g.ellipse(hx + s * 0.038, hy - 0.026, 0.009, 0.012, 0, 0, TAU); g.fillStyle = INK; g.fill();
    g.beginPath(); g.moveTo(hx + s * 0.024, hy - 0.048); g.quadraticCurveTo(hx + s * 0.038, hy - 0.056, hx + s * 0.052, hy - 0.05); g.stroke();
  }
  g.beginPath(); g.arc(hx, hy + 0.02, 0.04, 0.35, Math.PI - 0.35); g.stroke();
  // the one nose (red marker ball)
  const nose = (c: P2) => { g.beginPath(); g.arc(c[0], c[1], SKETCH.nr, 0, TAU); g.fillStyle = TN_PAL.nose; g.fill(); g.lineWidth = 0.0038; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(c[0] - 0.006, c[1] - 0.006, 0.004, 0, TAU); g.fillStyle = "rgba(255,255,255,0.8)"; g.fill(); };
  nose(SKETCH.nose1);
  paperCv = cv; return cv;
};
let stamp2: HTMLCanvasElement | null = null;
export class Report {
  grp = new THREE.Group(); private cv = document.createElement("canvas"); private tex: THREE.CanvasTexture; private key = "";
  constructor(parent: THREE.Object3D) {
    const B = new Batch(0.2);
    B.add(rbox(REPORT_W + 0.06, REPORT_H + 0.1, 0.012, 0.006).translate(0, 0.02, -0.008), "#b07a42", "paint");          // the clipboard
    B.add(rbox(0.15, 0.05, 0.024, 0.008).translate(0, REPORT_H / 2 + 0.03, 0.008), "#c8ccd4", "chrome");                // the clip
    B.add(rbox(0.11, 0.02, 0.012, 0.005).translate(0, REPORT_H / 2 + 0.008, 0.016), "#c8ccd4", "chrome");               // its jaw
    B.add(cylY(0.007, 0.13, 0, REPORT_H / 2 + 0.05, 0.022, 10).rotateZ(Math.PI / 2).translate(0, 0, 0), "#9aa0ac", "chrome"); // the hinge rod
    B.build(this.grp, true);
    this.cv.width = 1536; this.cv.height = RH;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(REPORT_W, REPORT_H), new THREE.MeshPhongMaterial({ map: this.tex, specular: new THREE.Color(0.05, 0.05, 0.05), shininess: 8, emissive: new THREE.Color(0.22, 0.22, 0.22), emissiveMap: this.tex }));
    sheet.position.z = 0.0015; sheet.receiveShadow = true; sheet.frustumCulled = false; this.grp.add(sheet);
    this.grp.rotation.x = -(Math.PI / 2 - REPORT_TILT);
    parent.add(this.grp);
  }
  /** draw: the second nose 0..1 (only grows); stampA: the "2 NOSES!" imprint 0..1 */
  set(draw: number, stampA: number) {
    const key = Math.round(draw * 80) + "," + Math.round(stampA * 20);
    if (key === this.key) return;
    this.key = key;
    const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(reportPaper(), 0, 0);
    g.setTransform(RPX, 0, 0, RPX, 0, 0); g.lineCap = "round"; g.lineJoin = "round";
    if (draw > 0) {
      const o = partial(NOSE2_PATH, Math.min(1, draw / 0.7));
      if (draw > 0.7) { // the red fill scribble under the outline
        const fp = partial(NOSE2_FILL, (draw - 0.7) / 0.3); g.strokeStyle = TN_PAL.nose; g.lineWidth = 0.008; g.beginPath(); fp.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke();
      }
      g.strokeStyle = INK; g.lineWidth = 0.0042; g.beginPath(); o.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke();
    }
    if (stampA > 0) {
      if (!stamp2) stamp2 = stampCanvas(["2 NOSES!"], 1400, Math.round((1400 * STAMP2.h) / STAMP2.w), TN_PAL.stampRed, 11);
      g.save(); g.globalAlpha = 0.93 * stampA; g.globalCompositeOperation = "multiply";
      g.translate(REPORT_W / 2 + STAMP2.ox, REPORT_H / 2 - STAMP2.oy); g.rotate(STAMP2.rot); g.drawImage(stamp2, -STAMP2.w / 2, -STAMP2.h / 2, STAMP2.w, STAMP2.h); g.restore();
    }
    this.tex.needsUpdate = true;
  }
}

// ============================================================ THE TRUTH NOTE
export const NOTE = { w: 0.58, h: 0.32, nx: 22, ny: 12 };
const NPX = 1024 / NOTE.w, NH = Math.round(NOTE.h * NPX);
let notePaper: HTMLCanvasElement | null = null;
const noteBase = () => {
  if (notePaper) return notePaper;
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = NH; const g = cv.getContext("2d")!; const W = 1024, H = NH;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fff8e2"); gr.addColorStop(1, "#f3e6c4"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,120,120,0.28)"; g.fillRect(0, 0, W, 0.03 * NPX); // a pink tear-off strip
  for (let i = 0; i < 26; i++) { g.fillStyle = "#fff8e2"; g.beginPath(); g.arc(((i + 0.5) / 26) * W, 0.03 * NPX, 7, 0, TAU); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,120,80,${0.03 + 0.05 * hrnd(i, 7)})`; g.fillRect(hrnd(i, 8) * W, hrnd(i, 9) * H, 2, 2); }
  const cap = 0.148 * NPX;
  handLine(g, "TRUTH", W / 2, H / 2 + cap / 2 + 0.012 * NPX, cap, "#1f3f9a", { sw: 0.2, gap: 0.08, maxW: W - 0.05 * NPX, seed: 9, wob: 0.9 });
  g.strokeStyle = "#1f3f9a"; g.lineWidth = 0.009 * NPX; g.lineCap = "round"; g.beginPath(); g.moveTo(W * 0.18, H * 0.87); g.quadraticCurveTo(W * 0.5, H * 0.82, W * 0.83, H * 0.86); g.stroke();
  g.strokeStyle = "rgba(36,23,38,0.5)"; g.lineWidth = 4; g.strokeRect(2, 2, W - 4, H - 4);
  notePaper = cv; return cv;
};
/** the crumple creases (canvas px), seeded */
const CREASES: [P2, P2][] = Array.from({ length: 16 }, (_, i) => [[hrnd(i, 21) * 1024, hrnd(i, 22) * NH], [hrnd(i, 23) * 1024, hrnd(i, 24) * NH]] as [P2, P2]);
let stampM: HTMLCanvasElement | null = null;
export class TruthNote {
  grp = new THREE.Group(); mesh: THREE.Mesh; private geo: THREE.PlaneGeometry; private base: Float32Array;
  private cv = document.createElement("canvas"); private tex: THREE.CanvasTexture; private key = ""; private gkey = "";
  constructor(parent: THREE.Object3D) {
    this.geo = new THREE.PlaneGeometry(NOTE.w, NOTE.h, NOTE.nx, NOTE.ny); this.base = (this.geo.attributes.position.array as Float32Array).slice();
    this.cv.width = 1024; this.cv.height = NH;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mesh = new THREE.Mesh(this.geo, new THREE.MeshPhongMaterial({ map: this.tex, flatShading: true, side: THREE.DoubleSide, specular: new THREE.Color(0.04, 0.04, 0.04), shininess: 6, emissive: new THREE.Color(0.24, 0.24, 0.24), emissiveMap: this.tex }));
    this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.grp.add(this.mesh);
    parent.add(this.grp);
  }
  /** crumple 0..1 (only grows), flat 0..1 (the stamp presses it flatter), stampA 0..1 ("MAP" imprint), scale */
  set(crumple: number, flat: number, stampA: number) {
    const gk = Math.round(crumple * 60) + "," + Math.round(flat * 30);
    if (gk !== this.gkey) {
      this.gkey = gk;
      const p = this.geo.attributes.position as THREE.BufferAttribute, n = NOTE.nx + 1, c = crumple, sh = 1 - 0.1 * c, zA = 0.028 * c * (1 - 0.6 * flat);
      for (let i = 0; i < p.count; i++) {
        const ix = i % n, iy = Math.floor(i / n), x = this.base[i * 3], y = this.base[i * 3 + 1];
        const edge = ix === 0 || iy === 0 || ix === NOTE.nx || iy === NOTE.ny ? 1 : 0.4;
        p.setXYZ(i, x * sh + c * 0.012 * edge * (hrnd(ix, iy + 40) - 0.5), y * sh + c * 0.012 * edge * (hrnd(ix + 9, iy) - 0.5), zA * (hrnd(ix * 3.1, iy * 1.7) - 0.5) * 2);
      }
      p.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
    }
    const key = Math.round(crumple * 30) + "," + Math.round(stampA * 20);
    if (key === this.key) return;
    this.key = key;
    const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(noteBase(), 0, 0);
    if (crumple > 0) { // crease lines: a dark fold + a light ridge beside it
      g.lineCap = "round";
      CREASES.forEach(([a, b], i) => {
        if (i / CREASES.length > crumple * 1.05) return;
        g.strokeStyle = `rgba(110,80,40,${0.3 * crumple})`; g.lineWidth = 4; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
        g.strokeStyle = `rgba(255,255,255,${0.45 * crumple})`; g.lineWidth = 3; g.beginPath(); g.moveTo(a[0] + 4, a[1] + 3); g.lineTo(b[0] + 4, b[1] + 3); g.stroke();
      });
    }
    if (stampA > 0) {
      // (QA-B fix 7) the block is WIDER than the note (its side borders overhang the paper) + tall: TRUTH is hidden completely (never "MAPH")
      const sw = 0.64 * NPX, shh = 0.3 * NPX;
      if (!stampM) stampM = stampCanvas(["MAP"], 1000, Math.round((1000 * shh) / sw), TN_PAL.stampRed, 23, true);
      g.save(); g.globalAlpha = stampA; g.translate(512, NH / 2 + 0.008 * NPX); g.rotate((-3 * Math.PI) / 180);
      // the solid ink block hides what it lands on: its letters show clean paper
      rrp(g, -sw / 2, -shh / 2, sw, shh, shh * 0.12); g.fillStyle = "#f8edd2"; g.fill();
      g.globalAlpha = 0.95 * stampA; g.globalCompositeOperation = "multiply"; g.drawImage(stampM, -sw / 2, -shh / 2, sw, shh); g.restore();
    }
    this.tex.needsUpdate = true;
  }
}
