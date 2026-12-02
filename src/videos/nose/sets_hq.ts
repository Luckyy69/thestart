// OWNER: agent a (sets). BRAIN HQ: the VISION DEPT. EDITING SUITE (local to HQ, sets_layout HQD; shots 3 + 5 "hq" -> "alert"
// 306-316, 7 "night"). dizzy / yawn / headrush's Brain HQ (sage neuron-sprig wallpaper over honey wainscot, dusty boards, the
// pink brain-fold ceiling) re-dressed as a cosy old FILM CUTTING ROOM inside BEAN's head:
//   FRONT WALL (z HQ_FRONT, all the cameras look at it): a dark plum PADDED ACOUSTIC wall (quilted, buttoned panels in honey
//     wood frames) that frames interior's three round screens (their discs + bezels stay CLEAR: SCREEN_KEEP); a big
//     "VISION DEPT." board high + centred (y 5.04-5.30: above the watermark band in C3wide); two warm brass SCONCES beside the
//     OUTPUT screen; a low honey CREDENZA under it (film cans, a reel, a kettle + mugs); tall SHELVES of film cans + reels both
//     sides; big film REELS mounted high left; a red "QUIET" light box high right (lit); strips of FILM hanging from a line of
//     clothes pegs high on both flanks; a pin-board of frame cut-outs (right).
//   SIDE WALLS: wallpaper + wainscot; a high WINDOW in the left wall lets the low sun rake across the floor + onto the padded
//     wall left of the screens (hq; gone at night); a cosy ARMCHAIR + a standard lamp (right), a cutting-room bin of offcuts.
//   CEILING: the pink brain folds; two green pendant shades high at the sides (never in the camera space).
//   NIGHT (shot 7): a warm DESK LAMP (an anglepoise on a stand, left of the splicer) is the only warm light.
// Own light rig (sets_kit imat) per look: hq (warm dim practicals + the screens' glow + a low sun shaft), alert (a pink wash +
// a rotating pink beacon light), night (blue monitor glow, the sconces off, one warm desk lamp; the OUTPUT spill dips with
// every blackout: story spliceAt.black). HQD's camera space stays EMPTY; the editor's floor area stays clear.
import * as THREE from "three";
import { HQ, Look, LEYE_L, REYE_L, OUT_L, EYE_SD, OUT_D, spliceAt } from "./story";
import { ctex } from "../bridge/paint";
import { HQD, rigAt, worldSun } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, Aperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";
import { txt } from "./sets_btex";

const D = HQD, FZ = D.front, BZ = D.backZ, X0 = -D.halfW, X1 = D.halfW, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(HQ[0] + x, HQ[1] + y, HQ[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** the round screens' keep-out discs on the front wall (centre x, y, radius incl. the bezel) */
export const SCREEN_KEEP: [number, number, number][] = [[LEYE_L[0], LEYE_L[1], EYE_SD * 0.72], [REYE_L[0], REYE_L[1], EYE_SD * 0.72], [OUT_L[0], OUT_L[1], OUT_D * 0.7]];
/** the left-wall window the low sun comes through (hq / alert) */
const WIN = { z0: -2.3, z1: -0.7, y0: 2.5, y1: 3.8 };
/** the night desk lamp (a standing anglepoise left of the splicer): its bulb (local) */
export const DESKLAMP_L: [number, number, number] = [-1.0, 1.62, -0.95];

// ---------------------------------------------------------------- textures
const hqWallTex = () => ctex("nsHqWall", 512, 1536, (g, r) => {
  const H = 1536, py = H / 3;
  g.fillStyle = "#b9c9a4"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(160,180,140,0.45)"; g.fillRect(x, 0, 30, H); }
  for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 100 + 40;
    g.strokeStyle = "rgba(120,90,110,0.55)"; g.lineWidth = 3; g.fillStyle = "rgba(200,120,150,0.6)";
    g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + j; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14 * Math.cos(a + 0.4), y + 14 * Math.sin(a + 0.4), x + 22 * Math.cos(a), y + 22 * Math.sin(a)); g.stroke(); }
  }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(90,100,70,${r() * 0.08})`; g.fillRect(r() * 512, r() * H, 6, 6); }
  const d0 = H - 0.85 * py;
  g.fillStyle = "#b07440"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 128) {
    g.fillStyle = "#9a6232"; rrect(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.7)"; g.lineWidth = 4; rrect(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.stroke();
    g.fillStyle = "rgba(255,220,160,0.25)"; g.fillRect(x + 20, d0 + 34, 88, 6);
  }
  g.fillStyle = "#7a4a22"; g.fillRect(0, d0 - 16, 512, 18); g.fillStyle = INK; g.fillRect(0, d0 - 18, 512, 4);
  g.fillStyle = "#6a3c1a"; g.fillRect(0, H - 26, 512, 26);
  g.fillStyle = "#7a4a22"; g.fillRect(0, 0.2 * py, 512, 10);
});
const hqFloorTex = () => ctex("nsHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c08a54", "#b47e4a", "#c99460", "#ad7644"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512);
    const yj = r() * 512; g.fillRect(i * w, yj, w, 3);
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.05 + r() * 0.12})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, TAU); g.fill(); }
});
/** the padded acoustic wall: quilted diamond tufting in deep plum, buttons, a soft sheen (tile 1.2 x 1.2 m) */
const padTex = () => ctex("nsHqPad", 512, 512, (g, r) => {
  g.fillStyle = "#5a3450"; g.fillRect(0, 0, 512, 512);
  const n = 4, s = 512 / n;
  for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = j * s * 0.5 + s / 4;
    const gr = g.createRadialGradient(cx - s * 0.1, cy - s * 0.12, 4, cx, cy, s * 0.62); gr.addColorStop(0, "#82507a"); gr.addColorStop(0.6, "#64395c"); gr.addColorStop(1, "#46243e");
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - s * 0.5); g.lineTo(cx + s * 0.5, cy); g.lineTo(cx, cy + s * 0.5); g.lineTo(cx - s * 0.5, cy); g.closePath(); g.fill();
    g.strokeStyle = "rgba(30,12,28,0.7)"; g.lineWidth = 3; g.stroke();
  }
  for (let j = -1; j <= n * 2; j++) for (let i = -1; i <= n; i++) {
    const cx = i * s + (j % 2 ? 0 : s / 2), cy = (j * s) / 2 - s / 4;
    g.fillStyle = "#2a1426"; g.beginPath(); g.arc(cx, cy, 7, 0, TAU); g.fill(); g.fillStyle = "#c89ab8"; g.beginPath(); g.arc(cx - 2, cy - 2, 2.5, 0, TAU); g.fill();
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,220,255" : "20,0,20"},${r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** a film REEL face (spokes, holes, a coil of film) */
const reelTex = (tone: string) => ctex("nsHqReel" + tone, 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#3a2a22"; g.beginPath(); g.arc(128, 128, 104, 0, TAU); g.fill();                               // the film coil
  for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(160,110,70,${0.15 + 0.05 * (k % 3)})`; g.lineWidth = 2; g.beginPath(); g.arc(128, 128, 50 + k * 6, 0, TAU); g.stroke(); }
  g.fillStyle = tone; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(128, 128, 122, 0, TAU); g.arc(128, 128, 108, 0, TAU, true); g.fill(); g.stroke();
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; g.save(); g.translate(128, 128); g.rotate(a); g.fillStyle = tone; g.fillRect(-9, 30, 18, 82); g.strokeRect(-9, 30, 18, 82); g.restore(); }
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; g.fillStyle = "rgba(0,0,0,0)"; g.beginPath(); g.arc(128 + Math.cos(a) * 70, 128 + Math.sin(a) * 70, 22, 0, TAU); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  g.fillStyle = tone; g.beginPath(); g.arc(128, 128, 34, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 9, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(98, 98, 18, 0, TAU); g.fill();
});
/** a strip of FILM (sprockets, little frames of park pictures) */
const filmTex = () => ctex("nsHqFilm", 64, 512, (g, r) => {
  g.fillStyle = "#2a2024"; g.fillRect(0, 0, 64, 512);
  for (let y = 4; y < 512; y += 16) { g.fillStyle = "#e8dcc8"; g.fillRect(4, y, 8, 8); g.fillRect(52, y, 8, 8); }
  const pics = ["#8ac8f0", "#f0c070", "#a0d880", "#f0a0a0"];
  for (let k = 0; k < 8; k++) {
    const y = k * 64 + 6; g.fillStyle = pics[k % 4]; g.fillRect(16, y, 32, 52);
    g.fillStyle = "#5aa83c"; g.fillRect(16, y + 34, 32, 18);
    g.fillStyle = "#f6b4a2"; g.beginPath(); g.arc(32 + (r() - 0.5) * 8, y + 46, 7, 0, TAU); g.fill();   // a tiny nose in every frame
  }
});
/** a film CAN lid (silver, a coloured tape label) */
const canTex = (tape: string) => ctex("nsHqCan" + tape, 128, 128, (g) => {
  const gr = g.createRadialGradient(50, 46, 4, 64, 64, 64); gr.addColorStop(0, "#f2f2f6"); gr.addColorStop(0.7, "#b8bcc8"); gr.addColorStop(1, "#7a7e8c");
  g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 62, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.strokeStyle = "rgba(60,60,80,0.5)"; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 50, 0, TAU); g.stroke();
  g.fillStyle = tape; g.fillRect(20, 54, 88, 20); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(20, 54, 88, 20);
});
/** the pin-board: cork with pinned frame cut-outs (pictures, no text) */
const corkTex = () => ctex("nsHqCork", 512, 384, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,70,30" : "240,200,150"},${0.2 * r()})`; g.fillRect(r() * 512, r() * 384, 3, 3); }
  const cols = ["#8ac8f0", "#f0d070", "#a0d880", "#ffb0c0", "#c0a0f0"];
  for (let k = 0; k < 9; k++) {
    const x = 30 + (k % 3) * 160 + r() * 20, y = 24 + Math.floor(k / 3) * 118 + r() * 10, a = (r() - 0.5) * 0.2;
    g.save(); g.translate(x + 60, y + 44); g.rotate(a);
    g.fillStyle = "#fffaf0"; g.fillRect(-62, -46, 124, 92); g.fillStyle = cols[k % 5]; g.fillRect(-54, -38, 108, 62);
    g.fillStyle = "#5aa83c"; g.fillRect(-54, 6, 108, 18); g.fillStyle = "#f6b4a2"; g.beginPath(); g.arc(0, 18, 12, 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-62, -46, 124, 92);
    g.fillStyle = ["#e83a3a", "#3a8ad8", "#ffd23a"][k % 3]; g.beginPath(); g.arc(0, -40, 7, 0, TAU); g.fill(); g.stroke();
    g.restore();
  }
  g.strokeStyle = "#7a4a22"; g.lineWidth = 22; g.strokeRect(0, 0, 512, 384); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(3, 3, 506, 378);
});
/** the QUIET light box (red, big letters: lit from inside) */
const quietTex = () => ctex("nsHqQuiet", 512, 192, (g) => {
  g.fillStyle = "#2a0e10"; rrect(g, 0, 0, 512, 192, 28); g.fill();
  const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, "#ff5a4a"); gr.addColorStop(1, "#d81e2a");
  g.fillStyle = gr; rrect(g, 16, 16, 480, 160, 18); g.fill();
  txt(g, "QUIET", 256, 100, 112, "#fff4e0", { weight: 900, maxW: 440 });
  g.strokeStyle = INK; g.lineWidth = 8; rrect(g, 4, 4, 504, 184, 26); g.stroke();
});
const deptTex = () => ctex("nsHqDept", 1024, 116, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 116); gr.addColorStop(0, "#f6d88a"); gr.addColorStop(1, "#d2a04a");
  g.fillStyle = gr; rrect(g, 3, 3, 1018, 110, 20); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; rrect(g, 4, 4, 1016, 108, 20); g.stroke();
  for (const x of [26, 998]) { g.fillStyle = "#8a6a28"; g.beginPath(); g.arc(x, 58, 8, 0, TAU); g.fill(); }
  txt(g, "VISION DEPT.", 512, 62, 84, "#3a1a34", { weight: 900, maxW: 900 });
});

// ---------------------------------------------------------------- the rig per look
type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; eye: C3; out: C3; desk: C3; pink: C3; em: number; quiet: number };
const RIGS: Partial<Record<Look, Rig>> = {
  // the dim, cosy cutting room: warm sconces + pendants, the eye screens' cool glow, the warm OUTPUT, a low honey sun shaft
  hq: { au: [0.3, 0.24, 0.3], ad: [0.2, 0.13, 0.08], sun: [2.4, 1.6, 0.85], lamp: [1.35, 0.92, 0.5], eye: [0.35, 0.55, 0.85], out: [0.9, 0.75, 0.55], desk: [0, 0, 0], pink: [0, 0, 0], em: 1, quiet: 1 },
  // NOSE ALERT: the room washed pink, plum shade, the practicals tinted, a hot pink beacon
  alert: { au: [0.5, 0.18, 0.36], ad: [0.3, 0.06, 0.16], sun: [1.6, 0.7, 0.8], lamp: [1.4, 0.55, 0.7], eye: [0.7, 0.35, 0.65], out: [1.2, 0.5, 0.7], desk: [0, 0, 0], pink: [2.6, 0.5, 1.4], em: 1, quiet: 1 },
  // the night shift: blue monitor glow, the sconces down to embers, ONE warm desk lamp
  night: { au: [0.1, 0.15, 0.3], ad: [0.05, 0.06, 0.12], sun: [0, 0, 0], lamp: [0.12, 0.08, 0.05], eye: [0.45, 0.75, 1.35], out: [0.7, 0.85, 1.25], desk: [2.3, 1.45, 0.65], pink: [0, 0, 0], em: 0.25, quiet: 0.35 },
};

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture = { c: W(X0, (WIN.y0 + WIN.y1) / 2, (WIN.z0 + WIN.z1) / 2), n: v3(1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw: (WIN.z1 - WIN.z0) / 2, hh: (WIN.y1 - WIN.y0) / 2, bays: 2, pier: 0.03, arch: false, cols: 2, rows: 3, bar: 0.018 };
  private sconceEm: THREE.ShaderMaterial; private pendEm: THREE.ShaderMaterial; private quietEm: THREE.ShaderMaterial; private deskEm: THREE.ShaderMaterial; private winEm: THREE.ShaderMaterial;
  private desk = new THREE.Group();
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HQ);
    const wallM = imat(S, { map: hqWallTex(), rep: [1, 1 / 3], rim: 0.04 }), floorM = imat(S, { map: hqFloorTex(), rep: [0.8, 0.8], spec: 40, specK: 0.25 });
    const padM = imat(S, { map: padTex(), rep: [1 / 1.2, 1 / 1.2], spec: 18, specK: 0.12, rim: 0.08 });
    // ---- the shell: floor, the padded front wall, the papered side + back walls (the left one holed for the window), ceiling ----
    b.add(flat(X0, FZ, X1, BZ, 0), floorM);
    b.add(wallZ(X0, X1, 0, CEIL, FZ), padM);
    b.add(wallZ(X0, X1, 0, CEIL, BZ), wallM);
    b.add(wallX(X0, FZ, BZ, 0, CEIL, [[WIN.z0, WIN.z1, WIN.y0, WIN.y1]]), wallM);
    b.add(wallX(X1, FZ, BZ, 0, CEIL), wallM);
    b.add(flat(X0, FZ, X1, BZ, CEIL), P.cut, undefined, "#ffb8c8");
    for (let i = 0; i < 16; i++) c.add(new THREE.SphereGeometry(0.34 + (i % 3) * 0.06, 14, 8, 0, TAU, 0, Math.PI / 2), P.paint, TRS(-3.2 + (i % 8) * 0.9, CEIL + 0.02, -2.6 + Math.floor(i / 8) * 1.6 + ((i * 37) % 5) * 0.12, 0, Math.PI, 0, [1.3, 0.45, 1.1]), "#f4a8b8");   // brain folds bulging down
    for (let i = 0; i < 9; i++) c.add(new THREE.CapsuleGeometry(0.09, 1.2, 4, 10), P.paint, TRS(-3.2 + i * 0.8, CEIL - 0.03, FZ + 0.3, 0.3 * Math.sin(i), 0, Math.PI / 2), "#e88aa0");          // a fold ridge along the front
    // the honey wood frame grid over the padded wall (panel battens), skipping the screens' keep-outs
    const wood = P.wood, keep = (x: number, y: number, pad = 0.06) => SCREEN_KEEP.some(([sx, sy, sr]) => Math.hypot(x - sx, y - sy) < sr + pad);
    for (const x of [-3.0, -2.4, -1.8, 1.8, 2.4, 3.0]) c.box(wood, x - 0.025, 0, FZ, x + 0.025, CEIL, FZ + 0.035, "#b8824a");
    for (const y of [1.2, 2.4, 3.6, 4.8]) for (let x = X0; x < X1 - 0.05; x += 0.1) if (!keep(x, y, 0.12)) c.box(wood, x, y - 0.025, FZ, x + 0.1, y + 0.025, FZ + 0.035, "#b8824a");
    c.box(wood, X0, 0, FZ, X1, 0.14, FZ + 0.05, "#7a4a22");                                                                // skirting
    c.box(wood, X0, CEIL - 0.1, FZ, X1, CEIL, FZ + 0.06, "#7a4a22");                                                       // cornice
    // ---- "VISION DEPT." (big, high, centred: above the watermark band) ----
    c.add(new THREE.PlaneGeometry(2.4, 0.27), imat(S, { map: deptTex(), self: [0.3, 0.27, 0.22], rim: 0.04, cut: true }), TRS(0, 5.17, FZ + 0.045));
    // ---- the two warm brass SCONCES beside the OUTPUT screen (shades glow) ----
    this.sconceEm = imat(S, { em: [1.6, 1.0, 0.5] });
    for (const sx of [-1.55, 1.55]) {
      c.cyl(P.brass, 0.06, 0.06, 0.03, 16, TRS(sx, 2.45, FZ + 0.015, 0, Math.PI / 2), "#e8b84a");
      c.rod(P.brass, v3(sx, 2.45, FZ + 0.03), v3(sx, 2.5, FZ + 0.17), 0.014, 6, "#e8b84a");
      c.lathe(this.sconceEm, [[0.001, 0.13], [0.06, 0.13], [0.1, 0.0], [0.001, 0.0]], TRS(sx, 2.5, FZ + 0.2), 18, "#ffffff");
      c.lathe(P.paint, [[0.06, 0.135], [0.101, -0.005], [0.105, -0.005], [0.064, 0.135]], TRS(sx, 2.5, FZ + 0.2), 18, "#7a2a3a");
    }
    // ---- the CREDENZA under the OUTPUT screen (film cans, a reel, a kettle + two mugs) ----
    {
      const x0 = -1.05, x1 = 1.05, z0 = FZ + 0.02, z1 = FZ + 0.5, h = 0.78;
      c.rbox(P.wood, x1 - x0, h - 0.08, z1 - z0, 0.03, TRS(0, 0.08 + (h - 0.08) / 2, (z0 + z1) / 2), "#b87a44");
      c.rbox(P.wood, x1 - x0 + 0.06, 0.05, z1 - z0 + 0.05, 0.015, TRS(0, h + 0.02, (z0 + z1) / 2), "#8a5430");
      for (let i = 0; i < 4; i++) { const cx = x0 + 0.26 + i * 0.51; c.rbox(P.wood, 0.46, h - 0.22, 0.02, 0.012, TRS(cx, 0.08 + (h - 0.08) / 2, z1 + 0.005), "#c88a52"); c.sph(P.brass, TRS(cx + (i % 2 ? -0.17 : 0.17), 0.45, z1 + 0.025, 0, 0, 0, 0.022), 8, "#f0c860"); }
      for (const lx of [x0 + 0.06, x1 - 0.06]) for (const lz of [z0 + 0.06, z1 - 0.06]) c.cyl(P.wood, 0.025, 0.018, 0.08, 8, TRS(lx, 0.04, lz), "#6a3c1a");
      const canM = (t: string) => imat(S, { map: canTex(t), spec: 60, specK: 0.6 });
      const top = h + 0.045;
      [[-0.78, 0, "#e8503a"], [-0.78, 1, "#3a8ad8"], [-0.78, 2, "#ffd23a"], [-0.5, 0, "#58c07a"], [-0.5, 1, "#e8503a"]].forEach(([x, k, t]) => {
        c.cyl(P.metal, 0.17, 0.17, 0.055, 24, TRS(x as number, top + 0.03 + (k as number) * 0.06, FZ + 0.27), "#b8bcc8");
        c.add(new THREE.CircleGeometry(0.17, 24), canM(t as string), TRS(x as number, top + 0.058 + (k as number) * 0.06, FZ + 0.27, 0, -Math.PI / 2));
      });
      c.add(new THREE.CircleGeometry(0.2, 32), imat(S, { map: reelTex("#c8cdd8"), spec: 60, specK: 0.5, cut: true }), TRS(-0.12, top + 0.2, FZ + 0.18, 0, -0.12));   // a reel leaning on the wall
      // the kettle + two mugs (right end)
      c.lathe(P.metal, [[0.001, 0], [0.1, 0], [0.11, 0.06], [0.1, 0.15], [0.06, 0.2], [0.02, 0.21], [0.001, 0.21]], TRS(0.68, top, FZ + 0.27), 20, "#e8e2d8");
      c.torus(P.paint, 0.07, 0.012, TRS(0.68, top + 0.2, FZ + 0.27, Math.PI / 2, 0, 0), "#3a2a2a", Math.PI);
      c.rod(P.metal, v3(0.78, top + 0.08, FZ + 0.27), v3(0.86, top + 0.16, FZ + 0.27), 0.016, 6, "#e8e2d8");
      for (const [mx, col] of [[0.38, "#e8503a"], [0.9, "#3a8ad8"]] as [number, string][]) { c.cyl(P.paint, 0.045, 0.04, 0.1, 14, TRS(mx, top + 0.05, FZ + 0.33), col); c.torus(P.paint, 0.025, 0.008, TRS(mx + 0.05, top + 0.05, FZ + 0.33), col); }
    }
    // ---- tall SHELVES both sides of the screens: stacked film cans + reels ----
    for (const s of [-1, 1]) {
      const xa = s * 1.62, xb = s * 3.4, xl = Math.min(xa, xb), xr = Math.max(xa, xb), z0 = FZ + 0.02, z1 = FZ + 0.42;
      for (const x of [xl, xr]) c.box(P.wood, x - 0.03, 0, z0, x + 0.03, 3.0, z1, "#8a5430");
      for (let k = 0; k < 5; k++) c.box(P.wood, xl, 0.12 + k * 0.68, z0, xr, 0.16 + k * 0.68, z1, "#a86e3c");
      for (let k = 0; k < 4; k++) {
        const y = 0.16 + k * 0.68;
        for (let i = 0; i < 6; i++) {
          const x = xl + 0.2 + i * 0.29, kind = (i * 3 + k * 5 + (s > 0 ? 1 : 0)) % 4;
          if (kind === 0) for (let n = 0; n < 3; n++) c.cyl(P.metal, 0.13, 0.13, 0.05, 20, TRS(x, y + 0.03 + n * 0.055, z0 + 0.2), ["#b8bcc8", "#c8b888", "#a8b0c0"][n]);
          else if (kind === 1) c.cyl(P.metal, 0.12, 0.12, 0.05, 20, TRS(x, y + 0.13, z0 + 0.2, 0, Math.PI / 2), "#c0c4cc");
          else if (kind === 2) { c.rbox(P.paint, 0.2, 0.42, 0.26, 0.02, TRS(x, y + 0.21, z0 + 0.2), ["#3a6a9a", "#9a3a3a", "#4a7a4a", "#c89a3a"][(i + k) % 4]); c.box(P.paint, x - 0.07, y + 0.3, z0 + 0.33, x + 0.07, y + 0.36, z0 + 0.335, "#fbf3e0"); }
        }
      }
    }
    // ---- big film REELS mounted high on the left flank; FILM strips on a peg line; the QUIET box + a pin-board on the right ----
    {
      const reelM = (t: string) => imat(S, { map: reelTex(t), spec: 60, specK: 0.5, rim: 0.1, cut: true });
      for (const [x, y, rr, t] of [[-2.05, 3.85, 0.42, "#c8cdd8"], [-2.95, 3.6, 0.34, "#e0b060"], [-2.6, 4.55, 0.26, "#c8cdd8"]] as [number, number, number, string][]) {
        c.add(new THREE.CircleGeometry(rr, 40), reelM(t), TRS(x, y, FZ + 0.06));
        c.cyl(P.brass, 0.04, 0.04, 0.06, 10, TRS(x, y, FZ + 0.04, 0, Math.PI / 2), "#e8b84a");
      }
      const film = imat(S, { map: filmTex(), rim: 0.05, spec: 50, specK: 0.4 });
      for (const s of [-1, 1]) {
        const xa = s * 1.75, xb = s * 3.45, y = 3.25;
        c.rod(P.paint, v3(xa, y, FZ + 0.22), v3(xb, y, FZ + 0.22), 0.006, 4, "#e8e0c8");
        for (let i = 0; i < 6; i++) {
          const x = xa + ((xb - xa) * (i + 0.5)) / 6, L = 0.45 + 0.25 * ((i * 7 + (s > 0 ? 3 : 0)) % 3) / 2;
          if (s < 0 && x > -2.5 && x < -1.6) continue;                                                          // the big reels' area
          c.add(new THREE.PlaneGeometry(0.06, L), film, TRS(x, y - L / 2 - 0.02, FZ + 0.21, 0, 0, 0.05 * Math.sin(i * 2.1)));
          c.box(P.wood, x - 0.012, y - 0.05, FZ + 0.2, x + 0.012, y + 0.04, FZ + 0.235, ["#e8503a", "#58c07a", "#3a8ad8", "#ffd23a"][i % 4]);
        }
      }
      this.quietEm = imat(S, { map: quietTex(), emap: true, em: [1.2, 1.2, 1.2] });
      c.rbox(P.metal, 0.82, 0.32, 0.1, 0.03, TRS(2.25, 4.45, FZ + 0.05), "#3a2a2a");
      c.add(new THREE.PlaneGeometry(0.76, 0.285), this.quietEm, TRS(2.25, 4.45, FZ + 0.105));
      c.add(new THREE.PlaneGeometry(1.0, 0.75), imat(S, { map: corkTex(), rim: 0.04 }), TRS(2.55, 3.85 - 0.02, FZ + 0.04));
    }
    // ---- the left-wall WINDOW (the low sun's way in): a honey frame, glazing bars, a warm sky glow behind ----
    {
      const x = X0, t = 0.06, { z0, z1, y0, y1 } = WIN;
      c.box(P.wood, x - 0.06, y0 - t, z0 - t, x + 0.07, y0, z1 + t, "#c8923a"); c.box(P.wood, x - 0.06, y1, z0 - t, x + 0.07, y1 + t, z1 + t, "#c8923a");
      c.box(P.wood, x - 0.06, y0, z0 - t, x + 0.07, y1, z0, "#c8923a"); c.box(P.wood, x - 0.06, y0, z1, x + 0.07, y1, z1 + t, "#c8923a");
      c.box(P.wood, x - 0.03, y0, (z0 + z1) / 2 - 0.02, x + 0.04, y1, (z0 + z1) / 2 + 0.02, "#c8923a");
      for (const y of [y0 + (y1 - y0) / 3, y0 + (2 * (y1 - y0)) / 3]) c.box(P.wood, x - 0.03, y - 0.015, z0, x + 0.04, y + 0.015, z1, "#c8923a");
      this.winEm = imat(S, { em: [1.4, 0.95, 0.6] });
      b.add(new THREE.PlaneGeometry(z1 - z0 + 0.4, y1 - y0 + 0.4), this.winEm, TRS(x - 0.35, (y0 + y1) / 2, (z0 + z1) / 2, Math.PI / 2));
    }
    // ---- the cosy corner (right, nearer the cameras): an ARMCHAIR + a standard lamp; a bin of offcuts (left) ----
    {
      const ax = 2.75, az = 0.2;
      c.rbox(P.cloth, 0.95, 0.42, 0.85, 0.12, TRS(ax, 0.32, az, -0.5), "#c8503a");
      c.rbox(P.cloth, 0.95, 0.75, 0.22, 0.1, TRS(ax + 0.2, 0.75, az + 0.35, -0.5), "#b8442f");
      for (const s of [-1, 1]) c.rbox(P.cloth, 0.2, 0.52, 0.85, 0.08, TRS(ax + s * 0.4 * Math.cos(0.5), 0.5, az - s * 0.4 * Math.sin(0.5) * -1, -0.5), "#b8442f");
      c.rbox(P.cloth, 0.62, 0.12, 0.6, 0.05, TRS(ax - 0.03, 0.58, az - 0.05, -0.5), "#e8c86a");
      c.cyl(P.brass, 0.15, 0.17, 0.03, 16, TRS(3.25, 0.015, 1.0), "#c8923a"); c.rod(P.brass, v3(3.25, 0, 1.0), v3(3.25, 1.55, 1.0), 0.016, 6, "#c8923a");
      c.lathe(P.cloth, [[0.12, 0.3], [0.22, 0], [0.225, 0], [0.125, 0.3]], TRS(3.25, 1.5, 1.0), 18, "#f2dca8");
      c.cyl(P.metal, 0.2, 0.17, 0.45, 18, TRS(-2.85, 0.225, -1.2), "#6a7a82", true);
      for (let i = 0; i < 7; i++) c.add(new THREE.PlaneGeometry(0.05, 0.4), imat(S, { map: filmTex(), rim: 0.05 }), TRS(-2.85 + 0.12 * Math.cos(i * 0.9), 0.52, -1.2 + 0.12 * Math.sin(i * 0.9), i * 0.9, 0.3 * Math.sin(i), 0.35 * Math.cos(i * 1.7)));
    }
    // ---- the RUG under the editor's area (a braided oval) ----
    for (const [rr, col, dy] of [[1.0, "#7a3a5a", 0.004], [0.92, "#e8c86a", 0.006], [0.84, "#8a4a6a", 0.008], [0.5, "#e8c86a", 0.01], [0.44, "#7a3a5a", 0.012]] as [number, string, number][])
      c.add(new THREE.CircleGeometry(rr, 48), P.cloth, TRS(0.1, dy, -1.25, 0, -Math.PI / 2, 0, [1.75, 1.05, 1]), col);
    // ---- two green pendant shades high at the sides (outside the camera space) ----
    this.pendEm = imat(S, { em: [2.0, 1.5, 0.8] });
    for (const sx of [-2.4, 2.4]) {
      c.rod(P.metal, v3(sx, CEIL, -1.8), v3(sx, 4.62, -1.8), 0.006, 4, "#3a3a42");
      c.lathe(P.paint, [[0.001, 0.2], [0.06, 0.2], [0.2, 0.02], [0.22, 0], [0.2, 0.01], [0.001, 0.18]], TRS(sx, 4.42, -1.8), 20, "#2f7a52");
      c.sph(this.pendEm, TRS(sx, 4.43, -1.8, 0, 0, 0, 0.06), 10);
    }
    // ---- the night DESK LAMP (an anglepoise on a weighted stand, left of the splicer: shot 7 only) ----
    {
      this.deskEm = imat(S, { em: [2.6, 1.8, 0.9] });
      const d = new Bat(), [lx, ly, lz] = DESKLAMP_L, base = v3(lx - 0.25, 0, lz - 0.15), elbow = v3(lx - 0.32, 1.25, lz - 0.2), head = v3(lx, ly + 0.12, lz);
      d.cyl(P.metal, 0.16, 0.18, 0.05, 18, TRS(base.x, 0.025, base.z), "#2a3a32");
      d.rod(P.metal, v3(base.x, 0.05, base.z), elbow, 0.016, 6, "#3a5a48"); d.rod(P.metal, elbow, head, 0.014, 6, "#3a5a48");
      d.sph(P.brass, TRS(elbow.x, elbow.y, elbow.z, 0, 0, 0, 0.03), 8, "#e8b84a");
      const hm = new THREE.Matrix4().lookAt(head, v3(lx + 0.2, 0.9, lz + 0.25), v3(0, 1, 0)).setPosition(head);
      d.add(new THREE.LatheGeometry([[0.001, 0.14], [0.04, 0.14], [0.13, 0], [0.135, -0.005]].map(([a, bb]) => new THREE.Vector2(a, bb)), 18).rotateX(-Math.PI / 2), P.paint, hm, "#2f7a52");
      d.add(new THREE.SphereGeometry(0.045, 10, 8).translate(0, 0, -0.03), this.deskEm, hm, "#ffffff");
      d.build(this.desk, true); G.add(this.desk);
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.hq) as Rig, sun = worldSun(id), sp = spliceAt(id, t);
    this.desk.visible = id === 7;
    // the OUTPUT spill follows the blackouts (a 2-frame ease so a 3-frame blackout still reads as a step, never a strobe)
    const outK = 1 - 0.85 * sp.black;
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.25; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, this.ap); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...HQ);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, FZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, BZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.55; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
    // the pink beacon (alert): a light circling high over the screens (one turn per ~1.1 s: never a strobe)
    const ba = t * 5.6, pinkP = W(0.9 * Math.cos(ba), 4.95, FZ + 0.9 + 0.6 * Math.sin(ba));
    const L: LDef[] = [
      { p: W(-1.55, 2.5, FZ + 0.32), c: k3(rg.lamp, 0.55), r: 1.5 },                       // the sconces
      { p: W(1.55, 2.5, FZ + 0.32), c: k3(rg.lamp, 0.55), r: 1.5 },
      { p: W(LEYE_L[0], LEYE_L[1], FZ + 0.55), c: rg.eye, r: 1.6 },                        // the eye screens' cool glow
      { p: W(REYE_L[0], REYE_L[1], FZ + 0.55), c: rg.eye, r: 1.6 },
      { p: W(OUT_L[0], OUT_L[1], FZ + 0.7), c: k3(rg.out, outK), r: 2.2 },                 // the OUTPUT's glow (dips on every blackout)
      { p: W(-2.4, 4.3, -1.8), c: k3(rg.lamp, 0.8), r: 2.4 },                              // the pendants
      { p: W(2.4, 4.3, -1.8), c: k3(rg.lamp, 0.8), r: 2.4 },
      { p: W(0.2, 2.6, 3.4), c: k3(rg.eye, 0.35), r: 4.5 },                                // a soft cool fill from the camera side
      { p: W(DESKLAMP_L[0] + 0.15, DESKLAMP_L[1] - 0.25, DESKLAMP_L[2] + 0.2), c: id === 7 ? rg.desk : [0, 0, 0], r: 1.5 },   // the night desk lamp
      { p: pinkP, c: rg.pink, r: 3.2 },                                                     // the NOSE-ALERT beacon
      { p: W(0.1, 0.35, -1.3), c: k3(rg.lamp, 0.25), r: 1.4 },                             // warm bounce off the rug
      { p: W(3.25, 1.45, 1.0), c: k3(rg.lamp, 0.5), r: 1.3 },                              // the standard lamp by the armchair
    ];
    setLights(S, L, rg.au, rg.ad);
    const em = rg.em;
    (this.sconceEm.uniforms.uEm.value as THREE.Vector3).set(1.7 * em, 1.05 * em, 0.5 * em);
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.0 * em, 1.5 * em, 0.8 * em);
    const q = rg.quiet; (this.quietEm.uniforms.uEm.value as THREE.Vector3).set(0.35 + 0.95 * q, 0.35 + 0.95 * q, 0.35 + 0.95 * q);
    (this.deskEm.uniforms.uEm.value as THREE.Vector3).set(2.6, 1.8, 0.9);
    const sk = Math.max(rg.sun[0], rg.sun[1], rg.sun[2]) / 2.4;
    (this.winEm.uniforms.uEm.value as THREE.Vector3).set(0.2 + 1.3 * sk, 0.22 + 0.8 * sk, 0.35 + 0.3 * sk);
  }
}
