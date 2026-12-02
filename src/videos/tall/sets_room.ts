// OWNER: agent a (sets). BEAN's BEDROOM + the back GARDEN (local to ROOM, sets_layout ROOMD; shots 1, 3, 4, 6).
// A cosy, lived-in, painted kid's bedroom: buttermilk plaster walls (a faint stencil of stars + rockets) over a teal tongue-
// and-groove DADO, honey floorboards, a braided RAG RUG, the DOOR at the right (sky blue, a DINO poster on it) whose LEFT
// CASING is the HEIGHT CHART (a sunny-yellow RULER: crisp cm ticks + numbers; props draws the pencil marks), the big open
// casement WINDOW over the bed (a REAL hole in a 16 cm wall: deep sill, architrave, the two casements swung OUT into the garden,
// star curtains TIED BACK beside it: NOTHING in the opening), a wall SHELF over the bed head (a toy rocket, a globe, books) +
// the PLANETS poster under it, glow-in-the-dark STARS on the ceiling, a crescent-moon NIGHTLIGHT in the socket, a flush
// ceiling light. Props own the bed, the clock, the bedside table + lamp (bulb at ROOMD.lamp), the toy box, slippers.
// OUTSIDE (its own OPEN rig): the patio, the dewy striped LAWN, the sage FENCE with roses, side hedges, a big TREE at the right
// side (never in the moon / pool lines, nor the sunrise's), a WASHING LINE with socks (right), the neighbours' houses at the SIDES (their windows
// glow at night), a gap in the middle onto far hills + a tree line (the moon sits in clear sky there), painted dawn clouds,
// night stars, the MOON (MOON_L: story drawMoonFace on a disc, night only).
// LIGHT: the room's OWN shader rig (sets_kit imat): the frozen world sun reaches a room surface ONLY through the window hole
// (analytic aperture + the world shadow map: the bed + BEAN shadow it), so the sunrise lays long window-shaped pools across the
// bed + floor toward the camera, the shade stays blue. THE TIMELAPSE (markAt.clock 126-150): the rig sun ARCS (the pools swing
// across the floor + shorten), then a low orange evening sun pours in from the (cut-away) front and its window patches race
// back across the floor and UP the back wall + the chart, then die into blue evening as the lamp clicks on. Night: the cold
// moon through the same hole (the casement + sill shadows), the warm nightlight, the glow stars.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { NOINK } from "../bridge/ink";
import { ROOM, Look, WIN_L, MOON_L, CHART_L, CHART_W, camAt, markAt } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lump, LSet, lset, imat, setLights, setAperture, LDef, Glows as KGlows, GlowItem } from "./sets_kit";
import { rng, roofHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import * as TX from "./sets_tex";
import * as RT from "./sets_rtex";
import { ROOMD, worldSun, rigAt } from "./sets_layout";

const R = ROOMD, BZ = R.backZ, WT = R.wallT, OZ = BZ - WT, X0 = R.leftX, X1 = R.rightX, FZ = R.frontZ, CY = R.ceilY;
/** the window hole (local) */
export const WIN = { x0: WIN_L[0] - R.win.w / 2, x1: WIN_L[0] + R.win.w / 2, y0: WIN_L[1] - R.win.h / 2, y1: WIN_L[1] + R.win.h / 2 };
/** the door hole incl. its 4 cm jamb linings, the chart casing (x0..x1, front z), the right casing, the head casing top */
const DOOR = { x0: CHART_L[0] + CHART_W / 2, x1: R.doorX1 + 0.04, h: R.doorH + 0.04 };
const CH = { x0: CHART_L[0] - CHART_W / 2, x1: CHART_L[0] + CHART_W / 2, z: CHART_L[2] };
const RCAS = { x0: DOOR.x1, x1: DOOR.x1 + 0.15 }, HEAD_Y = R.doorH + 0.15;
const DADO_Y = 0.9;
const CUR_Z = BZ + 0.05, ROD_Y = WIN.y1 + 0.16;   // (qa) closer to the wall: the shot-6 pull-back never sees a curtain over the opening
const SWING = THREE.MathUtils.degToRad(104);   // the casements swung OUT (from closed)

// ---------------- the rigs (blended through LOOK_RAMPS like world.lookAt) ----------------
type Rig = {
  au: C3; ad: C3; sun: C3; sky: C3; bounce: C3; fill: C3; lamp: number; night: number; stars: number;
  gau: C3; gad: C3; gsun: C3; houses: number; cloud: C3; sky2: number;
};
export const ROOM_RIGS: Partial<Record<Look, Rig>> = {
  // the SUNRISE: a honey low sun through the open window (pools across the bed + floor), a clear BLUE room shade, warm bounce
  dawn: { au: [0.36, 0.45, 0.8], ad: [0.24, 0.17, 0.13], sun: [5.0, 3.2, 1.55], sky: [0.8, 0.56, 0.38], bounce: [0.6, 0.33, 0.14], fill: [0.3, 0.33, 0.52], lamp: 0, night: 0, stars: 0,
    gau: [0.42, 0.5, 0.8], gad: [0.3, 0.26, 0.2], gsun: [3.4, 2.3, 1.25], houses: 0, cloud: [1.0, 0.92, 0.86], sky2: 0 },
  // the BLUE EVENING (the timelapse end): the sun gone, a deep blue room, the lamp ON, the first glow on the stars
  eve: { au: [0.17, 0.2, 0.46], ad: [0.08, 0.075, 0.12], sun: [0, 0, 0], sky: [0.22, 0.24, 0.6], bounce: [0.0, 0.0, 0.0], fill: [0.12, 0.14, 0.32], lamp: 1, night: 0.3, stars: 0.35,
    gau: [0.2, 0.24, 0.52], gad: [0.08, 0.08, 0.12], gsun: [0.9, 0.45, 0.35], houses: 0.8, cloud: [0.72, 0.5, 0.7], sky2: 0.2 },
  // THE PEAK: pop-art: a hot butter-yellow key from the front, the shade drops into magenta-navy
  peak: { au: [0.42, 0.14, 0.5], ad: [0.32, 0.08, 0.24], sun: [6.0, 5.0, 3.0], sky: [0.8, 0.6, 0.4], bounce: [0.6, 0.3, 0.2], fill: [1.05, 0.78, 0.36], lamp: 0, night: 0, stars: 0,
    gau: [0.5, 0.4, 0.8], gad: [0.3, 0.2, 0.3], gsun: [4, 3, 2], houses: 0, cloud: [1, 0.9, 0.9], sky2: 0 },
  // the MOONLIT night: the cold moon through the window (a beam across the bed), deep indigo shade, the warm nightlight
  night: { au: [0.085, 0.11, 0.27], ad: [0.04, 0.045, 0.085], sun: [1.15, 1.55, 2.6], sky: [0.12, 0.17, 0.42], bounce: [0.04, 0.06, 0.14], fill: [0.07, 0.09, 0.22], lamp: 0, night: 1, stars: 1,
    gau: [0.08, 0.11, 0.26], gad: [0.03, 0.035, 0.06], gsun: [0.55, 0.75, 1.3], houses: 1, cloud: [0.2, 0.24, 0.4], sky2: 1 },
  // HOME at DAWN: pink-gold low sun over the misty garden + into the room, blue shade
  morning: { au: [0.38, 0.44, 0.8], ad: [0.25, 0.17, 0.15], sun: [5.0, 3.0, 1.75], sky: [0.82, 0.56, 0.5], bounce: [0.6, 0.32, 0.18], fill: [0.32, 0.33, 0.54], lamp: 0, night: 0, stars: 0,
    gau: [0.46, 0.5, 0.82], gad: [0.3, 0.24, 0.22], gsun: [3.3, 2.1, 1.35], houses: 0, cloud: [1.0, 0.86, 0.88], sky2: 0 },
};
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const dirOf = (bearing: number, el: number) => { const b = THREE.MathUtils.degToRad(bearing), e = THREE.MathUtils.degToRad(el); return v3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
/** THE TIMELAPSE sun of the room rig (shot 1, markAt.clock u 0..1): toward-sun direction, colour, and which aperture it uses
 *  ("back" = the real window, "front" = the cut-away front's imagined window); also read by lightfx (the sweeping shafts) */
export const sweepSun = (u: number, sun: THREE.Vector3) => {
  const b0 = (Math.atan2(sun.z, sun.x) * 180) / Math.PI, e0 = (Math.asin(sun.y) * 180) / Math.PI, bb = b0 < 0 ? b0 + 360 : b0;
  if (u < 0.15) {
    const a = smooth(u / 0.15), k = 1 - smooth((u - 0.03) / 0.11), s0 = ROOM_RIGS.dawn!.sun;
    return { dir: dirOf(bb + (215 - bb) * a, e0 + (30 - e0) * a), col: [s0[0] * k, s0[1] * k, s0[2] * k] as C3, ap: "back" as const, k };
  }
  // the evening sun from the cut-away front: its window patches enter low on the back wall at "tonight", slide right +
  // climb the wall, the door + the chart as the sun sinks (el 10.5 -> 1.5 deg), gold -> deep orange-pink, gone by 150
  const a = smooth((u - 0.12) / 0.8), k = smooth((u - 0.14) / 0.1) * (1 - smooth((u - 0.82) / 0.15));
  return { dir: dirOf(88 + 18 * a, 10.5 - 9 * a), col: [(3.7 - 0.2 * a) * k, (2.55 - 1.25 * a) * k, (1.35 - 0.8 * a) * k] as C3, ap: "front" as const, k };
};
/** the bedside lamp's level: shot 1 it CLICKS on near the end of the timelapse (145-148), otherwise the look's */
export const lampAt = (id: number, f: number, look: number) => (id === 1 ? smooth((f - 145) / 3) : look);
/** the imagined front window of the timelapse (an aperture on the cut-away front, facing -z) */
export const FRONT_AP = { c: [0.75, 1.55, FZ - 0.4] as [number, number, number], hw: 0.62, hh: 0.62 };

/** a gathered curtain panel, tied back: top x a0..a1 at yTop, pinched to t0..t1 at the tie yTie, flaring to b0..b1 at yBot;
 *  folds along u (amplitude amp, k folds), at depth z (+ folds toward +z). Vertex colours darken the troughs. */
const gathered = (top: [number, number], tie: [number, number], bot: [number, number], yTop: number, yTie: number, yBot: number, z: number, amp: number, k: number, seed: number) => {
  const nu = 40, nv = 30, pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  for (let j = 0; j <= nv; j++) {
    const y = lerp(yTop, yBot, j / nv), above = y > yTie;
    const tA = above ? smooth((yTop - y) / (yTop - yTie)) : 1 - smooth((yTie - y) / (yTie - yBot));
    const xa = above ? lerp(top[0], tie[0], tA) : lerp(bot[0], tie[0], tA), xb = above ? lerp(top[1], tie[1], tA) : lerp(bot[1], tie[1], tA);
    const pinch = 1 - 0.55 * Math.exp(-Math.pow((y - yTie) / 0.14, 2));
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, x = lerp(xa, xb, u), s = Math.sin(u * k * Math.PI * 2 + seed + 0.4 * Math.sin(y * 3 + seed));
      pos.push(x, y, z + amp * (0.55 + 0.45 * s) * pinch * (0.9 + 0.1 * Math.sin(y * 7)));
      uv.push(u * Math.abs(top[1] - top[0]) * 3.2, y * 1.6);
      const c = 0.7 + 0.3 * (0.5 + 0.5 * s); col.push(c, c, c);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a flat 5-point star (xy plane, facing +z) */
const starGeo = (R0: number, r0: number) => { const s = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, rr = k % 2 ? r0 : R0; if (k) s.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr); else s.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); } return new THREE.ShapeGeometry(s); };
/** a crescent (xy plane, a thin slab): an outer disc minus an offset disc */
const crescentGeo = (Rr: number, depth = 0.02) => {
  const s = new THREE.Shape(); s.absarc(0, 0, Rr, 0.62, Math.PI * 2 - 0.62, false); s.absarc(Rr * 0.42, 0, Rr * 0.8, -1.0, 1.0, true);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 24 });
};
const mergeAll = (gs: THREE.BufferGeometry[]) => mergeGeometries(gs.map((g) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (k !== "position") n.deleteAttribute(k); return n; }), false);

export class RoomShell {
  root = new THREE.Group();
  /** the room rig (sun only through the window hole) + the garden rig (open) */
  S: LSet = lset(); Sg: LSet = lset();
  private moon!: THREE.Mesh; private starMat!: THREE.MeshBasicMaterial; private nightMat!: THREE.MeshBasicMaterial; private litMats: THREE.MeshBasicMaterial[] = [];
  private cloudMats: THREE.MeshBasicMaterial[] = []; private skyStars!: KGlows;
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...ROOM);
    const b = new Bat(), sh = new Bat();   // b: receive only; sh: CASTERS (the walls round the window hole, sill, curtains, shelf ...)
    const plaster = imat(S, { map: RT.roomWallTex(), rim: 0.03 }), dado = imat(S, { map: RT.dadoTex(), spec: 30, specK: 0.12 });
    const floor = imat(S, { map: TX.floorTex(), rep: [1 / 1.2, 1 / 1.2], spec: 40, specK: 0.32 });
    const trim = imat(S, { spec: 30, specK: 0.18 }), paint = imat(S, { spec: 28, specK: 0.15 }), wood = imat(S, { map: TX.walnutTex(), rep: [2, 2], spec: 30, specK: 0.25 });
    const plastic = imat(S, { spec: 50, specK: 0.45, rim: 0.12 }), brass = imat(S, { spec: 70, specK: 0.9, rim: 0.3 }), cloth = imat(S, { rim: 0.16 });
    const ceil = imat(S, { spec: 10, specK: 0.05 });
    const TRIM = "#fbf4e6";

    // ---------------- floor, walls (REAL holes: the window + the door), ceiling ----------------
    b.add(flat(X0, BZ, X1, FZ, 0), floor);
    const winH = [WIN.x0, WIN.x1, WIN.y0, WIN.y1], doorH = [DOOR.x0, DOOR.x1, -0.1, DOOR.h];
    sh.add(wallZ(X0, X1, DADO_Y, CY, BZ, [winH, doorH]), plaster);
    sh.add(wallZ(X0, X1, 0, DADO_Y, BZ, [doorH]), dado);
    sh.add(wallX(X0, BZ, FZ, DADO_Y, CY), plaster); sh.add(wallX(X0, BZ, FZ, 0, DADO_Y), dado);
    sh.add(wallX(X1, BZ, FZ, DADO_Y, CY), plaster); sh.add(wallX(X1, BZ, FZ, 0, DADO_Y), dado);
    sh.add(flat(X0 - 0.2, OZ, X1 + 0.2, FZ, CY), ceil, undefined, "#f6f0e4");
    // the wall's thickness: the window reveal (sides + top), the door jamb linings + head
    sh.box(plaster, WIN.x0 - 0.01, WIN.y0, OZ, WIN.x0, WIN.y1, BZ, "#fbe8c8"); sh.box(plaster, WIN.x1, WIN.y0, OZ, WIN.x1 + 0.01, WIN.y1, BZ, "#fbe8c8");
    sh.box(plaster, WIN.x0, WIN.y1, OZ, WIN.x1, WIN.y1 + 0.01, BZ, "#fbe8c8");
    sh.box(trim, DOOR.x0, 0, OZ, DOOR.x0 + 0.04, DOOR.h, BZ, TRIM); sh.box(trim, DOOR.x1 - 0.04, 0, OZ, DOOR.x1, DOOR.h, BZ, TRIM); sh.box(trim, DOOR.x0, R.doorH, OZ, DOOR.x1, DOOR.h, BZ, TRIM);
    // the deep SILL (proud of the wall) + its apron; the architrave round the opening
    sh.rbox(trim, WIN.x1 - WIN.x0 + 0.22, 0.045, WT + 0.1, 0.012, TRS((WIN.x0 + WIN.x1) / 2, WIN.y0 - 0.0225, OZ + (WT + 0.1) / 2 - 0.005), TRIM, 2);
    b.box(trim, WIN.x0 - 0.06, WIN.y0 - 0.15, BZ, WIN.x1 + 0.06, WIN.y0 - 0.045, BZ + 0.022, TRIM);
    // (qa) the architrave sits 4 mm back from the reveal's faces (no coplanar jamb faces: no z-fighting dashes)
    for (const [x0, y0, x1, y1] of [[WIN.x0 - 0.085, WIN.y0, WIN.x0 - 0.004, WIN.y1 + 0.085], [WIN.x1 + 0.004, WIN.y0, WIN.x1 + 0.085, WIN.y1 + 0.085], [WIN.x0 - 0.085, WIN.y1 + 0.004, WIN.x1 + 0.085, WIN.y1 + 0.085]]) sh.box(trim, x0, y0, BZ, x1, y1, BZ + 0.026, TRIM);
    // skirting, dado rail, cornice (broken at the door + chart)
    for (const [xa, xb] of [[X0, CH.x0], [RCAS.x1, X1]]) {
      b.box(trim, xa, 0, BZ, xb, 0.11, BZ + 0.018, TRIM);
      b.box(trim, xa, DADO_Y - 0.01, BZ, xb, DADO_Y + 0.035, BZ + 0.026, TRIM);
    }
    b.box(trim, X0, 0, BZ, X0 + 0.018, 0.11, FZ, TRIM); b.box(trim, X1 - 0.018, 0, BZ, X1, 0.11, FZ, TRIM);
    b.box(trim, X0, DADO_Y - 0.01, BZ, X0 + 0.026, DADO_Y + 0.035, FZ, TRIM); b.box(trim, X1 - 0.026, DADO_Y - 0.01, BZ, X1, DADO_Y + 0.035, FZ, TRIM);
    sh.box(trim, X0, CY - 0.08, BZ, X1, CY, BZ + 0.06, TRIM);
    sh.box(trim, X0, CY - 0.08, BZ, X0 + 0.06, CY, FZ, TRIM); sh.box(trim, X1 - 0.06, CY - 0.08, BZ, X1, CY, FZ, TRIM);

    // ---------------- the DOOR (closed, sky blue, four panels, a brass knob) + the DINO poster on it ----------------
    {
      const dx0 = R.doorX0, dx1 = R.doorX1, dz = BZ - 0.1, DC = "#98c2ec";
      sh.box(paint, dx0, 0.008, dz - 0.02, dx1, R.doorH - 0.004, dz + 0.02, DC);
      for (const [px0, px1, py0, py1] of [[0.1, 0.45, 0.14, 0.86], [0.55, 0.9, 0.14, 0.86], [0.1, 0.45, 1.02, 1.9], [0.55, 0.9, 1.02, 1.9]]) {
        const x0 = dx0 + (dx1 - dx0) * px0, x1 = dx0 + (dx1 - dx0) * px1;
        b.box(paint, x0, py0, dz + 0.02, x1, py0 + 0.025, dz + 0.032, "#b0d4f6"); b.box(paint, x0, py1 - 0.025, dz + 0.02, x1, py1, dz + 0.032, "#80aad8");
        b.box(paint, x0, py0, dz + 0.02, x0 + 0.025, py1, dz + 0.032, "#b0d4f6"); b.box(paint, x1 - 0.025, py0, dz + 0.02, x1, py1, dz + 0.032, "#80aad8");
      }
      sh.sph(brass, TRS(dx0 + 0.08, 1.0, dz + 0.075, 0, 0, 0, 0.032), 16, "#e8b84a");
      sh.cyl(brass, 0.012, 0.012, 0.05, 10, TRS(dx0 + 0.08, 1.0, dz + 0.045, 0, Math.PI / 2), "#c89838");
      b.box(brass, dx0 + 0.06, 0.94, dz + 0.02, dx0 + 0.1, 1.06, dz + 0.026, "#d8a840");
      b.add(new THREE.PlaneGeometry(0.4, 0.53), imat(S, { map: RT.dinoPosterTex(), spec: 40, specK: 0.15 }), TRS(dx1 - 0.24, 1.26, dz + 0.034, 0, 0, -0.03)); // (qa) lower + right: the height marks run onto the door above it
    }
    // ---------------- THE HEIGHT CHART (the left casing: a sunny ruler), the right casing, the head casing ----------------
    {
      sh.box(paint, CH.x0, 0, BZ, CH.x1, R.doorH, CH.z, "#f2bc2e");
      for (const h of [0, 1] as const) {
        const y0 = h * RT.CHART_SPLIT, hh = Math.min(RT.CHART_SPLIT, R.doorH - y0);
        const geo = new THREE.PlaneGeometry(CHART_W, hh), uv = geo.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * (hh / RT.CHART_SPLIT));
        b.add(geo, imat(S, { map: RT.clampT(RT.chartTex(h)), spec: 50, specK: 0.22, self: [0.04, 0.035, 0.02] }), TRS(CHART_L[0], y0 + hh / 2, CH.z + 0.0006));
      }
      sh.box(trim, RCAS.x0, 0, BZ, RCAS.x1, R.doorH, BZ + 0.036, TRIM);
      sh.box(trim, CH.x0 - 0.01, R.doorH, BZ, RCAS.x1 + 0.01, HEAD_Y, BZ + 0.04, TRIM);
      sh.box(trim, CH.x0 - 0.025, HEAD_Y, BZ, RCAS.x1 + 0.025, HEAD_Y + 0.025, BZ + 0.05, TRIM);
      sh.box(trim, RCAS.x0 - 0.005, 0, BZ, RCAS.x1 + 0.005, 0.12, BZ + 0.046, TRIM);
    }
    // ---------------- the CURTAINS (tied back BESIDE the opening) + the rod + tie-backs ----------------
    {
      const cur = imat(S, { map: RT.curtainTex(), rim: 0.22 }), yb = WIN.y0 - 0.16;
      sh.add(gathered([WIN.x0 - 0.42, WIN.x0 - 0.03], [WIN.x0 - 0.3, WIN.x0 - 0.1], [WIN.x0 - 0.38, WIN.x0 - 0.04], ROD_Y - 0.03, 1.36, yb, CUR_Z, 0.04, 5, 0.3), cur);
      sh.add(gathered([WIN.x1 + 0.1, WIN.x1 + 0.46], [WIN.x1 + 0.16, WIN.x1 + 0.34], [WIN.x1 + 0.11, WIN.x1 + 0.42], ROD_Y - 0.03, 1.36, yb, CUR_Z, 0.035, 5, 1.7), cur);   // (qa) the right panel tied back clear of the opening
      sh.rod(wood, v3(WIN.x0 - 0.5, ROD_Y, CUR_Z + 0.03), v3(WIN.x1 + 0.5, ROD_Y, CUR_Z + 0.03), 0.017, 12, "#b8783a");
      for (const x of [WIN.x0 - 0.52, WIN.x1 + 0.52]) sh.sph(wood, TRS(x, ROD_Y, CUR_Z + 0.03, 0, 0, 0, 0.034), 14, "#a8682e");
      for (const x of [WIN.x0 - 0.42, WIN.x1 + 0.42]) b.box(brass, x - 0.012, ROD_Y - 0.03, BZ, x + 0.012, ROD_Y + 0.01, CUR_Z + 0.03, "#c89838");
      // tie-backs: a mustard band round each curtain at its waist + a brass hook on the wall
      for (const xc of [WIN.x0 - 0.2, WIN.x1 + 0.25]) {
        sh.add(new THREE.TorusGeometry(1, 0.11, 8, 24), cloth, MM(TRS(xc, 1.36, CUR_Z + 0.02), TRS(0, 0, 0, 0, Math.PI / 2, 0, [0.13, 0.06, 0.25])), "#f2b42e");
        sh.sph(brass, TRS(xc + (xc < WIN_L[0] ? -0.15 : 0.15), 1.36, BZ + 0.02, 0, 0, 0, 0.018), 10, "#e8b84a");
      }
    }
    // ---------------- the SHELF over the bed head: a toy ROCKET, a GLOBE, books (no titles); the PLANETS poster below ----------------
    {
      const H = R.shelf, z = BZ + H.d / 2;
      sh.box(wood, H.x0, H.y - 0.03, BZ, H.x1, H.y, BZ + H.d, "#a86a3a");
      for (const x of [H.x0 + 0.12, H.x1 - 0.12]) sh.add(new THREE.BoxGeometry(0.025, 0.14, 0.15), wood, TRS(x, H.y - 0.1, BZ + 0.08), "#8a5430");
      const rx = H.x0 + 0.16;   // the rocket (white + red, a round window, three fins)
      sh.lathe(plastic, [[0.001, 0.05], [0.05, 0.06], [0.062, 0.14], [0.058, 0.24], [0.04, 0.3], [0.001, 0.345]], TRS(rx, H.y, z), 20, "#f4f0ea");
      sh.lathe(plastic, [[0.001, 0.24], [0.0585, 0.24], [0.04, 0.3], [0.001, 0.346]], TRS(rx, H.y + 0.0015, z), 20, "#e8443a");
      sh.cyl(plastic, 0.045, 0.035, 0.05, 16, TRS(rx, H.y + 0.03, z), "#3a3a48");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5; sh.box(plastic, -0.004, 0, 0, 0.004, 0.12, 0.07, "#e8443a", MM(TRS(rx, H.y, z, a), TRS(0, 0, 0.035, 0, 0.35))); }
      sh.cyl(plastic, 0.022, 0.022, 0.01, 16, TRS(rx, H.y + 0.17, z + 0.058, 0, Math.PI / 2), "#7ac8f0");
      const gx = H.x1 - 0.17;   // the globe on its stand
      sh.cyl(brass, 0.05, 0.06, 0.02, 16, TRS(gx, H.y + 0.01, z), "#c89838"); sh.rod(brass, v3(gx, H.y + 0.02, z), v3(gx, H.y + 0.1, z), 0.008, 6, "#c89838");
      sh.add(new THREE.SphereGeometry(0.095, 28, 18), imat(S, { map: RT.globeTex(), spec: 60, specK: 0.4, rim: 0.15 }), TRS(gx, H.y + 0.2, z, 0.6, 0, 0.4));
      sh.torus(brass, 0.105, 0.006, MM(TRS(gx, H.y + 0.2, z, 0.6), TRS(0, 0, 0, 0, 0, 0.4)), "#c89838", Math.PI * 1.2);
      const bc = ["#d8443a", "#3a6ad0", "#e8b23a", "#2f8a8a", "#8a5ab0", "#f08aa0"];
      for (let i = 0; i < 6; i++) sh.box(paint, H.x0 + 0.3 + i * 0.034, H.y, BZ + 0.03, H.x0 + 0.328 + i * 0.034, H.y + 0.15 + (i % 3) * 0.022, BZ + 0.175, bc[i]);
      sh.box(paint, H.x0 + 0.52, H.y, BZ + 0.04, H.x0 + 0.66, H.y + 0.03, BZ + 0.19, "#6aa84a");
      b.add(new THREE.PlaneGeometry(0.42, 0.56), imat(S, { map: RT.planetsPosterTex(), spec: 40, specK: 0.15 }), TRS((H.x0 + H.x1) / 2 + 0.02, 1.4, BZ + 0.004));
    }
    // ---------------- the RAG RUG (oval, braided) ----------------
    b.add(new THREE.PlaneGeometry(1.72, 1.08), imat(S, { map: RT.ragRugTex(), cut: true, rim: 0.05 }), TRS(-0.42, 0.006, -0.3, 0.06, -Math.PI / 2));
    // ---------------- the NIGHTLIGHT (a socket plate + a glowing crescent moon) + a flush ceiling light ----------------
    {
      const [nx, ny] = R.nightlight;
      b.box(plastic, nx - 0.045, ny - 0.045, BZ, nx + 0.045, ny + 0.045, BZ + 0.012, "#f6f2e8");
      this.nightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.8, 0.4), fog: false });
      const m = new THREE.Mesh(crescentGeo(0.042), this.nightMat); m.position.set(nx, ny + 0.005, BZ + 0.012); m.layers.set(NOINK); G.add(m);
      sh.lathe(plastic, [[0.001, 0], [0.2, 0], [0.18, -0.06], [0.12, -0.1], [0.001, -0.11]], TRS(0.1, CY, 0.7), 28, "#fff8ec");
      b.cyl(brass, 0.21, 0.21, 0.012, 28, TRS(0.1, CY - 0.006, 0.7), "#d8c8a0");
    }
    // ---------------- the GLOW STARS on the ceiling (+ a crescent) ----------------
    {
      const r = rng(281), geos: THREE.BufferGeometry[] = [];
      const add = (x: number, z: number, s: number, rot: number, cres = false) => {
        const g2 = cres ? crescentGeo(s * 0.9, 0.003) : starGeo(s, s * 0.42);
        g2.applyMatrix4(MM(TRS(x, CY - 0.004, z), TRS(0, 0, 0, rot, Math.PI / 2))); geos.push(g2);
      };
      for (let i = 0; i < 52; i++) {
        const x = -0.35 + r() * 2.7, z = -1.9 + r() * 3.8;   // (watermark) none over the left of the frames
        if (Math.hypot(x - 0.1, z - 0.7) < 0.32) continue;   // round the ceiling light
        add(x, z, 0.04 + r() * 0.045, r() * 6.3);
      }
      add(1.1, -0.9, 0.11, 0.4, true);
      this.starMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.95, 0.75), fog: false, side: THREE.DoubleSide });
      const m = new THREE.Mesh(mergeAll(geos), this.starMat); m.layers.set(NOINK); G.add(m);
    }

    // ================================================================ OUTSIDE (the open garden rig)
    this.buildGarden();
    // ---------------- the MOON (night only): the shared portal drawing on a disc facing the shot-4 camera ----------------
    {
      const c = camAt(4, 626).pos;
      this.moon = new THREE.Mesh(new THREE.PlaneGeometry(RT.MOON_PLANE, RT.MOON_PLANE), new THREE.MeshBasicMaterial({ map: RT.clampT(RT.moonTex()), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.05, 1.05, 1.08) }));
      this.moon.position.set(...MOON_L); this.moon.lookAt(c[0] - ROOM[0], c[1] - ROOM[1], c[2] - ROOM[2]);
      this.moon.layers.set(NOINK); this.moon.renderOrder = -0.5; G.add(this.moon);
    }
    // the night sky STARS (far, above the roofs + hills; seen through the window only)
    {
      const r = rng(733), items: GlowItem[] = [];
      for (let i = 0; i < 140; i++) {
        const az = THREE.MathUtils.degToRad(-128 + r() * 76), el = THREE.MathUtils.degToRad(5 + Math.pow(r(), 0.8) * 40), d = 260;
        const big = r() < 0.1;
        items.push({ p: v3(Math.cos(az) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(az) * Math.cos(el) * d), c: big ? [1.0, 0.95, 0.8] : [0.8, 0.85, 1.0], s: big ? 2.6 : 1.2 + r() * 0.9, g: 0, tw: r() < 0.5 ? 1 : 0 });
      }
      this.skyStars = new KGlows(G, items, 1); this.skyStars.mesh.renderOrder = -0.6;
    }
    b.build(G); sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }

  /** the GARDEN: its own OPEN rig (the sun reaches every surface, shadowed by the world shadow map) */
  private buildGarden() {
    const G = this.root, Sg = this.Sg, o = new Bat(), oc = new Bat();   // oc: casters (fence, tree, hedges, posts, houses)
    const lawn = imat(Sg, { map: RT.lawnTex(), rep: [0.5, 0.5], spec: 25, specK: 0.15, rim: 0.05 }), flags = imat(Sg, { map: RT.flagsTex(), rep: [1 / 1.2, 1 / 1.2], rim: 0.03 });
    const fence = imat(Sg, { map: RT.fenceTex(), rim: 0.05 }), paint = imat(Sg, { spec: 25, specK: 0.15, rim: 0.06 }), leaf = imat(Sg, { rim: 0.32 }), bark = imat(Sg, { rim: 0.12 });
    const render = imat(Sg, { map: TX.wallTex(), rim: 0.03 }), cloth = imat(Sg, { rim: 0.25 }), glassy = imat(Sg, { spec: 90, specK: 1.0, rim: 0.5 });
    // ---- the house's outer wall (render) with the holes, the window's outer sill, the eaves
    oc.add(wallZ(-4.5, 4.5, -0.2, 3.4, OZ, [[WIN.x0, WIN.x1, WIN.y0, WIN.y1], [DOOR.x0, DOOR.x1, -0.1, DOOR.h]]), render, undefined, "#f0e0c8");
    oc.box(paint, WIN.x0 - 0.06, WIN.y0 - 0.06, OZ - 0.07, WIN.x1 + 0.06, WIN.y0, OZ, "#f4efe4");
    oc.box(paint, -4.5, 3.4, OZ - 0.4, 4.5, 3.5, OZ + 0.02, "#7a5a4a");
    // ---- the CASEMENTS swung OUT (white frames, a glazing bar, clear glass), hinged at the outer face of the opening's sides
    {
      const sw = (WIN.x1 - WIN.x0) / 2, hgt = WIN.y1 - WIN.y0 - 0.02;
      const glassM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.75, 0.85, 1.0), transparent: true, opacity: 0.16, depthWrite: false, fog: false, side: THREE.DoubleSide });
      for (const s of [-1, 1]) {
        const hx = s < 0 ? WIN.x0 : WIN.x1, M = TRS(hx, WIN.y0 + 0.01, OZ - 0.02, s < 0 ? SWING : -SWING), dir = s < 0 ? 1 : -1;
        const bx = (a: number, c: number, y0: number, y1: number) => oc.box(paint, Math.min(a, c), y0, -0.025, Math.max(a, c), y1, 0.025, "#f6f2ea", M);
        bx(0, dir * 0.05, 0, hgt); bx(dir * (sw - 0.05), dir * sw, 0, hgt); bx(0, dir * sw, 0, 0.06); bx(0, dir * sw, hgt - 0.05, hgt); bx(0, dir * sw, hgt * 0.55, hgt * 0.55 + 0.035);
        const gm = new THREE.Mesh(new THREE.PlaneGeometry(sw - 0.1, hgt - 0.11), glassM); gm.applyMatrix4(MM(M, TRS(dir * sw / 2, hgt / 2, 0))); gm.layers.set(NOINK); gm.renderOrder = 3; G.add(gm);
        oc.sph(glassy, MM(M, TRS(dir * (sw - 0.03), hgt * 0.45, 0.04, 0, 0, 0, 0.015)), 8, "#d8a840");
      }
    }
    // ---- the patio + the striped LAWN (mowing bands), the far fields
    o.add(flat(-7, -3.0, 7, OZ, 0.004), flags);
    for (let i = 0; i < 16; i++) {
      const x0 = -7 + i * 0.875;
      o.add(flat(x0, -11.2, x0 + 0.875, -3.0, 0, 2, 12, (x, z) => 0.03 * Math.sin(x * 1.3 + z * 0.7) * Math.sin(z * 0.9)), lawn, undefined, i % 2 ? "#ffffff" : "#d8ecc8");
    }
    // (qa) the far fields: textured grass, darker toward the hills (no flat single-colour field through the window)
    o.add(flat(-120, -130, 120, -11.2, -0.03, 24, 24), imat(Sg, { map: RT.lawnTex(), rep: [0.12, 0.12], rim: 0.02 }), undefined, "#7aa070");
    for (let i = 0; i < 4; i++) for (let k = 0; k < 14; k++) { const r = rng(1300 + i * 20 + k), z = -17 - i * 9 - r() * 2, x = -40 + k * 6 + (r() - 0.5) * 3; oc.add(lump(1.6 + r(), 0.9 + r() * 0.6, 0.9, 1310 + i * 20 + k, 0.2, 10, true), leaf, TRS(x, 0, z), i % 2 ? "#2f5a2c" : "#3a6a34"); }
    // a border bed along the fence: low shrubs + flowers
    for (let i = 0; i < 26; i++) {
      const x = -6.8 + i * 0.54, r = rng(400 + i);
      oc.add(lump(0.36, 0.42 + r() * 0.3, 0.3, 410 + i, 0.2, 12, true), leaf, TRS(x, 0, -10.75), i % 3 ? "#3a7a3a" : "#4a8a3e");
      if (i % 2) for (let k = 0; k < 3; k++) o.sph(leaf, TRS(x + (r() - 0.5) * 0.4, 0.38 + r() * 0.3, -10.55 - r() * 0.1, 0, 0, 0, 0.05), 6, ["#ff7aa0", "#ffd23a", "#ffffff", "#b07ae8"][(i + k) % 4]);
    }
    // ---- the FENCE (board panels between posts, post caps) + climbing roses
    for (let i = 0; i < 7; i++) {
      const x0 = -7 + i * 2;
      oc.add(new THREE.PlaneGeometry(2, 1.6), fence, TRS(x0 + 1, 0.8, -11.02));
      oc.box(paint, x0 + 0.95, 0, -11.12, x0 + 1.05, 1.6, -11.04, "#7a8a5a");
      oc.box(paint, x0 - 0.06, 0, -11.14, x0 + 0.06, 1.75, -10.96, "#6a7a4a");
      oc.add(new THREE.ConeGeometry(0.09, 0.1, 4), paint, TRS(x0, 1.8, -11.05, Math.PI / 4), "#6a7a4a");
    }
    oc.box(paint, 7 - 0.06, 0, -11.14, 7 + 0.06, 1.75, -10.96, "#6a7a4a");
    for (const [x, s] of [[-5.2, 1], [2.9, 0.8], [5.6, 1.1]]) {
      const r = rng(Math.round(x * 100) + 900);
      for (let k = 0; k < 7; k++) o.add(lump(0.3 * s, 0.24 * s, 0.12, 920 + k + Math.round(x), 0.3, 10, false), leaf, TRS(x + (r() - 0.5) * 1.2 * s, 0.9 + r() * 0.8 * s, -10.95), "#3a6a32");
      for (let k = 0; k < 12; k++) o.sph(leaf, TRS(x + (r() - 0.5) * 1.3 * s, 0.85 + r() * 0.9 * s, -10.82, 0, 0, 0, 0.045), 8, k % 3 ? "#ff6a8a" : "#ffb0c8");
    }
    // ---- side HEDGES
    for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) oc.add(lump(0.7, 1.7 + (i % 3) * 0.15, 0.6, 500 + i + (sx > 0 ? 30 : 0), 0.18, 14, true), leaf, TRS(sx * 6.6, 0, -3.6 - i * 0.9), i % 2 ? "#2f6a2f" : "#3a7a36");
    // ---- the big TREE at the RIGHT side (a round crown; never in the moon / pool lines, nor on the sunrise's line to the
    //      window: a tree on the left shadowed the whole pool) + a rounder one beyond the fence at the left (under the sun line)
    {
      const tx = 4.3, tz = -8.9, r = rng(611);
      oc.add(new THREE.CylinderGeometry(0.17, 0.3, 3.2, 12), bark, TRS(tx, 1.6, tz), "#6a4a34");
      oc.rod(bark, v3(tx, 2.4, tz), v3(tx - 1.0, 3.6, tz + 0.3), 0.1, 8, "#6a4a34", 0.14);
      oc.rod(bark, v3(tx, 2.7, tz), v3(tx + 0.8, 3.9, tz - 0.4), 0.09, 8, "#6a4a34", 0.13);
      for (let k = 0; k < 11; k++) {
        const a = r() * Math.PI * 2, rr = r() * 1.3, s = 0.9 + r() * 0.7;
        oc.add(lump(s, s * 0.85, s, 620 + k, 0.16, 16, false), leaf, TRS(tx + Math.cos(a) * rr, 4.4 + (r() - 0.4) * 1.3, tz + Math.sin(a) * rr * 0.7), ["#3a7a32", "#4a8a3a", "#2f6a2c"][k % 3]);
      }
      oc.add(new THREE.CylinderGeometry(0.16, 0.24, 2.4, 10), bark, TRS(-5.3, 1.2, -14.6), "#5a4030");
      for (let k = 0; k < 8; k++) { const a = r() * Math.PI * 2, rr = r() * 1.0, s = 0.8 + r() * 0.5; oc.add(lump(s, s, s, 660 + k, 0.15, 14, false), leaf, TRS(-5.3 + Math.cos(a) * rr, 3.2 + (r() - 0.4) * 0.9, -14.6 + Math.sin(a) * rr * 0.7), k % 2 ? "#4a7a3a" : "#3a6a34"); }
    }
    // ---- the WASHING LINE (right side): two T-posts, a sagging line, pegged socks, a sunny tee, a towel
    {
      const A = v3(1.25, 1.85, -3.7), B = v3(3.2, 1.85, -9.6);
      for (const P of [A, B]) { oc.rod(paint, v3(P.x, 0, P.z), v3(P.x, P.y + 0.05, P.z), 0.035, 8, "#8a8a92"); oc.rod(paint, v3(P.x - 0.25, P.y, P.z), v3(P.x + 0.25, P.y, P.z), 0.025, 6, "#8a8a92"); }
      const at = (u: number) => v3(A.x + (B.x - A.x) * u, A.y - 0.32 * 4 * u * (1 - u), A.z + (B.z - A.z) * u);
      o.tube(cloth, Array.from({ length: 12 }, (_, i) => at(i / 11)), 0.006, 40, "#f4f0e8", 4);
      const yaw = Math.atan2(B.x - A.x, B.z - A.z) + Math.PI / 2;
      const hang = (u: number, w: number, h: number, col: string, sock = false) => {
        const p = at(u), M = TRS(p.x, p.y - h / 2, p.z, yaw);
        oc.box(cloth, -w / 2, -h / 2, -0.012, w / 2, h / 2, 0.012, col, M);
        if (sock) { oc.box(cloth, -w / 2, -h / 2, -0.013, w / 2 + 0.07, -h / 2 + 0.08, 0.013, col, M); oc.box(cloth, -w / 2, h / 2 - 0.04, -0.014, w / 2, h / 2, 0.014, "#ffffff", M); }
        oc.box(paint, -0.008, h / 2 - 0.01, -0.016, 0.008, h / 2 + 0.035, 0.016, "#e8c040", M);
      };
      hang(0.12, 0.1, 0.26, "#e8443a", true); hang(0.2, 0.1, 0.25, "#3a6ad0", true); hang(0.34, 0.5, 0.6, "#ffd23a"); hang(0.5, 0.1, 0.26, "#6aa84a", true); hang(0.58, 0.1, 0.24, "#f08aa0", true); hang(0.74, 0.6, 0.8, "#7ac0e0");
    }
    // ---- the NEIGHBOURS' HOUSES at the sides (the middle stays open onto the far hills: the moon sits in clear sky)
    {
      const roofM = imat(Sg, { map: roofHD("#a8584a"), rep: [0.4, 0.4], rim: 0.06 }), roofS = imat(Sg, { map: roofHD("#5a6a7a", true), rep: [0.4, 0.4], rim: 0.06 });
      const H: [number, number, number, number][] = [[-13.2, -17.5, 0, 0.2], [-7.6, -18.5, 1, -0.1], [6.1, -18.0, 2, 0.15], [11.8, -17.2, 3, -0.12]];
      for (const [hx, hz, v, yaw] of H) {
        const w = 6, hh = 5.2, d = 7, M = TRS(hx, 0, hz, yaw);
        oc.box(paint, -w / 2, 0, -d, w / 2, hh, 0, ["#e8c8a0", "#c87a5a", "#f0d8c8", "#d8a080"][v], M);
        o.add(new THREE.PlaneGeometry(w, hh), imat(Sg, { map: RT.houseTex(v), rim: 0.04 }), MM(M, TRS(0, hh / 2, 0.01)));
        const lm = new THREE.MeshBasicMaterial({ map: RT.houseTex(v, true), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, color: new THREE.Color(0, 0, 0) });
        this.litMats.push(lm);
        const lp = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), lm); lp.applyMatrix4(MM(M, TRS(0, hh / 2, 0.02))); lp.layers.set(NOINK); G.add(lp);
        const rs = new THREE.Shape(); rs.moveTo(-d / 2 - 0.3, 0); rs.lineTo(0, 2.4); rs.lineTo(d / 2 + 0.3, 0); rs.lineTo(-d / 2 - 0.3, 0);
        const rg = new THREE.ExtrudeGeometry(rs, { depth: w + 0.4, bevelEnabled: false }); rg.rotateY(Math.PI / 2); rg.translate(-w / 2 - 0.2, hh, -d / 2);
        oc.add(rg, v % 2 ? roofS : roofM, M);
        oc.box(paint, w * 0.25, hh + 1.2, -d * 0.55, w * 0.25 + 0.6, hh + 3.2, -d * 0.55 + 0.5, "#a85a40", M);
        for (const dx of [0.12, 0.38]) oc.cyl(paint, 0.08, 0.08, 0.3, 10, MM(M, TRS(w * 0.25 + dx + 0.04, hh + 3.35, -d * 0.55 + 0.25)), "#c87a50");
      }
      // the far HILLS + tree line (a painted strip, low: its crest stays under the moon)
      const hm = new THREE.Mesh(new THREE.PlaneGeometry(260, 14), imat(Sg, { map: RT.clampT(RT.hillsTex()), cut: true, self: [0.25, 0.28, 0.36] }));
      hm.position.set(0, 3.0, -120); hm.layers.set(NOINK); G.add(hm);   // NOINK: the ink pass ignores the cut-out (its top edge would draw a line)
    }
    // ---- painted dawn CLOUDS (far, high; tinted per look)
    for (const [x, y, z, w, s] of [[-70, 36, -190, 70, 1], [30, 26, -210, 80, 2], [90, 44, -170, 60, 3], [-10, 58, -230, 90, 4]] as number[][]) {
      const m = new THREE.MeshBasicMaterial({ map: cloudHD(s, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1, 1, 1) });
      this.cloudMats.push(m);
      const c = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), m); c.position.set(x, y, z); c.layers.set(NOINK); c.renderOrder = -0.7; G.add(c);
    }
    o.build(G); oc.build(G, true);
  }

  update(id: number, t: number, f: number) {
    const S = this.S, Sg = this.Sg, rg = rigAt(ROOM_RIGS, id, f) ?? (ROOM_RIGS.dawn as Rig), sun = worldSun(id);
    // ---------------- the room rig: the sun through the window hole (+ THE TIMELAPSE sweep, shot 1) ----------------
    const u = id === 1 ? markAt(1, t).clock : 0;
    const sd = S.u.uSD.value as THREE.Vector3, sc = S.u.uSC.value as THREE.Vector3;
    setAperture(S, 0, { c: v3(WIN_L[0], WIN_L[1], BZ), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: R.win.w / 2, hh: R.win.h / 2, bays: 1, pier: 0, arch: false, cols: 0, rows: 0, bar: 0 });
    setAperture(S, 1, null);
    S.u.uMapK.value = 1;
    if (u <= 0) { sd.copy(sun); sc.set(...rg.sun); }
    else {
      const W = sweepSun(u, sun);
      S.u.uMapK.value = 1 - smooth(u / 0.08);
      sd.copy(W.dir); sc.set(...W.col);
      if (W.ap === "front") {
        setAperture(S, 0, null);
        setAperture(S, 1, { c: v3(...FRONT_AP.c), n: v3(0, 0, -1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: FRONT_AP.hw, hh: FRONT_AP.hh, bays: 2, pier: 0.03, arch: false, cols: 2, rows: 2, bar: 0.018 });
      }
    }
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    S.u.uDK.value = 0; S.u.uOpen.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...ROOM);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CY, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const lk = lampAt(id, f, rg.lamp), nk = rg.night, [lx, ly, lz] = R.lamp, [nx, ny] = R.nightlight;
    const L: LDef[] = [
      { p: v3(WIN_L[0], WIN_L[1] - 0.1, BZ + 0.45), c: rg.sky, r: 1.7 },                                                // the window's sky glow
      { p: v3(-0.3, 0.35, -0.2), c: rg.bounce, r: 1.5 },                                                                // warm bounce off the sunlit pools
      { p: v3(0.6, 1.6, 3.6), c: rg.fill, r: 5.0 },                                                                     // a cool fill from the open front
      { p: v3(lx + 0.05, ly - 0.05, lz + 0.12), c: [1.6 * lk, 0.98 * lk, 0.45 * lk], r: 1.8 },                         // the bedside lamp
      { p: v3(lx + 0.1, CY - 0.4, lz + 0.3), c: [0.45 * lk, 0.28 * lk, 0.13 * lk], r: 2.0 },                           // ... its up-light on the ceiling
      { p: v3(nx, ny + 0.06, BZ + 0.2), c: [0.75 * nk, 0.48 * nk, 0.2 * nk], r: 0.75 },                                 // the nightlight
      { p: v3(0.75, 0.45, -0.8), c: rg.bounce.map((x) => x * 0.75) as C3, r: 1.7 },                                       // warm bounce toward the chart
    ];
    setLights(S, L, rg.au, rg.ad);
    // the glow stars (pale plastic by day, glowing green-gold at night) + the nightlight's crescent
    const st = rg.stars, amb = Math.min(1.2, rg.au[2] * 1.7);
    this.starMat.color.setRGB((0.72 * amb) * (1 - st) + 1.05 * st, (0.75 * amb) * (1 - st) + 1.6 * st, (0.6 * amb) * (1 - st) + 0.75 * st);
    this.nightMat.color.setRGB(0.6 + 1.6 * nk, 0.5 + 1.1 * nk, 0.3 + 0.45 * nk);
    // ---------------- the garden rig (open: the sun everywhere, the world shadow map) ----------------
    Sg.u.uMapK.value = 1; Sg.u.uOpen.value = 1; Sg.u.uTT.value = t; Sg.u.uFogCap.value = 1; Sg.u.uAO.value = 0;
    (Sg.u.uSD.value as THREE.Vector3).copy(sun); (Sg.u.uSC.value as THREE.Vector3).set(...rg.gsun);
    setAperture(Sg, 0, null); setAperture(Sg, 1, null); (Sg.u.uO.value as THREE.Vector3).set(...ROOM);
    setLights(Sg, [{ p: v3(WIN_L[0], 1.2, OZ - 0.5), c: [0.5 * lk, 0.3 * lk, 0.12 * lk], r: 1.4 }], rg.gau, rg.gad);
    for (const m of this.litMats) m.color.setRGB(1.3 * rg.houses, 1.1 * rg.houses, 0.85 * rg.houses);
    for (const m of this.cloudMats) m.color.setRGB(...rg.cloud);
    // the moon + the night stars (night only)
    this.moon.visible = id === 4;
    this.skyStars.gk.set(rg.sky2 * 0.9, rg.sky2 * 0.9, rg.sky2, rg.sky2); this.skyStars.mesh.visible = rg.sky2 > 0.01; this.skyStars.mat.uniforms.uT.value = t;
  }
}
