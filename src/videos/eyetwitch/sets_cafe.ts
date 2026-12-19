// OWNER: agent a (sets). THE CAFE (local to CAFE; every shot): a cosy CLOSED cartoon street cafe lit by the world rig + lightfx (see
// sets_layout CAFED):
//   SHELL        a warm wooden plank floor, warm cream walls over a deep-green WAINSCOT (a cream rail, a baseboard, a crown moulding), side
//                walls, a front wall behind every camera, a ceiling with warm wooden beams: never a floating box set. The shell's walls cast NO
//                sun shadow (the warm window light reaches the floor: long soft shadows toward the lens).
//   THE BIG WINDOW (WIN_C, WIN_W x WIN_H, rounded top corners) behind THE TABLE: a thick deep-green frame + muntins + a deep sill, the PAINTED
//                street view behind (NOINK, unlit): a golden sky, houses with striped awnings across the road, THE SUN DISC low at CAFE_SUN_UV
//                (the visible light source; behind BEAN's left shoulder in C1hook). DUSK (story dusk(t)): the view turns a soft BLUE, the house
//                windows light up warm, the disc sinks a touch + reddens but stays visible.
//   THE ROUND WINDOW (WIN2_C, WIN2_R) above THE COUNTER: the same street (no disc).
//   THE GLOBE LAMPS (LAMPS, LAMP_R): round frosted globes FLUSH under fat brass caps (NO cord, NO rod): cream off -> a warm glowing globe on
//                (lampsAt). Their glow + pools are lightfx's.
//   DRESSING     a wall shelf of round jars + mugs + a plant, a round framed picture (no text), a chalkboard with DRAWN cup + croissant doodles
//                (NO text), only where it clears the watermark corner and never behind a face.
// THE TABLE + chairs, THE COUNTER, THE WALL DIAL are props'; the characters cast's. The watermark corner (inWatermark) = plain wall / ceiling.
// LEAD PLACEHOLDER (the fearsmell lab shell re-pointed: one big window + one round window, the globe lamps). agent a BUILDS + tunes: the
// room's paint + its dressing, the street view (THE SUN DISC readable in C1hook / C3cafe / THE LOOP), the dusk view, the lamps.
import * as THREE from "three";
import { CAFE, ET_PAL, dusk, lampsAt } from "./story";
import { CAFED, inWatermarkOf } from "./sets_layout";
import { shapeWall, rectPts, ellPts } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = CAFED, P = ET_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** the wainscot top */
const WAIN_Y = 0.95;

const floorTex = () => ctex("etCafeFloor", 512, 512, (g, r) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? P.floorA : P.floorB; g.fillRect(0, i * 64, 512, 64); }
  for (let i = 0; i < 1600; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,240,210,0.06)" : "rgba(80,50,30,0.06)"; g.fillRect(r() * 512, r() * 512, 8, 2); }
  g.strokeStyle = "rgba(70,40,20,0.35)"; g.lineWidth = 2;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); const x = (i * 197) % 512; g.beginPath(); g.moveTo(x, i * 64); g.lineTo(x, i * 64 + 64); g.stroke(); }
});
/** the painted street view (u, v across the window; v up): a soft sky + clouds, THE SUN DISC (+ its halo) at sun (u, v) when given, the
 *  houses across the road (pitched roofs, framed windows, scalloped striped awnings, round trees, planters), the pavement. dusk = the BLUE
 *  DUSK copy (the same street: a blue-violet sky with a pink horizon, the disc lower + redder, cool houses, WARM LIT WINDOWS). No text. */
const viewTex = (key: string, sun: [number, number] | null, aspect: number, dk: boolean) => ctex(key, 2048, Math.round(2048 / aspect), (g, r) => {
  const W = g.canvas.width, Hh = g.canvas.height, base = Hh * 0.8;
  const sky = g.createLinearGradient(0, 0, 0, base);
  if (!dk) { sky.addColorStop(0, "#7ea0ec"); sky.addColorStop(0.35, "#c8b4e0"); sky.addColorStop(0.62, "#ffc4a0"); sky.addColorStop(0.85, "#ffb46a"); sky.addColorStop(1, "#ffa050"); }
  else { sky.addColorStop(0, "#3c4aa4"); sky.addColorStop(0.4, "#5464bc"); sky.addColorStop(0.7, "#8a78c8"); sky.addColorStop(0.9, "#e890a8"); sky.addColorStop(1, "#f0a090"); }
  g.fillStyle = sky; g.fillRect(0, 0, W, Hh);
  // crisp round cartoon clouds (flat fill + a lighter top lobe: sharp, never blurry)
  const cloud = (cx: number, cy: number, w: number, c: string, hi: string) => {
    const lobes: [number, number, number][] = [[-0.36, 0.04, 0.16], [-0.14, -0.06, 0.22], [0.12, -0.1, 0.25], [0.36, 0.02, 0.17]];
    g.fillStyle = c; g.beginPath(); for (const [x, y, rr] of lobes) { g.moveTo(cx + x * w + rr * w * 0.5, cy + y * w * 0.5); g.arc(cx + x * w, cy + y * w * 0.5, rr * w * 0.5, 0, 7); }
    g.rect(cx - w * 0.36, cy, w * 0.72, w * 0.08); g.fill();
    g.fillStyle = hi; g.beginPath(); g.arc(cx + 0.08 * w, cy - 0.1 * w * 0.5 - 0.03 * w, 0.14 * w * 0.5, 0, 7); g.arc(cx - 0.16 * w, cy - 0.06 * w * 0.5 - 0.02 * w, 0.1 * w * 0.5, 0, 7); g.fill();
  };
  cloud(W * 0.72, Hh * 0.17, W * 0.3, dk ? "#6a70c0" : "#ffe6d8", dk ? "#8a88d0" : "#fff6ee");
  cloud(W * 0.12, Hh * 0.1, W * 0.22, dk ? "#5a62b0" : "#ffece0", dk ? "#7a7cc8" : "#fff8f0");
  if (sun) {
    const sx = sun[0] * W, sy = (1 - sun[1]) * Hh + (dk ? Hh * 0.05 : 0), R = W * 0.062;
    const halo = g.createRadialGradient(sx, sy, R * 0.6, sx, sy, R * 9);
    halo.addColorStop(0, dk ? "rgba(255,150,120,0.75)" : "rgba(255,200,120,0.95)"); halo.addColorStop(0.3, dk ? "rgba(255,120,120,0.25)" : "rgba(255,190,120,0.5)"); halo.addColorStop(1, "rgba(255,180,120,0)");
    g.fillStyle = halo; g.fillRect(0, 0, W, Hh);
    g.fillStyle = dk ? "#ffb090" : "#ffe680"; g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
    g.fillStyle = dk ? "#ffc8a8" : "#fffbe0"; g.beginPath(); g.arc(sx, sy, R * 0.72, 0, 7); g.fill();
    g.strokeStyle = dk ? "rgba(240,110,90,0.9)" : "#ff9a3a"; g.lineWidth = R * 0.1; g.beginPath(); g.arc(sx, sy, R * 0.97, 0, 7); g.stroke();
  }
  // the houses across the road
  const cols = dk ? ["#7a6a9a", "#8a7aa8", "#6a7aa0", "#8a6a98", "#7088a8"] : [P.houseA, P.houseB, P.houseC, "#f0b8a0", P.houseB];
  const roofs = dk ? ["#4a3a6a", "#3a3a6a", "#4a3a5a", "#3a4070", "#4a3a6a"] : ["#c8644a", "#a8584a", "#b8704a", "#c8644a", "#9a5a4a"];
  const n = 5, hw = W / n;
  // THE SUN's slot: the house under the disc is left out = a side street opening to the horizon (low hazy far roofs), so the low disc sits
  // just above them, readable (never painted over by a house)
  const gap = sun ? Math.min(n - 1, Math.floor(sun[0] * n)) : -1;
  if (gap >= 0) {
    const gx = gap * hw, fy = base - Hh * 0.035;
    g.fillStyle = dk ? "#8a80b8" : "#f0b890";
    for (let k = 0; k < 4; k++) { const x0 = gx + (k / 4) * hw - 4, ww = hw / 4 + 8, hh2 = Hh * (0.025 + 0.012 * ((k * 5) % 3)); g.fillRect(x0, fy - hh2, ww, base - fy + hh2 + 2); g.beginPath(); g.moveTo(x0, fy - hh2); g.lineTo(x0 + ww / 2, fy - hh2 - Hh * 0.018); g.lineTo(x0 + ww, fy - hh2); g.fill(); }
    const fh = g.createLinearGradient(0, base - Hh * 0.12, 0, base); fh.addColorStop(0, "rgba(255,220,170,0)"); fh.addColorStop(1, dk ? "rgba(200,170,220,0.5)" : "rgba(255,226,180,0.6)");
    g.fillStyle = fh; g.fillRect(gx, base - Hh * 0.12, hw, Hh * 0.12);
  }
  for (let i = 0; i < n; i++) {
    if (i === gap) continue;
    const x = i * hw - 6, w = hw + 12, h = Hh * (0.26 + 0.07 * ((i * 7) % 3)), top = base - h;
    g.fillStyle = roofs[i]; g.beginPath(); g.moveTo(x - 10, top + 4); g.lineTo(x + w / 2, top - h * 0.22); g.lineTo(x + w + 10, top + 4); g.closePath(); g.fill();
    g.fillStyle = cols[i]; g.fillRect(x, top, w, h + 4);
    // upper windows (framed; warm LIT at dusk)
    for (let k = 0; k < 2; k++) {
      const wx = x + w * (0.2 + 0.42 * k), wy = top + h * 0.14, ww = w * 0.18, wh = h * 0.24;
      g.fillStyle = "#fff4e4"; g.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
      const lit = dk && (i + k) % 3 !== 1;
      g.fillStyle = lit ? P.litWin : dk ? "#3a3a6a" : "#5a6a9a"; g.fillRect(wx, wy, ww, wh);
      if (lit) { const gl = g.createRadialGradient(wx + ww / 2, wy + wh / 2, 2, wx + ww / 2, wy + wh / 2, ww * 1.1); gl.addColorStop(0, "rgba(255,220,140,0.45)"); gl.addColorStop(1, "rgba(255,220,140,0)"); g.fillStyle = gl; g.fillRect(wx - ww, wy - wh, ww * 3, wh * 3); }
      g.fillStyle = "#fff4e4"; g.fillRect(wx + ww / 2 - 3, wy, 6, wh);
    }
    // the shop front: a scalloped striped awning over a window + a door
    const ay = base - h * 0.42, ah = h * 0.11;
    for (let s2 = 0; s2 < 6; s2++) { g.fillStyle = s2 % 2 ? (dk ? "#d8d0e8" : P.awningB) : (dk ? "#b04a5a" : P.awningA); g.fillRect(x + (w / 6) * s2, ay, w / 6 + 1, ah); g.beginPath(); g.arc(x + (w / 6) * (s2 + 0.5), ay + ah, w / 12, 0, Math.PI); g.fill(); }
    g.fillStyle = dk ? "#ffd88a" : "#4a5a80"; g.fillRect(x + w * 0.12, ay + ah * 1.9, w * 0.44, h * 0.22);
    g.fillStyle = dk ? "#4a3a5a" : "#7a4a3a"; g.fillRect(x + w * 0.66, ay + ah * 1.9, w * 0.2, base - ay - ah * 1.9);
  }
  // round trees + planters on the pavement (round, no poles)
  for (const [u, s2] of [[0.08, 1], [0.47, 0.85], [0.9, 1.1]] as [number, number][]) {
    const tx = u * W, ty = base - Hh * 0.06 * s2, tr = Hh * 0.075 * s2;
    g.fillStyle = dk ? "#3a5070" : "#5a9a4a"; g.beginPath(); g.arc(tx, ty, tr, 0, 7); g.arc(tx - tr * 0.7, ty + tr * 0.35, tr * 0.7, 0, 7); g.arc(tx + tr * 0.7, ty + tr * 0.35, tr * 0.7, 0, 7); g.fill();
    g.fillStyle = dk ? "rgba(120,150,200,0.35)" : "rgba(255,240,150,0.35)"; g.beginPath(); g.arc(tx - tr * 0.3, ty - tr * 0.35, tr * 0.45, 0, 7); g.fill();
    g.fillStyle = dk ? "#6a4a6a" : "#c8704a"; g.fillRect(tx - tr * 0.8, ty + tr * 0.7, tr * 1.6, base - ty - tr * 0.7 + Hh * 0.02);
  }
  // the pavement + road (a warm sunlit kerb at golden hour)
  const pv = g.createLinearGradient(0, base, 0, Hh); pv.addColorStop(0, dk ? "#6a6a90" : "#e8c8a0"); pv.addColorStop(1, dk ? "#4a4a70" : "#b8a090");
  g.fillStyle = pv; g.fillRect(0, base, W, Hh - base);
  if (!dk) { g.fillStyle = "rgba(255,210,140,0.35)"; for (let i = 0; i < 40; i++) g.fillRect(r() * W, base + r() * (Hh - base), 30 + r() * 60, 3); }
  // a soft warm haze over the far street (golden) / a cool haze (dusk), strongest at the horizon
  const hz = g.createLinearGradient(0, base - Hh * 0.35, 0, base + Hh * 0.05);
  hz.addColorStop(0, "rgba(255,200,140,0)"); hz.addColorStop(1, dk ? "rgba(140,140,220,0.25)" : "rgba(255,210,150,0.35)");
  g.fillStyle = hz; g.fillRect(0, 0, W, Hh);
});
const LAMP_ON = new THREE.Color(P.lampOn).multiplyScalar(1.3);
export class CafeShell {
  root = new THREE.Group();
  private lampMats: THREE.MeshBasicMaterial[] = [];
  private duskMats: THREE.MeshBasicMaterial[] = [];
  private lampGrps: THREE.Group[] = [];
  /** per lamp, per shot (1-5): hidden (its globe would sit in the watermark corner of that shot's still camera) */
  private lampHide: boolean[][] = [];
  constructor() {
    const R = this.root;
    R.position.set(...CAFE);
    const add = <T extends THREE.Object3D>(o: T, cast = true): T => { o.castShadow = cast; o.receiveShadow = true; R.add(o); return o; };
    const mesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => add(new THREE.Mesh(g, m), cast);
    const D = H.frontZ - H.backZ, cz = (H.frontZ + H.backZ) / 2, Wd = H.x1 - H.x0;
    // ---- floor (planks) + ceiling ----
    const ft = floorTex().clone(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(Wd / 2.4, D / 2.4); ft.needsUpdate = true;
    const floor = mesh(new THREE.PlaneGeometry(Wd, D), hm("etCafeFloor", { color: "#ffffff", map: ft }), false);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, cz);
    const ceil = mesh(new THREE.PlaneGeometry(Wd, D), hm("etCafeCeil", { color: "#fff2e0", side: THREE.DoubleSide }), false);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H.ceil, cz);
    const beamM = hm("etCafeBeam", { color: P.shelf });
    for (const z of [-1.6, 1.2, 2.6]) mesh(new THREE.BoxGeometry(Wd, 0.12, 0.16), beamM, false).position.set(0, H.ceil - 0.06, z);
    // ---- the walls: cream above the wainscot, green below; the back wall in two halves (ONE hole each: the big window / the round window) ----
    const wallM = hm("etCafeWall", { color: P.wall, side: THREE.DoubleSide });
    const xm = 1.45, [WX, WY] = H.win, hw = H.winW / 2, hh = H.winH / 2, rr = 0.35;
    const winPts: THREE.Vector2[] = [];
    winPts.push(new THREE.Vector2(WX - hw, WY - hh), new THREE.Vector2(WX + hw, WY - hh));
    for (let i = 0; i <= 10; i++) { const a = (i / 10) * (Math.PI / 2); winPts.push(new THREE.Vector2(WX + hw - rr + Math.cos(a) * rr, WY + hh - rr + Math.sin(a) * rr)); }
    for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + (i / 10) * (Math.PI / 2); winPts.push(new THREE.Vector2(WX - hw + rr + Math.cos(a) * rr, WY + hh - rr + Math.sin(a) * rr)); }
    const dense = (pts: THREE.Vector2[], step = 0.2) => pts.flatMap((a, i) => { const b = pts[(i + 1) % pts.length], n = Math.max(1, Math.ceil(a.distanceTo(b) / step)); return Array.from({ length: n }, (_, k) => a.clone().lerp(b, k / n)); });
    // (the big window's sill (WY - hh = 0.72) sits below WAIN_Y: the upper wall starts at the sill line on the left half)
    const SILL = WY - hh;
    for (const [z, dn] of [[H.backZ, true], [H.backZ - 0.004, false]] as [number, boolean][]) {
      const parts: [number, number, number, THREE.Vector2[]][] = [[H.x0, xm, SILL - 0.001, winPts], [xm, H.x1, WAIN_Y, ellPts(H.win2[0], H.win2[1], H.win2R, H.win2R, 64)]];
      for (const [u0, u1, v0, hole] of parts) {
        const o = rectPts(u0, u1, v0, H.ceil);
        mesh(shapeWall(dn ? dense(o) : o, [hole], (u, v) => V(u, v, z)), wallM, false);
      }
    }
    const wainM = hm("etCafeWain", { color: P.wainscot, side: THREE.DoubleSide });
    mesh(new THREE.PlaneGeometry(xm - H.x0, SILL), wainM, false).position.set((H.x0 + xm) / 2, SILL / 2, H.backZ + 0.002);
    mesh(new THREE.PlaneGeometry(H.x1 - xm, WAIN_Y), wainM, false).position.set((H.x1 + xm) / 2, WAIN_Y / 2, H.backZ + 0.002);
    for (const [x, ry] of [[H.x0, Math.PI / 2], [H.x1, -Math.PI / 2]] as [number, number][]) {
      const up = mesh(new THREE.PlaneGeometry(D, H.ceil - WAIN_Y), wallM, false); up.position.set(x, (H.ceil + WAIN_Y) / 2, cz); up.rotation.y = ry;
      const lo = mesh(new THREE.PlaneGeometry(D, WAIN_Y), wainM, false); lo.position.set(x, WAIN_Y / 2, cz); lo.rotation.y = ry;
    }
    const front = mesh(new THREE.PlaneGeometry(Wd, H.ceil), hm("etCafeWallF", { color: P.wall, side: THREE.DoubleSide }), false); front.position.set(0, H.ceil / 2, H.frontZ); front.rotation.y = Math.PI;
    const trim = hm("etCafeTrim", { color: P.trim });
    const trims = (y: number, h: number, d: number) => {
      mesh(new THREE.BoxGeometry(Wd, h, d), trim, false).position.set(0, y, H.backZ + d / 2);
      for (const x of [H.x0 + d / 2, H.x1 - d / 2]) mesh(new THREE.BoxGeometry(d, h, D), trim, false).position.set(x, y, cz);
    };
    trims(0.07, 0.14, 0.04); trims(H.ceil - 0.06, 0.12, 0.08);
    // ---- THE BIG WINDOW: a thick green frame + muntins + a deep sill + the painted street ----
    const frameM = hm("etCafeFrame", { color: P.winFrame });
    const ring = winPts.map((p) => V(p.x, p.y, H.backZ + 0.03));
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], L = a.distanceTo(b);
      const m = mesh(new THREE.BoxGeometry(L + 0.06, 0.09, 0.08), frameM); m.position.copy(a).lerp(b, 0.5); m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
    }
    for (const u of [-1 / 3, 1 / 3]) mesh(new THREE.BoxGeometry(0.04, H.winH, 0.04), frameM).position.set(WX + u * H.winW, WY, H.backZ - 0.03);
    mesh(new THREE.BoxGeometry(H.winW, 0.04, 0.04), frameM).position.set(WX, WY + 0.2, H.backZ - 0.03);
    mesh(new THREE.BoxGeometry(H.winW + 0.2, 0.07, 0.24), frameM).position.set(WX, SILL - 0.02, H.backZ + 0.1);
    // the golden street + its BLUE DUSK copy just in front (its opacity = dusk(t)): one painted world, two lights
    const views = (key: string, sun: [number, number] | null, aspect: number, geo: () => THREE.BufferGeometry, x: number, y: number, z: number) => {
      for (const dk of [false, true]) {
        const m = um(key + (dk ? "D" : "G"), { map: viewTex(key + (dk ? "D" : "G"), sun, aspect, dk), fog: false, transparent: dk, opacity: dk ? 0 : 1, depthWrite: !dk });
        if (dk) this.duskMats.push(m);
        const v = new THREE.Mesh(geo(), m); v.position.set(x, y, z + (dk ? 0.004 : 0)); v.layers.set(NOINK); v.renderOrder = dk ? 1 : 0; R.add(v);
      }
    };
    views("etCafeViewA", [0.5 + (H.sunUV[0] - 0.5) * H.winW / (H.winW + 0.1), 0.5 + (H.sunUV[1] - 0.5) * H.winH / (H.winH + 0.1)], (H.winW + 0.1) / (H.winH + 0.1), () => new THREE.PlaneGeometry(H.winW + 0.1, H.winH + 0.1), WX, WY, H.backZ - 0.12);
    // ---- THE ROUND WINDOW above the counter ----
    const [RX, RY] = H.win2;
    mesh(new THREE.TorusGeometry(H.win2R + 0.03, 0.06, 16, 64), frameM).position.set(RX, RY, H.backZ + 0.03);
    views("etCafeViewB", null, 1, () => new THREE.CircleGeometry(H.win2R + 0.02, 48), RX, RY, H.backZ - 0.1);
    // ---- THE GLOBE LAMPS: frosted globes flush under fat brass caps (no cord). A lamp a shot's STILL camera would show in the watermark
    //      corner is left out of that WHOLE shot (no pop; follows the cam pass) ----
    const capM = hm("etLampCap", { color: P.lampCap });
    H.lamps.forEach(([LX, LY, LZ], i) => {
      const grp = new THREE.Group(); R.add(grp); this.lampGrps.push(grp);
      const capH = H.ceil - (LY + H.lampR) + 0.03;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, capH, 24), capM); cap.position.set(LX, (H.ceil + LY + H.lampR) / 2 - 0.01, LZ); grp.add(cap);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 10, 32), capM); rim.rotation.x = Math.PI / 2; rim.position.set(LX, LY + H.lampR - 0.02, LZ); grp.add(rim);
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.lampOff) }); this.lampMats.push(m);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(H.lampR, 32, 20), m); globe.position.set(LX, LY, LZ); globe.layers.set(NOINK); grp.add(globe);
      const c = V(CAFE[0] + LX, CAFE[1] + LY + 0.04, CAFE[2] + LZ);
      this.lampHide.push([1, 2, 3, 4, 5].map((id) => inWatermarkOf([id], c, H.lampR + 0.06, true)));
      void i;
    });
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    // THE GLOBE LAMPS: cream off -> a warm glowing globe on
    const L = lampsAt(t).k;
    for (const m of this.lampMats) m.color.set(P.lampOff).lerp(LAMP_ON, L);
    this.lampGrps.forEach((g, i) => { g.visible = !this.lampHide[i][id - 1]; });
    // the painted street fades to its BLUE DUSK copy (back to gold on the loop)
    const k = dusk(t);
    for (const m of this.duskMats) { m.opacity = k; m.visible = k > 0.002; }
  }
}
/** (lightfx) THE SUN DISC in the big window (LOCAL to CAFE) */
export const cafeSunLocal = (): THREE.Vector3 => V(H.win[0] + (H.sunUV[0] - 0.5) * H.winW, H.win[1] + (H.sunUV[1] - 0.5) * H.winH, H.backZ - 0.11);
/** (lightfx) a GLOBE LAMP's centre (LOCAL to CAFE) */
export const cafeLampLocal = (i: number): THREE.Vector3 => V(...H.lamps[i]);
