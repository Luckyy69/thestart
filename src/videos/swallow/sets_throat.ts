// OWNER: agent a (sets). THE TRAPDOOR THROAT (local to THROAT, sets_layout THROATD; shot 3 "throat"). Technique: hum's FINAL sets_head.ts
// via the shared cut-away kit (sets_cut.ts: profile shell, painted back wall, half-pipes, slabs with holes, the cloud sky).
//   BEAN'S HEAD + NECK AS A GIANT CUT-AWAY in PROFILE facing +x, the cut face on z = 0: his silhouette (messy brown hair + crown spikes,
//   the big round glossy RED NOSE, lips, chin, the neck) standing on his STRIPED TEE (shoulders + collar = the plinth, running down out
//   of frame), in a warm hazy sky over a golden cloud sea. Inside, readable at phone size:
//     THE NOSE TUNNEL (a pink corridor from the nostril (NOSE_IN_L, a striped doormat) back to the back of the head, a soft ramp down),
//     the ATTIC above it (calm cream + gold stars, a round EAR WINDOW with hazy sky), the MOUTH (rose wall, teeth rows, the glossy TONGUE
//     SLIDE from the lips down to the crossing: the juice blob waits on it at BLOB_REST_L), the PHARYNX (the air lane: painted blue
//     footprints down the back wall to the white STOP LINE at STOP_LINE_L; the dangling UVULA punch-bag swinging; the PENDULUM CLOCK),
//     THE CROSSING FLOOR (painted level-crossing planks + hazard rims round its two holes: THE WINDPIPE HOLE (WIND_TOP_L +- WIND_R: the
//     trapdoor is body's, hinged at TRAP_HINGE_L) and the FOOD HOLE behind it), THE AIR PIPE (a ribbed sky-blue half-pipe down-FRONT
//     to WIND_BOT_L, its "AIR" sign + a drawn lungs-cloud) and THE FOOD PIPE (an orange half-pipe down-BACK to FOOD_BOT_L, "FOOD" + a
//     drawn tummy). Both signs glow up with throatAt.airSign / foodSign (an emissive ramp + a small eased swell, never a pop), side by
//     side (never stacked), clear of the watermark corner. THE ROUTE ARROWS (throatAt.cross 352-362): blue (air) + orange (food) dashed
//     lanes DRAW along the back wall and flash where they cross (crossHit). CAMERA SPACE z > 0.4 EMPTY. No logos.
import * as THREE from "three";
import { THROAT, AIR_PATH, FOOD_PATH, SW_PAL, throatAt, smooth, V3 as SV3 } from "./story";
import { THROATD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { ctex, rng, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { P2, TAU, INK, buildShell, circle, slab, halfPipe, pipeRibs, hairTex, stripeTex, cloudSky, signTex, smoothPts, offset, strip, band, spanAt } from "./sets_cut";

const ZB = 1.2, ZO = 1.32, BANDW = 0.1, D = THROATD;
/** the profile (local xy, facing +x): CU = the nose underside's front corner, round the nose, the forehead, the crown, down the back of the
 *  head + neck to the collar; CL = the nostril's back edge, the upper lip, the mouth, the chin, under the jaw, down the throat front */
const CU: P2[] = [[2.02, 3.3], [2.3, 3.36], [2.44, 3.6], [2.38, 3.86], [2.15, 3.98], [1.86, 3.97], [1.74, 4.12], [1.64, 4.4], [1.38, 4.63], [0.9, 4.8], [0.2, 4.86], [-0.5, 4.74], [-1.05, 4.42], [-1.38, 3.92], [-1.5, 3.3], [-1.44, 2.7], [-1.34, 2.2], [-1.3, 1.6], [-1.3, 1.0], [-1.32, 0.2]];
const CL: P2[] = [[1.78, 3.3], [1.82, 3.18], [1.94, 3.0], [1.99, 2.8], [1.98, 2.66], [1.97, 2.44], [1.95, 2.3], [1.86, 2.15], [1.7, 2.0], [1.45, 1.87], [1.1, 1.8], [0.92, 1.7], [0.87, 1.3], [0.86, 0.7], [0.88, 0.2]];
const MOUTH = { y0: 2.47, y1: 2.64 };
const isNose = (p: P2) => p[0] > 1.8 && p[1] > 3.25 && p[1] < 4.0;
const FLOOR_Y = 1.92, TUN_Y = 3.36, CEIL_Y = 3.8;
const EAR = { x: 0.45, y: 4.3, r: 0.2 }; // (QA-A fix 5) mid-head: out of the watermark corner of C3cross
const CLOCK = { x: -0.98, y: 2.55 };
/** the AIR + FOOD signs (local): centres + scale (lightfx_place guards them) */
export const SIGN_K = 1.2, SIGN_Y = 0.86, SIGN_AIR_X = 0.62, SIGN_FOOD_X = -0.42;
// ---------------------------------------------------------------- painted textures
const BW = { x0: -1.6, x1: 2.5, y0: -0.2, y1: 5.0 }, PX = 300;
const backTex = () => ctex("swThrBack", Math.round((BW.x1 - BW.x0) * PX), Math.round((BW.y1 - BW.y0) * PX), (g, r) => {
  const W = (BW.x1 - BW.x0) * PX, H = (BW.y1 - BW.y0) * PX, X = (x: number) => (x - BW.x0) * PX, Y = (y: number) => H - (y - BW.y0) * PX, M = (m: number) => m * PX;
  const rect = (x0: number, y0: number, x1: number, y1: number, c: string) => { g.fillStyle = c; g.fillRect(X(x0), Y(y1), M(x1 - x0), M(y1 - y0)); };
  const clip = (x0: number, y0: number, x1: number, y1: number, fn: () => void) => { g.save(); g.beginPath(); g.rect(X(x0), Y(y1), M(x1 - x0), M(y1 - y0)); g.clip(); fn(); g.restore(); };
  g.fillStyle = "#fff0d8"; g.fillRect(0, 0, W, H);
  // the neck: rosy stripes
  clip(BW.x0, BW.y0, BW.x1, FLOOR_Y, () => { rect(BW.x0, BW.y0, BW.x1, FLOOR_Y, "#f6b8ae"); for (let x = BW.x0; x < BW.x1; x += 0.14) rect(x, BW.y0, x + 0.06, FLOOR_Y, "#efa49c"); });
  // the pharynx (the crossing hall): cream plaster over a teal wainscot + a dado rail
  clip(BW.x0, FLOOR_Y, 0.3, TUN_Y, () => {
    rect(BW.x0, FLOOR_Y, 0.3, FLOOR_Y + 0.36, "#5ab0a0");
    for (let x = BW.x0; x < 0.3; x += 0.2) { g.strokeStyle = "rgba(20,60,60,0.35)"; g.lineWidth = 4; g.strokeRect(X(x + 0.03), Y(FLOOR_Y + 0.31), M(0.14), M(0.26)); }
    rect(BW.x0, FLOOR_Y + 0.36, 0.3, FLOOR_Y + 0.39, "#fff8ec");
  });
  // the mouth: deep rose with cream dots (the orange juice blob reads against it)
  clip(0.3, FLOOR_Y, BW.x1, TUN_Y - 0.1, () => { rect(0.3, FLOOR_Y, BW.x1, TUN_Y, "#e2707e"); g.fillStyle = "#ffd8d8"; for (let y = FLOOR_Y + 0.06; y < TUN_Y; y += 0.11) for (let x = 0.3 + (Math.round(y * 9) % 2) * 0.055; x < BW.x1; x += 0.11) { g.beginPath(); g.arc(X(x), Y(y), M(0.012), 0, TAU); g.fill(); } });
  // the nose tunnel: soft pink with a darker skirting + little drawn arrows pointing back (no words)
  clip(-0.3, TUN_Y - 0.1, BW.x1, CEIL_Y, () => {
    rect(-0.3, TUN_Y - 0.1, BW.x1, CEIL_Y, "#f7a6b2"); rect(-0.3, TUN_Y - 0.1, BW.x1, TUN_Y + 0.06, "#d8788a");
    g.fillStyle = "rgba(255,255,255,0.55)"; for (let x = 0.1; x < 2.0; x += 0.32) { g.beginPath(); g.moveTo(X(x), Y(3.6)); g.lineTo(X(x + 0.1), Y(3.66)); g.lineTo(X(x + 0.1), Y(3.54)); g.fill(); }
  });
  // the attic: calm warm boards + tiny gold stars
  clip(BW.x0, CEIL_Y, BW.x1, BW.y1, () => { rect(BW.x0, CEIL_Y, BW.x1, BW.y1, "#f4d6a4"); for (let x = BW.x0; x < BW.x1; x += 0.18) { g.fillStyle = "rgba(150,95,45,0.22)"; g.fillRect(X(x), 0, 3, Y(CEIL_Y)); } });
  // THE AIR LANE down the back of the pharynx: blue footprints (pairs) from the tunnel's end down to the stop line
  for (let y = 3.2, k = 0; y > 2.36; y -= 0.13, k++) { g.fillStyle = "#3a7ac8"; g.beginPath(); g.ellipse(X(-0.45 + (k % 2 ? 0.05 : -0.05)), Y(y), M(0.028), M(0.045), 0, 0, TAU); g.fill(); }
  // grain
  for (let i = 0; i < 7000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "90,50,50"},${0.04 * r()})`; g.fillRect(r() * W, r() * H, 3, 3); }
});
/** the crossing floor's top: level-crossing planks (front), a road with a dashed line, hazard rims round both holes. uv = (x, z) m */
const FL = { x0: -1.5, x1: 1.6, z0: -1.3 };
const floorTex = () => ctex("swThrFloor", 1024, 448, (g, r) => {
  const W = 1024, H = 448, X = (x: number) => ((x - FL.x0) / (FL.x1 - FL.x0)) * W, Z = (z: number) => (-z / -FL.z0) * H;
  g.fillStyle = "#f2c4b0"; g.fillRect(0, 0, W, H);
  // the road (grey-violet asphalt) with a white dashed centre line along x
  g.fillStyle = "#8a809a"; g.fillRect(X(-1.4), Z(-0.12), X(0.32) - X(-1.4), Z(-0.6) - Z(-0.12));
  g.strokeStyle = "#ffffff"; g.lineWidth = 6; g.setLineDash([22, 18]); g.beginPath(); g.moveTo(X(-1.4), Z(-0.36)); g.lineTo(X(0.32), Z(-0.36)); g.stroke(); g.setLineDash([]);
  // the level-crossing planks (front part, x 0.32 .. 1.5)
  for (let x = 0.34; x < 1.5; x += 0.09) { g.fillStyle = r() < 0.5 ? "#c8945a" : "#b8844a"; g.fillRect(X(x), Z(-0.02), X(x + 0.08) - X(x), Z(-1.18) - Z(-0.02)); g.fillStyle = "rgba(60,30,10,0.4)"; g.fillRect(X(x + 0.08), 0, 3, H); }
  // hazard rims (yellow / ink chevrons) round the windpipe hole + the food hole
  const haz = (x0: number, x1: number, z0: number, z1: number) => { g.save(); g.beginPath(); g.rect(X(x0) - 16, Z(z0) - 16, X(x1) - X(x0) + 32, Z(z1) - Z(z0) + 32); g.clip(); for (let k = -40; k < 80; k++) { g.fillStyle = k % 2 ? "#ffcc1e" : INK; g.beginPath(); g.moveTo(X(x0) + k * 14 - 40, Z(z0) - 20); g.lineTo(X(x0) + k * 14 - 26, Z(z0) - 20); g.lineTo(X(x0) + k * 14 + 60, Z(z1) + 20); g.lineTo(X(x0) + k * 14 + 46, Z(z1) + 20); g.fill(); } g.restore(); };
  haz(-0.32, 0.32, -0.02, -0.7); haz(-1.02, -0.43, -0.07, -0.65);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "70,40,40"},${0.05 * r()})`; g.fillRect(r() * W, r() * H, 3, 3); }
});
const doormatTex = () => ctex("swThrMat", 128, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#3a7ac8" : "#fff4dc"; g.fillRect(i * 16, 0, 16, 128); } g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 120, 120); });
const clockTex = () => ctex("swClock", 256, 256, (g) => {
  g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(128, 128, 118, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  g.lineCap = "round"; for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + 84 * Math.cos(a), 128 + 84 * Math.sin(a)); g.lineTo(128 + 102 * Math.cos(a), 128 + 102 * Math.sin(a)); g.stroke(); }
  g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 64); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(176, 150); g.stroke();
});
const lungsIcon = (g: CanvasRenderingContext2D) => {
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 6;
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 34, 306, 28, 38, s * 0.2, 0, TAU); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(256, 250); g.lineTo(256, 282); g.stroke();
};
const tummyIcon = (g: CanvasRenderingContext2D) => {
  g.fillStyle = "#ffb0c0"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(230, 262); g.bezierCurveTo(212, 300, 240, 350, 288, 336); g.bezierCurveTo(330, 322, 318, 280, 286, 282); g.bezierCurveTo(262, 284, 262, 262, 262, 252); g.closePath(); g.fill(); g.stroke();
};

export class ThroatShell {
  root = new THREE.Group();
  private signs: { m: THREE.Mesh; mat: THREE.MeshLambertMaterial; key: "airSign" | "foodSign"; base: THREE.Vector3 }[] = [];
  private lanes: { mesh: THREE.Mesh; n: number; mat: THREE.MeshBasicMaterial; col: THREE.Color }[] = [];
  private pend = new THREE.Group(); private uvula = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...THROAT);
    const near = new Bat(), nc = new Bat();
    const plain = hm("swtPlainV", { vertexColors: true }), gloss = hp("swtGlossV", { vertexColors: true, shininess: 50, specular: "#fff0e0" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE SHELL (BEAN's profile) + the back wall (an ear-window hole)
    const mouthSkip = (p: P2) => p[0] > 1.7 && p[1] > MOUTH.y0 && p[1] < MOUTH.y1;
    const S = buildShell(R, {
      key: "swt", CU, CL, nU: 160, nL: 80, band: BANDW, zb: ZB, zo: ZO, isNose, skip: (p) => mouthSkip(p), skipB: mouthSkip,
      skin: SW_PAL.head, noseCol: "#ff4a4a", plaster: "#fff0d8", noseCut: "#f49aa0", backTex: backTex(), bw: BW, holes: [circle(EAR.x, EAR.y, EAR.r)],
    });
    // the ear window: a cream frame ring, the reveal, the hazy sky beyond (an emissive disc behind the wall)
    nc.torus(gloss, EAR.r + 0.02, 0.035, TRS(EAR.x, EAR.y, -ZB + 0.01), "#fff6e8", TAU, 10);
    nc.add(new THREE.CylinderGeometry(EAR.r, EAR.r, ZO - ZB, 32, 1, true).rotateX(Math.PI / 2), S.plaster, TRS(EAR.x, EAR.y, -(ZB + ZO) / 2), "#fff0d8");
    nc.box(plain, EAR.x - 0.012, EAR.y - EAR.r, -ZB - 0.05, EAR.x + 0.012, EAR.y + EAR.r, -ZB - 0.03, "#fff6e8");
    nc.box(plain, EAR.x - EAR.r, EAR.y - 0.012, -ZB - 0.05, EAR.x + EAR.r, EAR.y + 0.012, -ZB - 0.03, "#fff6e8");
    { const sky = new THREE.Mesh(new THREE.CircleGeometry(EAR.r * 1.6, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 0.92, 0.7), fog: false })); sky.position.set(EAR.x, EAR.y, -ZO - 0.15); sky.layers.set(NOINK); R.add(sky); }
    // the mouth's lips (rounded rose rods along the depth at the opening's edges)
    for (const y of [MOUTH.y1 + 0.03, MOUTH.y0 - 0.03]) nc.add(new THREE.CapsuleGeometry(0.055, ZO - 0.1, 6, 12).rotateX(Math.PI / 2), gloss, TRS(1.95, y, -ZO / 2), "#ff7a8a");
    // ================================================== THE STRIPED TEE (shoulders + collar = the plinth; the body runs down out of frame)
    {
      const st = hm("swtTee", { map: rep2(stripeTex("swtStripe", "#e8403a", "#fff4e8"), 1, 1 / 0.36) });
      const SL: P2[] = [[-2.6, -0.6], [-2.5, -0.15], [-2.15, 0.12], [-1.6, 0.24], [-1.3, 0.26]], SR: P2[] = [[0.86, 0.26], [1.3, 0.22], [1.8, 0.06], [2.1, -0.2], [2.2, -0.6]];
      for (const Sh of [smoothPts(SL, 24), smoothPts(SR, 24)]) {
        const I = offset(Sh, BANDW, -1), g = strip(Sh, 0, -ZO, true, undefined, 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getY(i));
        addM(g, st); addM(strip(I, 0, -ZB, false, undefined, 2), S.plaster); addM(band(Sh, I, 0, true), st);
      }
      const tee = new THREE.BoxGeometry(4.8, 5.0, 1.72).translate(-0.2, -3.1, -0.66);
      const tp = tee.getAttribute("position") as THREE.BufferAttribute, tuv = tee.getAttribute("uv") as THREE.BufferAttribute, tn = tee.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i); tuv.setXY(i, Math.abs(tn.getX(i)) > 0.5 ? z : x, tn.getY(i) > 0.5 ? 0.27 : y); }
      addM(tee, st);
      near.box(plain, -1.36, 0.12, -ZO - 0.02, 0.92, 0.24, 0.03, "#fff4e8");                                      // the collar
    }
    // ================================================== THE NOSE TUNNEL (a pink corridor: floor + a ramp down to the pharynx, the attic floor above)
    {
      const pink = hm("swtTunnel", { color: "#ffb8c2", emissive: "#d05a6a", emissiveIntensity: 0.45 }), [, tx1] = spanAt(S.INNER, TUN_Y - 0.02);
      near.box(pink, 0.55, TUN_Y - 0.1, -ZB, tx1 + 0.02, TUN_Y, 0.0);                                             // the tunnel floor (= the palate)
      near.box(pink, -0.02, TUN_Y - 0.19, -ZB, 0.58, TUN_Y - 0.09, 0.0, undefined, TRS(0, 0, 0));                  // the ramp's base
      addM(new THREE.BoxGeometry(0.62, 0.1, ZB).translate(0, -0.05, -ZB / 2).applyMatrix4(TRS(0.28, TUN_Y - 0.05, 0, 0, 0, -0.17)), pink); // the ramp (sloping down to the back)
      const [cx0, cx1] = spanAt(S.INNER, CEIL_Y + 0.02);
      near.box(hm("swtAtticFloor", { color: "#f8d8a8" }), cx0 - 0.02, CEIL_Y, -ZB, Math.min(cx1, 1.75) + 0.02, CEIL_Y + 0.05, 0.0);     // the attic floor (tunnel ceiling)
      near.box(pink, cx0 - 0.02, CEIL_Y - 0.025, -ZB, Math.min(cx1, 1.75) + 0.02, CEIL_Y, 0.0);
      const mat = hm("swtMat", { map: doormatTex() });
      addM(new THREE.PlaneGeometry(0.34, 0.6).rotateX(-Math.PI / 2).translate(1.98, TUN_Y + 0.005, -0.38), mat, false);
      // the nostril's flat underside plate (a ring rim round the opening between the lip + the nose)
      nc.torus(plain, 0.13, 0.025, TRS(1.9, TUN_Y - 0.04, -0.38, 0, Math.PI / 2), "#c8303a", TAU, 8);
    }
    // ================================================== THE MOUTH: teeth rows (an arc back from the lips), the glossy TONGUE SLIDE
    {
      const tooth = hp("swtTooth", { color: "#fffdf6", shininess: 80 });
      for (let k = 0; k < 3; k++) {
        const u = k / 9, x = 1.84 - 0.62 * u * u, z = -0.05 - 1.05 * Math.sin(u * 1.3), h = 0.1 - 0.02 * u;
        nc.rbox(tooth, 0.1, h, 0.11, 0.025, TRS(x, MOUTH.y1 + 0.02 + h / 2 - 0.0, z), "#fffdf6");
        nc.rbox(tooth, 0.1, h * 0.85, 0.11, 0.025, TRS(x, MOUTH.y0 - 0.06 - h * 0.4, z), "#fffdf6");
      }
      near.box(hm("swtGum", { color: "#ff9aa8", emissive: "#d05a6a", emissiveIntensity: 0.4 }), 1.62, MOUTH.y1 + 0.1, -ZB, 1.95, MOUTH.y1 + 0.16, 0.0);   // the upper gum ledge
      // the tongue: a ROUNDED glossy dome (a parametric arch: u along its length, v across), its top following FOOD_PATH ~9 cm under the
      // blob's centre, a soft centre groove, a round tip at the lips; its sides meet the floor (no flat plank top)
      {
        const NU = 48, NV = 28, top = smoothPts([[0.42, 1.95], [0.6, 2.0], [1.0, 2.22], [1.4, 2.3], [1.75, 2.32], [1.9, 2.26]], NU);
        const pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color(), cTop = new THREE.Color("#ff6a82"), cSide = new THREE.Color("#e8506a");
        for (let i = 0; i <= NU; i++) {
          const u = i / NU, [x, yt] = top[Math.min(top.length - 1, Math.round(u * (top.length - 1)))];
          const tip = u > 0.82 ? Math.sqrt(Math.max(0, 1 - ((u - 0.82) / 0.18) ** 2)) : 1, root = Math.min(1, u / 0.12);
          const hw = 0.27 * Math.max(0.04, tip) * (0.75 + 0.25 * root), H = Math.max(0.005, (yt - FLOOR_Y) * Math.max(0.15, Math.sqrt(tip)));
          for (let j = 0; j <= NV; j++) {
            const v = (j / NV) * Math.PI, sv = Math.sin(v);
            const groove = 0.014 * Math.exp(-(((v - Math.PI / 2) / 0.16) ** 2)) * tip * root;
            pos.push(x + (u > 0.82 ? 0.02 * sv * tip : 0), FLOOR_Y + H * Math.pow(sv, 0.45) - groove, -0.38 + hw * Math.cos(v));
            c.copy(cSide).lerp(cTop, Math.pow(sv, 2)); if (groove > 0.006) c.multiplyScalar(0.9); col.push(c.r, c.g, c.b);
          }
        }
        for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
        const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); tg.setIndex(idx); tg.computeVertexNormals();
        const tm = addM(tg, hp("swtTongueV", { vertexColors: true, shininess: 90, specular: "#ffe8ee", side: THREE.DoubleSide }));
        void tm;
      }
    }
    // ================================================== THE CROSSING FLOOR (two holes) + the hole rims + the pipe mouths
    {
      const [fx0] = spanAt(S.INNER, FLOOR_Y - 0.05), fx1 = spanAt(S.INNER, FLOOR_Y + 0.02)[1];
      const ft = floorTex(); ft.wrapS = ft.wrapT = THREE.ClampToEdgeWrapping; ft.repeat.set(1 / (FL.x1 - FL.x0), 1 / -FL.z0); ft.offset.set(-FL.x0 / (FL.x1 - FL.x0), 1);
      const windHole: P2[] = [[-D.windR, -0.02], [D.windR, -0.02], [D.windR, -0.7], [-D.windR, -0.7]];
      const foodHole = circle(D.foodTop[0], -0.36, 0.27, 32);
      addM(slab(fx0 - 0.02, fx1 + 0.02, FLOOR_Y, 0.1, 0, -ZB, [windHole, foodHole]), hm("swtFloor", { map: ft }));
      nc.torus(plain, 0.28, 0.03, TRS(D.foodTop[0], FLOOR_Y - 0.01, -0.36, 0, Math.PI / 2), "#d8603a", TAU, 8);
      near.box(plain, -D.windR - 0.03, FLOOR_Y - 0.1, -0.73, D.windR + 0.03, FLOOR_Y + 0.012, -0.7, "#3a7ac8");      // the windpipe hole's back lip
    }
    // ================================================== THE PIPES: AIR (front, blue, ribbed) + FOOD (back, orange), half-pipes open to the lens
    {
      const air = halfPipe([V3(0.0, FLOOR_Y + 0.02, -0.36), V3(0.06, 1.55, -0.36), V3(0.17, 1.0, -0.36), V3(0.3, 0.4, -0.36), V3(0.42, -0.6, -0.36)], 0.31, 50, 16);
      addM(air.g, hm("swtAirPipe", { color: SW_PAL.airPipe, side: THREE.DoubleSide }));
      pipeRibs(nc, plain, air.curve, 0.31, 0.16, SW_PAL.airPipeDk, 0.08, 0.95);
      const food = halfPipe([V3(D.foodTop[0], FLOOR_Y + 0.02, -0.36), V3(-0.72, 1.6, -0.36), V3(-0.8, 1.0, -0.36), V3(-0.87, 0.3, -0.36), V3(-0.92, -0.6, -0.36)], 0.27, 50, 16);
      addM(food.g, hm("swtFoodPipe", { color: SW_PAL.foodPipe, side: THREE.DoubleSide }));
      pipeRibs(nc, plain, food.curve, 0.27, 0.22, SW_PAL.foodPipeDk, 0.08, 0.95);
      // THE SIGNS: big painted boards hung on the pipes (side by side, never stacked), glowing up on airSign / foodSign
      const mk = (key: "airSign" | "foodSign", word: string, bg: string, fg: string, icon: (g: CanvasRenderingContext2D) => void, x: number, y: number) => {
        const mat = hm("swtSign" + word, { map: signTex("swtSign" + word, word, bg, fg, icon), emissiveMap: signTex("swtSign" + word, word, bg, fg, icon, true), emissive: "#ffffff", emissiveIntensity: 0 }) as THREE.MeshLambertMaterial;
        // (QA-A B16) 1.45x bigger boards (caps >= 6 % of the C3wide frame), both inside the cut face
        const SK = SIGN_K, m = new THREE.Mesh(new THREE.BoxGeometry(0.8 * SK, 0.6 * SK, 0.03), [plain, plain, plain, plain, mat, plain]); m.position.set(x, y, 0.035); m.castShadow = true; m.receiveShadow = true; R.add(m);
        (m.geometry as THREE.BufferGeometry).setAttribute("color", new THREE.Float32BufferAttribute(new Array(m.geometry.getAttribute("position").count * 3).fill(0.55), 3));
        // the hanging rods ride WITH the board (they pop in with it: never a pair of rods hanging from nothing)
        for (const s of [-1, 1]) {
          const A = V3(s * 0.28 * SK, 0.3 * SK, -0.015), Bp = V3(s * 0.18 * SK, 0.3 * SK + 0.32, -0.335), dv = Bp.clone().sub(A), L = dv.length();
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, L, 6), new THREE.MeshLambertMaterial({ color: "#5a3a2a" }));
          rod.position.copy(A).addScaledVector(dv, 0.5); rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.normalize()); m.add(rod);
        }
        this.signs.push({ m, mat, key, base: m.position.clone() });
      };
      mk("airSign", "AIR", "#e8f4ff", "#2a6ad0", lungsIcon, SIGN_AIR_X, SIGN_Y);
      mk("foodSign", "FOOD", "#fff0e0", "#d8501a", tummyIcon, SIGN_FOOD_X, SIGN_Y);
    }
    // ================================================== THE STOP LINE (a white bar across the air lane), THE UVULA, THE PENDULUM CLOCK
    {
      const P = D.stopLine, a = Math.atan2(2.3 - 2.55, -0.32 + 0.45) + Math.PI / 2;
      near.box(plain, -0.2, -0.025, -0.002, 0.2, 0.025, 0.012, "#ffffff", TRS(P[0], P[1], -ZB + 0.01, 0, 0, a));
      near.box(plain, -0.21, -0.035, -0.003, 0.21, 0.035, 0.004, INK, TRS(P[0], P[1], -ZB + 0.01, 0, 0, a));
      // the uvula: a little pink punch-bag hanging from the soft palate's back end (it swings: period 52)
      this.uvula.position.set(0.02, TUN_Y - 0.19, -0.4); R.add(this.uvula);
      const um = hp("swtUvula", { color: "#ff8a9a", shininess: 50 });
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.16, 10).translate(0, -0.08, 0), um), bag = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12).scale(1, 1.25, 1).translate(0, -0.22, 0), um);
      for (const o of [cord, bag]) { o.castShadow = true; o.receiveShadow = true; this.uvula.add(o); }
      // the clock on the pharynx wall
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.13, 32), hm("swtClockF", { map: clockTex() })); face.position.set(CLOCK.x, CLOCK.y, -ZB + 0.075); R.add(face);
      near.box(plain, CLOCK.x - 0.16, CLOCK.y - 0.42, -ZB, CLOCK.x + 0.16, CLOCK.y + 0.17, -ZB + 0.06, "#8a5232");
      near.box(plain, CLOCK.x - 0.12, CLOCK.y - 0.38, -ZB + 0.06, CLOCK.x + 0.12, CLOCK.y - 0.13, -ZB + 0.065, "#4a2a1a");
      nc.torus(gloss, 0.135, 0.015, TRS(CLOCK.x, CLOCK.y, -ZB + 0.075), "#e8c050", TAU, 8);
      this.pend.position.set(CLOCK.x, CLOCK.y - 0.14, -ZB + 0.07); R.add(this.pend);
      this.pend.add(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.16, 0.006).translate(0, -0.08, 0), hm("swtPendR", { color: "#e8c050" })));
      this.pend.add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 20).rotateX(Math.PI / 2).translate(0, -0.19, 0.004), hp("swtPendB", { color: "#e8c050", shininess: 80 })));
    }
    // ================================================== THE HAIR: a thatched roof over the crown + the back + his crown spikes
    {
      const OU = S.OU, hairM = hm("swtHairM", { map: rep2(hairTex("swtHair", "#6a3a22"), 1.6, 1.2), side: THREE.DoubleSide }), hairCut = hm("swtHairCut", { color: "#5a301c", side: THREE.DoubleSide });
      const i0 = OU.findIndex((p) => p[0] < 1.45 && p[1] > 4.55), i1 = OU.findIndex((p) => p[0] < -1.3 && p[1] < 3.5);
      const IN = OU.slice(i0, i1 + 1), OUTH = IN.map((p, k) => {
        const a = IN[Math.max(0, k - 1)], b = IN[Math.min(IN.length - 1, k + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
        const u = k / (IN.length - 1), taper = Math.min(1, u / 0.08, (1 - u) / 0.12), tuft = Math.sqrt(Math.abs(Math.sin((k * Math.PI) / 11)));
        const d = (0.15 + 0.12 * tuft) * taper; return [p[0] + (ty / l) * d, p[1] - (tx / l) * d] as P2;
      });
      addM(strip(OUTH, 0.05, -ZO - 0.05, true, undefined, 3), hairM);
      addM(band(OUTH, IN, 0.05, true), hairCut);
      addM(band(OUTH, IN, -ZO - 0.05, false), hairCut);
      for (const [x, y, a, h] of [[0.3, 4.98, 0.35, 0.42], [0.58, 4.96, -0.15, 0.5], [0.02, 4.96, 0.75, 0.34]] as [number, number, number, number][]) {
        const sh = new THREE.Shape(); sh.moveTo(-0.13, 0); sh.quadraticCurveTo(-0.05, h * 0.5, 0.02, h); sh.quadraticCurveTo(0.02, h * 0.45, 0.13, 0); sh.closePath();
        addM(new THREE.ExtrudeGeometry(sh, { depth: ZO * 0.8, bevelEnabled: false }).translate(0, -0.04, -ZO * 0.9).applyMatrix4(TRS(x, y, 0, 0, 0, a)), hairCut);
      }
    }
    // ================================================== THE ROUTE ARROWS (dashed lanes on the back wall; drawRange grows with throatAt.cross)
    {
      const lane = (path: SV3[], dy: number, col: string) => {
        const pts = path.map((p) => V3(p[0] - THROAT[0], p[1] - THROAT[1] + dy, -ZB + 0.012)), curve = new THREE.CatmullRomCurve3(pts, false, "centripetal"), L = curve.getLength();
        const pos: number[] = [], n = Math.floor(L / 0.16);
        for (let k = 0; k < n; k++) {
          const u0 = (k * 0.16) / L, u1 = (k * 0.16 + 0.1) / L, a = curve.getPointAt(u0), b = curve.getPointAt(Math.min(1, u1)), d = b.clone().sub(a).normalize(), nn = V3(-d.y, d.x, 0).multiplyScalar(0.03);
          for (const p of [a.clone().add(nn), b.clone().add(nn), b.clone().sub(nn), a.clone().add(nn), b.clone().sub(nn), a.clone().sub(nn)]) pos.push(p.x, p.y, p.z);
        }
        // the arrow head at the end
        const e = curve.getPointAt(1), d = curve.getTangentAt(1), nn = V3(-d.y, d.x, 0);
        for (const p of [e.clone().addScaledVector(d, 0.1), e.clone().addScaledVector(nn, 0.09), e.clone().addScaledVector(nn, -0.09)]) pos.push(p.x, p.y, p.z);
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        const c = new THREE.Color(col), mat = new THREE.MeshBasicMaterial({ color: c.clone(), side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
        const m = new THREE.Mesh(g, mat); m.layers.set(NOINK); m.renderOrder = 3; R.add(m);
        this.lanes.push({ mesh: m, n: pos.length / 3, mat, col: c });
      };
      lane(AIR_PATH.slice(2, 7), 0, "#3a8af0");
      lane(FOOD_PATH.slice(1, 6), 0.1, "#ff7a2a");
    }
    near.build(R, true); nc.build(R, false);
    cloudSky(R, 733, CLOUD_GOLD, { lit: "#ffe0bc", mid: "#f4b6a0", shade: "#c8a0c8" });
    void rng;
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = throatAt(id, t);
    // the signs: an emissive ramp + a small eased swell (1 -> 1.08 -> 1 as the sign lights: never a pop)
    // (QA-A B16) each sign POPS in on its own word (scale-in with a small overshoot, never before), a gentle glow (never washed out)
    for (const s of this.signs) {
      // (QA-A B21) both signs shrink away as the camera glides in (378-388): never under the caption band mid-glide
      const k = S[s.key] * (1 - smooth((f - 378) / 10)), sw = smooth(Math.min(1, k * 1.4)) * (1 + 0.1 * Math.sin(Math.PI * Math.min(1, S[s.key])));
      s.mat.emissiveIntensity = 0.18 * k; s.m.scale.setScalar(Math.max(0.001, sw)); s.m.visible = k > 0.001;
    }
    // the route arrows draw in (352-362) and flash once where they cross (360), then stay painted
    for (const L of this.lanes) {
      const k = S.cross, n = Math.floor((L.n / 3) * k) * 3;
      // (cam pass) ONE set of route arrows: body_swthr's scrolling lane ribbons own them, so these sets dashes stay hidden
      L.mesh.visible = false; L.mesh.geometry.setDrawRange(0, n);
      L.mat.color.copy(L.col).multiplyScalar(1 + 0.9 * S.crossHit);
    }
    // the clock's pendulum (a 40-frame swing) + the uvula swinging (52), knocked by the SLAM (455)
    this.pend.rotation.z = 0.3 * Math.sin((TAU * f) / 40);
    this.uvula.rotation.z = 0.12 * Math.sin((TAU * f) / 52) + 0.35 * S.slamHit * Math.sin((f - 455) * 0.9);
  }
}
