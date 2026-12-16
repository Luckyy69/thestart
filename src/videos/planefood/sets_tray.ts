// OWNER: agent a (sets). THE FLAVOUR CLUB (local to TRAY; shots 2 "club", 4 "rings"): BEAN's tray seen HUGE (see sets_layout TRAYD).
//   THE TRAY TOP   the floor: soft warm grey-cream moulded plastic (a fine speckle, a big soft moulded well ridge, a cup ring far right),
//                  its raised rounded RIM far behind (backZ) running the whole width.
//   THE SEAT BACK  the GIANT seat back of the seat ahead rising behind the rim (screen-left half: soft blue woven fabric, stitched panels,
//                  a seat-pocket band low down, a FLAT rounded tray latch plate; NO logos) carrying the "FLAVOUR CLUB" BANNER (the ONLY
//                  text: a cream rounded plate with a golden rim, mounted flat on the fabric; BANNER_C / BANNER_W x BANNER_H, below the
//                  watermark band + clear of the SALTY / -30% labels in C2club).
//   THE WALL       the giant cream fuselage wall beside it (screen-right) with THE GIANT OVAL WINDOW (GW_C, GW_W x GW_H: a deep cream bevelled
//                  bezel + the painted view: sets_pfview PaintedView, the golden sky + THE SUN DISC + the cloud sea + the wing + THE ENGINE;
//                  shot 4 "rings": the sunset amber, the sun lower, THE ENGINE glowing warm, engineAt.glow, its pulse on ringsAt.ph).
//   THE CEILING    a giant cabin ceiling closing it (TT_CEIL): never a floating box set.
// The giant meal landscape is props', THE FLAVOUR METER body's, the blobs cast's. The watermark corner (inWatermarkTray) = plain fabric.
import * as THREE from "three";
import { TRAY, PF_PAL, engineAt, ringsAt, camAt, FPS } from "./story";
import { TRAYD } from "./sets_layout";
import { shapeWall, rectPts, ellPts, funnel, FONT } from "./sets_kit";
import { hm, hp } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { PaintedView, ViewOpts, viewSun, viewEngine } from "./sets_pfview";

const H = TRAYD;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const [GX, GY] = H.gw;
const GWW = H.gwW, GWH = H.gwH, WZ = H.wallZ;
/** the world's half width (well past every camera) */
const HW = 9;
/** the seat back: its front face z, its right edge x (the giant window's bezel starts right of it), its top */
const SB_Z = H.backZ - 0.12, SB_TOP = 4.6;
const BEZ_W = 0.26, BEZ_D = 0.2, PANE_D = 0.32;
const SB_X1 = GX - GWW / 2 - BEZ_W - 0.25;
/** THE BANNER (local): centre + size (mounted on the seat back's fabric) */
export const BANNER_C: [number, number, number] = [-0.95, 3.25, SB_Z + 0.03];
export const BANNER_W = 1.3, BANNER_H = BANNER_W * (360 / 1024);
/** the giant window's painted view (the reference lens = C2club's first frame, LOCAL) */
const REF = (() => { const c = camAt(2, 102).pos; return V(c[0] - TRAY[0], c[1] - TRAY[1], c[2] - TRAY[2]); })();
const VIEW: ViewOpts = {
  key: "tray", c: V(GX, GY, WZ - PANE_D), w: GWW, h: GWH, ref: REF, sunUV: [0.36, 0.64], engineUV: [0.5, 0.3], horizonV: 0.42,
  span: 2.2, sunR: 0.075, wing: true, guard: 0.35,
};
const BANK = (3 * Math.PI) / 180;
/** shot 4 ("rings": after THE TURN) = the sunset amber, the sun low, the bank; shot 2 = golden */
const after = (id: number) => (id === 4 ? 1 : 0);
/** THE GIANT WINDOW's sun disc + engine (LOCAL) for lightfx */
export const giantSunAt = (id: number) => viewSun(VIEW, 0.5 * after(id), BANK * after(id));
export const giantEngineAt = (id: number) => viewEngine(VIEW, BANK * after(id));

// ------------------------------------------------------------------------------------------------ paintings
/** the tray top: warm grey-cream plastic, a fine speckle, soft moulded ridges (2048 px = 8 m) */
const floorTex = () => ctex("pftFloor", 2048, 2048, (g, r) => {
  const M = 2048 / 8, X = (x: number) => (x + 4) * M, Z = (z: number) => (z + 4) * M;
  g.fillStyle = "#e6e0d8"; g.fillRect(0, 0, 2048, 2048);
  const sh = g.createRadialGradient(1024, 1100, 200, 1024, 1100, 1300);
  sh.addColorStop(0, "rgba(255,250,240,0.35)"); sh.addColorStop(1, "rgba(160,140,130,0.18)");
  g.fillStyle = sh; g.fillRect(0, 0, 2048, 2048);
  for (let i = 0; i < 26000; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.08)" : "rgba(120,100,90,0.06)"; const s = 1 + r() * 2.5; g.fillRect(r() * 2048, r() * 2048, s, s); }
  // the moulded well: a big soft rounded ridge (a light lip + a soft dark groove)
  const ridge = (x0: number, z0: number, x1: number, z1: number, rad: number) => {
    g.lineWidth = 10; g.strokeStyle = "rgba(150,130,118,0.22)"; g.beginPath(); g.roundRect(X(x0), Z(z0), X(x1) - X(x0), Z(z1) - Z(z0), rad * M); g.stroke();
    g.lineWidth = 6; g.strokeStyle = "rgba(255,252,244,0.55)"; g.beginPath(); g.roundRect(X(x0) + 8, Z(z0) + 8, X(x1) - X(x0) - 16, Z(z1) - Z(z0) - 16, rad * M); g.stroke();
  };
  ridge(-3.6, -2.75, 3.6, 3.6, 0.9);
  ridge(-2.9, -2.45, 2.9, 1.35, 0.7);
  // the cup ring (far right)
  g.lineWidth = 9; g.strokeStyle = "rgba(150,130,118,0.22)"; g.beginPath(); g.arc(X(2.4), Z(1.0), 0.5 * M, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 5; g.strokeStyle = "rgba(255,252,244,0.5)"; g.beginPath(); g.arc(X(2.4), Z(1.0), 0.5 * M - 9, 0, Math.PI * 2); g.stroke();
});
/** the seat-back fabric: a soft blue weave, stitched panel seams, the seat-pocket band (1024 px = 4 m wide, 1024 = 4.6 m tall) */
const fabricTex = () => ctex("pftFabric", 1024, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  gr.addColorStop(0, "#5e88cc"); gr.addColorStop(1, "#4e76b8");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  // the weave: a fine diagonal cross-hatch + speckle
  g.strokeStyle = "rgba(255,255,255,0.05)"; g.lineWidth = 2;
  for (let k = -1024; k < 2048; k += 14) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 1024, 1024); g.stroke(); }
  g.strokeStyle = "rgba(20,30,80,0.06)";
  for (let k = -1024; k < 2048; k += 14) { g.beginPath(); g.moveTo(k + 1024, 0); g.lineTo(k, 1024); g.stroke(); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.06)" : "rgba(10,20,70,0.07)"; g.fillRect(r() * 1024, r() * 1024, 2, 2); }
  // stitched seam: the headrest band (no vertical seams: the watermark corner stays plain fabric) (dashed light stitches beside a soft groove)
  const Yp = (y: number) => 1024 - (y / SB_TOP) * 1024;
  const seam = (x0: number, y0: number, x1: number, y1: number) => {
    g.strokeStyle = "rgba(20,30,80,0.25)"; g.lineWidth = 5; g.setLineDash([]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = "rgba(230,240,255,0.45)"; g.lineWidth = 2.5; g.setLineDash([10, 9]); g.beginPath(); g.moveTo(x0 + 9, y0); g.lineTo(x1 + 9, y1); g.stroke();
    g.setLineDash([]);
  };
  seam(0, Yp(3.4), 1024, Yp(3.4));
  // the seat-pocket band: a slightly darker panel with a soft elastic top edge (low on the seat back)
  g.fillStyle = "rgba(30,40,100,0.16)"; g.beginPath(); g.roundRect(230, Yp(1.5), 560, Yp(0.1) - Yp(1.5), 30); g.fill();
  g.strokeStyle = "rgba(220,232,255,0.35)"; g.lineWidth = 8; g.beginPath(); g.moveTo(240, Yp(1.5) + 6); g.lineTo(780, Yp(1.5) + 6); g.stroke();
});
/** the giant cream wall: soft panel gradient + speckle */
const wallTex = () => ctex("pftWall", 1024, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  gr.addColorStop(0, "#efe6d8"); gr.addColorStop(0.7, "#f4ede2"); gr.addColorStop(1, "#e2d6c4");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8000; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.06)" : "rgba(120,96,80,0.05)"; g.fillRect(r() * 1024, r() * 1024, 2, 2); }
});
/** THE BANNER: a soft coral CLOTH banner (a cream hem, a scalloped pennant bottom edge), "FLAVOUR CLUB" in cream letters with a plum
 *  outline (reads as set dressing, never as an overlay label) */
const BAN_TW = 1024, BAN_TH = 360;
const bannerTex = () => ctex("pftBanner2", BAN_TW, BAN_TH, (g) => {
  g.clearRect(0, 0, BAN_TW, BAN_TH);
  const body = () => {
    g.beginPath(); g.moveTo(12, 20); g.lineTo(BAN_TW - 12, 20); g.lineTo(BAN_TW - 12, 270);
    const n = 9, w = (BAN_TW - 24) / n;
    for (let i = n - 1; i >= 0; i--) { const x = 12 + i * w; g.quadraticCurveTo(x + w * 0.5, 340, x, 270); }
    g.closePath();
  };
  g.save(); g.translate(5, 8); body(); g.fillStyle = "rgba(30,20,60,0.28)"; g.fill(); g.restore();
  body();
  const gr = g.createLinearGradient(0, 20, 0, 330); gr.addColorStop(0, "#ff6f72"); gr.addColorStop(1, "#e94a66");
  g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip();
  g.fillStyle = "#fff1dc"; g.fillRect(0, 20, BAN_TW, 30);                     // the hem
  g.strokeStyle = "rgba(255,240,220,0.7)"; g.lineWidth = 4; g.setLineDash([14, 10]);
  g.beginPath(); g.moveTo(20, 62); g.lineTo(BAN_TW - 20, 62); g.stroke();       // a stitched line under the hem
  g.beginPath(); g.moveTo(20, 252); g.lineTo(BAN_TW - 20, 252); g.stroke(); g.setLineDash([]);
  g.restore();
  body(); g.lineWidth = 6; g.strokeStyle = PF_PAL.ink; g.lineJoin = "round"; g.stroke();
  g.font = `900 150px ${FONT}`; g.textBaseline = "middle";
  const txt = "FLAVOUR CLUB", tw = g.measureText(txt).width, s = Math.min(1, 900 / tw);
  g.save(); g.translate(BAN_TW / 2, 160); g.scale(s, 1); g.textAlign = "center";
  g.lineWidth = 20; g.strokeStyle = PF_PAL.ink; g.strokeText(txt, 0, 0);
  g.fillStyle = "#fff4e0"; g.fillText(txt, 0, 0);
  g.restore();
});

export class TrayShell {
  root = new THREE.Group();
  private view: PaintedView;
  constructor() {
    const R = this.root;
    R.position.set(...TRAY);
    // ---- THE TRAY TOP (the floor) ----
    const ft = floorTex().clone(); ft.wrapS = ft.wrapT = THREE.ClampToEdgeWrapping; ft.needsUpdate = true;
    const fg = new THREE.PlaneGeometry(8, 8);
    const floor = new THREE.Mesh(fg, hp("pftFloor", { color: "#ffffff", map: ft, shininess: 18, specular: "#3a3028" }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, H.groundY, 0.6); floor.receiveShadow = true; R.add(floor);
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW, 16), hm("pftApron", { color: "#e6dfd2" }));
    apron.rotation.x = -Math.PI / 2; apron.position.set(0, H.groundY - 0.002, 4); apron.receiveShadow = true; R.add(apron);
    // ---- THE RIM: a rounded lip running the whole width at backZ ----
    const rimSh = new THREE.Shape();
    rimSh.moveTo(0.22, 0); rimSh.quadraticCurveTo(0.2, 0.26, 0.02, 0.3); rimSh.lineTo(-0.2, 0.3); rimSh.lineTo(-0.2, 0); rimSh.closePath();
    const rimG = new THREE.ExtrudeGeometry(rimSh, { depth: 2 * HW, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 12 });
    rimG.rotateY(-Math.PI / 2); rimG.translate(HW, H.groundY, H.backZ);
    const rim = new THREE.Mesh(rimG, hm("pftRim", { color: "#ddd4c6" })); rim.castShadow = false; rim.receiveShadow = true; R.add(rim);
    // ---- THE SEAT BACK (screen-left): a soft cushioned slab of blue fabric ----
    const sbS = new THREE.Shape(), x0 = -HW, x1 = SB_X1, rr = 0.6;
    sbS.moveTo(x0, 0); sbS.lineTo(x1, 0); sbS.lineTo(x1, SB_TOP - rr); sbS.quadraticCurveTo(x1, SB_TOP, x1 - rr, SB_TOP); sbS.lineTo(x0, SB_TOP); sbS.closePath();
    const sbG = new THREE.ExtrudeGeometry(sbS, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.14, bevelSegments: 6, curveSegments: 16 });
    sbG.translate(0, 0, SB_Z - 0.3 - 0.12);
    // fabric uvs in metres (4 m x SB_TOP per tile, anchored at the seat back's right edge)
    const sp = sbG.getAttribute("position") as THREE.BufferAttribute, suv = sbG.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < sp.count; i++) suv.setXY(i, (sp.getX(i) - (x1 - 4)) / 4, sp.getY(i) / SB_TOP);
    const fab = fabricTex().clone(); fab.wrapS = THREE.RepeatWrapping; fab.wrapT = THREE.ClampToEdgeWrapping; fab.needsUpdate = true;
    const seat = new THREE.Mesh(sbG, hm("pftSeat", { color: "#ffffff", map: fab })); seat.castShadow = false; seat.receiveShadow = true; R.add(seat);
    // the tray latch: a FLAT rounded plate near the top (no knob)
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.04), hm("pftLatch", { color: "#d8d0c4" }));
    latch.position.set(-2.4, 3.05, SB_Z + 0.01); R.add(latch);
    // ---- THE GIANT WALL (screen-right) with THE GIANT OVAL WINDOW ----
    const a = GWW / 2, b = GWH / 2, N = 128;
    const wg = shapeWall(rectPts(SB_X1 - 1, HW, 0, H.ceil), [ellPts(GX, GY, a + BEZ_W, b + BEZ_W, N)], (u, v) => V(u, v, WZ));
    const wuv = wg.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < wuv.count; i++) wuv.setXY(i, wuv.getX(i) / 4, wuv.getY(i) / H.ceil);
    const wt = wallTex().clone(); wt.wrapS = THREE.RepeatWrapping; wt.wrapT = THREE.ClampToEdgeWrapping; wt.needsUpdate = true;
    const wall = new THREE.Mesh(wg, hm("pftWall", { color: "#ffffff", map: wt, side: THREE.DoubleSide })); wall.receiveShadow = true; wall.castShadow = false; R.add(wall);
    const toW = (u: number, v: number, d: number) => V(u, v, WZ - d);
    const outer = ellPts(GX, GY, a + BEZ_W, b + BEZ_W, N), lip = ellPts(GX, GY, a + 0.04, b + 0.04, N), pane = ellPts(GX, GY, a, b, N);
    const bez = new THREE.Mesh(funnel(outer, lip, 0, BEZ_D, toW), hm("pftBezel", { color: PF_PAL.bezel, side: THREE.DoubleSide }));
    bez.receiveShadow = true; R.add(bez);
    const frame = new THREE.Mesh(funnel(lip, pane, BEZ_D, PANE_D, toW), hm("pftFrame", { color: "#d6cbbb", side: THREE.DoubleSide })); R.add(frame);
    this.view = new PaintedView(VIEW); R.add(this.view.root);
    // ---- the ceiling (closed) ----
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW, 16), hm("pftCeil", { color: PF_PAL.bin, side: THREE.DoubleSide }));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H.ceil, WZ + 8); R.add(ceil);
    // ---- THE BANNER (unlit, NOINK: its own painted ink rim) ----
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(BANNER_W, BANNER_H), new THREE.MeshBasicMaterial({ map: bannerTex(), transparent: true, fog: false }));
    ban.position.set(...BANNER_C); ban.layers.set(NOINK); R.add(ban);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const E = engineAt(t), R = ringsAt(t), k = after(id);
    const glow = k * Math.max(0.6, E.glow) * (0.82 + 0.18 * Math.sin(R.ph * Math.PI * 2 * 1.4));
    this.view.update(1 - k, BANK * k, 0.5 * k, glow, (f / FPS) * 0.02);
  }
}
