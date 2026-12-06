// OWNER: agent a (sets). THE BRAIN CINEMA (local to CINEMA, sets_layout CND; shots 6 "house" -> "proj" 540-552 (THE TURN), 7-9 "proj").
// A cosy ART-DECO cinema inside the head (technique: finger's FINAL sets_theatre.ts drape + gold, merged batches):
//   * a pink BRAIN-FOLD ceiling (inked sulci) with a gold cornice + three hanging globe lamps (house lights),
//   * deep red velvet walls over a dark wood dado, gold pilasters, 8 warm SCONCES (CN_SCONCES; their glass + the globes + the footlights
//     follow cinemaAt.house: lit in "house", they die 540-548 as the projector bangs on (lightfx draws the beam = the visible cause)),
//   * THE VERTICAL SCREEN: a gilded frame round the picture (the picture itself is body's canvas: left EMPTY), red curtains pulled wide
//     (kept BEHIND the frame plane, z <= -7.41, so the painter's lane in front stays clear), a scalloped valance + a deco sunburst,
//   * 6 rows x 11 plush red seats on the SEAT_Z / SEAT_PITCH grid (the crew sit at CREW_X in row 1), aisle runners + step lights,
//   * THE BOOTH high in the back wall (sets_layout BOOTH: a cream deco box, a wide gold-framed window, the round projector PORT at PROJ_L,
//     a wooden post at SWITCH_L's x for body's BIG SWITCH, a calm teal interior, a film-strip fascia, reels), under it two doors + the
//     green running-bean door light (no words) + a popcorn cart glowing in the corner (house).
// The hall shell never casts (sun = the projector key from the back); seats, booth + frame do. Static except the house dimmer.
import * as THREE from "three";
import { CINEMA, SCREEN_C, SCREEN_W, SCREEN_H, SCREEN_Z, CN_HW, CN_H, CN_BACK, BOOTH_Y, cinemaAt } from "./story";
import { BOOTH, CN_SCONCES, SEAT_PITCH, SEAT_K, SEAT_Z } from "./sets_layout";
import { Bat, TRS, MM, V3, flat, wallZ, wallX } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { velvetTex, carpetTex } from "./sets_btex";

const TAU = Math.PI * 2;
const GOLD = "#e8b84a", GOLDK = "#b8862a", CREAM = "#f2dcb4", WOOD = "#5a2a22", TEAL = "#2e6a70", PLUSH = "#c41e36";

/** a plush DRAPE (finger's): a w x h plane with soft vertical folds, uv in metres, troughs darkened by vertex colour */
const drape = (w: number, h: number, a: number, p: number, su: number, sv: number, seed: number, mx: THREE.Matrix4) => {
  const nx = Math.max(16, Math.round(w * 14)), g = new THREE.PlaneGeometry(w, h, nx, 4);
  const pos = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), ph = (x / p) * TAU + seed + 0.7 * Math.sin(x * 1.3 + seed), s = Math.sin(ph);
    pos.setZ(i, a * s * (0.9 + 0.1 * Math.sin(y * 0.8 + seed)));
    uv.setXY(i, (x + w / 2) / su, (y + h / 2) / sv);
    const c = 0.62 + 0.38 * (0.5 + 0.5 * s); col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.applyMatrix4(mx); g.computeVertexNormals();
  return g;
};

// ---------------------------------------------------------------- textures (cached, "bsCn...")
/** the BRAIN-FOLD ceiling (whole ceiling, 10 x 13.6 m): rosy pink with meandering inked sulci + soft gyrus highlights */
const ceilTex = () => ctex("bsCnCeil", 1024, 1400, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1400); gr.addColorStop(0, "#c25a7c"); gr.addColorStop(1, "#b44e70");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1400);
  g.lineCap = "round"; g.lineJoin = "round";
  const paths: [number, number][][] = [];
  for (let i = 0; i < 110; i++) {
    let x = r() * 1024, y = r() * 1400, a = r() * TAU, va = 0; const pts: [number, number][] = [[x, y]];
    const n = 14 + Math.floor(r() * 26);
    for (let k = 0; k < n; k++) { va = 0.75 * va + (r() - 0.5) * 0.9; a += va; x += Math.cos(a) * 14; y += Math.sin(a) * 14; pts.push([x, y]); }
    paths.push(pts);
  }
  const stroke = (pts: [number, number][], dx: number, dy: number) => { g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy))); g.stroke(); };
  // fat GYRI: an inked sausage per path (dark rim, pink body, a soft top highlight); the gaps between read as the sulci
  for (const p of paths) {
    g.strokeStyle = "#8a2e50"; g.lineWidth = 34; stroke(p, 0, 0);
    g.strokeStyle = "#ee9cb2"; g.lineWidth = 25; stroke(p, 0, 0);
    g.strokeStyle = "rgba(255,214,226,0.75)"; g.lineWidth = 8; stroke(p, -4, -4);
  }
});
/** the hall floor: deep plum carpet with a small gold lattice (1 m tile) */
const floorTex = () => ctex("bsCnFloor", 256, 256, (g, r) => {
  g.fillStyle = "#4a1a3a"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,200,220"},${0.05 + 0.05 * r()})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
  g.strokeStyle = "rgba(230,176,80,0.55)"; g.lineWidth = 3;
  for (const [x, y] of [[0, 0], [128, 128], [256, 0], [0, 256], [256, 256]]) { g.beginPath(); g.moveTo(x, y - 22); g.lineTo(x + 22, y); g.lineTo(x, y + 22); g.lineTo(x - 22, y); g.closePath(); g.stroke(); }
  g.fillStyle = "rgba(255,120,160,0.4)"; for (const [x, y] of [[128, 0], [0, 128], [256, 128], [128, 256]]) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
});
/** the curtain velvet: rich red with a vertical sheen (1 x 2 m tile) */
const redTex = () => ctex("bsCnRed", 256, 512, (g, r) => {
  g.fillStyle = "#c81e34"; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "60,0,10" : "255,150,160"},${0.05 + 0.06 * r()})`; g.fillRect(r() * 256, r() * 512, 1.5, 3 + r() * 6); }
});
/** the VALANCE: red scallops with a gold braid + tassel fringe (alpha-cut bottom) */
const valTex = () => ctex("bsCnVal", 1024, 128, (g) => {
  g.clearRect(0, 0, 1024, 128);
  const n = 10, w = 1024 / n;
  g.fillStyle = "#b81a30"; g.fillRect(0, 0, 1024, 44);
  for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse(i * w + w / 2, 44, w / 2, 56, 0, 0, Math.PI); g.fill(); }
  g.strokeStyle = "#f4c44c"; g.lineWidth = 8;
  for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse(i * w + w / 2, 44, w / 2 - 4, 52, 0, 0, Math.PI); g.stroke(); }
  g.fillStyle = "#f4c44c"; g.fillRect(0, 8, 1024, 10);
  for (let i = 0; i < n; i++) { const x = i * w + w / 2; g.fillRect(x - 4, 96, 8, 18); g.beginPath(); g.arc(x, 118, 8, 0, TAU); g.fill(); }
  g.strokeStyle = "#3a1020"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 2); g.lineTo(1024, 2); g.stroke();
});
/** the deco SUNBURST over the screen (alpha-cut half fan, gold rays on wine) */
const fanTex = () => ctex("bsCnFan", 1024, 256, (g) => {
  g.clearRect(0, 0, 1024, 256);
  g.fillStyle = "#5a1428"; g.beginPath(); g.ellipse(512, 256, 500, 240, 0, Math.PI, TAU); g.fill();
  for (let i = 0; i <= 18; i++) {
    const a = Math.PI + (i / 18) * Math.PI, b = a + Math.PI / 40;
    g.fillStyle = i % 2 ? "#f4c44c" : "#c8902a";
    g.beginPath(); g.moveTo(512, 256); g.lineTo(512 + Math.cos(a) * 480, 256 + Math.sin(a) * 228); g.lineTo(512 + Math.cos(b) * 480, 256 + Math.sin(b) * 228); g.closePath(); g.fill();
  }
  g.strokeStyle = "#f4c44c"; g.lineWidth = 10; g.beginPath(); g.ellipse(512, 256, 492, 234, 0, Math.PI, TAU); g.stroke();
  g.fillStyle = "#f8d870"; g.beginPath(); g.arc(512, 256, 70, Math.PI, TAU); g.fill();
  g.strokeStyle = "#7a4a10"; g.lineWidth = 4; g.beginPath(); g.arc(512, 256, 70, Math.PI, TAU); g.stroke();
});
/** the booth fascia FILM STRIP (frames of tiny pictures: a sun, an eye, a bean, a house... no words) */
const filmTex = () => ctex("bsCnFilm", 1024, 96, (g, r) => {
  g.fillStyle = "#241a22"; g.fillRect(0, 0, 1024, 96);
  g.fillStyle = "#e8dcc0"; for (let x = 6; x < 1024; x += 24) { g.fillRect(x, 6, 12, 10); g.fillRect(x, 80, 12, 10); }
  const cols = ["#f6c84a", "#7ac0e8", "#f08aa0", "#8ad08a", "#f4a04a"];
  for (let i = 0; i < 12; i++) {
    const x = 8 + i * 84; g.fillStyle = "#cfe4ee"; g.fillRect(x, 22, 76, 52);
    g.fillStyle = cols[i % 5]; const k = i % 4;
    if (k === 0) { g.beginPath(); g.arc(x + 38, 48, 14, 0, TAU); g.fill(); }
    else if (k === 1) { g.beginPath(); g.ellipse(x + 38, 48, 22, 13, 0, 0, TAU); g.fill(); g.fillStyle = "#241a22"; g.beginPath(); g.arc(x + 38, 48, 6, 0, TAU); g.fill(); }
    else if (k === 2) { g.beginPath(); g.ellipse(x + 38, 50, 11, 18, 0, 0, TAU); g.fill(); }
    else { g.fillRect(x + 24, 46, 28, 20); g.beginPath(); g.moveTo(x + 20, 46); g.lineTo(x + 38, 30); g.lineTo(x + 56, 46); g.fill(); }
    g.fillStyle = `rgba(0,0,0,${0.05 + 0.1 * r()})`; g.fillRect(x, 22, 76, 52);
  }
});
/** the DOOR LIGHT gag: a green box with a white RUNNING BEAN dashing into a doorway (no words) */
const exitTex = () => ctex("bsCnExit", 256, 128, (g) => {
  g.fillStyle = "#1a9a4a"; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = "#e8fff0"; g.lineWidth = 6; g.strokeRect(6, 6, 244, 116);
  g.fillStyle = "#e8fff0"; g.fillRect(176, 24, 52, 84); g.fillStyle = "#1a9a4a"; g.fillRect(186, 34, 34, 74);
  g.fillStyle = "#e8fff0";
  g.save(); g.translate(112, 56); g.rotate(0.35); g.beginPath(); g.ellipse(0, 0, 18, 26, 0, 0, TAU); g.fill(); g.restore();
  g.beginPath(); g.arc(124, 24, 11, 0, TAU); g.fill();
  g.lineWidth = 8; g.lineCap = "round"; g.strokeStyle = "#e8fff0";
  g.beginPath(); g.moveTo(104, 74); g.lineTo(84, 96); g.lineTo(66, 92); g.stroke();
  g.beginPath(); g.moveTo(118, 78); g.lineTo(134, 104); g.stroke();
  g.lineWidth = 5; for (const y of [46, 60, 74]) { g.beginPath(); g.moveTo(38, y); g.lineTo(72, y); g.stroke(); }
});
/** the popcorn case: a heap of puffs on warm glass */
const cornTex = () => ctex("bsCnCorn", 256, 256, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#ffd68a"); gr.addColorStop(1, "#f0a040"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { const y = 110 + Math.pow(r(), 0.7) * 146, x = r() * 256; g.fillStyle = r() < 0.8 ? "#fff6dc" : "#ffe08a"; g.beginPath(); g.arc(x, y, 7 + r() * 6, 0, TAU); g.fill(); g.strokeStyle = "rgba(160,90,20,0.5)"; g.lineWidth = 1.5; g.stroke(); }
});

export class CinemaShell {
  root = new THREE.Group();
  private lamp = new THREE.MeshBasicMaterial({ color: "#ffd898", toneMapped: false });      // sconce glass + globes + footlights (house)
  private corn = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
  private LAMP_ON = new THREE.Color(1.25, 0.92, 0.6); private LAMP_OFF = new THREE.Color(0.2, 0.13, 0.12);
  constructor() {
    const R = this.root, B = new Bat(), NC = new Bat(), L = new Bat(), Lc = new Bat();
    R.position.set(...CINEMA);
    const plain = hm("bsCnPlain", { vertexColors: true }), gold = hp("bsCnGold", { vertexColors: true, shininess: 60, specular: "#fff0b0" });
    const plush = hm("bsCnPlush", { vertexColors: true });
    const velvet = hm("bsCnVelvet", { map: rep2(velvetTex(), 1, 1), side: THREE.DoubleSide });
    const redM = hm("bsCnRedM", { map: rep2(redTex(), 1, 1), side: THREE.DoubleSide, vertexColors: true });
    const add = (g: THREE.BufferGeometry, m: THREE.Material, cast = false) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; ms.frustumCulled = false; R.add(ms); return ms; };
    const HW = CN_HW, H = CN_H, BK = CN_BACK, SW = SCREEN_Z - 0.15, [sx, sy, sz] = SCREEN_C, hw = SCREEN_W / 2, hh = SCREEN_H / 2;

    // ---- the shell: floor, velvet walls (screen wall, sides, back), the brain ceiling (never cast) ----
    add(flat(-HW, SW, HW, BK, 0), hm("bsCnFloorM", { map: rep2(floorTex(), 1, 1) }));
    add(wallZ(-HW, HW, 1.0, H, SW), velvet);
    add(wallZ(-HW, HW, 1.0, H, BK), velvet);
    for (const s of [-1, 1]) add(wallX(s * HW, SW, BK, 1.0, H), velvet);
    const ceil = new THREE.PlaneGeometry(2 * HW, BK - SW); ceil.rotateX(Math.PI / 2); ceil.translate(0, H, (SW + BK) / 2);
    add(ceil, hm("bsCnCeilM", { map: ceilTex(), side: THREE.DoubleSide }));
    // dark wood dado + a gold rail all round; a gold cornice under the ceiling
    NC.box(plain, -HW, 0, SW, HW, 1.0, SW + 0.06, WOOD); NC.box(plain, -HW, 0, BK - 0.06, HW, 1.0, BK, WOOD);
    for (const s of [-1, 1]) NC.box(plain, s > 0 ? HW - 0.06 : -HW, 0, SW, s > 0 ? HW : -HW + 0.06, 1.0, BK, WOOD);
    const ring = (y: number, r: number, inset: number, col: string) => {
      const p = [V3(-HW + inset, y, SW + inset), V3(HW - inset, y, SW + inset), V3(HW - inset, y, BK - inset), V3(-HW + inset, y, BK - inset)];
      for (let i = 0; i < 4; i++) NC.rod(gold, p[i], p[(i + 1) % 4], r, 8, col);
    };
    ring(1.0, 0.035, 0.07, GOLD); ring(H - 0.12, 0.09, 0.08, GOLDK); ring(H - 0.3, 0.04, 0.06, GOLD);
    // gold pilasters: two flank the screen, five down each side, three on the back wall
    const pil = (mx: THREE.Matrix4) => {
      NC.box(gold, -0.16, 0, -0.06, 0.16, H - 0.35, 0.06, GOLDK, mx);
      for (const dx of [-0.08, 0, 0.08]) NC.box(gold, dx - 0.02, 1.1, 0.05, dx + 0.02, H - 0.6, 0.08, GOLD, mx);
      NC.box(gold, -0.22, H - 0.6, -0.06, 0.22, H - 0.45, 0.12, GOLD, mx); NC.box(gold, -0.22, 0, -0.06, 0.22, 0.3, 0.12, GOLD, mx);
    };
    for (const s of [-1, 1]) pil(TRS(s * 3.62, 0, SW + 0.07));
    for (const z of [-5.6, -3.4, -1.1, 1.6, 4.0]) { pil(TRS(-HW + 0.07, 0, z, Math.PI / 2)); pil(TRS(HW - 0.07, 0, z, -Math.PI / 2)); }
    for (const x of [-4.0, 2.2, 4.4]) pil(TRS(x, 0, BK - 0.07, Math.PI));

    // ---- THE SCREEN: gilded frame round the picture (picture = body's), curtains behind the frame plane, valance + sunburst ----
    const fw = 0.18, fz0 = sz - 0.06, fz1 = sz + 0.08;
    B.box(gold, sx - hw - fw, sy - hh - fw, fz0, sx + hw + fw, sy - hh, fz1, GOLDK); B.box(gold, sx - hw - fw, sy + hh, fz0, sx + hw + fw, sy + hh + fw, fz1, GOLDK);
    B.box(gold, sx - hw - fw, sy - hh, fz0, sx - hw, sy + hh, fz1, GOLDK); B.box(gold, sx + hw, sy - hh, fz0, sx + hw + fw, sy + hh, fz1, GOLDK);
    const bead = [V3(sx - hw - 0.02, sy - hh - 0.02, fz1), V3(sx + hw + 0.02, sy - hh - 0.02, fz1), V3(sx + hw + 0.02, sy + hh + 0.02, fz1), V3(sx - hw - 0.02, sy + hh + 0.02, fz1)];
    const bead2 = [V3(sx - hw - fw + 0.02, sy - hh - fw + 0.02, fz1), V3(sx + hw + fw - 0.02, sy - hh - fw + 0.02, fz1), V3(sx + hw + fw - 0.02, sy + hh + fw - 0.02, fz1), V3(sx - hw - fw + 0.02, sy + hh + fw - 0.02, fz1)];
    for (let i = 0; i < 4; i++) { B.rod(gold, bead[i], bead[(i + 1) % 4], 0.022, 6, GOLD); B.rod(gold, bead2[i], bead2[(i + 1) % 4], 0.03, 6, GOLD); }
    for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.sph(gold, TRS(sx + cx * (hw + fw / 2), sy + cy * (hh + fw / 2), fz1, 0, 0, 0, 0.11), 12, GOLD);
    // the backing behind the picture (matt black, flush under the canvas) so no velvet ever peeks through the picture's edge
    NC.box(plain, sx - hw - 0.05, sy - hh - 0.05, SW, sx + hw + 0.05, sy + hh + 0.05, sz - 0.07, "#120a10");
    // curtains pulled wide: the fall from under the valance to the floor, tied back at 2.4 m with a gold cord + tassel
    for (const s of [-1, 1]) {
      const x0 = 1.86, x1 = 3.42, w = x1 - x0, cz = sz - 0.08;
      add(drape(w, 6.5, 0.055, 0.34, 1, 2, s > 0 ? 1.3 : 4.1, TRS(s * (x0 + w / 2), 3.25, cz)), redM, true);
      B.torus(gold, 0.36, 0.03, MM(TRS(s * (x0 + w * 0.55), 2.4, cz + 0.02), TRS(0, 0, 0, 0, 0, 0, [1.2, 0.35, 1])), GOLD);
      B.rod(gold, V3(s * (x0 + 0.1), 2.38, cz + 0.07), V3(s * (x0 + 0.1), 1.95, cz + 0.07), 0.04, 8, GOLD, 0.1);
    }
    const val = new THREE.PlaneGeometry(7.2, 0.9); val.translate(0, 6.85, sz - 0.02);
    add(val, hm("bsCnValM", { map: valTex(), transparent: false, alphaTest: 0.5, side: THREE.DoubleSide }));
    NC.box(gold, -3.62, 7.28, sz - 0.08, 3.62, 7.34, sz + 0.02, GOLD);
    const fan = new THREE.PlaneGeometry(3.6, 0.9); fan.translate(0, H - 0.45, SW + 0.02);
    add(fan, hm("bsCnFanM", { map: fanTex(), alphaTest: 0.5, side: THREE.DoubleSide }));
    // the footlight trough under the picture (gold, its little bulbs on the house dimmer); kept behind the painter's lane
    B.box(gold, -1.75, 0, SW + 0.01, 1.75, 0.42, SW + 0.17, GOLDK);
    B.box(plain, -1.7, 0.05, SW + 0.17, 1.7, 0.4, SW + 0.19, "#3a1020");
    for (let i = 0; i < 9; i++) L.sph(this.lamp, TRS(-1.44 + i * 0.36, 0.46, SW + 0.1, 0, 0, 0, 0.045), 10);

    // ---- the SEATS: 6 rows x 11 on the grid (cast) ----
    const seatC = (r: number) => (r % 2 ? "#b81a32" : PLUSH);
    for (let r = 0; r < SEAT_Z.length; r++) {
      const z = SEAT_Z[r];
      B.box(plain, -SEAT_K * SEAT_PITCH - 0.32, 0, z + 0.2, SEAT_K * SEAT_PITCH + 0.32, 0.12, z + 0.36, WOOD);     // the row's plinth
      for (let k = -SEAT_K; k <= SEAT_K; k++) {
        const x = k * SEAT_PITCH;
        B.rbox(plush, 0.48, 0.13, 0.46, 0.05, TRS(x, 0.46, z - 0.02, 0, 0.06), seatC(r));                         // cushion
        B.rbox(plush, 0.5, 0.66, 0.12, 0.05, TRS(x, 0.8, z + 0.27, 0, -0.14), seatC(r));                          // back
        B.box(plain, x - 0.25, 0.83, z + 0.33, x + 0.25, 1.11, z + 0.355, "#7a1428");                            // the back's rear panel
        B.box(plain, x - 0.16, 0.12, z - 0.05, x + 0.16, 0.4, z + 0.12, "#2a1418");                              // pedestal
      }
      for (let k = -SEAT_K; k <= SEAT_K + 1; k++) {
        const x = (k - 0.5) * SEAT_PITCH;
        B.box(gold, x - 0.03, 0.12, z + 0.1, x + 0.03, 0.62, z + 0.26, GOLDK);                                    // arm standard
        B.rbox(gold, 0.07, 0.05, 0.44, 0.02, TRS(x, 0.645, z + 0.02), GOLD);                                       // arm rest
      }
      for (const s of [-1, 1]) {                                                                                   // row-end panel + step light
        const xe = s * (SEAT_K * SEAT_PITCH + 0.33);
        B.rbox(gold, 0.06, 0.8, 0.62, 0.03, TRS(xe, 0.52, z + 0.04), GOLDK);
        L.box(this.lamp, xe + s * 0.031, 0.12, z - 0.06, xe + s * 0.036, 0.2, z + 0.12);
      }
    }
    // the aisle runners (red, gold border) + side gangways
    for (const s of [-1, 1]) {
      const g = new THREE.PlaneGeometry(1.2, BK - SW - 0.4); g.rotateX(-Math.PI / 2); g.translate(s * 4.05, 0.006, (SW + BK) / 2);
      add(g, hm("bsCnRunner", { map: rep2(carpetTex(), 1, (BK - SW - 0.4) / 2.4) }));
    }

    // ---- THE BOOTH (cream deco box high on the back wall; the hall side faces -z; NEVER casts: the key light comes FROM it) ----
    const { x0, x1, fz, top, win, port } = BOOTH, yb = BOOTH_Y - 0.3;
    const sh = new THREE.Shape(); sh.moveTo(x0, yb); sh.lineTo(x1, yb); sh.lineTo(x1, top); sh.lineTo(x0, top); sh.closePath();
    const wh = new THREE.Path(); wh.moveTo(win[0], win[2]); wh.lineTo(win[0], win[3]); wh.lineTo(win[1], win[3]); wh.lineTo(win[1], win[2]); wh.closePath();
    const ph = new THREE.Path(); ph.absarc(port.x, port.y, port.r, 0, TAU, true);
    sh.holes.push(wh, ph);
    const front = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false, curveSegments: 32 }); front.translate(0, 0, fz);
    const uvA = front.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uvA.count; i++) uvA.setXY(i, uvA.getX(i) * 0.5, uvA.getY(i) * 0.5);
    add(front, hm("bsCnBoothM", { color: CREAM }));
    // booth floor slab, side + top walls (outside cream), the calm teal inside
    NC.box(plain, x0, yb, fz, x1, BOOTH_Y, BK, CREAM);
    NC.box(plain, x0 - 0.08, yb, fz, x0, top + 0.08, BK, CREAM); NC.box(plain, x1, yb, fz, x1 + 0.08, top + 0.08, BK, CREAM);
    NC.box(plain, x0 - 0.08, top, fz, x1 + 0.08, top + 0.08, BK, CREAM);
    NC.box(plain, x0, BOOTH_Y, BK - 0.05, x1, top, BK - 0.03, TEAL);
    NC.box(plain, x0, BOOTH_Y, fz + 0.1, x0 + 0.02, top, BK, "#285c62"); NC.box(plain, x1 - 0.02, BOOTH_Y, fz + 0.1, x1, top, BK, "#285c62");
    NC.box(plain, x0, top - 0.02, fz + 0.1, x1, top, BK, "#1e4a50"); NC.box(plain, x0, BOOTH_Y, fz + 0.1, x1, BOOTH_Y + 0.01, BK, "#3a2a2a");
    // gold deco trim: window frame + sill, the port's ring, chevrons on the corners, the film-strip fascia under the window
    const [wx0, wx1, wy0, wy1] = win;
    NC.box(gold, wx0 - 0.08, wy0 - 0.1, fz - 0.05, wx1 + 0.08, wy0, fz + 0.1, GOLD);
    NC.box(gold, wx0 - 0.08, wy1, fz - 0.03, wx1 + 0.08, wy1 + 0.07, fz + 0.1, GOLDK);
    NC.box(gold, wx0 - 0.08, wy0, fz - 0.03, wx0, wy1, fz + 0.1, GOLDK); NC.box(gold, wx1, wy0, fz - 0.03, wx1 + 0.08, wy1, fz + 0.1, GOLDK);
    NC.torus(gold, port.r + 0.03, 0.045, TRS(port.x, port.y, fz - 0.01), GOLD);
    NC.torus(gold, port.r + 0.12, 0.02, TRS(port.x, port.y, fz - 0.01), GOLDK);
    for (const xc of [x0 + 0.05, x1 - 0.05]) for (let i = 0; i < 3; i++) NC.box(gold, xc - 0.06 + i * 0.0, yb + 0.12 + i * 0.12, fz - 0.03, xc + 0.06, yb + 0.17 + i * 0.12, fz, i % 2 ? GOLDK : GOLD);
    NC.box(gold, x0 - 0.1, top + 0.08, fz - 0.06, x1 + 0.1, top + 0.18, BK, GOLD);
    const film = new THREE.PlaneGeometry(x1 - x0 - 0.3, 0.2); film.rotateY(Math.PI); film.translate((x0 + x1) / 2, BOOTH_Y - 0.12, fz - 0.005);
    add(film, hm("bsCnFilmM", { map: rep2(filmTex(), (x1 - x0 - 0.3) / 3.2, 1), side: THREE.DoubleSide }));
    // the wooden post at the switch (body mounts THE BIG SWITCH plate on its front face, z ~5.38)
    NC.box(plain, -2.77, BOOTH_Y, 5.4, -2.63, top, 5.52, "#6a3a26");
    NC.box(gold, -2.8, BOOTH_Y, 5.38, -2.6, BOOTH_Y + 0.12, 5.54, GOLDK);
    // inside: a film-reel rack on the back wall (left, beyond the projectionist), a work bulb under a green shade
    for (let i = 0; i < 3; i++) {
      const rx = -3.22 + i * 0.0, ry = 4.45 + i * 0.38;
      NC.cyl(plain, 0.16, 0.16, 0.035, 20, TRS(rx, ry, BK - 0.08, 0, Math.PI / 2), "#8a8e98");
      NC.cyl(plain, 0.05, 0.05, 0.05, 10, TRS(rx, ry, BK - 0.07, 0, Math.PI / 2), "#3a3a44");
    }
    NC.lathe(plain, [[0.02, 0.1], [0.1, 0.0], [0.16, -0.1]], TRS(-2.3, top - 0.32, 5.75), 18, "#2e7a4a");
    NC.rod(plain, V3(-2.3, top, 5.75), V3(-2.3, top - 0.22, 5.75), 0.01, 6, "#222");
    Lc.sph(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.05, 0.7), toneMapped: false }), TRS(-2.3, top - 0.4, 5.75, 0, 0, 0, 0.06), 10);

    // ---- under the booth: two doors, the running-bean door light, the popcorn cart ----
    const door = (xc: number, w: number) => {
      B.box(plain, xc - w / 2, 0, BK - 0.08, xc + w / 2, 2.15, BK - 0.02, "#6a2e24");
      B.box(gold, xc - w / 2 - 0.08, 0, BK - 0.1, xc - w / 2, 2.25, BK - 0.02, GOLDK); B.box(gold, xc + w / 2, 0, BK - 0.1, xc + w / 2 + 0.08, 2.25, BK - 0.02, GOLDK);
      B.box(gold, xc - w / 2 - 0.08, 2.15, BK - 0.1, xc + w / 2 + 0.08, 2.25, BK - 0.02, GOLD);
      B.torus(gold, 0.13, 0.025, TRS(xc, 1.6, BK - 0.09), GOLD); B.cyl(plain, 0.12, 0.12, 0.01, 18, TRS(xc, 1.6, BK - 0.09, 0, Math.PI / 2), "#2a2030");
      B.sph(gold, TRS(xc + w / 2 - 0.12, 1.0, BK - 0.11, 0, 0, 0, 0.035), 8, GOLD);
    };
    door(-1.5, 1.0); door(3.95, 1.0);
    const ex = new THREE.PlaneGeometry(0.5, 0.25); ex.rotateY(Math.PI); ex.translate(3.95, 2.5, BK - 0.06);
    add(ex, new THREE.MeshBasicMaterial({ map: exitTex(), toneMapped: false }));
    B.box(plain, 3.68, 2.36, BK - 0.06, 4.22, 2.64, BK - 0.02, "#2a2a30");
    // the popcorn cart (right back corner): red base, a glass case of glowing popcorn, a red roof with a gold knob
    {
      const px = 4.35, pz = 4.95;
      B.rbox(plain, 0.7, 0.85, 0.55, 0.04, TRS(px, 0.5, pz), "#d02236");
      for (const dx of [-0.28, 0.28]) B.cyl(plain, 0.09, 0.09, 0.05, 14, TRS(px + dx, 0.09, pz - 0.2, 0, 0, Math.PI / 2), "#2a2020");
      B.box(gold, px - 0.36, 0.92, pz - 0.29, px + 0.36, 0.96, pz + 0.29, GOLD);
      const cg = new THREE.BoxGeometry(0.66, 0.6, 0.5); cg.translate(px, 1.26, pz);
      const cm = new THREE.Mesh(cg, this.corn); this.corn.map = cornTex(); cm.frustumCulled = false; R.add(cm);
      for (const [dx, dz] of [[-0.34, -0.26], [0.34, -0.26], [-0.34, 0.26], [0.34, 0.26]]) B.box(gold, px + dx - 0.015, 0.96, pz + dz - 0.015, px + dx + 0.015, 1.57, pz + dz + 0.015, GOLDK);
      B.lathe(plain, [[0.01, 0.22], [0.3, 0.06], [0.44, 0.0]], TRS(px, 1.56, pz, 0, 0, 0, [1, 1, 0.8]), 4, "#d02236");
      B.sph(gold, TRS(px, 1.8, pz, 0, 0, 0, 0.05), 10, GOLD);
    }

    // ---- the SCONCES (gold backplate + arm + a glowing tulip glass) + three hanging GLOBES ----
    for (const [x, y, z] of CN_SCONCES) {
      const ry = Math.abs(z - (BK - 0.2)) < 0.01 ? Math.PI : x < 0 ? Math.PI / 2 : -Math.PI / 2;
      const wx = Math.abs(z - (BK - 0.2)) < 0.01 ? x : Math.sign(x) * HW, wz = Math.abs(z - (BK - 0.2)) < 0.01 ? BK : z;
      const M = TRS(wx, y, wz, ry);
      const P = (a: number, b: number, c: number) => new THREE.Vector3(a, b, c).applyMatrix4(M);
      B.add(new THREE.CircleGeometry(0.17, 24, 0, Math.PI), gold, MM(M, TRS(0, -0.02, 0.012)), GOLDK);
      B.cyl(gold, 0.05, 0.05, 0.03, 16, MM(M, TRS(0, -0.06, 0.02, 0, Math.PI / 2)), GOLD);
      B.rod(gold, P(0, -0.06, 0.03), P(0, -0.1, 0.18), 0.018, 8, GOLD);
      B.rod(gold, P(0, -0.1, 0.18), P(0, -0.06, 0.2), 0.022, 8, GOLD);
      L.lathe(this.lamp, [[0.015, 0], [0.07, 0.04], [0.1, 0.12], [0.115, 0.19]], MM(M, TRS(0, -0.06, 0.2)), 18);
    }
    for (const [x, z] of [[-2.4, 1.6], [2.4, 1.6], [0, -0.6]]) {
      B.rod(gold, V3(x, H, z), V3(x, 6.55, z), 0.012, 6, GOLDK);
      B.cyl(gold, 0.07, 0.11, 0.08, 16, TRS(x, 6.52, z), GOLD);
      L.sph(this.lamp, TRS(x, 6.28, z, 0, 0, 0, 0.24), 20);
      B.torus(gold, 0.245, 0.015, TRS(x, 6.28, z, 0, Math.PI / 2), GOLD);
    }

    B.build(R, true); NC.build(R, false); L.build(R, false); Lc.build(R, false);
    R.traverse((o) => { o.frustumCulled = false; });
    this.update(0, 0, 0);
  }
  /** THE HOUSE DIMMER: the sconce glass, globes, footlights + step lights and the popcorn glow follow cinemaAt.house (dead by 548) */
  update(id: number, t: number, _f: number) {
    const k = cinemaAt(id, t).house;
    this.lamp.color.copy(this.LAMP_OFF).lerp(this.LAMP_ON, k);
    this.corn.color.setScalar(0.35 + 0.75 * k);
  }
}

