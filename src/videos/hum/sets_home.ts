// OWNER: agent a (sets). THE BALCONY (local to HOME, sets_layout HOMED; shots 1-3 "sun" (THE HOOK, TRY IT + THE PAUSE, SEE? IT DIES),
// 8 "meme" (THE PEAK), 9 "sun" (FOLLOW + THE LOOP: frame 935 must flow into frame 0)).
// Technique: blind's FINAL sets_street.ts (world rig: two-tone + the world sun's shadow map, merged Bat batches, sets_mat) + bridge's
// house() town kit (real 3D relief houses) + painted billboard clouds.
//   A SUNNY LITTLE ROOFTOP BALCONY: warm wooden deck planks, a white wooden rail with balusters (the low sun throws long baluster
//   STRIPES across the deck toward the camera), geranium boxes at both ends of the rail (the middle stays clear for BEAN + the pigeon),
//   a potted LEMON TREE + a striped DECK CHAIR (left), the rooftop stair hut + its green door (far left), THE LAUNDRY LINE screen-right
//   (two wooden posts at LINE_A / LINE_B, a rope sagging EXACTLY through PEG_HOME_L (lineY), two orange socks + spare pegs right of the
//   towel). THE TOWN falls away beyond the rail and climbs the far slope: rows of pastel houses (terracotta / slate roofs, chimneys),
//   their ridges kept BELOW BEAN's head line in the front cameras (a calm sky band behind his head), a generic round tower far right
//   (no clock, no words), a soft green hill with cypresses on the horizon, golden painted clouds (never top-left).
//   The neighbour's balcony (right, far: the CAT's rail at CAT_L) on a peach house with shutters + a door.
//   Background gags (periodic: every period divides 936 = THE LOOP): the socks twitch in the breeze (104 / 52 / 26), a weather vane on
//   a near roof swings (312 / 104), a chimney puffs a SMOKE RING every 78 frames, a little flock of far pigeons circles (468, flap 12).
// The low sun (looks SUN_BEARING sun 248 / 9 deg) sits AHEAD of the front cameras (in C1hum just right of BEAN's head, behind his
// notes): long shadows toward the camera, blue shade on the town's lens-facing fronts, warm haze between the rows (lightfx HomeFx).
// NO words, NO logos anywhere. HOMED's camera space stays EMPTY. Watermark corner (top-left) = clean sky in every front camera.
import * as THREE from "three";
import { HOME, TOTAL } from "./story";
import { HOMED } from "./sets_layout";
import { Bat, TRS, V3, lump } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng, planksHD, cloudHD, CLOUD_GOLD, roofHD } from "../bridge/paint";
import { Batch, house, addVeg } from "../bridge/build";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2;
/** a periodic phase: one cycle every `per` frames (per must divide TOTAL: THE LOOP) */
const ph = (f: number, per: number) => (TAU * (((f % TOTAL) + TOTAL) % TOTAL)) / per;
/** the laundry line's sag: y(x) on the rope (a parabola from LINE_A to LINE_B through PEG_HOME_L exactly) */
const LA = HOMED.lineA, LB = HOMED.lineB, PH = HOMED.pegHome;
const uP = (PH[0] - LA[0]) / (LB[0] - LA[0]), SAG = (LA[1] - PH[1]) / (4 * uP * (1 - uP));
export const lineY = (x: number) => { const u = (x - LA[0]) / (LB[0] - LA[0]); return LA[1] - SAG * 4 * u * (1 - u); };
/** a house's base y so its ridge lands at the elevation tan `tanA` seen from the eye (y 1.25), d = its distance (house(): d 8) */
const ridgeBase = (d: number, tanA: number, h: number) => 1.25 + d * tanA - (h + 8 * 0.42);
/** the weather vane's house (its ridge carries the vane) + the smoke chimney's house (si odd: chimney at +x 0.45 hw, z -1.4) */
const VANE = { x: -3.6, z: -14.0, h: 7.0, tan: -0.07 };
const VANE_BASE = ridgeBase(Math.hypot(VANE.x, VANE.z), VANE.tan, VANE.h), VANE_Y = VANE_BASE + VANE.h + 8 * 0.42;
const SMOKE = { x: -7.1, z: -24.0, h: 7.0, w: 7.0, si: 3, tan: -0.035 };
const SMOKE_BASE = ridgeBase(Math.hypot(SMOKE.x, SMOKE.z), SMOKE.tan, SMOKE.h);
/** the chimney pot's top (local): the smoke ring's origin */
export const SMOKE_AT: [number, number, number] = [SMOKE.x + (SMOKE.w / 2) * 0.45, SMOKE_BASE + SMOKE.h + 8 * 0.42 + 1.1 + 0.16 + 0.42, SMOKE.z - 4 * 0.35];
/** the far hill's surface (crest at z -255, falling toward the lens) */
const hillY = (x: number, z: number) => {
  const crest = 1.25 + 255 * 0.016 + 4 * Math.sin(x * 0.012 + 1.3) + 2.2 * Math.sin(x * 0.031 + 0.4), u = (z + 255) / 160;
  return crest - 26 * Math.pow(Math.max(0, u - 0.04), 1.6) - 60 * Math.max(0, -u);
};

// ---------------------------------------------------------------- painted textures
const SOCK = (g: CanvasRenderingContext2D) => { g.beginPath(); g.moveTo(30, 8); g.lineTo(92, 8); g.lineTo(92, 160); g.quadraticCurveTo(96, 236, 40, 238); g.lineTo(12, 236); g.quadraticCurveTo(-2, 200, 30, 176); g.closePath(); };
const sockTex = () => ctex("hmSock", 128, 256, (g) => {
  g.clearRect(0, 0, 128, 256);
  g.fillStyle = "#ff8a3a"; SOCK(g); g.fill();
  g.save(); SOCK(g); g.clip(); g.fillStyle = "#fff4dc"; g.fillRect(20, 8, 80, 28); g.fillRect(20, 60, 80, 10); g.fillRect(20, 84, 80, 10);
  g.fillStyle = "#e86a2a"; g.beginPath(); g.ellipse(30, 226, 30, 22, 0, 0, TAU); g.fill(); g.restore();
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(40, 40, 10, 120);
  g.strokeStyle = INK; g.lineWidth = 6; SOCK(g); g.stroke();
});
/** the deck chair's canvas: bold red / cream stripes running down the sling */
const chairTex = () => ctex("hmChair", 256, 512, (g, r) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff4dc" : "#e8403a"; g.fillRect(i * 32, 0, 33, 512); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,40,30,${0.04 * r()})`; g.fillRect(r() * 256, r() * 512, 3, 3); }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 504);
});
/** a facade W x H m (the stair hut + the neighbour's house): plaster blotches, shuttered windows, a door */
type Win = { x: number; y: number; w: number; h: number };
const wallTex = (key: string, Wm: number, Hm: number, wall: string, shutter: string, wins: Win[], door?: { x: number; w: number; h: number; col: string }) => ctex("hmWall" + key, Math.round(Wm * 96), Math.round(Hm * 96), (g, r) => {
  const PX = 96, W = Wm * PX, H = Hm * PX, X = (v: number) => v * PX, Y = (v: number) => H - v * PX;
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  for (let i = 0; i < Wm * Hm * 3; i++) { const x = r() * W, y = r() * H, rad = X(0.3 + r() * 0.9), gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(255,250,235,0.10)" : "rgba(120,80,60,0.07)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  for (let i = 0; i < Wm * Hm * 30; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "80,50,40"},${0.05 * r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.fillStyle = "rgba(90,70,70,0.3)"; g.fillRect(0, Y(0.4), W, X(0.4));
  for (const w of wins) {
    const x0 = X(w.x - w.w / 2), x1 = X(w.x + w.w / 2), y0 = Y(w.y + w.h), y1 = Y(w.y), tw = X(0.07);
    for (const s of [-1, 1]) {
      const sx = s < 0 ? x0 - tw - X(w.w / 2) : x1 + tw;
      g.fillStyle = shutter; g.fillRect(sx, y0, X(w.w / 2), y1 - y0);
      g.strokeStyle = "rgba(20,14,24,0.6)"; g.lineWidth = 3; g.strokeRect(sx + 1.5, y0 + 1.5, X(w.w / 2) - 3, y1 - y0 - 3);
      for (let k = y0 + 10; k < y1 - 6; k += 9) { g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(sx + 5, k, X(w.w / 2) - 10, 3); }
    }
    g.fillStyle = "#fff6e8"; g.fillRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
    const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, "#5a6aa8"); gl.addColorStop(1, "#8a8ab8"); g.fillStyle = gl; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    g.fillStyle = "rgba(255,246,230,0.8)"; const cw = (x1 - x0) * 0.26; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + cw, y0); g.quadraticCurveTo(x0 + cw * 0.5, (y0 + y1) / 2, x0 + cw * 0.8, y1); g.lineTo(x0, y1); g.fill();
    g.fillStyle = "#fff6e8"; g.fillRect((x0 + x1) / 2 - X(0.025), y0, X(0.05), y1 - y0); g.fillRect(x0, (y0 + y1) / 2 - X(0.025), x1 - x0, X(0.05));
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x0 - tw, y0 - tw, x1 - x0 + 2 * tw, y1 - y0 + 2 * tw);
  }
  if (door) {
    const d = door, x0 = X(d.x - d.w / 2), x1 = X(d.x + d.w / 2), y0 = Y(d.h), y1 = Y(0), rr = (x1 - x0) / 2;
    g.fillStyle = "#fff6e8"; g.beginPath(); g.moveTo(x0 - 10, y1); g.lineTo(x0 - 10, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr + 10, Math.PI, 0); g.lineTo(x1 + 10, y1); g.fill();
    g.fillStyle = d.col; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr, Math.PI, 0); g.lineTo(x1, y1); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4; for (const k of [0.32, 0.64]) g.strokeRect(x0 + (x1 - x0) * 0.15, y0 + rr + (y1 - y0 - rr) * (k - 0.14), (x1 - x0) * 0.7, (y1 - y0 - rr) * 0.24);
    g.fillStyle = "#e8c050"; g.beginPath(); g.arc(x1 - X(0.12), (y0 + y1) / 2 + 10, X(0.035), 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + rr); g.arc((x0 + x1) / 2, y0 + rr, rr, Math.PI, 0); g.lineTo(x1, y1); g.stroke();
  }
});
/** the smoke ring (a soft warm-white donut, drawn once) */
const ringTex = () => ctex("hmSmokeRing", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(128, 128, 30, 128, 128, 124);
  gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.42, "rgba(252,246,238,0.95)"); gr.addColorStop(0.7, "rgba(244,236,230,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.ellipse(128, 128, 126, 126, 0, 0, TAU); g.fill();
});
/** a far bird (a dark gull-wing silhouette), two wing poses side by side (u 0..0.5 up, 0.5..1 down) */
const birdTex = () => ctex("hmBird", 256, 64, (g) => {
  g.clearRect(0, 0, 256, 64); g.fillStyle = "#4a3a52";
  g.beginPath(); g.moveTo(8, 18); g.quadraticCurveTo(40, 30, 64, 40); g.quadraticCurveTo(88, 30, 120, 18); g.quadraticCurveTo(90, 44, 64, 48); g.quadraticCurveTo(38, 44, 8, 18); g.fill();
  g.beginPath(); g.moveTo(136, 46); g.quadraticCurveTo(168, 30, 192, 30); g.quadraticCurveTo(216, 30, 248, 46); g.quadraticCurveTo(216, 38, 192, 40); g.quadraticCurveTo(168, 38, 136, 46); g.fill();
});

export class HomeShell {
  root = new THREE.Group();
  private socks: { m: THREE.Object3D; p: number; a: number }[] = [];
  private vane = new THREE.Group(); private ring!: THREE.Mesh; private ringM!: THREE.MeshBasicMaterial;
  private birds: { m: THREE.Mesh; geo: THREE.PlaneGeometry; p: number }[] = [];
  private gold: THREE.Mesh[] = []; private cool: THREE.Mesh[] = [];
  constructor() {
    const R = this.root, D = HOMED;
    R.position.set(...HOME);
    const near = new Bat(), nearNC = new Bat(), town = new Batch(), veg = new Batch();
    const plain = hm("hmPlainV", { vertexColors: true }), gloss = hp("hmGlossV", { vertexColors: true, shininess: 50, specular: "#fff0d8" });
    const paint = hm("hmPaintW", { color: "#f6efe4" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE DECK (warm planks running toward the lens) + its lip + the building below
    {
      const pl = hm("hmDeck", { map: rep2(planksHD(), 0.55, 0.55), color: "#ffe8cc" });
      const g = new THREE.PlaneGeometry(7.4, 6.0).rotateX(-Math.PI / 2).translate(0.2, 0, 1.95);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, -p.getZ(i), p.getX(i));     // boards run along z (toward the lens)
      addM(g, pl, false);
      near.box(plain, -3.5, -0.32, D.railZ - 0.12, 3.9, 0.0, D.railZ + 0.02, "#e8dccb");          // the deck's stone lip (beyond the rail)
      near.box(plain, -3.5, -12, D.railZ - 0.1, 3.9, -0.32, D.railZ - 0.02, "#f0c8a4");          // our building's facade (falls away)
      near.box(plain, -3.62, -0.42, D.railZ - 0.2, 4.02, -0.3, D.railZ + 0.02, "#fbf0dc");       // the cornice under it
    }
    // ================================================== THE RAIL: posts, top + bottom rails, balusters (long stripes of sun through them)
    {
      const x0 = -3.4, x1 = 3.8, z = D.railZ, top = D.railY;
      near.box(paint, x0, top - 0.07, z - 0.05, x1, top + 0.02, z + 0.05);                          // the top rail (a flat cap)
      near.box(paint, x0, top - 0.11, z - 0.035, x1, top - 0.07, z + 0.035);
      near.box(paint, x0, 0.05, z - 0.035, x1, 0.12, z + 0.035);                                    // the bottom rail
      for (let x = x0; x <= x1 + 1e-3; x += 1.2) { near.box(paint, x - 0.045, 0, z - 0.045, x + 0.045, top + 0.05, z + 0.045); near.sph(paint, TRS(x, top + 0.09, z, 0, 0, 0, 0.05), 10); }
      for (let x = x0 + 0.13; x < x1 - 0.05; x += 0.13) near.box(paint, x - 0.016, 0.12, z - 0.016, x + 0.016, top - 0.11, z + 0.016);
      for (const sx of [x0, x1]) {                                                                   // the side rails (toward the lens)
        near.box(paint, sx - 0.05, top - 0.07, z, sx + 0.05, top + 0.02, 3.6);
        near.box(paint, sx - 0.035, 0.05, z, sx + 0.035, 0.12, 3.6);
        for (let zz = z + 0.13; zz < 3.6; zz += 0.13) near.box(paint, sx - 0.016, 0.12, zz - 0.016, sx + 0.016, top - 0.07, zz + 0.016);
        for (let zz = z + 1.2; zz < 3.6; zz += 1.2) near.box(paint, sx - 0.045, 0, zz - 0.045, sx + 0.045, top + 0.05, zz + 0.045);
      }
    }
    // ================================================== GERANIUM BOXES on the rail's two ends (the middle stays clear: BEAN + the pigeon)
    {
      const q = rng(911);
      for (const [a, b] of [[-3.15, -1.6], [1.85, 3.55]] as [number, number][]) {
        const z = D.railZ + 0.17, y = D.railY - 0.33;
        near.box(plain, a, y, z - 0.12, b, y + 0.24, z + 0.12, "#b8684a");                           // terracotta trough, hung on the rail
        near.box(plain, a - 0.02, y + 0.2, z - 0.14, b + 0.02, y + 0.25, z + 0.14, "#c87858");
        for (const xx of [a + 0.25, b - 0.25]) near.box(plain, xx - 0.02, y + 0.24, z - 0.17, xx + 0.02, D.railY + 0.01, z - 0.12, "#3a3a42");
        const n = Math.round((b - a) / 0.09);
        for (let k = 0; k < n; k++) {
          const x = a + 0.06 + (k / n) * (b - a - 0.12) + (q() - 0.5) * 0.05, zz = z + (q() - 0.5) * 0.14;
          near.sph(plain, TRS(x, y + 0.29 + q() * 0.06, zz, 0, 0, 0, [0.07, 0.055, 0.07]), 8, ["#4e9a38", "#5fa83e", "#3f8a34"][k % 3]);
          if (k % 2 === 0) {
            const fy = y + 0.38 + q() * 0.1, c = ["#e8304a", "#ff4a6a", "#ff6a9a", "#e8304a"][k % 4];
            for (let j = 0; j < 5; j++) near.sph(plain, TRS(x + (q() - 0.5) * 0.07, fy + (q() - 0.5) * 0.05, zz + (q() - 0.5) * 0.07, 0, 0, 0, 0.026), 6, c);
            nearNC.add(new THREE.CylinderGeometry(0.006, 0.006, fy - y - 0.28, 4), plain, TRS(x, (fy + y + 0.28) / 2, zz), "#3f8a34");
          }
        }
      }
    }
    // ================================================== THE LAUNDRY LINE: two wooden posts, the rope (through PEG_HOME_L), socks, spare pegs
    {
      const wood = "#9a6a42";
      for (const P of [LA, LB]) {
        near.box(plain, P[0] - 0.035, 0, P[2] - 0.035, P[0] + 0.035, P[1] + 0.1, P[2] + 0.035, wood);
        near.box(plain, P[0] - 0.09, 0, P[2] - 0.09, P[0] + 0.09, 0.06, P[2] + 0.09, "#7a5232");      // the foot block
        near.sph(plain, TRS(P[0], P[1] + 0.13, P[2], 0, 0, 0, 0.045), 10, wood);
        near.box(plain, P[0] - 0.012, P[1] - 0.012, P[2] - 0.05, P[0] + 0.012, P[1] + 0.012, P[2] + 0.05, "#6a4a2e"); // the cleat
      }
      const pts: THREE.Vector3[] = []; for (let k = 0; k <= 40; k++) { const x = LA[0] + ((LB[0] - LA[0]) * k) / 40; pts.push(V3(x, lineY(x), LA[2])); }
      nearNC.tube(plain, pts, 0.007, 60, "#f4ead8", 6);
      const sM = hm("hmSockM", { map: sockTex(), side: THREE.DoubleSide, alphaTest: 0.5 }), pegM = hm("hmPegS", { color: "#e8c48a" });
      ([[1.98, 0, 0.3], [2.2, 1.3, 0.22]] as [number, number, number][]).forEach(([x, p, a]) => {
        const grp = new THREE.Group(); grp.position.set(x, lineY(x), LA[2]); R.add(grp);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.26).translate(0, -0.12, 0), sM); m.castShadow = true; grp.add(m);
        const pg = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.07, 0.03), pegM); pg.castShadow = true; grp.add(pg);
        this.socks.push({ m: grp, p, a });
      });
      for (const x of [0.9, 2.32]) near.box(plain, x - 0.011, lineY(x) - 0.05, LA[2] - 0.015, x + 0.011, lineY(x) + 0.03, LA[2] + 0.015, "#e8c48a"); // spare pegs
    }
    // ================================================== THE LEMON TREE (left, in a terracotta pot) + THE DECK CHAIR + the stair hut
    {
      const tx = -1.75, tz = -0.5;
      near.lathe(plain, [[0.0, 0], [0.2, 0], [0.25, 0.42], [0.28, 0.44], [0.28, 0.5], [0.0, 0.5]], TRS(tx, 0, tz), 24, "#c8704a");
      near.cyl(plain, 0.24, 0.24, 0.02, 20, TRS(tx, 0.49, tz), "#5a3a2a");
      near.cyl(plain, 0.03, 0.045, 0.75, 8, TRS(tx, 0.85, tz), "#7a5232");
      const lp = rng(77);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU, rr = i ? 0.24 : 0, cx = tx + Math.cos(a) * rr, cy = 1.38 + (i ? (lp() - 0.5) * 0.2 : 0.12), cz = tz + Math.sin(a) * rr * 0.8;
        near.add(lump(0.26, 0.24, 0.24, 300 + i, 0.14, 14, false), plain, TRS(cx, cy, cz), ["#3f8a34", "#4e9a38", "#5fa83e"][i % 3]);
      }
      for (let i = 0; i < 9; i++) {
        const a = lp() * TAU, e = (lp() - 0.3) * 1.2, r0 = 0.42;
        near.sph(gloss, TRS(tx + Math.cos(a) * Math.cos(e) * r0, 1.36 + Math.sin(e) * r0 * 0.75, tz + Math.sin(a) * Math.cos(e) * r0 * 0.8, a, 0, 0, [0.05, 0.04, 0.04]), 10, "#ffd83a");
      }
      // the deck chair (faces the lens, left of the camera space): a wooden A-frame + a sagging striped sling
      const cx = -2.45, cz = 0.55, wood = "#b8844a";
      for (const s of [-1, 1]) {
        near.rod(plain, V3(cx + s * 0.27, 0, cz + 0.42), V3(cx + s * 0.27, 0.92, cz - 0.3), 0.022, 6, wood);
        near.rod(plain, V3(cx + s * 0.27, 0, cz - 0.38), V3(cx + s * 0.27, 0.5, cz + 0.12), 0.02, 6, wood);
        near.rod(plain, V3(cx + s * 0.27, 0.42, cz + 0.4), V3(cx + s * 0.27, 0.44, cz - 0.05), 0.018, 6, wood);
      }
      for (const [y, z] of [[0.92, cz - 0.3], [0.08, cz + 0.4], [0.47, cz + 0.08]] as [number, number][]) near.rod(plain, V3(cx - 0.29, y, z), V3(cx + 0.29, y, z), 0.018, 6, wood);
      const sl: number[] = [], su: number[] = [], si: number[] = [];
      for (let j = 0; j <= 10; j++) for (let i = 0; i <= 1; i++) {
        const u = j / 10, p = V3(cx, 0.92, cz - 0.3).lerp(V3(cx, 0.2, cz + 0.36), u);
        p.z += 0.14 * Math.sin(Math.PI * u); p.y -= 0.06 * Math.sin(Math.PI * u);
        sl.push(cx + (i ? 0.25 : -0.25), p.y, p.z); su.push(i, 1 - u);
      }
      for (let j = 0; j < 10; j++) { const a = j * 2; si.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(sl, 3)); sg.setAttribute("uv", new THREE.Float32BufferAttribute(su, 2)); sg.setIndex(si); sg.computeVertexNormals();
      addM(sg, hm("hmChairM", { map: chairTex(), side: THREE.DoubleSide }));
      // the rooftop stair hut (far left): a plaster block with a green door + a lantern, a cap
      const hx = -3.55, hut = hm("hmHut", { map: wallTex("hut", 3.4, 2.5, "#f2d4b4", "#5a8ac8", [], { x: 1.7, w: 0.85, h: 2.0, col: "#3f8a7a" }) });
      addM(new THREE.PlaneGeometry(3.4, 2.5).translate(0, 1.25, 0).rotateY(Math.PI / 2).translate(hx + 0.005, 0, 1.2), hut);
      near.box(plain, hx - 2.4, 0, -0.5, hx, 2.5, 2.9, "#f2d4b4");
      near.box(plain, hx - 2.5, 2.5, -0.6, hx + 0.12, 2.62, 3.0, "#fbf0dc");
      near.cyl(plain, 0.07, 0.07, 0.24, 6, TRS(hx + 0.12, 2.15, 1.85), "#2c3a42");
      near.sph(hm("hmLantern", { color: "#fff0c8", emissive: "#ffd890", emissiveIntensity: 0.25 }), TRS(hx + 0.12, 2.0, 1.85, 0, 0, 0, [0.06, 0.09, 0.06]), 8);
    }
    // ================================================== THE NEIGHBOUR'S BALCONY (right, far: the cat's rail at CAT_L) + its peach house
    {
      const cz = D.cat[2], fz = cz - 0.85, x0 = 1.85, x1 = 3.9, by = D.cat[1] - 1.0;
      const nh = hm("hmNeighbour", { map: wallTex("nb", 5.0, 6.5, "#f6b892", "#3f8a7a", [{ x: 3.9, y: 1.1, w: 0.8, h: 1.25 }, { x: 1.4, y: 4.0, w: 0.8, h: 1.2 }, { x: 3.6, y: 4.0, w: 0.8, h: 1.2 }], { x: 1.5, w: 0.9, h: 2.1, col: "#c84a3a" }) });
      addM(new THREE.PlaneGeometry(5.0, 6.5).translate(x0 + 2.4, by + 3.25, fz + 0.005), nh);
      near.box(plain, x0 - 0.1, by - 14, fz - 6, x0 + 5, by, fz - 0.01, "#f6b892");                       // its body below + behind
      near.box(plain, x0 - 0.1, by, fz - 6, x0 + 5, by + 6.5, fz - 0.01, "#f6b892");
      // its SIDE wall (seen at the right edge of the front frames: QA B17): windows with shutters + a drainpipe, not a blank slab
      const ns = hm("hmNeighbourSide", { map: wallTex("nbs", 6.0, 6.5, "#eea684", "#3f8a7a", [{ x: 1.2, y: 1.2, w: 0.7, h: 1.1 }, { x: 3.6, y: 1.2, w: 0.7, h: 1.1 }, { x: 1.2, y: 4.1, w: 0.7, h: 1.1 }, { x: 3.6, y: 4.1, w: 0.7, h: 1.1 }]) });
      addM(new THREE.PlaneGeometry(6.0, 6.5).translate(0, by + 3.25, 0).rotateY(-Math.PI / 2).translate(x0 - 0.105, 0, fz - 3.0), ns);
      near.cyl(plain, 0.045, 0.045, 6.4, 10, TRS(x0 - 0.16, by + 3.2, fz - 0.25), "#9aa0a8");
      near.box(plain, x0 - 0.12, by + 6.5, fz - 0.4, x0 + 5.1, by + 6.7, fz + 0.15, "#fbf0dc");
      near.box(plain, x0, by - 0.18, fz, x1, by, cz + 0.05, "#d8c8b0");                                    // its slab
      near.box(paint, x0, by + 0.94, cz - 0.04, x1, by + 1.0, cz + 0.04);                                // its rail (the cat sits here)
      for (let x = x0 + 0.06; x < x1; x += 0.14) near.box(paint, x - 0.014, by, cz - 0.014, x + 0.014, by + 0.94, cz + 0.014);
      for (const sx of [x0, x1]) near.box(paint, sx - 0.03, by, fz, sx + 0.03, by + 1.0, cz + 0.03);
      near.lathe(plain, [[0, 0], [0.12, 0], [0.15, 0.24], [0, 0.24]], TRS(x1 - 0.35, by, fz + 0.3), 16, "#c8704a");
      for (let i = 0; i < 5; i++) near.sph(plain, TRS(x1 - 0.35 + (i - 2) * 0.05, by + 0.3 + (i % 2) * 0.05, fz + 0.3, 0, 0, 0, 0.07), 8, i % 2 ? "#ff6a9a" : "#4e9a38");
      const rf = hm("hmNbRoof", { map: rep2(roofHD("#c8604a"), 0.5, 0.5), side: THREE.DoubleSide }), ry = by + 6.7;
      const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute([x0 - 0.3, ry, fz + 0.3, x0 + 5.3, ry, fz + 0.3, x0 + 5.3, ry + 2.2, fz - 3.2, x0 - 0.3, ry + 2.2, fz - 3.2], 3));
      rg.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 5.6, 0, 5.6, 4.1, 0, 4.1], 2)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.computeVertexNormals(); addM(rg, rf);
    }
    // ================================================== THE TOWN: rows falling away + climbing the far slope (ridges below the head line)
    {
      const q = rng(4242);
      // [row z, ridge elevation tan (seen from the eye at 1.25), x from, x to]
      const ROWS: [number, number, number, number][] = [[-10, -0.42, -22, 18], [-16, -0.2, -30, 26], [-24, -0.095, -40, 34], [-33, -0.055, -52, 42], [-44, -0.03, -66, 52], [-58, -0.012, -84, 66], [-74, -0.002, -100, 82]];
      ROWS.forEach(([z0, ta, xa, xb], ri) => {
        let x = xa + q() * 3;
        while (x < xb) {
          const w = q() < 0.5 ? 7 : 8, h = q() < 0.5 ? 7 : 8.4, z = z0 - q() * 3.5, cx = x + w / 2, d = Math.hypot(cx, z);
          const clash = (Math.abs(cx - SMOKE.x) < 8 && Math.abs(z - SMOKE.z) < 6) || (Math.abs(cx - VANE.x) < 8 && Math.abs(z - VANE.z) < 6);
          if (!clash) house(town, cx, z, (q() - 0.5) * 0.5, w, 8, h, Math.floor(q() * 8) + ri, ridgeBase(d, ta + (q() - 0.5) * 0.012, h));
          x += w + 0.3 + (q() < 0.2 ? 2.2 : 0);
        }
      });
      house(town, VANE.x, VANE.z, 0, 7, 8, VANE.h, 2, VANE_BASE);
      house(town, SMOKE.x, SMOKE.z, 0, SMOKE.w, 8, SMOKE.h, SMOKE.si, SMOKE_BASE);
      // trees in the gaps (round + cypress), the far hill + its cypresses, a generic round tower (far right: no clock, no words)
      for (let i = 0; i < 26; i++) { const x = -70 + q() * 140, z = -14 - q() * 60, d = Math.hypot(x, z); addVeg(veg, q() < 0.4 ? "cone" : "round", x, ridgeBase(d, -0.06, 0) + 1.5, z, 4 + q() * 3, 5000 + i, 2); }
      const hg = new THREE.PlaneGeometry(760, 170, 76, 17).rotateX(-Math.PI / 2), hp2 = hg.getAttribute("position") as THREE.BufferAttribute, cols: number[] = [], c = new THREE.Color();
      for (let i = 0; i < hp2.count; i++) {
        const x = hp2.getX(i), z = hp2.getZ(i) - 180, u = (z + 255) / 160;
        hp2.setXYZ(i, x, hillY(x, z), z);
        c.set(u < 0.3 ? "#7ab050" : "#5a9a44").lerp(new THREE.Color("#9ac060"), 0.35 * Math.sin(x * 0.05) ** 2); cols.push(c.r, c.g, c.b);
      }
      hg.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); hg.computeVertexNormals(); addM(hg, hm("hmHill", { vertexColors: true }), false);
      for (let i = 0; i < 60; i++) { const x = -260 + q() * 520, z = -236 - q() * 16; addVeg(veg, q() < 0.6 ? "cone" : "round", x, hillY(x, z) - 0.4, z, 6 + q() * 5, 6100 + i, 2); }
      const tw = hm("hmTower", { color: "#f0dcc0" }), tr = hm("hmTowerR", { color: "#5a6ab8" }), T = [13.5, 0, -66] as const, tb = ridgeBase(Math.hypot(T[0], T[2]), -0.03, 0);
      near.cyl(tw, 2.2, 2.5, 13, 20, TRS(T[0], tb + 6.5, T[2]));
      near.cyl(tw, 2.6, 2.6, 0.4, 20, TRS(T[0], tb + 13.2, T[2]));
      near.add(new THREE.ConeGeometry(2.9, 5.5, 20), tr, TRS(T[0], tb + 16.1, T[2]));
      near.sph(gloss, TRS(T[0], tb + 19.0, T[2], 0, 0, 0, 0.3), 10, "#e8c050");
      for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + 0.3; near.box(plain, T[0] + Math.cos(a) * 2.25 - 0.28, tb + 9.6, T[2] + Math.sin(a) * 2.25 - 0.28, T[0] + Math.cos(a) * 2.25 + 0.28, tb + 11.2, T[2] + Math.sin(a) * 2.25 + 0.28, "#5a6aa8"); }
    }
    near.build(R, true); nearNC.build(R, false); town.build(R, true); veg.build(R, true);
    // ================================================== THE WEATHER VANE (a pointer arrow + cross arms with gold balls: no letters)
    {
      const iron = hm("hmIron", { color: "#2c2a36" }), gold = hp("hmVaneGold", { color: "#e8c050", shininess: 60 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.6, 8), iron); pole.position.set(VANE.x, VANE_Y + 0.8, VANE.z); R.add(pole);
      const parts: THREE.Mesh[] = [pole];
      for (const a of [0, Math.PI / 2]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.03), iron); arm.position.set(VANE.x, VANE_Y + 1.2, VANE.z); arm.rotation.y = a; R.add(arm); parts.push(arm);
        for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), gold); b.position.set(VANE.x + Math.cos(a) * 0.45 * s, VANE_Y + 1.2, VANE.z - Math.sin(a) * 0.45 * s); R.add(b); parts.push(b); }
      }
      this.vane.position.set(VANE.x, VANE_Y + 1.62, VANE.z); R.add(this.vane);
      const sh = new THREE.Shape(); sh.moveTo(-0.75, -0.04); sh.lineTo(0.45, -0.04); sh.lineTo(0.45, -0.14); sh.lineTo(0.8, 0); sh.lineTo(0.45, 0.14); sh.lineTo(0.45, 0.04); sh.lineTo(-0.5, 0.04); sh.lineTo(-0.8, 0.24); sh.lineTo(-0.62, 0); sh.lineTo(-0.8, -0.24); sh.lineTo(-0.5, -0.04); sh.closePath();
      const arrow = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }).translate(0, 0, -0.02), iron); this.vane.add(arrow);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), gold); ball.position.y = 0.06; this.vane.add(ball);
      for (const o of [...parts, arrow, ball]) o.castShadow = true;
    }
    // ================================================== THE SMOKE RING (NOINK billboard, one every 78 frames)
    this.ringM = new THREE.MeshBasicMaterial({ map: ringTex(), transparent: true, depthWrite: false, fog: false, opacity: 0 });
    this.ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.ringM); this.ring.layers.set(NOINK); this.ring.renderOrder = 2; R.add(this.ring);
    // ================================================== FAR PIGEONS (a little flock circling over the town, NOINK silhouettes)
    {
      const bm = new THREE.MeshBasicMaterial({ map: birdTex(), transparent: true, depthWrite: false, fog: false, alphaTest: 0.3 });
      for (let i = 0; i < 4; i++) { const geo = new THREE.PlaneGeometry(1.1, 0.28); const m = new THREE.Mesh(geo, bm); m.layers.set(NOINK); m.renderOrder = 2; R.add(m); this.birds.push({ m, geo, p: i * 0.21 }); }
    }
    // ================================================== CLOUDS (painted billboards, NOINK) low over the town, never top-left of a front camera
    {
      const COOL = { lit: "#ffe0c0", mid: "#e0b0b0", shade: "#9a90c0" };
      // [world bearing deg (atan2(z, x)), elevation deg, width m]
      const SPOTS: [number, number, number][] = [[222, 4.0, 360], [236, 8.0, 240], [258, 5.0, 300], [266, 10.5, 200], [279, 4.5, 340], [292, 8.5, 280], [305, 3.8, 380], [212, 6.5, 300]];
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], s0: number) => {
        const q = rng(s0);
        SPOTS.forEach(([b, e, w], i) => {
          const d = 2300 + 300 * q(), br = (b * Math.PI) / 180, el = (e * Math.PI) / 180;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD((s0 % 97) + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.cos(br) * d * Math.cos(el), d * Math.sin(el), Math.sin(br) * d * Math.cos(el)); m.rotation.y = Math.atan2(-m.position.x, -m.position.z); m.scale.set(q() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        });
      };
      mk(CLOUD_GOLD, this.gold, 61); mk(COOL, this.cool, 67);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    const meme = id === 8;
    for (const m of this.gold) m.visible = !meme;
    for (const m of this.cool) m.visible = meme;
    // every motion below is periodic with a period dividing 936 (THE LOOP: 935 + 1 == 0)
    for (const s of this.socks) s.m.rotation.x = s.a * (0.5 + 0.5 * Math.sin(ph(f, 104) + s.p)) * Math.sin(ph(f, 52) + s.p * 2.1) + 0.06 * Math.sin(ph(f, 26) + s.p);
    this.vane.rotation.y = 0.9 + 0.55 * Math.sin(ph(f, 312)) + 0.12 * Math.sin(ph(f, 104) + 0.7);
    // the smoke ring: rises 2.6 m + grows over its 78-frame life, fades in fast + out slow (zero size + opacity at its birth)
    const u = (((f % 78) + 78) % 78) / 78;
    this.ring.position.set(SMOKE_AT[0] + 0.4 * u, SMOKE_AT[1] + 0.2 + 2.6 * u, SMOKE_AT[2]);
    this.ring.scale.setScalar(0.35 + 1.4 * u);
    this.ring.lookAt(0, this.ring.position.y, 3);
    this.ringM.opacity = (meme ? 0.6 : 0.85) * Math.min(1, u / 0.12) * (1 - u) ** 1.4;
    // the flock: a slow ellipse over the town (468 frames a lap), wings flap on a 12-frame beat (6 up + 6 down: never a strobe)
    for (const b of this.birds) {
      const a = ph(f, 468) + b.p * TAU, x = -9 + 11 * Math.cos(a) + b.p * 3, z = -34 + 5 * Math.sin(a), y = 6.6 + 0.6 * Math.sin(2 * a + b.p * 5) + b.p * 2.2;
      b.m.position.set(x, y, z); b.m.lookAt(0, y, 3);
      const up = Math.floor((((f + Math.round(b.p * 37)) % 12) + 12) % 12 / 6) === 0, uv = b.geo.getAttribute("uv") as THREE.BufferAttribute;
      const u0 = up ? 0 : 0.5, flip = Math.sin(a) > 0;
      for (let i = 0; i < uv.count; i++) { const lx = i % 2; uv.setX(i, u0 + (flip ? 1 - lx : lx) * 0.5); }
      uv.needsUpdate = true;
    }
  }
}
