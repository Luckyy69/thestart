// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Upside Down", pure functions of (id, t) keyed off story screenAt /
// buttonAt / lampAt / daysAt / hatStandAt / flipAxis. BUILT (agent b). The spec:
//   THE EYE CINEMA (shot 2, local to EYE):
//   THE LENS WINDOW (LENSWIN_C, LENSWIN_R; the brief's ownership table gives the ring + glass + view to b): a CHUNKY BRASS RING (centre-line
//     radius LENSWIN_R + 0.06, tube 0.075, 16 rivets, a darker inner lip) on the front wall's opening (a's), a warm glass disc showing THE PARK
//     upright + softly blurred + bright (it is THE light source; lightfx puts the feathered glow in the room), a white highlight crescent. THE
//     LENS WIPE's ring (ov_lens) lands exactly on this ring at 88 (ov_lens projects WIN_RING_R through camBase(2, 88)).
//   THE BIG CURVED SCREEN + ITS PICTURE (SCREEN_C, SCREEN_W x SCREEN_H, edges bowed toward the room with SCREEN_CURVE_R; screenAt): a cream
//     screen in a gold frame, and ON it THE PARK PICTURE (body_udtex parkCanvas: lilac -> peach sky, the low sun disc, the big round tree with
//     a brown trunk, far hills, the lawn, two birds; NO BEAN) that fades up 92-104 (screenAt.on) and SPINS about the screen centre by
//     screenAt.rot, CLIPPED to the screen (a DynTex redrawn when the quantised rotation changes), + a happy brighten (screenAt.glow).
//   THE "LENS" PLATE: glyph-style plate "LENS" (cream + plum capitals, a sunny rim) sitting on two short brass brackets under THE LENS WINDOW;
//     POPS IN after the camera lands, SETTLED ON 88 (settleAt(f, 88)). Layout change (TELL THE LEAD): LENS_PL_W x LENS_PL_H 1.0 x 0.38 at
//     y LENS_PL_Y 0.79 (story: 0.9 x 0.34 at 0.86: its top would hit the brass ring), caps 0.23 m (~7 % in C2lens).
//   BRAINY's CONTROL DESK (DESK_C, DESK_W x DESK_D, top DESK_H): a chunky rounded teal desk (brass trim, a darker plinth, an inset front
//     panel), THE "FLIP" PLATE on its front (FLIP_PL_W x FLIP_PL_H 0.7 x 0.28 at FLIP_PLATE_C (story 0.62 x 0.24): caps 0.17 m, ~8 % in
//     C2desk; there from the start), two little wordless dials either side of it (ticking needles), THE BIG FLIP BUTTON (a fat glossy red
//     dome on a brass collar at FLIP_BTN_C: buttonAt.press squashes it, buttonAt.glow lights it; its top == buttonBodyAt.top), a little
//     TWIN-REEL machine at the desk's left end (REEL_X0 / REEL_X1, kept low: reel tops ~0.96 m so Brainy's wave stays clear; round reels
//     spinning, no film loops).
//   THE STUDY (shot 3, local to STUDY):
//   THE GAS CHANDELIER (CHANDELIER_C; lampAt): a brass gasolier on a short stem with two knops from a ceiling cup, a brass body + drop finial,
//     5 curved arms, brass cups, frosted TULIP shades (glowing with the flames: cool blue pilot -> warm), small teardrop flames peeking out of
//     the shades (blue pilot 0.15 -> FLARE ON 249 -> warm with flutter).
//   THE UPRIGHT THINGS (one root-level group, matrix = uprightMatrix(id, t, STUDY)): THE GOGGLE PEDESTAL (turned mahogany column, brass top,
//     plum velvet cushion with gold tassels: top ~1.035 = gogglePt), THE TEA TABLE (a round tripod table, top EXACTLY at TEA_TABLE_H = teaPt,
//     a lace doily), THE HAT STAND (bentwood: four curved feet, a pole, four curled hooks, a BOWLER on the crown; rocks about its foot away
//     from him by hatStandAt.wobble), THE CALENDAR EASEL (a brass A-frame easel, a ledge, the tear-off pad: DAY 1 from 249; the top page curls
//     up over the 2 frames before each DAY_FLIPS frame and the torn page flies UP + screen-RIGHT, away from him, shrinking out within 8 frames;
//     "DAY 8" SETTLED from 416). Calendar glyphs are BIG (numeral cap 0.26 m).
// Rules: nothing pops (scale / ease in); the ONLY words: "LENS", "FLIP", "DAY 1" .. "DAY 8"; nothing in the watermark corner; nothing over
// faces; nothing stick- or knob-shaped near anyone's belly / hips; no levers; no pipes / hoses / tubes / cables; never an eyeball.
import * as THREE from "three";
import {
  SHOTS, PARK, EYE, STUDY, V3, Place, UD_PAL, SCREEN_C, SCREEN_W, SCREEN_H, SCREEN_CURVE_R, DESK_C, DESK_W, DESK_D,
  DESK_H, FLIP_BTN_C, FLIP_BTN_R, FLIP_PLATE_C, REELS_C, CHANDELIER_C, ST_CEIL, GOGGLE_STAND_C, GOGGLE_STAND_H,
  TEA_TABLE_C, TEA_TABLE_H, HATSTAND_C, HATSTAND_H, CAL_EASEL_C, CAL_C, CAL_W, CAL_H, FPS, LENSWIN_C, LENSWIN_R, EY_FRONT_Z, DAY_FLIPS,
  screenAt, buttonAt, lampAt, daysAt, hatStandAt, settleAt, flipAxis, smooth, clamp01,
} from "./story";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { Batch, tmat, cylY, cylZ, sph, torusZ, sweep, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { DynTex, drawScreen, windowViewTex, glassHiTex, plateTex, drawCalPageUD, reelTex, doilyTex, drawMiniDial } from "./body_udtex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- local layout (metres; see the header) ----------------
/** THE LENS WINDOW's brass ring: centre-line radius + tube radius + its plane (local z) */
export const WIN_RING_R = LENSWIN_R + 0.06, WIN_RING_T = 0.075, WIN_RING_Z = EY_FRONT_Z - 0.07;
export const LENS_PL_W = 1.0, LENS_PL_H = 0.38, LENS_PL_Y = 0.79, LENS_PL_Z = EY_FRONT_Z - 0.05;
export const FLIP_PL_W = 0.7, FLIP_PL_H = 0.28;
const REEL_R = 0.052, REEL_X0 = 0.47, REEL_X1 = 0.595, REEL_Y = DESK_H + 0.105, REEL_Z = REELS_C[2];
const DIAL_R = 0.075, DIAL_Y = 0.52;
const SHADE_Y = CHANDELIER_C[1] - 0.14, ARM_R = 0.36;
const CAL_LIFT = 1.55, CAL_TOP = CAL_C[1] + CAL_H / 2;

// ---------------- CONTRACTS (world metres) ----------------
/** THE SCREEN: C (world centre), w, h, + screenAt (rot / on / glow) (lightfx: its glow; cast: nothing) */
export const screenBodyAt = (id: number, t: number) => ({ ...screenAt(id, t), C: at(EYE, ...SCREEN_C), w: SCREEN_W, h: SCREEN_H });
/** THE FLIP BUTTON: top (world: where Brainy's palm lands; follows the press), + buttonAt */
export const buttonBodyAt = (id: number, t: number) => { const B = buttonAt(id, t); return { ...B, top: at(EYE, FLIP_BTN_C[0], FLIP_BTN_C[1] + FLIP_BTN_R * (0.6 - 0.35 * B.press), FLIP_BTN_C[2]) }; };
/** THE GAS CHANDELIER: flames (world: the flame ring centre), + lampAt (lightfx centres its bloom here) */
export const lampBodyAt = (id: number, t: number) => ({ ...lampAt(id, t), flames: at(STUDY, CHANDELIER_C[0], CHANDELIER_C[1] - 0.12, CHANDELIER_C[2]) });
/** an UPRIGHT GROUP's matrix at (id, t): T(o) R(u, a) T(-o) T(origin) (story flipAxis: the camera's roll axis). Use it (matrixAutoUpdate =
 *  false) for every upright thing (the pedestal, the tea table, the hat stand, the calendar easel; props: BEAN's turf tuft). */
const _m = new THREE.Matrix4(), _r = new THREE.Matrix4(), _u = new THREE.Vector3();
export const uprightMatrix = (id: number, t: number, origin: V3, out: THREE.Matrix4) => {
  const A = flipAxis(id, t);
  out.makeTranslation(A.o[0], A.o[1], A.o[2]);
  out.multiply(_r.makeRotationAxis(_u.set(A.u[0], A.u[1], A.u[2]), A.a));
  out.multiply(_m.makeTranslation(origin[0] - A.o[0], origin[1] - A.o[1], origin[2] - A.o[2]));
  return out;
};

// ---------------- helpers ----------------
const basic = (map: THREE.Texture | null, c: number, o: { transparent?: boolean; alphaTest?: number; side?: THREE.Side } = {}) => new THREE.MeshBasicMaterial({
  map, color: new THREE.Color(c, c, c), fog: false, transparent: !!o.transparent, depthWrite: !o.transparent, alphaTest: o.alphaTest ?? 0, side: o.side ?? THREE.FrontSide,
});
const phong = (hex: string, o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: hex, ...o }));
const lathe = (pts: [number, number][], seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
const ring = (r: number, n = 8): [number, number][] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r] as [number, number]);
/** the screen's bow: how far (toward the room, +z) the screen surface sits at x (edges forward) */
const bow = (x: number) => SCREEN_CURVE_R - Math.sqrt(Math.max(0, SCREEN_CURVE_R * SCREEN_CURVE_R - x * x));
const SCR_PX = 1024, SCR_PY = Math.round((SCR_PX * SCREEN_H) / SCREEN_W);

type Page = { m: THREE.Mesh; tex: DynTex };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), eye: new THREE.Group(), study: new THREE.Group() };
  // eye
  private scrTex = new DynTex(SCR_PX, SCR_PY); private lensPlate = new THREE.Group();
  private btn!: THREE.Mesh; private btnMat!: THREE.MeshPhongMaterial; private reels: THREE.Mesh[] = []; private dials: { tex: DynTex; i: number }[] = [];
  // study
  private flames: THREE.Mesh[] = []; private flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.8, 0.4), fog: false }); private shadeMat!: THREE.MeshPhongMaterial;
  private upright = new THREE.Group(); private hatStand = new THREE.Group();
  private calTop!: Page; private calNext!: Page; private calPivot = new THREE.Group(); private calFall: Page[] = [];
  constructor() {
    const p = this.groups.park, e = this.groups.eye, s = this.groups.study;
    this.root.add(p, e, s); p.position.set(...PARK); e.position.set(...EYE); s.position.set(...STUDY);
    this.buildWindow(e);
    this.buildLensPlate(e);
    this.buildScreen(e);
    this.buildDesk(e);
    this.buildChandelier(s);
    this.upright.matrixAutoUpdate = false; this.root.add(this.upright);
    this.buildPedestal(this.upright);
    this.buildTeaTable(this.upright);
    this.buildHatStand(this.upright);
    this.buildCalendar(this.upright);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE LENS WINDOW =======================
  private buildWindow(e: THREE.Group) {
    const [wx, wy] = LENSWIN_C, B = new Batch(0.32);
    B.add(torusZ(WIN_RING_R, WIN_RING_T, wx, wy, WIN_RING_Z, 72, 16), UD_PAL.brass, "brass");
    B.add(torusZ(LENSWIN_R + 0.005, 0.03, wx, wy, WIN_RING_Z + 0.04, 72, 10), UD_PAL.brassDk, "brass");
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.1; B.add(sph(0.024, wx + Math.cos(a) * WIN_RING_R, wy + Math.sin(a) * WIN_RING_R, WIN_RING_Z - WIN_RING_T * 0.92, 1, 1, 0.6, 10), UD_PAL.goldDk, "brass"); }
    B.build(e, false);
    const view = new THREE.Mesh(new THREE.CircleGeometry(LENSWIN_R + 0.02, 64).rotateY(Math.PI), basic(windowViewTex(), 1.0));
    view.position.set(wx, wy, EY_FRONT_Z - 0.02); view.layers.set(NOINK); e.add(view);
    const hi = new THREE.Mesh(new THREE.CircleGeometry(LENSWIN_R, 64).rotateY(Math.PI), basic(glassHiTex(), 1, { transparent: true }));
    hi.position.set(wx, wy, EY_FRONT_Z - 0.04); hi.layers.set(NOINK); hi.renderOrder = 5; e.add(hi);
  }

  // ======================= "LENS" =======================
  private buildLensPlate(e: THREE.Group) {
    const g = this.lensPlate; g.position.set(LENSWIN_C[0], LENS_PL_Y, LENS_PL_Z); g.rotation.y = Math.PI; e.add(g);
    const W = 1024, H = Math.round((W * LENS_PL_H) / LENS_PL_W);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(LENS_PL_W, LENS_PL_H), tmat(plateTex("LENS", W, H, 0.62), "paint", 0.32, { alphaTest: 0.5 }));
    pl.position.z = 0.016; g.add(pl);
    const B = new Batch(0.3);
    B.add(rbox(LENS_PL_W * 0.97, LENS_PL_H * 0.95, 0.03, 0.03), UD_PAL.goldDk, "paint");
    B.build(g, false);
    // the two short brass brackets (wall -> under the plate), world-fixed
    const Bk = new Batch(0.3), yb = LENS_PL_Y - LENS_PL_H / 2 - 0.02;
    for (const sx of [-0.32, 0.32]) {
      Bk.add(cylZ(0.06, 0.02, sx, yb + 0.03, EY_FRONT_Z - 0.01, 18), UD_PAL.brassDk, "brass");
      Bk.add(rbox(0.07, 0.03, 0.11, 0.01).translate(sx, yb, EY_FRONT_Z - 0.06), UD_PAL.brass, "brass");
      Bk.add(sph(0.022, sx, yb, EY_FRONT_Z - 0.115, 1, 1, 1, 10), UD_PAL.brass, "brass");
    }
    Bk.build(e, false);
  }

  // ======================= THE CURVED SCREEN =======================
  private buildScreen(e: THREE.Group) {
    const [sx, sy, sz] = SCREEN_C, hw = SCREEN_W / 2, hh = SCREEN_H / 2;
    const geo = new THREE.PlaneGeometry(SCREEN_W, SCREEN_H, 40, 1), pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, bow(pos.getX(i)));
    geo.computeVertexNormals();
    const scr = new THREE.Mesh(geo, basic(this.scrTex.tex, 0.96)); scr.position.set(sx, sy, sz); e.add(scr);
    this.scrTex.draw("init", (g) => drawScreen(g, SCR_PX, SCR_PY, 0, 0, 0));
    // the gold frame: curved top + bottom bars (swept), straight sides, brass corner balls, a dark back panel
    const B = new Batch(0.3), ext = 0.13, prof: [number, number][] = [[0.04, 0.065], [-0.03, 0.065], [-0.04, 0.05], [-0.04, -0.05], [-0.03, -0.065], [0.04, -0.065], [0.05, -0.05], [0.05, 0.05]];
    for (const ys of [1, -1]) {
      const pts: V3[] = [];
      for (let i = 0; i <= 24; i++) { const x = -hw - ext + ((2 * hw + 2 * ext) * i) / 24; pts.push([sx + x, sy + ys * (hh + 0.06), sz + bow(Math.min(hw + 0.02, Math.abs(x))) + 0.01]); }
      B.add(sweep(curve(pts), 48, prof, true), UD_PAL.screenFrame, "gloss");
    }
    for (const xs of [1, -1]) {
      B.add(rbox(0.11, SCREEN_H + 0.26, 0.09, 0.03).translate(sx + xs * (hw + 0.06), sy, sz + bow(hw) + 0.01), UD_PAL.screenFrame, "gloss");
      for (const ys of [1, -1]) B.add(sph(0.06, sx + xs * (hw + 0.06), sy + ys * (hh + 0.06), sz + bow(hw) + 0.05, 1, 1, 0.8, 14), UD_PAL.brass, "brass");
    }
    B.add(rbox(SCREEN_W + 0.3, SCREEN_H + 0.3, 0.04, 0.02).translate(sx, sy, sz - 0.04), UD_PAL.velvetDk, "matte");
    B.build(e, false);
  }

  // ======================= BRAINY's DESK + THE FLIP BUTTON + "FLIP" + the reels =======================
  private buildDesk(e: THREE.Group) {
    const [dx, , dz] = DESK_C, w = DESK_W, d = DESK_D, top = DESK_H, front = dz + d / 2, B = new Batch(0.32);
    B.add(rbox(w, top - 0.1, d, 0.08).translate(dx, 0.06 + (top - 0.1) / 2, dz), UD_PAL.desk, "gloss");
    B.add(rbox(w - 0.06, 0.08, d - 0.04, 0.03).translate(dx, 0.04, dz), UD_PAL.deskDk, "paint");                      // plinth
    B.add(rbox(w + 0.07, 0.055, d + 0.07, 0.022).translate(dx, top - 0.0275, dz), UD_PAL.deskDk, "gloss");            // the top slab
    B.add(rbox(w + 0.08, 0.02, d + 0.08, 0.009).translate(dx, top - 0.062, dz), UD_PAL.brass, "brass");               // brass trim
    B.add(rbox(w * 0.9, 0.46, 0.02, 0.02).translate(dx, 0.45, front + 0.002), UD_PAL.deskDk, "paint");                // inset front panel
    // the two little dial bezels
    const dialX = [dx - w / 2 + 0.115, dx + w / 2 - 0.115];
    for (const x of dialX) B.add(torusZ(DIAL_R + 0.005, 0.013, x, DIAL_Y, front + 0.02, 32, 8), UD_PAL.brass, "brass");
    // the button's brass collar + a dark red base ring
    const [bx, by, bz] = FLIP_BTN_C;
    B.add(cylY(0.145, 0.05, bx, by - 0.025, bz, 36, 0.13), UD_PAL.brass, "brass");
    // the twin-reel machine: a low plum box + a back plate + axle hubs
    const rx = (REEL_X0 + REEL_X1) / 2;
    B.add(rbox(0.26, 0.05, 0.18, 0.02).translate(rx, top + 0.025, REEL_Z), "#5a3a6a", "gloss");
    B.add(rbox(0.26, 0.1, 0.03, 0.012).translate(rx, top + 0.08, REEL_Z - 0.04), "#4a2e5a", "gloss");
    for (const x of [REEL_X0, REEL_X1]) B.add(cylZ(0.016, 0.05, x, REEL_Y, REEL_Z - 0.01, 12), UD_PAL.brass, "brass");
    B.build(e);
    // "FLIP" (there from the start)
    const W = 1024, H = Math.round((W * FLIP_PL_H) / FLIP_PL_W);
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(FLIP_PL_W, FLIP_PL_H), tmat(plateTex("FLIP", W, H, 0.62), "paint", 0.32, { alphaTest: 0.5 }));
    fp.position.set(FLIP_PLATE_C[0], FLIP_PLATE_C[1], front + 0.016); e.add(fp);
    // the dials
    dialX.forEach((x, i) => {
      const tex = new DynTex(128, 128), m = new THREE.Mesh(new THREE.CircleGeometry(DIAL_R, 32), tmat(tex.tex, "gloss", 0.35));
      m.position.set(x, DIAL_Y, front + 0.014); e.add(m); this.dials.push({ tex, i });
    });
    // THE BIG FLIP BUTTON: a hemisphere dome (scaled per frame: top = by + R * (0.6 - 0.35 press))
    this.btnMat = phong(UD_PAL.button, { specular: new THREE.Color(0.9, 0.9, 0.9), shininess: 90, emissive: new THREE.Color(0, 0, 0) });
    this.btn = new THREE.Mesh(new THREE.SphereGeometry(FLIP_BTN_R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), this.btnMat);
    this.btn.position.set(bx, by, bz); this.btn.castShadow = true; e.add(this.btn);
    // the reels (round faces, spinning)
    const rt = reelTex();
    for (const x of [REEL_X0, REEL_X1]) {
      const m = new THREE.Mesh(new THREE.CircleGeometry(REEL_R, 40), tmat(rt, "gloss", 0.3, { alphaTest: 0.5, side: THREE.DoubleSide }));
      m.position.set(x, REEL_Y, REEL_Z + 0.018); e.add(m); this.reels.push(m);
    }
  }
  private updateEye(id: number, f: number) {
    const t = f / FPS, Sc = screenAt(id, t);
    const rq = Math.round(Sc.rot * 250) / 250, oq = Math.round(Sc.on * 50) / 50, gq = Math.round(Sc.glow * 50) / 50;
    this.scrTex.draw(`${rq}|${oq}|${gq}`, (g) => drawScreen(g, SCR_PX, SCR_PY, rq, oq, gq));
    const L = settleAt(f, 88); this.lensPlate.visible = L > 0.002; this.lensPlate.scale.setScalar(Math.max(0.002, L));
    const Bt = buttonAt(id, t), p = Bt.press;
    this.btn.scale.set(1 + 0.14 * p, 0.6 - 0.35 * p, 1 + 0.14 * p);
    this.btnMat.emissive.setRGB(0.12 + 0.75 * Bt.glow, 0.02 + 0.12 * Bt.glow, 0.02 + 0.08 * Bt.glow);
    this.reels.forEach((m, i) => { m.rotation.z = -f * (0.07 + 0.012 * i) - i; });
    this.dials.forEach(({ tex, i }) => {
      const a = Math.PI * 1.25 + 0.45 * i + 0.22 * Math.sin(Math.floor(f / 7) * 1.7 + i * 2.1) + (id === 2 ? 0.5 * Bt.glow : 0);
      const aq = Math.round(a * 40) / 40;
      tex.draw(`${aq}`, (g) => drawMiniDial(g, 128, aq));
    });
  }

  // ======================= THE GAS CHANDELIER =======================
  private buildChandelier(s: THREE.Group) {
    const [cx, cy, cz] = CHANDELIER_C, B = new Batch(0.32);
    B.add(cylY(0.11, 0.05, cx, ST_CEIL - 0.025, cz, 28, 0.06), UD_PAL.brass, "brass");                                 // ceiling cup
    B.add(cylY(0.022, ST_CEIL - cy - 0.08, cx, (ST_CEIL + cy + 0.08) / 2, cz, 14), UD_PAL.brass, "brass");              // the short stem
    for (const y of [cy + 0.3, cy + 0.16]) B.add(sph(0.045, cx, y, cz, 1, 0.8, 1, 16), UD_PAL.brassDk, "brass");        // knops
    B.add(sph(0.095, cx, cy, cz, 1, 1.1, 1, 22), UD_PAL.brass, "brass");                                               // the body
    B.add(sph(0.05, cx, cy - 0.13, cz, 1, 1.2, 1, 14), UD_PAL.brassDk, "brass");                                       // drop finial
    B.add(sph(0.025, cx, cy - 0.2, cz, 1, 1, 1, 10), UD_PAL.brass, "brass");
    const shadeG = lathe([[0.018, 0], [0.045, 0.015], [0.066, 0.055], [0.068, 0.1], [0.062, 0.125], [0.074, 0.15], [0.07, 0.152], [0.056, 0.128], [0.06, 0.1], [0.058, 0.055], [0.04, 0.02], [0.016, 0.01]], 24);
    this.shadeMat = phong(UD_PAL.shade, { emissive: new THREE.Color(0.2, 0.2, 0.3), shininess: 40, specular: new THREE.Color(0.3, 0.3, 0.3), side: THREE.DoubleSide });
    const fg = new THREE.SphereGeometry(0.02, 12, 10); fg.scale(1, 2.1, 1);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3, ca = Math.cos(a), sa = Math.sin(a), P = (r: number, y: number): V3 => [cx + ca * r, y, cz + sa * r];
      B.add(sweep(curve([P(0.06, cy - 0.02), P(0.18, cy - 0.11), P(0.3, cy - 0.17), P(ARM_R - 0.01, SHADE_Y - 0.06), P(ARM_R, SHADE_Y - 0.03)]), 24, ring(0.016), true), UD_PAL.brass, "brass");
      const [ex, , ez] = P(ARM_R, 0);
      B.add(cylY(0.038, 0.025, ex, SHADE_Y - 0.012, ez, 18, 0.03), UD_PAL.brassDk, "brass");                            // the cup
      const sh = new THREE.Mesh(shadeG, this.shadeMat); sh.position.set(ex, SHADE_Y, ez); sh.castShadow = false; s.add(sh);
      const fl = new THREE.Mesh(fg, this.flameMat); fl.position.set(ex, SHADE_Y + 0.13, ez); fl.layers.set(NOINK); fl.castShadow = false; s.add(fl); this.flames.push(fl);
    }
    B.build(s, false);
  }
  private updateLamp(id: number, f: number) {
    const L = lampAt(id, f / FPS), k = clamp01((L.flare - 0.15) / 0.85), fl = L.flare;
    const c = new THREE.Color(0.45, 0.65, 1.5).lerp(new THREE.Color(1.6, 1.15, 0.55), k).multiplyScalar(0.75 + 0.35 * fl + 0.05 * L.flutter);
    this.flameMat.color.copy(c);
    this.flames.forEach((m, i) => { const s = 0.6 + 1.0 * Math.min(1.25, fl); /* (fix B9) bigger flames once lit */ m.scale.set(s, s * (1 + 0.07 * Math.sin(f * 0.6 + i * 1.9) + 0.04 * L.flutter), s); });
    this.shadeMat.emissive.copy(new THREE.Color(0.14, 0.18, 0.34).lerp(new THREE.Color(1.0, 0.7, 0.3), k)).multiplyScalar(0.6 + 0.55 * fl + 0.03 * L.flutter);   // (fix B9) warmer, brighter shades once lit
  }

  // ======================= THE UPRIGHT THINGS (STUDY-local coords; the group's matrix is set per frame) =======================
  private buildPedestal(u: THREE.Group) {
    const [px, , pz] = GOGGLE_STAND_C, B = new Batch(0.3), H = GOGGLE_STAND_H;
    const col = lathe([[0, 0], [0.19, 0], [0.2, 0.025], [0.17, 0.05], [0.09, 0.08], [0.06, 0.14], [0.042, 0.3], [0.065, 0.42], [0.07, 0.46], [0.045, 0.56], [0.038, 0.8], [0.06, 0.88], [0.09, H - 0.06], [0, H - 0.06]], 28);
    B.add(col.translate(px, 0, pz), UD_PAL.pedestal, "gloss");
    B.add(cylY(0.17, 0.03, px, H - 0.045, pz, 32), UD_PAL.brass, "brass");                                            // brass top (to H - 0.03)
    B.add(rbox(0.3, 0.065, 0.25, 0.028).translate(px, H + 0.0025, pz), UD_PAL.velvetCushion, "matte");                 // the cushion (top ~1.035)
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.add(sph(0.018, px + x * 0.14, H - 0.005, pz + z * 0.115, 1, 1.3, 1, 10), UD_PAL.gold, "brass");
    B.build(u);
  }
  private buildTeaTable(u: THREE.Group) {
    const [tx, , tz] = TEA_TABLE_C, B = new Batch(0.3), H = TEA_TABLE_H;
    B.add(cylY(0.28, 0.035, tx, H - 0.0175, tz, 40), UD_PAL.wood, "gloss");
    B.add(cylY(0.25, 0.03, tx, H - 0.05, tz, 32), UD_PAL.woodDk, "paint");
    B.add(lathe([[0, 0.14], [0.05, 0.14], [0.06, 0.2], [0.035, 0.32], [0.05, 0.5], [0.032, 0.62], [0.03, 0.85], [0.05, H - 0.065], [0, H - 0.065]], 20).translate(tx, 0, tz), UD_PAL.wood, "gloss");
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5, P = (r: number, y: number): V3 => [tx + Math.cos(a) * r, y, tz + Math.sin(a) * r];
      B.add(sweep(curve([P(0.03, 0.2), P(0.12, 0.13), P(0.22, 0.05), P(0.27, 0.025)]), 16, ring(0.022), true), UD_PAL.wood, "gloss");
      const [fx, , fz] = P(0.275, 0); B.add(sph(0.028, fx, 0.025, fz, 1, 0.8, 1, 10), UD_PAL.woodDk, "paint");
    }
    B.build(u);
    const doily = new THREE.Mesh(new THREE.CircleGeometry(0.22, 40).rotateX(-Math.PI / 2), tmat(doilyTex(), "matte", 0.25, { alphaTest: 0.5 }));
    doily.position.set(tx, H + 0.002, tz); doily.receiveShadow = true; u.add(doily);
  }
  private buildHatStand(u: THREE.Group) {
    const g = this.hatStand; g.position.set(...HATSTAND_C); u.add(g);
    const B = new Batch(0.3), H = HATSTAND_H;
    B.add(cylY(0.024, H - 0.12, 0, 0.12 + (H - 0.12) / 2, 0, 14, 0.02), UD_PAL.hatStand, "gloss");
    B.add(sph(0.045, 0, 0.16, 0, 1, 1.2, 1, 14), UD_PAL.hatStand, "gloss");
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4, P = (r: number, y: number): V3 => [Math.cos(a) * r, y, Math.sin(a) * r];
      B.add(sweep(curve([P(0.02, 0.2), P(0.12, 0.12), P(0.24, 0.04), P(0.3, 0.025)]), 16, ring(0.018), true), UD_PAL.hatStand, "gloss");
      const [fx, , fz] = P(0.305, 0); B.add(sph(0.026, fx, 0.026, fz, 1, 0.8, 1, 10), UD_PAL.woodDk, "paint");
      // a curled hook near the top (short, round, ends in a ball)
      const Q = (r: number, y: number): V3 => [Math.cos(a + 0.4) * r, y, Math.sin(a + 0.4) * r];
      B.add(sweep(curve([Q(0.02, H - 0.2), Q(0.09, H - 0.2), Q(0.14, H - 0.14), Q(0.13, H - 0.09)]), 14, ring(0.014), true), UD_PAL.hatStand, "gloss");
      const [hx, , hz] = Q(0.13, 0); B.add(sph(0.022, hx, H - 0.085, hz, 1, 1, 1, 10), UD_PAL.brass, "brass");
    }
    // THE BOWLER on the crown (a domed crown + a band + a curled brim)
    const hy = H + 0.005;
    B.add(sph(0.105, 0, hy, 0, 1, 0.78, 1, 24).applyMatrix4(new THREE.Matrix4().makeRotationZ(0.06)), UD_PAL.bowler, "gloss");
    B.add(cylY(0.107, 0.028, 0, hy + 0.012, 0, 28), "#5a1e2a", "paint");
    B.add(cylY(0.16, 0.012, 0, hy - 0.004, 0, 32), UD_PAL.bowler, "gloss");
    B.add(new THREE.TorusGeometry(0.155, 0.014, 8, 32).rotateX(Math.PI / 2).translate(0, hy + 0.004, 0), UD_PAL.bowler, "gloss");
    B.build(g);
  }
  private buildCalendar(u: THREE.Group) {
    const [ex, , ez] = CAL_EASEL_C, [cx, cy, cz] = CAL_C, B = new Batch(0.3), bot = cy - CAL_H / 2;
    // the brass A-frame easel: two front legs, a back leg, a ledge, a top bar + finial
    for (const sx of [-1, 1]) B.add(rod3([ex + sx * 0.25, 0, ez + 0.06], [ex + sx * 0.06, CAL_TOP + 0.12, cz - 0.04], 0.016, 10), UD_PAL.brass, "brass");
    B.add(rod3([ex, 0, ez - 0.42], [ex, CAL_TOP + 0.08, cz - 0.06], 0.014, 10), UD_PAL.brassDk, "brass");
    B.add(rbox(CAL_W + 0.14, 0.03, 0.08, 0.012).translate(cx, bot - 0.015, cz + 0.01), UD_PAL.brass, "brass");
    B.add(sph(0.03, ex, CAL_TOP + 0.14, cz - 0.04, 1, 1, 1, 12), UD_PAL.brass, "brass");
    // the pad: a card backing + a red binding strip
    B.add(rbox(CAL_W + 0.05, CAL_H + 0.07, 0.025, 0.015).translate(cx, cy + 0.005, cz - 0.02), "#a87a50", "paint");
    B.add(rbox(CAL_W + 0.06, 0.06, 0.05, 0.018).translate(cx, CAL_TOP + 0.01, cz + 0.006), UD_PAL.calRed, "gloss");
    B.build(u);
    const mk = (): Page => { const tex = new DynTex(256, 318); const m = new THREE.Mesh(new THREE.PlaneGeometry(CAL_W, CAL_H), tmat(tex.tex, "paint", 0.35, { alphaTest: 0.4, side: THREE.DoubleSide })); return { m, tex }; };
    this.calTop = mk(); this.calNext = mk(); for (let i = 0; i < 4; i++) this.calFall.push(mk());
    this.calNext.m.position.set(cx, cy - 0.01, cz); u.add(this.calNext.m);
    this.calPivot.position.set(cx, CAL_TOP - 0.015, cz + 0.008); u.add(this.calPivot);
    this.calTop.m.position.set(0, -CAL_H / 2 + 0.005, 0); this.calPivot.add(this.calTop.m);
    for (const p of this.calFall) { p.m.visible = false; u.add(p.m); }
  }
  private updateCalendar(id: number, f: number) {
    const D = daysAt(id, f / FPS), day = Math.min(8, D.day), next = Math.min(8, D.next);
    this.calTop.tex.draw(`${day}`, (g) => drawCalPageUD(g, 256, 318, day));
    this.calNext.tex.draw(`${next}`, (g) => drawCalPageUD(g, 256, 318, next));
    this.calNext.m.visible = D.flip > 0;   // (only while a page curls: no stacked numerals on holds)
    this.calPivot.rotation.set(-CAL_LIFT * D.flip, 0, 0.08 * Math.sin(Math.PI * D.flip));
    // the torn pages fly UP + screen-RIGHT (away from him), shrinking + gone within 8 frames
    this.calFall.forEach((p) => { p.m.visible = false; });
    DAY_FLIPS.forEach((x, idx) => {
      const tau = f - x;
      if (id !== 3 || tau < 0 || tau >= 8) return;
      const p = this.calFall[idx % 4], n = idx + 1, u = tau / 8, k = 1 - smooth(u);
      p.tex.draw(`${n}`, (g) => drawCalPageUD(g, 256, 318, n));
      const [cx, , cz] = CAL_C;
      p.m.visible = k > 0.02;
      p.m.position.set(cx + 0.55 * u + 0.1 * u * u, CAL_TOP - 0.02 + 0.45 * u, cz + 0.32 + 0.1 * u);
      p.m.rotation.set(-CAL_LIFT + 0.6 * u, 0.5 * u, -0.9 * u);
      p.m.scale.setScalar(Math.max(0.01, 0.9 * k));
    });
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    this.upright.visible = place === "study";
    if (place === "eye") this.updateEye(id, f);
    if (place === "study") {
      this.updateLamp(id, f);
      uprightMatrix(id, t, STUDY, this.upright.matrix); this.upright.matrixWorldNeedsUpdate = true;
      this.hatStand.rotation.z = 0.1 * hatStandAt(id, t).wobble;
      this.updateCalendar(id, f);
    }
  }
}
