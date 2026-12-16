// OWNER: agent a (sets). THE CABIN (local to CABIN; shots 1 "golden" = THE LOOP, 3 "golden" -> "shade" (370-384), 5 "shade" -> "golden"
// (792-816)). A cosy, CLOSED, GENERIC cartoon airplane cabin lit by the WORLD rig + lightfx (see sets_layout CABD).
//   SHELL: warm cream sidewall panels (painted: soft panel seams, a dado line, a lower sidewall with a soft air-return grille, warm AO toward
//     the floor + under the bins), a soft teal carpet with a tiny dot weave, a ceiling with a warm COVE glow line, a row of CLOSED overhead bins
//     (rounded doors, flat recessed latch plates, no handles that read as knobs) with round warm reading-light domes underneath (no cables),
//     a front wall behind every camera (closed for the shadow map: never a floating box set). NO logos, NO text, NO screens.
//   THE OVAL WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) over BEAN's screen-right shoulder: a deep soft cream bevelled bezel (a funnel from the
//     wall into the pane) + a greige pane frame. OUTSIDE (sets_pfview PaintedView: NOINK, unlit): the golden sky (cross-faded to the sunset
//     amber by goldSkyAt), THE SUN DISC low in the pane (SUN_UV; sunAt.low sinks it with the bank), the far towers, THE CLOUD SEA drifting
//     screen-left (loop-safe), the wing + THE ENGINE (ENGINE_UV; its glow card fades in with engineAt.glow). THE BANK (shadeAt.bank) tilts
//     the whole view 4 deg (never the room). Two NEIGHBOUR windows (+-WIN_PITCH) share the far sky + cloud sea; their shades sit still.
//   THE SHADE: a cream ribbed plastic shade inside the bezel; its bottom edge at the opening's top - shadeAt.down x WINDOW_H (exactly where
//     cast_pf_bean's mitten reaches), a rounded lip + a ROUND pull tab at x WINDOW_C - 0.2 WINDOW_W.
// The watermark corner (inWatermark) keeps plain bin doors: the reading lights there are dropped.
import * as THREE from "three";
import { CABIN, PF_PAL, camAt, sunAt, shadeAt, engineAt, FPS, TOTAL } from "./story";
import { CABD, goldSkyAt, inWatermark } from "./sets_layout";
import { shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { PaintedView, ViewOpts, viewSun, viewEngine } from "./sets_pfview";

const H = CABD;
const X0 = H.x0, X1 = H.x1, BZ = H.wallZ, FZ = H.frontZ, CEIL = H.ceil;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const WX = H.window[0], WY = H.window[1], WW = H.windowW, WH = H.windowH;
/** the window opening (local): [x0, x1, y0, y1, z] (the pane opening; the bezel funnels out BEZ_W round it) */
export const WIN_RECT = [WX - WW / 2, WX + WW / 2, WY - WH / 2, WY + WH / 2, BZ] as const;
/** the neighbouring windows' pitch (one each side) */
export const WIN_PITCH = 1.05;
const BEZ_W = 0.075, BEZ_D = 0.06, PANE_D = 0.1, SHADE_D = 0.068;
/** the bins: bottom, depth out of the wall */
const BIN_Y = 2.0, BIN_D = 0.5;
/** the reference lens for the view out = the hook camera C1hook (frame 0 + THE LOOP), LOCAL */
const REF = (() => { const c = camAt(1, 0).pos; return V(c[0] - CABIN[0], c[1] - CABIN[1], c[2] - CABIN[2]); })();
export const VIEW_REF = REF;
const BANK_RAD = (4 * Math.PI) / 180;
/** the painted view's spec (LOCAL to CABIN) */
const VIEW: ViewOpts = {
  key: "cab", c: V(WX, WY, BZ - PANE_D), w: WW, h: WH, ref: REF, sunUV: H.sunUV, engineUV: H.engineUV, horizonV: 0.42,
  span: 3.6, sunR: 0.085, wing: true, guard: 0.35,
};
/** the golden amount of the SKY (1 = golden .. 0 = the sunset amber after the shade) */
export const skyGoldAt = (id: number, f: number) => goldSkyAt(id, f);
/** THE SUN DISC at (id, f): LOCAL position, alpha, size (the core diameter) */
export const discAt = (_id: number, f: number) => {
  const S = sunAt(f / FPS), d = viewSun(VIEW, S.low, BANK_RAD * shadeAt(f / FPS).bank);
  return { sun: d.p, sunA: S.up, sunS: d.d };
};
/** THE ENGINE painted in the window at (id, f): LOCAL position + its nacelle length (for the glow bloom) */
export const engineViewAt = (_id: number, f: number) => viewEngine(VIEW, BANK_RAD * shadeAt(f / FPS).bank);

// ------------------------------------------------------------------------------------------------ paintings
const WT_W = 2048, WT_H = 1024;
/** the sidewall (x0..x1, 0..ceil): cream panels, seams between the windows, the dado line, the lower sidewall + grille, warm AO */
const wallTex = () => ctex("pfcWall", WT_W, WT_H, (g, r) => {
  const X = (x: number) => ((x - X0) / (X1 - X0)) * WT_W, Y = (y: number) => WT_H - (y / CEIL) * WT_H;
  const base = g.createLinearGradient(0, 0, 0, WT_H);
  base.addColorStop(0, "#e6dccf"); base.addColorStop(0.16, "#f1e9de"); base.addColorStop(0.5, "#f3ece2"); base.addColorStop(0.62, "#eee6da");
  base.addColorStop(0.63, "#e4d9ca"); base.addColorStop(0.9, "#d9ccbb"); base.addColorStop(1, "#c8baa8");
  g.fillStyle = base; g.fillRect(0, 0, WT_W, WT_H);
  // a faint fine speckle (keeps the big flat wall alive, sharp at phone size)
  for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(120,96,80,0.04)"; g.fillRect(r() * WT_W, r() * WT_H, 2, 2); }
  // the dado: a soft rounded trim line at armrest height
  const dy = Y(0.92);
  g.fillStyle = "rgba(255,250,242,0.9)"; g.fillRect(0, dy - 7, WT_W, 6);
  g.fillStyle = "rgba(150,124,104,0.35)"; g.fillRect(0, dy, WT_W, 4);
  // panel seams: midway between the windows (a soft groove: a dark line + a light lip)
  for (const sx of [WX - WIN_PITCH * 1.5, WX - WIN_PITCH / 2, WX + WIN_PITCH / 2, WX + WIN_PITCH * 1.5]) {
    const x = X(sx);
    g.fillStyle = "rgba(140,116,100,0.32)"; g.fillRect(x - 2, Y(BIN_Y), 4, Y(0) - Y(BIN_Y));
    g.fillStyle = "rgba(255,252,246,0.6)"; g.fillRect(x + 2, Y(BIN_Y), 3, Y(0) - Y(BIN_Y));
  }
  // the lower sidewall's air-return grilles (soft rounded slots, per panel)
  for (const cx of [WX - WIN_PITCH, WX, WX + WIN_PITCH, WX - 2 * WIN_PITCH, WX + 2 * WIN_PITCH]) {
    const x = X(cx), y = Y(0.18), w = (0.46 / (X1 - X0)) * WT_W, h = (0.07 / CEIL) * WT_H;
    g.fillStyle = "rgba(150,128,112,0.22)"; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill();
    g.strokeStyle = "rgba(120,98,86,0.35)"; g.lineWidth = 3;
    for (let k = 1; k < 10; k++) { const sx = x - w / 2 + (k / 10) * w; g.beginPath(); g.moveTo(sx, y - h * 0.28); g.lineTo(sx, y + h * 0.28); g.stroke(); }
  }
  // warm AO: under the bins + toward the floor
  const ao = g.createLinearGradient(0, Y(BIN_Y), 0, Y(BIN_Y - 0.3));
  ao.addColorStop(0, "rgba(120,90,80,0.28)"); ao.addColorStop(1, "rgba(120,90,80,0)");
  g.fillStyle = ao; g.fillRect(0, Y(BIN_Y), WT_W, Y(BIN_Y - 0.3) - Y(BIN_Y));
  const af = g.createLinearGradient(0, Y(0.25), 0, WT_H);
  af.addColorStop(0, "rgba(90,70,70,0)"); af.addColorStop(1, "rgba(90,70,70,0.3)");
  g.fillStyle = af; g.fillRect(0, Y(0.25), WT_W, WT_H - Y(0.25));
});
/** the carpet: soft teal with a tiny dot weave */
const carpetTex = () => ctex("pfcCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#3e8e96"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5000; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,40,50,0.07)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
  for (let y = 16; y < 512; y += 32) for (let x = 16; x < 512; x += 32) { g.fillStyle = "rgba(255,226,170,0.22)"; g.beginPath(); g.arc(x + ((y / 32) % 2) * 16, y, 3, 0, Math.PI * 2); g.fill(); }
});
/** the shade: cream ribbed plastic (horizontal ribs), a soft gradient */
const shadeTex = () => ctex("pfcShade", 128, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, "#efe4cf"); gr.addColorStop(1, "#f8f0e0");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 512);
  for (let y = 0; y < 512; y += 32) { g.fillStyle = "rgba(170,140,110,0.18)"; g.fillRect(0, y, 128, 3); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, y + 3, 128, 3); }
});

// ------------------------------------------------------------------------------------------------ geometry helpers
/** an extrusion along x (x from xa to xb) of a (z offset from the wall, y) profile */
const extrudeX = (pts: [number, number][], xa: number, xb: number) => {
  const sh = new THREE.Shape(pts.map(([s, y]) => new THREE.Vector2(s, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: xb - xa, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 16 });
  g.rotateY(-Math.PI / 2);   // shape x (s) -> z, extrusion -> -x
  g.translate(xb, 0, BZ);
  return g;
};

/** one window's bezel (a funnel from the wall hole into the pane) + the pane frame; returns its shade + lip + tab */
const windowParts = (R: THREE.Group, cx: number) => {
  const N = 96, a = WW / 2, b = WH / 2;
  const outer = ellPts(cx, WY, a + BEZ_W, b + BEZ_W, N), lip = ellPts(cx, WY, a + 0.012, b + 0.012, N), pane = ellPts(cx, WY, a, b, N);
  const toW = (u: number, v: number, d: number) => V(u, v, BZ - d);
  const bez = new THREE.Mesh(funnel(outer, lip, 0, BEZ_D, toW), hm("pfcBezel", { color: PF_PAL.bezel, side: THREE.DoubleSide }));
  bez.receiveShadow = true; bez.castShadow = true; R.add(bez);
  const frame = new THREE.Mesh(funnel(lip, pane, BEZ_D, PANE_D, toW), hm("pfcFrame", { color: "#d6cbbb", side: THREE.DoubleSide }));
  frame.receiveShadow = true; frame.castShadow = true; R.add(frame);
  // the shade (inside the frame) + its lip + the round tab
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(WW + 0.04, 1), hm("pfcShadeM", { color: "#ffffff", map: shadeTex() }));
  shade.position.set(cx, WY, BZ - SHADE_D); shade.castShadow = true; shade.receiveShadow = true; R.add(shade);
  const lipM = new THREE.Mesh(new THREE.BoxGeometry(WW + 0.04, 0.018, 0.012), hm("pfcShadeLip", { color: PF_PAL.shadeDk }));
  lipM.position.set(cx, WY, BZ - SHADE_D + 0.006); R.add(lipM);
  const tab = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.01, 28), hm("pfcShadeTab", { color: PF_PAL.bezel }));
  tab.rotation.x = Math.PI / 2; tab.position.set(cx - WW * 0.2, WY, BZ - SHADE_D + 0.012); R.add(tab);
  return { shade, lip: lipM, tab };
};

export class CabinShell {
  root = new THREE.Group();
  private view: PaintedView;
  private main: ReturnType<typeof windowParts>;
  constructor() {
    const R = this.root;
    R.position.set(...CABIN);
    // ---- the sidewall with the oval openings (the bezel's outer edge) ----
    const wins = [WX - WIN_PITCH, WX, WX + WIN_PITCH];
    const wallG = shapeWall(rectPts(X0, X1, 0, CEIL), wins.map((x) => ellPts(x, WY, WW / 2 + BEZ_W, WH / 2 + BEZ_W, 96)), (u, v) => V(u, v, BZ));
    const uv = wallG.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - X0) / (X1 - X0), uv.getY(i) / CEIL);
    const wt = wallTex(); wt.wrapS = wt.wrapT = THREE.ClampToEdgeWrapping;
    const wall = new THREE.Mesh(wallG, hm("pfcWall", { color: "#ffffff", map: wt, side: THREE.DoubleSide }));
    wall.receiveShadow = true; wall.castShadow = true; R.add(wall);
    // ---- the windows ----
    this.main = windowParts(R, WX);
    const nb = [windowParts(R, WX - WIN_PITCH), windowParts(R, WX + WIN_PITCH)];
    const nbDown = [0.38, 0.2];
    nb.forEach((p, i) => this.placeShade(p, WX + (i ? 1 : -1) * WIN_PITCH, nbDown[i]));
    // ---- THE VIEW OUT ----
    this.view = new PaintedView(VIEW); R.add(this.view.root);
    // ---- the side walls, the front wall, the carpet ----
    const plane = (w: number, h: number, m: THREE.Material, p: THREE.Vector3, rx: number, ry: number) => {
      const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.copy(p); o.rotation.set(rx, ry, 0); o.receiveShadow = true; o.castShadow = true; R.add(o); return o;
    };
    const D = FZ - BZ, cz = (FZ + BZ) / 2;
    const plain = hm("pfcPlain", { color: PF_PAL.cabWall, side: THREE.DoubleSide });
    plane(D, CEIL, plain, V(X0, CEIL / 2, cz), 0, Math.PI / 2);
    plane(D, CEIL, plain, V(X1, CEIL / 2, cz), 0, -Math.PI / 2);
    plane(X1 - X0, CEIL, plain, V(0, CEIL / 2, FZ), 0, Math.PI);
    const ct = carpetTex().clone(); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set((X1 - X0) / 0.8, D / 0.8); ct.needsUpdate = true;
    plane(X1 - X0, D, hm("pfcCarpet", { color: "#ffffff", map: ct }), V(0, 0, cz), -Math.PI / 2, 0);
    // ---- the ceiling: a soft panel, a slight vault toward the aisle ----
    const CD = D - BIN_D + 0.02;
    const ceilG = new THREE.PlaneGeometry(X1 - X0, CD, 4, 16);
    const cp = ceilG.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < cp.count; i++) { const t = (cp.getY(i) + CD / 2) / CD; cp.setZ(i, -0.12 * Math.sin(Math.PI * Math.min(1, t * 1.6))); }
    ceilG.computeVertexNormals();
    const ceil = new THREE.Mesh(ceilG, hm("pfcCeil", { color: PF_PAL.bin, side: THREE.DoubleSide }));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, CEIL, BZ + BIN_D + CD / 2 - 0.02); ceil.receiveShadow = true; ceil.castShadow = true; R.add(ceil);
    // ---- THE OVERHEAD BINS: rounded closed doors (one per ~1 m), a flat latch plate each ----
    const prof: [number, number][] = [[0, BIN_Y + 0.02], [BIN_D - 0.06, BIN_Y], [BIN_D - 0.01, BIN_Y + 0.05], [BIN_D + 0.025, BIN_Y + 0.17], [BIN_D + 0.02, BIN_Y + 0.3], [BIN_D - 0.03, CEIL - 0.015], [0, CEIL - 0.015]];
    const binM = hm("pfcBin", { color: "#fbf3e8" }), latchM = hm("pfcLatch", { color: "#e8e0d4" }), domeM = um("pfcDome", { color: new THREE.Color(1.25, 1.08, 0.82), fog: false });
    const domeRimM = hm("pfcDomeRim", { color: "#ddd2c2" });
    const nBin = 5, bw = (X1 - X0) / nBin;
    for (let i = 0; i < nBin; i++) {
      const xa = X0 + i * bw + 0.008, xb = X0 + (i + 1) * bw - 0.008;
      const bin = new THREE.Mesh(extrudeX(prof, xa + 0.012, xb - 0.012), binM); bin.castShadow = true; bin.receiveShadow = true; R.add(bin);
      const mid = (xa + xb) / 2;
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.012), latchM);
      latch.position.set(mid, BIN_Y + 0.1, BZ + BIN_D + 0.028); latch.rotation.x = -0.2; R.add(latch);
      // the reading-light domes under the bin's front lip (round, warm; none in the watermark corner)
      for (const dx of [-0.16, 0.16]) {
        const p = V(mid + dx, BIN_Y - 0.004, BZ + BIN_D - 0.14);
        if (inWatermark(p.clone().add(V(...CABIN)), 0.08)) continue;
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.012, 32), domeRimM); rim.position.copy(p); R.add(rim);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), domeM);
        dome.position.copy(p).add(V(0, -0.006, 0)); dome.layers.set(NOINK); R.add(dome);
      }
    }
    // the backing behind the door gaps + the cove: a warm glow line where the bins meet the ceiling (unlit, soft)
    const back = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, CEIL - BIN_Y), hm("pfcBinBack", { color: PF_PAL.binDk }));
    back.position.set(0, (CEIL + BIN_Y) / 2, BZ + BIN_D - 0.08); R.add(back);
    const cove = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, 0.05), um("pfcCove", { color: new THREE.Color(1.15, 0.95, 0.72), fog: false }));
    cove.position.set(0, CEIL - 0.04, BZ + BIN_D - 0.005); cove.rotation.x = -1.1; cove.layers.set(NOINK); R.add(cove);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** a shade's bottom edge at the opening top - down x the opening height */
  private placeShade(p: ReturnType<typeof windowParts>, cx: number, down: number) {
    const top = WY + WH / 2 + BEZ_W, edge = WY + WH / 2 - down * WH, len = top - edge + 0.02;
    p.shade.scale.y = len; p.shade.position.set(cx, top + 0.02 - len / 2, BZ - SHADE_D);
    const vis = down > 0.004;
    p.shade.visible = p.lip.visible = p.tab.visible = vis;
    p.lip.position.y = edge + 0.004; p.tab.position.y = edge - 0.004;
  }
  update(id: number, t: number, f: number) {
    const S = shadeAt(t), E = engineAt(t);
    this.view.update(skyGoldAt(id, f), BANK_RAD * S.bank, sunAt(t).low, E.glow * (0.9 + 0.1 * Math.sin(E.ph * Math.PI * 2)), f / TOTAL);
    this.placeShade(this.main, WX, S.down);
  }
}
