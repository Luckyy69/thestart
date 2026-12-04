// OWNER: agent c (cast + fx). Every CHARACTER card for "Gut Texts" (Canvas2D cards, ink outlines). Drawings: cast_bf.ts (BEAN in his
// talent-show bow tie: standing, from behind, the sprinter crouch in profile, THE QUEASY MEME head), cast_hb.ts (BEAN's head + arms),
// cast_gut.ts (THE STOMACH, the BLOOD-CELL beans in their cars, the NERVE-CELL workers, the officer's window bust), cast_officer.ts
// (THE OFFICER). Geometry: fx_cam.ts (camera basis, card <-> world, the camera-ray projection that lands hands ON 3D handles, the
// homothety that moves a card nearer the lens without changing its look).
// CARDS: BEAN = a body card + an ARMS card 3 mm nearer + (close-ups) a sharper WINDOW card of body + arms 6 mm nearer + a sharper HEAD
// card 3.5 cm nearer (all exact homotheties of the body card about the lens: they line up perfectly). Keys start "bean". The turns
// (shot 1 back -> front, shot 11 front -> back -> front) go back -> PROFILE -> front with a width squash (never a flat card flip).
// HELD PROPS ARE DRAWN IN THE HAND on the hand's card (BEAN's phone + its chat, the stomach's phone, the officer's tiny phone).
// FEET: every sole ON y 0 (the seated stomach sits on its reel top).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage, Place } from "../bridge/cast";
import {
  BACK, HQ, GUT, NERVE, V3, FPS, OFFICER_L, RUNLEVER_L, LEVER_Y, STOM_L, TYPER_L, WORKERS, N_CARS, GAP_L, GAP_W, CURT_Z, BEAN_OUT, polyLen, smooth, clamp01,
  backAt, memeAt, hqAt, gutAt, shakeAt, carAt, nerveAt, SHOTS,
} from "./story";
import { hHead, headDefaults, HeadS, ArmS, hArm, solveArm, UP_HEAD, SH_R, SH_L } from "./cast_hb";
import { bfStand, bfBack, hBack, bfCrouch, crouchHead, hQueasy, memeU, MEME_MOUTH, POCKET_AT } from "./cast_bf";
import { SKIN_B } from "./cast_bean";
import { drawStom, StomS, StomArm, STOM_FACE, drawCar, CarView, drawWorker, WorkerPose, WORKER_FACE, drawOfficerBust, OFF_SILL_Y } from "./cast_gut";
import { drawOfficer, OfS, OfArm } from "./cast_officer";
import { edIK, ED_L1, ED_L2, ED_SR, ED_SL, ED_PALM, ED_HEAD } from "./cast_editor";
import { P2, mixP, cl01, lerp, local, HandK, FaceS } from "./cast_kit";
import { drawPhone } from "./fx_port";
import { leverHandle, switchHandle, BRAINWIN_AT } from "./body";
import { camB, CamB, Card, cardOf, unitW, worldU, nearer, zoomCard, visH, ndc, cardDist } from "./fx_cam";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const sm = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const PI = Math.PI;

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES (backstage shots 1, 4, 7, 11: story backAt.bean) */
export const BEAN_SC = 0.95;
export const beanAt = (id: number, t: number): V3 => at(BACK, ...backAt(id, t).bean);
/** THE OFFICER: shot 3 by the console (a little nearer the lever than OFFICER_L so both hands reach its handle), shots 9-10 leaning out
 *  of the BRAIN's window (a bust above the sill) */
export const OFFICER_SC = 1.3;
const OFF_X = -1.0;
const BUST_SC = 1.3, SILL_Y = BRAINWIN_AT[1] - 0.24;
export const officerAt = (id: number): V3 =>
  id === 9 || id === 10 ? [BRAINWIN_AT[0], SILL_Y - (975 - OFF_SILL_Y) * SU * BUST_SC, BRAINWIN_AT[2] + 0.16] : at(HQ, OFF_X, 0, OFFICER_L[2]);
/** THE STOMACH: gut town STOM_L (shots 2, 6, 8); shot 10 SITTING on the cable reel (stomAt = the seat top) */
export const STOM_SC = 0.8;
export const stomAt = (id: number): V3 => (id === 10 || id === 9 ? at(NERVE, TYPER_L[0], 0.42, TYPER_L[2]) : id === 2 ? at(GUT, STOM_L[0] - 0.4, 0, STOM_L[2]) : at(GUT, ...STOM_L));
export const CAR_SC = 0.55;
export const WORKER_SC = 0.7;
export type Who = "bean" | "officer" | "stomach" | "worker";

// ---------------- helpers ----------------
const lightOf = (cam: { sun?: { x: number; y: number; z: number }; right: { x: number; z: number } }) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (PI / 4)) * (PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final */
const tierFor = (B: CamB, K: Card, cap = 2048): [number, number, number] => {
  const d = Math.max(0.2, ndc(B, unitW(K, [300, 500]))[2]), pxH = ((1000 * SU * K.S) / visH(B, d)) * 2560;
  let h = 2560;
  for (const T of [400, 800, 1280, 2048, 2560]) if (pxH * 0.92 <= T) { h = T; break; }
  h = Math.min(cap, h);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** draw in a card's units onto a zoomed window card (zoomCard(K, zoom, src, at)) */
const zd = (zoom: number, src: P2, to: P2, fn: (p: Pen) => void) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(to[0], to[1]); g.scale(zoom, zoom); g.translate(-src[0], -src[1]); fn(p); g.restore();
};
/** BEAN's whole-figure transform: a width squash (turns) + a skew (the meme wobble), about his soles */
const bt = (sx: number, sk: number, fn: (p: Pen) => void) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(300, 975); g.transform(1, 0, -sk, 1, 0, 0); g.scale(sx, 1); g.translate(-300, -975); fn(p); g.restore();
};

// ---------------- BEAN's arms: eased pose keys (the elbow cross-fades between fixed-side solves: no snaps) ----------------
type AP = { gp: P2; sd: number; hand: HandK; ex: number };
const ap = (x: number, y: number, sd: number, hand: HandK, ex = 0): AP => ({ gp: [x, y], sd, hand, ex });
const mixArm = (sh: P2, mirror: boolean, A: AP, B: AP, k: number): ArmS => {
  const u = cl01(k), gp = mixP(A.gp, B.gp, u), a = solveArm(sh, gp, A.sd), b = solveArm(sh, gp, B.sd);
  return { sh, el: mixP(a.el, b.el, u), gp: a.gp, hand: u < 0.5 ? A.hand : B.hand, ex: lerp(A.ex, B.ex, u), mirror };
};
const armKeys = (sh: P2, mirror: boolean, f: number, K: [number, AP][]): ArmS => {
  if (f <= K[0][0]) return mixArm(sh, mirror, K[0][1], K[0][1], 0);
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mixArm(sh, mirror, K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  const L = K[K.length - 1][1];
  return mixArm(sh, mirror, L, L, 0);
};
const REST_R = ap(196, 668, 1, "rest"), REST_L = ap(404, 668, -1, "rest");
const TUM_R = ap(262, 640, 1, "pat", 0.1), TUM_L = ap(338, 640, -1, "pat", -0.1);
const R_ = (f: number, K: [number, AP][]) => armKeys(SH_R, false, f, K);
const L_ = (f: number, K: [number, AP][]) => armKeys(SH_L, true, f, K);

// ---------------- BEAN's rig ----------------
type View = "front" | "back" | "side";
/** the drawing for a facing yaw (0 = toward the camera): front / profile / back + the width squash */
const turnView = (yaw: number): { v: View; sx: number } => {
  let a = Math.abs(yaw) % (2 * PI); if (a > PI) a = 2 * PI - a;
  const c0 = Math.cos(0.35 * PI);
  if (a < 0.35 * PI) return { v: "front", sx: 0.62 + (0.38 * (Math.cos(a) - c0)) / (1 - c0) };
  if (a > 0.65 * PI) return { v: "back", sx: 0.62 + (0.38 * (-Math.cos(a) - c0)) / (1 - c0) };
  return { v: "side", sx: 0.78 + 0.22 * Math.sin(a) };
};
type BeanRig = {
  K: Card; v: View; sx: number; sk: number; mirror: boolean;
  body: (p: Pen) => void; bodyKey: string;
  arms?: (p: Pen) => void; armsKey?: string;
  head?: (p: Pen) => void; headKey?: string; headU: P2; headZoom: number;
  phoneU?: P2;
};
const PHONE_H = 136, PHONE_UP: P2 = [172, 528];
const beanRig = (id: number, t: number, C: V3, lt: number): BeanRig => {
  const f = F(t), B = backAt(id, t), M = memeAt(id, t), ph = Math.floor(f / 2) % 2, O = at(BACK, ...B.bean);
  const K = cardOf(O, BEAN_SC, C);
  const h = headDefaults(lt, ph);
  h.top = blinkAt(t, 3);
  const camR: V3 = [Math.cos(K.yaw), 0, -Math.sin(K.yaw)];
  const tv = turnView(B.yaw), facing: V3 = [Math.sin(B.yaw), 0, Math.cos(B.yaw)], mirror = tv.v === "side" && facing[0] * camR[0] + facing[2] * camR[2] > 0;
  const rig: BeanRig = { K, v: tv.v, sx: tv.sx, sk: 0, mirror, body: () => undefined, bodyKey: "", headU: UP_HEAD, headZoom: 1.9 };
  const side = (look: P2, sweat = 1) => { const s = { lt, k: 0, quiver: 0, look, ph, sweat, grit: 0 }; rig.body = (p) => bfCrouch(p, s); rig.bodyKey = `side|${fkey(s)}`; rig.headU = crouchHead(0); };
  // ---------------- shot 1: the peek (from behind), the turn, the gulp, the tummy clutch ----------------
  if (id === 1) {
    // QA-A B#10: no profile frame in the turn (its crouch-arm drawing snapped the arms): the squashed back flips straight to the
    // squashed front, the hands held at his sides through the whole turn
    if (tv.v === "side") { rig.v = Math.abs(Math.cos(B.yaw)) > 0 && Math.cos(B.yaw) < 0 ? "back" : "front"; rig.sx = 0.62; rig.mirror = false; }
    if (rig.v === "back") {
      // both hands on the curtain's gap edges (projected from the real edges so they sit ON them), letting go 5-10
      const eL = worldU(K, at(BACK, GAP_L[0] - GAP_W / 2 + 0.02, 1.2, CURT_Z), C), eR = worldU(K, at(BACK, GAP_L[0] + GAP_W / 2 - 0.02, 1.16, CURT_Z), C);
      const k = sm(f, 5, 5);
      // (from behind, the free hands are loose fists: QA-A C#18, no palms seen from the back)
      const R = mixArm(SH_R, false, ap(eL[0], eL[1], -1, "grip", 0.3), ap(196, 668, 1, "fist"), k), L = mixArm(SH_L, true, ap(eR[0], eR[1], 1, "grip", -0.3), ap(404, 668, -1, "fist"), k);
      const s = { lt, ph, stride: 0, strideK: 0, pocket: 0, buzz: 0 };
      rig.body = (p) => { hArm(p, R); hArm(p, L); bfBack(p, s); };
      rig.bodyKey = `back|${fkey([R, L, s])}`;
      rig.head = (p) => hBack(p, UP_HEAD, lt); rig.headKey = `hback|${lt}`;
    } else {
      const s = { lt, ph, breath: 0, pocket: 1, buzz: 0 };
      // (QA-A C#17: the clutch lands flat ON the tummy, above the belt, by 23)
      const T1R = ap(266, 592, 1, "pat", 0.15), T1L = ap(334, 592, -1, "pat", -0.15);
      const R = R_(f, [[13, REST_R], [15, REST_R], [23, T1R]]), L = L_(f, [[13, REST_L], [15, REST_L], [23, T1L]]);
      rig.body = (p) => bfStand(p, s); rig.bodyKey = `stand|${fkey(s)}`;
      rig.arms = (p) => { hArm(p, R); hArm(p, L); }; rig.armsKey = fkey([R, L]);
      h.brow = [-10, 7]; h.sweat = 1; h.look = [0.05, 0.1 + 0.5 * B.clutch];
      h.mouth = B.gulp > 0.25 ? "tight" : "wobble"; h.bulge = 0.9 * B.gulp; if (B.gulp > 0.25) h.top = 0;
    }
  }
  // ---------------- shot 4: THE SPRINTER'S CROUCH (profile, facing the dock door screen-left) ----------------
  if (id === 4) {
    const s = { lt, k: B.crouch, quiver: B.quiver, look: mixP([-0.7, 0.55], [-1, 0.0], B.dart), ph, sweat: 1, grit: 1 };
    rig.v = "side"; rig.sx = 1; rig.mirror = false;
    rig.body = (p) => bfCrouch(p, s); rig.bodyKey = `crouch|${fkey(s)}`; rig.headU = crouchHead(B.crouch);
  }
  // ---------------- shot 7: THE PEAK (the queasy meme) ----------------
  if (id === 7) {
    rig.v = "front"; rig.sx = 1; rig.sk = M.wobble ? 0.028 : -0.028;
    const s = { lt, ph, breath: 0, pocket: 1, buzz: 0 };
    const sq = M.puff ? 6 : 0;
    const R = mixArm(SH_R, false, ap(262 + sq, 646, 1, "pat", 0.15), TUM_R, 0), L = mixArm(SH_L, true, ap(338 - sq, 646, -1, "pat", -0.15), TUM_L, 0);
    rig.body = (p) => bfStand(p, s); rig.bodyKey = `stand|${fkey(s)}`;
    rig.arms = (p) => { hArm(p, R); hArm(p, L); }; rig.armsKey = fkey([R, L]);
    const qs = { lt, wob: M.wobble, puff: M.puff, spiral: Math.round(M.spiral * 24) / 24, ph };
    rig.head = (p) => hQueasy(p, qs); rig.headKey = `meme|${fkey(qs)}`; rig.headU = memeU(0, 0); rig.headZoom = 1.6;
  }
  // ---------------- shot 11: THE BUTTON ----------------
  if (id === 11) {
    if (tv.v === "front") {
      // QA-B B#16: the phone slides down INTO the pocket (794-802, shrinking behind the pocket's lip) before the hand lets go
      const lift = sm(f, 738, 14) * (1 - sm(f, 790, 8)), inHand = f >= 737 && f < 803, pIn = sm(f, 794, 8);
      const pk: P2 = [POCKET_AT[0] - 2, POCKET_AT[1] - 16];
      const pc = mixP(mixP(pk, PHONE_UP, lift), [POCKET_AT[0], POCKET_AT[1] + 4], pIn), rot = lerp(-0.18, 0.06, lift), phH = lerp(64, PHONE_H, smooth(lift * 1.4)) * (1 - 0.9 * pIn);
      const gripOf = (c: P2, r: number, hh: number): P2 => [c[0] - 8 + Math.sin(r) * hh * 0.4, c[1] + Math.cos(r) * hh * 0.4];
      const grip = gripOf(pc, rot, phH), g0 = gripOf(pk, -0.18, 64), G0 = ap(g0[0], g0[1], 1, "grip");
      const Rh = inHand ? mixArm(SH_R, false, ap(grip[0], grip[1], 1, "grip", 0.2 * lift), G0, 0)
        : f < 737 ? R_(f, [[712, REST_R], [731, REST_R], [737, G0]])
        : R_(f, [[803, G0], [811, REST_R], [836, REST_R], [841, ap(168, 520, -1, "thumbup", 0)], [848, ap(140, 352, -1, "thumbup", 0)]]);   // QA-B A#2: a clear thumbs-UP by his cheek, rising 836-848
      // QA-B B#15: the phone arm's elbow tucked DOWN toward his side while the phone is up (the upper arm foreshortened toward the
      // lens): no big flat upper-arm wedge pointing up-left in the close-ups
      if (inHand) Rh.el = [Rh.el[0] + 10 * lift, Rh.el[1] + 92 * lift];
      const L = L_(f, [[712, REST_L], [716, REST_L], [728, TUM_L], [780, TUM_L], [792, REST_L]]);
      const chat = B.chat, buzz = B.buzz;
      const s = { lt, ph, breath: B.breathe, pocket: inHand ? 0 : 1, buzz: inHand ? 0 : buzz };
      rig.body = (p) => bfStand(p, s); rig.bodyKey = `stand|${fkey(s)}`;
      rig.arms = (p) => {
        hArm(p, L); hArm(p, Rh);
        if (inHand) local(p, pc[0], pc[1], rot, () => {
          drawPhone(p.g, 0, 0, phH, { chat: lift > 0.6 ? chat : 0, buzz: f < 747 ? buzz : 0, lit: cl01(lift * 2) });
          p.ell(-phH * 0.27 - 2, phH * 0.12, 12, 17, SKIN_B, 4);   // the thumb over the phone's edge
        });
      };
      rig.armsKey = fkey([L, Rh, inHand ? [pc, rot, phH, lift > 0.6 ? chat : 0, f < 747 ? buzz : 0] : 0]);
      if (inHand) rig.phoneU = pc;
      // the face: nervous -> reading -> the breath -> the smile -> the confident grin + wink
      const read = sm(f, 744, 6) * (1 - sm(f, 782, 6));
      h.brow = [lerp(-10, -2, sm(f, 760, 12)) * (1 - sm(f, 790, 8)), lerp(7, 2, sm(f, 760, 12)) * (1 - sm(f, 790, 8))];
      h.sweat = B.nerv * (1 - sm(f, 756, 10));
      h.look = f < 733 ? [0.05, 0.1] : f < 744 ? [-0.45, 0.75] : read > 0.5 ? [-0.75, 0.45] : f < 834 ? [0.05, 0.05] : [0.1, 0];
      h.mouth = f < 750 ? "wobble" : f < 764 ? "ooh" : f < 782 ? "smirk" : f < 794 ? "ooh" : f < 830 ? "smile" : "grin";
      h.shut = 0.92 * B.breathe;   // QA-B C#25: past 0.8 both eyes draw the same closed arc (no grey half-lid on one eye)
      if (f >= 838 && f < 854) h.wink = sm(f, 840, 3) * (1 - sm(f, 850, 3));
      if (B.breathe > 0.3) h.top = 0;
    } else if (tv.v === "back") {
      const walk = B.walk, dist = walk * polyLen(BEAN_OUT), stride = (dist / 0.62) % 1, sK = Math.min(1, walk * 10, (1 - walk) * 10);
      const sw = Math.sin(stride * PI * 2) * sK;
      const R = mixArm(SH_R, false, ap(196 + 10 * sw, 668 - 16 * Math.abs(sw), 1, "rest"), REST_R, 0);
      const L = mixArm(SH_L, true, ap(404 + 10 * sw, 668 - 16 * Math.abs(sw), -1, "rest"), REST_L, 0);
      const s = { lt, ph, stride, strideK: sK, pocket: 0, buzz: 0 };
      rig.body = (p) => { hArm(p, R); hArm(p, L); bfBack(p, s); };
      rig.bodyKey = `back|${fkey([R, L, s])}`;
      rig.head = (p) => hBack(p, UP_HEAD, lt); rig.headKey = `hback|${lt}`;
    } else side([-1, 0], 0);
  }
  if (rig.v === "front" && !rig.head) { const hh = h; rig.head = (p) => hHead(p, hh, UP_HEAD); rig.headKey = `h|${fkey(hh)}`; }
  return rig;
};

// ---------------- THE OFFICER (shot 3 + the window bust) ----------------
const ofPalm = (sh: P2, palm: P2, out: number): { el: P2; wr: P2 } => {
  const d = Math.hypot(palm[0] - sh[0], palm[1] - sh[1]), l = Math.max(1, (d - ED_PALM + 6) / (ED_L1 + ED_L2));
  const [el, w] = edIK(sh, palm, out, ED_L1 * Math.max(1, l), ED_L2 * Math.max(1, l) + ED_PALM);
  const v: P2 = [w[0] - el[0], w[1] - el[1]], vl = Math.hypot(v[0], v[1]) || 1;
  return { el, wr: [w[0] - (v[0] / vl) * ED_PALM, w[1] - (v[1] / vl) * ED_PALM] };
};
type OfRig = { K: Card; s: OfS; front: Card | null };
const officerRig = (id: number, t: number, C: V3, lt: number): OfRig => {
  const f = F(t), ph = Math.floor(f / 2) % 2, H = hqAt(id, t);
  const grabK = sm(f, 105, 9), slam = H.slam;
  const roll = -0.09 * grabK - 0.05 * clamp01(slam);
  const K = cardOf(officerAt(id), OFFICER_SC, C, roll);
  const hU = worldU(K, leverHandle(id, t), C);
  const shJ = 8 * H.nervous * (1 - grabK) + 14 * sm(f, 121, 3);
  const SR: P2 = [ED_SR[0], ED_SR[1] - shJ], SL: P2 = [ED_SL[0], ED_SL[1] - shJ];
  // palms: rest at the belt -> (R) tugging the collar on the gulp -> both ON the lever handle
  const restR: P2 = [212, 742], restL: P2 = [388, 742], tug: P2 = [278 + (ph ? 4 : -2), 574 - shJ];
  // L (screen-right) on the handle; R low on the SHAFT (its arm crosses his chest under the chin, never his face)
  const hw = leverHandle(id, t), pv = at(HQ, RUNLEVER_L[0], LEVER_Y, RUNLEVER_L[2]), shaft = worldU(K, [pv[0] + (hw[0] - pv[0]) * 0.3, pv[1] + (hw[1] - pv[1]) * 0.3, pv[2] + (hw[2] - pv[2]) * 0.3], C);
  const onR: P2 = [shaft[0] - 6, shaft[1]], onL: P2 = [hU[0] + 4, hU[1] + 2];
  const tugK = sm(f, 93, 4) * (1 - grabK);
  const pR = mixP(mixP(restR, tug, tugK), onR, grabK), pL = mixP(restL, onL, grabK);
  const aR = ofPalm(SR, pR, -1), aL = ofPalm(SL, pL, 1);
  const front = grabK > 0.02;
  const R: OfArm = { wr: aR.wr, el: aR.el, hand: grabK > 0.6 ? "fist" : tugK > 0.5 ? "grip" : "rest", ex: grabK > 0.6 ? 0.3 : 0, front };
  const L: OfArm = { wr: aL.wr, el: aL.el, hand: grabK > 0.6 ? "fist" : "rest", ex: grabK > 0.6 ? -0.3 : 0, front };
  const e: FaceS["e"] = f < 93 ? "lookup" : f < 104 ? "gulp" : f < 118 ? "determined" : f < 121 ? "strain" : "scream";
  const look: P2 = f < 93 ? [-0.95, -0.85] : f < 104 ? [-0.3, -0.2] : [0.75, 0.1]; // QA-A B#9: eyes hard up-left ON the LIVE monitor, then snap to us
  const s: OfS = {
    R, L, face: { e, look }, lid: f < 100 ? 0 : blinkAt(t, 5), light: lt, ph, sh: shJ, tilt: f < 93 ? -0.13 : f >= 121 ? 0.04 : 0,
    capUp: 0.55 * sm(f, 122, 3) * (1 - 0.3 * sm(f, 127, 4)), askew: 0.14 * sm(f, 122, 4), sweat: H.nervous, yell: sm(f, 121, 2),
  };
  // the arms' card: nearer the lens than the handle (an exact homothety: the shoulders still meet the body)
  let Kf: Card | null = null;
  if (front) {
    const hd = Math.sin(K.yaw) * (C[0] - leverHandle(id, t)[0]) + Math.cos(K.yaw) * (C[2] - leverHandle(id, t)[2]), db = cardDist(K, C);
    Kf = nearer(K, C, Math.max(0.004, db - hd + 0.09));
  }
  return { K, s, front: Kf };
};
const officerBust = (id: number, t: number, C: V3, lt: number) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, N = nerveAt(id, t);
  const K = cardOf(officerAt(id), BUST_SC, C);
  const phoneU: P2 = [268, 600 + (N.k && f < 680 ? -6 : 0)];
  const aR = ofPalm([ED_SR[0], ED_SR[1]], [phoneU[0] - 4, phoneU[1] + 26], -1), aL = ofPalm([ED_SL[0], ED_SL[1]], [396, 690], 1);
  const s: OfS = {
    R: { wr: aR.wr, el: aR.el, hand: "grip", ex: 0.2 }, L: { wr: aL.wr, el: aL.el, hand: "rest", ex: -0.9 },
    face: { e: f >= 679 && f < 692 ? "itMeh" : "deadpan", look: [-0.35, 0.65] }, lid: Math.max(0.35, blinkAt(t, 7)), light: lt, ph, sh: 0, tilt: 0.08, capUp: 0, askew: 0.05, sweat: 0, yell: 0,
  };
  return { K, s, phoneU, k: N.k && f < 684 ? 1 : 0 };
};

// ---------------- THE STOMACH ----------------
type SArm = StomArm;
const sa = (x: number, y: number, hand: HandK, ex = 0, bend = 0.18): SArm => ({ gp: [x, y], hand, ex, bend });
const mixSA = (A: SArm, B: SArm, k: number): SArm => { const u = cl01(k); return { gp: mixP(A.gp, B.gp, u), hand: u < 0.5 ? A.hand : B.hand, ex: lerp(A.ex ?? 0, B.ex ?? 0, u), bend: lerp(A.bend ?? 0.18, B.bend ?? 0.18, u) }; };
const saKeys = (f: number, K: [number, SArm][]): SArm => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mixSA(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
const S_REST_L = sa(104, 806, "rest", 0.1), S_REST_R = sa(494, 796, "rest", -0.1);
type StomRig = { K: Card; s: StomS; shift: number };
const stomRig = (id: number, t: number, C: V3, lt: number): StomRig => {
  const f = F(t), ph = Math.floor(f / 2) % 2, G = gutAt(id, t), lid = blinkAt(t, 11);
  const seated = id === 10 || id === 9;
  const O: V3 = seated ? [stomAt(id)[0], stomAt(id)[1] - (975 - 846) * SU * STOM_SC, stomAt(id)[2]] : stomAt(id);
  const K = cardOf(O, STOM_SC, C);
  let L = S_REST_L, R = S_REST_R, face: FaceS = { e: "worry", look: [0, 0] }, sk = 0, glowK = 0, phone: StomS["phone"];
  if (id === 2) {
    // QA-A B#7: elbows OUT, the mitts turned in flat ON the little round ears (they overlap the head outline)
    const EAR_L = sa(30, 496, "pat", 1.85, -0.3), EAR_R = sa(536, 494, "pat", -1.75, -0.3);
    L = saKeys(f, [[40, S_REST_L], [55, S_REST_L], [62, EAR_L]]); R = saKeys(f, [[40, S_REST_R], [56, S_REST_R], [63, EAR_R]]);
    face = f < 55 ? { e: "worry", look: [-0.5, -0.6] } : { e: "wince", look: [0, 0], shake: ph };
    sk = f >= 56 && f < 74 ? (ph ? 0.5 : -0.5) * (1 - sm(f, 64, 10)) : 0;
  } else if (id === 6 || id === 5) {
    const OUT_L = sa(72, 614, "open", -0.7, 0.1), OUT_R = sa(528, 602, "open", 0.7, 0.1), HUG_L = sa(176, 770, "pat", 0.5), HUG_R = sa(424, 760, "pat", -0.5);
    L = saKeys(f, [[298, S_REST_L], [316, S_REST_L], [325, OUT_L], [376, OUT_L], [386, HUG_L]]);
    R = saKeys(f, [[298, S_REST_R], [317, S_REST_R], [326, OUT_R], [377, OUT_R], [387, HUG_R]]);
    const tw = clamp01((f - 300) / 45);
    face = f < 318 ? { e: "puzzled", look: [lerp(-0.8, 0.8, tw), 0.35] } : f < 324 ? { e: "uhoh", look: [0, 0] } : f < 344 ? { e: "scream", look: [0, -0.1] }
      // QA-A B#14: bewildered (never a grin) on "where's everybody GOING?": the mouth flaps between a gasp and an "ooh", then worried
      : f < 357 ? { e: ph ? "gasp" : "startle", look: [0.1, -0.05] } : f < 378 ? { e: ph ? "worry" : "startle", look: [-0.15, 0.1] } : f < 384 ? { e: "worry", look: [-0.2, 0.2] } : { e: "eeee", look: [0, 0], shake: ph };
    sk = shakeAt(id, t);
  } else if (id === 8) {
    const hU = worldU(K, switchHandle(id, t), C);
    const ON = sa(hU[0] - 2 - 46 * G.pull, hU[1] + 6 - 26 * G.pull, "fist", 0.2, -0.12);   // QA-B B#12: the fist stays ON the ball as it swings down
    R = f < 450 ? ON : mixSA(ON, S_REST_R, sm(f, 450, 9));
    L = saKeys(f, [[440, sa(70, 700, "open", -0.5)], [450, sa(70, 700, "open", -0.5)], [462, sa(150, 640, "open", 0.4)], [476, sa(150, 640, "open", 0.4)]]);
    face = f < 447 ? { e: "tumble", look: [0, 0] } : f < 452 ? { e: "dazed", look: [0.3, -0.2] } : f < 464 ? { e: "gasp", look: [-0.1, -0.3] } : { e: "gasp", look: [-0.55, 0.7] };
    sk = 1.1 * G.pull; glowK = G.net;
  } else if (seated) {
    const N = nerveAt(id, t);
    const pAt: P2 = [298, 716];
    phone = { at: pAt, type: N.type };
    const typing = f >= 620 && f < 704;
    L = typing ? sa(260 + (N.type ? 4 : -2), 744, "grip", 0.6, 0.1) : sa(254, 750, "grip", 0.6, 0.1);
    R = typing ? sa(336 + (N.type ? -2 : 4), 744, "grip", -0.6, 0.1) : sa(342, 750, "grip", -0.6, 0.1);
    face = typing ? { e: "gamer", look: [0, 0.75] } : f < 616 ? { e: "proud", look: [0.2, -0.1] } : { e: "intent", look: [0, 0.7] };
  }
  const s: StomS = { lt, ph, face, lid, L, R, sk, seated, phone, glowK };
  // the arms card shift (keeps every mitt inside its canvas)
  const xs = [L.gp[0], R.gp[0]], lo = Math.min(...xs) - 70, hi = Math.max(...xs) + 70;
  const shift = Math.round(lo < 0 ? lo - 10 : hi > 600 ? hi - 590 : 0);
  return { K, s, shift };
};

// ---------------- the points fx needs (world) ----------------
const camOf = (id: number, t: number) => camB(id, Math.max(SHOTS[id - 1].a, Math.min(SHOTS[id - 1].b - 1, F(t))));
/** a BEAN unit point -> world (on his body card; the head card's 3.5 cm nearer plane when head = true) */
export const beanPt = (id: number, t: number, u: P2, head = false): V3 => {
  const B = camOf(id, t), r = beanRig(id, t, B.C, -2.3), K = head ? nearer(r.K, B.C, 0.035) : r.K;
  const x = r.mirror ? 600 - u[0] : u[0], X = 300 + (x - 300) * r.sx - r.sk * (u[1] - 975);
  return unitW(K, [X, u[1]]);
};
/** THE MEME swarm sources (shot 7, world, on the head card's plane): src 0 = the collar (sd picks its side), 1 / 2 = the mouth corners */
export const memeSrc = (t: number, src: number, sd = 1): V3 => {
  if (src === 0) return beanPt(7, t, [300 + sd * 40, 468], false);
  const m = MEME_MOUTH(src === 1 ? -1 : 1);
  return beanPt(7, t, memeU(m[0] + (src === 1 ? -14 : 14), m[1] - 4), true);
};
/** a stomach unit point -> world */
export const stomPt = (id: number, t: number, u: P2): V3 => { const B = camOf(id, t), r = stomRig(id, t, B.C, -2.3); return unitW(r.K, u); };
/** the head centre of a character at (id, t) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const B = camOf(id, t);
  switch (who) {
    case "officer": { if (id === 9 || id === 10) { const o = officerBust(id, t, B.C, -2.3); return unitW(o.K, ED_HEAD); } const o = officerRig(id, t, B.C, -2.3); return unitW(o.K, ED_HEAD); }
    case "stomach": return stomPt(id, t, STOM_FACE);
    case "worker": return unitW(cardOf(at(NERVE, ...WORKERS[0]), WORKER_SC, B.C), WORKER_FACE);
    default: { const r = beanRig(id, t, B.C, -2.3); return beanPt(id, t, r.headU, r.v === "front"); }
  }
};
/** a hand point: "officer" = his grip on the RUN! handle (shot 3 from 108) / his tiny phone (shots 9-10); "stomach" = its hand on the
 *  light switch (shot 8 440-450) / its phone (shot 10); "bean" = BEAN's phone screen (shot 11 while in hand) / his tummy (else) */
export const handAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const f = F(t), B = camOf(id, t);
  if (who === "officer") {
    if (id === 3) return f >= 108 ? leverHandle(id, t) : (() => { const o = officerRig(id, t, B.C, -2.3); return unitW(o.K, o.s.R.wr); })();
    const o = officerBust(id, t, B.C, -2.3); return unitW(nearer(o.K, B.C, 0.004), o.phoneU);
  }
  if (who === "stomach") { if (id === 8 && f < 452) return switchHandle(id, t); const r = stomRig(id, t, B.C, -2.3); return unitW(r.K, r.s.phone ? r.s.phone.at : STOM_FACE); }
  if (who === "worker") return unitW(cardOf(at(NERVE, ...WORKERS[0]), WORKER_SC, B.C), [60, 900]);
  const r = beanRig(id, t, B.C, -2.3);
  if (r.phoneU) return unitW(nearer(r.K, B.C, 0.006), r.phoneU);
  return beanPt(id, t, [300, 634]);
};
/** BEAN's phone screen centre (world) in shot 11 (= handAt(11, t)) */
export const phoneAt = (t: number): V3 => handAt(11, t, "bean");

// ---------------- castAt ----------------
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), place = SHOTS[id - 1].place, f = F(t);
  const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], B = camOf(id, t);
  const put = (key: string, draw: (p: Pen) => void, K: Card, o: { size?: [number, number, number]; cap?: number; mirror?: boolean } = {}) => {
    const pl: Place = { key, draw, x: K.O[0], y: K.O[1], z: K.O[2], scale: K.S, yaw: K.yaw, roll: K.roll ?? 0, mirror: o.mirror, size: o.size ?? tierFor(B, K, o.cap ?? 2048) };
    out.places.push(pl);
  };
  // ---------------- BEAN (backstage) ----------------
  if (place === "back") {
    const r = beanRig(id, t, C, lt), K = r.K;
    const T = (fn: (p: Pen) => void) => bt(r.sx, r.sk, fn), tk = `${q(r.sx, 50)}|${q(r.sk, 200)}`;
    put(`beanB|${r.bodyKey}|${tk}`, T(r.body), K, { mirror: r.mirror });
    if (r.arms) put(`beanA|${r.armsKey}|${tk}`, T(r.arms), nearer(K, C, 0.003));
    // a sharper window of body + arms in close-ups (it must cover the whole visible part of him)
    const d = Math.max(0.3, ndc(B, unitW(K, [300, 600]))[2]), vh = visH(B, d) / (SU * BEAN_SC);
    if (r.v !== "side" && vh < 900) {
      const zoom = Math.max(1.05, Math.min(1.7, Math.floor((1000 / (vh * 1.12)) * 20) / 20));
      const ctr = worldU(K, at(B.C, B.F[0] * d, B.F[1] * d, B.F[2] * d), C);
      const cy = Math.round(Math.max(500 / zoom, Math.min(975 - 500 / zoom + 40, ctr[1])) / 10) * 10, cx = Math.round(Math.max(210, Math.min(390, ctr[0])) / 10) * 10, src: P2 = [cx, cy];
      const Kw = zoomCard(nearer(K, C, 0.006), zoom, src, [300, 500]);
      const both = (p: Pen) => { r.body(p); if (r.arms) r.arms(p); };
      put(`beanW|${r.bodyKey}|${r.armsKey ?? ""}|${tk}|${zoom}|${cy}`, zd(zoom, src, [300, 500], T(both)), Kw, { cap: 2560 });
    }
    if (r.head) {
      const z = r.headZoom, Kh = zoomCard(nearer(K, C, 0.035), z, r.headU, [300, 640]);
      put(`beanH|${r.headKey}|${tk}|${z}`, zd(z, r.headU, [300, 640], T(r.head)), Kh, { cap: 2560 });
    }
  }
  // ---------------- Brain HQ (shot 3) ----------------
  if (place === "hq") {
    const o = officerRig(id, t, C, lt);
    put(`off|${fkey(o.s)}`, (p) => drawOfficer(p, o.s, "body"), o.K);
    if (o.front) put(`offF|${fkey([o.s.R, o.s.L, o.s.sh])}|noshadow`, (p) => drawOfficer(p, o.s, "front"), o.front);
  }
  // ---------------- gut town (shots 2, 5, 6, 8) ----------------
  if (place === "gut") {
    if (id !== 5) {
      const r = stomRig(id, t, C, lt);
      put(`stom|${fkey(r.s)}`, (p) => drawStom(p, r.s, "body"), r.K);
      // QA-A B#13: in shot 8 the arms card sits nearer the lens than the switch box AND its handle (an exact homothety: it still lines
      // up), so the mitt is drawn OVER the handle ball instead of vanishing behind the box
      const Ka = zoomCard(nearer(r.K, C, id === 8 ? 0.4 : 0.004), 1, [300 + r.shift, 500], [300, 500]);
      put(`stomA|${fkey([r.s.L, r.s.R, r.s.sk, r.shift])}|noshadow`, zd(1, [300 + r.shift, 500], [300, 500], (p) => drawStom(p, r.s, "arms")), Ka);
    }
    const camR: V3 = B.R;
    for (let i = 0; i < N_CARS; i++) {
      const c = carAt(i, f, id);
      if (c.on < 0.02) continue;
      const P = at(GUT, ...c.p), hx = Math.sin(c.yaw), hz = Math.cos(c.yaw);
      const tc: V3 = [C[0] - P[0], 0, C[2] - P[2]], tl = Math.hypot(tc[0], tc[2]) || 1, ca = (hx * tc[0] + hz * tc[2]) / tl;
      const view: CarView = ca > 0.72 ? "front" : ca < -0.72 ? "back" : "side";
      const mirror = view === "side" && hx * camR[0] + hz * camR[2] > 0;
      const el = Math.atan2(C[1] - P[1] - 0.25, tl), st = Math.min(1.45, 1 / Math.max(0.68, Math.cos(el))), stq = Math.round(st * 20) / 20;
      const moving = id === 5 && c.k > 0 && c.k < 1;
      const cs = { view, wheel: Math.floor(c.wheel * 4) / 4, talk: 0, ph: Math.floor((f + i) / 4) % 2, drive: moving ? 1 : 0, look: view === "front" ? [0, 0.2] as P2 : undefined, peek: id === 5 ? 1 : 0 };
      const K = cardOf(P, CAR_SC * (0.35 + 0.65 * cl01(c.on)), C);
      put(`car|${fkey(cs)}|${stq}`, (p) => { const g = p.g; g.save(); g.translate(300, 975); g.scale(1, stq); g.translate(-300, -975); drawCar(p, cs); g.restore(); }, K, { mirror, cap: 1280 });
    }
  }
  // ---------------- the nerve city (shots 9, 10) ----------------
  if (place === "nerve") {
    const N = nerveAt(id, t);
    const poses: WorkerPose[] = ["hammer", "clip", "wave"];
    WORKERS.forEach((w, i) => {
      const flood = id === 10 && f >= 630 && f < 706;
      const pose = poses[i], k = i === 2 ? sm(f, 512, 8) : 0;
      const e: FaceS["e"] = i === 0 ? "intent" : flood ? "gasp" : i === 1 ? "read" : k > 0.5 ? "beam" : "hi";
      const look: P2 = i === 0 ? [-0.7, 0.6] : flood ? [0.2, -0.85] : i === 1 ? [-0.3, 0.7] : [0, 0];
      const ws = { pose, ph: (N.work + i) % 2, k, lid: blinkAt(t, 20 + i), look, e, seed: i * 3 + 1 };
      put(`wk|${fkey(ws)}`, (p) => drawWorker(p, ws), cardOf(at(NERVE, ...w), WORKER_SC, C), { cap: 1280 });
    });
    const sr = stomRig(id, t, C, lt);
    put(`stom|${fkey(sr.s)}`, (p) => drawStom(p, sr.s, "body"), sr.K, { cap: 1280 });
    put(`stomA|${fkey([sr.s.L, sr.s.R, sr.s.phone])}|noshadow`, (p) => drawStom(p, sr.s, "arms"), nearer(sr.K, C, 0.004), { cap: 1280 });
    const ob = officerBust(id, t, C, lt);
    put(`offW|${fkey([ob.s, ob.phoneU, ob.k])}|noshadow`, (p) => drawOfficerBust(p, ob.s, ob.phoneU, ob.k), ob.K, { cap: 1280 });
  }
  return out;
};
void BACK; void beanAt;
