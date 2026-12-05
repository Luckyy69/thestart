// OWNER: agent a (sets). NOSE HQ (local to HQ, sets_layout HQD; shots 3 + 4 + 5 "hq" (one camera timeline, seamless at 246 + 325), 7
// THE TURN "hq" -> "lab" 481-497, 8 "lab") AND THE TILTED NOSE HQ (local to TILT, sets_layout TILTD; shot 10 "tilt": a SECOND
// HqShell(tilted = true): the same room built in an inner group at TILTD.shellPos rolled TILTD.roll (story tiltPt), at NIGHT).
// A cosy pink "NASAL WORKS" engine room inside BEAN's nose, lit by the WORLD rig (two-tone + the world sun's shadow map: the sun
// really pours in through the tunnels, and body's / props' machines + boards agree with the room):
//   THE FRONT WALL (z HQ_FRONT): warm pink plaster over a honey WAINSCOT (cap rail at 0.9), a stencilled frieze under the ceiling, two
//     ARCHED TUNNEL GATES (GATE_L / GATE_R) framed by soft fleshy RIMS + brass keystones + rivets; the front-wall STACK (x -0.5 .. 0.5,
//     y 0.9 .. 4.3) stays FLAT + CLEAR (body: lever, ON SHIFT sign, clock, whistle, neon). High brass SHELVES over the gates' outer
//     shoulders + low shelves at the far sides hold glass FLASKS of coloured liquid: faint by day, GLOWING in the lab (rig "lab").
//   THE TUNNELS: each gate runs 4 m out to -z as a soft pink ribbed passage (gentle TURBINATE folds along the walls, rib rings every
//     0.5 m) ending in the round-ish NOSTRIL OPENING onto the bright outside (a painted backdrop: the golden sky, a low sun glow, the
//     street's rooftops + a gold tree: BEAN's own street seen out of his nose; at night (tilt) a navy sky, the moon, stars).
//     THE LIGHT: the WORLD sun (looks SUN_BEARING hq: from behind the front wall, 12 deg) shines down both tunnels; shadow-only SHUTTERS
//     at the far ends narrow the IDLE tunnel's beam to a sliver (hqAt.work: right works 189-283, the light slides across 283-300) and
//     the RIGHT one on the swell (342-358); shadow-only BLIND plates at the gates come down WITH body's roller blinds (480-492): the
//     golden pools on the floor die with them (the visible cause). lightfx draws the haze shafts + motes.
//   THE ROOM: honey floorboards (y 0), soft pink transverse barrel VAULTS with honey beams, brass pendant LAMPS (warm by day -> cool
//     blue LAB lamps after the turn), side walls with wainscot, brass air DUCTS, wordless gauges.
//   THE TILT (tilted): the same shell rolled +90 deg at night: the old left wall (the new floor) gets floorboards, nothing hangs
//     sideways (no pendants, no flasks: gravity), the outsides are night skies; upright warm WORK LAMPS (gravity-correct, in the
//     un-rolled root) light it; the shutters follow tiltAt (the BOTTOM tunnel's beam narrows as it swells shut, the TOP one opens).
// HQD's + TILTD's camera spaces stay EMPTY. No words anywhere (the boards + neon are props' / body's).
import * as THREE from "three";
import { HQ, TILT, hqAt, tiltAt, inShift, inLab, Look, SHOTS, LOOK_RAMPS, smooth } from "./story";
import { HQD, TILTD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2, D = HQD, FZ = D.front, X0 = -D.halfW, X1 = D.halfW, H = D.h, BZ = 6.4;
const GX = [D.gateL[0], D.gateR[0]], GHW = D.gateW / 2, GSPR = D.gateH - GHW, TL = D.tunnelLen, TZ = FZ - TL;
/** the vault crown rise over the springing line (H) + the bay depth */
const VR = 0.45, BAY = 2.0;
export const vaultY = (z: number) => H + VR * Math.sin((Math.PI * (((z - FZ) % BAY) + BAY) % BAY) / BAY);
/** HQ-local glow points for lightfx: the pendant lamps' globes (day only: not in TILT) + the flask shelves' centres */
export const HQ_LAMPS: [number, number, number][] = [[-1.55, 3.86, -2.4], [1.55, 3.86, -2.4], [-1.55, 3.86, -0.4], [1.55, 3.86, -0.4]];
export const HQ_SHELVES: [number, number, number][] = [[-1.42, 3.62, FZ + 0.16], [1.42, 3.62, FZ + 0.16], [-2.8, 1.75, FZ + 0.16], [2.8, 1.75, FZ + 0.16], [-2.8, 2.55, FZ + 0.16], [2.8, 2.55, FZ + 0.16]];
/** TILT-local warm work lamps (upright, gravity-correct) */
export const TILT_LAMPS: [number, number, number][] = [[0.98, 1.95, -2.3], [0.98, 6.1, -2.3], [-2.35, 0.55, -3.05]];

// ---------------------------------------------------------------- painted textures
/** warm pink plaster (2 x 2 m tile): soft blotches, a faint trowel grain */
const plasterTex = (key: string, base: string) => ctex("ncHqPlaster" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) {
    const x = r() * 512, y = r() * 512, rad = 30 + r() * 110;
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
      gr.addColorStop(0, r() < 0.5 ? "rgba(255,240,230,0.10)" : "rgba(150,60,80,0.07)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
    }
  }
  for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,245" : "120,50,70"},${0.05 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** honey wainscot panels (1.2 m per repeat across, 0.85 m tall) */
const wainTex = () => ctex("ncHqWain", 512, 384, (g, r) => {
  g.fillStyle = "#c88a4a"; g.fillRect(0, 0, 512, 384);
  for (let k = 0; k < 30; k++) { g.strokeStyle = "rgba(110,60,20,0.16)"; g.lineWidth = 2; g.beginPath(); const y = r() * 384; g.moveTo(0, y); g.bezierCurveTo(170, y + 8, 340, y - 8, 512, y + 3); g.stroke(); }
  for (const x of [0, 256]) {
    g.fillStyle = "#b47838"; g.beginPath(); g.roundRect(x + 26, 40, 204, 300, 14); g.fill();
    g.strokeStyle = "rgba(70,36,10,0.7)"; g.lineWidth = 5; g.beginPath(); g.roundRect(x + 26, 40, 204, 300, 14); g.stroke();
    g.fillStyle = "rgba(255,226,170,0.28)"; g.fillRect(x + 32, 46, 192, 7);
    g.fillStyle = "rgba(60,30,10,0.25)"; g.fillRect(x + 32, 326, 192, 8);
  }
  g.fillStyle = "rgba(60,30,10,0.55)"; g.fillRect(0, 376, 512, 8);
});
/** honey floorboards (planks along z), 2.4 x 2.4 m per repeat */
export const boardsTex = () => ctex("ncHqBoards", 1024, 1024, (g, r) => {
  const n = 10, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c99258", "#bc8650", "#d39c62", "#b57e48", "#c48c54"][i % 5]; g.fillRect(i * w, 0, w, 1024);
    for (let k = 0; k < 9; k++) { g.strokeStyle = "rgba(100,55,20,0.17)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 7, 340, x - 7, 680, x + 3, 1024); g.stroke(); }
    g.fillStyle = "rgba(50,24,10,0.7)"; g.fillRect(i * w, 0, 3, 1024);
    const yj = r() * 1024; g.fillRect(i * w, yj, w, 3);
    for (const y of [yj + 16, yj - 16]) { g.fillStyle = "rgba(40,20,10,0.6)"; g.beginPath(); g.arc(i * w + 12, y, 3.5, 0, TAU); g.arc(i * w + w - 12, y, 3.5, 0, TAU); g.fill(); }
  }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(240,220,190,${0.04 + r() * 0.08})`; g.beginPath(); g.arc(r() * 1024, r() * 1024, 1 + r() * 3, 0, TAU); g.fill(); }
});
/** the soft pink TUNNEL lining (1 m tile): velvety mottling + soft fold shading lines along the passage */
const tunnelTex = () => ctex("ncHqTunnel", 256, 256, (g, r) => {
  g.fillStyle = "#f0a0aa"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    const x = r() * 256, y = r() * 256, rad = 14 + r() * 40;
    for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(255,225,225,0.16)" : "rgba(190,70,100,0.12)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2); }
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,240,240" : "150,50,80"},${0.06 * r()})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
});
/** the stencilled frieze under the ceiling (no words): little pink scallops + gold dots, 1.6 m per repeat */
const friezeTex = () => ctex("ncHqFrieze", 512, 64, (g) => {
  g.fillStyle = "#e88a98"; g.fillRect(0, 0, 512, 64);
  g.fillStyle = "#d8a83a"; g.fillRect(0, 0, 512, 7); g.fillRect(0, 57, 512, 7);
  for (let i = 0; i < 8; i++) {
    const x = i * 64 + 32;
    g.fillStyle = "#ffd2d8"; g.beginPath(); g.arc(x, 20, 22, 0, Math.PI); g.fill();
    g.strokeStyle = "rgba(120,40,60,0.6)"; g.lineWidth = 3; g.beginPath(); g.arc(x, 20, 22, 0, Math.PI); g.stroke();
    g.fillStyle = "#f4c84a"; g.beginPath(); g.arc(x + 32, 44, 5, 0, TAU); g.fill();
  }
});
/** a wordless brass GAUGE face (a dial with a coloured arc + a needle) */
const gaugeTex = (v: number) => ctex("ncHqGauge" + v, 256, 256, (g) => {
  g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(128, 128, 104, 0, TAU); g.fill(); g.lineWidth = 4; g.stroke();
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 14; g.strokeStyle = "#3cae5a"; g.beginPath(); g.arc(128, 128, 76, a0, a0 + (a1 - a0) * 0.6); g.stroke();
  g.strokeStyle = "#f0b83a"; g.beginPath(); g.arc(128, 128, 76, a0 + (a1 - a0) * 0.6, a0 + (a1 - a0) * 0.8); g.stroke();
  g.strokeStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 76, a0 + (a1 - a0) * 0.8, a1); g.stroke();
  for (let i = 0; i <= 10; i++) { const a = a0 + ((a1 - a0) * i) / 10; g.strokeStyle = INK; g.lineWidth = i % 5 ? 3 : 5; g.beginPath(); g.moveTo(128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88); g.lineTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.stroke(); }
  const na = a0 + (a1 - a0) * (v ? 0.35 : 0.62);
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 74, 128 + Math.sin(na) * 74); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(96, 80, 36, 16, -0.6, 0, TAU); g.fill();
});
/** THE OUTSIDE seen through a nostril opening. Day: the golden low-sun sky, a sun glow, long clouds, BEAN's street's rooftops + a
 *  gold tree along the bottom. Night (tilt): a navy sky, the MOON + its halo, stars, dark rooftops; painted UPRIGHT for the rolled
 *  room (rot = the texture's in-plane turn so "up" stays up after the roll). */
const outsideTex = (night: boolean, rot: number) => ctex("ncHqOut" + (night ? "N" : "D") + rot.toFixed(2), 512, 512, (g, r) => {
  g.translate(256, 256); g.rotate(rot); g.translate(-256, -256);
  const sky = g.createLinearGradient(0, 0, 0, 512);
  if (night) { sky.addColorStop(0, "#0e1a44"); sky.addColorStop(0.6, "#22386e"); sky.addColorStop(1, "#3a5490"); }
  else { sky.addColorStop(0, "#9ec4ee"); sky.addColorStop(0.35, "#ffd8a8"); sky.addColorStop(0.75, "#ffe8b8"); sky.addColorStop(1, "#fff0c8"); }
  g.fillStyle = sky; g.fillRect(-100, -100, 712, 712);
  if (night) {
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,250,220,${0.4 + 0.6 * r()})`; g.beginPath(); g.arc(r() * 512, r() * 330, 0.8 + r() * 1.8, 0, TAU); g.fill(); }
    const hal = g.createRadialGradient(330, 170, 10, 330, 170, 150); hal.addColorStop(0, "rgba(220,235,255,0.7)"); hal.addColorStop(1, "rgba(120,150,220,0)");
    g.fillStyle = hal; g.fillRect(150, 0, 362, 340);
    g.fillStyle = "#fff8dc"; g.beginPath(); g.arc(330, 170, 46, 0, TAU); g.fill();
    g.fillStyle = "rgba(200,200,180,0.35)"; for (const [x, y, s] of [[318, 158, 10], [345, 185, 7], [326, 192, 5]]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  } else {
    const sun = g.createRadialGradient(256, 250, 10, 256, 250, 230); sun.addColorStop(0, "rgba(255,255,235,1)"); sun.addColorStop(0.25, "rgba(255,236,180,0.8)"); sun.addColorStop(1, "rgba(255,200,140,0)");
    g.fillStyle = sun; g.fillRect(0, 0, 512, 512);
    for (const [x, y, w] of [[90, 120, 170], [380, 90, 200], [260, 170, 140]] as [number, number, number][]) { g.fillStyle = "rgba(255,190,170,0.55)"; g.beginPath(); g.ellipse(x, y, w / 2, 13, 0, 0, TAU); g.fill(); g.fillStyle = "rgba(255,236,210,0.6)"; g.beginPath(); g.ellipse(x - 10, y - 5, w / 2.6, 7, 0, 0, TAU); g.fill(); }
  }
  // the street's rooftops + chimneys + a round tree along the bottom (soft, low contrast: it is FAR away + hazy)
  const roofC = night ? "#1a2448" : "#e0a88a", treeC = night ? "#1e2c4e" : "#f0b050";
  g.fillStyle = treeC; for (const [x, y, s] of [[420, 380, 60], [460, 400, 50], [390, 405, 44]]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.fillStyle = roofC;
  let x = -20; const q = rng(night ? 91 : 92);
  while (x < 560) { const w = 70 + q() * 70, h = 60 + q() * 50; g.beginPath(); g.moveTo(x, 512); g.lineTo(x, 470 - h * 0.4); g.lineTo(x + w / 2, 440 - h * 0.6); g.lineTo(x + w, 470 - h * 0.4); g.lineTo(x + w, 512); g.fill(); g.fillRect(x + w * 0.65, 430 - h * 0.6, 12, 30); x += w + 4; }
  if (night) { g.fillStyle = "#ffd27a"; for (let i = 0; i < 6; i++) g.fillRect(20 + i * 86 + q() * 30, 478 + q() * 20, 9, 11); }
  const hz = g.createLinearGradient(0, 380, 0, 512); hz.addColorStop(0, night ? "rgba(60,80,140,0)" : "rgba(255,230,190,0)"); hz.addColorStop(1, night ? "rgba(60,80,140,0.45)" : "rgba(255,236,200,0.55)");
  g.fillStyle = hz; g.fillRect(-100, 380, 712, 240);
});

// ---------------------------------------------------------------- geometry helpers
/** the gate outline in (u = x, v = y): bottom-left, up, the arch over the top, down, bottom-right (open at the bottom) */
const archPath = (gx: number, hw: number, spring: number, n = 24): THREE.Vector2[] => {
  const p: THREE.Vector2[] = [new THREE.Vector2(gx - hw, 0), new THREE.Vector2(gx - hw, spring)];
  for (let i = 1; i < n; i++) { const a = Math.PI - (Math.PI * i) / n; p.push(new THREE.Vector2(gx + Math.cos(a) * hw, spring + Math.sin(a) * hw)); }
  p.push(new THREE.Vector2(gx + hw, spring), new THREE.Vector2(gx + hw, 0));
  return p;
};
/** the ribbed TUNNEL: the gate profile swept along -z (FZ -> TZ), its walls pushed INWARD by soft turbinate folds (two per side) and
 *  rib rings every 0.5 m (zero at the floor + at the mouth, so the gate edge meets the wall exactly) */
const tunnelGeo = (gx: number) => {
  const prof = archPath(gx, GHW, GSPR, 28);
  // resample the profile evenly (~0.05 m)
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < prof.length - 1; i++) { const a = prof[i], b = prof[i + 1], n = Math.max(1, Math.ceil(a.distanceTo(b) / 0.05)); for (let k = 0; k < n; k++) pts.push(a.clone().lerp(b, k / n)); }
  pts.push(prof[prof.length - 1].clone());
  const NZ = 80, pos: number[] = [], uv: number[] = [], idx: number[] = [], np = pts.length;
  const s: number[] = [0]; for (let i = 1; i < np; i++) s.push(s[i - 1] + pts[i].distanceTo(pts[i - 1]));
  for (let k = 0; k <= NZ; k++) {
    const u = k / NZ, z = FZ - TL * u, mouth = smooth(u / 0.06);
    const rib = 0.03 * Math.pow(0.5 + 0.5 * Math.cos(((z - FZ) / 0.5) * TAU), 3);
    for (let i = 0; i < np; i++) {
      const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(np - 1, i + 1)];
      const t = new THREE.Vector2(b.x - a.x, b.y - a.y).normalize(), nIn = new THREE.Vector2(t.y, -t.x);   // inward (the path runs ccw round the hole)
      const side = p.y < GSPR + 0.01 ? 1 : 0;
      const turb = side * (0.07 * Math.exp(-Math.pow((p.y - 0.62) / 0.2, 2)) + 0.055 * Math.exp(-Math.pow((p.y - 1.38) / 0.18, 2)));
      const floorK = smooth(p.y / 0.18);
      const d = (turb + rib) * floorK * mouth;
      pos.push(p.x + nIn.x * d, p.y + nIn.y * d, z); uv.push(s[i], (FZ - z));
    }
  }
  for (let k = 0; k < NZ; k++) for (let i = 0; i < np - 1; i++) { const a = k * np + i, b = a + 1, c = a + np, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a shadow-only plate (casts the world sun's shadow, draws nothing: NOINK, no colour, no depth) */
const shadowPlate = (w: number, h: number) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  m.castShadow = true; m.receiveShadow = false; m.layers.set(NOINK); m.frustumCulled = false;
  return m;
};

export class HqShell {
  root = new THREE.Group();
  /** the room (HQ-local coordinates); in TILT it sits at TILTD.shellPos (relative to TILT) rolled TILTD.roll */
  private room = new THREE.Group();
  private out: THREE.MeshBasicMaterial[] = [];
  private shut: THREE.Mesh[][] = [];
  private blind: THREE.Mesh[] = [];
  private lampM: THREE.MeshLambertMaterial | null = null;
  private flaskM: THREE.MeshLambertMaterial[] = [];
  private workM: THREE.MeshBasicMaterial | null = null;
  constructor(readonly tilted = false) {
    const R = this.room;
    this.root.add(R);
    if (tilted) { this.root.position.set(...TILT); R.position.set(TILTD.shellPos[0] - TILT[0], TILTD.shellPos[1] - TILT[1], TILTD.shellPos[2] - TILT[2]); R.rotation.z = TILTD.roll; }
    else this.root.position.set(...HQ);
    const B = new Bat(), BNC = new Bat();
    const plain = hm("ncHqPlainV", { vertexColors: true }), brass = hp("ncHqBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const wallM = hm("ncHqWall", { map: rep2(plasterTex("w", "#f4b0b0"), 0.5, 0.5), side: THREE.DoubleSide });
    const boardsM = hm("ncHqFloor", { map: rep2(boardsTex(), 1 / 2.4, 1 / 2.4), side: THREE.DoubleSide });
    const wainM = hm("ncHqWainM", { map: rep2(wainTex(), 1 / 1.2, 1 / 0.85) });
    // ================================================== the FLOOR, the side walls (the old LEFT wall is the TILT's floor), the back wall
    {
      const fl = new THREE.PlaneGeometry(X1 - X0, BZ - FZ).rotateX(-Math.PI / 2).translate(0, 0, (FZ + BZ) / 2);
      const u = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), -p.getZ(i));
      addM(fl, boardsM, false);
      for (const sd of [-1, 1]) {
        const g = new THREE.PlaneGeometry(BZ - FZ, H + VR + 0.1).rotateY(sd < 0 ? Math.PI / 2 : -Math.PI / 2).translate(sd * D.halfW, (H + VR + 0.1) / 2, (FZ + BZ) / 2);
        const uu = g.getAttribute("uv") as THREE.BufferAttribute, pp = g.getAttribute("position") as THREE.BufferAttribute;
        // the TILT's new floor (the old LEFT wall) is boards with the planks running along z, like the real floor
        const boards = tilted && sd < 0;
        for (let i = 0; i < pp.count; i++) uu.setXY(i, boards ? pp.getY(i) : pp.getZ(i), boards ? -pp.getZ(i) : pp.getY(i));
        addM(g, boards ? boardsM : wallM);
        if (!boards) B.box(wainM, sd * D.halfW - sd * 0.03, 0, FZ, sd * D.halfW, 0.85, BZ, "#ffffff");
        if (!boards) B.box(plain, sd * D.halfW - sd * 0.06, 0.85, FZ, sd * D.halfW, 0.92, BZ, "#9a5a2a");
      }
      addM(new THREE.PlaneGeometry(X1 - X0, H + VR).rotateY(Math.PI).translate(0, (H + VR) / 2, BZ), wallM);
    }
    // ================================================== the VAULTS (transverse barrels, crowns along x) + honey beams at the bays
    {
      const nz = Math.round((BZ - FZ) / 0.1), g = new THREE.PlaneGeometry(X1 - X0, BZ - FZ, 8, nz).rotateX(Math.PI / 2).translate(0, 0, (FZ + BZ) / 2);
      const p = g.getAttribute("position") as THREE.BufferAttribute, u = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { p.setY(i, vaultY(p.getZ(i))); u.setXY(i, p.getX(i), p.getZ(i)); }
      g.computeVertexNormals();
      addM(g, hm("ncHqVault", { map: rep2(plasterTex("v", "#f8c4c0"), 0.5, 0.5), side: THREE.DoubleSide }));
      for (let z = FZ + BAY; z < BZ - 0.1; z += BAY) B.box(plain, X0, H - 0.14, z - 0.09, X1, H + 0.04, z + 0.09, "#a86a32");
      B.box(plain, X0, H - 0.1, FZ, X1, H + 0.02, FZ + 0.08, "#a86a32");                                         // the front cornice beam
    }
    // ================================================== THE FRONT WALL: plaster with the two arched gates, wainscot, frieze, rims, brass
    {
      const outline: THREE.Vector2[] = [new THREE.Vector2(X0, 0)];
      for (const gx of GX) outline.push(...archPath(gx, GHW, GSPR, 32));
      outline.push(new THREE.Vector2(X1, 0), new THREE.Vector2(X1, H), new THREE.Vector2(X0, H));
      const sh = new THREE.Shape(outline), g = new THREE.ShapeGeometry(sh, 32);
      const p = g.getAttribute("position") as THREE.BufferAttribute, u = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { u.setXY(i, p.getX(i), p.getY(i)); p.setZ(i, FZ); }
      addM(g, wallM);
      // the wainscot (kept OUT of the gates + their rims), its cap rail; the frieze under the cornice (1.2 cm proud)
      const wSeg: [number, number][] = [[X0, GX[0] - GHW - 0.13], [GX[0] + GHW + 0.13, GX[1] - GHW - 0.13], [GX[1] + GHW + 0.13, X1]];
      for (const [a, b] of wSeg) {
        const g2 = new THREE.PlaneGeometry(b - a, 0.85).translate((a + b) / 2, 0.425, FZ + 0.012), uu = g2.getAttribute("uv") as THREE.BufferAttribute, pp = g2.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < pp.count; i++) uu.setXY(i, pp.getX(i) / 1.2, pp.getY(i) / 0.85);
        addM(g2, hm("ncHqWainF", { map: rep2(wainTex(), 1, 1) }), false);
        B.box(plain, a, 0.85, FZ, b, 0.91, FZ + 0.05, "#9a5a2a");
        B.box(plain, a, 0, FZ, b, 0.1, FZ + 0.03, "#7a4220");
      }
      const fr = new THREE.PlaneGeometry(X1 - X0, 0.2).translate(0, H - 0.25, FZ + 0.012), fu = fr.getAttribute("uv") as THREE.BufferAttribute, fp = fr.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < fp.count; i++) fu.setXY(i, fp.getX(i) / 1.6, fu.getY(i));
      addM(fr, hm("ncHqFriezeM", { map: rep2(friezeTex(), 1, 1) }), false);
      // the gate RIMS: a soft fleshy rounded moulding round each arch (a tube half sunk in the wall), brass keystones + rivets
      const rimM = hm("ncHqRim", { color: "#e47c8c" });
      for (const gx of GX) {
        const path = archPath(gx, GHW + 0.06, GSPR, 32).map((v) => V3(v.x, v.y, FZ + 0.01));
        path[0].y = -0.02; path[path.length - 1].y = -0.02;
        const curve = new THREE.CatmullRomCurve3(path, false, "centripetal");
        addM(new THREE.TubeGeometry(curve, 160, 0.105, 12, false), rimM);
        B.rbox(brass, 0.2, 0.3, 0.1, 0.03, TRS(gx, GSPR + GHW + 0.16, FZ + 0.06), "#d8a83a");
        for (const s of [-1, 1]) B.rbox(brass, 0.24, 0.1, 0.1, 0.03, TRS(gx + s * (GHW + 0.06), 0.06, FZ + 0.06), "#c8982a");
        for (let k = 0; k <= 14; k++) {
          const a = Math.PI - (Math.PI * k) / 14, rr = GHW + 0.27;
          if (k === 7) continue;
          B.sph(brass, TRS(gx + Math.cos(a) * rr, GSPR + Math.sin(a) * rr, FZ + 0.012, 0, 0, 0, 0.028), 8, "#d8a83a");
        }
        for (let y = 0.35; y < GSPR; y += 0.32) for (const s of [-1, 1]) B.sph(brass, TRS(gx + s * (GHW + 0.27), y, FZ + 0.012, 0, 0, 0, 0.028), 8, "#d8a83a");
      }
      // brass air DUCTS up the outer corners of the front wall + a duct along each side wall, wordless gauges low beside the gates
      for (const sd of [-1, 1]) {
        const x = sd * 3.25;
        B.cyl(brass, 0.09, 0.09, H - 0.2, 14, TRS(x, (H - 0.2) / 2, FZ + 0.14), "#c8982a");
        for (const y of [0.6, 1.9, 3.2]) B.cyl(brass, 0.115, 0.115, 0.08, 14, TRS(x, y, FZ + 0.14), "#e0b850");
        B.torus(brass, 0.25, 0.09, TRS(x + sd * 0.25, H - 0.2, FZ + 0.14, 0, 0, sd < 0 ? 0 : Math.PI / 2), "#c8982a", Math.PI / 2);
        B.cyl(brass, 0.09, 0.09, BZ - FZ, 14, TRS(sd * (D.halfW - 0.16), H - 0.45, (FZ + BZ) / 2, 0, Math.PI / 2), "#c8982a");
        for (let z = FZ + 1; z < BZ; z += 1.6) B.box(brass, sd * D.halfW - 0.02, H - 0.62, z - 0.03, sd * D.halfW - sd * 0.3, H - 0.56, z + 0.03, "#8a6a2a");
        const gm = hm("ncHqGaugeM" + sd, { map: gaugeTex(sd > 0 ? 1 : 0) });
        const gg = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), gm); gg.position.set(sd * 2.55, 1.55, FZ + 0.07); R.add(gg);
        B.cyl(brass, 0.19, 0.19, 0.06, 28, TRS(sd * 2.55, 1.55, FZ + 0.035, 0, Math.PI / 2), "#c8982a");
        B.rod(brass, V3(sd * 2.55, 1.36, FZ + 0.05), V3(sd * 2.55, 0.92, FZ + 0.05), 0.022, 8, "#c8982a");
      }
    }
    // ================================================== THE TUNNELS, the outsides, the shadow-only shutters + blind plates
    {
      const tunM = hm("ncHqTunM", { map: rep2(tunnelTex(), 1, 1), side: THREE.DoubleSide });
      const tFloorM = hm("ncHqTunFloor", { map: rep2(tunnelTex(), 1, 1), color: "#e8b0a8" });
      GX.forEach((gx, i) => {
        // the tunnel lining: NOINK (its soft ribs would ink into busy black stripes), and it casts NO sun shadow (the front wall + the far
        // shutters shape the light: the sun lies golden along the tunnel's floor + lit wall)
        const tm = addM(tunnelGeo(gx), tunM, false); tm.layers.set(NOINK);
        const tf = new THREE.PlaneGeometry(D.gateW + 0.02, TL).rotateX(-Math.PI / 2).translate(gx, 0, (FZ + TZ) / 2);
        addM(tf, tFloorM, false);
        // the far rim: a soft round lip round the opening (the NOSTRIL), then the outside backdrop 0.7 m beyond
        const lip = archPath(gx, GHW - 0.02, GSPR, 32).map((v) => V3(v.x, v.y, TZ + 0.02)); lip[0].y = -0.02; lip[lip.length - 1].y = -0.02;
        addM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lip, false, "centripetal"), 120, 0.07, 10, false), hm("ncHqLip", { color: "#e47c8c" }));
        const om = new THREE.MeshBasicMaterial({ map: outsideTex(tilted, tilted ? Math.PI / 2 : 0), fog: false, color: new THREE.Color(1.6, 1.5, 1.4) });
        const bd = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), om); bd.position.set(gx, GSPR / 2 + 0.2, TZ - 0.7); bd.layers.set(NOINK); R.add(bd);
        this.out.push(om);
        // shadow-only shutters at the far end: two side plates closing toward the middle (narrow the beam), + the blind plate at the gate
        const L = shadowPlate(D.gateW, 4.6), Rt = shadowPlate(D.gateW, 4.6);
        for (const m of [L, Rt]) { m.position.set(gx, 2.3, TZ + 0.12); R.add(m); }
        this.shut.push([L, Rt]);
        const bl = shadowPlate(D.gateW + 0.3, D.gateH + 0.1); bl.position.set(gx, 0, FZ + 0.03); R.add(bl); this.blind.push(bl);
        // the outside's far "ground" so no sky gap shows under the backdrop
        const gnd = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: tilted ? "#1a2448" : "#f0c898", fog: false }));
        gnd.position.set(gx, -0.01, TZ - 0.35); gnd.layers.set(NOINK); R.add(gnd);
        void i;
      });
    }
    // ================================================== LAMPS + FLASK SHELVES (the day room only: gravity in the TILT)
    if (!tilted) {
      this.lampM = hm("ncHqLampGl", { color: "#fff4d8", emissive: "#ffb060", emissiveIntensity: 0.9 }) as THREE.MeshLambertMaterial;
      for (const [x, y, z] of HQ_LAMPS) {
        const top = vaultY(z);
        B.rod(brass, V3(x, top, z), V3(x, y + 0.2, z), 0.012, 6, "#6a4a2a");
        B.lathe(brass, [[0.02, 0.32], [0.06, 0.3], [0.17, 0.18], [0.23, 0.08], [0.24, 0.05], [0.22, 0.05], [0.16, 0.15], [0.05, 0.27], [0.02, 0.29]], TRS(x, y - 0.12, z), 24, "#d8a83a");
        const gl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), this.lampM); gl.position.set(x, y - 0.05, z); R.add(gl);
      }
      // glass shelves: brass brackets + a glass board; flasks (glowing liquid bodies + pale glass necks), test-tube racks
      const glassM = hp("ncHqGlass", { color: "#d8f0f4", shininess: 90, specular: "#ffffff" });
      const LIQ = ["#b070ff", "#40e0ff", "#a0ff50", "#ff70c0", "#60a0ff"];
      this.flaskM = LIQ.map((c, i) => hm("ncHqLiq" + i, { color: c, emissive: c, emissiveIntensity: 0.2 }) as THREE.MeshLambertMaterial);
      const q = rng(6601);
      const shelf = (cx: number, y: number, w: number) => {
        B.box(glassM, cx - w / 2, y - 0.02, FZ, cx + w / 2, y + 0.02, FZ + 0.26, "#d8f0f4");
        for (const s of [-1, 1]) { B.box(brass, cx + s * (w / 2 - 0.08) - 0.02, y - 0.2, FZ, cx + s * (w / 2 - 0.08) + 0.02, y - 0.02, FZ + 0.24, "#c8982a"); }
        let x = cx - w / 2 + 0.1;
        while (x < cx + w / 2 - 0.1) {
          const kind = Math.floor(q() * 3), m = this.flaskM[Math.floor(q() * LIQ.length)], z = FZ + 0.13;
          if (kind === 0) {        // a round-bottom flask
            const r0 = 0.07 + q() * 0.03;
            BNC.sph(m, TRS(x, y + 0.02 + r0, z, 0, 0, 0, r0), 14);
            BNC.cyl(glassM, 0.022, 0.026, 0.12, 10, TRS(x, y + 0.02 + 2 * r0 + 0.04, z), "#d8f0f4");
            x += 2 * r0 + 0.06;
          } else if (kind === 1) { // a conical flask
            const h = 0.16 + q() * 0.06;
            BNC.lathe(m, [[0.001, 0], [0.08, 0], [0.085, 0.01], [0.03, h * 0.75], [0.001, h * 0.75]], TRS(x, y + 0.02, z), 16);
            BNC.cyl(glassM, 0.024, 0.03, h * 0.3, 10, TRS(x, y + 0.02 + h * 0.9, z), "#d8f0f4");
            x += 0.2;
          } else {                 // a rack of three test tubes
            B.box(plain, x - 0.09, y + 0.02, z - 0.04, x + 0.09, y + 0.05, z + 0.04, "#8a5a2a");
            for (let k = -1; k <= 1; k++) { const mm = this.flaskM[(k + 5 + Math.floor(x * 7)) % LIQ.length]; BNC.add(new THREE.CapsuleGeometry(0.018, 0.12, 3, 8), mm, TRS(x + k * 0.055, y + 0.12, z)); }
            x += 0.24;
          }
        }
      };
      shelf(-1.42, 3.42, 0.88); shelf(1.42, 3.42, 0.88);
      for (const sd of [-1, 1]) { shelf(sd * 2.8, 1.55, 1.1); shelf(sd * 2.8, 2.35, 1.1); }
    } else {
      // the TILT: upright caged WORK LAMPS (gravity-correct) in the un-rolled root: two bulkheads on the new right wall (the old floor) +
      // a little floor lantern by the front wall, bottom left
      this.workM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 1.0, 0.55), fog: false, toneMapped: false });
      const U = new Bat(), iron = hm("ncTlIron", { vertexColors: true });
      TILT_LAMPS.forEach(([x, y, z], i) => {
        if (i < 2) {
          U.box(iron, x - 0.02, y - 0.2, z - 0.14, x + 0.12, y + 0.2, z + 0.14, "#3a3640");
          const gl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 10, 0, TAU, 0, Math.PI), this.workM!); gl.rotation.z = Math.PI / 2; gl.scale.set(1, 0.8, 1); gl.position.set(x - 0.02, y, z); this.root.add(gl);
          for (let k = -1; k <= 1; k++) U.torus(iron, 0.125, 0.008, TRS(x - 0.06, y + k * 0.06, z, Math.PI / 2, 0, 0, [1, 1, 1]), "#3a3640", Math.PI);
        } else {
          U.cyl(iron, 0.12, 0.14, 0.06, 14, TRS(x, 0.03, z), "#3a3640");
          U.cyl(iron, 0.1, 0.1, 0.04, 14, TRS(x, 0.42, z), "#3a3640");
          const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.32, 14), this.workM!); gl.position.set(x, 0.22, z); this.root.add(gl);
          for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU; U.rod(iron, V3(x + Math.cos(a) * 0.1, 0.05, z + Math.sin(a) * 0.1), V3(x + Math.cos(a) * 0.1, 0.42, z + Math.sin(a) * 0.1), 0.008, 5, "#3a3640"); }
          U.torus(iron, 0.06, 0.01, TRS(x, 0.5, z, 0, Math.PI / 2), "#3a3640");
        }
      });
      U.build(this.root, true);
    }
    B.build(R, true); BNC.build(R, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const G = [0, 1];
    if (this.tilted) {
      const open = gateOpen(id, t);
      for (const i of G) { this.setShut(i, open[i]); this.blind[i].visible = false; this.out[i].color.setScalar(0.55 + 0.75 * open[i]); }
      return;
    }
    const Hs = hqAt(id, t), open = gateOpen(id, t);
    for (const i of G) {
      this.setShut(i, open[i]);
      const bl = Hs.blinds, bh = (D.gateH + 0.1) * bl;                                                    // the blind plate drops from the top
      this.blind[i].visible = bl > 0.001; this.blind[i].scale.y = Math.max(0.001, bl); this.blind[i].position.y = D.gateH + 0.1 - bh / 2;
      this.out[i].color.setScalar((0.3 + 1.45 * open[i]) * (1 - 0.85 * Hs.blinds));   // (QA fix B#11) the off-shift tunnel reads DIM
    }
    // the lamps: warm by day -> cool blue LAB lamps (the look ramp hq -> lab, 481-497); the flasks glow up with the lab
    const labK = labRamp(id, f);
    if (this.lampM) { this.lampM.emissive.setRGB(1.0 - 0.7 * labK, 0.69 - 0.05 * labK, 0.38 + 0.62 * labK); this.lampM.emissiveIntensity = 0.9 + 0.3 * labK; }
    for (const m of this.flaskM) m.emissiveIntensity = 0.22 + 0.95 * labK;
  }
  /** narrow tunnel i's far opening to the fraction `open` of its width (two shadow-only plates sliding in from the sides) */
  private setShut(i: number, open: number) {
    const gx = GX[i], w = D.gateW, c = (1 - Math.max(0, Math.min(1, open))) / 2;
    const [L, Rr] = this.shut[i];
    L.position.x = gx - w / 2 - w / 2 + c * w; Rr.position.x = gx + w / 2 + w / 2 - c * w;
    L.visible = Rr.visible = c > 0.002;
  }
}
/** how open each tunnel's far end is [LEFT, RIGHT] (0..1 of the gate width: the beam's width). HQ: the RIGHT one works until the swap
 *  283-300, then the LEFT; the idle one narrows to a sliver; the RIGHT one is squeezed shut by the swell 342-358. TILT: the BOTTOM (LEFT)
 *  one narrows as it sags shut (tiltAt.squash), the TOP (RIGHT) one opens up (tiltAt.glow). */
export const gateOpen = (id: number, t: number): [number, number] => {
  if (id === 10) { const T = tiltAt(id, t); return [0.55 * (1 - 0.85 * T.squash), 0.35 + 0.65 * T.glow]; }
  const Hs = hqAt(id, t), work = inShift(id) || inLab(id) ? Hs.work : 0;
  return [0.22 + 0.78 * work, (0.22 + 0.78 * (1 - work)) * (1 - 0.9 * Hs.swell)];
};
/** 0..1: how far the hq -> lab turn has gone at (id, f) (LOOK_RAMPS, same rule as world.lookAt) */
export const labRamp = (id: number, f: number) => {
  const s = SHOTS[id - 1], look: Look = s.look;
  if (look === "lab") return 1;
  if (look !== "hq") return 0;
  for (const r of LOOK_RAMPS) if (r[1] === "lab" && r[4] === s.place && r[2] >= s.a && r[2] < s.b) return smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
  return 0;
};
