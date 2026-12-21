// OWNER: agent a (sets). THE HOME KITCHEN AT SUNRISE (local to KITCHEN; every shot), lit by the world rig + lightfx (see sets_layout
// KITCHEND). A NEW LOCATION: not a garden, a park, a boardwalk, a cafe or a bedroom: ONE cozy kitchen, ONE round window onto ONE street.
//   THE ROOM     warm big soft floor tiles + a round pastel rug, the BACK WALL (warm cream) with a mint tiled BACKSPLASH (soft pale grout)
//                between the counter and the upper cabinets, the LEFT wall, the ceiling (it casts no shadow: the lamp key reaches in); THE
//                DOOR JAMB on the right (a chunky rounded wall end) + a warm hall beyond.
//   THE COUNTER  ONE chunky SOLID counter (rounded inset doors, ROUND knobs set flush, a thick rounded worktop); a NICHE for props' washer;
//                the UPPER CABINETS (UPPER_CAB) right of the window (rounded doors + round knobs).
//   THE WINDOW   a big ROUND porthole (WINDOW_C, WINDOW_R): a thick white rounded frame, a deep reveal through the wall, a round-nosed sill.
//   THE CLOCK    a round coral wall clock: a cream face, 12 round dots, two short rounded hands; NO numerals.
//   THE LAMP     a chunky round glass DOME flush to the ceiling on a gold cap (NO cord / chain / rod): plain glass until 210, then it glows
//                warm (lampAt(t).on); lightfx adds the bloom + pools.
//   THE SWITCH   a big round plate on the jamb's -x face; its yellow button squashes in on palPressAt(t).tap.
//   OUTSIDE      the apron + rounded curbs, the road, the far sidewalk + round hedges, a front lawn; THE CAR (a round cute yellow car parked
//                nose-in; its FACE = two big round headlights + a rounded crescent grille SMILE, real parts only; carAt: a headlight glint +
//                a tiny happy hop), THE HOUSE (HOUSE_D: a pink cottage with a round blue roof, two round lit windows + a round-topped door =
//                a gentle face), round trees, soft low hills, soft round sunrise clouds, THE SUNRISE DISC (sunNow: window-anchored, slips
//                BEHIND THE HOUSE on sunDipAt).
// The toaster / toast / plate / outlet / washer are props'; BEAN + PAL cast's; the face rings fx's; the glows + blooms lightfx's.
import * as THREE from "three";
import { KITCHEN, FC_PAL, lampAt, palPressAt, carAt, dusk } from "./story";
import { KITCHEND, HOUSE_D, sunNow, SunNow } from "./sets_layout";
import { hm, um } from "./sets_mat";
import { Bat, TRS, shapeWall, rectPts, ellPts } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const H = KITCHEND, P = FC_PAL;
/** THE CAR's drawn size (x / z) round its face point (smaller in the window; the face stays on CAR_FACE) */
const CAR_K = 0.8;
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** the sun disc: a hot cream core, a warm gold body, a crisp soft-orange rim (the halo is lightfx's) */
const sunDiscTex = () => ctex("fcSunDisc2", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.38, "rgba(255,246,190,1)"); gr.addColorStop(0.72, "rgba(255,212,96,1)");
  gr.addColorStop(0.9, "rgba(255,160,60,1)"); gr.addColorStop(0.975, "rgba(255,140,60,1)"); gr.addColorStop(1, "rgba(255,140,60,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** the floor: 1 m = 2 x 2 big soft warm tiles (two close tones, soft rounded corners, a pale grout) */
const floorTex = () => ctex("fcFloorTiles", 512, 512, (g) => {
  g.fillStyle = "#e9cba4"; g.fillRect(0, 0, 512, 512);
  const c = ["#f7dfbd", "#f1d3ac"];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const gr = g.createLinearGradient(0, j * 256, 0, j * 256 + 256);
    gr.addColorStop(0, c[(i + j) % 2]); gr.addColorStop(1, (i + j) % 2 ? "#ecc9a0" : "#f3d7b2");
    g.fillStyle = gr; rr(g, i * 256 + 7, j * 256 + 7, 242, 242, 34); g.fill();
  }
});
/** the backsplash: 1 m = 5 x 5 soft mint tiles with rounded corners + a pale grout (never noisy) */
const splashTex = () => ctex("fcSplashTilesHD", 2000, 2000, (g) => {
  g.fillStyle = "#e4f6ee"; g.fillRect(0, 0, 2000, 2000);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const gr = g.createLinearGradient(0, j * 400, 0, j * 400 + 400);
    gr.addColorStop(0, "#c8eee0"); gr.addColorStop(1, (i + j) % 2 ? "#b6e2d2" : "#bce6d6");
    g.fillStyle = gr; rr(g, i * 400 + 14, j * 400 + 14, 372, 372, 70); g.fill();
    g.fillStyle = "rgba(255,255,255,0.16)"; rr(g, i * 400 + 50, j * 400 + 40, 150, 44, 22); g.fill();
  }
});
/** the round rug: soft rings of pastel (coral / cream / lilac) with a scalloped rim of round dots */
const rugTex = () => ctex("fcRug", 512, 512, (g) => {
  const ring = (r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.fill(); };
  g.fillStyle = "#f4d8b4"; g.fillRect(0, 0, 512, 512);
  ring(254, "#ffb8a4"); ring(222, "#fff2e2"); ring(186, "#dccdf4"); ring(150, "#fff2e2"); ring(116, "#ffd2b8");
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillStyle = "#fff0dc"; g.beginPath(); g.arc(256 + Math.cos(a) * 204, 256 + Math.sin(a) * 204, 8, 0, Math.PI * 2); g.fill(); }
});
/** a soft round sunrise cloud (lumpy round puffs, warm lit top, soft lilac belly, feathered edge) */
const cloudTex = () => ctex("fcCloud", 512, 256, (g) => {
  const puffs: [number, number, number][] = [[150, 160, 62], [230, 128, 84], [320, 140, 72], [390, 168, 50], [100, 182, 42], [270, 180, 64]];
  g.filter = "blur(6px)";
  for (const [x, y, r] of puffs) {
    const gr = g.createLinearGradient(0, y - r, 0, y + r);
    gr.addColorStop(0, "rgba(255,240,226,1)"); gr.addColorStop(0.55, "rgba(255,210,198,1)"); gr.addColorStop(1, "rgba(226,196,230,1)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  g.filter = "none";
});

export class KitchenShell {
  root = new THREE.Group();
  private sun: THREE.Mesh; private sunMat: THREE.MeshBasicMaterial;
  private lampMat: THREE.MeshBasicMaterial; private lampIn: THREE.MeshBasicMaterial;
  private btn = new THREE.Group();
  private car = new THREE.Group();
  private glintMat: THREE.MeshBasicMaterial; private headMat: THREE.MeshBasicMaterial;
  private houseWinMat: THREE.MeshBasicMaterial;
  private cloudMat: THREE.MeshBasicMaterial; private clouds: THREE.Mesh[] = [];
  private sn: SunNow = { p: new THREE.Vector3(), r: 0, a: 1, dir: new THREE.Vector3(), rad: 0 };
  private cpw = new THREE.Vector3();
  private carZ = 0;
  constructor() {
    const R = this.root, B = new Bat(), N = new Bat(), F = new Bat();   // B casts shadows; N (the ceilings, the bank) does not; F = the far lawn + hills (no shadow, no ink: no straight horizon line)
    R.position.set(KITCHEN[0], KITCHEN[1], KITCHEN[2]);
    const M = (k: string) => hm("fc" + k, { color: "#ffffff", vertexColors: true });
    const side = (k: string) => hm("fc" + k, { color: "#ffffff", vertexColors: true, side: THREE.DoubleSide });
    const T = (k: string, map: THREE.Texture, ds = false) => hm("fcT" + k, { color: "#ffffff", map, side: ds ? THREE.DoubleSide : THREE.FrontSide });
    const { backZ: bz, leftX: lx, ceilY: cy, jambX: jx, jambW: jw, jambZ1: jz } = H;
    const [wx, wy] = H.window, wr = H.windowR, WD = 0.2;   // the wall's thickness at the window (a deep round reveal)

    // ================================================================ THE ROOM
    B.box(T("Floor", floorTex()), lx, -0.05, bz, jx + 3, 0, 9);
    // the round rug (flat, a hair above the floor; clear of the washer + the counter)
    const rug = new THREE.Mesh(new THREE.CircleGeometry(0.8, 64), hm("fcTRug", { color: "#ffffff", map: rugTex(), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    rug.rotation.x = -Math.PI / 2; rug.scale.set(1.3, 1, 1); rug.position.set(0.35, 0.004, 1.1); rug.receiveShadow = true; R.add(rug);
    // the back wall with the ROUND window hole
    B.add(shapeWall(rectPts(lx, jx + jw, 0, cy), [ellPts(wx, wy, wr + 0.02, wr + 0.02, 64)], (u, v) => new THREE.Vector3(u, v, bz)), side("Wall"), undefined, P.wall);
    // a soft warm skirting at the floor
    B.rbox(M("Skirt"), jx - lx, 0.07, 0.03, 0.012, TRS((lx + jx) / 2, 0.035, bz + 0.015), P.wallDk, 2);
    // the backsplash band (counter top -> under the upper cabinets), cut round the window
    // (the window circle cuts the band in TWO: each piece is its own outline with the circle's arc as a side: no hole crossing an edge)
    {
      const y0 = H.counterY, y1 = H.upperCab[2], Rw = wr + 0.075, n = 24;
      const cxAt = (y: number, sd: number) => wx + sd * Math.sqrt(Math.max(0, Rw * Rw - (y - wy) * (y - wy)));
      for (const sd of [-1, 1]) {
        const xe = sd < 0 ? H.counterX0 : jx, arc: THREE.Vector2[] = [];
        for (let i = 0; i <= n; i++) { const y = y0 + ((y1 - y0) * i) / n; arc.push(new THREE.Vector2(cxAt(y, sd), y)); }
        const pts = sd < 0 ? [new THREE.Vector2(xe, y0), ...arc, new THREE.Vector2(xe, y1)] : [new THREE.Vector2(xe, y1), ...arc.reverse(), new THREE.Vector2(xe, y0)];
        if (sd > 0) pts.reverse();
        B.add(shapeWall(sd < 0 ? pts : pts, [], (u, v) => new THREE.Vector3(u, v, bz + 0.004)), T("Splash", splashTex(), true));
      }
    }
    // the left wall + the ceiling (the ceiling casts no shadow: the lamp's key light reaches the room)
    B.box(M("WallL"), lx - 0.05, 0, bz, lx, cy, 9, P.wall);
    N.box(M("Ceil"), lx - 0.05, cy, bz - 0.25, jx + 3, cy + 0.05, 9, "#fff6ea");
    // a soft cove where the ceiling meets the back wall (a warm rounded moulding: no hard dark corner line)
    B.rbox(M("Cove"), jx - lx + jw, 0.06, 0.06, 0.025, TRS((lx + jx + jw) / 2, cy - 0.03, bz + 0.03), "#fff8f0", 2);
    // THE DOOR JAMB (a chunky rounded wall end) + the warm hall beyond (floor, far wall, ceiling)
    B.rbox(M("Jamb"), jw, cy + 0.02, jz - bz + 0.02, 0.06, TRS(jx + jw / 2, cy / 2, (bz + jz) / 2), P.jamb, 3);
    B.box(M("Hall"), jx + 2.6, 0, bz, jx + 2.7, cy, 9, P.hall);
    B.box(M("Hall"), jx + jw, 0, bz - 0.25, jx + 2.7, cy, bz, P.hall);
    N.box(M("Hall"), jx + jw, cy, bz, jx + 2.7, cy + 0.05, 9, "#fde8d4");

    // ================================================================ THE COUNTER (solid) + its rounded inset doors + round knobs; the washer NICHE
    const cx0 = H.counterX0, cx1 = H.counterX1, cz0 = H.counterZ0, cz1 = H.counterZ1, cty = H.counterY, wsx = H.washer[0];
    const nx0 = wsx - 0.33, nx1 = wsx + 0.33;               // the washer niche (props' washer is 0.6 wide)
    const base = (x0: number, x1: number) => B.rbox(M("Cab"), x1 - x0, cty - 0.1, cz1 - cz0 - 0.02, 0.035, TRS((x0 + x1) / 2, 0.06 + (cty - 0.1) / 2, (cz0 + cz1) / 2 - 0.01), P.cab, 3);
    base(cx0, nx0); base(nx1, cx1);
    B.box(M("Kick"), cx0, 0, cz0, cx1, 0.07, cz1 - 0.06, P.cabDk);                         // a recessed toe-kick (warm)
    B.box(M("Niche"), nx0, 0, cz0, nx1, cty - 0.05, cz0 + 0.06, "#e8c8a8");                 // the niche's back
    // the worktop: one thick rounded slab with a soft nose
    B.rbox(M("Top"), cx1 - cx0 + 0.05, 0.065, cz1 - cz0 + 0.05, 0.03, TRS((cx0 + cx1) / 2, cty - 0.0325, (cz0 + cz1) / 2 + 0.01), P.top, 3);
    // rounded inset doors (a slightly paler panel) + ONE round flush knob each; a drawer band under the worktop
    const doors: [number, number][] = [];
    const lay = (x0: number, x1: number, n: number) => { const w = (x1 - x0) / n; for (let i = 0; i < n; i++) doors.push([x0 + i * w, x0 + (i + 1) * w]); };
    lay(cx0, nx0, 1); lay(nx1, cx1, 4);
    doors.forEach(([x0, x1], i) => {
      const w = x1 - x0 - 0.05, h = cty - 0.26, xc = (x0 + x1) / 2, yc = 0.1 + h / 2;
      B.rbox(M("Door"), w, h, 0.02, 0.045, TRS(xc, yc, cz1 - 0.012), "#ffd9b0", 3);
      const kx = i % 2 ? x0 + 0.07 : x1 - 0.07;
      B.sph(M("Knob"), TRS(kx, yc + h * 0.3, cz1 + 0.004, 0, 0, 0, [0.024, 0.024, 0.014]), 14, P.cabKnob);
      B.rbox(M("Door"), x1 - x0 - 0.05, 0.085, 0.02, 0.03, TRS(xc, cty - 0.115, cz1 - 0.012), "#ffd9b0", 3);
      B.sph(M("Knob"), TRS(xc, cty - 0.115, cz1 + 0.004, 0, 0, 0, [0.018, 0.018, 0.011]), 12, P.cabKnob);
    });
    // THE UPPER CABINETS: a rounded block + three rounded doors + round knobs
    const [ux0, ux1, uy0, uy1, ud] = H.upperCab;
    B.rbox(M("Cab"), ux1 - ux0, uy1 - uy0, ud, 0.045, TRS((ux0 + ux1) / 2, (uy0 + uy1) / 2, bz + ud / 2), P.cab, 3);
    const un = 3, uw = (ux1 - ux0) / un;
    for (let i = 0; i < un; i++) {
      const xc = ux0 + (i + 0.5) * uw;
      B.rbox(M("Door"), uw - 0.05, uy1 - uy0 - 0.07, 0.02, 0.05, TRS(xc, (uy0 + uy1) / 2, bz + ud + 0.006), "#ffd9b0", 3);
      B.sph(M("Knob"), TRS(xc + (i === 0 ? 1 : -1) * (uw / 2 - 0.07), uy0 + 0.09, bz + ud + 0.02, 0, 0, 0, [0.022, 0.022, 0.013]), 14, P.cabKnob);
    }

    // ================================================================ THE ROUND WINDOW: a thick white frame, a deep reveal, a round-nosed sill
    B.torus(M("Frame"), wr + 0.03, 0.06, TRS(wx, wy, bz + 0.025), P.frame, Math.PI * 2, 14);
    B.torus(M("Frame"), wr + 0.005, 0.025, TRS(wx, wy, bz - WD), P.frame, Math.PI * 2, 10);
    B.cyl(side("Reveal"), wr + 0.02, wr + 0.02, WD, 64, TRS(wx, wy, bz - WD / 2, 0, Math.PI / 2), "#fff4e6", true);
    B.rbox(M("Sill"), wr * 1.5, 0.05, 0.16, 0.024, TRS(wx, wy - wr - 0.075, bz + 0.07), P.sill, 3);
    // the outside skin of the back wall (only seen past the reveal at grazing angles): a warm stucco
    B.add(shapeWall(rectPts(lx, jx + jw, H.outY - 0.1, cy + 0.3), [ellPts(wx, wy, wr + 0.02, wr + 0.02, 64)], (u, v) => new THREE.Vector3(u, v, bz - WD)), side("Stucco"), undefined, "#ffe2c8");

    // ================================================================ THE CLOCK: a coral rim, a cream face, 12 round dots, two rounded hands
    const [kx, ky, kz] = H.clock, kr = H.clockR;
    B.cyl(M("Clock"), kr, kr, 0.05, 40, TRS(kx, ky, kz + 0.025, 0, Math.PI / 2), P.clock);
    B.cyl(M("Clock"), kr * 0.82, kr * 0.82, 0.056, 40, TRS(kx, ky, kz + 0.027, 0, Math.PI / 2), P.clockFace);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, d = kr * 0.66, s = i % 3 === 0 ? 0.016 : 0.009;
      B.sph(M("Clock"), TRS(kx + Math.sin(a) * d, ky + Math.cos(a) * d, kz + 0.056, 0, 0, 0, [s, s, 0.006]), 10, P.clockHand);
    }
    const MMr = (x: number, y: number, z: number, ang: number, len: number) =>
      new THREE.Matrix4().makeRotationZ(-ang).premultiply(new THREE.Matrix4().makeTranslation(x, y, z)).multiply(new THREE.Matrix4().makeTranslation(0, len / 2 - 0.006, 0));
    const hand = (len: number, w: number, ang: number) => B.rbox(M("Clock"), w, len, 0.01, w / 2 - 0.001, MMr(kx, ky, kz + 0.062, ang, len), P.clockHand, 2);
    hand(kr * 0.42, 0.022, (7.08 / 12) * Math.PI * 2); hand(kr * 0.6, 0.016, (5 / 60) * Math.PI * 2);   // ~ 7:05 in the morning
    B.sph(M("Clock"), TRS(kx, ky, kz + 0.066, 0, 0, 0, [0.016, 0.016, 0.008]), 10, P.clock);

    // ================================================================ THE SWITCH plate (+ its button group below: it squashes in)
    const [sx, sy, sz] = H.switch, sr = H.switchR;
    // (QA r2) a mount block out of the jamb wall, the round plate on its lens-facing (+z) front
    const bx0 = sx - sr - 0.02, bw = H.jambX - bx0;
    B.rbox(M("Switch"), bw, 2 * sr + 0.05, 0.08, 0.02, TRS(bx0 + bw / 2, sy, sz - 0.022 - 0.04), "#d49a64", 2);
    B.cyl(M("Switch"), sr, sr, 0.022, 32, TRS(sx, sy, sz - 0.011, 0, Math.PI / 2, 0), P.switchPlate);

    // ================================================================ OUTSIDE: the street (apron, curbs, road, far sidewalk, lawn), hedges, trees
    const oy = H.outY;
    B.box(M("Out"), -14, oy - 0.1, H.curbZ, 14, oy, bz - WD - 0.01, P.apron);
    B.rbox(M("Curb"), 28, 0.12, 0.3, 0.05, TRS(0, oy, H.curbZ - 0.15), P.curb, 2);
    B.box(M("Road"), -60, oy - 0.14, -11.2, 60, oy - 0.04, H.curbZ - 0.3, "#a8a2c0");
    B.rbox(M("Curb"), 120, 0.12, 0.3, 0.05, TRS(0, oy - 0.02, -11.35), P.curb, 2);
    B.box(M("Out"), -60, oy - 0.1, -12.6, 60, oy + 0.02, -11.5, "#e0d6cc");
    F.box(M("Lawn"), -260, oy - 0.1, -420, 260, oy, -12.6, "#9ad06a");
    // round hedges along the far sidewalk (low: below the horizon line from every lens)
    for (let i = -13; i <= 13; i++) { const x = i * 1.25; if (Math.abs(x - HOUSE_D.c[0]) > 1.1) B.sph(M("Hedge"), TRS(x, oy + 0.28, -12.9, 0, 0, 0, [0.62, 0.42, 0.45]), 14, i % 2 ? "#6cba5a" : "#78c464"); }
    // round trees (kept clear of the sun's window spot: far left + right of the house)
    for (const [x, z, r] of [[3.4, -16, 1.5], [6.4, -21, 1.9], [-10.8, -21, 2.0], [-14.5, -27, 2.4], [10.5, -28, 2.2], [-9.4, -32, 1.8]] as [number, number, number][]) {
      B.cyl(M("Trunk"), r * 0.12, r * 0.16, r * 1.2, 10, TRS(x, oy + r * 0.6, z), "#a8784a");
      B.sph(M("Tree"), TRS(x, oy + r * 1.55, z, 0, 0, 0, [r, r * 0.92, r]), 18, P.tree);
      B.sph(M("Tree"), TRS(x - r * 0.45, oy + r * 1.95, z + r * 0.3, 0, 0, 0, r * 0.55), 14, "#8ad470");
    }
    // soft low hills far behind (low: under the sun's path)
    for (const [x, z, rx, ry] of [[-60, -170, 70, 3.2], [20, -190, 80, 2.6], [90, -175, 60, 3.6], [-140, -200, 80, 3.4]] as [number, number, number, number][]) F.sph(M("Hill"), TRS(x, oy - 0.6, z, 0, 0, 0, [rx, ry, 30]), 32, "#b4c8a0");

    // ================================================================ THE HOUSE across the street (HOUSE_D): a gentle face (two round windows + a round-topped door)
    const [hx, , hz] = HOUSE_D.c, hw = HOUSE_D.w, hd = HOUSE_D.d, wh = HOUSE_D.wallH, rh = HOUSE_D.roofH, hf = hz + hd / 2, hb = HOUSE_D.base;
    // the house sits up on a soft green bank across the street (so it shows over the car's round roof in the window)
    F.sph(M("Bank"), TRS(hx + 1, oy - 0.5, hz + 1.5, 0, 0, 0, [13, hb + 0.5, 10.5]), 48, "#a4d878");
    { const oy = H.outY + hb - 0.02;
    B.rbox(M("House"), hw, wh + 0.6, hd, 0.32, TRS(hx, oy + (wh - 0.6) / 2, hz), P.house, 3);   // its foot sunk into the bank (no gap, no underside line)
    B.sph(M("Roof"), TRS(hx, oy + wh - 0.05, hz, 0, 0, 0, [hw * 0.6, rh + 0.05, hd * 0.66]), 28, "#98a4f0");
    this.houseWinMat = um("fcHouseWin", { color: "#ffe6a8" });
    for (const dx of [-0.92, 0.92]) {
      B.torus(M("HouseRim"), 0.36, 0.06, TRS(hx + dx, oy + wh * 0.64, hf + 0.02), "#ffffff", Math.PI * 2, 10);
      const w = new THREE.Mesh(new THREE.CircleGeometry(0.34, 32), this.houseWinMat); w.position.set(hx + dx, oy + wh * 0.64, hf + 0.012); R.add(w);
    }
    const ds = new THREE.Shape(), dw2 = 0.34, dh = 0.82;
    ds.moveTo(-dw2, 0); ds.lineTo(dw2, 0); ds.lineTo(dw2, dh - dw2); ds.absarc(0, dh - dw2, dw2, 0, Math.PI, false); ds.lineTo(-dw2, 0);
    B.add(new THREE.ExtrudeGeometry(ds, { depth: 0.05, bevelEnabled: false, curveSegments: 20 }), M("HouseDoor"), TRS(hx, oy, hf - 0.02), P.houseDoor);
    B.sph(M("HouseDoor"), TRS(hx + 0.2, oy + 0.4, hf + 0.04, 0, 0, 0, 0.045), 10, "#ffd23a");
    }
    B.build(R, true);
    N.build(R, false);
    F.build(R, false, NOINK);

    // ================================================================ THE CAR (its own group: the happy hop). Local: nose toward +z (the window).
    // A round cute car: a chunky rounded body, a round bubble cabin with wrap-round glass, fat round wheels; ITS FACE (front, real parts only):
    // two BIG round headlights (chrome rims, glowing cream lenses) + a rounded crescent GRILLE = a closed happy SMILE + a soft rounded bumper.
    // Drawn at CAR_K (x / z) round its face so it sits smaller in the round window; the face stays ON CAR_FACE (the ring's contract point).
    const C = new Bat(), [ax, , az] = H.car, L = H.carL, W = H.carW, fz = L / 2;
    const CM = (k: string) => hm("fcCar" + k, { color: "#ffffff", vertexColors: true });
    C.rbox(CM("Body"), W, 0.6, L, 0.28, TRS(0, 0.44, 0), P.car, 4);
    C.sph(CM("Body"), TRS(0, 0.7, -0.16, 0, 0, 0, [W * 0.42, 0.37, L * 0.36]), 28, P.car);
    C.sph(CM("Glass"), TRS(0, 0.72, -0.1, 0, 0, 0, [W * 0.4, 0.31, L * 0.36]), 28, "#bfe4f8");
    C.sph(CM("Body"), TRS(0, 0.98, -0.22, 0, 0, 0, [W * 0.3, 0.1, L * 0.25]), 20, P.car);
    for (const [x, z] of [[-W / 2 + 0.06, -L / 3], [W / 2 - 0.06, -L / 3], [-W / 2 + 0.06, L / 3], [W / 2 - 0.06, L / 3]]) {
      C.cyl(CM("Tyre"), 0.25, 0.25, 0.22, 24, TRS(x, 0.25, z, 0, 0, Math.PI / 2), P.tyre);
      C.cyl(CM("Hub"), 0.12, 0.12, 0.23, 20, TRS(x, 0.25, z, 0, 0, Math.PI / 2), "#fff4dc");
    }
    // THE FACE, compact + high on the nose (headlight eyes at .63, the grille smile just under them): it reads in the lower window
    const hlY = 0.63, hlX = 0.36, hlR = 0.15;
    for (const s of [-1, 1]) C.torus(CM("Chrome"), hlR + 0.012, 0.03, TRS(s * hlX, hlY, fz + 0.005), "#f4f4fa", Math.PI * 2, 10);
    // the grille = a CLOSED smile: a curved band (rounded ends), never an open mouth
    const smile = (w: number, th: number) => {
      const sh = new THREE.Shape(), t = 0.05;
      sh.moveTo(-w, t); sh.bezierCurveTo(-w * 0.45, -0.045, w * 0.45, -0.045, w, t);
      sh.bezierCurveTo(w + th * 0.5, t - th * 0.2, w * 0.98, t - th * 0.9, w * 0.86, t - th * 0.6);
      sh.bezierCurveTo(w * 0.45, -0.045 - th * 0.55, -w * 0.45, -0.045 - th * 0.55, -w * 0.86, t - th * 0.6);
      sh.bezierCurveTo(-w * 0.98, t - th * 0.9, -w - th * 0.5, t - th * 0.2, -w, t);
      return sh;
    };
    const ex = (sh: THREE.Shape, b: number) => new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 24 });
    C.add(ex(smile(0.27, 0.13), 0.014), CM("Chrome"), TRS(0, 0.43, fz - 0.016), "#f4f4fa");
    C.add(ex(smile(0.25, 0.085), 0.008), CM("Grille"), TRS(0, 0.425, fz + 0.004), "#4a4058");
    C.rbox(CM("Bumper"), W * 0.9, 0.1, 0.12, 0.05, TRS(0, 0.17, fz - 0.01), P.carDk, 3);
    C.build(this.car, true);
    this.headMat = um("fcHeadLens", { color: "#fff8d8" });
    const bulb = um("fcHeadBulb", { color: "#ffffff" });
    this.glintMat = um("fcGlint", { color: "#ffffff", transparent: true, opacity: 0, depthWrite: false });
    for (const s of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.CircleGeometry(hlR, 32), this.headMat); l.position.set(s * hlX, hlY, fz + 0.012); this.car.add(l);
      const b = new THREE.Mesh(new THREE.CircleGeometry(hlR * 0.42, 24), bulb); b.position.set(s * hlX, hlY + 0.02, fz + 0.016); this.car.add(b);
      const g = new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), this.glintMat); g.position.set(s * hlX + 0.055, hlY + 0.065, fz + 0.03); g.layers.set(NOINK); this.car.add(g);
    }
    this.car.scale.set(CAR_K, 1, CAR_K);
    this.carZ = az + fz * (1 - CAR_K);
    this.car.position.set(ax, oy, this.carZ); R.add(this.car);

    // ================================================================ THE LAMP: a gold cap flush to the ceiling + a chunky glass dome (glows on 210)
    const [lpx, lpy, lpz] = H.lamp, lr = H.lampR * 1.15;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(lr * 1.08, lr * 1.12, 0.04, 32), hm("fcLampCap", { color: P.lampCap })); cap.position.set(lpx, cy - 0.02, lpz); R.add(cap);
    this.lampMat = um("fcLamp", { color: P.lampGlass });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(lr, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), this.lampMat);
    dome.position.set(lpx, cy - 0.04, lpz); dome.scale.set(1, (cy - 0.04 - lpy) / lr, 1); R.add(dome);
    this.lampIn = um("fcLampIn", { color: "#ffffff", transparent: true, opacity: 0, depthWrite: false });
    const core = new THREE.Mesh(new THREE.SphereGeometry(lr * 0.55, 20, 10), this.lampIn); core.position.set(lpx, lpy + (cy - lpy) * 0.4, lpz); core.layers.set(NOINK); R.add(core);
    // THE SWITCH button
    const b = new THREE.Mesh(new THREE.CylinderGeometry(sr * 0.56, sr * 0.6, 0.03, 32), hm("fcBtn", { color: P.switchBtn }));
    b.rotation.x = Math.PI / 2; this.btn.add(b); this.btn.position.set(sx, sy, sz + 0.012); R.add(this.btn);

    // ================================================================ soft round sunrise clouds (far, NOINK) + THE SUNRISE DISC (camera-facing, NOINK)
    this.cloudMat = um("fcCloud", { map: cloudTex(), transparent: true, depthWrite: false, fog: false, color: "#ffffff" });
    for (const [x, y, z, s] of [[-30, 22, -150, 34], [-62, 15, -160, 28], [16, 26, -170, 30], [-8, 34, -190, 26]] as [number, number, number, number][]) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), this.cloudMat); c.position.set(x, y, z); c.scale.set(s, s, 1); c.layers.set(NOINK); c.renderOrder = -1; R.add(c); this.clouds.push(c);
    }
    this.sunMat = um("fcSun", { map: sunDiscTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false, color: new THREE.Color(1.1, 1.04, 1.0) });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat);
    this.sun.layers.set(NOINK); this.sun.frustumCulled = false; this.sun.renderOrder = 1; R.add(this.sun);
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    const Lm = lampAt(t), Pp = palPressAt(t), Cr = carAt(t), D = dusk(t);
    // THE LAMP: plain warm glass -> a glowing warm dome (+ a hot inner core)
    this.lampMat.color.set(P.lampGlass).lerp(new THREE.Color("#ffe2a0"), Lm.on).multiplyScalar(0.92 + 0.75 * Lm.on);
    this.lampIn.opacity = 0.8 * Lm.on;
    this.btn.position.z = H.switch[2] + 0.012 - 0.014 * Pp.tap;
    this.btn.scale.set(1 - 0.08 * Pp.tap, 1 - 0.08 * Pp.tap, 1);
    // THE CAR: the happy hop + the headlight glint
    this.car.position.y = H.outY + 0.035 * Math.max(0, Cr.bounce);
    this.glintMat.opacity = Cr.glint;
    this.headMat.color.set("#fff4cc").lerp(new THREE.Color("#ffffff"), 0.6 * Cr.glint);
    // the house windows glow warm; the clouds: peach at sunrise -> lilac once the sun is gone
    this.houseWinMat.color.set("#ffe4a8").lerp(new THREE.Color("#ffd88a"), D);
    this.cloudMat.color.set("#ffffff").lerp(new THREE.Color("#c8c4ee"), D);
    // THE SUNRISE DISC (window-anchored; slips behind the house on sunDipAt)
    if (cam) {
      cam.getWorldPosition(this.cpw);
      const s = sunNow(t, this.cpw, this.sn);
      this.sun.position.copy(s.p).sub(this.root.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(s.r);
      this.sunMat.opacity = s.a; this.sun.visible = s.a > 0.01;
      for (const c of this.clouds) c.quaternion.copy(cam.quaternion);
    }
  }
}
