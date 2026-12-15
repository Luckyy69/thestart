// OWNER: agent a (sets). THE FRIEND'S HEAD (local to HEAD; shot 3: looks "headdim" -> "yesneon" 389-397) + the sky out of his eye + ear windows.
// TWO COSY BRAIN-HALF ROOMS side by side, seen from behind his eyes (cute, never anatomical). World-lit (two-tone): the low sun (HEAD_SUN 262 /
// 8) sits behind the back wall, so the rooms read DIM + dusk-blue until THE "YES" NEON (body's) + its flood (lightfx) turn them on.
//   SHELL: soft pink-lavender wallpaper with a gentle wavy pattern (reHeadWallTex) over a cream beadboard wainscot + chair rail, warm wood
//     plank floor, a peach rounded SKULL-DOME vault (semi-elliptic, rising from HD_CEIL), a front wall behind every camera: a CLOSED room.
//   THE LOW PARTITION (PART_X, back wall -> PART_Z1, PART_H, PART_T): cream, rounded, a coral band on its LEFT face + a blue band on its
//     RIGHT face; THE CROSSING (CROSS_C): a little arched brass-gold FOOTBRIDGE on top with a round arch gate over its middle (open: the
//     sparkle path + the card pass THROUGH it), softly glowing (pathAt.cross brightens it while the card crosses).
//   TWO EYE WINDOWS (EYE_WIN_C, EYE_WIN_D) high in the back wall: brass rims, deep reveals, hoods + three blunt lashes; outside (one self-lit
//     board) the golden sky, THE LOW SUN through the LEFT window (a visible source), hazy roofs over the sills.
//   THE RIGHT EAR WINDOW (EAR_WIN_C, EAR_WIN_D) in the right side wall: a round porthole framed by a chunky pink cartoon-EAR rim (outer ear
//     shape + a rolled top + a lobe), open; outside a warm sky.
//   Dressing: a cosy round rug per room (coral left / blue right) + two front rugs, high wall shelves with book spines, framed wordless
//     doodles, a round wall clock without numbers.
//   Keep clear: the plates, THE "YES" NEON, the desks (body's), the workers, THE PATH + REQ_END, the watermark corner (inWatermarkHead).
import * as THREE from "three";
import { HEAD, SHOTS, camAt, RE_PAL, pathAt } from "./story";
import { HEADD, inWatermarkHead } from "./sets_layout";
import { Bat, TRS, V3, ellPts, rectPts, shapeWall, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { spinesTex } from "./sets_paint";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_retex";

const H = HEADD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil;
const C = (h: string) => new THREE.Color(h);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
/** the dome: a semi-elliptic vault rising from CEIL (half width = the room's, rise DOME_RY) */
const DOME_RY = 0.95;
/** the wainscot / chair-rail height */
const RAIL_Y = 0.95;
/** the back wall's thickness (eye-window reveals) + the side wall's (ear window) */
const TH = 0.2;
/** the head cameras' mean eye (local) */
const EYE0 = (() => {
  const v = V(0, 0, 0); let n = 0;
  const s = SHOTS[2];
  for (let f = s.a; f < s.b; f += 4) { const c = camAt(3, f); v.add(V(c.pos[0] - HEAD[0], c.pos[1] - HEAD[1], c.pos[2] - HEAD[2])); n++; }
  return n ? v.multiplyScalar(1 / n) : V(-0.2, 1.65, 3.3);
})();
/** THE VIEW board (local) just behind the back wall */
const VIEW_Z = BZ - TH - 0.8, VIEW_X0 = -3.4, VIEW_X1 = 3.4, VIEW_Y0 = 1.2, VIEW_Y1 = 4.6;
const onView = (p: THREE.Vector3) => { const k = (VIEW_Z - EYE0.z) / (p.z - EYE0.z); return p.clone().sub(EYE0).multiplyScalar(k).add(EYE0); };
/** THE PAINTED SUN (local) as seen through the LEFT eye window from the mean eye (lightfx halos it) */
export const HD_EYE_SUN = onView(V(H.eyeWin[0][0] - 0.03, H.eyeWin[0][1] + 0.02, BZ));
/** the bridge geometry (local): deck half length, deck apex rise above the partition, the gate's radius */
export const HD_BRIDGE = { half: 0.42, rise: 0.22, gateR: 0.3, deckW: 0.5 };

/** the back / front wall outline: a rectangle up to CEIL + the dome's semi-ellipse */
const archOutline = (u0: number, u1: number, v0: number) => {
  const pts = [new THREE.Vector2(u0, v0), new THREE.Vector2(u1, v0), new THREE.Vector2(u1, CEIL)];
  const cx = (u0 + u1) / 2, rx = (u1 - u0) / 2;
  for (let k = 1; k < 40; k++) { const a = (k / 40) * Math.PI; pts.push(new THREE.Vector2(cx + Math.cos(a) * rx, CEIL + Math.sin(a) * DOME_RY)); }
  pts.push(new THREE.Vector2(u0, CEIL));
  return pts;
};

export class HeadShell {
  root = new THREE.Group();
  private bridgeM: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...HEAD);
    const B = new Bat(), D = new Bat(), N = new Bat();
    const drop = (x: number, y: number, z: number, rad: number) => inWatermarkHead(W(x, y, z), rad);
    const wallM = hm("reHdWall", { map: rep2(T.reHeadWallTex(), 1, 1), color: C("#ffffff") });
    const wainM = hm("reHdWain", { map: rep2(T.reWainTex(), 1, 1), color: C("#ffffff") });
    const cream = hm("reHdCream", { color: C(RE_PAL.wainscot) });
    const brass = hp("reHdBrass", { color: C("#e0b048"), shininess: 60, specular: "#ffe8b0" });
    // ================================================== FLOOR (warm planks)
    B.box(hm("reHdFloor", { map: rep2(T.reWoodTex(), 0.5, 0.5), color: C("#ffffff") }), X0 - 0.2, -0.1, BZ - 0.1, X1 + 0.2, 0, FZ + 0.2);
    // ================================================== WALLS (wainscot below the chair rail, wallpaper above; holes for the windows)
    const pr = H.eyeWinD / 2, [PA, PB] = H.eyeWin, E = H.earWin, er = H.earWinD / 2;
    {
      const eyeHoles = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
      // back wall (u = x)
      B.add(shapeWall(rectPts(X0, X1, 0, RAIL_Y), [], (u, v) => V(u, v, BZ)), wainM);
      B.add(shapeWall(archOutline(X0, X1, RAIL_Y), eyeHoles, (u, v) => V(u, v, BZ)), wallM);
      // its outer face (never seen except through the reveals)
      const flip = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); } g.computeVertexNormals(); return g; };
      B.add(flip(shapeWall(rectPts(X0 - 0.3, X1 + 0.3, -0.2, CEIL + DOME_RY + 0.2), eyeHoles, (u, v) => V(u, v, BZ - TH))), hm("reHdOut", { color: C("#6a4a6a") }));
      // front wall (u = -x)
      B.add(shapeWall(rectPts(-X1, -X0, 0, RAIL_Y), [], (u, v) => V(-u, v, FZ)), wainM);
      B.add(shapeWall(archOutline(-X1, -X0, RAIL_Y), [], (u, v) => V(-u, v, FZ)), wallM);
      // left wall (u = -z)
      B.add(shapeWall(rectPts(-FZ, -BZ, 0, RAIL_Y), [], (u, v) => V(X0, v, -u)), wainM);
      B.add(shapeWall(rectPts(-FZ, -BZ, RAIL_Y, CEIL), [], (u, v) => V(X0, v, -u)), wallM);
      // right wall (u = z) with THE EAR WINDOW hole
      B.add(shapeWall(rectPts(BZ, FZ, 0, RAIL_Y), [], (u, v) => V(X1, v, u)), wainM);
      B.add(shapeWall(rectPts(BZ, FZ, RAIL_Y, CEIL), [ellPts(E[2], E[1], er, er, 64)], (u, v) => V(X1, v, u)), wallM);
      B.add(flip(shapeWall(rectPts(BZ - 0.3, FZ + 0.3, -0.2, CEIL + 0.3), [ellPts(E[2], E[1], er, er, 64)], (u, v) => V(X1 + TH, v, u))), hm("reHdOut", { color: C("#6a4a6a") }));
      // chair rail + skirting (cream) round the room
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.04], [X0, X0 + 0.04, BZ, FZ], [X1 - 0.04, X1, BZ, FZ], [X0, X1, FZ - 0.04, FZ]]) {
        B.box(cream, a0 - 0.01, RAIL_Y - 0.03, b0 - 0.01, a1 + 0.01, RAIL_Y + 0.03, b1 + 0.01);
        B.box(hm("reHdSkirt", { color: C("#b87a9a") }), a0, 0, b0, a1, 0.12, b1);
        B.box(cream, a0 - 0.015, CEIL - 0.06, b0 - 0.015, a1 + 0.015, CEIL, b1 + 0.015);
      }
    }
    // ================================================== THE DOME (a semi-elliptic peach vault)
    {
      const n = 40, pos: number[] = [], uv: number[] = [], idx: number[] = [], rx = (X1 - X0) / 2, cx = (X0 + X1) / 2;
      let s = 0;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI, x = cx + Math.cos(a) * rx, y = CEIL + Math.sin(a) * DOME_RY;
        if (i > 0) { const a0 = ((i - 1) / n) * Math.PI; s += Math.hypot(x - (cx + Math.cos(a0) * rx), y - (CEIL + Math.sin(a0) * DOME_RY)); }
        pos.push(x, y, BZ, x, y, FZ); uv.push(s, BZ, s, FZ);
      }
      for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      // normals point INTO the room (down / inward)
      const nn = g.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < nn.count; i++) { const x = pos[i * 3] - cx, y = pos[i * 3 + 1] - CEIL, l = Math.hypot(x / rx, y / DOME_RY) || 1; nn.setXYZ(i, -x / rx / l, -y / DOME_RY / l, 0); }
      const m = new THREE.Mesh(g, hm("reHdDome", { map: rep2(T.reDomeTex(), 1, 1), color: C("#ffffff"), emissive: C("#6a3a3a"), emissiveMap: rep2(T.reDomeTex(), 1, 1), side: THREE.DoubleSide }));
      m.receiveShadow = true; m.castShadow = true; R.add(m);
      // three soft cream ribs across the vault
      for (const z of [BZ + 1.2, BZ + 3.3, BZ + 5.4]) {
        const pts: THREE.Vector3[] = []; for (let k = 0; k <= 24; k++) { const a = (k / 24) * Math.PI; pts.push(V(cx + Math.cos(a) * (rx - 0.02), CEIL + Math.sin(a) * (DOME_RY - 0.02), z)); }
        if (!drop(cx - rx * 0.7, CEIL + 0.6, z, 0.4)) D.tube(cream, pts, 0.035, 48, undefined, 8);
      }
    }
    // ================================================== THE PARTITION (cream, rounded, coral / blue bands) + THE CROSSING BRIDGE
    {
      const len = H.partZ1 - BZ, zc = (BZ + H.partZ1) / 2;
      B.rbox(cream, H.partT, H.partH, len + 0.08, 0.075, TRS(H.partX, H.partH / 2, zc - 0.04), undefined, 3);
      B.box(hm("reHdCoral", { color: C(RE_PAL.leftAccent) }), H.partX - H.partT / 2 - 0.006, 0.55, BZ + 0.02, H.partX - H.partT / 2 + 0.01, 0.72, H.partZ1 - 0.06);
      B.box(hm("reHdBlue", { color: C(RE_PAL.rightAccent) }), H.partX + H.partT / 2 - 0.01, 0.55, BZ + 0.02, H.partX + H.partT / 2 + 0.006, 0.72, H.partZ1 - 0.06);
      // THE CROSSING: an arched footbridge across the partition top (deck along x) + an open round gate over its middle (in the x = 0 plane)
      this.bridgeM = new THREE.MeshLambertMaterial({ color: C(RE_PAL.bridge), emissive: C("#ffb030"), emissiveIntensity: 0.5 });
      const [cx, , cz] = H.cross, yb = H.partH, Bd = HD_BRIDGE;
      const deckY = (x: number) => yb + Bd.rise * (1 - Math.pow(x / Bd.half, 2));
      for (const s of [-1, 1]) {
        const z = cz + s * Bd.deckW / 2, rail: THREE.Vector3[] = [], edge: THREE.Vector3[] = [];
        for (let k = 0; k <= 16; k++) { const x = -Bd.half + (2 * Bd.half * k) / 16; edge.push(V(cx + x, deckY(x) + 0.01, z)); rail.push(V(cx + x, deckY(x) + 0.16, z)); }
        N.tube(this.bridgeM, edge, 0.032, 32, undefined, 8);
        N.tube(this.bridgeM, rail, 0.026, 32, undefined, 8);
        for (let k = 0; k <= 4; k++) { const x = -Bd.half + (2 * Bd.half * k) / 4; N.rod(this.bridgeM, V(cx + x, deckY(x), z), V(cx + x, deckY(x) + 0.16, z), 0.012, 6); N.sph(this.bridgeM, TRS(cx + x, deckY(x) + 0.18, z, 0, 0, 0, 0.024), 8); }
      }
      // the deck (thin planks following the arch)
      for (let k = 0; k < 12; k++) { const x = -Bd.half + (2 * Bd.half * (k + 0.5)) / 12, a = Math.atan2(-2 * Bd.rise * x / (Bd.half * Bd.half), 1); D.box(hm("reHdDeck", { color: C("#d8a050") }), -0.032, -0.012, -Bd.deckW / 2, 0.032, 0.012, Bd.deckW / 2, undefined, TRS(cx + x, deckY(x), cz, 0, 0, a)); }
      // the round gate over the middle (open: the path passes through it)
      N.torus(this.bridgeM, Bd.gateR, 0.034, TRS(cx, deckY(0), cz, Math.PI / 2), undefined, Math.PI, 8);
      for (const s of [-1, 1]) N.sph(this.bridgeM, TRS(cx, deckY(0) + 0.01, cz + s * Bd.gateR, 0, 0, 0, 0.035), 8);
      N.sph(this.bridgeM, TRS(cx, deckY(0) + Bd.gateR + 0.04, cz, 0, 0, 0, 0.04), 10);
    }
    // ================================================== THE EYE WINDOWS (reveals, brass rims, hoods + three blunt lashes) + THE VIEW
    {
      const revM = hm("reHdReveal", { color: C("#8a5a7a"), side: THREE.DoubleSide });
      [PA, PB].forEach((c) => {
        const a = ellPts(c[0], c[1], pr, pr, 64);
        D.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), revM);
        D.torus(brass, pr + 0.035, 0.04, TRS(c[0], c[1], BZ + 0.02), undefined, Math.PI * 2, 12);
        for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; D.sph(brass, TRS(c[0] + Math.cos(an) * (pr + 0.035), c[1] + Math.sin(an) * (pr + 0.035), BZ + 0.065, 0, 0, 0, 0.016), 8); }
        D.torus(brass, pr + 0.11, 0.03, TRS(c[0], c[1], BZ + 0.05, 0, 0, Math.PI * 0.12), undefined, Math.PI * 0.76, 10);
        for (const k of [-1, 0, 1]) {
          const an = Math.PI / 2 + k * 0.5, x = c[0] + Math.cos(an) * (pr + 0.14), y = c[1] + Math.sin(an) * (pr + 0.14);
          D.add(new THREE.CapsuleGeometry(0.014, 0.07, 4, 8), hm("reHdLash", { color: C("#2a1a1e") }), TRS(x, y + 0.03, BZ + 0.05, 0, 0, an - Math.PI / 2 + k * 0.15));
        }
      });
      const toUV = (p: THREE.Vector3) => [(p.x - VIEW_X0) / (VIEW_X1 - VIEW_X0), (p.y - VIEW_Y0) / (VIEW_Y1 - VIEW_Y0)];
      const [su, sv] = toUV(HD_EYE_SUN);
      const sill = onView(V(PA[0], PA[1] - pr * 0.65, BZ)), [, rv] = toUV(sill);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(VIEW_X1 - VIEW_X0, VIEW_Y1 - VIEW_Y0), new THREE.MeshBasicMaterial({ map: T.reEyeViewTex(su, sv, rv), fog: false }));
      m.position.set((VIEW_X0 + VIEW_X1) / 2, (VIEW_Y0 + VIEW_Y1) / 2, VIEW_Z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.6; R.add(m);
    }
    // ================================================== THE RIGHT EAR WINDOW (a round porthole in a chunky pink cartoon-ear rim) + its sky
    {
      const earM = hm("reHdEar", { color: C(RE_PAL.earRim) }), earDk = hm("reHdEarDk", { color: C("#f08aa8") });
      const revM = hm("reHdEarRev", { color: C("#e898b0"), side: THREE.DoubleSide });
      const a = ellPts(E[2], E[1], er, er, 64);
      D.add(funnel(a, a, 0, TH, (u, v, d) => V(X1 + d, v, u)), revM);
      // the outer ear: a tall rounded shape round the porthole (slightly toward the back + up), a hole for the window; extruded off the wall
      const sh = new THREE.Shape();
      const ec = [E[2] - 0.04, E[1] + 0.1], ea = er + 0.2, eb = er + 0.34;
      for (let k = 0; k <= 64; k++) {
        const t = (k / 64) * Math.PI * 2, bulge = 1 + 0.08 * Math.sin(t) - 0.06 * Math.cos(2 * t);
        const u = ec[0] + Math.cos(t) * ea * bulge * (Math.sin(t) < 0 ? 0.85 : 1), v = ec[1] + Math.sin(t) * eb * bulge;
        if (k === 0) sh.moveTo(u, v); else sh.lineTo(u, v);
      }
      sh.holes.push(new THREE.Path(ellPts(E[2], E[1], er + 0.01, er + 0.01, 64).reverse()));
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: 32 });
      g.rotateY(-Math.PI / 2); g.translate(X1 - 0.03, 0, 0);
      D.add(g, earM);
      // the rolled rim along the top + back of the ear (a thick half torus) + a round lobe at the bottom
      const rimPts: THREE.Vector3[] = [];
      for (let k = 0; k <= 30; k++) { const t = -0.35 + (k / 30) * (Math.PI + 0.25); rimPts.push(V(X1 - 0.07, ec[1] + Math.sin(t) * (eb - 0.04), ec[0] + Math.cos(t) * (ea - 0.03) * (Math.sin(t) < 0 ? 0.85 : 1))); }
      D.tube(earDk, rimPts, 0.045, 60, undefined, 10);
      D.sph(earM, TRS(X1 - 0.08, ec[1] - eb + 0.06, ec[0] + 0.05, 0, 0, 0, [0.07, 0.11, 0.1]), 16);
      D.torus(hp("reHdEarRing", { color: C("#ffd0dc"), shininess: 50 }), er + 0.02, 0.03, TRS(X1 - 0.06, E[1], E[2], Math.PI / 2), undefined, Math.PI * 2, 10);
      // the sky outside the porthole (self-lit)
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: T.reEarSkyTex(), fog: false }));
      m.position.set(X1 + TH + 0.9, E[1] + 0.2, E[2]); m.rotation.y = -Math.PI / 2; m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.6; R.add(m);
    }
    // ================================================== DRESSING: rugs, shelves, doodles, the clock
    {
      const rug = (x: number, z: number, rx: number, rz: number, col: string, ring: string) => {
        D.cyl(hm("reHdRug" + col, { color: C(col) }), 1, 1, 0.012, 48, TRS(x, 0.006, z, 0, 0, 0, [rx, 1, rz]));
        D.torus(hm("reHdRugRing" + ring, { color: C(ring) }), 1, 0.035, TRS(x, 0.014, z, 0, Math.PI / 2, 0, [rx * 0.82, rz * 0.82, 1]), undefined, Math.PI * 2, 6);
      };
      rug(-0.92, -0.95, 0.62, 0.55, "#ff9a7a", "#fff0dc"); rug(0.88, -0.95, 0.58, 0.55, "#7ab0ff", "#fff0dc");
      // high wall shelves with book spines (left wall back, right wall front of the ear window)
      const shM = hm("reHdShelf", { color: C("#c88a5a") });
      const shelf = (x: number, z0: number, z1: number, y: number, side: number, seed: number) => {
        if (drop(x, y + 0.15, (z0 + z1) / 2, 0.45)) return;
        D.box(shM, x, y - 0.03, z0, x + side * 0.26, y, z1);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0 - 0.08, 0.26), hm("reHdSpines" + seed, { map: spinesTex(seed) }));
        m.position.set(x + side * 0.12, y + 0.13, (z0 + z1) / 2); m.rotation.y = side * Math.PI / 2; m.receiveShadow = true; R.add(m);
      };
      shelf(X0 + 0.005, -1.95, -0.65, 1.75, 1, 3); shelf(X0 + 0.005, -1.95, -0.65, 2.2, 1, 5);
      shelf(X1 - 0.005, 0.0, 1.3, 1.95, -1, 7);
      // framed wordless doodles + the clock (no numbers)
      const frameM = hp("reHdFrame", { color: C("#e0b048"), shininess: 50 });
      for (const [side, z, y, k] of [[-1, 0.45, 1.75, 1], [-1, 1.55, 1.85, 0], [1, 2.1, 1.8, 2], [1, 3.1, 1.75, 3]] as [number, number, number, number][]) {
        const x = side > 0 ? X1 - 0.02 : X0 + 0.02;
        if (drop(x, y, z, 0.5)) continue;
        D.box(frameM, x - 0.02, y - 0.3, z - 0.24, x + 0.02, y + 0.3, z + 0.24);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.5), hm("reHdDoodle" + k, { map: T.reDoodleTex(k) }));
        m.position.set(x - side * 0.025, y, z); m.rotation.y = -side * Math.PI / 2; m.receiveShadow = true; R.add(m);
      }
      const cz = 2.7, cy = 2.35, cx = X0 + 0.03;
      if (!drop(cx, cy, cz, 0.35)) {
        D.cyl(frameM, 0.22, 0.22, 0.05, 32, TRS(cx + 0.02, cy, cz, 0, 0, Math.PI / 2));
        D.cyl(hm("reHdClockFace", { color: C("#fff4dc") }), 0.19, 0.19, 0.056, 32, TRS(cx + 0.022, cy, cz, 0, 0, Math.PI / 2));
        for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; D.sph(hm("reHdClockDot", { color: C("#241726") }), TRS(cx + 0.055, cy + Math.cos(an) * 0.15, cz + Math.sin(an) * 0.15, 0, 0, 0, k % 3 ? 0.01 : 0.018), 8); }
        D.box(hm("reHdClockHand", { color: C("#241726") }), cx + 0.05, cy - 0.012, cz - 0.012, cx + 0.06, cy + 0.11, cz + 0.012);
        D.box(hm("reHdClockHand", { color: C("#241726") }), cx + 0.05, cy - 0.01, cz - 0.01, cx + 0.06, cy + 0.01, cz + 0.14);
      }
    }
    B.build(R, true); D.build(R, true); N.build(R, false);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    // the crossing bridge glows brighter while the card crosses
    const P = pathAt(id, t);
    this.bridgeM.emissiveIntensity = 0.55 + 0.35 * P.trail + 0.9 * P.cross;
  }
}
