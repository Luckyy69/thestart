// OWNER: cast. BEAN for "Hangry" (the channel's BEAN: chili's final drawing (bean head, messy brown hair, red nose, the striped
// tee, joggers, the green headset round his neck), re-cut for a café table). Everything in BEAN units (1 unit = SU * BEAN_SC m;
// x 300 = his centre line; y 975 = his SOLES standing / his SEAT line in the seated drawings (world = origin + (975 - y) units)):
//   hHead   his head (head-local, drawn at a centre given by the caller): BEAN's eyes (fx_port drawEyeFace), continuous lids +
//           brows (no snaps), cross-faded mouths, an angry FLUSH, puffed chewing cheeks, crumbs, an eye TWITCH, a wink.
//   hSeat   SEATED at the café table (shots 1, 9): dangling shins, thighs, torso, headset. NO arms: the arms go on a FRONT card
//           projected in front of the table (hArms) so the fork reaches the plate + the sandwich crosses the table.
//   hArms   the arms (+ what the hands hold: the FORK, the SANDWICH) from shoulder + elbow + grip points (cast.ts gives the grip
//           points from world targets; the elbows come from a fixed-side 2-bone solve: they never flip).
//   hStand  STANDING (shots 5, 6): planted legs, torso, headset (the arms via hArms on the same card or a front card).
//   hRage   THE PEAK (shot 5 only): the RAGE head, 1.42x about the neck: beet red, throbbing forehead VEINS + anger crosses, hair
//           on end, bulging eyes with pin pupils under crashing brows, a HUGE square ROARING mouth (teeth, tongue, a wobbling
//           uvula), red ears venting (fx steam), sweat flecks; turned to screen-left (roaring at the empty spot). Two drawings
//           alternate SMALL parts on frame pairs (buzz: a 3-unit shudder; veins: the throb), never two heads.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, HandK, zig, cl01, lerp, limb, tapered, drawHand, HAND_WRIST, rnd } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, SIT_HEAD, leg, sneaker, torso, headset, hairCap, ear, JOG, JOG_DK, TEE, STRIPE, HAIR, staticHair } from "./cast_bean";
import { drawEyeFace, drawSandwich } from "./fx_port";

export { UP_HEAD, SIT_HEAD };
/** BEAN's eyes in head-local units: centres (+-EYE_X, EYE_Y), sclera radii, the iris radius */
export const EYE_X = 0.37 * B_A, EYE_Y = -0.05 * B_A, SCLERA: [number, number] = [24, 27];
export const IRIS_N = 12.5;
const NOSE_R = "#ff5a4a", NOSE_Y = 0.17 * B_A;
/** the shoulders (standing; seated = the same x, y SEAT_SH) */
export const SH_R: P2 = [214, 462], SH_L: P2 = [386, 462];
export const SEAT_SH_R: P2 = [222, 712], SEAT_SH_L: P2 = [390, 712];
/** upper arm + forearm lengths (units), the palm offset from the wrist */
export const L_UP = 118, L_FORE = 112, PALM = HAND_WRIST * 0.8 * 0.42;

// ---------------- arms ----------------
export type Held = { kind: "fork"; rot: number } | { kind: "sandwich"; rot: number; bite: number; w: number } | { kind: "none" };
export type ArmS = { sh: P2; el: P2; gp: P2; hand: HandK; ex: number; held?: Held; mirror: boolean; k?: number };
/** the elbow for a grip point: a 2-bone solve with the bend on a FIXED side (sd = +1 bends clockwise on screen); the hand's palm
 *  lands on gp (clamped to reach) */
export const solveArm = (sh: P2, gp: P2, sd: number): { el: P2; gp: P2 } => {
  const dx = gp[0] - sh[0], dy = gp[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, l2 = L_FORE + PALM, d = Math.min(d0, L_UP + l2 - 2), ux = dx / d0, uy = dy / d0;
  const a = (L_UP * L_UP - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L_UP * L_UP - a * a));
  return { el: [sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], gp: [sh[0] + ux * d, sh[1] + uy * d] };
};
const fork = (p: Pen, rot: number) => local(p, 0, 0, rot, () => {
  // a chunky silver fork gripped at its handle (origin), tines toward +y (down)
  p.poly(rrect(-7, -58, 7, 30, 6), "#c8ccd8", 4);
  p.stroke([[-2, -50], [-2, 22]], 3, rgba(WHITE, 0.8));
  p.poly([[-16, 30], [16, 30], [18, 44], [-18, 44]], "#d8dce6", 4);
  for (const x of [-15, -5, 5, 15]) { p.poly(rrect(x - 3.5, 40, x + 3.5, 86, 3), "#e4e8f0", 3.5); }
});
const heldDraw = (p: Pen, h: Held, gp: P2, behind: boolean) => {
  if (h.kind === "fork") { if (behind) local(p, gp[0], gp[1] - 6, 0, () => fork(p, h.rot)); }
  else if (h.kind === "sandwich" && !behind) drawSandwich(p.g, gp[0], gp[1] - h.w * 0.22, h.w, h.rot, { bite: h.bite });
};
/** one arm: skin forearm, the striped tee sleeve, the hand; the fork goes behind the fist, the sandwich in front of the palm */
export const hArm = (p: Pen, A: ArmS) => {
  const d: P2 = [A.gp[0] - A.el[0], A.gp[1] - A.el[1]], l = Math.hypot(d[0], d[1]) || 1, wr: P2 = [A.gp[0] - (d[0] / l) * PALM, A.gp[1] - (d[1] / l) * PALM];
  if (A.held) heldDraw(p, A.held, A.gp, true);
  limb(p, [A.sh, A.el, wr], SKIN_B, 38, 5);
  const e = mixP(A.sh, A.el, 0.46);
  limb(p, [A.sh, e], TEE, 58, 5);
  const m = mixP(A.sh, e, 0.55), dd: P2 = [e[0] - A.sh[0], e[1] - A.sh[1]], dl = Math.hypot(dd[0], dd[1]) || 1, nn: P2 = [-dd[1] / dl, dd[0] / dl];
  p.stroke([[m[0] + nn[0] * 24, m[1] + nn[1] * 24], [m[0] - nn[0] * 24, m[1] - nn[1] * 24]], 11, rgba(STRIPE, 0.9));
  const an0 = Math.atan2(wr[0] - A.el[0], -(wr[1] - A.el[1])) + A.ex, an = A.hand === "thumbup" ? Math.max(-0.4, Math.min(0.45, an0)) : an0;   // the thumb never points down
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, SKIN_B, A.mirror)), 0.42 * (A.k ?? 1));
  if (A.held) heldDraw(p, A.held, A.gp, false);
};

// ---------------- the head ----------------
export type Mouth = "meh" | "flat" | "tight" | "smirk" | "grin" | "ooh" | "wobble" | "chew" | "grit" | "ouch" | "pout" | "smile" | "content" | "chomp" | "squiggle"
  /** (shower) singing: an open "ah" (sing) / a rounder "oh" (singB) / a deep fat "OOM" (boom) / a strained crack (crack) */
  | "sing" | "singB" | "boom" | "crack";
export type HeadS = {
  light: number; ph: number;
  /** iris radius, the shared look (x +1 = screen right) */ R: number; look: P2;
  /** lids 0..1; bulge 0..1 (bigger whites + pin pupils) */ top: number; bot: number; bulge: number;
  /** brows: inner + outer dy (units, + = down); asym: the screen-left brow up by this */ brow: [number, number]; asym: number;
  mouth: Mouth; mouthB?: Mouth; mouthK?: number;
  tilt: number;
  /** angry red flush 0..1; puffed chewing cheeks 0..1; crumbs on the cheek 0..1; the eye twitch (0/1: the screen-left lower lid
   *  jumps); a happy wink of the screen-right eye 0..1; a little anger cross on the temple 0..1; sweat 0..1 */
  flush: number; cheeks: number; crumbs: number; twitch: number; wink: number; cross: number; sweat: number;
  /** (shower) both eyes squeezed shut in bliss 0..1 (happy upturned arcs; cross-faded with the open eyes) */ shut?: number;
  /** (shower) the SHOWER look: 1 = a pink frilly shower cap + a lathered shampoo-foam pompadour (foam = its jiggle phase 0..1) */ cap?: number; foam?: number;
  /** (shower) the wet look: little water drops on the cheeks */ wet?: number;
};
export const headDefaults = (light: number, ph: number): HeadS => ({
  light, ph, R: IRIS_N, look: [0, 0], top: 0, bot: 0, bulge: 0, brow: [0, 0], asym: 0, mouth: "meh", tilt: 0, flush: 0, cheeks: 0, crumbs: 0, twitch: 0, wink: 0, cross: 0, sweat: 0,
});
const MOUTH_C = "#5a1424", TONGUE_C = "#ff6f86";
const mouthC = (p: Pen, kind: Mouth, mx: number, my: number, ph: number) => {
  switch (kind) {
    case "meh": p.stroke(thru([mx - 20, my + 6], [mx, my + 2], [mx + 20, my + 6], 8), 7); break;
    case "flat": p.stroke([[mx - 18, my + 3], [mx + 18, my + 3]], 7); break;
    case "tight": p.stroke(thru([mx - 14, my + 4], [mx, my + 1], [mx + 14, my + 5], 8), 7); break;
    case "pout": p.stroke(thru([mx - 12, my + 8], [mx - 2, my - 2], [mx + 12, my + 6], 8), 7); p.arc(mx + 14, my + 3, 4, 5, 270, 450, 3); break;
    case "smirk": p.stroke(thru([mx - 24, my + 2], [mx + 2, my + 12], [mx + 28, my - 6], 8), 7); p.arc(mx + 31, my - 3, 5, 6, 270, 450, 3.5); break;
    case "smile": p.stroke(thru([mx - 24, my], [mx, my + 16], [mx + 24, my], 10), 7); break;
    case "content": { p.stroke(thru([mx - 26, my - 2], [mx, my + 14], [mx + 26, my - 2], 10), 7); for (const sd of [-1, 1]) p.arc(mx + sd * 28, my - 1, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break; }
    case "grin": {
      const m: P2[] = [...thru([mx - 30, my - 2], [mx, my + 22], [mx + 30, my - 2], 12), ...thru([mx + 30, my - 2], [mx, my + 4], [mx - 30, my - 2], 10).slice(1)];
      p.poly(m, MOUTH_C, 5); p.clip(m, () => { p.poly(rrect(mx - 30, my - 6, mx + 30, my + 6, 3), WHITE, 0); p.ell(mx + 4, my + 20, 14, 8, TONGUE_C, 0); }); p.poly(m, null, 5); break;
    }
    case "grit": case "ouch": { // gritted teeth: a wide bar of teeth; "ouch" = a wobbly grimace
      const w = kind === "ouch" ? 30 : 26, h = kind === "ouch" ? 13 : 10, wob = kind === "ouch" ? (ph ? 3 : -3) : 0;
      const m: P2[] = [...thru([mx - w, my + 2 + wob], [mx, my - h - 2], [mx + w, my + 2 - wob], 10), ...thru([mx + w, my + 2 - wob], [mx, my + h + 6], [mx - w, my + 2 + wob], 10).slice(1)];
      p.poly(m, WHITE, 5);
      p.clip(m, () => { p.stroke([[mx - w, my + 2], [mx + w, my + 2]], 3, INK); for (let i = -2; i <= 2; i++) p.stroke([[mx + i * w * 0.36, my - h], [mx + i * w * 0.36, my + h + 4]], 2.6, INK); });
      p.poly(m, null, 5); break;
    }
    case "ooh": p.ell(mx, my + 4, 9, 11, MOUTH_C, 5); break;
    case "wobble": { const q: P2[] = []; for (let i = 0; i <= 12; i++) q.push([mx - 22 + i * 3.7, my + 4 + 3.6 * Math.sin(i * 1.6 + (ph ? 0.9 : 0)) - 5 * Math.sin((i / 12) * Math.PI)]); p.stroke(q, 7); break; }
    case "squiggle": { const q: P2[] = []; for (let i = 0; i <= 12; i++) q.push([mx - 20 + i * 3.4, my + 4 + 4 * Math.sin(i * 1.3)]); p.stroke(q, 6.5); break; }
    case "chew": { const o = ph ? 4 : -2; p.stroke(thru([mx - 18, my + 5 + o * 0.5], [mx, my + 10 + o], [mx + 18, my + 5 + o * 0.5], 8), 7); break; }
    case "sing": case "singB": case "boom": case "crack": {
      // an open singing mouth: "sing" a tall "ah" (top teeth, tongue), "singB" a round "oh", "boom" a wide deep "OOM", "crack" a
      // strained lopsided squawk
      const w = kind === "boom" ? 30 : kind === "singB" ? 17 : kind === "crack" ? 24 : 22, h = kind === "boom" ? 26 : kind === "singB" ? 24 : kind === "crack" ? 22 : 30;
      const cy = my + 10, sk = kind === "crack" ? (ph ? 4 : -4) : 0;
      const m: P2[] = [];
      for (let i = 0; i < 36; i++) { const t = (i / 36) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t); m.push([mx + c * w + (sn > 0 ? 0 : sk * c), cy + sn * h * (sn < 0 ? 0.72 : 1) + (kind === "crack" ? c * 6 : 0)]); }
      p.poly(m, MOUTH_C, 5);
      p.clip(m, () => {
        p.ell(mx, cy + h * 0.75, w * 0.78, h * 0.42, TONGUE_C, 0);
        if (kind !== "singB") p.poly(rrect(mx - w * 0.8, cy - h, mx + w * 0.8, cy - h * 0.48, 4), WHITE, 0);
        if (kind === "crack") p.ell(mx + 2, cy - h * 0.25, 4, 7, "#ff5a78", 2.5);
      });
      p.poly(m, null, 5);
      break;
    }
    case "chomp": p.stroke(thru([mx - 24, my + 4], [mx, my + 10], [mx + 24, my + 4], 10), 8); p.stroke(thru([mx - 10, my + 14], [mx, my + 17], [mx + 10, my + 14], 6), 3.5, rgba(INK, 0.6)); break;
  }
};
const browPair = (p: Pen, ex: number, ey: number, b: [number, number], asym: number, lift = 0) => {
  for (const s of [-1, 1]) {
    const x = s * ex, by = ey - SCLERA[1] - 11 - lift + (s < 0 ? -asym : 0.5 * asym);
    tapered(p, [x - s * 15, by + b[0]], [x + s * 17, by + b[1]], 12, 7, INK);
  }
};
/** BEAN's head drawn at H (units) */
export const hHead = (p: Pen, s: HeadS, H: P2) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, g = p.g;
  local(p, H[0], H[1], s.tilt, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      if (s.flush > 0.01) { glow(p, 0, 0.2 * a, 1.25 * a, "#ff2a3a", 0.5 * s.flush); for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.32 * a, 0.3 * a, "#ff3a5a", 0.6 * s.flush); }
      if (s.cheeks > 0.01) for (const sd of [-1, 1]) glow(p, sd * 0.58 * a, 0.42 * a, 0.3 * a, "#ff7a8a", 0.45 * s.cheeks);
      glow(p, 0.6 * a, 0.36 * a, 0.22 * a, "#ff7a8a", 0.3); glow(p, -0.6 * a, 0.36 * a, 0.22 * a, "#ff7a8a", 0.3);
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // puffed chewing cheeks (inside the jaw line)
    if (s.cheeks > 0.02) for (const sd of [-1, 1]) { const r = 0.2 * a * s.cheeks; p.ell(sd * 0.56 * a, 0.46 * a, r, r * 0.85, skin, 4); p.ell(sd * 0.56 * a, 0.48 * a, r * 0.6, r * 0.45, rgba("#ff8a9a", 0.5), 0); }
    // the eyes
    const ex = EYE_X, ey = EYE_Y, bu = s.bulge, scl: [number, number] = [SCLERA[0] * (1 + 0.32 * bu), SCLERA[1] * (1 + 0.36 * bu)];
    for (const sd of [-1, 1]) {
      const wk = sd > 0 ? cl01(s.wink) : 0;
      const top = sd < 0 && s.twitch ? Math.max(s.top, 0.3) : s.top, bot = sd < 0 && s.twitch ? Math.max(s.bot, 0.5) : s.bot;
      if (wk > 0.5) { p.arc(sd * ex, ey + 6, 18, 12, 200, 340, 6); continue; }   // a happy closed wink
      const sh = cl01(s.shut ?? 0);
      // (QA B#8) no alpha dissolve (it read as round spectacles): `shut` < 0.8 lowers the LIDS over the open eye (0.5 = a content
      // half-closed look), >= 0.8 swaps to the blissful arcs
      if (sh < 0.8) drawEyeFace(g, sd * ex, ey, s.R * (1 - 0.3 * bu), { look: s.look, sclera: scl, top: Math.max(top, wk, Math.min(0.995, sh / 0.8)), bot, skin, ink: 4.2, pupil: 0.4 - 0.16 * bu });
      // blissful shut eyes: upturned arcs + two lashes each
      if (sh >= 0.8) alpha(p, 1, () => { p.arc(sd * ex, ey + 8, 20, 14, 196, 344, 6.5); for (const k of [0, 1]) { const an = (sd < 0 ? 200 : 340) * Math.PI / 180 + sd * (k ? 0.18 : -0.1), r = 21; p.stroke([[sd * ex + Math.cos(an) * r, ey + 8 + Math.sin(an) * 14], [sd * ex + Math.cos(an) * (r + 9) + sd * 3, ey + 8 + Math.sin(an) * 14 - 6]], 4, INK); } });
    }
    browPair(p, ex, ey, s.brow, s.asym, 9 * bu);
    // the eye twitch tick marks (two drawings)
    if (s.twitch) for (let i = 0; i < 3; i++) { const an = -2.6 + i * 0.5; p.stroke([[-ex + Math.cos(an) * 38, ey + Math.sin(an) * 40], [-ex + Math.cos(an) * 50, ey + Math.sin(an) * 52]], 4.5, INK); }
    // the mouth (cross-fade: the outgoing one fades first)
    const mx = 0, my = 0.45 * a, mk = s.mouthB ? cl01(s.mouthK ?? 0) : 0;
    if (mk < 0.999) alpha(p, 1 - mk, () => mouthC(p, s.mouth, mx, my, s.ph));
    if (mk > 0.001 && s.mouthB) alpha(p, mk, () => mouthC(p, s.mouthB as Mouth, mx, my, s.ph));
    // crumbs on the cheek
    if (s.crumbs > 0.01) alpha(p, s.crumbs, () => { for (const [x, y, r] of [[0.34, 0.5, 5], [0.42, 0.42, 3.5], [0.3, 0.6, 3]] as const) p.ell(x * a, y * a, r, r * 0.8, "#e8b060", 2); });
    // the red nose
    p.ell(0, NOSE_Y, 15.5, 12.5, NOSE_R, 4.5);
    p.ell(-4.5, NOSE_Y - 4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0);
    if ((s.cap ?? 0) > 0.5) capFoam(p, a, lt, s.foam ?? 0, 0.55); else hairCap(p, a, lt);
    if ((s.wet ?? 0) > 0.02) alpha(p, s.wet ?? 0, () => { for (const [x, y, r] of [[-0.7, 0.05, 1], [0.78, -0.12, 0.8], [0.62, 0.5, 0.7]] as const) wetDrop(p, x * a, y * a, 11 * r); });
    if (s.cross > 0.02) local(p, 0.62 * a, -0.62 * a, 0.3, () => { const k = 0.6 + 0.5 * s.cross + (s.ph ? 0.08 : 0); for (const r of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) local(p, 0, 0, r, () => p.stroke(thru([4 * k, -16 * k], [9 * k, -9 * k], [16 * k, -4 * k], 5), 6, "#e8102e")); });
    if (s.sweat > 0.05) local(p, -0.92 * a, -0.42 * a + (s.ph ? 3 : 0), -0.3, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.6 + 0.5 * s.sweat);
  });
  p.ol = olS;
};

// ---------------- (shower) the SHOWER CAP + the SHAMPOO FOAM ----------------
const CAP = "#ff8ac0", CAP_DK = "#e0558f", FOAM = "#ffffff", FOAM_SH = "#cfe6ff";
/** a little water drop (a shiny teardrop) */
export const wetDrop = (p: Pen, x: number, y: number, r: number) => { p.poly([[x, y - r * 1.5], [x + r * 0.85, y + r * 0.2], [x, y + r], [x - r * 0.85, y + r * 0.2]], "#bfeaff", 3); p.ell(x - r * 0.25, y, r * 0.22, r * 0.32, rgba(WHITE, 0.9), 0); };
/** a cloud of foam bubbles (head-local): n puffs on an arc, white with blue-grey shade + glossy dots; ph jiggles them */
export const foamPuffs = (p: Pen, pts: [number, number, number][], ph: number, seed = 3) => {
  // shade pass (offset down-right) then the white puffs, then glossy dots: one merged-looking foam mass with an ink rim
  for (const [x, y, r] of pts) p.ell(x, y, r + 5, r * 0.94 + 5, INK, 0);
  for (const [x, y, r] of pts) p.ell(x, y, r, r * 0.94, FOAM_SH, 0);
  pts.forEach(([x, y, r], i) => { const j = Math.sin(ph * Math.PI * 2 + i * 1.7) * r * 0.05; p.ell(x - r * 0.12 + j, y - r * 0.14, r * 0.82, r * 0.76, FOAM, 0); });
  pts.forEach(([x, y, r], i) => { if (rnd(seed, i) > 0.35) { p.ell(x - r * 0.38, y - r * 0.4, r * 0.16, r * 0.12, rgba("#ffffff", 1), 0); p.arc(x + r * 0.1, y + r * 0.05, r * 0.5, r * 0.45, 20, 80, 2.4, rgba("#9ab8e0", 0.6)); } });
};
/** the pink frilly SHOWER CAP (little ducks on it) with SHAMPOO FOAM bursting out of its front (k = how much foam: 0.55 the
 *  shower pompadour, 1.6 the DIVA's rock mane). Head-local units (head centre 0,0, half-width a) */
export const capFoam = (p: Pen, a: number, lt: number, ph: number, k: number) => {
  // foam spilling out round the sides (behind the cap rim)
  const side: [number, number, number][] = [];
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) side.push([sd * (0.96 + 0.1 * i * k) * a, (-0.42 + 0.2 * i) * a, (0.2 + 0.04 * k) * a * (1 - 0.15 * i)]);
  foamPuffs(p, side, ph, 5);
  // the cap dome (back of the head) + its duck dots
  const dome: P2[] = [...thru([-1.08 * a, -0.34 * a], [-0.98 * a, -1.22 * a], [0, -1.32 * a], 12), ...thru([0, -1.32 * a], [0.98 * a, -1.22 * a], [1.08 * a, -0.34 * a], 12).slice(1)];
  p.gradFill(dome, CAP, CAP_DK, lt, 0.35); p.poly(dome, null, 5);
  p.clip(dome, () => { for (const [x, y] of [[-0.6, -0.8], [0.15, -1.05], [0.7, -0.66], [-0.2, -0.62]] as const) { p.ell(x * a, y * a, 0.1 * a, 0.08 * a, "#ffd23a", 2.5); p.ell(x * a + 0.08 * a, y * a - 0.07 * a, 0.06 * a, 0.055 * a, "#ffd23a", 2.5); p.dot(x * a + 0.14 * a, y * a - 0.07 * a, 3, "#ff7a1a"); } });
  // the frilly elastic rim across the forehead
  const fr: P2[] = [];
  for (let i = 0; i <= 22; i++) { const u = i / 22, x = (-1.12 + 2.24 * u) * a, y = -0.36 * a - 0.2 * a * Math.sin(u * Math.PI) + (i % 2 ? 0.07 * a : -0.03 * a); fr.push([x, y]); }
  for (let i = 22; i >= 0; i--) { const u = i / 22, x = (-1.08 + 2.16 * u) * a, y = -0.5 * a - 0.2 * a * Math.sin(u * Math.PI); fr.push([x, y]); }
  p.poly(fr, "#ffc8e0", 4.5);
  // THE FOAM bursting out of the cap's top front: a pompadour (k small) / a towering rock mane (k big)
  const top: [number, number, number][] = [];
  const n = Math.round(5 + 4 * k);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), x = (-0.7 + 1.4 * u) * a * (0.8 + 0.25 * k), lift = Math.sin(u * Math.PI);
    top.push([x, (-1.05 - 0.45 * k * lift) * a + 0.08 * a * rnd(7, i), (0.24 + 0.1 * k * lift) * a * (0.85 + 0.3 * rnd(11, i))]);
    if (k > 1) top.push([x * 0.8 + 0.1 * a * (rnd(13, i) - 0.5), (-1.25 - 0.95 * k * lift) * a, (0.2 + 0.1 * k * lift) * a]);
  }
  foamPuffs(p, top, ph, 9);
  // a few loose bubbles popping off the foam
  for (let i = 0; i < (k > 1 ? 6 : 3); i++) { const x = (-0.9 + 1.8 * rnd(17, i)) * a * (0.8 + 0.3 * k), y = (-1.5 - 0.9 * k * rnd(19, i)) * a - (ph * 0.2 * a); p.ell(x, y, 0.07 * a, 0.07 * a, rgba("#e8f6ff", 0.5), 3); p.ell(x - 0.025 * a, y - 0.025 * a, 0.022 * a, 0.018 * a, WHITE, 0); }
};

// ---------------- SEATED body (no arms) ----------------
export const hSeat = (p: Pen, light: number, slump = 0) => {
  const olS = p.ol; p.ol = 5; const H = SIT_HEAD;
  for (const sd of [-1, 1]) {
    const kx = 300 + sd * 82, fx = kx + sd * 6;
    leg(p, [[kx, 950], [kx + sd * 2, 1040], [fx, 1100]], 58);
    sneaker(p, [fx - sd * 6, 1142], sd, sd * 0.1);
  }
  p.ell(306, 934, 112, 44, JOG, 5);
  p.poly(rrect(214, 892, 398, 914, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  for (const sd of [-1, 1]) { p.ell(300 + sd * 84, 948, 46, 40, JOG, 5); p.stroke(thru([300 + sd * 62, 934], [300 + sd * 88, 944], [300 + sd * 106, 960], 6), 3, rgba(JOG_DK, 0.5)); }
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 690 + slump, 14), SKIN_B, 4.5);
  torso(p, [306, 772 + slump], 104, 112, light, -0.03);
  headset(p, [H[0], H[1] + slump * 0.5], B_A);
  p.ol = olS;
};

// ---------------- STANDING body (no arms) ----------------
/** standing (shots 5, 6): stance 0..1 = a wide boxer stance (knees bent), buzz = the 2-drawing rage shudder (legs only twitch) */
export const hStand = (p: Pen, light: number, stance: number, buzz: number) => {
  const olS = p.ol; p.ol = 5; const H = UP_HEAD;
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662], jj = buzz && stance > 0.5 ? (sd < 0 ? 3 : -3) : 0;
    const knee: P2 = [300 + sd * (46 + 30 * stance) + jj, 806 + 6 * stance], foot: P2 = [300 + sd * (44 + 48 * stance), 950];
    leg(p, [hip, knee, foot], 64);
    if (stance > 0.2) p.ell(knee[0], knee[1], 36, 32, JOG, 0);
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, sd * 0.12 * stance);
  }
  p.ell(300, 650, 98, 46, JOG, 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  torso(p, [300, 540], 100, 112, light, buzz && stance > 0.5 ? 0.02 : 0);
  headset(p, [H[0], H[1]], B_A);
  p.ol = olS;
};

// ---------------- THE PEAK: the RAGE head ----------------
export const RAGE_K = 1.08;
export const RAGE_N: P2 = [300, 452];
/** the rage head's centre (units) */
export const RAGE_HEAD: P2 = [300, 375];   // hunched: the head sinks into the raised shoulders (keeps the hair in the C5meme frame)
/** an ear vent of the rage head (units; sd -1 screen-left, +1 screen-right): the STEAM jets start here */
export const RAGE_EAR = (sd: number): P2 => [300 + sd * 1.06 * B_A * RAGE_K, RAGE_HEAD[1] + 0.02 * B_A * RAGE_K];
/** the rage head's top of hair (units) */
export const RAGE_TOP = RAGE_HEAD[1] - 1.95 * B_A * RAGE_K;
export const RAGE_CHIN = RAGE_HEAD[1] + 1.25 * B_A * RAGE_K;
export type RageS = { light: number; buzz: number; veins: number; roar: number };
const BEET = "#ff4434", BEET_DK = "#c41e26", VEIN = "#a8101e";
export const hRage = (p: Pen, s: RageS) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, lt = s.light, ph = s.buzz, vn = s.veins, g = p.g, R = cl01(s.roar), T = -0.16 * a; // T: the features turned to screen-left
  local(p, RAGE_HEAD[0] + (ph ? 3 : -3), RAGE_HEAD[1] + (ph ? -2 : 1), ph ? 0.02 : -0.012, () => local(p, 0, 0, 0, () => {
    // ---- HAIR on end (behind the head) ----
    staticHair(p, a, ph, 0.5);
    // ---- the ears: beet red, a hot vent (the steam: fx) ----
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.04 * a, 0, () => {
      p.ell(0, 0, 0.2 * a, 0.27 * a, BEET, 4.5);
      p.ell(sd * 0.02 * a, 0, 0.1 * a, 0.15 * a, "#7a1018", 3.5);
      glow(p, sd * 0.06 * a, 0, 0.14 * a, "#ffffff", 0.75);
    });
    // ---- the beet-red head, the jaw dropped long for the roar ----
    const jaw = 1 + 0.16 * R;
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.04, y > 0 ? y * 1.04 * jaw : y * 1.02] as P2);
    p.shadedFill(hp, BEET, BEET_DK, lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, 0, -0.75 * a, 0.75 * a, "#ff8a5a", 0.35);
      glow(p, 0, 0.7 * a, 0.9 * a, "#8a0a14", 0.25);
      // heat shimmer streaks on the cheeks
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) p.stroke(thru([sd * (0.62 + 0.08 * k) * a + T * 0.5, 0.1 * a], [sd * (0.68 + 0.08 * k) * a + T * 0.5 + (ph ? 3 : -3), 0.22 * a], [sd * (0.62 + 0.08 * k) * a + T * 0.5, 0.34 * a], 6), 4, rgba("#ffc0a0", 0.6));
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // the hairline fringe left on the head (the rest stands up)
    p.clip(hp, () => { const fr: P2[] = [...thru([-1.05 * a, -0.25 * a], [0, -1.25 * a], [1.05 * a, -0.25 * a], 16), [0.9 * a, -0.6 * a], [0.45 * a, -0.8 * a], [0, -0.72 * a], [-0.45 * a, -0.8 * a], [-0.9 * a, -0.6 * a]]; p.poly(fr, HAIR, 4.5); });
    // ---- forehead + temple VEINS (bulging, throbbing on vn) + two anger crosses ----
    const vk = 1 + 0.14 * vn;
    for (const [x0, y0, x1, y1, w] of [[-0.42, -0.6, -0.12, -0.42, 1], [0.08, -0.62, 0.36, -0.44, 1], [-0.86, -0.2, -0.7, 0.06, 0.8], [0.74, -0.24, 0.88, 0.02, 0.8]] as const) {
      const pts = zig([x0 * a, y0 * a], [x1 * a, y1 * a], 4, 0.035 * a * vk, Math.round(x0 * 10) + 3);
      p.stroke(pts, (11 + 3 * vn) * w, VEIN); p.stroke(pts, (4.5 + 1.5 * vn) * w, "#ff7a6a");
    }
    for (const [cx0, cy0, rr] of [[0.6, -0.78, 0.16], [-0.66, -0.74, 0.13]] as const) local(p, cx0 * a, cy0 * a, 0.35, () => {
      const k = rr * a * (vn ? 1.15 : 1) / 18;
      for (const r of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) local(p, 0, 0, r, () => { const c = thru([4 * k, -18 * k], [10 * k, -10 * k], [18 * k, -4 * k], 6); p.stroke(c, 13 * k, INK); p.stroke(c, 7 * k, "#ff1a2e"); });
    });
    // ---- BULGING eyes (pin pupils glaring screen-left) under brows CRASHING down into a deep V ----
    for (const sd of [-1, 1]) {
      const cx = sd * 0.4 * a + T, cy = -0.26 * a, rx = 0.3 * a, ry = 0.33 * a;
      p.ell(cx, cy + 0.06 * a, rx * 0.98, ry * 0.6, mul(BEET, [0.75, 0.6, 0.6]), 0);
      p.ell(cx, cy, rx, ry, WHITE, 6);
      // bloodshot squiggles
      for (let i = 0; i < 3; i++) { const an = (sd < 0 ? 0.2 : 2.9) + i * 0.5; p.stroke(thru([cx + Math.cos(an) * rx * 0.95, cy + Math.sin(an) * ry * 0.95], [cx + Math.cos(an + 0.1) * rx * 0.7, cy + Math.sin(an + 0.1) * ry * 0.7], [cx + Math.cos(an) * rx * 0.55, cy + Math.sin(an) * ry * 0.55], 5), 2.2, rgba("#e8303a", 0.75)); }
      const px = cx - 0.13 * a + (ph ? 2 : -2), py = cy + 0.03 * a;
      p.ell(px, py, 0.075 * a, 0.085 * a, INK, 0);
      p.dot(px - 0.025 * a, py - 0.03 * a, 0.024 * a, WHITE);
      // the upper lid pressed down (a furious squint over the bulge)
      p.clip(ellPts2(cx, cy, rx, ry), () => p.poly([[cx - rx * 1.2, cy - ry * 1.2], [cx + rx * 1.2, cy - ry * 1.2], [cx + rx * 1.2, cy - ry * (sd < 0 ? 0.2 : 0.55)], [cx - rx * 1.2, cy - ry * (sd < 0 ? 0.55 : 0.2)]], BEET_DK, 0));
      p.ell(cx, cy, rx, ry, null, 6);
      // the brow: a thick slab crashing DOWN to the nose
      const b0: P2 = [cx - sd * 0.32 * a, cy - 0.12 * a + (sd < 0 ? 0 : 0)], b1: P2 = [cx + sd * 0.36 * a, cy - 0.5 * a];
      tapered(p, b0, b1, 26, 15, INK);
    }
    // the nose: squashed, glowing
    p.ell(T, 0.12 * a, 17, 13, "#ff2a1a", 4.5); p.ell(T - 4, 0.08 * a, 5, 3.2, rgba(WHITE, 0.85), 0);
    // ---- the HUGE square ROARING mouth (to screen-left): teeth top + bottom, the tongue, a wobbling uvula ----
    const mx = T * 1.2, top = 0.3 * a, mh = (0.34 + 0.46 * R) * a, mw = (0.5 + 0.08 * R) * a, bot = top + mh;
    const mo: P2[] = [...thru([mx - mw, top + 0.06 * a], [mx, top - 0.06 * a], [mx + mw, top + 0.06 * a], 12), ...thru([mx + mw, top + 0.06 * a], [mx + mw * 1.06, (top + bot) / 2], [mx + mw * 0.86, bot], 8).slice(1),
      ...thru([mx + mw * 0.86, bot], [mx, bot + 0.08 * a], [mx - mw * 0.86, bot], 12).slice(1), ...thru([mx - mw * 0.86, bot], [mx - mw * 1.06, (top + bot) / 2], [mx - mw, top + 0.06 * a], 8).slice(1)];
    p.poly(mo, "#3a0612", 6);
    p.clip(mo, () => {
      const gr = g.createRadialGradient(mx, (top + bot) / 2 + 0.05 * a, 0, mx, (top + bot) / 2, mw);
      gr.addColorStop(0, "#1a0208"); gr.addColorStop(0.7, "#5a0a1a"); gr.addColorStop(1, "#7a1424");
      g.fillStyle = gr; g.fillRect(mx - mw * 1.2, top - 0.1 * a, mw * 2.4, mh + 0.3 * a);
      // the uvula (wobbling on the buzz)
      local(p, mx + (ph ? 3 : -3), top + 0.06 * a, ph ? 0.12 : -0.12, () => { p.poly([[-0.05 * a, 0], [0.05 * a, 0], [0.04 * a, 0.16 * a], [0, 0.22 * a], [-0.04 * a, 0.16 * a]], "#ff5a78", 3.5); });
      // the tongue (blown flat on the floor of the mouth)
      p.ell(mx + 0.04 * a, bot - 0.02 * a, mw * 0.62, 0.16 * a, TONGUE_C, 4); p.stroke([[mx + 0.04 * a, bot - 0.1 * a], [mx + 0.04 * a, bot + 0.02 * a]], 3.5, rgba("#c8405a", 0.8));
      // square teeth: a top row + a bottom row
      for (const row of [0, 1]) {
        const y0 = row ? bot - 0.14 * a : top - 0.04 * a, y1 = row ? bot + 0.1 * a : top + 0.13 * a, n = 6;
        for (let i = 0; i < n; i++) { const x0 = mx - mw * 0.82 + (i * mw * 1.64) / n, x1 = x0 + (mw * 1.64) / n; p.poly(rrect(x0 + 1.5, y0, x1 - 1.5, y1, 5), WHITE, 3.2); }
      }
    });
    p.poly(mo, null, 6.5);
    // sweat flecks flying off the temples (two drawings)
    for (const sd of [-1, 1]) for (const k of [0, 1]) local(p, sd * (1.2 + 0.16 * k) * a + (ph ? sd * 6 : 0), (-0.62 + 0.3 * k) * a - (ph ? 6 : 0), sd * (0.5 + 0.3 * k), () => { p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5); p.ell(-3, 1, 2.5, 4, rgba(WHITE, 0.9), 0); });
  }), RAGE_K);
  p.ol = olS;
};
const ellPts2 = (cx: number, cy: number, rx: number, ry: number): P2[] => { const o: P2[] = []; for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2; o.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return o; };
void lerp; void rnd; void SH_R; void SH_L;
