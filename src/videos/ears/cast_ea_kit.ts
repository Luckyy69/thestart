// OWNER: agent c (cast). THE "EARS" CAST KIT: the shared drawing + limb machinery for every character of "Ears" (BEAN / his REFLECTION /
// GRANDPA BEAN, THE DOCTOR, THE PATIENTS), built on the channel kit (cast_nb noseDraw + hairCap, cast_dm_eye cuteEye, cast_rl_limb ik3 +
// UM, cast_tn_kit lerpAng, toon blobPts / headBlob).
//   * CHARACTER SPACE: every character is ONE yaw-0 card (fx_cam Card, scale BEAN_SC) whose units ARE world metres x UM about its origin O
//     (x = 300 + dx * UM, y = 975 - dy * UM): a drawn point at (dx, dy) IS the world point O + (dx, dy, 0) on that plane. Its layers (body,
//     lap, hands) are exact homotheties of it about the lens (fx_cam nearer): they look like ONE drawing and only sort in depth.
//   * THE MITTEN ARM: a 2-bone IK in 3D at EXACT contract lengths (UPPER_M / FOREARM_M: forearm 0.92 x upper) toward a pole (the elbow
//     drops + swings out, a little toward the lens), drawn as its projection: short, bent, SLEEVED (cuff at the wrist), a round MITTEN
//     (no thumb, no fingers: nothing can protrude in any frame). Blends RE-SOLVE the IK (never shrinks) with the mitten angle on the
//     SHORTEST path (lerpAng) and an optional LIFT (transits travel at chest height or above).
//   * THE C-EAR: a cute ROUND C-shaped cartoon ear (skin fill, ink rim, a soft inner shade + ONE inner C curl): never anatomical, never
//     pointy, never a tube. GROWTH = a UNIFORM scale about its attachment point; THE FLAP = a gentle rotation about the attachment.
//   * THE HEAD (eaHead): the channel BEAN head (headBlob 23, red nose, messy brown hair cap) with CUTE CARTOON EYES, scalable C-ears and the
//     AGE blend (age 0 young -> 1 GRANDPA: a WHITE TUFT, ROUND GLASSES, soft smile lines; the same red nose + cute big eyes).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, mixP, WHITE, cl01, lerp, alpha, glow, SH_SKIN, rrect } from "./cast_kit";
import { B_A, SKIN_B, HAIR, hairCap } from "./cast_bean";
import { EYE_X, EYE_Y, NOSE_Y, headDefaultsNB, noseDraw } from "./cast_nb";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { UM, ik3, V3u, mix3u } from "./cast_rl_limb";
import { lerpAng } from "./cast_tn_kit";
import { UPPER_M, FOREARM_M, EAR_H, EAR_PIVOT_DY, EA_PAL, BEAN_HEAD_R } from "./story";

export { UM };
export const M = (m: number) => m * UM;
/** a point (dx right, dy up, metres from the card origin) -> card units */
export const U = (dx: number, dy: number): P2 => [300 + dx * UM, 975 - dy * UM];
/** the head drawing scale: head-local B_A units -> card units (head radius = BEAN_HEAD_R) */
export const HEAD_K = (BEAN_HEAD_R * UM) / B_A;
export const mixHex = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)), u = cl01(k);
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * u).toString(16).padStart(2, "0")).join("");
};
export const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };

// ======================================================================================================================
// THE MITTEN ARM
// ======================================================================================================================
/** mitten: centre MC from the wrist along the hand angle, half-width MW, half-length ML (metres -> units) */
export const MW = M(0.042), ML = M(0.05), MC = M(0.046);
const L1 = UPPER_M * UM, L2 = FOREARM_M * UM;
export type MArm = { S3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; l1: number; l2: number };
/** rotate a hand-local point (0 = fingers up) */
export const rotH = (q: P2, a: number): P2 => [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)];
const solveM = (S3: V3u, W3: V3u, pole: V3u, a: number, flat: number, l1 = L1, l2 = L2): MArm => {
  const [E, W] = ik3(S3, W3, l1, l2, pole);
  return { S3, W3, pole, a, flat, S: [S3[0], S3[1]], E: [E[0], E[1]], W: [W[0], W[1]], l1, l2 };
};
/** an arm from shoulder S (units) whose PALM CENTRE lands on P (units), mitten angle a (0 = up, + = toward screen-right), the wrist at
 *  depth z (units toward the lens), elbow toward pole; lengths scale k (blob folk: stubbier arms) */
export const armTo = (S: P2, P: P2, a: number, pole: V3u, z = 0, flat = 0, k = 1): MArm => {
  const r = rotH([0, -MC], a);
  return solveM([S[0], S[1], 0], [P[0] - r[0], P[1] - r[1], z], pole, a, flat, L1 * k, L2 * k);
};
/** the mitten's palm centre (units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + r[0], A.W[1] + r[1]]; };
/** blend two arm poses: shoulder + wrist target + pole blend, the IK RE-SOLVED at exact lengths, the mitten angle on the SHORTEST path, the
 *  transit lifted by `lift` units (chest height or above) */
export const mixArm = (a: MArm, b: MArm, u: number, lift = 0): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3, b.W3, u), up = lift * Math.sin(Math.PI * u);
  return solveM(mix3u(a.S3, b.S3, u), [W[0], W[1] - up, W[2]], mix3u(a.pole, b.pole, u), lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, u), lerp(a.l1, b.l1, u), lerp(a.l2, b.l2, u));
};
/** keyed arm poses: [frame, arm][] blended with smoothstep between keys (lift on each transit) */
export const armKeys = (f: number, K: [number, MArm][], lift = 0): MArm => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) {
    const [f0, a] = K[i], [f1, b] = K[i + 1];
    if (f < f1) return mixArm(a, b, sm((f - f0) / Math.max(1e-6, f1 - f0)), lift);
  }
  return K[K.length - 1][1];
};
export type Dress = { cloth: string; clothDk: string; cuff: string; skin: string; w: number; stripe?: string };
/** the long sleeve: shoulder -> elbow -> wrist (a soft bend through the elbow), a cuff band at the wrist; the mitten is drawn separately */
export const sleeve = (p: Pen, A: MArm, D: Dress) => {
  const S = A.S, E = A.E, W = A.W, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const mid = mixP(S, W, 0.5), path = Math.hypot(E[0] - mid[0], E[1] - mid[1]) < 1 ? [S, E, W] : thru(S, E, W, 16);
  p.stroke(path, D.w + 10, INK); p.stroke(path, D.w, D.cloth);
  if (D.stripe) {
    // soft tee stripes across the sleeve (short strokes perpendicular to the path)
    for (let i = 2; i < path.length - 3; i += 3) {
      const q = path[i], r = path[i + 1], d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, n: P2 = [-(r[1] - q[1]) / d, (r[0] - q[0]) / d];
      p.stroke([[q[0] + n[0] * D.w * 0.44, q[1] + n[1] * D.w * 0.44], [q[0] - n[0] * D.w * 0.44, q[1] - n[1] * D.w * 0.44]], D.w * 0.16, rgba(D.stripe, 0.85));
    }
  }
  p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), D.w * 0.26, rgba(D.clothDk, 0.4));
  const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-u[1], u[0]], cw = D.w * 0.56;
  const c0: P2 = [W[0] - u[0] * M(0.035), W[1] - u[1] * M(0.035)];
  p.poly([[c0[0] + n[0] * cw, c0[1] + n[1] * cw], [W[0] + n[0] * cw, W[1] + n[1] * cw], [W[0] - n[0] * cw, W[1] - n[1] * cw], [c0[0] - n[0] * cw, c0[1] - n[1] * cw]], D.cuff, 4);
};
/** THE MITTEN: one plump round paddle (no thumb, no fingers), flat 0 = plump .. 1 = a flatter open palm (tap / cup) */
export const mitten = (p: Pen, A: MArm, skin: string, lt: number, k = 1) => {
  local(p, A.W[0], A.W[1], A.a, () => {
    const w = MW * (1 + 0.06 * A.flat), l = ML * (1 - 0.06 * A.flat);
    const pts: P2[] = [];
    for (let i = 0; i < 48; i++) { const an = (i / 48) * Math.PI * 2, c = Math.cos(an), s = Math.sin(an), e = 0.82; pts.push([Math.sign(c) * Math.abs(c) ** e * w * (s > 0 ? 0.92 : 1), -MC + Math.sign(s) * Math.abs(s) ** e * l]); }
    p.shadedFill(pts, skin, mul(skin, SH_SKIN), lt, w, 0.35);
    p.ell(-w * 0.3, -MC - l * 0.4, w * 0.28, l * 0.18, rgba(WHITE, 0.45), 0);
    // an OPEN palm (flat): a soft round palm pad (reads as an open hand, never a knob)
    if (A.flat > 0.3) p.ell(0, -MC + l * 0.08, w * 0.52, l * 0.46, rgba("#ff9a9a", 0.28 * Math.min(1, (A.flat - 0.3) / 0.5)), 0);
    p.poly(pts, null, 4.6);
  }, k);
};

// ======================================================================================================================
// THE C-EAR (head-local B_A units)
// ======================================================================================================================
/** ear half-height (head units) at scale 1: EAR_H tall */
export const EAR_HH = (EAR_H / 2) * UM / HEAD_K;
/** the attachment points (head-local; the head blob bulges ~10 % to screen-left, so the attachments sit just inside each outline) */
export const EAR_ATT = (sd: number): P2 => [sd < 0 ? -1.02 * B_A : 0.82 * B_A, -EAR_PIVOT_DY * UM / HEAD_K];
/** a cute round C-ear on side sd, scale k about its attachment, flap angle fa (rad, + = up like a wing) */
export const cEar = (p: Pen, sd: number, k: number, fa: number, skin: string, lt: number, shade = "#f0a890", att?: P2, hh = EAR_HH) => {
  const at = att ?? EAR_ATT(sd), h = hh, w = h * 0.74;
  local(p, at[0], at[1], -sd * fa, () => {
    const cx = sd * w * 0.78, pts: P2[] = [];
    for (let i = 0; i < 48; i++) { const an = (i / 48) * Math.PI * 2; pts.push([cx + Math.cos(an) * w * (Math.cos(an) * sd < 0 ? 0.92 : 1), Math.sin(an) * h * (Math.sin(an) > 0 ? 0.94 : 1)]); }
    p.shadedFill(pts, skin, mul(skin, SH_SKIN), lt, h, 0.35);
    p.clip(pts, () => p.ell(cx + sd * w * 0.06, h * 0.02, w * 0.62, h * 0.66, rgba(shade, 0.45), 0));
    p.poly(pts, null, 4.6);
    // the ONE soft inner C curl (opening toward the head)
    const a0 = sd > 0 ? -100 : 60, a1 = sd > 0 ? 120 : 280;
    p.arc(cx + sd * w * 0.08, h * 0.04, w * 0.5, h * 0.56, a0, a1, 4.2, rgba(INK, 0.6));
  }, k);
};

// ======================================================================================================================
// THE MOUTH (head-local)
// ======================================================================================================================
export const MOUTH_C = "#5a1424";
export const MY = 0.45 * B_A;
export type Mouth = { kind: "curve"; pts: P2[] } | { kind: "o"; k: number } | { kind: "grin"; k: number };
export const curve = (w: number, d: (u: number) => number, n = 13): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
export const dSmile = (u: number) => 3 + 9 * (1 - u * u);
export const dFlat = (u: number) => 6 + 1.2 * u * u;
export const dWobble = (u: number, ph: number) => 12 - 9 * (1 - u * u) + 2.2 * Math.sin(4 * Math.PI * u + ph) * (0.4 + 0.6 * Math.abs(u));
export const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (m.kind === "curve") { p.stroke(m.pts, 6.5); return; }
  if (m.kind === "o") { const k = cl01(m.k); p.ell(0, MY + 8, 6 + 7 * k, 7 + 9 * k, MOUTH_C, 5); return; }
  const k = cl01(m.k), w = 24 + 8 * k, lo = 6 + 14 * k;
  if (k < 0.12) { p.stroke(thru([-w, MY + 2], [0, MY + 13], [w, MY + 2], 10), 6.5); return; }
  const m2: P2[] = [...thru([-w, MY - 2], [0, MY + 5], [w, MY - 2], 12), ...thru([w, MY - 2], [0, MY + lo + 8], [-w, MY - 2], 12).slice(1)];
  p.poly(m2, MOUTH_C, 0); p.clip(m2, () => p.poly(rrect(-w - 4, MY - 8, w + 4, MY + 6 + 2 * k, 3), WHITE, 0)); p.poly(m2, null, 5);
  for (const sd of [-1, 1]) p.arc(sd * (w + 3), MY - 4, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3);
};

// ======================================================================================================================
// THE HEAD
// ======================================================================================================================
export type E1 = Omit<EyeO, "sd" | "skin">;
export type HeadS = {
  lt: number; age: number; earK: number; flap: number;
  eyes: [E1, E1]; brows: [number, number]; browUp: [number, number]; mouth: Mouth; blush: number; gloss: number;
};
const TUFT = EA_PAL.tuft, TUFT_DK = EA_PAL.tuftDk;
/** GRANDPA's WHITE TUFT: a soft fluffy white crown tuft + two little puffs above the ears (head-local) */
const tuft = (p: Pen, a: number, lt: number) => {
  const puff = (cx: number, cy: number, r: number, seed: number) => {
    const pts = blobPts(cx, cy, { a: r, b: r * 0.8, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0.06, seed }, 40);
    p.shadedFill(pts, TUFT, TUFT_DK, lt, r, 0.4); p.poly(pts, null, 4.4);
  };
  puff(-0.22 * a, -0.98 * a, 0.2 * a, 3); puff(0.14 * a, -1.02 * a, 0.22 * a, 5); puff(-0.02 * a, -1.12 * a, 0.2 * a, 7);
  // the curl on top
  p.stroke(thru([0.0 * a, -1.18 * a], [0.12 * a, -1.34 * a], [0.24 * a, -1.24 * a], 8), 9, INK); p.stroke(thru([0.0 * a, -1.18 * a], [0.12 * a, -1.34 * a], [0.24 * a, -1.24 * a], 8), 5, TUFT);
  for (const sd of [-1, 1]) { const x = sd < 0 ? -0.9 * a : 0.74 * a; puff(x, -0.42 * a, 0.16 * a, 11 + sd); }
};
/** ROUND GLASSES (head-local): two round rims round the eyes + a bridge; pale lens tint with a soft glint (eyes stay big + round) */
const glasses = (p: Pen, k: number) => {
  const r = 40, g = p.g;
  for (const sd of [-1, 1]) {
    const cx = sd * EYE_X, cy = EYE_Y + 2;
    g.save(); g.globalAlpha *= 0.22 * k; p.ell(cx, cy, r, r, EA_PAL.glassLens, 0); g.restore();
    p.ell(cx, cy, r, r, null, 7);
    alpha(p, 0.7 * k, () => p.arc(cx, cy, r - 8, r - 8, 200, 245, 4, WHITE));
  }
  p.stroke(thru([-EYE_X + r - 2, EYE_Y - 4], [0, EYE_Y - 12], [EYE_X - r + 2, EYE_Y - 4], 8), 6.5);
  // the temple arms toward the ears
  p.stroke([[-EYE_X - r + 1, EYE_Y - 4], [-0.98 * B_A, EYE_Y - 10]], 6); p.stroke([[EYE_X + r - 1, EYE_Y - 4], [0.8 * B_A, EYE_Y - 10]], 6);
};
/** draw the head (head-local B_A units, call inside local(hc, tilt, HEAD_K)); ears first (behind the head outline) */
export const eaHead = (p: Pen, s: HeadS, skin = SKIN_B) => {
  const a = B_A, lt = s.lt, age = cl01(s.age);
  for (const sd of [-1, 1]) cEar(p, sd, s.earK, s.flap, skin, lt);
  const hp = blobPts(0, 0, headBlob(23, a, 0));
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
  p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.36 * a, 0.24 * a, "#ff7a8a", 0.25 + 0.4 * s.blush); });
  p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  // smile lines (grandpa): two soft little crow's-feet at the outer eye corners
  if (age > 0.02) alpha(p, 0.55 * age, () => { for (const sd of [-1, 1]) for (const k of [-1, 1]) p.stroke([[sd * (EYE_X + 44), EYE_Y + k * 8], [sd * (EYE_X + 56), EYE_Y + k * 14]], 3.2, rgba(INK, 0.8)); });
  // the eyes (cute cartoon eyes; wide = a touch bigger)
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const e = sd < 0 ? s.eyes[0] : s.eyes[1], w = cl01(((e.wide ?? 0) - 0.35) / 0.7);
    local(p, sd * EYE_X, EYE_Y, 0, () => {
      cuteEye(p, 0, 0, { ...e, wide: Math.min(1, e.wide ?? 0), sd, skin, iris: "#3a2214" });
      const k = s.gloss * cl01(1 - e.lid * 1.6);
      if (k > 0.02) alpha(p, k, () => { p.dot(-10, -11, 6.5, rgba(WHITE, 0.95)); p.dot(9, 9, 3, rgba(WHITE, 0.9)); });
    }, 1 + 0.2 * w);
  }
  // brows (inner / outer dy per side, + browUp lifts a whole brow: the deadpan raise)
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const e = sd < 0 ? s.eyes[0] : s.eyes[1], w = 1 + 0.2 * cl01(((e.wide ?? 0) - 0.35) / 0.7), by = EYE_Y - 30 * w - 14 - (sd < 0 ? s.browUp[0] : s.browUp[1]);
    const b = s.brows, up = cl01((sd < 0 ? s.browUp[0] : s.browUp[1]) / 20), A: P2 = [sd * (EYE_X - 22), by + b[0]], C: P2 = [sd * (EYE_X + 22), by + b[1]];
    const Mi: P2 = [sd * EYE_X, (A[1] + C[1]) / 2 - 4 - 7 * up], bw = 1 + 0.25 * age;
    p.g.lineCap = "round"; p.stroke(thru(A, Mi, C, 10), 9 * bw, age > 0.5 ? mixHex(INK, "#6a6078", (age - 0.5) * 1.2) : INK);
  }
  drawMouth(p, s.mouth);
  const nh = headDefaultsNB(lt, 0);
  noseDraw(p, nh, 0, NOSE_Y);
  // hair: the young messy brown cap fades out as the WHITE TUFT fades in (the cap whitens on the way)
  if (age < 0.999) alpha(p, 1 - sm(age * 1.15), () => hairCap(p, a, lt, mixHex(HAIR, TUFT, age)));
  if (age > 0.001) alpha(p, sm(age * 1.3 - 0.15), () => tuft(p, a, lt));
  if (age > 0.001) { const k = sm((age - 0.25) / 0.6); if (k > 0.001) alpha(p, k, () => local(p, 0, 0, 0, () => glasses(p, k), 0.9 + 0.1 * k)); }
};
/** a default open-eyed head state */
export const headS0 = (lt: number): HeadS => ({
  lt, age: 0, earK: 1, flap: 0, eyes: [{ lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }, { lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }],
  brows: [0, 0], browUp: [0, 0], mouth: curve(18, dSmile), blush: 0.3, gloss: 0.5,
});
/** blend the eyes toward o by k */
export const setEyes = (h: HeadS, o: Partial<E1>, k = 1) => {
  if (k <= 0) return;
  h.eyes = h.eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k),
    look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k), glassy: lerp(e.glassy ?? 0, o.glassy ?? e.glassy ?? 0, k) })) as [E1, E1];
};
export const setBrows = (h: HeadS, b: [number, number], k: number) => { if (k > 0) h.brows = [lerp(h.brows[0], b[0], k), lerp(h.brows[1], b[1], k)]; };
export { headBlob, blobPts };
