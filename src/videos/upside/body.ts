// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Upside Down", pure functions of (id, t) keyed off story screenAt /
// buttonAt / lampAt / daysAt / hatStandAt / flipAxis. LEAD PLACEHOLDER (boxes + labels). The spec:
//   THE EYE CINEMA (shot 2, local to EYE):
//   THE BIG CURVED SCREEN + ITS PICTURE (SCREEN_C, SCREEN_W x SCREEN_H, bowed toward the room with SCREEN_CURVE_R; screenAt): a warm cream
//     screen surface in a gold frame (the proscenium round it is a's), and ON it THE PARK PICTURE: a bright painted golden-hour park (the same
//     look as the real park: a lawn, the big round tree, a far hill, the low sun disc, a little bird or two; NO BEAN on it: it is what BEAN
//     sees) that fades up 92-104 (screenAt.on) and SPINS about the screen centre by screenAt.rot (0 upright -> PI upside down 110-120 "the lens
//     flips the picture", settled ON 123; back PI -> 0 182-192 with a tiny overshoot, SETTLED ON 194); the picture is CLIPPED to the screen
//     (a canvas texture redrawn when the quantised rotation changes is fine; the corners never poke out of the screen) + a happy brighten when
//     upright again (screenAt.glow). It must read at phone size which way up it is (the sun + the tree's trunk make it obvious).
//   THE "LENS" PLATE (LENS_PLATE_C, LENS_PLATE_W x LENS_PLATE_H): glyph drawPlate "LENS" (cream + plum capitals, a gold rim) on two short brass
//     brackets under THE LENS WINDOW; it POPS IN after the camera lands, SETTLED ON 88 (story settleAt(f, 88): 82-87; no motion ON 88); >= 6 %
//     of the frame height in C2lens.
//   BRAINY's CONTROL DESK (DESK_C, DESK_W x DESK_D, top DESK_H = Brainy's chest): a chunky rounded teal desk (brass trim, a few round wordless
//     dials (glyph drawDial) with gently ticking needles, a little TWIN-REEL machine at REELS_C (two round reels spinning slowly: round shapes,
//     no film strip loops)), its FRONT facing the lens with THE "FLIP" PLATE (FLIP_PLATE_C, glyph drawPlate "FLIP", >= 6 % in C2desk, there
//     from the start: never pops), and on the desk top at FLIP_BTN_C THE BIG FLIP BUTTON (a fat round glossy red dome, FLIP_BTN_R, on a brass
//     collar: buttonAt.press pushes it down ON 182 (a chunky squash), buttonAt.glow lights it). Nothing knob- or stick-shaped near anyone's
//     hips: the button is ON the desk top at chest height, no levers.
//   THE STUDY (shot 3, local to STUDY):
//   THE GAS CHANDELIER (CHANDELIER_C; lampAt): a brass gasolier on a short rigid stem from the ceiling rosette: 5 curved arms, frosted tulip
//     glass shades, small flames inside (emissive): blue pilot flames (lampAt.flare 0.15) -> FLARE ON 249 (warm, a little overshoot at 251) ->
//     steady warm with a gentle flutter (lampAt.flutter, never a strobe). Its bloom + light pool are a's (lightfx). After THE ROLL it is seen
//     sticking UP from the bottom of the frame (world-fixed: nothing to do).
//   THE UPRIGHT THINGS (they stand on the floor before THE ROLL and on the CEILING after it: each is an UPRIGHT GROUP whose matrix is
//     uprightMatrix(id, t, ...) = story flipAxis applied about the camera: on screen they never move when the room rolls):
//     - THE GOGGLE PEDESTAL (GOGGLE_STAND_C): a slim round mahogany pedestal table with a brass top + a plum velvet CUSHION at CHEST height
//       (GOGGLE_STAND_H); the goggles on it are cast's (story gogglePt).
//     - THE TEA TABLE (TEA_TABLE_C): a round tripod side table, top at CHEST height (TEA_TABLE_H), a lace doily; the tea things + the newspaper
//       on it are cast's (story teaPt).
//     - THE HAT STAND (HATSTAND_C, HATSTAND_H): a bentwood hat stand with a BOWLER on its top hook (hatStandAt.wobble rocks it about its foot
//       after the bonk ON 392; the bowler STAYS on; it never falls, never reaches his face).
//     - THE CALENDAR EASEL (CAL_EASEL_C; daysAt): a little brass easel holding a tear-off pad (CAL_C, CAL_W x CAL_H; glyph drawCalPage "DAY n"):
//       DAY 1 from 249; ON each DAY_FLIPS frame the top page curls up + off over 2 frames (daysAt.flip) and flutters away (shrinking, out of
//       frame, never toward his face); "DAY 8" SETTLED ON 417. "DAY n" >= 6 % of the frame height in C3wobble.
// Rules: nothing pops (scale / ease in); text spelled exactly ("LENS", "FLIP", "DAY 1" .. "DAY 8" are the ONLY words you draw); nothing in the
// watermark corner; nothing over faces; nothing stick- or knob-shaped near anyone's belly / hips; no levers; NO pipes / hoses / tubes / cables
// anywhere; never an eyeball.
import * as THREE from "three";
import {
  SHOTS, PARK, EYE, STUDY, V3, Place, UD_PAL, SCREEN_C, SCREEN_W, SCREEN_H, LENS_PLATE_C, LENS_PLATE_W, LENS_PLATE_H, DESK_C, DESK_W, DESK_D,
  DESK_H, FLIP_BTN_C, FLIP_BTN_R, FLIP_PLATE_C, FLIP_PLATE_W, FLIP_PLATE_H, REELS_C, CHANDELIER_C, ST_CEIL, GOGGLE_STAND_C, GOGGLE_STAND_H,
  TEA_TABLE_C, TEA_TABLE_H, HATSTAND_C, HATSTAND_H, CAL_EASEL_C, CAL_C, CAL_W, CAL_H, FPS,
  screenAt, buttonAt, lampAt, daysAt, hatStandAt, settleAt, flipAxis,
} from "./story";
import { phBox, phLabel } from "./sets_ph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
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

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), eye: new THREE.Group(), study: new THREE.Group() };
  private picture: THREE.Mesh; private lensPlate: THREE.Mesh; private btn: THREE.Mesh; private flames: THREE.Mesh;
  private upright: THREE.Group; private hatStand: THREE.Group; private cal: THREE.Mesh[] = [];
  constructor() {
    const p = this.groups.park, e = this.groups.eye, s = this.groups.study;
    this.root.add(p, e, s); p.position.set(...PARK); e.position.set(...EYE); s.position.set(...STUDY);
    // ---- THE EYE CINEMA: the screen + picture, "LENS", the desk + FLIP ----
    phBox(e, UD_PAL.screenFrame, SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 0.04, SCREEN_W + 0.16, SCREEN_H + 0.16, 0.04);
    phBox(e, UD_PAL.screen, SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 0.01, SCREEN_W, SCREEN_H, 0.02);
    this.picture = phLabel(e, "udPic", "PARK PICTURE ^ SUN ^", SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.01, SCREEN_W * 0.62, SCREEN_H * 0.62, UD_PAL.grass, UD_PAL.ink);
    this.lensPlate = phLabel(e, "udLens", "LENS", LENS_PLATE_C[0], LENS_PLATE_C[1], LENS_PLATE_C[2], LENS_PLATE_W, LENS_PLATE_H, UD_PAL.plateBg, UD_PAL.plateInk);
    this.lensPlate.rotation.y = Math.PI;   // faces into the room (-z: toward the camera in C2lens)
    phBox(e, UD_PAL.desk, DESK_C[0], DESK_H / 2, DESK_C[2], DESK_W, DESK_H, DESK_D);
    phLabel(e, "udFlip", "FLIP", FLIP_PLATE_C[0], FLIP_PLATE_C[1], FLIP_PLATE_C[2], FLIP_PLATE_W, FLIP_PLATE_H, UD_PAL.plateBg, UD_PAL.plateInk);
    this.btn = phBox(e, UD_PAL.button, FLIP_BTN_C[0], FLIP_BTN_C[1], FLIP_BTN_C[2], FLIP_BTN_R * 2, FLIP_BTN_R, FLIP_BTN_R * 2);
    phBox(e, UD_PAL.reel, REELS_C[0], REELS_C[1] + 0.14, REELS_C[2], 0.32, 0.26, 0.06);
    // ---- THE STUDY: the chandelier ----
    phBox(s, UD_PAL.chandelier, CHANDELIER_C[0], (CHANDELIER_C[1] + ST_CEIL) / 2, CHANDELIER_C[2], 0.05, ST_CEIL - CHANDELIER_C[1], 0.05);
    phBox(s, UD_PAL.chandelier, CHANDELIER_C[0], CHANDELIER_C[1], CHANDELIER_C[2], 0.9, 0.06, 0.9);
    this.flames = phBox(s, UD_PAL.flame, CHANDELIER_C[0], CHANDELIER_C[1] + 0.1, CHANDELIER_C[2], 0.7, 0.1, 0.7);
    // ---- THE STUDY: the UPRIGHT group (built in STUDY-local coords at the origin; its matrix is set per frame) ----
    this.upright = new THREE.Group(); this.upright.matrixAutoUpdate = false; this.root.add(this.upright);
    const u = this.upright;
    phBox(u, UD_PAL.pedestal, GOGGLE_STAND_C[0], GOGGLE_STAND_H / 2, GOGGLE_STAND_C[2], 0.12, GOGGLE_STAND_H, 0.12);
    phBox(u, UD_PAL.velvetCushion, GOGGLE_STAND_C[0], GOGGLE_STAND_H, GOGGLE_STAND_C[2], 0.32, 0.06, 0.26);
    phBox(u, UD_PAL.wood, TEA_TABLE_C[0], TEA_TABLE_H / 2, TEA_TABLE_C[2], 0.1, TEA_TABLE_H, 0.1);
    phBox(u, UD_PAL.wood, TEA_TABLE_C[0], TEA_TABLE_H, TEA_TABLE_C[2], 0.5, 0.04, 0.5);
    this.hatStand = new THREE.Group(); this.hatStand.position.set(...HATSTAND_C); u.add(this.hatStand);
    phBox(this.hatStand, UD_PAL.hatStand, 0, HATSTAND_H / 2, 0, 0.06, HATSTAND_H, 0.06);
    phBox(this.hatStand, UD_PAL.bowler, 0, HATSTAND_H + 0.06, 0, 0.3, 0.14, 0.3);
    phBox(u, UD_PAL.brass, CAL_EASEL_C[0], CAL_C[1] / 2, CAL_EASEL_C[2], 0.05, CAL_C[1], 0.05);
    for (let n = 1; n <= 8; n++) { const m = phLabel(u, `udDay${n}`, `DAY ${n}`, CAL_C[0], CAL_C[1], CAL_C[2], CAL_W, CAL_H, UD_PAL.calendar, UD_PAL.calInk); m.visible = false; this.cal.push(m); }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    this.upright.visible = place === "study";
    if (place === "eye") {
      const Sc = screenAt(id, t); this.picture.visible = Sc.on > 0.02; this.picture.rotation.z = Sc.rot;
      const L = settleAt(f, 88); this.lensPlate.visible = L > 0.01; this.lensPlate.scale.setScalar(Math.max(0.01, L));
      const B = buttonAt(id, t); this.btn.scale.y = 1 - 0.5 * B.press;
      (this.btn.material as THREE.MeshLambertMaterial).emissive?.setRGB(0.6 * B.glow, 0.05 * B.glow, 0.05 * B.glow);
    }
    if (place === "study") {
      const Lp = lampAt(id, t); (this.flames.material as THREE.MeshLambertMaterial).emissive?.setRGB(1.2 * Lp.flare, 0.8 * Lp.flare, 0.35 * Lp.flare + 0.3 * (1 - Math.min(1, Lp.flare)));
      uprightMatrix(id, t, STUDY, this.upright.matrix); this.upright.matrixWorldNeedsUpdate = true;
      this.hatStand.rotation.z = 0.12 * hatStandAt(id, t).wobble;
      const D = daysAt(id, t); this.cal.forEach((m, n) => { m.visible = n + 1 === Math.min(8, D.day); });
    }
  }
}
