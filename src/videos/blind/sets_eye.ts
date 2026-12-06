// OWNER: agent a (sets). INSIDE BEAN'S EYE (local to EYE, sets_layout EYED; shot 5 "eye": C5spot 368-392 THE PATCH, C5plug 414-456 THE
// PLUG, C5wall 474-534 THE WHOLE STADIUM). Lit by the WORLD rig: the "sun" = the low sun pouring through THE PUPIL window high behind the
// cameras (looks SUN_BEARING eye points from the patch at PUPIL_L), so the ledges + the sensor crowd throw real shadows on the wall.
//   THE RETINA STADIUM: a huge concave wall (sets_layout retWallZ: flat round THE PATCH, curving toward the cameras at the sides + over the
//     top like a stadium bowl), warm coral-pink plaster painted with soft capillary webs + fat branching VESSELS (red arteries, plum veins)
//     fanning out FROM THE PATCH like roads from a city centre, a pale golden FOVEA bullseye to the patch's LEFT (the VIP bowl). Two
//     canvases from ONE world-space painter (a 330 px/m centre panel round the patch + the outer wall): the vessels run on seamlessly.
//   THE TIERS: TIER_N narrow rosy stadium ledges (TIER_D deep, a darker lip + a gold nosing) following the curve; NONE inside THE PATCH's
//     clear ring (sets_layout ledgeOpen: body places the sensor crowd with the same test).
//   THE PATCH (OPTIC_L, PATCH_R): a BARE, slightly domed cream-pink disc, a clean inked + cream RIM ring, the vessels converging across it
//     into the plug's socket (body builds the plug + cable + wires on it).
//   THE SERVICE CATWALK at LEDGE_Y under the patch (a grated deck, a hazard-striped nosing, brackets, short end rails, a ladder down).
//   THE PUPIL (PUPIL_L): a round bright window with a hazel iris rim (inked), in a dark plum front dome; never casts.
//   The jelly floor (dark plum, wet sheen) far below. Jelly haze, the pupil shaft + motes + dish glints = lightfx.
import * as THREE from "three";
import { EYE, OPTIC_L, PATCH_R, LEDGE_Y, PUPIL_L, TIER_Y0, TIER_DY } from "./story";
import { retWallZ, ledgeOpen, TIER_N, TIER_D, TIER_X0, TIER_X1, CATWALK_X0, CATWALK_X1, CATWALK_D } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng } from "../bridge/paint";
import { hazardTex } from "./sets_btex";

const TAU = Math.PI * 2, OX = OPTIC_L[0], OY = OPTIC_L[1];
/** the wall grid's extent (local metres) + the sharp centre panel round the patch (cell-aligned at 0.2 m) */
const WX0 = -7.0, WX1 = 10.0, WY0 = -0.2, WY1 = 9.6, CX0 = -1.6, CX1 = 4.8, CY0 = -0.2, CY1 = 6.2, STEP = 0.2;

// ---------------------------------------------------------------- ONE world-space painter (wall panels + the patch disc agree)
type VPath = { pts: [number, number][]; w0: number; w1: number; col: string; dk: string; hi: string };
const VESSELS: VPath[] = (() => {
  const r = rng(5151), out: VPath[] = [];
  const walk = (x: number, y: number, a: number, len: number, w0: number, w1: number, art: boolean, depth: number) => {
    const pts: [number, number][] = [[x, y]], n = Math.max(6, Math.round(len * 8));
    for (let s = 0; s < n; s++) { a += (r() - 0.5) * 0.32; x += (Math.cos(a) * len) / n; y += (Math.sin(a) * len * 0.85) / n; pts.push([x, y]); }
    out.push({ pts, w0, w1, col: art ? "#e0485a" : "#a8487a", dk: art ? "#8a1a30" : "#5a1a48", hi: art ? "#ff9aa0" : "#d890c0" });
    if (depth < 2) for (const k of [0.35, 0.62]) {
      const i = Math.floor(pts.length * k), [bx, by] = pts[i];
      walk(bx, by, a + (r() < 0.5 ? -1 : 1) * (0.5 + 0.4 * r()), len * (0.42 + 0.2 * r()), w0 + (w1 - w0) * k * 0.9, w1 * 0.7, art, depth + 1);
    }
  };
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU + 0.25 + r() * 0.3;
    walk(OX + Math.cos(a) * 0.12, OY + Math.sin(a) * 0.12, a, 4.5 + r() * 3.5, 0.11, 0.035, i % 2 === 0, 0);
  }
  return out;
})();
const CAPS: [number, number][][] = (() => {
  const r = rng(6262), out: [number, number][][] = [];
  for (let i = 0; i < 520; i++) {
    let x = WX0 + r() * (WX1 - WX0), y = WY0 + r() * (WY1 - WY0), a = r() * TAU;
    const pts: [number, number][] = [[x, y]];
    for (let k = 0; k < 6; k++) { a += (r() - 0.5) * 1.2; x += Math.cos(a) * 0.12; y += Math.sin(a) * 0.12; pts.push([x, y]); }
    out.push(pts);
  }
  return out;
})();
const BLOTS: [number, number, number, number][] = (() => { const r = rng(7373), o: [number, number, number, number][] = []; for (let i = 0; i < 700; i++) o.push([WX0 + r() * (WX1 - WX0), WY0 + r() * (WY1 - WY0), 0.2 + r() * 0.7, r()]); return o; })();
/** the fovea (VIP bowl) centre */
export const FOVEA_L: [number, number] = [-0.75, 2.45];
const paint = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, W: number, H: number, disc: boolean) => {
  const S = W / (x1 - x0), X = (x: number) => (x - x0) * S, Y = (y: number) => (y1 - y) * S;
  // the plaster: warm coral-pink retina (a little lighter + warmer toward the patch), soft blotches
  if (disc) {
    const gr = g.createRadialGradient(X(OX), Y(OY), 0, X(OX), Y(OY), PATCH_R * S);
    gr.addColorStop(0, "#fff0e2"); gr.addColorStop(0.7, "#fbe2d0"); gr.addColorStop(1, "#f4cdb8");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  } else {
    g.fillStyle = "#f2a38c"; g.fillRect(0, 0, W, H);
    const gr = g.createRadialGradient(X(OX), Y(OY), PATCH_R * S, X(OX), Y(OY), 4.5 * S);
    gr.addColorStop(0, "rgba(255,214,190,0.55)"); gr.addColorStop(1, "rgba(255,214,190,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  for (const [x, y, rad, k] of BLOTS) {
    if (x + rad < x0 || x - rad > x1 || y + rad < y0 || y - rad > y1) continue;
    const gr = g.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), rad * S);
    gr.addColorStop(0, k < 0.5 ? "rgba(255,240,226,0.12)" : "rgba(170,70,80,0.09)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(X(x - rad), Y(y + rad), 2 * rad * S, 2 * rad * S);
  }
  // the FOVEA: a pale golden bullseye (soft glow, a gold ring, inked rings)
  if (!disc) {
    const [fx, fy] = FOVEA_L, gr = g.createRadialGradient(X(fx), Y(fy), 0, X(fx), Y(fy), 1.1 * S);
    gr.addColorStop(0, "rgba(255,236,150,0.95)"); gr.addColorStop(0.45, "rgba(255,214,130,0.6)"); gr.addColorStop(1, "rgba(255,200,140,0)");
    g.fillStyle = gr; g.fillRect(X(fx - 1.1), Y(fy + 1.1), 2.2 * S, 2.2 * S);
    for (const [rr, lw, c] of [[0.34, 0.03, "rgba(232,170,60,0.9)"], [0.62, 0.02, "rgba(120,50,40,0.55)"], [0.9, 0.012, "rgba(120,50,40,0.4)"]] as [number, number, string][]) {
      g.strokeStyle = c; g.lineWidth = lw * S; g.beginPath(); g.arc(X(fx), Y(fy), rr * S, 0, TAU); g.stroke();
    }
  }
  // capillary webs (thin, soft)
  g.lineCap = "round"; g.lineJoin = "round";
  for (const p of CAPS) {
    if (p[0][0] < x0 - 1 || p[0][0] > x1 + 1 || p[0][1] < y0 - 1 || p[0][1] > y1 + 1) continue;
    if (!disc && Math.hypot(p[0][0] - OX, p[0][1] - OY) < PATCH_R) continue;
    g.strokeStyle = "rgba(196,64,82,0.3)"; g.lineWidth = Math.max(1.2, 0.012 * S);
    g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke();
  }
  // THE VESSELS: inked outline, colour, a highlight; tapering
  for (const pass of [0, 1, 2]) for (const v of VESSELS) {
    const n = v.pts.length;
    for (let i = 1; i < n; i++) {
      const [ax, ay] = v.pts[i - 1], [bx, by] = v.pts[i];
      if (Math.max(ax, bx) < x0 - 0.3 || Math.min(ax, bx) > x1 + 0.3 || Math.max(ay, by) < y0 - 0.3 || Math.min(ay, by) > y1 + 0.3) continue;
      const w = (v.w0 + (v.w1 - v.w0) * (i / n)) * S;
      g.strokeStyle = pass === 0 ? v.dk : pass === 1 ? v.col : v.hi; g.lineWidth = pass === 0 ? w + Math.max(3, 0.018 * S) : pass === 1 ? w : w * 0.22;
      g.beginPath(); g.moveTo(X(ax) + (pass === 2 ? -w * 0.18 : 0), Y(ay) - (pass === 2 ? w * 0.18 : 0)); g.lineTo(X(bx) + (pass === 2 ? -w * 0.18 : 0), Y(by) - (pass === 2 ? w * 0.18 : 0)); g.stroke();
    }
  }
  if (disc) {
    // the socket's darker ring of converging vessels + a soft shading toward the rim, the inked rim
    const gr = g.createRadialGradient(X(OX), Y(OY), PATCH_R * 0.75 * S, X(OX), Y(OY), PATCH_R * S);
    gr.addColorStop(0, "rgba(200,120,110,0)"); gr.addColorStop(1, "rgba(200,120,110,0.28)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#3a1a24"; g.lineWidth = 0.022 * S; g.beginPath(); g.arc(X(OX), Y(OY), (PATCH_R - 0.012) * S, 0, TAU); g.stroke();
  }
};
const wallTex = (key: string, x0: number, y0: number, x1: number, y1: number, W: number) => {
  const H = Math.round((W * (y1 - y0)) / (x1 - x0));
  const t = ctex("bsEyWall" + key, W, H, (g) => paint(g, x0, y0, x1, y1, W, H, false));
  t.anisotropy = 8; return t;
};

/** a wall grid patch (cells of STEP), uv over [x0, x1] x [y0, y1]; skip(cx, cy) leaves a cell out */
const wallGrid = (gx0: number, gx1: number, gy0: number, gy1: number, ux0: number, ux1: number, uy0: number, uy1: number, skip?: (cx: number, cy: number) => boolean) => {
  const nx = Math.round((gx1 - gx0) / STEP), ny = Math.round((gy1 - gy0) / STEP), pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const x = gx0 + i * STEP, y = gy0 + j * STEP;
    pos.push(x, y, retWallZ(x, y)); uv.push((x - ux0) / (ux1 - ux0), (y - uy0) / (uy1 - uy0));
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (skip && skip(gx0 + (i + 0.5) * STEP, gy0 + (j + 0.5) * STEP)) continue;
    const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export class EyeShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...EYE);
    const B = new Bat(), NC = new Bat();
    const plain = hm("bsEyPlainV", { vertexColors: true }), gold = hp("bsEyGoldV", { vertexColors: true, shininess: 60, specular: "#fff0b0" });
    const iron = hp("bsEyIronV", { vertexColors: true, shininess: 40, specular: "#c8b0c0" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = false) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE RETINA WALL (two panels from one painter)
    const inC = (x: number, y: number) => x > CX0 && x < CX1 && y > CY0 && y < CY1;
    addM(wallGrid(WX0, WX1, WY0, WY1, WX0, WX1, WY0, WY1, inC), hm("bsEyWallO", { map: wallTex("O", WX0, WY0, WX1, WY1, 2048) }));
    addM(wallGrid(CX0, CX1, CY0, CY1, CX0, CX1, CY0, CY1), hm("bsEyWallC", { map: wallTex("C", CX0, CY0, CX1, CY1, 2048) }));
    // ================================================== THE TIERS (stadium ledges following the curve; none inside the patch ring)
    {
      const top: number[] = [], topC: number[] = [], idx: number[] = [];
      const ledgeTop = new THREE.Color("#f0b49a"), lip = new THREE.Color("#a84a5c"), under = new THREE.Color("#7a3448");
      const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, col: THREE.Color) => {
        const o = top.length / 3; for (const p of [a, b, c, d]) { top.push(p.x, p.y, p.z); topC.push(col.r, col.g, col.b); }
        idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
      };
      const DX = 0.1;
      for (let k = 0; k < TIER_N; k++) {
        const y = TIER_Y0 + k * TIER_DY, T = 0.055;
        for (let x = TIER_X0; x < TIER_X1 - 1e-6; x += DX) {
          if (!ledgeOpen(x + DX * 0.5, k)) continue;
          const xa = x, xb = x + DX, wa = retWallZ(xa, y), wb = retWallZ(xb, y);
          const A = V3(xa, y, wa), Bp = V3(xb, y, wb), Cf = V3(xb, y, wb + TIER_D), Df = V3(xa, y, wa + TIER_D);
          quad(A, Df, Cf, Bp, ledgeTop);                                                                     // the top (normal +y)
          quad(Df, V3(xa, y - T, wa + TIER_D), V3(xb, y - T, wb + TIER_D), Cf, lip);                          // the front lip (+z)
          quad(V3(xa, y - T, wa), V3(xb, y - T, wb), V3(xb, y - T, wb + TIER_D), V3(xa, y - T, wa + TIER_D), under); // the underside
          // the end caps where a run starts / stops (the patch ring + the catwalk)
          for (const [xe, open, s] of [[xa, ledgeOpen(xa - DX * 0.5, k), -1], [xb, ledgeOpen(xb + DX * 0.5, k), 1]] as [number, boolean, number][]) {
            if (open) continue;
            const we = retWallZ(xe, y), P = [V3(xe, y, we), V3(xe, y, we + TIER_D), V3(xe, y - T, we + TIER_D), V3(xe, y - T, we)];
            if (s < 0) quad(P[3], P[2], P[1], P[0], lip); else quad(P[0], P[1], P[2], P[3], lip);
          }
        }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(top, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(topC, 3)); g.setIndex(idx); g.computeVertexNormals();
      addM(g, hm("bsEyLedge", { vertexColors: true }), true);
      // a thin gold nosing along every ledge front (catches the pupil light: the tiers read as a stadium)
      for (let k = 0; k < TIER_N; k++) {
        const y = TIER_Y0 + k * TIER_DY;
        let run: THREE.Vector3[] = [];
        const flush = () => { if (run.length > 1) NC.tube(gold, run, 0.009, run.length * 2, "#e8b84a", 5); run = []; };
        for (let x = TIER_X0; x <= TIER_X1 + 1e-6; x += 0.25) { if (ledgeOpen(x, k)) run.push(V3(x, y + 0.004, retWallZ(x, y) + TIER_D + 0.004)); else flush(); }
        flush();
      }
    }
    // ================================================== THE PATCH: a bare, slightly domed disc + its clean rim ring
    {
      const g = new THREE.CircleGeometry(PATCH_R, 96, 0, TAU), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      const S0 = OX - PATCH_R, T0 = OY - PATCH_R;
      for (let i = 0; i < p.count; i++) {
        const x = OX + p.getX(i), y = OY + p.getY(i), rr = Math.hypot(p.getX(i), p.getY(i)) / PATCH_R;
        p.setXYZ(i, x, y, retWallZ(x, y) + 0.012 + 0.075 * (1 - rr * rr));
        uv.setXY(i, (x - S0) / (2 * PATCH_R), (y - T0) / (2 * PATCH_R));
      }
      g.computeVertexNormals();
      const dt = ctex("bsEyDisc", 2048, 2048, (c) => paint(c, S0, T0, S0 + 2 * PATCH_R, T0 + 2 * PATCH_R, 2048, 2048, true)); dt.anisotropy = 8;
      addM(g, hm("bsEyDiscM", { map: dt }));
      // the rim ring: a cream torus bead following the wall curve
      const ring: THREE.Vector3[] = [];
      for (let i = 0; i <= 96; i++) { const a = (i / 96) * TAU, x = OX + Math.cos(a) * PATCH_R, y = OY + Math.sin(a) * PATCH_R; ring.push(V3(x, y, retWallZ(x, y) + 0.02)); }
      B.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring, true), 192, 0.035, 10, true), plain, undefined, "#fff2e4");
    }
    // ================================================== THE SERVICE CATWALK (deck top at LEDGE_Y under the patch)
    {
      const y = LEDGE_Y, x0 = CATWALK_X0, x1 = CATWALK_X1, wz = (x: number) => retWallZ(x, y);
      const grate = hm("bsEyGrate", { map: rep2(ctex("bsEyGrateT", 256, 256, (g) => {
        g.fillStyle = "#6a5a78"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#3a2a48"; g.lineWidth = 7;
        for (let k = 0; k <= 256; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
        g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 2; for (let k = 4; k <= 256; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.stroke(); }
      }), 3, 3), vertexColors: true });
      const zb = wz(OX) - 0.01;   // the deck's back runs into the curved wall at its ends (hidden)
      B.box(grate, x0, y - 0.07, zb, x1, y, zb + CATWALK_D);
      B.box(hm("bsEyHaz", { map: rep2(hazardTex(), 1 / 0.6, 1), vertexColors: true }), x0, y - 0.11, zb + CATWALK_D, x1, y + 0.012, zb + CATWALK_D + 0.025);
      for (const x of [x0 + 0.25, (x0 + x1) / 2, x1 - 0.25]) {   // brackets to the wall
        B.box(iron, x - 0.03, y - 0.5, zb - 0.02, x + 0.03, y - 0.07, zb + 0.06, "#4a3a58");
        B.rod(iron, V3(x, y - 0.45, zb + 0.02), V3(x, y - 0.08, zb + CATWALK_D - 0.06), 0.025, 6, "#4a3a58");
      }
      for (const x of [x0 + 0.03, x1 - 0.03]) {   // short end rails (never in front of the fixer)
        for (const dz of [0.06, CATWALK_D - 0.06]) B.cyl(iron, 0.022, 0.022, 0.95, 8, TRS(x, y + 0.475, zb + dz), "#e8b84a");
        B.rod(iron, V3(x, y + 0.95, zb + 0.06), V3(x, y + 0.95, zb + CATWALK_D - 0.06), 0.026, 8, "#e8b84a");
        B.rod(iron, V3(x, y + 0.5, zb + 0.06), V3(x, y + 0.5, zb + CATWALK_D - 0.06), 0.018, 8, "#e8b84a");
      }
      // a ladder down from the right end to the floor
      const lx = x1 - 0.32, lz = zb + CATWALK_D + 0.05;
      for (const s of [-0.2, 0.2]) B.rod(iron, V3(lx + s, 0, lz + 0.12), V3(lx + s, y + 0.9, lz), 0.02, 6, "#e8b84a");
      for (let k = 1; k * 0.3 < y + 0.3; k++) { const ry = k * 0.3, rz = lz + 0.12 * (1 - ry / (y + 0.9)); B.rod(iron, V3(lx - 0.2, ry, rz), V3(lx + 0.2, ry, rz), 0.014, 6, "#e8b84a"); }
    }
    // ================================================== THE JELLY FLOOR (dark plum, a faint wet ripple) + a plinth band under the tiers
    {
      const ft = ctex("bsEyFloor", 1024, 1024, (g, r) => {
        g.fillStyle = "#6a3a5a"; g.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 60; i++) { const x = r() * 1024, y = r() * 1024, rad = 20 + r() * 90; g.strokeStyle = `rgba(255,200,220,${0.04 + 0.05 * r()})`; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, rad, rad * 0.6, 0, 0, TAU); g.stroke(); }
        for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,220,230" : "40,10,30"},${0.05 * r()})`; g.fillRect(r() * 1024, r() * 1024, 4, 4); }
      });
      const g = new THREE.PlaneGeometry(30, 18).rotateX(-Math.PI / 2).translate(1.5, 0, -1.0), uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4);
      addM(g, hp("bsEyFloorM", { map: rep2(ft, 1, 1), shininess: 30, specular: "#806070" }));
    }
    // ================================================== THE PUPIL: a round bright window with a hazel iris rim in a dark plum front dome
    {
      const P = V3(...PUPIL_L), aim = V3(OX, OY, OPTIC_L[2]), grp = new THREE.Group(); grp.position.copy(P); grp.lookAt(aim); R.add(grp);
      const iris = ctex("bsEyIris", 1024, 1024, (g, r) => {
        g.clearRect(0, 0, 1024, 1024);
        const c = 512, R0 = 270, R1 = 500;
        const gr = g.createRadialGradient(c, c, R0, c, c, R1); gr.addColorStop(0, "#c8902a"); gr.addColorStop(0.45, "#a8742a"); gr.addColorStop(1, "#5a3a1a");
        g.fillStyle = gr; g.beginPath(); g.arc(c, c, R1, 0, TAU); g.arc(c, c, R0, 0, TAU, true); g.fill();
        for (let i = 0; i < 160; i++) { const a = r() * TAU; g.strokeStyle = r() < 0.5 ? "rgba(255,220,120,0.35)" : "rgba(60,30,10,0.3)"; g.lineWidth = 3 + 4 * r(); g.beginPath(); g.moveTo(c + Math.cos(a) * R0, c + Math.sin(a) * R0); g.lineTo(c + Math.cos(a + 0.05) * (R0 + (R1 - R0) * (0.5 + 0.5 * r())), c + Math.sin(a + 0.05) * (R0 + (R1 - R0) * (0.5 + 0.5 * r()))); g.stroke(); }
        g.strokeStyle = "#241726"; g.lineWidth = 14; g.beginPath(); g.arc(c, c, R0, 0, TAU); g.stroke(); g.beginPath(); g.arc(c, c, R1 - 7, 0, TAU); g.stroke();
      });
      const im = new THREE.Mesh(new THREE.CircleGeometry(2.0, 96), new THREE.MeshBasicMaterial({ map: iris, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide }));
      grp.add(im);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(1.1, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.5, 1.5), fog: false, side: THREE.DoubleSide }));
      hole.position.z = 0.01; grp.add(hole);
      const dome = new THREE.Mesh(new THREE.RingGeometry(1.98, 9, 96, 1), new THREE.MeshBasicMaterial({ color: "#2a1428", fog: false, side: THREE.DoubleSide }));
      dome.position.z = -0.02; grp.add(dome);
      grp.traverse((o) => { o.castShadow = false; o.receiveShadow = false; });
    }
    B.build(R, true); NC.build(R, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* static: the crowd's idle + the plug are body's, the light is lightfx's */ }
}
