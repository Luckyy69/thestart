// OWNER: agent b (interior / props). The GAG MACHINES of "Contagious Itch", pure functions of (id, t) keyed off story monitorAt / boardAt /
// leverAt / lampAt / scanAt. Everything lives in ITCH HQ (BRAIN; shot 3). Art: body_itart.ts; helpers: body_itkit.ts.
//   THE MONITOR (MONITOR_C / W / H; monitorBodyAt): a chunky retro screen in a rounded BRASS bezel high on the back wall, a brass chin with a
//     speaker grille + two round dials. Its SCREEN is a live canvas (redrawn only when its quantised state changes): the cartoon REPLAY of THE
//     STRANGER (mustard jumper, green beanie, round glasses, blissful closed eyes) scratching the BACK OF HIS HEAD (his LEFT hand, curled
//     fingertips together); ON "scratch" 314-320 it ZOOMS onto the scratching hand; power-on 290-296 = a bright line opening; from 445 PAUSED
//     (a two-bar pause glyph, no text) + dimmed (glow). A faint glass sheen in front.
//   THE "ITCH" SWITCHBOARD (BOARD_C / W / H, BOARD_N; boardBodyAt): a dark-teal board with a brass frame on the back wall; on top a big
//     brass-framed LIGHTBOX header "ITCH" (cream, red capitals, ~0.96 x 0.32 m: the letters as big as the board allows) ringed with marquee
//     bulbs: dim until "ITCH" 349, then lit + glowing; 6 cream PANELS (2 x 3) with ink ICONS (head, ear, neck, elbow, shoulder, upper back: no
//     words, no lower body) lighting warm orange in order (clamp01(lit - j)) with a flash ring each; from 378 the ALARM: a slow warm red-orange
//     swell (a halo on the wall round the board; the header + panels breathe); 445-453 dims to embers.
//   THE CONSOLE (CONSOLE_C / W / D / TOP; leverKnobAt): a chunky cream console with brass trim, a dark kick plinth and a big front plate
//     "SCRATCH!" (~0.98 x 0.36 m); behind it a brass GANTRY with two red T-handle PULL CORDS beside the operator's head (no sticks), pulled
//     DOWN by leverAt.pull; a small round lamp per cord glows red while it is pulled;
//     the rubber STAMP (a red pad + a short wooden neck + a round knob) at STAMP_REST until the operator picks it up (460).
//   THE INVESTIGATION LAMP (LAMP_PIVOT, LAMP_ARM; lampHeadAt): a dark-green enamel DOME (cream inside) + a brass rim on a brass swing arm from
//     a ceiling knuckle: PARKED folded flat under the ceiling (mouth to the back wall), swings DOWN at 445 (spring overshoot + sway) to aim at
//     the BODY SCAN; the bulb + the dome's inside click on with lampAt.on (lightfx draws the cone from lampHeadAt).
//   THE BODY SCAN (SCAN_C / W / H; scanBodyAt): cream gridded paper on a backing board on a wooden 3-legged EASEL (ledge, cross bar, a brass
//     clip): the header "BODY" / "SCAN" stacked in big ink capitals, a friendly bean BUST (head, shoulders, chest: nothing lower) + his
//     teal-sleeved ARM to the lower right (the lens path armPt); dark until the lamp (scan.lit); THE STAMP IMPRINTS (glyph drawStamp, red):
//     "NO BUG" on the shoulder + upper arm 496, "NO RASH" on the forearm 518, "NOTHING" big + diagonal 541: each fades + slams in (slamAt,
//     alpha from 0 over 3 frames: never a 1-frame pop), never over the drawn face; the chart shudders on each slam.
// CONTRACT NOTES (for the lead): the "ITCH" header is bigger + higher than BOARD_LABEL_C / W / H (boardBodyAt.label = its centre); the
// "SCRATCH!" plate is bigger than CONSOLE_LABEL_W / H (centre y CONSOLE_LABEL_Y); the stamp centres (scanBodyAt.stampPt) follow the paper
// layout CHART_STAMPS (not STAMP_C): bug (-1.35, 1.32), rash (-1.37, 0.98), nothing (-1.45, 1.25), z -1.57.
// Rules: nothing pops; the ONLY words drawn: "ITCH", "SCRATCH!", "BODY SCAN", "NO BUG", "NO RASH", "NOTHING"; nothing in the watermark corner;
// nothing over faces; hands meet things EXACTLY (leverKnobAt, STAMP_REST, scanBodyAt.armPt / stampPt).
import * as THREE from "three";
import {
  SHOTS, PARK, BRAIN, V3, Place, IT_PAL, FPS, BOARD_LABEL_C, BOARD_LABEL_W, BOARD_LABEL_H, CONSOLE_LABEL_C, CONSOLE_LABEL_W, CONSOLE_LABEL_H, MONITOR_C, MONITOR_W, MONITOR_H, BOARD_C, BOARD_W, BOARD_H, BOARD_N, BOARD_F, CONSOLE_C,
  CONSOLE_W, CONSOLE_D, CONSOLE_TOP, LEVER_P, LAMP_PIVOT, LAMP_ARM, SCAN_C, SCAN_W, SCAN_H, STAMP_F, monitorAt, boardAt, leverAt,
  lampAt, scanAt, wob, clamp01,
} from "./story";
import { Batch, cylY, cylX, sph, rod3, boxG } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, hotMat, rrShape, extrude, lathe, fxCard, Dyn, put } from "./body_itkit";
import {
  drawReplay, REPLAY_PX, panelIconTex, plateTex, plateGlowTex, chartTex, CHART_ARM, CHART_STAMPS, stampTex, softGlowTex, rectGlowTex, grilleTex,
} from "./body_itart";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- layout (local to BRAIN) ----------------
/** the "ITCH" lightbox header (centre + size), on top of the switchboard */
export const HEADER_W = BOARD_LABEL_W, HEADER_H = BOARD_LABEL_H, HEADER_Y = BOARD_LABEL_C[1];
/** the board's 3 x 2 panel grid (below the header) */
const PANEL_TOP = HEADER_Y - HEADER_H / 2 - 0.07, PANEL_BOT = BOARD_C[1] - BOARD_H / 2 + 0.05, PANEL_RH = (PANEL_TOP - PANEL_BOT) / 3;
const panelC = (j: number): [number, number] => [BOARD_C[0] + (j % 2 ? 0.24 : -0.24), PANEL_TOP - PANEL_RH * (Math.floor(j / 2) + 0.5)];
/** the "SCRATCH!" plate on the console front (centre y, size) */
export const CONSOLE_LABEL_Y = CONSOLE_LABEL_C[1], CONSOLE_PLATE_W = CONSOLE_LABEL_W, CONSOLE_PLATE_H = CONSOLE_LABEL_H;
/** the lamp dome: depth from the arm end (hinge) to the mouth, mouth radius */
const DOME_D = 0.27, DOME_R = 0.21;

// ---------------- CONTRACTS (world metres) ----------------
/** THE MONITOR: C (world: the screen centre), w / h (m), + monitorAt */
export const monitorBodyAt = (id: number, t: number) => ({ ...monitorAt(id, t), C: at(BRAIN, ...MONITOR_C), w: MONITOR_W * 0.86, h: MONITOR_H * 0.84 });
/** THE SWITCHBOARD: C (world: the board centre), label (world: the "ITCH" header centre), panels (world: the 6 panel centres, row-major,
 *  top-left first: the light order), + boardAt */
export const boardBodyAt = (id: number, t: number) => {
  const panels: V3[] = [];
  for (let j = 0; j < BOARD_N; j++) { const [x, y] = panelC(j); panels.push(at(BRAIN, x, y, BOARD_C[2] + 0.05)); }
  return { ...boardAt(id, t), C: at(BRAIN, ...BOARD_C), label: at(BRAIN, BOARD_C[0], HEADER_Y, BOARD_C[2] + 0.08), panels };
};
/** THE PULL CORDS (QA A1: no stick in front of anyone's belly): a brass GANTRY behind the console (two posts + a rail above the operator's
 *  head) with TWO red T-handle cords hanging BESIDE his head (outside his shoulders, one per hand); lever 0 = screen-left (his RIGHT hand),
 *  lever 2 = screen-right (his LEFT hand; lever 1 is unused). leverAt.pull drags the handle DOWN from ear height to the shoulder line. */
export const PULL_X = [CONSOLE_C[0] - 0.34, CONSOLE_C[0], CONSOLE_C[0] + 0.34], PULL_Z = CONSOLE_C[2] - CONSOLE_D / 2 - 0.15, PULL_Y0 = 1.3, PULL_D = 0.15, PULL_RAIL = 1.68;
/** THE PULL HANDLE i (world: the T-bar centre at its current pull); the operator's hand grips HERE */
export const leverKnobAt = (id: number, t: number, i: number): V3 => at(BRAIN, PULL_X[i], PULL_Y0 - PULL_D * leverAt(id, t).pull[i], PULL_Z);
/** where the rubber STAMP rests on the console top until the operator picks it up (460): its knob centre (his grip) */
export const STAMP_REST: V3 = at(BRAIN, CONSOLE_C[0] - CONSOLE_W / 2 + 0.12, CONSOLE_TOP + 0.05, CONSOLE_C[2] + 0.1);
/** THE INVESTIGATION LAMP: head (world: the dome's MOUTH centre), aim (unit world direction it shines), hinge (world: the arm end), on,
 *  swing, sway. Parked (swing 0): folded flat under the ceiling, the mouth to the back wall; swing 1: hanging down, aimed at the chart. */
export const lampHeadAt = (id: number, t: number) => {
  const L = lampAt(id, t), a = -1.45 + 1.15 * L.swing + L.sway;   // the arm angle from the vertical (rad, toward +z)
  const P = LAMP_PIVOT, hinge: V3 = at(BRAIN, P[0], P[1] - LAMP_ARM * Math.cos(a), P[2] + LAMP_ARM * Math.sin(a));
  const arm: V3 = [0, -Math.cos(a), Math.sin(a)];
  const tgt = at(BRAIN, SCAN_C[0], SCAN_C[1] + 0.05, SCAN_C[2]), d = [tgt[0] - hinge[0], tgt[1] - hinge[1], tgt[2] - hinge[2]], n = Math.hypot(d[0], d[1], d[2]) || 1;
  const k = clamp01(L.swing), m = [arm[0] + (d[0] / n - arm[0]) * k, arm[1] + (d[1] / n - arm[1]) * k, arm[2] + (d[2] / n - arm[2]) * k], mn = Math.hypot(m[0], m[1], m[2]) || 1;
  const aim: V3 = [m[0] / mn, m[1] / mn, m[2] / mn];
  return { head: [hinge[0] + aim[0] * DOME_D, hinge[1] + aim[1] * DOME_D, hinge[2] + aim[2] * DOME_D] as V3, aim, hinge, on: L.on, swing: L.swing, sway: L.sway };
};
/** a point a fraction u along the drawn arm polyline (paper metres) */
const armPaper = (u: number): [number, number] => {
  const P = CHART_ARM, L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const d = clamp01(u) * L[L.length - 1];
  let i = 1;
  while (i < P.length - 1 && d > L[i]) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k];
};
/** THE BODY SCAN chart: C (world: the paper centre), header (world: the "BODY SCAN" header centre), armPt(u) (world: a point ON the drawn
 *  arm, u 0 shoulder -> 1 hand: the detective's lens centre), stampPt (world: the three stamp centres on the paper), + scanAt */
export const scanBodyAt = (id: number, t: number) => {
  const S = SCAN_C, armPt = (u: number): V3 => { const [x, y] = armPaper(u); return at(BRAIN, S[0] + x, S[1] + y, S[2] + 0.03); };
  const sp = (k: "bug" | "rash" | "nothing"): V3 => at(BRAIN, S[0] + CHART_STAMPS[k][0], S[1] + CHART_STAMPS[k][1], S[2] + 0.03);
  return { ...scanAt(id, t), C: at(BRAIN, ...S), header: at(BRAIN, S[0], S[1] + SCAN_H * 0.33, S[2] + 0.02), armPt,
    stampPt: { bug: sp("bug"), rash: sp("rash"), nothing: sp("nothing") } };
};

const basic = (map: THREE.Texture | null, hex = "#ffffff") => new THREE.MeshBasicMaterial({ map, color: hex, toneMapped: false });
const holed = (w: number, h: number, r: number, hw: number, hh: number, hr: number) => { const s = rrShape(w, h, r); s.holes.push(rrShape(hw, hh, hr)); return s; };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), brain: new THREE.Group() };
  private screen = new Dyn(REPLAY_PX.w, REPLAY_PX.h); private screenMat: THREE.MeshBasicMaterial;
  private panelMats: THREE.MeshBasicMaterial[] = []; private flashes: THREE.Mesh[] = [];
  private headerMat!: THREE.MeshBasicMaterial; private headerGlow!: THREE.Mesh; private bulbMat!: THREE.MeshBasicMaterial; private halo!: THREE.Mesh;
  private levers: THREE.Group[] = []; private leverLamps: THREE.MeshBasicMaterial[] = []; private stamp!: THREE.Group; private plateMat!: THREE.MeshPhongMaterial;
  private armMesh!: THREE.Mesh; private head!: THREE.Group; private bulb!: THREE.MeshBasicMaterial; private domeIn!: THREE.MeshBasicMaterial;
  private chart!: THREE.Group; private paperMat!: THREE.MeshPhongMaterial; private stamps: { m: THREE.Mesh; k: "bug" | "rash" | "nothing" }[] = [];
  constructor() {
    const p = this.groups.park, b = this.groups.brain;
    this.root.add(p, b); p.position.set(...PARK); b.position.set(...BRAIN);
    this.screenMat = basic(this.screen.tex);
    this.buildMonitor(b); this.buildBoard(b); this.buildConsole(b); this.buildLamp(b); this.buildChart(b);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================================================== THE MONITOR
  private buildMonitor(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...MONITOR_C); b.add(g);
    const W = MONITOR_W, H = MONITOR_H, sw = W * 0.86, sh = H * 0.84, B = new Batch(0.14);
    B.add(put(extrude(holed(W, H, 0.1, sw + 0.012, sh + 0.012, 0.05), 0.13, 0.022), 0, 0, -0.005), IT_PAL.bezel, "brass");
    B.add(put(rbox(W - 0.08, H - 0.08, 0.1, 0.04), 0, 0, -0.065), "#2e2232", "paint");                       // the cabinet behind
    B.add(put(rbox(sw + 0.03, sh + 0.03, 0.02, 0.008), 0, 0, -0.014), "#0c1410", "rubber");                 // the dark recess
    // the chin: brass, a speaker grille + two round dials
    B.add(put(rbox(W * 0.72, 0.13, 0.12, 0.035), 0, -H / 2 - 0.045, -0.02), "#b88a2a", "brass");
    for (const s of [-1, 1]) {
      B.add(put(new THREE.CylinderGeometry(0.038, 0.042, 0.03, 24).rotateX(Math.PI / 2), s * W * 0.27, -H / 2 - 0.045, 0.05), "#3a2a3a", "gloss");
      B.add(boxG(0.008, 0.03, 0.012, s * W * 0.27, -H / 2 - 0.035, 0.068), "#f4ecd8", "paint");
    }
    B.build(g);
    const gr = mk(new THREE.PlaneGeometry(W * 0.36, 0.05), texMat(grilleTex(), 0.15), false); gr.position.set(0, -H / 2 - 0.045, 0.041); g.add(gr);
    const scr = mk(new THREE.PlaneGeometry(sw, sh), this.screenMat, false); scr.position.set(0, 0, 0.004); g.add(scr);
    // a faint glass sheen (NOINK, additive): a soft highlight upper-left
    const sheen = fxCard(sw * 0.7, sh * 0.5, softGlowTex("sheen", "255,255,255"), { add: true, hot: 0.07, order: 6 }); sheen.position.set(-sw * 0.2, sh * 0.2, 0.012); g.add(sheen);
  }

  // ======================================================== THE SWITCHBOARD
  private buildBoard(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(BOARD_C[0], 0, BOARD_C[2]); b.add(g);
    const yc = BOARD_C[1], B = new Batch(0.12);
    B.add(put(rbox(BOARD_W, BOARD_H, 0.08, 0.04), 0, yc, -0.02), IT_PAL.board, "paint");
    B.add(put(extrude(holed(BOARD_W + 0.06, BOARD_H + 0.06, 0.06, BOARD_W - 0.04, BOARD_H - 0.04, 0.03), 0.04, 0.012), 0, yc, 0.025), IT_PAL.hqTrim, "brass");
    // the header lightbox: a dark box + a brass frame round the plate
    B.add(put(rbox(HEADER_W + 0.04, HEADER_H + 0.04, 0.07, 0.03), 0, HEADER_Y, 0.03), "#3a2430", "paint");
    B.add(put(extrude(holed(HEADER_W + 0.1, HEADER_H + 0.1, 0.07, HEADER_W - 0.01, HEADER_H - 0.01, 0.05), 0.06, 0.016), 0, HEADER_Y, 0.07), IT_PAL.hqTrim, "brass");
    // panel bezels (dark rounded frames) + brass rivets at the board's corners
    for (let j = 0; j < BOARD_N; j++) { const [x, y] = panelC(j); B.add(put(rbox(0.42, PANEL_RH - 0.03, 0.035, 0.03), x - BOARD_C[0], y, 0.03), "#163636", "paint"); }
    for (const sx of [-1, 1]) B.add(sph(0.018, sx * (BOARD_W / 2 - 0.03), BOARD_C[1] - BOARD_H / 2 + 0.03, 0.05), IT_PAL.hqTrim, "brass");
    B.build(g);
    // the header plate (MeshBasic: its own backlight) + the letters' glow (additive) + the marquee bulbs
    this.headerMat = basic(plateTex("itch", "ITCH", 1024, 405));
    const hp = mk(new THREE.PlaneGeometry(HEADER_W, HEADER_H), this.headerMat, false); hp.position.set(0, HEADER_Y, 0.07); g.add(hp);
    this.headerGlow = fxCard(HEADER_W, HEADER_H, plateGlowTex("itch", "ITCH", 1024, 405), { add: true, order: 6 }); this.headerGlow.position.set(0, HEADER_Y, 0.073); g.add(this.headerGlow);
    this.bulbMat = hotMat("#ffd890", 0.5);
    const n = 9;
    for (let i = 0; i < n; i++) for (const sy of [-1, 1]) g.add(mk(new THREE.SphereGeometry(0.018, 12, 8).translate(-HEADER_W / 2 + 0.04 + (i / (n - 1)) * (HEADER_W - 0.08), HEADER_Y + sy * (HEADER_H / 2 + 0.026), 0.105), this.bulbMat, false));
    for (const sx of [-1, 1]) g.add(mk(new THREE.SphereGeometry(0.018, 12, 8).translate(sx * (HEADER_W / 2 + 0.026), HEADER_Y, 0.105), this.bulbMat, false));
    // the 6 panels: an icon face (MeshBasic, colour = lit state) + a flash ring (additive)
    for (let j = 0; j < BOARD_N; j++) {
      const [x, y] = panelC(j), m = basic(panelIconTex(j), "#8c8880"), fh = PANEL_RH - 0.075;
      const face = mk(new THREE.PlaneGeometry(fh, fh), m, false); face.position.set(x - BOARD_C[0], y, 0.05); g.add(face); this.panelMats.push(m);
      const fl = fxCard(0.62, PANEL_RH + 0.14, rectGlowTex("ring", "255,200,110", true), { add: true, order: 6 }); fl.position.set(x - BOARD_C[0], y, 0.06); fl.visible = false; g.add(fl); this.flashes.push(fl);
    }
    // the ALARM halo on the wall round the board
    this.halo = fxCard(BOARD_W + 0.9, BOARD_H + HEADER_H + 0.8, rectGlowTex("halo", "255,110,60"), { add: true, order: 3 }); this.halo.position.set(0, yc + 0.12, -0.05); this.halo.visible = false; g.add(this.halo);
  }

  // ======================================================== THE LEVER CONSOLE
  private buildConsole(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...CONSOLE_C); b.add(g);
    const W = CONSOLE_W, D = CONSOLE_D, T = CONSOLE_TOP, B = new Batch(0.14);
    B.add(put(rbox(W, T - 0.12, D, 0.05), 0, 0.05 + (T - 0.12) / 2, 0), IT_PAL.console, "paint");               // the body
    B.add(put(rbox(W - 0.04, 0.07, D - 0.04, 0.02), 0, 0.035, 0), "#3a2a3a", "rubber");                        // the dark kick plinth
    B.add(put(rbox(W + 0.05, 0.08, D + 0.05, 0.03), 0, T - 0.04, 0), "#e6d8b8", "paint");                      // the top slab
    B.add(put(rbox(W + 0.07, 0.022, 0.03, 0.01), 0, T - 0.085, D / 2 + 0.025), IT_PAL.hqTrim, "brass");       // brass trim (front top edge)
    B.add(put(rbox(W + 0.02, 0.022, 0.03, 0.01), 0, 0.085, D / 2 + 0.005), IT_PAL.hqTrim, "brass");           // brass trim (front foot)
    B.add(put(extrude(holed(CONSOLE_PLATE_W + 0.06, CONSOLE_PLATE_H + 0.06, 0.06, CONSOLE_PLATE_W - 0.01, CONSOLE_PLATE_H - 0.01, 0.05), 0.03, 0.01), 0, CONSOLE_LABEL_Y, D / 2 + 0.012), IT_PAL.hqTrim, "brass");
    // a little round lamp per cord on the console top (glows red while its cord is pulled)
    for (const P of LEVER_P) { const x = P[0] - CONSOLE_C[0], z = P[2] - CONSOLE_C[2]; B.add(sph(0.03, x, T + 0.012, z + 0.17, 1, 0.5, 1), "#4a4e5a", "chrome"); }
    B.build(g);
    this.plateMat = texMat(plateTex("scratch", "SCRATCH!", 1024, 376), 0.32) as THREE.MeshPhongMaterial;
    const plate = mk(new THREE.PlaneGeometry(CONSOLE_PLATE_W, CONSOLE_PLATE_H), this.plateMat, false);
    plate.position.set(0, CONSOLE_LABEL_Y, D / 2 + 0.03); g.add(plate);
    // THE PULL-CORD GANTRY (behind the console; posts at its ends, the rail above the operator's head) + two red T-handle cords
    const GB = new Batch(0.12), zr = PULL_Z - CONSOLE_C[2], xa = -W / 2 + 0.03, xb = W / 2 - 0.03;
    for (const x of [xa, xb]) GB.add(cylY(0.022, PULL_RAIL, x, PULL_RAIL / 2, zr, 12), IT_PAL.hqTrim, "brass");
    GB.add(cylX(0.026, W - 0.02, 0, PULL_RAIL, zr, 14), IT_PAL.hqTrim, "brass");
    for (const x of [xa, xb]) GB.add(sph(0.038, x, PULL_RAIL, zr), IT_PAL.hqTrim, "brass");
    for (const i of [0, 2]) GB.add(cylY(0.03, 0.03, PULL_X[i] - CONSOLE_C[0], PULL_RAIL - 0.03, zr, 14), "#8a6a2a", "brass");   // the cord eyelets
    GB.build(g);
    for (const i of [0, 2]) {
      const hg = new THREE.Group(); hg.position.set(PULL_X[i] - CONSOLE_C[0], PULL_Y0, zr); g.add(hg);
      const HB = new Batch(0.14);
      HB.add(cylX(0.03, 0.17, 0, 0, 0, 16), IT_PAL.knob, "gloss");                                             // the red T-bar
      for (const s of [-1, 1]) HB.add(sph(0.034, s * 0.088, 0, 0, 1, 1, 1, 16), "#c8c8d0", "chrome");          // chrome end caps
      HB.add(cylY(0.016, 0.05, 0, 0.045, 0, 12), "#c8c8d0", "chrome");                                         // the collar
      HB.build(hg);
      const rg = new THREE.Group(); rg.position.set(PULL_X[i] - CONSOLE_C[0], PULL_Y0 + 0.07, zr); g.add(rg);
      const RB = new Batch(0.2); RB.add(cylY(0.009, 1, 0, 0.5, 0, 8), "#e8dcc0", "paint"); RB.build(rg, false);
      this.levers.push(hg, rg);
    }
    // THE STAMP at rest: a red rubber pad on a wooden block, a short neck + a round knob (the grip at STAMP_REST)
    const sg = new THREE.Group(); sg.position.set(STAMP_REST[0] - BRAIN[0], CONSOLE_TOP, STAMP_REST[2] - BRAIN[2]); b.add(sg);
    const SB = new Batch(0.14), ky = STAMP_REST[1] - CONSOLE_TOP;
    SB.add(put(rbox(0.13, 0.014, 0.08, 0.005), 0, 0.007, 0), IT_PAL.stamp, "rubber");
    SB.add(put(rbox(0.12, 0.022, 0.07, 0.008), 0, 0.024, 0), "#b8844a", "paint");
    SB.add(cylY(0.012, ky - 0.04, 0, 0.035 + (ky - 0.04) / 2, 0, 12), "#8a5a32", "paint");
    SB.add(sph(0.026, 0, ky, 0, 1, 0.9, 1, 18), "#8a5a32", "gloss");
    SB.build(sg);
    this.stamp = sg;
  }

  // ======================================================== THE INVESTIGATION LAMP
  private buildLamp(b: THREE.Group) {
    const P = LAMP_PIVOT, B = new Batch(0.12);
    B.add(cylY(0.075, 0.035, P[0], P[1] + 0.22, P[2], 24), IT_PAL.hqTrim, "brass");                           // the ceiling rose
    B.add(rod3([P[0], P[1], P[2]], [P[0], P[1] + 0.5, P[2]], 0.02), IT_PAL.hqTrim, "brass");                   // the drop rod (into the dome)
    B.add(cylX(0.04, 0.1, P[0], P[1], P[2], 16), "#8a6a2a", "brass");                                          // the knuckle
    B.build(b);
    this.armMesh = mk(new THREE.CylinderGeometry(0.018, 0.018, 1, 12).translate(0, -0.5, 0), colMat(IT_PAL.lampArm, { shininess: 90 }), true);
    this.armMesh.position.set(...P); b.add(this.armMesh);
    this.head = new THREE.Group(); b.add(this.head);
    const HB = new Batch(0.12), prof: [number, number][] = [];
    for (let i = 14; i >= 0; i--) { const u = i / 14; prof.push([0.035 + (DOME_R - 0.035) * Math.pow(Math.sin((u * Math.PI) / 2), 0.8), -u * DOME_D]); }   // mouth -> top (outward normals)
    HB.add(lathe(prof, 40), IT_PAL.lamp, "gloss");
    HB.add(put(new THREE.TorusGeometry(DOME_R, 0.013, 8, 48), 0, -DOME_D, 0, Math.PI / 2), IT_PAL.hqTrim, "brass");
    HB.add(cylY(0.045, 0.06, 0, 0.0, 0, 16), IT_PAL.hqTrim, "brass");                                         // the hinge cap
    HB.add(sph(0.032, 0, 0.03, 0), "#8a6a2a", "brass");
    HB.build(this.head);
    const inner = prof.map(([r, y]) => [r * 0.94, y - 0.004] as [number, number]);
    this.domeIn = basic(null, "#5a5448"); this.domeIn.side = THREE.BackSide;
    this.head.add(mk(lathe(inner, 40), this.domeIn, false));
    this.bulb = hotMat("#b8b0a0", 1);
    this.head.add(mk(new THREE.SphereGeometry(0.075, 20, 14).translate(0, -DOME_D * 0.62, 0), this.bulb, false));
  }

  // ======================================================== THE BODY SCAN
  private buildChart(b: THREE.Group) {
    const g = new THREE.Group(); g.position.set(...SCAN_C); b.add(g);
    const W = SCAN_W, H = SCAN_H, fy = -SCAN_C[1], top = H / 2, B = new Batch(0.12), wood = IT_PAL.easel;
    B.add(put(rbox(W + 0.08, H + 0.08, 0.03, 0.015), 0, 0, -0.02), "#7a5236", "paint");                    // the backing board
    // the front legs stand OUTSIDE the paper's sides (never across the drawing), joined by a top rail behind the board
    for (const s of [-1, 1]) B.add(rod3([s * 0.545, top + 0.1, -0.045], [s * 0.66, fy + 0.02, 0.16], 0.024, 10), wood, "paint");
    B.add(rod3([-0.55, top + 0.06, -0.05], [0.55, top + 0.06, -0.05], 0.02, 10), wood, "paint");
    B.add(rod3([0, top + 0.06, -0.07], [0, fy + 0.02, -0.5], 0.022, 10), wood, "paint");                      // the back leg
    B.add(put(rbox(W + 0.18, 0.045, 0.11, 0.015), 0, -H / 2 - 0.035, 0.03), wood, "paint");                  // the ledge
    B.add(rod3([-0.6, -H / 2 - 0.42, 0.1], [0.6, -H / 2 - 0.42, 0.1], 0.018, 10), wood, "paint");         // the cross bar
    B.add(put(rbox(0.26, 0.06, 0.05, 0.015), 0, top + 0.02, 0.0), IT_PAL.hqTrim, "brass");                    // the top clip
    for (const s of [-1, 1]) B.add(sph(0.03, s * 0.66, fy + 0.03, 0.16, 1, 0.6, 1), "#4a3424", "rubber");
    B.build(g);
    // the paper + the stamps shudder together (the easel stays planted)
    const pg = new THREE.Group(); g.add(pg); this.chart = pg;
    this.paperMat = texMat(chartTex(), 0.1) as THREE.MeshPhongMaterial;
    const pm = mk(new THREE.PlaneGeometry(W, H), this.paperMat, false); pm.position.z = 0.002; pg.add(pm);
    (["bug", "rash", "nothing"] as const).forEach((k, i) => {
      const [x, y, w, rot] = CHART_STAMPS[k], txt = k === "bug" ? "NO BUG" : k === "rash" ? "NO RASH" : "NOTHING";
      const m = fxCard(w, w * 0.39, stampTex(k, txt), { order: 6 + i }); m.position.set(x, y, 0.01 + 0.003 * i); m.rotation.z = rot; m.visible = false; pg.add(m);
      this.stamps.push({ m, k });
    });
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place !== "brain") return;
    // ---- THE MONITOR ----
    const M = monitorAt(id, t), qOn = Math.round(M.on * 12) / 12, qPh = Math.round(M.ph * 4) / 4, qZ = Math.round(M.zoom * 16) / 16;
    this.screen.set(`${qOn}|${qPh}|${qZ}|${M.paused}`, (g) => drawReplay(g, qOn, qPh, qZ, M.paused));
    this.screenMat.color.setScalar(0.25 + 0.8 * M.glow);
    // ---- THE SWITCHBOARD ----
    const Bd = boardAt(id, t), dimK = 1 - 0.78 * Bd.dim, pulse = Bd.alarm;
    const lit = new THREE.Color(1.5, 0.86, 0.4), off = new THREE.Color(0.56, 0.54, 0.5), ember = new THREE.Color(0.42, 0.16, 0.08), c = new THREE.Color();
    this.panelMats.forEach((m, j) => {
      const k = clamp01(Bd.lit - j);
      c.copy(off).lerp(lit, k).multiplyScalar(1 + 0.22 * pulse * k);
      if (Bd.dim > 0) c.lerp(k > 0.5 ? ember : off.clone().multiplyScalar(0.35), Bd.dim);
      m.color.copy(c);
      const fl = wob(f, BOARD_F[j], 1, 5) * (1 - Bd.dim);
      this.flashes[j].visible = fl > 0.02; (this.flashes[j].material as THREE.MeshBasicMaterial).color.setScalar(1.3 * fl);
    });
    // ONE HERO LABEL per beat: "ITCH" lights ON 349 (dim before); "SCRATCH!" stays receded until the lever frenzy (384-440), then "ITCH"
    // steps back a little while "SCRATCH!" is the hero
    const lab = Bd.label, hero = clamp01((f - 376) / 8) * (1 - 0.4 * clamp01((f - 445) / 8));
    this.headerMat.color.setScalar((0.44 + 0.6 * lab + 0.08 * pulse) * (1 - 0.18 * hero) * dimK);
    this.headerGlow.visible = lab > 0.01; (this.headerGlow.material as THREE.MeshBasicMaterial).color.setScalar(lab * (1.0 + 0.35 * pulse) * (1 - 0.35 * hero) * dimK);
    this.bulbMat.color.set("#ffd890").multiplyScalar((0.22 + 1.3 * lab + 0.35 * pulse) * (1 - 0.3 * hero) * dimK);
    this.plateMat.color.setScalar(0.58 + 0.42 * hero); this.plateMat.emissive.setScalar(0.1 + 0.3 * hero);
    this.halo.visible = pulse > 0.01; (this.halo.material as THREE.MeshBasicMaterial).color.setScalar(1.1 * pulse);
    // ---- THE LEVERS ----
    const Lv = leverAt(id, t);
    [0, 2].forEach((i, j) => {
      const y = PULL_Y0 - PULL_D * Lv.pull[i], hg = this.levers[2 * j], rg = this.levers[2 * j + 1];
      hg.position.y = y; rg.position.y = y + 0.07; rg.scale.y = Math.max(0.01, PULL_RAIL - 0.05 - (y + 0.07));
    });
    this.leverLamps.forEach((m, i) => m.color.set("#5a1a1a").lerp(new THREE.Color(2.2, 0.35, 0.25), clamp01(Lv.pull[i] * 1.6)));
    this.stamp.visible = f < 460;
    // ---- THE LAMP ----
    const Lh = lampHeadAt(id, t), Pv = new THREE.Vector3(...LAMP_PIVOT).add(new THREE.Vector3(...BRAIN)), Hn = new THREE.Vector3(...Lh.hinge);
    const dir = Hn.clone().sub(Pv), len = dir.length();
    this.armMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.normalize()); this.armMesh.scale.set(1, len, 1);
    this.head.position.set(Hn.x - BRAIN[0], Hn.y - BRAIN[1], Hn.z - BRAIN[2]);
    this.head.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(...Lh.aim));
    this.bulb.color.set("#b8b0a0").lerp(new THREE.Color(3.2, 2.9, 2.3), Lh.on);
    this.domeIn.color.set("#5a5448").lerp(new THREE.Color(1.6, 1.38, 1.0), Lh.on);
    // ---- THE BODY SCAN ----
    const Sc = scanAt(id, t), litK = Sc.lit;
    this.paperMat.color.setScalar(0.42 + 0.58 * litK); this.paperMat.emissive.setScalar(0.06 + 0.36 * litK);
    let sh = 0;
    for (const k of ["bug", "rash", "nothing"] as const) { const d = f - STAMP_F[k]; if (d >= 0) sh += Math.sin(d * 1.4) * Math.exp(-d / 4) * (k === "nothing" ? 0.016 : 0.01); }
    this.chart.rotation.z = sh; this.chart.position.y = -Math.abs(sh) * 0.4;
    // ONE HERO LABEL per beat: when "NOTHING" slams, the earlier stamps fade back to a faint imprint
    const back = 1 - 0.72 * clamp01((f - (STAMP_F.nothing - 3)) / 5);
    for (const S of this.stamps) {
      const s = Sc[S.k], a = clamp01((f - (STAMP_F[S.k] - 3)) / 3) * (S.k === "nothing" ? 1 : back);
      S.m.visible = s > 0.01 && a > 0.01; S.m.scale.setScalar(Math.max(0.01, s));
      const mat = S.m.material as THREE.MeshBasicMaterial; mat.transparent = true; mat.opacity = a; mat.color.setScalar(0.9 * (0.55 + 0.45 * litK));
    }
  }
}
