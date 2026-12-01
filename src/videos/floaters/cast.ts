// OWNER: agent c (cast + fx). Every CHARACTER card for "Jelly Ghosts" (Canvas2D cards, ink outlines): BEAN (cast_sit.ts:
// sitting on the ground, 4 cards: body / legs / head / front arm; his MEME head: cast_meme.ts), GRANDPA (cast_gpa.ts), the
// JELLY GHOSTS (cast_ghost.ts: inside the eye, the chase squiggle, the party round grandpa), the RED CELLS + the WHITE CELL
// + the BUDDY (cast_cells.ts). All pure functions of (id, t) keyed off story.ts state (hookAt, squigAt, gazeAt, partyAt,
// turnAt, ghostAt, eyeAt, capAt, peakAt, endAt, buddyAt). Expressions land 0-3 frames before their word. One feeling per
// line; BEAN's MEME face ONLY in shot 6 (peakAt.meme; fully on at 839).
// CARD KEYS: BEAN "bean*" (never near-culled: the portals push into his eye; never receive sun shadows), grandpa "gpa*",
// ghosts "gh*", cells "cell*", the buddy "buddy*" (these cast no sun shadows). The hook's plain floater squiggle is an fx card
// (fx.ts: soft, see-through).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  HILL, V3, FPS, SHOTS, camAt, BEAN_L, HEAD_L, EYEP_L, GPA_L, BUDDY_L, GHOSTS, PARTY_N, PORTAL_SPANS,
  hookAt, squigAt, gazeAt, partyAt, turnAt, ghostAt, capAt, capPoint, peakAt, endAt, buddyAt, smooth, clamp01,
} from "./story";
import { hillY } from "./sets_layout";
import { HandK, P2 } from "./cast_kit";
import { BU, SitS, ArmP, BFace, BExpr, bface, drawSitBody, drawSitHead, drawSitLegs, drawSitFront, frontFits, pointTip, sandAt, FRONT_BOX } from "./cast_sit";
import { drawMemeHead } from "./cast_meme";
import { drawGpa, GpaS, GpaPose, GPA_HEAD } from "./cast_gpa";
import { GhostS, GhostPose, drawGhost, GHOST_C } from "./cast_ghost";
import { drawCell, CellPose, drawWbc, WBC_C } from "./cast_cells";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (kid): sits on the picnic blanket (seat == HILL + story BEAN_L, head centre == HILL + HEAD_L), facing +z. His
 *  SCREEN-RIGHT EYE is the portal face: its iris centre == EYEPORT_AT (story EYEP_L), EYEP_D across (cast_sit EX / EY / RI). */
export const BEAN_SC = 0.95;
export const BEAN_AT: V3 = at(HILL, ...BEAN_L);
export const EYEPORT_AT: V3 = at(HILL, ...EYEP_L);
export const beanAt = (_id: number, _t: number): V3 => BEAN_AT;
/** card scales: GRANDPA, the JELLY GHOSTS in the eye (~0.9 m), the hook / chase SQUIG, the party ghosts round grandpa, the
 *  red cells + the white cell in the capillary (they fill the tube: CAP_R), the BUDDY */
export const GPA_SC = 1.0, GHOST_SC = 1.0, SQUIG_SC = 0.18, PARTY_SC = 0.26, RBC_SC = 0.21, WBC_SC = 0.4, BUDDY_SC = 0.38;   // (fixB #17/#12) bigger party ghosts + buddy: they must read at phone size
export const GPA_AT: V3 = at(HILL, ...GPA_L);
/** grandpa's card plane: just in front of his deck chair's seat, his soles on the ground (hillY) */
export const GPA_CARD: V3 = at(HILL, GPA_L[0], hillY(GPA_L[0], GPA_L[2] + 0.28), GPA_L[2] + 0.28);
const GPA_YAW = -0.25;
// BEAN's card planes (z offsets from the seat): body 0, legs +0.30, head +0.05, front arm +0.09
const Z_LEGS = 0.3, Z_HEAD = 0.05, Z_FRONT = 0.09;

/** the head centre of a character at (id, t) (for fx / lightfx placement): "bean" | "gpa" */
export const headAt = (_id: number, _t: number, who = "bean"): V3 => {
  if (who === "gpa") return [GPA_CARD[0], GPA_CARD[1] + (975 - GPA_HEAD[1]) * SU * GPA_SC, GPA_CARD[2] + 0.02];
  return at(HILL, HEAD_L[0], HEAD_L[1], HEAD_L[2] + 0.03);
};
/** bean units -> world (BEAN's card planes) */
const beanW = (P: P2, dz = 0): V3 => [BEAN_AT[0] + (P[0] - 300) * BU, BEAN_AT[1] + (975 - P[1]) * BU, BEAN_AT[2] + dz];
/** the SQUIGGLE's centre (world) in shots 1 + 3: BEAN's eye + story squigAt offset, 0.14 m in front of his face */
export const squigW = (id: number, t: number): V3 => { const s = squigAt(id, t); return at(EYEPORT_AT, s.x, s.y, 0.14); };
/** the party ghosts round grandpa's face (shot 3; world centres): a buzzing swarm (544-) -> a conga ring round his head
 *  (583-) -> a family-photo arc over his hat (615-). Always outside his face + hat brim. */
export const partyPts = (id: number, t: number): V3[] => {
  const P = partyAt(id, t), h = headAt(id, t, "gpa"), C = at(h, -0.12, 0, 0.05), out: V3[] = [];
  for (let i = 0; i < PARTY_N; i++) {
    // swarm: each buzzes on its own fast little orbit round his face (outside it)
    const sa = hh(i, 1) * 6.28 + t * (2.2 + 1.6 * hh(i, 2)) * (i % 2 ? 1 : -1), sr = 0.4 + 0.05 * Math.sin(t * 7 + i * 2.1);
    const sx = sr * Math.cos(sa) + 0.03 * Math.sin(t * 23 + i), sy = sr * 0.86 * Math.sin(sa) + 0.03 * Math.cos(t * 19 + i), sz = 0.12;
    // conga: a halo round his HAT (a horizontal ring: the front ones pass in front of the crown, never over his face), bobbing
    // (fixB #17) a TILTED ring hugging his hat brim: the front arc rides over the crown, the sides at the brim ends, the back
    // dips behind his shoulders; wide in z so neighbours never stack into a cloud
    const ca = (i / PARTY_N) * 2 * Math.PI + t * 1.3, cx = 0.5 * Math.cos(ca), cz = 0.42 * Math.sin(ca), cy = 0.2 + 0.12 * Math.sin(ca) + 0.03 * Math.abs(Math.sin(t * 2 * Math.PI * 2 + i));
    // photo: posed round him like a family portrait (shoulders, the brim ends, one sitting on top of his hat)
    const PH: [number, number][] = [[-0.5, -0.18], [-0.5, 0.1], [-0.33, 0.36], [0.0, 0.5], [0.36, 0.34], [0.38, 0.08], [0.38, -0.2]];   // (fixB #4) right side pulled in
    const [px, py] = PH[i], pz = 0.12;
    const k1 = smooth(P.party), k2 = smooth(P.photo);
    const x = sx + (cx - sx) * k1, y = sy + (cy - sy) * k1, z = sz + (cz - sz) * k1;
    out.push(at(C, x + (px - x) * k2, y + (py - y) * k2, z + (pz - z) * k2 + 0.012 * (i % 3)));
  }
  return out;
};

// ---------------- helpers ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.2, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** map a drawing made in bean units (seat origin BEAN_AT at design (300, 975)) onto a card of scale S whose origin is O */
const view = (S: number, O: V3, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = BU / s1, X0 = 300 + (BEAN_AT[0] - O[0]) / s1, Y0 = 975 - (BEAN_AT[1] - O[1]) / s1, g = p.g;
  g.save(); g.translate(X0 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};

/** quiet frames for blinks: never while a portal is near his eye (the EYEPORT card must match), never at the peak */
const noBlink = (f: number) => PORTAL_SPANS.some((P) => f >= P.f0 - 16 && f <= P.f1 + 10) || (f >= 836 && f <= 880) || (f >= 446 && f <= 462);   // (fixA #16) never a blink on the dart
const blinkAt = (t: number, i: number) => (noBlink(F(t)) ? 0 : q(lidAt(t, i), 2));

// ---- keyed wrist tracks: [frame, x, y, ang, hand] (eased between keys; the hand switches at the midpoint) ----
type AK = [number, number, number, number, HandK];
type AP = [number, number, number, HandK];
const track = (f: number, K: AK[]): ArmP => {
  if (f <= K[0][0]) return { w: [K[0][1], K[0][2]], ang: K[0][3], hand: K[0][4] };
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) {
      const u = smooth((f - A[0]) / (B[0] - A[0]));
      return { w: [A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u], ang: A[3] + (B[3] - A[3]) * u, hand: u < 0.5 ? A[4] : B[4] };
    }
  }
  const Z = K[K.length - 1];
  return { w: [Z[1], Z[2]], ang: Z[3], hand: Z[4] };
};
const r = (f: number, P: AP): AK => [f, ...P];
// the screen-right arm's poses (wrist, hand angle: 0 = fingers up, + clockwise)
const R_REST: AP = [498, 904, 2.5, "rest"];
const R_WIND: AP = [478, 566, 0.05, "open"];
const R_ACROSS: AP = [232, 650, -1.5, "open"];
const R_HIGH: AP = [452, 446, -0.3, "open"];
const R_BONK: AP = [410, 532, -0.8, "open"];
const R_PEER: AP = [324, 730, 0, "point"];
/** shot 1: two swats (the second one ends on his own forehead: the BONK), then the eyelid PEER */
// (fixA #13) the finger lands on the lower lid by 86 (the lid pulls from ~87; "not" 89)
const R1: AK[] = [r(0, R_REST), r(22, R_REST), r(29, R_WIND), r(30, R_WIND), r(35, R_ACROSS), r(37, R_ACROSS), r(42, R_WIND), r(47, [470, 520, 0, "open"]), r(50, R_HIGH), r(56, R_BONK), r(67, R_BONK), r(75, R_REST), r(78, R_REST), r(86, R_PEER), r(108, R_PEER), r(116, R_REST)];
/** shot 6: the meme (arms flung up), awe, the finger TRACE, the tap beside his eye + the point up, the shy WAVE */
const R_MEME: AP = [500, 520, 0.6, "splay"];
const R_TAP: AP = [404, 702, -0.12, "point"];
const R_UP: AP = [452, 396, -0.08, "point"];
const R_WAVE: AP = [474, 474, 0.1, "open"];
// (fixB #1/#11/#10) the meme pose is ON at the cut (838); the hands come down OPEN (flat palms) and only turn into the
// resting hand once still (no half-folded hand), and stay inside the frame
const R6: AK[] = [r(838, R_MEME), r(866, R_MEME), r(868, [R_MEME[0], R_MEME[1], R_MEME[2], "open"]), r(880, [R_REST[0], R_REST[1], R_REST[2], "open"]), r(882, R_REST), r(904, R_REST), r(912, [470, 420, 0.25, "point"]), r(940, [470, 420, 0.25, "point"]), r(950, R_REST), r(960, R_REST), r(967, R_TAP), r(973, R_TAP), r(980, R_UP), r(990, R_UP), r(998, R_REST), r(1003, R_REST), r(1010, R_WAVE), r(1044, R_WAVE), r(1050, R_REST)];   // (fixB #25) a quick, eased drop
// the screen-left arm: the sandwich at his chest | flung up (meme) | propped behind him on the blanket
const L_SAND: AP = [204, 808, 0.55, "grip"];
const L_MEME: AP = [64, 530, -0.6, "splay"];
const L_PROP: AP = [104, 902, 3.55, "rest"];
const L6: AK[] = [r(838, L_MEME), r(866, L_MEME), r(868, [L_MEME[0], L_MEME[1], L_MEME[2], "open"]), r(882, [L_PROP[0], L_PROP[1], L_PROP[2], "open"]), r(884, L_PROP)];
/** (fixA #23) shot 1: the sandwich hand tucks down while the swatting arm sweeps across above it */
const L1: AK[] = [r(26, L_SAND), r(31, [196, 878, 0.45, "grip"]), r(40, [196, 878, 0.45, "grip"]), r(47, L_SAND)];

/** the finger-trace path (shot 6, 906-940): the wrist draws a squiggle in the sky following a sparkle */
const traceW = (t: number, base: ArmP): ArmP => {
  const E = endAt(6, t);
  if (E.trace < 0.02) return base;
  const u = clamp01((t * FPS - 912) / 28), a = u * Math.PI * 2 * 1.25;
  return { ...base, w: [base.w[0] - 24 * u + 34 * Math.sin(a) * E.trace, base.w[1] - 30 * u + 22 * Math.cos(a * 1.3) * E.trace], ang: base.ang + 0.15 * Math.sin(a) };
};

/** BEAN's state at (id, t) */
const beanState = (id: number, t: number, lt: number): { s: SitS; meme: number } => {
  const f = F(t), ph = Math.floor(f / 2) % 2, lid = blinkAt(t, 3);
  let face: BFace = bface("curious"), R: ArmP = { w: [R_REST[0], R_REST[1]], ang: R_REST[2], hand: R_REST[3] };
  let L: ArmP & { sand: boolean } = { w: [L_SAND[0], L_SAND[1]], ang: L_SAND[2], hand: L_SAND[3], sand: true }, tilt = 0, kick = 0, meme = 0;
  const lookAtSquig = (): P2 => { const S = squigAt(id, t), n = Math.hypot(S.x, S.y) || 1; return [Math.max(-1, Math.min(1, (1.2 * S.x) / n)), Math.max(-1, Math.min(1, (-1.2 * S.y) / n))]; };
  if (id === 1) {
    const H = hookAt(id, t);
    R = track(f, R1);
    L = { ...track(f, L1), sand: true };
    const e: BExpr = f >= 110 ? "wide" : H.peer > 0.3 ? "peer" : H.bonk > 0.3 ? "wince" : f >= 27 && f < 70 ? "glare" : f >= 76 ? "talk" : "curious";
    face = bface(e, e === "wide" || e === "peer" || e === "talk" ? [0, 0] : lookAtSquig(), e === "peer");
  } else if (id === 3) {
    const G = gazeAt(id, t), P = partyAt(id, t);
    if (f >= 540) face = bface(P.gape > 0.5 ? "gasp" : "curious", [0.95, -0.15]);
    else {
      // (fixA #16) the DART: a wide-eyed snap toward the squiggle 450-456
      const e: BExpr = G.dizzy > 0.4 ? "dizzy" : G.scowl > 0.4 ? "scowl" : G.sneak > 0.4 ? "sneaky" : f >= 450 && f < 457 ? "wide" : "intent";
      face = bface(e, [Math.max(-1, Math.min(1, G.gx)), Math.max(-1, Math.min(1, -G.gy))]);
      if (G.dizzy > 0.3) tilt = ph ? 0.05 : -0.05;
    }
  } else if (id === 4) {
    const U = turnAt(id, t);
    if (U.brow > 0.3) face = bface("brow");
    else if (f < 700) face = bface("talk");
    else { const lu = 1 - smooth((f - 740) / 16); face = bface(f >= 756 ? "wide" : "stare", [0, -0.95 * U.up * lu]); }
  } else if (id === 6) {
    const P = peakAt(id, t), E = endAt(id, t);
    meme = P.meme;
    R = traceW(t, track(f, R6));
    L = { ...track(f, L6), sand: f < 838 };
    kick = f >= 838 && f < 872 ? 1 - smooth((f - 864) / 8) : 0;
    if (E.wave > 0.3 && f >= 1008 && f < 1046) R = { ...R, ang: R.ang + (Math.floor(f / 3) % 2 ? 0.32 : -0.32) };
    if (E.point > 0.3 && f < 974) R = { ...R, w: [R.w[0] + (Math.floor(f / 3) % 2 ? 6 : 0), R.w[1] + (Math.floor(f / 3) % 2 ? 6 : 0)] };   // tap tap
    const e: BExpr = f < 884 ? "stunned" : E.grin > 0.5 ? "grin" : E.wave > 0.3 ? "shy" : E.point > 0.3 ? "smile" : E.up > 0.3 || E.trace > 0.3 ? "awe" : "smile";
    const look: P2 = e === "awe" ? (E.trace > 0.3 ? [0.55, -0.9] : [0.1, -0.95]) : e === "shy" ? [0.35, -0.95] : e === "smile" && f >= 975 ? [0.3, -0.8] : [0, 0];
    face = bface(e, look);
  } else face = bface("smile");
  return { s: { face, lid, ph, light: lt, L, R: { ...R, front: frontFits(R.w) }, tilt, kick }, meme };
};
/** the fingertip of BEAN's screen-right hand (world, on its card plane) for the finger-trace trail (fx) */
export const beanTipW = (id: number, t: number): V3 => {
  const { s } = beanState(id, t, 0), tip = pointTip(s.R.w, s.R.ang, true);
  return beanW(tip, s.R.front ? Z_FRONT : 0.01);
};
/** the sandwich in BEAN's hand (world) just before the peak: where it starts its fall (fx) */
export const sandHandW = (): V3 => { const [c] = sandAt([L_SAND[0], L_SAND[1]], L_SAND[2]); return beanW(c, 0.03); };

/** grandpa's state */
const gpaState = (id: number, t: number, lt: number): GpaS => {
  const f = F(t), lid = blinkAt(t, 7);
  if (id === 4 || id === 6) return { pose: "sleep", ph: Math.floor(f / 24) % 2, lid: 0, light: lt };
  if (id !== 3 || f < 544) return { pose: "sit", ph: 0, lid, light: lt };
  const P = partyAt(id, t);
  const pose: GpaPose = P.photo > 0.05 ? "photo" : P.party > 0.5 ? "party" : P.swat > 0.3 ? "swat" : "squint";
  return { pose, ph: pose === "party" ? Math.floor(f / 4) % 2 : pose === "swat" ? Math.floor(f / 3) % 2 : 0, lid, light: lt, k: pose === "photo" ? P.photo : 0 };
};

/** the BUDDY's centre: it swoops down out of the sky on a curve to BUDDY_L, waves, then zips back up */
export const buddyW = (t: number): V3 => {
  const B = buddyAt(6, t), A: V3 = at(HILL, 1.25, 2.6, -0.8), M: V3 = at(HILL, 1.0, 1.75, -0.1), E: V3 = at(HILL, BUDDY_L[0] + 0.04, BUDDY_L[1] - 0.11, BUDDY_L[2] + 0.05), U: V3 = at(HILL, 0.35, 3.3, -1.1), N: V3 = at(HILL, 0.75, 1.9, 0.0);
  const bz = (a: V3, b: V3, c: V3, u: number): V3 => [0, 1, 2].map((j) => (1 - u) * (1 - u) * a[j] + 2 * (1 - u) * u * b[j] + u * u * c[j]) as V3;
  if (B.off > 0.001) return bz(E, N, U, B.off * B.off);
  const P = bz(A, M, E, smooth(B.swoop)), bob = 0.012 * Math.sin(t * 2 * Math.PI * 1.5);
  return [P[0], P[1] + bob * B.swoop, P[2]];
};
/** the buddy's card scale (it grows from a sparkle as it swoops in, shrinks as it zips away) */
export const buddySc = (t: number) => { const B = buddyAt(6, t); return BUDDY_SC * B.k * (0.35 + 0.65 * smooth(B.swoop)) * (1 - 0.6 * B.off); };

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  /** a ghost card centred (body centre) on C */
  const ghost = (key: string, s: GhostS, C: V3, sc: number, cap = 1280) => push(`gh${key}|${fkey(s)}`, (p) => drawGhost(p, s), [C[0], C[1] - (975 - GHOST_C[1]) * SU * sc, C[2]], sc, { cap });
  /** a BEAN sub-card (bean units): scale S, its bottom edge at bean y `yb`, z offset dz; cy = the bean y of its main content */
  const beanCard = (key: string, S: number, yb: number, dz: number, fn: (p: Pen) => void, cy: number) => {
    const O = beanW([300, yb], dz);
    push(key, view(S, O, fn), O, S, { yaw: 0, size: tierOf(id, t, cam, beanW([300, cy], dz), 2.16 * S) });
  };
  if (place === "hill") {
    // ---------------- BEAN: body, legs, head (or the MEME head), the front arm ----------------
    const { s, meme } = beanState(id, t, lt), bk = fkey(s);
    beanCard(`beanB|${bk}`, BEAN_SC, 975, 0, (p) => drawSitBody(p, s), 700);
    beanCard(`beanL|${fkey({ k: s.kick, ph: s.kick ? s.ph : 0, lt })}`, 0.55, 975, Z_LEGS, (p) => drawSitLegs(p, s), 880);
    if (meme > 0.05) {
      const k = smooth(meme), spk = Math.floor(f / 2), sh = peakAt(id, t).shine, hy = 975 - (HEAD_L[1] - BEAN_L[1]) / BU;
      beanCard(`beanM|${fkey({ k, ph: s.ph, spk, sh, lt })}`, 0.62, 975, Z_HEAD, (p) => { const g = p.g; g.save(); g.translate(300, hy); drawMemeHead(p, k, s.ph, spk, sh, lt); g.restore(); }, 640);
    } else beanCard(`beanH|${fkey({ f: s.face, l: s.lid, ph: s.ph, t: s.tilt, lt })}`, 0.5, 746, Z_HEAD, (p) => drawSitHead(p, s), 570);
    if (s.R.front) beanCard(`beanF|${fkey({ r: s.R, lt })}`, 0.7, FRONT_BOX.y1 + 10, Z_FRONT, (p) => drawSitFront(p, s), 480);
    // ---------------- GRANDPA ----------------
    const G = gpaState(id, t, lt);
    if (id !== 6) push(`gpa|${fkey(G)}`, (p) => drawGpa(p, G), GPA_CARD, GPA_SC, { yaw: GPA_YAW });
    // ---------------- the SQUIGGLE in the chase (shot 3: its cheeky face; the hook's plain floater is fx.ts) ----------------
    const sq = squigAt(id, t);
    if (id === 3 && sq.k > 0.02) {
      const G3 = gazeAt(id, t), s1 = squigAt(id, t - 1 / FPS), v = Math.hypot(sq.x - s1.x, sq.y - s1.y) * FPS;
      const pose: GhostPose = G3.sneak > 0.3 || G3.scowl > 0.4 ? "nyah" : f >= 486 && f < 522 ? "dance" : G3.dizzy > 0.3 ? "wave" : v > 0.25 ? "dodge" : "smug";
      ghost("squig", { kind: "squig", pose, face: 1, ph: Math.floor(f / 3), light: lt }, squigW(id, t), SQUIG_SC * sq.k);
    }
    // ---------------- the PARTY round grandpa (shot 3) ----------------
    const PA = partyAt(id, t);
    if (id === 3 && PA.swarm > 0.02) partyPts(id, t).forEach((P, i) => {
      const pose: GhostPose = PA.photo > 0.5 ? "photo" : PA.party > 0.5 ? "party" : "drift";
      ghost(`party${i}`, { kind: GHOSTS[i % GHOSTS.length].kind, pose, face: 1, ph: Math.floor(f / 4) + i, light: lt, hat: PA.party > 0.5 ? 1 : 0, prop: PA.party > 0.5 && PA.photo < 0.5 ? (i === 2 ? "horn" : i === 5 ? "disco" : "") : "" }, P, PARTY_SC * PA.swarm * (0.6 + 0.4 * PA.party), 800);
    });
    // ---------------- the BUDDY (shot 6) ----------------
    const B = buddyAt(id, t);
    if (B.k > 0.02) {
      const c = buddyW(t), sc = buddySc(t), w = B.wave > 0.3 ? 1 : 0, bph = Math.floor(f / 4) % 2;
      push(`buddy|${w}|${bph}|${lt}`, (p) => drawWbc(p, { mode: "buddy", sq: 0, ph: bph, light: lt, wave: w }), [c[0], c[1] - (975 - WBC_C[1]) * SU * sc, c[2]], sc, { cap: 800 });
    }
  } else {
    // ---------------- inside the eye: the JELLY GHOSTS (shots 2, 5) ----------------
    GHOSTS.forEach((Gh, i) => {
      const g = ghostAt(id, t, i);
      // (fixA #1/#2) no shape swap: the watching ghosts raise their arms into hand-shadow poses (pk morphs, 1/12 steps);
      // their SHADOWS become the puppets (sets' atlas, same eyeAt.puppet value)
      const pose: GhostPose = g.look > 0.5 ? "watch" : g.wave > 0.5 ? "wave" : "drift";
      ghost(`eye${i}`, { kind: Gh.kind, pose, face: 1, ph: q(t * 3 + i, 4), light: lt, pk: pose === "watch" ? Math.round(g.puppet * 12) / 12 : 0 }, g.p, GHOST_SC * g.sc);
    });
    // ---------------- the CAPILLARY (shot 5): the red-cell jam + the white cell squeezing through ----------------
    if (id === 5) {
      const C = capAt(id, t), back = C.white - 0.17 - C.gap, cph = f % 8 < 4 ? 0 : 1;
      const red = (key: string, s: number, pose: CellPose, i: number, dz: number) => {
        if (Math.abs(s) > 1.5) return;
        const P = capPoint(s), sc = RBC_SC, cy = 727;   // the drawing's vertical centre (disc + sneakers) on the tube axis
        push(`cell${key}|${pose}|${i}|${cph}`, (p) => drawCell(p, { pose, i, ph: cph, light: lt, lid: 0 }), [P[0], P[1] - (975 - cy) * SU * sc, P[2] + dz], sc, { cap: 800 });
      };
      // ahead of the white cell: the JAM (grumpy commuters), shoved + squished as it pushes through
      const JAM: CellPose[] = ["fold", "honk", "watch", "fold", "honk", "watch", "fold"];
      for (let k = 0; k < 7; k++) {
        const base = -0.55 + k * 0.2 + C.flow, s = Math.max(base, C.white + 0.2 + k * 0.165);
        red(`a${k}`, s, s > base + 0.01 ? "squish" : JAM[k], k, k % 2 ? 0.02 : -0.02);
      }
      // behind it: the bright GAP (capAt.gap: keep it EMPTY), then the queue rushing after it
      for (let k = 0; k < 6; k++) red(`b${k}`, back - 0.11 - k * 0.2, k % 2 ? "fold" : "watch", k + 7, k % 2 ? 0.02 : -0.02);
      const W = capPoint(C.white), sc = WBC_SC;
      push(`cellW|${q(C.squeeze, 4)}|${cph}`, (p) => drawWbc(p, { mode: "cap", sq: C.squeeze, ph: cph, light: lt }), [W[0], W[1] - (975 - WBC_C[1]) * SU * sc, W[2] + 0.045], sc, { cap: 1280 });
    }
  }
  return out;
};
