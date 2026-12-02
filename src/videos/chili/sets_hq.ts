// OWNER: agent a (sets). BRAIN HQ: THE HEAT DESK (local to HQ, sets_layout HQD; shot 3 "hq" -> "alarm" 238-248). Nose's final
// editing suite (src/videos/nose/sets_hq.ts: sage neuron-sprig wallpaper over honey wainscot, dusty boards, the pink brain-fold
// ceiling, its own sets_kit imat light rig) re-dressed as the brain's cosy old HEAT + PAIN SECURITY DESK:
//   FRONT WALL (z HQ_FRONT, every camera looks at it): a dark plum PADDED wall (quilted, buttoned) in honey battens that frames
//     interior's round ALARM screen (its disc + bezel CLEAR: SCREEN_KEEP), props' FIRE box sign above it + the two sirens (CLEAR);
//     LEFT of the screen a GAUGE BOARD: round heat dials (green / amber / red zones, needles: no words) + rows of indicator
//     BULBS (green; red in the alarm); RIGHT a cork PIN-BOARD of TONGUE MAPS (pictures), a MUG RACK, a red FIRE BUCKET; two warm
//     brass SCONCES; under the screen a low CREDENZA with a KETTLE + mugs. The top-left of the C3wide frame (the watermark
//     corner: x < -0.2, y > 4.0 on the wall) holds nothing but the plain padded wall.
//   SIDE WALLS: wallpaper + wainscot; a coiled FIRE HOSE on its reel (right), a COAT STAND with a security cap + a hi-vis vest.
//   CEILING: the pink brain folds; two green pendant shades.
// Own light rig (sets_kit imat) per look: hq (warm dim practicals + the screen's glow), alarm (a RED wash, the sconces tinted,
// two red lights sweeping round from the sirens: >= 6 frames per sweep). HQD's camera space EMPTY; the officer's floor clear.
import * as THREE from "three";
import { HQ, Look, ALARM_L, ALARM_D, FIRESIGN_L, SIREN_L, hqAt } from "./story";
import { ctex } from "../bridge/paint";
import { HQD, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = HQD, FZ = D.front, BZ = D.backZ, X0 = -D.halfW, X1 = D.halfW, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(HQ[0] + x, HQ[1] + y, HQ[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** the keep-outs on the front wall: the ALARM screen + bezel disc [x, y, r], the FIRE sign box, the sirens */
export const SCREEN_KEEP: [number, number, number][] = [[ALARM_L[0], ALARM_L[1], ALARM_D * 0.66], ...SIREN_L.map((s) => [s[0], s[1], 0.42] as [number, number, number])];
const SIGN_KEEP = { x0: FIRESIGN_L[0] - 1.0, x1: FIRESIGN_L[0] + 1.0, y0: FIRESIGN_L[1] - 0.42, y1: FIRESIGN_L[1] + 0.42 };
const kept = (x: number, y: number, pad = 0) => SCREEN_KEEP.some(([sx, sy, sr]) => Math.hypot(x - sx, y - sy) < sr + pad) || (x > SIGN_KEEP.x0 - pad && x < SIGN_KEEP.x1 + pad && y > SIGN_KEEP.y0 - pad && y < SIGN_KEEP.y1 + pad);

// ---------------------------------------------------------------- textures
const hqWallTex = () => ctex("chHqWall", 512, 1536, (g, r) => {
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
const hqFloorTex = () => ctex("chHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c08a54", "#b47e4a", "#c99460", "#ad7644"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512);
    const yj = r() * 512; g.fillRect(i * w, yj, w, 3);
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.05 + r() * 0.12})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, TAU); g.fill(); }
});
/** the padded wall: quilted diamond tufting in deep plum, buttons, a soft sheen (tile 1.2 x 1.2 m) */
const padTex = () => ctex("chHqPad", 512, 512, (g, r) => {
  g.fillStyle = "#4e2a46"; g.fillRect(0, 0, 512, 512);
  const n = 4, s = 512 / n;
  for (let j = -1; j <= n * 2; j++) for (let i = -1; i <= n; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = (j * s) / 2;
    const gr = g.createRadialGradient(cx - s * 0.1, cy - s * 0.12, 4, cx, cy, s * 0.62); gr.addColorStop(0, "#7a4672"); gr.addColorStop(0.6, "#5a3254"); gr.addColorStop(1, "#3e1e38");
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - s * 0.5); g.lineTo(cx + s * 0.5, cy); g.lineTo(cx, cy + s * 0.5); g.lineTo(cx - s * 0.5, cy); g.closePath(); g.fill();
    g.strokeStyle = "rgba(30,12,28,0.7)"; g.lineWidth = 3; g.stroke();
  }
  for (let j = -1; j <= n * 2; j++) for (let i = -1; i <= n; i++) {
    const cx = i * s + (j % 2 ? 0 : s / 2), cy = (j * s) / 2;
    g.fillStyle = "#24101e"; g.beginPath(); g.arc(cx, cy, 7, 0, TAU); g.fill(); g.fillStyle = "#c89ab8"; g.beginPath(); g.arc(cx - 2, cy - 2, 2.5, 0, TAU); g.fill();
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,220,255" : "20,0,20"},${r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** a round HEAT DIAL (no words): brass rim, cream face, green / amber / red zones, ticks, a little flame + snowflake icon */
const dialTex = (k: number) => ctex("chHqDial" + k, 256, 256, (g) => {
  g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(128, 128, 106, 0, TAU); g.fill(); g.lineWidth = 3; g.stroke();
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 16;
  for (const [u0, u1, c] of [[0, 0.5, "#3cae5a"], [0.5, 0.75, "#f0b83a"], [0.75, 1, "#d42a2a"]] as [number, number, string][]) { g.strokeStyle = c; g.beginPath(); g.arc(128, 128, 80, a0 + (a1 - a0) * u0, a0 + (a1 - a0) * u1); g.stroke(); }
  for (let i = 0; i <= 16; i++) { const a = a0 + ((a1 - a0) * i) / 16; g.strokeStyle = INK; g.lineWidth = i % 4 ? 2 : 4; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102); g.stroke(); }
  g.fillStyle = "#d42a2a"; g.beginPath(); g.moveTo(160, 186); g.quadraticCurveTo(146, 168, 160, 150); g.quadraticCurveTo(176, 168, 160, 186); g.fill();   // a little flame
  g.strokeStyle = "#3a8ad8"; g.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3; g.beginPath(); g.moveTo(96 - 12 * Math.cos(a), 168 - 12 * Math.sin(a)); g.lineTo(96 + 12 * Math.cos(a), 168 + 12 * Math.sin(a)); g.stroke(); }
  const na = a0 + (a1 - a0) * k;
  g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 78, 128 + Math.sin(na) * 78); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.ellipse(96, 80, 36, 16, -0.6, 0, TAU); g.fill();
});
/** the pin-board: cork with pinned TONGUE MAPS (a tongue outline, coloured zones, little alarm dots: pictures only) */
const corkTex = () => ctex("chHqCork", 512, 512, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,70,30" : "240,200,150"},${0.2 * r()})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
  const map = (x: number, y: number, w: number, h: number, a: number, alt: number) => {
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = "#fffaf0"; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h);
    g.fillStyle = "#f08a98"; g.beginPath(); g.moveTo(-w * 0.3, -h * 0.38); g.lineTo(w * 0.3, -h * 0.38); g.quadraticCurveTo(w * 0.36, h * 0.2, 0, h * 0.4); g.quadraticCurveTo(-w * 0.36, h * 0.2, -w * 0.3, -h * 0.38); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "#c85a74"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -h * 0.34); g.lineTo(0, h * 0.3); g.stroke();
    for (let k = 0; k < 7; k++) { g.fillStyle = (k + alt) % 3 ? "#3cae5a" : "#d42a2a"; g.beginPath(); g.arc((r() - 0.5) * w * 0.4, (r() - 0.6) * h * 0.5, 4.5, 0, TAU); g.fill(); }
    g.fillStyle = ["#e83a3a", "#3a8ad8", "#ffd23a"][alt % 3]; g.beginPath(); g.arc(0, -h / 2 + 8, 7, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    g.restore();
  };
  map(140, 150, 180, 220, -0.06, 0); map(370, 140, 160, 200, 0.08, 1); map(150, 390, 160, 190, 0.05, 2); map(372, 380, 180, 210, -0.05, 4);
  g.strokeStyle = "#7a4a22"; g.lineWidth = 22; g.strokeRect(0, 0, 512, 512); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(3, 3, 506, 506);
});

// ---------------------------------------------------------------- the rig per look
type Rig = { au: C3; ad: C3; lamp: C3; scr: C3; red: C3; bulb: C3; bulbRed: C3; em: number };
const RIGS: Partial<Record<Look, Rig>> = {
  // the dim, cosy heat desk: warm sconces + pendants, the ALARM screen's warm-red glow (it shows the tongue alarm going off)
  hq: { au: [0.3, 0.22, 0.28], ad: [0.2, 0.12, 0.08], lamp: [1.35, 0.92, 0.5], scr: [1.0, 0.45, 0.35], red: [0, 0, 0], bulb: [0.25, 1.6, 0.45], bulbRed: [0.6, 0.08, 0.06], em: 1 },
  // RED ALARM: the room washed red, maroon shade, the practicals tinted, two red beams sweeping from the sirens
  alarm: { au: [0.62, 0.14, 0.16], ad: [0.36, 0.05, 0.07], lamp: [1.5, 0.55, 0.42], scr: [1.6, 0.35, 0.25], red: [3.0, 0.35, 0.25], bulb: [0.25, 0.4, 0.2], bulbRed: [2.4, 0.25, 0.15], em: 1 },
};

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  private sconceEm: THREE.ShaderMaterial; private pendEm: THREE.ShaderMaterial; private bulbG: THREE.ShaderMaterial; private bulbR: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HQ);
    const wallM = imat(S, { map: hqWallTex(), rep: [1, 1 / 3], rim: 0.04 }), floorM = imat(S, { map: hqFloorTex(), rep: [0.8, 0.8], spec: 40, specK: 0.25 });
    const padM = imat(S, { map: padTex(), rep: [1 / 1.2, 1 / 1.2], spec: 18, specK: 0.12, rim: 0.08 });
    // ---- the shell ----
    b.add(flat(X0, FZ, X1, BZ, 0), floorM);
    b.add(wallZ(X0, X1, 0, CEIL, FZ), padM);
    b.add(wallZ(X0, X1, 0, CEIL, BZ), wallM);
    b.add(wallX(X0, FZ, BZ, 0, CEIL), wallM);
    b.add(wallX(X1, FZ, BZ, 0, CEIL), wallM);
    b.add(flat(X0, FZ, X1, BZ, CEIL), P.cut, undefined, "#ffb8c8");
    for (let i = 0; i < 16; i++) c.add(new THREE.SphereGeometry(0.34 + (i % 3) * 0.06, 14, 8, 0, TAU, 0, Math.PI / 2), P.paint, TRS(-3.2 + (i % 8) * 0.9, CEIL + 0.02, -2.6 + Math.floor(i / 8) * 1.6 + ((i * 37) % 5) * 0.12, 0, Math.PI, 0, [1.3, 0.45, 1.1]), "#f4a8b8");
    for (let i = 0; i < 9; i++) c.add(new THREE.CapsuleGeometry(0.09, 1.2, 4, 10), P.paint, TRS(-3.2 + i * 0.8, CEIL - 0.03, FZ + 0.3, 0.3 * Math.sin(i), 0, Math.PI / 2), "#e88aa0");
    // the honey batten grid over the padded wall, skipping the keep-outs
    const wood = P.wood;
    for (const x of [-3.0, -2.4, -1.8, 1.8, 2.4, 3.0]) for (let y = 0; y < CEIL - 0.1; y += 0.1) if (!kept(x, y + 0.05, 0.08)) c.box(wood, x - 0.025, y, FZ, x + 0.025, y + 0.1, FZ + 0.035, "#b8824a");
    for (const y of [1.2, 4.8]) for (let x = X0; x < X1 - 0.05; x += 0.1) if (!kept(x + 0.05, y, 0.12)) c.box(wood, x, y - 0.025, FZ, x + 0.1, y + 0.025, FZ + 0.035, "#b8824a");
    c.box(wood, X0, 0, FZ, X1, 0.14, FZ + 0.05, "#7a4a22");
    c.box(wood, X0, CEIL - 0.1, FZ, X1, CEIL, FZ + 0.06, "#7a4a22");
    // ---- the GAUGE BOARD (left of the screen): a dark wood board, round heat dials, rows of indicator bulbs ----
    {
      const bx0 = -2.6, bx1 = -1.06, by0 = 1.0, by1 = 3.55;
      c.rbox(P.wood, bx1 - bx0, by1 - by0, 0.06, 0.03, TRS((bx0 + bx1) / 2, (by0 + by1) / 2, FZ + 0.03), "#5a3420");
      c.rbox(P.brass, bx1 - bx0 + 0.06, by1 - by0 + 0.06, 0.03, 0.02, TRS((bx0 + bx1) / 2, (by0 + by1) / 2, FZ + 0.01), "#c8923a");
      const dials: [number, number, number, number][] = [[-1.3, 3.2, 0.19, 0.3], [-1.3, 2.62, 0.17, 0.55], [-1.3, 2.08, 0.19, 0.4], [-1.78, 2.9, 0.22, 0.62], [-1.78, 2.3, 0.16, 0.25], [-2.3, 3.15, 0.2, 0.45], [-2.3, 2.55, 0.17, 0.7], [-2.26, 1.98, 0.2, 0.35]];
      dials.forEach(([x, y, rr, k], i) => {
        c.cyl(P.brass, rr * 1.02, rr * 1.06, 0.06, 28, TRS(x, y, FZ + 0.09, 0, Math.PI / 2), "#d8a83a");
        c.add(new THREE.CircleGeometry(rr, 36), imat(S, { map: dialTex(k), self: [0.12, 0.1, 0.08], spec: 60, specK: 0.5 }), TRS(x, y, FZ + 0.122));
        void i;
      });
      // indicator bulbs: two rows of little domes (green; they go RED in the alarm, in a wave)
      this.bulbG = imat(S, { em: [0.25, 1.6, 0.45] }); this.bulbR = imat(S, { em: [0.6, 0.08, 0.06] });
      for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {
        const x = bx0 + 0.18 + i * 0.25, y = 1.22 + row * 0.2, red = (i + row) % 3 === 0;
        c.cyl(P.metal, 0.045, 0.05, 0.03, 12, TRS(x, y, FZ + 0.075, 0, Math.PI / 2), "#3a3a42");
        c.add(new THREE.SphereGeometry(0.036, 12, 8, 0, TAU, 0, Math.PI / 2), red ? this.bulbR : this.bulbG, TRS(x, y, FZ + 0.09, 0, Math.PI / 2), "#ffffff");
      }
    }
    // ---- the right side: the PIN-BOARD of tongue maps, the MUG RACK, a red FIRE BUCKET ----
    {
      c.add(new THREE.PlaneGeometry(0.9, 0.9), imat(S, { map: corkTex(), rim: 0.04, self: [0.05, 0.04, 0.03] }), TRS(1.55, 2.72, FZ + 0.04));
      c.box(P.wood, 1.14, 1.62, FZ, 2.0, 1.68, FZ + 0.16, "#8a5430");
      for (const [mx, col] of [[1.26, "#e8503a"], [1.52, "#3a8ad8"], [1.78, "#ffd23a"]] as [number, string][]) {
        c.rod(P.wood, v3(mx, 1.62, FZ + 0.08), v3(mx, 1.56, FZ + 0.08), 0.01, 5, "#6a3c1a");
        c.cyl(P.paint, 0.05, 0.045, 0.12, 14, TRS(mx, 1.46, FZ + 0.1), col); c.torus(P.paint, 0.03, 0.009, TRS(mx + 0.055, 1.46, FZ + 0.1), col);
      }
      c.lathe(P.paint, [[0.001, 0], [0.13, 0], [0.17, 0.34], [0.18, 0.34], [0.14, 0.02], [0.001, 0.02]], TRS(1.5, 0.55, FZ + 0.22), 20, "#d82a2a");
      c.torus(P.metal, 0.17, 0.01, TRS(1.5, 0.89, FZ + 0.22, 0, Math.PI / 2, 0, [1, 1, 1]), "#8a8a92");
      c.rod(P.metal, v3(1.5, 1.25, FZ + 0.03), v3(1.5, 1.08, FZ + 0.22), 0.008, 5, "#8a8a92");
      c.cyl(P.paint, 0.16, 0.16, 0.02, 18, TRS(1.5, 0.84, FZ + 0.22), "#e8d8a8");                                     // sand in the bucket
      // the coiled FIRE HOSE on its reel (right, beside the screen column)
      const hx = 2.55, hy = 2.0;
      c.cyl(P.metal, 0.08, 0.08, 0.32, 16, TRS(hx, hy, FZ + 0.18, 0, Math.PI / 2), "#c8c8d0");
      for (const dz of [0.04, 0.32]) c.cyl(P.paint, 0.42, 0.42, 0.02, 28, TRS(hx, hy, FZ + dz, 0, Math.PI / 2), "#d82a2a");
      for (let k = 0; k < 5; k++) c.torus(P.rubber, 0.16 + k * 0.05, 0.028, TRS(hx, hy, FZ + 0.18, 0, 0, 0, [1, 1, 1]), "#e8402a");
      c.rod(P.rubber, v3(hx + 0.36, hy - 0.1, FZ + 0.18), v3(hx + 0.42, hy - 0.9, FZ + 0.22), 0.028, 8, "#e8402a");
      c.cyl(P.brass, 0.035, 0.05, 0.22, 12, TRS(hx + 0.42, hy - 1.0, FZ + 0.22), "#e8b84a");
    }
    // ---- the two warm brass SCONCES high beside the screen (out of the sign + siren keep-outs) ----
    this.sconceEm = imat(S, { em: [1.6, 1.0, 0.5] });
    for (const sx of [-1.28, 1.28]) {
      c.cyl(P.brass, 0.06, 0.06, 0.03, 16, TRS(sx, 3.42, FZ + 0.015, 0, Math.PI / 2), "#e8b84a");
      c.rod(P.brass, v3(sx, 3.42, FZ + 0.03), v3(sx, 3.47, FZ + 0.17), 0.014, 6, "#e8b84a");
      c.lathe(this.sconceEm, [[0.001, 0.13], [0.06, 0.13], [0.1, 0.0], [0.001, 0.0]], TRS(sx, 3.47, FZ + 0.2), 18, "#ffffff");
      c.lathe(P.paint, [[0.06, 0.135], [0.101, -0.005], [0.105, -0.005], [0.064, 0.135]], TRS(sx, 3.47, FZ + 0.2), 18, "#7a2a3a");
    }
    // ---- the CREDENZA under the screen (a kettle + two mugs + a first-aid tin) ----
    {
      const x0 = -0.95, x1 = 0.95, z0 = FZ + 0.02, z1 = FZ + 0.46, h = 0.72;
      c.rbox(P.wood, x1 - x0, h - 0.08, z1 - z0, 0.03, TRS(0, 0.08 + (h - 0.08) / 2, (z0 + z1) / 2), "#b87a44");
      c.rbox(P.wood, x1 - x0 + 0.06, 0.05, z1 - z0 + 0.05, 0.015, TRS(0, h + 0.02, (z0 + z1) / 2), "#8a5430");
      for (let i = 0; i < 3; i++) { const cx = x0 + 0.32 + i * 0.63; c.rbox(P.wood, 0.58, h - 0.22, 0.02, 0.012, TRS(cx, 0.08 + (h - 0.08) / 2, z1 + 0.005), "#c88a52"); c.sph(P.brass, TRS(cx, 0.45, z1 + 0.025, 0, 0, 0, 0.022), 8, "#f0c860"); }
      const top = h + 0.045;
      c.lathe(P.metal, [[0.001, 0], [0.1, 0], [0.11, 0.06], [0.1, 0.15], [0.06, 0.2], [0.02, 0.21], [0.001, 0.21]], TRS(-0.62, top, FZ + 0.25), 20, "#e8e2d8");
      c.torus(P.paint, 0.07, 0.012, TRS(-0.62, top + 0.2, FZ + 0.25, Math.PI / 2, 0, 0), "#3a2a2a", Math.PI);
      c.rod(P.metal, v3(-0.52, top + 0.08, FZ + 0.25), v3(-0.44, top + 0.16, FZ + 0.25), 0.016, 6, "#e8e2d8");
      for (const [mx, col] of [[-0.3, "#e8503a"], [0.62, "#3a8ad8"]] as [number, string][]) { c.cyl(P.paint, 0.045, 0.04, 0.1, 14, TRS(mx, top + 0.05, FZ + 0.32), col); c.torus(P.paint, 0.025, 0.008, TRS(mx + 0.05, top + 0.05, FZ + 0.32), col); }
      c.rbox(P.paint, 0.26, 0.14, 0.18, 0.02, TRS(0.25, top + 0.07, FZ + 0.24), "#f4f0e8");
      c.box(P.paint, 0.21, top + 0.06, FZ + 0.33, 0.29, top + 0.08, FZ + 0.335, "#d82a2a"); c.box(P.paint, 0.24, top + 0.03, FZ + 0.33, 0.26, top + 0.11, FZ + 0.335, "#d82a2a");
    }
    // ---- the COAT STAND (a security cap + a hi-vis vest) right, by the officer's console ----
    {
      const sx = 1.62, sz = -2.42;
      c.cyl(P.wood, 0.2, 0.22, 0.04, 16, TRS(sx, 0.02, sz), "#6a3c1a");
      c.rod(P.wood, v3(sx, 0, sz), v3(sx, 1.85, sz), 0.03, 8, "#8a5430");
      c.sph(P.wood, TRS(sx, 1.88, sz, 0, 0, 0, 0.045), 10, "#8a5430");
      for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.4; c.rod(P.wood, v3(sx, 1.7, sz), v3(sx + 0.16 * Math.cos(a), 1.8, sz + 0.16 * Math.sin(a)), 0.012, 5, "#8a5430"); }
      // the cap on the top hook: a navy crown + a peak + a gold badge
      const cap = TRS(sx + 0.02, 1.92, sz + 0.03, -0.6, 0.15);
      c.add(new THREE.SphereGeometry(0.11, 16, 8, 0, TAU, 0, Math.PI / 2), P.cloth, cap, "#2a3a6a");
      c.add(new THREE.CylinderGeometry(0.115, 0.115, 0.035, 18), P.cloth, cap.clone().multiply(TRS(0, 0.01, 0)), "#1e2a4a");
      c.add(new THREE.CylinderGeometry(0.1, 0.1, 0.012, 18, 1, false, -0.9, 1.8), P.cloth, cap.clone().multiply(TRS(0, -0.005, 0.07)), "#141c34");
      c.sph(P.brass, cap.clone().multiply(TRS(0, 0.06, 0.1, 0, 0, 0, [0.03, 0.03, 0.012])), 10, "#f0c860");
      // the hi-vis vest hanging off a side hook
      c.rbox(P.cloth, 0.3, 0.42, 0.05, 0.03, TRS(sx - 0.14, 1.5, sz + 0.06, 0.5, 0, 0.12), "#d8f03a");
      for (const yy of [1.42, 1.55]) c.box(P.cloth, sx - 0.29, yy - 0.015, sz + 0.09, sx + 0.0, yy + 0.015, sz + 0.1, "#e8e8f0");
    }
    // ---- the braided RUG under the officer's area ----
    for (const [rr, col, dy] of [[1.0, "#7a3a2a", 0.004], [0.92, "#e8c86a", 0.006], [0.84, "#8a4a3a", 0.008], [0.5, "#e8c86a", 0.01], [0.44, "#7a3a2a", 0.012]] as [number, string, number][])
      c.add(new THREE.CircleGeometry(rr, 48), P.cloth, TRS(0.05, dy, -1.35, 0, -Math.PI / 2, 0, [1.6, 1.0, 1]), col);
    // ---- two green pendant shades high at the sides (outside the camera space) ----
    this.pendEm = imat(S, { em: [2.0, 1.5, 0.8] });
    for (const sx of [-2.5, 2.5]) {
      c.rod(P.metal, v3(sx, CEIL, -1.4), v3(sx, 4.62, -1.4), 0.006, 4, "#3a3a42");
      c.lathe(P.paint, [[0.001, 0.2], [0.06, 0.2], [0.2, 0.02], [0.22, 0], [0.2, 0.01], [0.001, 0.18]], TRS(sx, 4.42, -1.4), 20, "#2f7a52");
      c.sph(this.pendEm, TRS(sx, 4.43, -1.4, 0, 0, 0, 0.06), 10);
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.hq) as Rig, st = hqAt(id, t);
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.25; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...HQ);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, FZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, BZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.55; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
    // the sirens' sweeping red lights: a light circling in front of each siren (one turn per 16 frames: story hqAt.spin)
    const sp = st.spin, on = st.sirens;
    const sw = (i: number) => { const s = SIREN_L[i], a = sp + i * Math.PI; return W(s[0] + 0.9 * Math.cos(a), s[1] - 0.5, s[2] + 0.55 + 0.75 * Math.abs(Math.sin(a))); };
    const L: LDef[] = [
      { p: W(-1.28, 3.47, FZ + 0.32), c: k3(rg.lamp, 0.55), r: 1.4 },                         // the sconces
      { p: W(1.28, 3.47, FZ + 0.32), c: k3(rg.lamp, 0.55), r: 1.4 },
      { p: W(ALARM_L[0], ALARM_L[1], FZ + 0.8), c: rg.scr, r: 2.2 },                          // the ALARM screen's glow
      { p: W(-2.5, 4.3, -1.4), c: k3(rg.lamp, 0.8), r: 2.4 },                                 // the pendants
      { p: W(2.5, 4.3, -1.4), c: k3(rg.lamp, 0.8), r: 2.4 },
      { p: W(0.2, 2.6, 3.4), c: [0.16, 0.18, 0.3], r: 4.5 },                                  // a soft cool fill from the camera side
      { p: sw(0), c: k3(rg.red, on), r: 2.6 },                                                // the siren sweeps (alarm)
      { p: sw(1), c: k3(rg.red, on), r: 2.6 },
      { p: W(FIRESIGN_L[0], FIRESIGN_L[1] - 0.3, FZ + 0.6), c: k3(rg.red, 0.35 * st.sign), r: 1.8 },   // the FIRE sign's red spill
      { p: W(0.1, 0.35, -1.3), c: k3(rg.lamp, 0.25), r: 1.4 },                                // warm bounce off the rug
      { p: W(-1.85, 2.6, FZ + 0.5), c: k3(rg.bulb, 0.12), r: 0.9 },                           // the gauge board's bulbs
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.sconceEm.uniforms.uEm.value as THREE.Vector3).set(1.7 * rg.em, 1.05 * rg.em, 0.5 * rg.em);
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.0 * rg.em, 1.5 * rg.em, 0.8 * rg.em);
    (this.bulbG.uniforms.uEm.value as THREE.Vector3).set(...rg.bulb);
    (this.bulbR.uniforms.uEm.value as THREE.Vector3).set(...rg.bulbRed);
  }
}
