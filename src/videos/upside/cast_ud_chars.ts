// OWNER: agent c (cast). The supporting characters of "Upside Down" (window cards), BUILT on the shared figure kit (cast_ud_kit: long sleeves
// to the wrist + a ribbed cuff, standing legs, the long-sleeved top, crew mouths) + the ONE limb design (arm3 / armOnto, every reach clamped
// by the IK lengths) + the ONE finger-level hand (cast_tn_hand) + the cute eyes (cast_ud_eye). Every hand is OPEN, a WAVE / PRESENT / TA-DA
// palm (chest / shoulder height), a GRIP (the goggles' rims, the saucer + cup handle, the teapot handle, the folded newspaper: chest height),
// THE FLIP SLAP (Brainy's flat palm DOWN on the dome), the PROUD lapel fists (chest) or a REST (in front of the chest); every move blends WRIST
// TARGETS on paths that never dip (mixUp); safeT wherever a twist passes edge-on. No hand ever passes in front of a lower belly / hips; nothing
// stick-shaped below the chest; nobody behind anyone's hips; faces never covered (the goggles go on with the hands at the SIDES of the head;
// the cup rises FROM BELOW to the moustache: it covers the mouth only, the eyes stay clear).
//   BRAINY (shot 2 at brainySoles, BRAINY_SC, BEHIND his desk; story brainyAt + brainyBlinkAt): a short, ROUND, CHUBBY pink bean (wider than
//     tall), soft brain-fold squiggles on his head top under a little red usher's pillbox CAP (gold band, a tiny visor, always on), a red
//     waistcoat with gold buttons over cream long sleeves, big cute eyes, a wide friendly mouth (never a tongue). His ARMS are drawn on a second
//     card moved NEARER the lens (fx_cam nearer: it looks identical) so his flat palm lands ON TOP of the FLIP dome (in front of it) and never
//     sinks behind the desk; nothing of his hands ever goes below the desk top (DESK_H). watch (106-140: turned proud over his shoulder to the
//     screen, a PRESENT palm toward it), the hello WAVE (147-162), SNEAKY (164-180: hunched, shifty eyes left-right, a mischievous little
//     smirk, the LEFT flat palm hovering high over the dome), THE FLIP SLAP ON 182 (down 179.5-182, held, lifts 186-190), the smug two-palm
//     TA-DA (195-214), proud, relax (hands loosely together at CHEST height, a satisfied lean-back, eyes happy but OPEN).
//   THE SCIENTIST "sci" (shot 3 at sciSoles, SCI_SC; UPRIGHT: castAt turns his card with flipPlaces): a GENERIC cartoon 1890s gentleman bean
//     (never named): neat side-parted hair, a bushy moustache, a brown tweed WAISTCOAT over a white shirt (sleeve garters), a red bow tie, grey
//     trousers, brown shoes. His held things are drawn ON HIS CARD (behind the gripping hand): THE GOGGLES from 316 (chunky round brass rims,
//     pale clear glass + glints, a leather strap; NO tubes), the CUP + SAUCER (resting on the tea table at CUP_REST until his RIGHT hand picks
//     the saucer up 410-416 and hands it to his LEFT palm 416-421; then always in his LEFT hand at chest height; THE SIP: the RIGHT fingers lift
//     the cup by its handle FROM BELOW to the moustache), THE TEAPOT while held 424-446 (b draws it resting at TEAPOT_REST outside that window),
//     THE NEWSPAPER while held 510-540 (b draws it resting at PAPER_REST outside it). THE BONK: hatStandAt sits ~1 m from him, so he STAGGERS
//     sideways (a local soles offset 382-406, solved on screen so his RIGHT shoulder meets the stand's pole ON 392) and back.
import { Pen, INK, mul } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, FPS, UD_PAL, BRAINY_SC, SCI_SC, SCI_Z, HATSTAND_C, brainySoles, sciSoles, brainyAt, sciAt, memeAt, brainyBlinkAt, sciBlinkAt,
  flipBtnPt, gogglePt, teaPt, cycSin, wob, STUDY,
} from "./story";
import { CamB, Card, cardOf, nearer, ndc } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC, HandP } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, rotP } from "./cast_rl_bean";
import { B_A } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { Look, sleeveArm, armPts, mixUp, safeT, drawTop, crewMouth, CMouth, standLeg2, drawLegs } from "./cast_ud_kit";
import { cuteEye, EyeO } from "./cast_ud_eye";

type T3 = [number, number, number];
type Eye2 = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
const LT = -2.3;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const hp = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
/** a point in figure metres (x right, y UP from the soles) -> card units */
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const eyes2 = (lid: number, look: P2, o: { bot?: number; wide?: number } = {}): Eye2 => ({ R: { lid, look, bot: o.bot, wide: o.wide }, L: { lid, look, bot: o.bot, wide: o.wide } });

// ======================================================================================================================
// THE TABLE SPOTS (UNFLIPPED world points: the HAND-OFF CONTRACT with body (b)): where the cup + saucer (cast's), the teapot + the folded
// newspaper (b's while resting) sit on the tea table top (story teaPt), on its near-right edge (toward the scientist)
// ======================================================================================================================
export const CUP_REST = (): V3 => at(teaPt(), 0.17, 0, 0.06);
export const TEAPOT_REST = (): V3 => at(teaPt(), 0.02, 0, 0.12);
export const PAPER_REST = (): V3 => at(teaPt(), 0.06, 0, -0.06);
/** cast draws the teapot for TEAPOT_HELD[0] <= f < TEAPOT_HELD[1] and the paper for PAPER_HELD; body draws them resting outside */
export const TEAPOT_HELD: [number, number] = [424, 446], PAPER_HELD: [number, number] = [510, 540];
/** cast draws THE GOGGLES from GOGGLES_CAST on (body draws them resting on the cushion at story gogglePt before it) */
export const GOGGLES_CAST = 316;

// ======================================================================================================================
// THE PROPS (card units; s = the perspective scale; drawn behind the gripping hand)
// ======================================================================================================================
/** THE GOGGLES: two chunky round brass rims (lens radius r) round centres at +-ex from c, pale clear glass + glints, a short brass bridge;
 *  strap 0..1 (the leather strap toward the head sides while worn) */
export const drawGoggles = (p: Pen, c: P2, r: number, ex: number, tilt: number, strap = 0, hw = 0) => {
  local(p, c[0], c[1], tilt, () => {
    if (strap > 0.01) for (const sd of [-1, 1]) {
      const a: P2 = [sd * (ex + r * 1.2), -0.02 * r], b: P2 = [sd * (hw > 0 ? hw : ex + r * 1.9), 0.05 * r];
      p.stroke([a, b], r * 0.42 + 7, rgba(INK, strap)); p.stroke([a, b], r * 0.42, rgba(UD_PAL.strap, strap));
    }
    // the bridge
    p.stroke(thru([-ex + r * 0.95, -0.1 * r], [0, -0.32 * r], [ex - r * 0.95, -0.1 * r], 8), r * 0.2 + 7, INK);
    p.stroke(thru([-ex + r * 0.95, -0.1 * r], [0, -0.32 * r], [ex - r * 0.95, -0.1 * r], 8), r * 0.2, UD_PAL.goggleRim);
    for (const sd of [-1, 1]) {
      const x = sd * ex;
      p.ell(x, 0, r * 1.22, r * 1.22, UD_PAL.goggleRim, 4.6);
      p.ell(x, 0, r * 1.22, r * 1.22, null, 4.6);
      p.arc(x, 0, r * 1.08, r * 1.08, 200, 330, r * 0.12, rgba("#fff4c0", 0.8));
      p.arc(x, 0, r * 1.1, r * 1.1, 20, 150, r * 0.1, rgba(UD_PAL.goggleRimDk, 0.8));
      // the glass hole: drawn later OVER the eyes (see drawGogglesGlass) when worn; when held: a pale disc
      p.ell(x, 0, r, r, rgba(UD_PAL.goggleGlass, 0.9), 3.6);
      p.arc(x - r * 0.1, -r * 0.1, r * 0.62, r * 0.62, 205, 260, r * 0.14, rgba(WHITE, 0.9));
      for (let i = 0; i < 6; i++) { const an = (i / 6) * Math.PI * 2 + 0.3; p.dot(x + Math.cos(an) * r * 1.12, Math.sin(an) * r * 1.12, r * 0.045, UD_PAL.goggleRimDk); }
    }
  });
};
/** THE GOGGLES ON THE FACE: the rims only (a ring: the eyes show through the clear glass), a faint glass tint + glints over the eyes */
const drawGogglesWorn = (p: Pen, c: P2, r: number, ex: number, tilt: number, hw: number) => {
  local(p, c[0], c[1], tilt, () => {
    for (const sd of [-1, 1]) {
      const a: P2 = [sd * (ex + r * 1.2), -0.02 * r], b: P2 = [sd * hw, 0.04 * r];
      p.stroke([a, b], r * 0.42 + 7, INK); p.stroke([a, b], r * 0.42, UD_PAL.strap);
      p.stroke([[a[0], a[1] - r * 0.1], [b[0], b[1] - r * 0.1]], 2.4, rgba(WHITE, 0.25));
    }
    p.stroke(thru([-ex + r * 0.95, -0.1 * r], [0, -0.32 * r], [ex - r * 0.95, -0.1 * r], 8), r * 0.2 + 7, INK);
    p.stroke(thru([-ex + r * 0.95, -0.1 * r], [0, -0.32 * r], [ex - r * 0.95, -0.1 * r], 8), r * 0.2, UD_PAL.goggleRim);
    for (const sd of [-1, 1]) {
      const x = sd * ex, ring: P2[] = [];
      for (let i = 0; i <= 40; i++) { const an = (i / 40) * Math.PI * 2; ring.push([x + Math.cos(an) * r * 1.22, Math.sin(an) * r * 1.22]); }
      for (let i = 40; i >= 0; i--) { const an = (i / 40) * Math.PI * 2; ring.push([x + Math.cos(an) * r, Math.sin(an) * r]); }
      p.ell(x, 0, r, r, rgba(UD_PAL.goggleGlass, 0.16), 0);
      p.g.save(); p.g.fillStyle = UD_PAL.goggleRim; p.g.beginPath(); ring.forEach(([qx, qy], i) => (i ? p.g.lineTo(qx, qy) : p.g.moveTo(qx, qy))); p.g.closePath(); p.g.fill("evenodd"); p.g.restore();
      p.ell(x, 0, r * 1.22, r * 1.22, null, 4.6); p.ell(x, 0, r, r, null, 3.6);
      p.arc(x, 0, r * 1.11, r * 1.11, 200, 330, r * 0.1, rgba("#fff4c0", 0.85));
      p.arc(x, 0, r * 1.11, r * 1.11, 20, 150, r * 0.08, rgba(UD_PAL.goggleRimDk, 0.8));
      for (let i = 0; i < 6; i++) { const an = (i / 6) * Math.PI * 2 + 0.3; p.dot(x + Math.cos(an) * r * 1.11, Math.sin(an) * r * 1.11, r * 0.04, UD_PAL.goggleRimDk); }
      // the glass glints (a short white arc at the upper-left, never over the iris centre)
      p.arc(x, 0, r * 0.8, r * 0.8, 210, 250, r * 0.09, rgba(WHITE, 0.85));
      p.dot(x + r * 0.55, -r * 0.55, r * 0.07, rgba(WHITE, 0.8));
    }
  });
};
/** THE SAUCER (a flat white china ellipse, blue rim) centred on c, width w */
const drawSaucer = (p: Pen, c: P2, w: number) => {
  p.ell(c[0], c[1], w / 2, w * 0.13, UD_PAL.china, 4);
  p.ell(c[0], c[1] - w * 0.02, w * 0.34, w * 0.07, rgba(UD_PAL.chinaRim, 0.18), 0);
  p.arc(c[0], c[1], w / 2 - 3, w * 0.13 - 3, 15, 165, 3, rgba(UD_PAL.chinaRim, 0.9));
};
/** THE TEACUP: its foot centre at c (sitting on the saucer), width w; the handle on the screen-LEFT side (his RIGHT fingers take it);
 *  tea: a warm amber ellipse visible at the top */
const drawCup = (p: Pen, c: P2, w: number, tilt = 0) => {
  local(p, c[0], c[1], tilt, () => {
    const h = w * 0.72, body: P2[] = [[-w / 2, -h], ...thru([-w / 2, -h], [-w * 0.42, -h * 0.25], [-w * 0.2, 0], 10), [w * 0.2, 0], ...thru([w * 0.2, 0], [w * 0.42, -h * 0.25], [w / 2, -h], 10)];
    p.arc(-w * 0.52, -h * 0.55, w * 0.18, h * 0.22, 70, 290, w * 0.07 + 7, INK); p.arc(-w * 0.52, -h * 0.55, w * 0.18, h * 0.22, 70, 290, w * 0.07, UD_PAL.china);
    p.poly(body, UD_PAL.china, 4.4);
    p.clip(body, () => { p.stroke([[-w * 0.6, -h * 0.82], [w * 0.6, -h * 0.82]], w * 0.06, UD_PAL.chinaRim); p.stroke(thru([w * 0.3, -h * 0.7], [w * 0.36, -h * 0.4], [w * 0.2, -h * 0.12], 6), w * 0.06, rgba("#c8d0e0", 0.7)); });
    p.ell(0, -h, w / 2, w * 0.1, UD_PAL.tea, 4);
    p.ell(-w * 0.12, -h - w * 0.02, w * 0.16, w * 0.035, rgba(UD_PAL.teaHi, 0.8), 0);
  });
};
/** THE TEAPOT (round white china, blue band; a short FAT stubby spout to the screen-RIGHT, the handle loop on the LEFT where his RIGHT fist
 *  grips it): g = the grip point (the handle), w = the body width, tilt = the pour (spout down) */
const drawTeapot = (p: Pen, g: P2, w: number, tilt: number) => {
  local(p, g[0], g[1], tilt, () => {
    const c: P2 = [w * 0.62, 0.05 * w];
    // the handle loop
    p.arc(c[0] - w * 0.5, c[1], w * 0.2, w * 0.24, 90, 270, w * 0.09 + 7, INK); p.arc(c[0] - w * 0.5, c[1], w * 0.2, w * 0.24, 90, 270, w * 0.09, UD_PAL.china);
    // the short stubby spout (a fat cone, not a tube)
    const sp: P2[] = [[c[0] + w * 0.38, c[1] - w * 0.05], [c[0] + w * 0.68, c[1] - w * 0.3], [c[0] + w * 0.76, c[1] - w * 0.22], [c[0] + w * 0.44, c[1] + w * 0.18]];
    p.poly(sp, UD_PAL.china, 4.2);
    p.ell(c[0], c[1], w / 2, w * 0.4, UD_PAL.china, 4.6);
    p.clip([[c[0] - w, c[1] - 0.06 * w], [c[0] + w, c[1] - 0.06 * w], [c[0] + w, c[1] + 0.04 * w], [c[0] - w, c[1] + 0.04 * w]], () => p.ell(c[0], c[1], w / 2, w * 0.4, UD_PAL.chinaRim, 0));
    p.ell(c[0], c[1], w / 2, w * 0.4, null, 4.6);
    p.ell(c[0], c[1] - w * 0.38, w * 0.26, w * 0.07, UD_PAL.china, 3.6);
    p.ell(c[0], c[1] - w * 0.46, w * 0.07, w * 0.06, UD_PAL.chinaRim, 3.2);
    p.arc(c[0] - w * 0.16, c[1] - w * 0.12, w * 0.2, w * 0.16, 200, 290, 4, rgba(WHITE, 0.9));
  });
};
/** THE FOLDED NEWSPAPER (grey squiggle "text" only, NO words): its grip at g (the lower-left corner region), w x h, tilt */
const drawPaper = (p: Pen, g: P2, w: number, h: number, tilt: number) => {
  local(p, g[0], g[1], tilt, () => {
    const R: P2[] = [[-w * 0.08, -h], [w * 0.92, -h * 1.04], [w * 0.95, 0], [-w * 0.05, h * 0.02]];
    p.poly(R, UD_PAL.paper, 4.2);
    p.clip(R, () => {
      p.poly(rrect(w * 0.02, -h * 0.92, w * 0.86, -h * 0.74, 3), rgba(UD_PAL.paperInk, 0.55), 0);
      for (let i = 0; i < 6; i++) { const y = -h * (0.62 - i * 0.1); const q: P2[] = []; for (let j = 0; j <= 10; j++) q.push([w * (0.04 + j * 0.038), y + 2.4 * Math.sin(j * 1.9 + i)]); p.stroke(q, 3, rgba(UD_PAL.paperInk, 0.7)); }
      for (let i = 0; i < 6; i++) { const y = -h * (0.62 - i * 0.1); const q: P2[] = []; for (let j = 0; j <= 9; j++) q.push([w * (0.5 + j * 0.04), y + 2.4 * Math.sin(j * 2.3 + i * 1.3)]); p.stroke(q, 3, rgba(UD_PAL.paperInk, 0.7)); }
      p.poly(rrect(w * 0.5, -h * 0.66, w * 0.86, -h * 0.4, 3), rgba(UD_PAL.paperInk, 0.3), 0);
      p.stroke([[w * 0.45, -h * 1.02], [w * 0.47, h * 0.01]], 2.6, rgba(INK, 0.35));
    });
  });
};

// ======================================================================================================================
// BRAINY
// ======================================================================================================================
const BRAINY_LOOK: Look = { skin: UD_PAL.brainy, cloth: UD_PAL.sleeve, clothDk: "#d8c0a0", cuff: UD_PAL.waistcoat, pants: UD_PAL.brainy, pantsDk: UD_PAL.brainyDk, shoe: UD_PAL.shoe, shoeDk: "#3a2214", sole: "#3a2214" };
/** Brainy's arms (units): short + bent */
const BR_ARM: [number, number] = [0.21 * UM, 0.19 * UM];
/** the round body: centre (m) + half sizes; the face centre; the shoulders; the waistcoat top */
const BR_Y = 1.25, BR_RX = 0.47, BR_RY = 0.43, BR_FACE_Y = 1.43, BR_SH_Y = 1.24, BR_SH_X = 0.4, BR_WC_Y = 1.23;
const BR_A = 0.21 * UM;
type BrainyS = { lean: number; hop: number; sq: number; tilt: number; aR: ArmX; aL: ArmX; fdx: number; fdy: number; eyes: Eye2; brow: [number, number]; m: CMouth; mTilt: number; blush: number };
const brT = (s: { lean: number; hop: number; sq: number }) => (q: P2): P2 => {
  const y = 975 - (975 - q[1]) * (1 - s.sq) - s.hop * UM, x = 300 + (q[0] - 300) * (1 + 0.5 * s.sq);
  return rotP([x, y], mU(0, 0.75), s.lean);
};
const roundPts = (cx: number, cy: number, a: number, b: number, rot: number, n = 80): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.4 : 2.2);
    const x = a * Math.sign(c) * Math.abs(c) ** e, y = b * Math.sign(s) * Math.abs(s) ** e;
    o.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return o;
};
const brainyFace = (s: BrainyS): P2 => brT(s)(mU(s.fdx, BR_FACE_Y + s.fdy));
const drawBrainyBody = (p: Pen, s: BrainyS) => {
  const olS = p.ol; p.ol = 5;
  const T = brT(s), c = T(mU(0, BR_Y)), body = roundPts(c[0], c[1], BR_RX * UM * (1 + 0.5 * s.sq), BR_RY * UM * (1 - s.sq), s.lean);
  p.shadedFill(body, UD_PAL.brainy, UD_PAL.brainyDk, LT, BR_RX * UM, 0.4);
  p.clip(body, () => {
    // the BRAIN FOLDS on the head top (soft cartoon squiggles, darker pink, peeking under the cap)
    local(p, c[0], c[1], s.lean, () => {
      const R = BR_RX * UM, Ry = BR_RY * UM;
      const sq: [P2, P2, P2][] = [
        [[-0.62 * R, -0.58 * Ry], [-0.42 * R, -0.82 * Ry], [-0.2 * R, -0.66 * Ry]], [[-0.16 * R, -0.74 * Ry], [0.02 * R, -0.95 * Ry], [0.2 * R, -0.76 * Ry]],
        [[0.22 * R, -0.66 * Ry], [0.44 * R, -0.84 * Ry], [0.64 * R, -0.58 * Ry]], [[-0.4 * R, -0.66 * Ry], [-0.3 * R, -0.56 * Ry], [-0.14 * R, -0.6 * Ry]],
        [[0.3 * R, -0.6 * Ry], [0.4 * R, -0.52 * Ry], [0.52 * R, -0.56 * Ry]],
      ];
      for (const [a, k, b] of sq) p.stroke(thru(a, k, b, 8), 5, rgba(UD_PAL.brainFold, 0.9));
    });
    // THE WAISTCOAT: the lower body below the shoulder line with a V neckline, gold buttons, a cream shirt V
    const y0 = T(mU(0, BR_WC_Y))[1], vy = T(mU(0, 0.99))[1], cx = c[0];
    const wc: P2[] = [[cx - 2 * UM, y0], [cx - 0.14 * UM, y0], [cx, vy], [cx + 0.14 * UM, y0], [cx + 2 * UM, y0], [cx + 2 * UM, c[1] + 2 * UM], [cx - 2 * UM, c[1] + 2 * UM]];
    p.poly([[cx - 0.14 * UM, y0], [cx, vy], [cx + 0.14 * UM, y0]], UD_PAL.sleeve, 0);
    p.poly(wc, UD_PAL.waistcoat, 0);
    p.poly(wc.map(([x, y]) => [x, y + 0.26 * UM] as P2), rgba(UD_PAL.waistcoatDk, 0.35), 0);
    p.stroke([[cx - 2 * UM, y0], [cx - 0.14 * UM, y0], [cx, vy], [cx + 0.14 * UM, y0], [cx + 2 * UM, y0]], 4, INK);
    for (let i = 0; i < 3; i++) { const by = vy + (0.07 + 0.08 * i) * UM; p.ell(cx, by, 0.022 * UM, 0.022 * UM, UD_PAL.button2, 3); }
    // a little gold bow at the V
    p.poly([[cx, vy - 0.12 * UM], [cx - 0.05 * UM, vy - 0.15 * UM], [cx - 0.05 * UM, vy - 0.09 * UM]], UD_PAL.capBand, 3);
    p.poly([[cx, vy - 0.12 * UM], [cx + 0.05 * UM, vy - 0.15 * UM], [cx + 0.05 * UM, vy - 0.09 * UM]], UD_PAL.capBand, 3);
    p.stroke(thru([c[0] - 0.9 * BR_RX * UM, c[1] - 0.1 * BR_RY * UM], [c[0] - 0.62 * BR_RX * UM, c[1] - 0.8 * BR_RY * UM], [c[0], c[1] - BR_RY * UM], 10), 7, rgba("#ffe0ec", 0.35));
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE
  const fc = brainyFace(s), a = BR_A;
  local(p, fc[0], fc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.66 * a, 0.36 * a, 0.17 * a, 0.1 * a, rgba(UD_PAL.cheek, 0.35 + 0.3 * s.blush), 0);
    const es = (0.98 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.38 * a, -0.08 * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: UD_PAL.brainy, iris: "#5a2a3a" }), es);
    for (const sd of [-1, 1]) { const by = sd < 0 ? s.brow[0] : s.brow[1]; p.stroke(thru([sd * 0.2 * a, -0.44 * a + by], [sd * 0.38 * a, -0.53 * a + by], [sd * 0.55 * a, -0.47 * a + by * 0.8], 6), 0.065 * a, UD_PAL.brainyDk); }
    local(p, 0, 0.36 * a, s.mTilt, () => crewMouth(p, s.m, 0, 0, a / 44, 1));
  });
  // THE USHER'S CAP (a red pillbox, gold band, a tiny black visor; always on, seated on the crown a touch to his left)
  const top = T(mU(s.fdx * 0.4 + 0.05, BR_Y + BR_RY - 0.07));
  local(p, top[0], top[1], s.lean + 0.12 + s.tilt * 0.5, () => {
    const w = 0.2 * UM, h = 0.13 * UM;
    p.poly(rrect(-w, -h, w, 0, 0.03 * UM), UD_PAL.cap, 4.6);
    p.ell(0, -h, w, 0.035 * UM, mul(UD_PAL.cap, [1.12, 1.1, 1.1]), 4.4);
    p.poly(rrect(-w, -0.045 * UM, w, -0.005 * UM, 0.01 * UM), UD_PAL.capBand, 3.6);
    p.poly([[-w * 0.95, 0], [w * 0.4, 0], [w * 0.2, 0.04 * UM], [-w * 1.05, 0.035 * UM]], "#2a2430", 3.6);
    p.stroke([[-w * 0.7, -h * 0.75], [-w * 0.7, -h * 0.25]], 5, rgba(WHITE, 0.4));
    p.ell(0, -h - 0.035 * UM, 0.028 * UM, 0.022 * UM, UD_PAL.capBand, 3);
  });
  p.ol = olS;
};
const drawBrainyArms = (p: Pen, s: BrainyS) => {
  const olS = p.ol; p.ol = 5;
  sleeveArm(p, s.aR, BRAINY_LOOK, "all", LT); sleeveArm(p, s.aL, BRAINY_LOOK, "all", LT);
  p.ol = olS;
};
type BPlan = { s: BrainyS; J: Proj; K: Card };
const brainyPlan = (id: number, t: number, C: V3): BPlan => {
  const f = t * FPS, R = brainyAt(id, t), K = cardOf(brainySoles(id, t), BEAN_SC * BRAINY_SC, C), J = projector(K, C);
  const br = cycSin(f, 1, 0.2);
  // ---- body ----
  const slap = k1(f, [[180, 0], [182, 1], [184, 0.4], [188, 0]]);
  const hop = 0.025 * R.wave * Math.abs(Math.sin(((f - 147) / 7) * Math.PI)) + 0.02 * R.taDa * k1(f, [[194, 0], [198, 1], [204, 0]]);
  const sq = 0.05 * slap - 0.004 * br + 0.03 * R.sneak;
  const lean = 0.1 * R.sneak - 0.07 * R.relax + 0.05 * k1(f, [[176, 0], [180, 1], [186, 1], [190, 0]]) - 0.04 * R.watch;
  const Tb = brT({ sq, hop, lean });
  const sh = 0.02 * R.sneak + 0.03 * R.taDa;
  const shR = Tb(mU(-BR_SH_X, BR_SH_Y + sh)), shL = Tb(mU(BR_SH_X, BR_SH_Y + sh));
  // ---- the arms (every hand at or above the desk top: shoulder dy <= ~0.15) ----
  const rest = (S: P2, sd: -1 | 1) => arm3(J, S, Wm(S, -sd * 0.06, 0.1 + 0.004 * br, 0.2), [sd, 1, 0.2], hp("rest", sd, false), { ha: -sd * 1.25 }, BR_ARM);
  const palm = (S: P2, sd: -1 | 1, dx: number, dy: number, ha: number, dz = 0.14, n: "open" | "flat" = "open") => arm3(J, S, Wm(S, sd * dx, dy, dz), [sd, 0.8, -0.2], hp(n, sd, true), { ha: sd * ha }, BR_ARM);
  const clasp = (S: P2, sd: -1 | 1) => arm3(J, S, Wm(S, -sd * 0.12, 0.06 + 0.004 * br, 0.2), [sd, 1, 0.2], hp("rest", sd, false), { ha: -sd * 1.45 }, BR_ARM);
  let aR = rest(shR, -1), aL = rest(shL, 1);
  // WATCH: a proud PRESENT palm toward the screen behind him (his RIGHT, screen-left, up at shoulder height)
  aR = mixUp(J, shR, aR, palm(shR, -1, 0.2, -0.04, 0.9, 0.1), R.watch, 0.03);
  // THE HELLO WAVE (his RIGHT open palm at shoulder height, fingers together, rocking)
  if (R.wave > 0.001) {
    const wv = Math.sin(((f - 147) / 5) * Math.PI) * 0.28 * R.wave;
    aR = mixUp(J, shR, aR, arm3(J, shR, Wm(shR, -0.17, -0.12, 0.1), [-1, 0.6, -0.3], hp("flat", -1, true), { ha: -0.15 + wv }, BR_ARM), R.wave, 0.03);
  }
  // SNEAKY: both hands creep up in front of his chest, palms DOWN (a tiptoe "creeping" pair), the LEFT rising over the dome
  if (R.sneak > 0.001) {
    const cr = (S: P2, sd: -1 | 1, k: number) => arm3(J, S, Wm(S, sd * 0.02, -0.0 - 0.03 * k, 0.22), [sd, 0.9, 0.1], hp("rest", sd, false), { ha: sd * (1.6 + 0.12 * Math.sin(f * 0.9 + sd)) }, BR_ARM);
    aR = mixUp(J, shR, aR, cr(shR, -1, 0), R.sneak, 0.03);
    aL = mixUp(J, shL, aL, cr(shL, 1, 0.5), R.sneak, 0.03);
  }
  // THE FLIP SLAP (his LEFT flat palm, fingers together pointing OUT, the back of the hand to the lens): hover high over the dome
  // (176-179.5), SLAM down ON 182, held, lifted 186-190. The palm centre lands EXACTLY on story flipBtnPt (its screen spot; a shallow depth
  // so the arm stays short + bent: the arm card sits nearer the lens than the dome)
  const btn = J.w3(flipBtnPt()) as T3, BP = J.pr(btn), bz = 0.3 * btn[2];
  const slapA = (dy: number) => armOnto(J, shL, [BP[0], BP[1] - dy * UM], bz, [0, -PALM_C], 1.5, hp("flat", 1, false), [1, 0.6, 0.3], {}, BR_ARM);
  const hover = k1(f, [[175, 0], [179, 1], [180, 1], [182, 0]]), down = k1(f, [[179.5, 0], [182, 1], [186, 1], [190, 0]]);
  if (hover > 0.001 || down > 0.001) {
    const target = mixUp(J, shL, slapA(0.16), slapA(0), down, 0.0);
    aL = mixUp(J, shL, aL, target, Math.max(hover, down), 0.04);
  }
  // TA-DA: two open palms out at chest height (no thumbs up)
  if (R.taDa > 0.001) {
    const td = Math.min(1, R.taDa);
    aR = mixUp(J, shR, aR, palm(shR, -1, 0.2, 0.02, 1.15), td, 0.03);
    aL = mixUp(J, shL, aL, palm(shL, 1, 0.2, 0.02, 1.15), td, 0.03);
  }
  // RELAX: hands loosely together at CHEST height (fingers laced loosely: two rests overlapping)
  if (R.relax > 0.001) { aR = mixUp(J, shR, aR, clasp(shR, -1), R.relax, 0.03); aL = mixUp(J, shL, aL, clasp(shL, 1), R.relax, 0.03); }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the face ----
  const lk = R.look;
  let fdx = lk < 0 ? -0.06 * -lk : 0.05 * lk, fdy = lk < 0 ? 0.02 * -lk : -0.03 * lk;
  let look: P2 = lk < 0 ? [-0.85 * -lk, -0.55 * -lk] : [0.55 * lk, 0.75 * lk];
  let brow: [number, number] = [-5, -5], m: CMouth = "smile", bot = 0, wide = 0, blush = 0.25, mTilt = 0, tilt = 0;
  if (R.watch > 0.3) { m = "grin"; brow = [-11, -11]; bot = 0.2; tilt = -0.05 * R.watch; }
  if (R.wave > 0.01) { m = "bliss"; brow = [-13, -13]; bot = 0.35 * R.wave; tilt = 0.04 * Math.sin(((f - 147) / 5) * Math.PI) * R.wave; }
  if (R.sneak > 0.01) {
    // SHIFTY: eyes dart left-right (two holds each side), one brow DOWN, a tight sideways smirk, the lower lids up (scheming)
    const dart = f < 171 ? -1 : f < 175 ? 1 : -0.6;
    const dk = k1(f, [[163, 0], [166, 1]]);
    look = [lerp(look[0], 0.8 * dart, dk * R.sneak), lerp(look[1], 0.1, R.sneak)]; fdx = lerp(fdx, 0.03 * dart, R.sneak);
    brow = [lerp(brow[0], 6, R.sneak), lerp(brow[1], -10, R.sneak)]; m = "tight"; mTilt = 0.18 * R.sneak; bot = 0.35 * R.sneak;
  }
  if (down > 0.5 && f < 190) { m = "O"; wide = 0.35; brow = [-14, -14]; bot = 0; }
  if (R.proud > 0.3 && R.taDa > 0.3) { m = "bliss"; brow = [-14, -14]; bot = 0.4; blush = 0.5; tilt = -0.04; }
  if (R.relax > 0.01) { m = "smile"; bot = lerp(bot, 0.42, R.relax); brow = [lerp(brow[0], -8, R.relax), lerp(brow[1], -8, R.relax)]; blush = 0.45; tilt = lerp(tilt, -0.06, R.relax); look = [lerp(look[0], 0, R.relax), lerp(look[1], 0, R.relax)]; }
  const bl = brainyBlinkAt(t);
  const s: BrainyS = { lean, hop, sq, tilt, aR, aL, fdx, fdy, eyes: eyes2(bl, look, { bot: bot * (1 - bl), wide }), brow, m, mTilt, blush };
  return { s, J, K };
};
const brainyBodyPts = (s: BrainyS): P2[] => { const T = brT(s); return [T(mU(-0.62, 1.9)), T(mU(0.62, 1.9)), T(mU(-0.62, 0.75)), T(mU(0.62, 0.75))]; };

// ======================================================================================================================
// THE SCIENTIST
// ======================================================================================================================
const SCI_LOOK: Look = { skin: UD_PAL.sciSkin, cloth: UD_PAL.shirt, clothDk: "#c8c4b8", cuff: "#e8e4d8", pants: UD_PAL.trousers, pantsDk: "#54545e", shoe: UD_PAL.shoe, shoeDk: "#3a2214", sole: "#2a180c" };
const HEAD_A = 0.235 * UM;
/** the goggle geometry in head units (a = HEAD_A): eye centres +-GEX, rim lens radius GR */
const GEX = 0.37, GR = 0.27, GY = -0.03;
type SciS = {
  pelvis: P2; lean: number; aR: ArmX; aL: ArmX; hdy: number; hdx: number; tilt: number; eyes: Eye2; brow: [number, number]; m: CMouth; mK: number; fdx: number;
  legs: [number, number]; sq: number; blush: number;
  gog?: { c: P2; r: number; ex: number; tilt: number; on: number };
  cupFront?: boolean; onPalm?: boolean; saucer?: { c: P2; w: number }; cup?: { c: P2; w: number; tilt: number }; teapot?: { g: P2; w: number; tilt: number }; paper?: { g: P2; w: number; h: number; tilt: number };
};
const sciHC = (s: { pelvis: P2; lean: number; hdy: number; hdx: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.hdx * UM, B.head[1] + s.hdy * UM]; };
const waistcoatFront = (q: Pen) => {
  const X = TORSO_RX, Y = TORSO_RY;
  // the waistcoat (tweed): everything but a V at the top where the white shirt shows; little pockets + buttons
  const wc: P2[] = [[-2 * X, -2 * Y], [-0.34 * X, -2 * Y], [-0.34 * X, -0.95 * Y], [0, -0.1 * Y], [0.34 * X, -0.95 * Y], [0.34 * X, -2 * Y], [2 * X, -2 * Y], [2 * X, 2 * Y], [-2 * X, 2 * Y]];
  q.poly(wc, UD_PAL.tweed, 0);
  for (let i = -7; i <= 7; i++) q.stroke([[i * 0.18 * X, -Y], [i * 0.18 * X + 0.1 * X, 1.2 * Y]], 1.6, rgba(UD_PAL.tweedDk, 0.35));
  for (let j = -4; j <= 5; j++) q.stroke([[-1.2 * X, j * 0.22 * Y], [1.2 * X, j * 0.22 * Y + 0.05 * Y]], 1.2, rgba("#c8a070", 0.25));
  q.stroke([[-0.34 * X, -1.2 * Y], [-0.34 * X, -0.95 * Y], [0, -0.1 * Y], [0.34 * X, -0.95 * Y], [0.34 * X, -1.2 * Y]], 4, INK);
  q.stroke([[0, -0.1 * Y], [0, 1.2 * Y]], 3, rgba(INK, 0.5));
  for (let i = 0; i < 4; i++) q.ell(0.06 * X, (0.05 + 0.2 * i) * Y, 0.022 * UM, 0.022 * UM, "#e8d8a8", 2.6);
  for (const sd of [-1, 1]) q.stroke([[sd * 0.4 * X, 0.42 * Y], [sd * 0.8 * X, 0.4 * Y]], 3, rgba(INK, 0.55));
  // a point at the hem
  q.poly([[-0.1 * X, 0.88 * Y], [0, 1.1 * Y], [0.1 * X, 0.88 * Y]], UD_PAL.tweedDk, 0);
};
const drawSciHead = (p: Pen, s: SciS, hc: P2) => {
  const a = HEAD_A, L = SCI_LOOK;
  local(p, hc[0], hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, L.skin, 4.5); p.ell(sd * 0.98 * a, 0.09 * a, 0.075 * a, 0.12 * a, rgba("#b8644a", 0.45), 0); }
    const hpz = thru([-0.98 * a, 0.05 * a], [0, -1.02 * a], [0.98 * a, 0.05 * a], 16).concat(thru([0.96 * a, 0.12 * a], [0, 1.0 * a], [-0.96 * a, 0.12 * a], 16));
    p.shadedFill(hpz, L.skin, UD_PAL.sciSkinDk, LT, a, 0.4);
    p.inkRing(hpz, 5.4, 7, 0.4);
    // THE HAIR: neat, side-parted (the parting on his RIGHT = screen-left), a smooth swoop over the crown + short side hair over the ears
    const hair = thru([-1.0 * a, -0.05 * a], [-0.3 * a, -1.22 * a], [0.98 * a, -0.15 * a], 18).concat(thru([0.9 * a, -0.42 * a], [0.1 * a, -0.62 * a], [-0.42 * a, -0.68 * a], 10), thru([-0.42 * a, -0.68 * a], [-0.72 * a, -0.55 * a], [-0.88 * a, -0.3 * a], 6));
    p.poly(hair, UD_PAL.sciHair, 4.6);
    p.stroke(thru([-0.42 * a, -0.68 * a], [-0.35 * a, -0.9 * a], [-0.3 * a, -1.06 * a], 6), 3.2, rgba(INK, 0.6));
    p.stroke(thru([-0.15 * a, -0.95 * a], [0.3 * a, -0.92 * a], [0.7 * a, -0.6 * a], 8), 4, rgba("#a87850", 0.7));
    for (const sd of [-1, 1]) p.poly(thru([sd * 0.96 * a, -0.3 * a], [sd * 1.04 * a, -0.05 * a], [sd * 0.92 * a, 0.12 * a], 6).concat([[sd * 0.86 * a, -0.1 * a]]), UD_PAL.sciHair, 3.6);
    // THE EYES (cute, round, open) + brows
    const es = (0.8 * a) / B_A, fx = s.fdx * a;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, fx + sd * GEX * a, GY * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: L.skin, iris: "#3a5a8a" }), es);
    const gon = s.gog?.on ?? 0;
    for (const sd of [-1, 1]) { const by = (sd < 0 ? s.brow[0] : s.brow[1]) - 0.1 * a * gon; p.stroke(thru([fx + sd * 0.2 * a, -0.4 * a + by], [fx + sd * 0.37 * a, -0.48 * a + by], [fx + sd * 0.55 * a, -0.42 * a + by * 0.8], 6), 0.075 * a, UD_PAL.moustache); }
    for (const sd of [-1, 1]) p.ell(fx + sd * 0.58 * a, 0.35 * a, 0.12 * a, 0.07 * a, rgba(UD_PAL.cheek, 0.3 + 0.25 * s.blush), 0);
    // the mouth (under the moustache), then THE MOUSTACHE (bushy, curling up at the tips), then the round nose
    local(p, fx, 0.6 * a, 0, () => crewMouth(p, s.m, 0, 0, (a / 50) * s.mK, 1));
    const mo = (sd: number): P2[] => [[fx, 0.33 * a], ...thru([fx, 0.33 * a], [fx + sd * 0.3 * a, 0.3 * a], [fx + sd * 0.52 * a, 0.34 * a], 8), [fx + sd * 0.62 * a, 0.27 * a], [fx + sd * 0.6 * a, 0.4 * a], ...thru([fx + sd * 0.5 * a, 0.47 * a], [fx + sd * 0.26 * a, 0.5 * a], [fx, 0.44 * a], 8)];
    for (const sd of [-1, 1]) { p.poly(mo(sd), UD_PAL.moustache, 4.2); p.stroke(thru([fx + sd * 0.08 * a, 0.38 * a], [fx + sd * 0.25 * a, 0.36 * a], [fx + sd * 0.42 * a, 0.39 * a], 6), 2.6, rgba("#8a6040", 0.8)); }
    p.ell(fx, 0.2 * a, 0.14 * a, 0.11 * a, mul(L.skin, [0.98, 0.84, 0.8]), 3.6);
    p.ell(fx - 0.04 * a, 0.16 * a, 0.04 * a, 0.03 * a, rgba(WHITE, 0.6), 0);
  });
};
const drawSci = (p: Pen, s: SciS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = SCI_LOOK;
  // the resting things on the table (drawn behind him: they are further back)
  const holdsSaucer = !!s.saucer;
  drawLegs(p, standLeg2(s.pelvis, -1, -0.1 + s.legs[0], Math.max(0, s.legs[0]) * 0.4), standLeg2(s.pelvis, 1, 0.1 + s.legs[1], Math.max(0, -s.legs[1]) * 0.4), L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(L.skin, [0.95, 0.88, 0.88]), 4.5));
  drawTop(p, B.torso, s.lean, L, LT, { w: 1.06, seed: 41, rib: false, neck: false, extra: waistcoatFront });
  // the shirt collar + THE RED BOW TIE
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    for (const sd of [-1, 1]) p.poly([[0, -TORSO_RY + 0.07 * UM], [sd * 0.085 * UM, -TORSO_RY - 0.01 * UM], [sd * 0.06 * UM, -TORSO_RY + 0.09 * UM]], UD_PAL.shirt, 3.4);
    const y = -TORSO_RY + 0.075 * UM;
    for (const sd of [-1, 1]) p.poly([[0, y], [sd * 0.075 * UM, y - 0.04 * UM], [sd * 0.08 * UM, y + 0.035 * UM]], UD_PAL.bowtie, 3.6);
    p.ell(0, y, 0.02 * UM, 0.022 * UM, mul(UD_PAL.bowtie, [0.85, 0.8, 0.8]), 3.2);
  });
  const hc = sciHC(s);
  drawSciHead(p, s, hc);
  // THE GOGGLES (on the face: rims over the eyes, the eyes show through clear glass; held: whole)
  if (s.gog && s.gog.on > 0.97) drawGogglesWorn(p, s.gog.c, s.gog.r, s.gog.ex, s.gog.tilt, 0.99 * HEAD_A);
  // the sleeves (white shirt + a little red garter band on each upper arm), the held things, then the HANDS in front
  for (const A of [s.aR, s.aL]) {
    sleeveArm(p, A, L, "arm", LT);
    const m = mixP([A.S[0], A.S[1]], [A.E[0], A.E[1]], 0.55), d: P2 = [A.E[0] - A.S[0], A.E[1] - A.S[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / dl, d[0] / dl], hw = 0.05 * UM;
    p.stroke([[m[0] + n[0] * hw, m[1] + n[1] * hw], [m[0] - n[0] * hw, m[1] - n[1] * hw]], 0.024 * UM + 6, INK);
    p.stroke([[m[0] + n[0] * hw, m[1] + n[1] * hw], [m[0] - n[0] * hw, m[1] - n[1] * hw]], 0.024 * UM, UD_PAL.bowtie);
  }
  if (s.gog && s.gog.on <= 0.97) drawGoggles(p, s.gog.c, s.gog.r, s.gog.ex, s.gog.tilt, cl01((s.gog.on - 0.6) / 0.37), 0.99 * HEAD_A);
  const onPalm = !!s.saucer && !!s.onPalm;
  if (s.saucer && !onPalm) drawSaucer(p, s.saucer.c, s.saucer.w);
  if (s.cup && holdsSaucer && !onPalm && !s.teapot && !s.cupFront) drawCup(p, s.cup.c, s.cup.w, s.cup.tilt);
  if (s.teapot) { if (s.cup && !onPalm) drawCup(p, s.cup.c, s.cup.w, s.cup.tilt); drawTeapot(p, s.teapot.g, s.teapot.w, s.teapot.tilt); }
  if (s.paper) drawPaper(p, s.paper.g, s.paper.w, s.paper.h, s.paper.tilt);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  // the saucer lies ON his LEFT palm (drawn over the fingers), the cup on it (or lifted in front during THE SIP)
  if (onPalm) { drawSaucer(p, s.saucer!.c, s.saucer!.w); if (s.cup && !s.cupFront) drawCup(p, s.cup.c, s.cup.w, s.cup.tilt); }
  if (s.cup && (!holdsSaucer || s.cupFront)) drawCup(p, s.cup.c, s.cup.w, s.cup.tilt);
  p.ol = olS;
};
/** the stagger (world m added to his soles x) that puts his RIGHT shoulder edge ON the hat stand's pole on screen (the bonk) */
const staggerAt = (id: number, t: number) => {
  const f = t * FPS, k = k1(f, [[382, 0], [390, 1.04], [392, 1], [396, 1], [407, 0]]);
  if (k < 1e-4) return 0;
  const B = camOf(id, F(t)), x0 = sciSoles(id, t)[0];
  const tx = ndc(B, at(STUDY, HATSTAND_C[0] + 0.035, 1.12, HATSTAND_C[2]))[0];
  const ex = (x: number) => ndc(B, [x - 0.25, 1.12, SCI_Z])[0];
  let X = x0 - 0.8, Xp = x0;
  for (let i = 0; i < 4; i++) { const e1 = ex(X) - tx, e0 = ex(Xp) - tx, d = (e1 - e0) / (X - Xp || 1e-6); const Xn = X - e1 / (d || 1e-6); Xp = X; X = Xn; }
  // never out of frame: his far (screen-left) body edge stays at ndc x >= -0.72 (the cam pass frames the stand + him; see the report)
  let lim = x0 - 1.3;
  for (let i = 0; i < 24; i++) { const xm = x0 - (i / 24) * 1.3; if (ndc(B, [xm - 0.3, 1.3, SCI_Z])[0] < -0.72) break; lim = xm; }
  return Math.max(lim - x0, Math.min(0, X - x0)) * k;
};
type SPlan = { s: SciS; J: Proj; K: Card; spout?: P2; spoutZ?: number };
const sciPlan = (id: number, t: number, C: V3): SPlan => {
  const f = t * FPS, S = sciAt(id, t), M = memeAt(id, t);
  const so = sciSoles(id, t), stg = staggerAt(id, t);
  const K = cardOf([so[0] + stg, so[1], so[2]], BEAN_SC * SCI_SC, C), J = projector(K, C);
  const br = cycSin(f, 1, 0.35);
  const walking = !Number.isNaN(S.walk), wph = walking ? ((S.walk - 466) / 7) * Math.PI : 0, bob = walking ? Math.abs(Math.sin(wph)) : 0;
  const bump = S.bump, sway = 0.05 * S.dizzy * Math.sin(f * 0.21) * (1 - k1(f, [[440, 0], [456, 1]])) + 0.08 * S.wobble;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.012 * UM * bob];
  const proudK = S.proud;
  const lean = 0.004 * br + sway - 0.03 * proudK + (walking ? 0.02 * Math.sin(wph) : 0) + 0.12 * bump;
  const Bp = bodyPts(pelvis, lean);
  const lift = -0.015 * UM * proudK;
  const shR: P2 = [Bp.shR[0], Bp.shR[1] + lift], shL: P2 = [Bp.shL[0], Bp.shL[1] + lift];
  const legs: [number, number] = walking ? [0.07 * Math.sin(wph), -0.07 * Math.sin(wph)] : [0.03 * Math.sin(f * 0.21) * S.dizzy, -0.03 * Math.sin(f * 0.21) * S.dizzy];
  const hdy = 0.003 * br + 0.008 * bob - 0.012 * proudK + 0.02 * Math.max(0, M.nod), hdx = 0;
  let tilt = -0.04 * proudK + 0.6 * sway + (walking ? 0.03 * Math.sin(wph) : 0) + 0.06 * M.nod * 0 - 0.06 * bump;
  const hc = sciHC({ pelvis, lean, hdy, hdx });
  const a = HEAD_A;
  // ---- the arms ----
  const rest = (Sh: P2, sd: -1 | 1) => arm3(J, Sh, Wm(Sh, -sd * 0.03, 0.17 + 0.002 * br, 0.15), [sd, 1, 0.1], hp("rest", sd, false), { ha: -sd * 1.2 });
  const lapel = (Sh: P2, sd: -1 | 1) => arm3(J, Sh, Wm(Sh, -sd * 0.075, 0.09, 0.13), [sd, 1, 0.3], hp("grip", sd, false), { ha: -sd * 2.5 });
  const balance = (Sh: P2, sd: -1 | 1, k: number) => arm3(J, Sh, Wm(Sh, sd * 0.3, 0.1 + 0.04 * Math.sin(f * 0.21 + sd) * k, 0.06), [sd, 0.6, -0.4], hp("open", sd, false), { ha: sd * (1.75 + 0.15 * Math.sin(f * 0.21)) });
  const onto = (Sh: P2, sd: -1 | 1, P: V3, q: P2, ha: number, H: HandP, dz = 0.4): ArmX => { const w = J.w3(P) as T3; return armOnto(J, Sh, J.pr(w), dz * w[2], q, ha, H, [sd, 1, 0.1]); };
  let aR = rest(shR, -1), aL = rest(shL, 1);
  // PROUD: both fists at his waistcoat lapels (chest), chin up
  if (proudK > 0.001) { aR = mixUp(J, shR, aR, lapel(shR, -1), proudK, 0.03); aL = mixUp(J, shL, aL, lapel(shL, 1), proudK, 0.03); }
  // ---- THE GOGGLES (309-332) ----
  let gog: SciS["gog"];
  const gw = J.w3(gogglePt()) as T3, gP = J.pr(gw), gz = 0.4 * gw[2], gk = J.k(gz);
  const reach = k1(f, [[308, 0], [315, 1]]), carry = k1(f, [[316, 0], [318.5, 1]]), up = k1(f, [[318.5, 0], [323, 1]]), down = k1(f, [[325, 0], [332, 1]]);
  const eyeC = rotP([hc[0], hc[1] + GY * a], hc, tilt);
  if (f >= 308 && f < 333) {
    const rim = (GEX + GR * 1.22) * a;
    // the goggles' centre + scale: on the cushion (316) -> the chest (318.5) -> the eyes (323)
    const chest: P2 = [Bp.torso[0], Bp.torso[1] - 0.12 * UM];
    let G: P2 = gP, sc = gk;
    if (f >= 316) { G = mixP(gP, chest, carry); sc = lerp(gk, 1.08, carry); }
    if (up > 0) { G = mixP(G, eyeC, up); sc = lerp(sc, 1, up); }
    const on = f >= 316 ? 0.6 * carry + 0.4 * up : 0;
    // LEFT hand: reaches the screen-right rim on the cushion (309-315), carries, then both hands at the SIDES of the goggles -> of the head
    const gripL: P2 = [G[0] + rim * sc, G[1]], gripR: P2 = [G[0] - rim * sc, G[1]];
    const zL = f < 316 ? gz : lerp(gz, 0.12 * UM, carry) * (1 - up);
    const hold = (sd: -1 | 1, P: P2, z: number) => armOnto(J, sd < 0 ? shR : shL, P, z, [0, -PALM_C * 0.6], sd * (0.35 + 1.2 * (1 - up)), hp("grip", sd, false), [sd, 0.7, -0.3]);
    const L1 = hold(1, gripL, zL);
    if (f < 316) aL = mixUp(J, shL, aL, L1, reach, 0.04);
    else aL = down > 0 ? mixUp(J, shL, L1, rest(shL, 1), down, 0.03) : L1;
    const R1 = hold(-1, gripR, zL), rk = k1(f, [[315, 0], [318.5, 1]]);
    aR = down > 0 ? mixUp(J, shR, R1, rest(shR, -1), down, 0.03) : mixUp(J, shR, aR, R1, rk, 0.04);
    if (f >= 316) gog = { c: G, r: GR * a * sc, ex: GEX * a * sc, tilt: tilt * up, on };
  }
  if (f >= 333) gog = { c: eyeC, r: GR * a, ex: GEX * a, tilt, on: 1 };
  // ---- DIZZY: arms out for balance at chest height (344-412) ----
  const bal = k1(f, [[346, 0], [356, 1], [404, 1], [412, 0]]);
  if (bal > 0.001) { aR = mixUp(J, shR, aR, balance(shR, -1, 1), bal * (1 - 0.6 * bump), 0.04); aL = mixUp(J, shL, aL, balance(shL, 1, 1), bal, 0.04); }
  // ---- THE TEA (410-450): the RIGHT fetches the saucer + cup, hands it to the LEFT palm; then the teapot, the pour (the miss), back ----
  const saucerW = 0.17 * UM, cupW = 0.085 * UM;
  const cw = J.w3(CUP_REST()) as T3, cP = J.pr(cw), cz = 0.4 * cw[2], ck = J.k(cz);
  const tw = J.w3(TEAPOT_REST()) as T3, tP = J.pr(tw), tz = 0.4 * tw[2], tk = J.k(tz);
  let saucer: SciS["saucer"], cup: SciS["cup"], teapot: SciS["teapot"], paper: SciS["paper"];
  let spout: P2 | undefined, spoutZ: number | undefined, cupFront = false;
  const sGrabR = k1(f, [[408, 0], [414, 1]]), sCarry = k1(f, [[415, 0], [419, 1]]), sGive = k1(f, [[418, 0], [421, 1]]);
  const saucerHold = (Sh: P2) => arm3(J, Sh, Wm(Sh, -0.07, 0.15 + 0.002 * br, 0.2), [1, 1, 0.1], hp("open", 1, true), { ha: -1.45 });
  const restSaucer = mixP(cP, cP, 0);
  if (f < 415) {
    // resting on the tea table
    saucer = { c: [restSaucer[0], restSaucer[1] - 0.012 * UM * ck], w: saucerW * ck };
    cup = { c: [restSaucer[0] + 0.01 * UM * ck, restSaucer[1] - 0.025 * UM * ck], w: cupW * ck, tilt: 0 };
    if (sGrabR > 0.001) aR = mixUp(J, shR, aR, armOnto(J, shR, [cP[0] - saucerW * ck * 0.42, cP[1]], cz, [0, -PALM_C * 0.6], -1.2, hp("grip", -1, false), [-1, 1, 0.1]), sGrabR, 0.04);
  }
  if (f >= 415 && f < 9999) {
    // carried by the RIGHT to the chest, taken by the LEFT palm (421 on: LEFT only)
    const Lh = saucerHold(shL), lp = palmOf(Lh), onL: P2 = [lp[0] - 0.03 * UM, lp[1] - 0.02 * UM];
    const mid: P2 = [Bp.torso[0] + 0.03 * UM, Bp.torso[1] - 0.06 * UM];
    let sc: P2 = mixP(cP, mid, sCarry), sk = lerp(ck, 1.12, sCarry);
    if (sGive > 0) { sc = mixP(sc, onL, sGive); sk = lerp(sk, Lh.hk ?? 1, sGive); }
    saucer = { c: sc, w: saucerW * sk };
    cup = { c: [sc[0] + 0.01 * UM * sk, sc[1] - 0.012 * UM * sk], w: cupW * sk, tilt: 0 };
    if (f < 424) {
      const Rg = armOnto(J, shR, [sc[0] - saucerW * sk * 0.42, sc[1] + 0.012 * UM], lerp(cz, 0.18 * UM, sCarry), [0, -PALM_C * 0.6], -1.2, hp("grip", -1, false), [-1, 1, 0.1]);
      aR = f < 421 ? Rg : mixUp(J, shR, Rg, rest(shR, -1), k1(f, [[421, 0], [424, 1]]), 0.03);
    }
    aL = mixUp(J, shL, aL, Lh, sGive, 0.03);
  }
  // THE TEAPOT (the RIGHT: 421-424 to the table, 424-446 held, pours 428-440 (droplets MISS into the saucer: fx), back by 446)
  if (f >= 421 && f < 452) {
    const toPot = k1(f, [[421, 0], [424, 1]]), lifted = k1(f, [[424, 0], [429, 1], [441, 1], [446, 0]]), back = k1(f, [[446, 0], [452, 1]]);
    const sp = saucer!.c, hold: P2 = [sp[0] - 0.2 * UM, sp[1] - 0.2 * UM];
    const grip: P2 = mixP([tP[0] - 0.06 * UM * tk, tP[1] - 0.1 * UM * tk], hold, lifted);
    const gz2 = lerp(tz, 0.16 * UM, lifted), pk = lerp(tk, J.k(0.16 * UM), lifted);
    const Rt = armOnto(J, shR, grip, gz2, [0, -PALM_C * 0.6], -1.3, hp("grip", -1, false), [-1, 1, 0.1]);
    if (f < 446) aR = mixUp(J, shR, aR, Rt, toPot, 0.04);
    else aR = mixUp(J, shR, Rt, rest(shR, -1), back, 0.04);
    if (f >= 424 && f < 446) {
      const w = 0.16 * UM * pk, tl = 0.75 * S.pour + 0.06 * Math.sin(f * 0.6) * S.pour;
      teapot = { g: palmOf(aR), w, tilt: tl };
      // the spout tip (card units) for the droplets
      const c0: P2 = [w * 0.62 + w * 0.74, 0.05 * w - 0.27 * w], g = teapot.g;
      spout = [g[0] + c0[0] * Math.cos(tl) - c0[1] * Math.sin(tl), g[1] + c0[0] * Math.sin(tl) + c0[1] * Math.cos(tl)]; spoutZ = gz2;
    }
  }
  // ---- THE WAVE (497-506): the RIGHT open palm at shoulder height ----
  if (S.wave > 0.001) {
    const wv = Math.sin(((f - 496) / 4) * Math.PI) * 0.25 * S.wave;
    aR = mixUp(J, shR, aR, arm3(J, shR, Wm(shR, -0.19, -0.13, 0.1), [-1, 0.6, -0.3], hp("flat", -1, true), { ha: -0.2 + wv }), S.wave, 0.03);
  }
  // ---- THE NEWSPAPER (506-544): the RIGHT takes it off the table, holds it at chest height below the chin, reads, puts it back ----
  const pw = J.w3(PAPER_REST()) as T3, pP = J.pr(pw), pz = 0.4 * pw[2], pkk = J.k(pz);
  const toPaper = k1(f, [[505, 0], [510, 1]]), readK = k1(f, [[510, 0], [515, 1], [535, 1], [540, 0]]), fromPaper = k1(f, [[540, 0], [546, 1]]);
  if (f >= 505 && f < 547) {
    const readP: P2 = [Bp.torso[0] - 0.1 * UM, Bp.torso[1] - 0.04 * UM];
    const g: P2 = mixP([pP[0], pP[1] - 0.01 * UM * pkk], readP, readK), z = lerp(pz, 0.2 * UM, readK);
    const Rp = armOnto(J, shR, g, z, [0, -PALM_C * 0.6], -0.4 - 0.5 * (1 - readK), hp("grip", -1, false), [-1, 1, 0.1]);
    if (f < 540) aR = mixUp(J, shR, aR, Rp, toPaper, 0.04);
    else aR = mixUp(J, shR, Rp, rest(shR, -1), fromPaper, 0.04);
    if (f >= PAPER_HELD[0] && f < PAPER_HELD[1]) {
      const k = lerp(pkk, J.k(z), readK);
      paper = { g: palmOf(aR), w: 0.3 * UM * k * lerp(0.6, 1, readK), h: 0.2 * UM * k, tilt: lerp(-0.1, -0.12, readK) + 0.02 * Math.sin(f * 0.12) };
    }
  }
  // ---- THE MEME "THE TOTALLY-NORMAL SIP" (547-586): the RIGHT fingers take the cup by its handle, lift it FROM BELOW to the moustache,
  //      hold (the sip), lower it back onto the saucer; ONE slow knowing nod ----
  if (f >= 546 && saucer && cup) {
    const sip = M.sip, sd0 = saucer.c, cOn: P2 = [sd0[0] + 0.01 * UM, sd0[1] - 0.012 * UM];
    const mouth = rotP([hc[0], hc[1] + 0.62 * a], hc, tilt);
    const cAt: P2 = [mouth[0] + 0.015 * UM, mouth[1] + 0.06 * UM];
    const take = k1(f, [[546, 0], [550, 1], [572, 1], [578, 0]]);
    // the path rises from BELOW: straight up from the saucer to under the mouth, then the last bit in
    const cc: P2 = [lerp(cOn[0], cAt[0], sm(sip * 1.4)), lerp(cOn[1], cAt[1], sip)];
    const cw2 = cupW * lerp(cup.w / cupW, 1.12, sip);
    cupFront = sip > 0.02;
    cup = { c: cc, w: cw2, tilt: -0.22 * k1(f, [[556, 0], [559, 1], [565, 1], [568, 0]]) };
    const handleP: P2 = [cc[0] - cw2 * 0.78, cc[1] - cw2 * 0.36];
    const Rc = armOnto(J, shR, handleP, 0.2 * UM, [0, -PALM_C * 0.5], -0.9, hp("grip", -1, false), [-1, 1, 0.1]);
    aR = mixUp(J, shR, aR, Rc, take, 0.03);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the face ----
  const lk = S.look;
  let fdx = lk === 2 ? 0 : 0.05 * Math.max(-1, Math.min(1, lk));
  let look: P2 = [0.7 * Math.max(-1, Math.min(1, lk)), lk < 0 ? 0.2 * -lk : 0];
  let brow: [number, number] = [-4, -4], m: CMouth = "smile", mK = 1, bot = 0.1, wide = 0, blush = 0.2, sq = 0;
  if (proudK > 0.01) { m = "grin"; brow = [-12, -12]; bot = 0.35 * proudK; blush = 0.45; }
  if (f >= 318 && f < 341) { m = f < 326 ? "o" : "grin"; brow = [-13, -13]; wide = f < 330 ? 0.3 : 0.1; bot = 0; }
  if (f >= 341 && f < 372) { // THE ROLL: the room turns round him: eyes follow it round (a slow circle), a round "o"
    const u = (f - 341) / 31; look = [0.8 * Math.sin(u * Math.PI * 1.6), -0.7 * Math.cos(u * Math.PI * 1.6)]; m = "o"; wide = 0.45; brow = [-16, -16];
  }
  if (S.dizzy > 0.01 && f >= 372 && f < 452) {
    // woozy: round open eyes drifting, a brave wobbly little smile, worried brows
    look = [0.5 * Math.sin(f * 0.17), 0.3 * Math.cos(f * 0.13)]; m = "wobble"; wide = 0.3 * S.dizzy; brow = [-14, -6]; bot = 0;
    if (f >= 412) { look = [lerp(look[0], -0.6, k1(f, [[412, 0], [416, 1]])), lerp(look[1], 0.3, k1(f, [[412, 0], [416, 1]]))]; m = "smile"; }
    if (f >= 438) { look = [0.55, 0.75]; m = "tight"; brow = [-15, -4]; }   // eyes the flooded saucer, sheepish
  }
  if (bump > 0.05) { m = "o"; wide = Math.max(wide, 0.5 * bump); brow = [-18, -18]; sq = 0.04 * bump; }
  if (S.smile > 0.01 && f >= 452) { m = "smile"; brow = [lerp(-4, -8, S.smile), lerp(-4, -8, S.smile)]; bot = 0.25 * S.smile; blush = 0.3; look = [lerp(look[0], 0.7 * Math.max(-1, Math.min(1, lk)), S.smile), 0]; }
  if (S.wave > 0.3) { m = "grin"; brow = [-12, -12]; bot = 0.35; }
  if (S.read > 0.01) { look = [lerp(look[0], -0.45, S.read), lerp(look[1], 0.75, S.read)]; brow = [lerp(brow[0], -12, S.read), lerp(brow[1], -3, S.read)]; m = "smile"; fdx = lerp(fdx, -0.02, S.read); }
  if (M.on > 0.01) {
    // THE MEME: eyes round, open + LEVEL at the lens; the cup hides the mouth during the sip; then a TINY content closed smile + ONE brow up
    fdx = lerp(fdx, 0, M.look); look = [lerp(look[0], 0, M.look), lerp(look[1], 0, M.look)];
    bot = lerp(bot, 0, M.look); wide = 0.12; m = M.smile > 0.3 ? "smile" : "flat"; mK = M.smile > 0.3 ? 0.55 : 0.6;
    brow = [lerp(-4, -13, M.brow), -4]; blush = lerp(blush, 0.15, M.on);
    tilt += 0.05 * M.nod;
  }
  const bl = M.on > 0.01 || bump > 0.05 ? 0 : sciBlinkAt(t);
  const s: SciS = { pelvis, lean, aR, aL, hdy: hdy + 0.0, hdx, tilt, eyes: eyes2(bl, look, { bot: bot * (1 - bl), wide }), brow, m, mK, fdx, legs, sq, blush, gog, saucer, cup, teapot, paper, cupFront, onPalm: f >= 420 };
  return { s, J, K, spout, spoutZ };
};
const sciPts = (s: SciS): P2[] => {
  const hc = sciHC(s), r = HEAD_A, pts: P2[] = [[hc[0] - 1.5 * r, hc[1] - 1.5 * r], [hc[0] + 1.5 * r, hc[1] + 1.1 * r], ...armPts([s.aR, s.aL]), [300, 990], [300 - 0.3 * UM, 900], [300 + 0.3 * UM, 900]];
  if (s.saucer) pts.push([s.saucer.c[0] - s.saucer.w * 0.6, s.saucer.c[1] - s.saucer.w * 0.8], [s.saucer.c[0] + s.saucer.w * 0.6, s.saucer.c[1] + s.saucer.w * 0.3]);
  if (s.cup) pts.push([s.cup.c[0] - s.cup.w, s.cup.c[1] - s.cup.w], [s.cup.c[0] + s.cup.w, s.cup.c[1] + s.cup.w * 0.3]);
  if (s.teapot) pts.push([s.teapot.g[0] - s.teapot.w * 0.4, s.teapot.g[1] - s.teapot.w * 0.9], [s.teapot.g[0] + s.teapot.w * 1.7, s.teapot.g[1] + s.teapot.w * 1.2]);
  if (s.paper) pts.push([s.paper.g[0] - s.paper.w * 0.3, s.paper.g[1] - s.paper.h * 1.3], [s.paper.g[0] + s.paper.w * 1.2, s.paper.g[1] + s.paper.h * 0.4]);
  if (s.gog) pts.push([s.gog.c[0] - (s.gog.ex + s.gog.r * 2), s.gog.c[1] - s.gog.r * 1.5], [s.gog.c[0] + (s.gog.ex + s.gog.r * 2), s.gog.c[1] + s.gog.r * 1.5]);
  return pts;
};

// ======================================================================================================================
// THE CONTRACT HELPERS + udChars
// ======================================================================================================================
export type UdWho = "brainy" | "sci";
type AnyPlan = { kind: "b"; P: BPlan } | { kind: "s"; P: SPlan };
const CACHE = new Map<string, AnyPlan>();
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const planFor = (id: number, t: number, who: string, C?: V3): AnyPlan => {
  const Cc = C ?? camOf(id, F(t)).C, key = `${id}|${who}|${t.toFixed(4)}|${ck(Cc)}`;
  let P = CACHE.get(key);
  if (!P) {
    P = who === "brainy" ? { kind: "b", P: brainyPlan(id, t, Cc) } : { kind: "s", P: sciPlan(id, t, Cc) };
    if (CACHE.size > 120) CACHE.clear();
    CACHE.set(key, P);
  }
  return P;
};
/** the drawn head centre (world, UNFLIPPED) of a supporting character (Brainy: his face centre) */
export const udCharHead = (id: number, t: number, who: UdWho | string): V3 => {
  const A = planFor(id, t, who);
  if (A.kind === "b") { const fc = brainyFace(A.P.s); return A.P.J.world([fc[0], fc[1], 0]); }
  const hc = sciHC(A.P.s); return A.P.J.world([hc[0], hc[1], 0]);
};
/** a supporting character's hand (world, UNFLIPPED, the palm centre). side R = his RIGHT (screen-left), L = his LEFT. BRAINY: L = THE FLIP
 *  SLAP (ON 182 its palm sits on story flipBtnPt's screen spot); THE SCIENTIST: L = the saucer palm, R = the cup / teapot / paper */
export const udHandAt = (id: number, t: number, who: UdWho | string, side: "R" | "L" = "R"): V3 => {
  const A = planFor(id, t, who);
  const arm = side === "R" ? A.P.s.aR : A.P.s.aL;
  const J = A.P.J, q = palmOf(arm);
  return J.world(J.un(q, arm.W[2]));
};
/** (fx: the tea miss) the teapot's SPOUT tip + the saucer's centre (world, UNFLIPPED; shot 3 while poured; null otherwise) */
export const spoutAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const A = planFor(id, t, "sci");
  if (A.kind !== "s" || !A.P.spout) return null;
  return A.P.J.world(A.P.J.un(A.P.spout, A.P.spoutZ ?? 0));
};
export const saucerAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const A = planFor(id, t, "sci");
  if (A.kind !== "s" || !A.P.s.saucer) return null;
  const c = A.P.s.saucer.c;
  return A.P.J.world(A.P.J.un([c[0] + A.P.s.saucer.w * 0.25, c[1] - A.P.s.saucer.w * 0.04], 0.2 * UM));
};

/** every supporting character's cards. The scientist's go through `flip` (cast.ts flipPlaces: he stays upright while the study rolls) */
export const udChars = (P: Place[], B: CamB, id: number, t: number, C: V3, flip?: (i0: number) => void) => {
  if (id === 2) {
    const A = planFor(id, t, "brainy", C);
    if (A.kind === "b") {
      const { s, K } = A.P;
      const key = fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) });
      windowed(P, B, `brainy|${key}`, K, bbOf(brainyBodyPts(s), 0.06 * UM), (p) => drawBrainyBody(p, s), { shadow: false, cap: 2048 });
      // the arms on a card moved nearer the lens (it looks identical): his palm lands ON TOP of the dome, in front of it
      const K2 = nearer(K, C, 0.62);
      windowed(P, B, `brainyArms|${key}`, K2, bbOf(armPts([s.aR, s.aL]), 0.08 * UM), (p) => drawBrainyArms(p, s), { shadow: false, cap: 2048 });
    }
  }
  if (id === 3) {
    const A = planFor(id, t, "sci", C);
    if (A.kind === "s") {
      const { s, K } = A.P, i0 = P.length;
      windowed(P, B, `sci|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, K, bbOf(sciPts(s), 0.06 * UM), (p) => drawSci(p, s), { shadow: false, cap: 2048 });
      flip?.(i0);
    }
  }
};
