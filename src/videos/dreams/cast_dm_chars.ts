// OWNER: agent c (cast). The supporting characters of "Dreams" (window cards): THE DREAM CINEMA CREW (shot 2 only), BUILT agent c on the past
// FINAL crew kit (cast_ps_chars: round superellipse blobs with ink rims, the cute eyes of cast_dm_eye, SHORT stubby sleeved arms ending in
// round MITTENS: no fingers and NO thumb bump at all, so no mitten can ever read as a gesture). Card units = world metres x UM (BEAN_SC card
// scale), figure metres from the soles. Every hand is OPEN (a round mitten), a PRESS (a flattened mitten DOWN on the contact point), a LIFT
// (both mittens under the lid's front edge), a TA-DA (short bent arms, open mittens at SHOULDER height splayed OUTWARD), a SHRUG / palm brush
// (chest height) or a REST in front of the chest; arms clamped SHORT, always bent; mittens travel at chest height or above. The mitten that
// touches a prop (the ON dome, the SAVE rocker, the lid) is drawn on a NEARER homothety card (it looks identical) so it sits IN FRONT of
// that prop, exactly ON body's contact point (projBodyAt.btn, saveRockerAt.top, boxLidAt.edge; projected along the camera ray).
//   THE OPERATOR "c0" (crewSoles(t, "c0"): BEHIND THE CONSOLE until 440, then beside THE SAVED DREAMS BOX): a ROUND WIDE lavender blob (crew /
//     crewDk; wider than tall), big cute eyes, rosy cheeks, a floppy blue NIGHT-CAP flopping to one side with a white POMPOM, a chunky headset
//     (a band, a round ear cup with an orange pad, a tiny round mic bud on a SHORT stub). Plan: dozing at its post (245-318: happy-closed
//     eyes, a slow sway on the beat, the night-cap drooping); sleepy0 (318-366: a content sleepy smile, swaying, eyes closed-happy or open,
//     never half-lidded); press0 (367-387: its flat mitten comes DOWN onto the rocker's OFF half (the half on its screen-right, so its LEFT
//     mitten) ON "save" 377, then lifts; a pleased little smile); dust0 (388-400: "job done": brushing its mittens together at chest height);
//     watch (412-452: eyes up to the screen); lid0 (462-488: the near mitten TAPS the lid's front corner at chest height, the lid BOINGS open by itself, an open-palm ta-da at it); peek0
//     (478-492: leans in, eyes down into the box, an "o"); shrug0 (488-508: an open-mitten SHRUG at chest height ON "saved" 490, brows up,
//     a wobbly "meh" mouth), then a little sigh to the lens.
//   THE PROJECTIONIST "c1" (CREW_L.c1 beside THE PROJECTOR, turned 3/4 toward it): a ROUND WIDE mint blob (crew1 / crew1Dk), a little yellow
//     CAP (cap / capDk), the same headset. press1 (246-259: its flat mitten DOWN on the projector's round ON dome ON 252, eyes on the dome,
//     then a squeezed happy grin as it clicks); cheer1 (262-280: a happy hop, a TA-DA: both open mittens up at shoulder height splayed
//     outward); then watches the screen with a happy sway on the beat to 526.
import { Pen, INK, mul } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { V3, FPS, DM_PAL, CrewWho, crewSoles, crewAt, crewBlinkAt, beatPh, k1 } from "./story";
import { CamB, Card, cardOf, worldU, unitW, nearer, cardDist } from "./fx_cam";
import { P2, rgba, local, thru, WHITE, cl01, lerp } from "./cast_kit";
import { UM, BEAN_SC } from "./cast_rl_limb";
import { windowed, BB, fkey, sm, camOf, F } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { projBodyAt, saveRockerAt, boxLidAt } from "./body";
import { BOX_W, BOX_D } from "./story";

const LT = -2.3;
type E2 = Omit<EyeO, "sd" | "skin">;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** figure metres (x right, y UP from the soles) -> card units */
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const lerpP = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** a superellipse blob (flatter top / rounder bottom), card units */
const roundPts = (cx: number, cy: number, a: number, b: number, rot = 0, n = 72): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.5 : 2.2);
    const x = a * Math.sign(c) * Math.abs(c) ** e, y = b * Math.sign(s) * Math.abs(s) ** e;
    o.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return o;
};

// ---------------- the figure (world metres) ----------------
const BODY_Y = 0.54, BODY_RX = 0.5, BODY_RY = 0.46, EYE_Y = 0.85, MOUTH_Y = 0.73, SH_X = 0.36, SH_Y = 0.64, ARM_L = 0.27, MIT_R = 0.068;
/** a round MITTEN (no fingers, no thumb): centre c, radius r, angle an (0 = up), flat (0..1: squashed into a flat pressing palm) */
const mitten = (p: Pen, c: P2, r: number, an: number, col: string, flat = 0) => {
  local(p, c[0], c[1], an, () => {
    p.ell(0, 0, r * (1 + 0.15 * flat), r * (1.05 - 0.4 * flat), col, 4.6);
    p.ell(-0.3 * r, -0.38 * r, 0.24 * r, 0.15 * r, rgba(WHITE, 0.55), 0);
  });
};
/** a stubby SLEEVED arm: shoulder S -> wrist W (a soft bend, never straight), width w, cloth col */
const stubArm = (p: Pen, S: P2, W: P2, w: number, col: string, dk: string, bend: number) => {
  const m = lerpP(S, W, 0.5), d: P2 = [W[0] - S[0], W[1] - S[1]], L = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / L, d[0] / L];
  const k: P2 = [m[0] + n[0] * bend * L * 0.22, m[1] + n[1] * bend * L * 0.22], pts = thru(S, k, W, 10);
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, w + 9, INK); p.stroke(pts, w, col);
  p.stroke(pts.slice(2).map(([x, y]) => [x + 2, y + w * 0.28] as P2), w * 0.3, rgba(dk, 0.45));
};
/** clamp a hand target to within L of the shoulder (the arm never stretches) */
const reach = (S: P2, T: P2, L: number): P2 => { const d = dist(S, T); return d <= L ? T : lerpP(S, T, L / d); };

type Mo = "smile" | "grin" | "o" | "sleepy" | "meh" | "proud" | "squee";
export type CrewS = {
  who: CrewWho; sq: number; hop: number; lean: number; fdx: number;
  R: P2; L: P2; anR: number; anL: number; flatR: number; flatL: number; /** the elbow bends (stubArm) */ bR: number; bL: number;
  eyes: E2; m: Mo; blush: number; brow: number; droop: number; sway: number;
  /** the mitten drawn on the nearer card (null = none): its hand + the depth to move it toward the lens */ near: { h: "R" | "L" | "B"; dz: number } | null;
};
const crewT = (s: CrewS) => (x: number, y: number): P2 => {
  const sx = 1 + 0.35 * s.sq, sy = 1 - s.sq, q = mU(x * sx, y * sy + s.hop);
  const c = mU(0, 0), an = s.lean, dx = q[0] - c[0], dy = q[1] - c[1];
  return [c[0] + dx * Math.cos(an) - dy * Math.sin(an), c[1] + dx * Math.sin(an) + dy * Math.cos(an)];
};
const COL: Record<CrewWho, [string, string]> = { c0: [DM_PAL.crew, DM_PAL.crewDk], c1: [DM_PAL.crew1, DM_PAL.crew1Dk] };
const drawBody = (p: Pen, s: CrewS) => {
  const olS = p.ol; p.ol = 5;
  const T = crewT(s), [col, dk] = COL[s.who], u = UM;
  for (const sd of [-1, 1]) { const c = T(sd * 0.17, 0.035); p.ell(c[0], c[1], 0.1 * u, 0.05 * u, dk, 4.2); }
  const c = T(0, BODY_Y), body = roundPts(c[0], c[1], BODY_RX * u * (1 + 0.35 * s.sq), BODY_RY * u * (1 - s.sq), s.lean);
  p.shadedFill(body, col, dk, LT, BODY_RX * u, 0.4);
  p.clip(body, () => {
    const b0 = T(0, 0.3);
    p.ell(b0[0], b0[1], 0.24 * u, 0.15 * u, rgba(WHITE, 0.16), 0);
    p.stroke(thru(T(-0.36, 0.45), T(-0.28, 0.72), T(-0.08, 0.84), 8), 9, rgba(WHITE, 0.28));
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE
  const fc = T(s.fdx, EYE_Y), a = 0.14 * u;
  local(p, fc[0], fc[1], s.lean, () => {
    for (const sd of [-1, 1]) p.ell(sd * 1.15 * a, 0.62 * a, 0.36 * a, 0.24 * a, rgba("#ff8a9a", 0.3 + 0.35 * s.blush), 0);
    const es = (0.52 * a) / 26;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.72 * a, 0, 0, () => cuteEye(p, 0, 0, { ...s.eyes, sd, skin: col, iris: "#2a1a3a" }), es);
    // little brows (lift with surprise / the shrug)
    for (const sd of [-1, 1]) p.stroke(thru([sd * 0.5 * a, -0.62 * a - s.brow * 0.12 * a], [sd * 0.72 * a, -0.7 * a - s.brow * 0.16 * a], [sd * 0.94 * a, -0.62 * a - s.brow * 0.1 * a + 0.04 * a], 6), 5, mul(dk, [0.7, 0.7, 0.8]));
    const my = (EYE_Y - MOUTH_Y) * UM, mw = 0.32 * a;
    const MC = "#5a1e2a";
    switch (s.m) {
      case "smile": p.stroke(thru([-mw, my - 0.06 * a], [0, my + 0.16 * a], [mw, my - 0.06 * a], 10), 5, INK); break;
      case "sleepy": p.stroke(thru([-mw * 0.7, my], [0, my + 0.1 * a], [mw * 0.7, my], 10), 4.6, INK); break;
      case "proud": p.stroke(thru([-mw * 1.15, my - 0.1 * a], [0, my + 0.22 * a], [mw * 1.15, my - 0.1 * a], 10), 5.2, INK); for (const sd of [-1, 1]) p.arc(sd * mw * 1.25, my - 0.1 * a, 0.06 * a, 0.08 * a, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
      case "o": p.ell(0, my + 0.04 * a, 0.1 * a, 0.13 * a, MC, 4); break;
      case "meh": p.stroke([[-mw * 0.8, my + 0.06 * a], [-mw * 0.3, my + 0.01 * a], [mw * 0.2, my + 0.07 * a], [mw * 0.8, my + 0.02 * a]], 5, INK); break;
      case "grin": case "squee": {
        const w = mw * (s.m === "squee" ? 1.15 : 1), lo = s.m === "squee" ? 0.38 : 0.3;
        const m = [...thru([-w, my - 0.08 * a], [0, my - 0.02 * a], [w, my - 0.08 * a], 10), ...thru([w, my - 0.08 * a], [0, my + lo * a], [-w, my - 0.08 * a], 12)];
        p.poly(m, MC, 0); p.clip(m, () => p.poly([[-w - 4, my - 0.2 * a], [w + 4, my - 0.2 * a], [w + 4, my + 0.02 * a], [-w - 4, my + 0.02 * a]], WHITE, 0)); p.poly(m, null, 4.2); break;
      }
    }
  });
  // THE HAT: c0 the floppy blue NIGHT-CAP (a soft cone flopping to one side, a white pompom), c1 the little yellow cap
  const ht = T(0, BODY_Y + BODY_RY - 0.05);
  if (s.who === "c0") {
    local(p, ht[0], ht[1], s.lean, () => {
      const w = 0.3 * u, dr = s.droop, sw = s.sway;
      const tip: P2 = [(0.36 + 0.12 * dr + 0.04 * sw) * u, (-0.1 + 0.16 * dr) * u];
      const cone: P2[] = [[-w, 0.02 * u], ...thru([-w * 0.8, -0.1 * u], [0.02 * u, -0.3 * u + 0.05 * dr * u], tip, 14), ...thru(tip, [0.12 * u, -0.1 * u], [w, 0.02 * u], 12)];
      p.poly(cone, DM_PAL.nightcap, 4.6);
      p.clip(cone, () => { p.stroke(thru([-w * 0.5, -0.06 * u], [0, -0.2 * u], [tip[0] * 0.7, tip[1] - 0.03 * u], 10), 7, rgba(WHITE, 0.28)); });
      // the white cuff band + the pompom
      p.poly([[-w * 1.05, 0.04 * u], [w * 1.05, 0.04 * u], [w * 0.98, -0.05 * u], [-w * 0.98, -0.05 * u]], "#f4f0ff", 4.4);
      const pp = 0.065 * u;
      p.ell(tip[0], tip[1] + 0.02 * u, pp, pp, DM_PAL.pompom, 4.4); p.ell(tip[0] - pp * 0.3, tip[1] - pp * 0.2, pp * 0.35, pp * 0.25, rgba("#d8d8f0", 0.7), 0);
    });
  } else {
    local(p, ht[0], ht[1], s.lean, () => {
      const w = 0.2 * u, h = 0.11 * u;
      p.poly(thru([-w, 0], [0, -h * 1.9], [w, 0], 16), DM_PAL.cap, 4.4);
      p.clip(thru([-w, 0], [0, -h * 1.9], [w, 0], 16), () => { p.ell(-w * 0.4, -h * 0.7, w * 0.2, h * 0.3, rgba(WHITE, 0.55), 0); p.stroke([[0, -h * 1.5], [0, 0]], 2.4, rgba(DM_PAL.capDk, 0.8)); });
      p.dot(0, -h * 1.0 - 2, w * 0.08, DM_PAL.capDk);
      p.poly(thru([-w * 0.95, -h * 0.05], [-w * 0.3, h * 0.5], [w * 0.4, -h * 0.05], 12).concat(thru([w * 0.35, h * 0.05], [-w * 0.3, h * 0.25], [-w * 0.9, h * 0.05], 10)), DM_PAL.capDk, 4);
    });
  }
  {
    // THE HEADSET: a band over the top, round ear cups with an orange pad, the MIC a SHORT stub + a round bud (never a wire)
    const eR = T(-(BODY_RX - 0.03), EYE_Y + 0.02), eL = T(BODY_RX - 0.03, EYE_Y + 0.02), top = T(0, BODY_Y + BODY_RY + 0.04);
    const band = thru(eR, top, eL, 18);
    p.stroke(band, 0.03 * u + 9, INK); p.stroke(band, 0.03 * u, DM_PAL.headset);
    for (const [e, sd] of [[eR, -1], [eL, 1]] as [P2, number][]) {
      p.ell(e[0], e[1], 0.06 * u, 0.078 * u, DM_PAL.headset, 4.4);
      p.ell(e[0] - sd * 0.012 * u, e[1], 0.036 * u, 0.052 * u, DM_PAL.headsetPad, 3);
    }
    // (QA fix B8) a SHORT stub that stays INSIDE the body outline (never a stick + knob past the silhouette)
    const m0: P2 = [eL[0] - 0.03 * u, eL[1] + 0.05 * u], m1 = T(BODY_RX * 0.62, MOUTH_Y + 0.02);
    p.stroke([m0, m1], 0.018 * u + 7, INK); p.stroke([m0, m1], 0.018 * u, DM_PAL.headset);
    p.ell(m1[0], m1[1], 0.03 * u, 0.03 * u, DM_PAL.headsetPad, 3.6);
  }
  // THE ARMS (short nub sleeves in the body colour; the mittens after)
  const shR = T(-SH_X, SH_Y), shL = T(SH_X, SH_Y), w = 0.11 * u;
  stubArm(p, shR, s.R, w, col, dk, s.bR);
  stubArm(p, shL, s.L, w, col, dk, s.bL);
  p.ol = olS;
};
const drawMittens = (p: Pen, s: CrewS, which: "R" | "L" | "B" | "none" | "all") => {
  const olS = p.ol; p.ol = 5;
  const [col] = COL[s.who], r = MIT_R * UM;
  if (which === "all" || which === "R" || which === "B") mitten(p, s.R, r, s.anR, col, s.flatR);
  if (which === "all" || which === "L" || which === "B") mitten(p, s.L, r, s.anL, col, s.flatL);
  p.ol = olS;
};
const blank = (who: CrewWho): CrewS => ({ who, sq: 0, hop: 0, lean: 0, fdx: 0, R: [0, 0], L: [0, 0], anR: 0.35, anL: -0.35, flatR: 0, flatL: 0, bR: 0.5, bL: -0.5,
  eyes: { lid: 0, bot: 0.1, look: [0, 0] }, m: "smile", blush: 0.35, brow: 0, droop: 0, sway: 0, near: null });

// ---------------- THE PLANS ----------------
type CPlan = { s: CrewS; K: Card; dzNear: number };
const crewPlan = (t: number, C: V3, who: CrewWho): CPlan => {
  const f = t * FPS, Cr = crewAt(t), O = crewSoles(t, who), K = cardOf(O, BEAN_SC, C);
  const s = blank(who), T = () => crewT(s);
  const bt = beatPh(f), beatSw = Math.sin(bt * Math.PI * 2);
  s.eyes = { lid: crewBlinkAt(t), bot: 0.1, look: [0, 0] };
  s.sq = 0.025 * Math.sin(((f / FPS) * 2 * Math.PI) / 2.4 + (who === "c1" ? 1.3 : 0));
  const rest = (h: "R" | "L"): P2 => T()(h === "L" ? 0.3 : -0.3, 0.5);
  s.R = rest("R"); s.L = rest("L");
  let dzNear = 0;
  /** a world contact point -> this card's units (along the camera ray) */
  const onCard = (X: V3): P2 => worldU(K, X, C);
  const nearDz = (X: V3) => Math.max(0.05, cardDist(K, C) - Math.hypot(X[0] - C[0], X[2] - C[2]) * 0.98 + 0.12);
  if (who === "c1") {
    s.fdx = -0.07; s.eyes = { ...s.eyes, look: [-0.45, -0.15] };
    // ---- PRESS1: its flat RIGHT mitten (screen-left, the projector's side) DOWN on the round ON dome ----
    const pr = Cr.press1, B = projBodyAt(t);
    if (pr > 0.001) {
      const q = onCard(B.btn), lift = (1 - k1(f, [[246, 0], [251, 1], [255, 1], [259, 0.3]])) * 0.12 * UM;
      s.R = lerpP(s.R, [q[0], q[1] - MIT_R * UM * 0.55 - lift], sm(pr)); s.anR = lerp(s.anR, -0.2, sm(pr)); s.flatR = sm(pr);
      s.eyes = { ...s.eyes, look: [-0.6, 0.55] }; s.m = f >= 252 ? "squee" : "o"; s.lean = -0.06 * pr;
      if (f >= 252) s.eyes = { ...s.eyes, lid: Math.max(s.eyes.lid, k1(f, [[252, 0], [253, 1], [258, 1], [259, 0]])) };
      s.near = { h: "R", dz: 0 }; dzNear = nearDz(B.btn);
    }
    // ---- CHEER1: a happy hop + a TA-DA (both open mittens up at SHOULDER height, splayed outward, arms bent) ----
    if (Cr.cheer1 > 0.001) {
      const u = Cr.cheer1, wv = 0.02 * Math.sin(((f - 262) / 5) * Math.PI);
      s.hop = 0.06 * u * Math.abs(Math.sin(((f - 262) / 9) * Math.PI));
      // (QA fix A2) SHORT arms splayed OUT sideways at SHOULDER height (never up beside the face), the elbows drooping (bent), palms out
      s.R = lerpP(s.R, T()(-0.53, 0.7 + wv), u); s.L = lerpP(s.L, T()(0.53, 0.7 - wv), u);
      s.anR = lerp(s.anR, -1.25, u); s.anL = lerp(s.anL, 1.25, u); s.bR = lerp(0.5, -0.9, u); s.bL = lerp(-0.5, 0.9, u);
      s.m = "squee"; s.eyes = { ...s.eyes, bot: 0.1, look: [0, 0] }; s.blush = 0.75; s.brow = 0.8 * u;
    }
    // ---- then it watches the show: a happy sway on the beat, eyes on the screen ----
    if (f >= 280) {
      const u = k1(f, [[280, 0], [288, 1]]);
      s.lean = 0.035 * beatSw * u; s.m = "smile"; s.eyes = { ...s.eyes, look: [lerp(0, -0.55, u), lerp(0, -0.45, u)] };
    }
  } else {
    // ---- c0 THE OPERATOR ----
    const sl = Math.max(f < 318 ? 1 : 0, Cr.sleepy0);
    s.sway = beatSw; s.droop = 0.4 + 0.6 * sl;
    if (f < 367) {
      // dozing at its post: happy-closed eyes, a content smile, a slow sway on the beat, the night-cap drooping
      s.lean = 0.04 * beatSw * sl; s.eyes = { ...s.eyes, lid: Math.max(s.eyes.lid, sl > 0.5 ? 1 : 0) }; s.m = sl > 0.5 ? "sleepy" : "smile";
      s.R = T()(-0.24, 0.55); s.L = T()(0.24, 0.55); s.anR = 0.6; s.anL = -0.6;
    }
    // ---- PRESS0: its LEFT flat mitten (screen-right: the rocker's OFF half) DOWN onto the rocker ON "save" 377, then up ----
    const pr = Cr.press0, Rk = saveRockerAt(t);
    if (pr > 0.001 || (f >= 360 && f < 367)) {
      const wake = k1(f, [[360, 0], [364, 1]]);
      s.eyes = { ...s.eyes, lid: lerp(s.eyes.lid ?? 0, 0, wake) };
      const rk: V3 = [Rk.top[0] + 0.03, Rk.top[1], Rk.top[2] - 0.06], q = onCard(rk), lift = (1 - k1(f, [[367, 0], [372, 1], [380, 1], [387, 0.2]])) * 0.12 * UM;
      s.L = lerpP(s.L, [q[0], q[1] - MIT_R * UM * 0.5 - lift], sm(pr)); s.anL = lerp(s.anL, 0.2, sm(pr)); s.flatL = sm(pr);
      s.eyes = { ...s.eyes, look: [0.5 * pr, 0.6 * pr] }; s.m = f >= 377 ? "proud" : "o"; s.lean = 0.05 * pr; s.droop = 0.4;
      if (pr > 0.001) { s.near = { h: "L", dz: 0 }; dzNear = nearDz(rk); }
    }
    // ---- DUST0: "job done": brushing the mittens together at chest height (little alternating rubs), a proud nod ----
    if (Cr.dust0 > 0.001) {
      const u = Cr.dust0, rb = Math.sin(((f - 388) / 3) * Math.PI) * 0.04;
      s.R = lerpP(s.R, T()(-0.08 + rb, 0.6), u); s.L = lerpP(s.L, T()(0.08 + rb, 0.62), u); s.anR = lerp(s.anR, -1.3, u); s.anL = lerp(s.anL, 1.3, u);
      s.m = "proud"; s.eyes = { ...s.eyes, bot: 0.1, look: [0, 0] }; s.hop = 0.012 * u * Math.abs(Math.sin(((f - 388) / 6) * Math.PI)); s.near = null;
    }
    if (f >= 400 && f < 466) { s.m = "proud"; s.eyes = { ...s.eyes, look: [0, -0.4 * Cr.watch] }; }
    // ---- LID0 (QA fix A1): it stands BESIDE the box; its NEAR mitten (screen-left) TAPS the lid's front corner at CHEST height (466-470),
    // the lid BOINGS open by itself (savedBoxAt.lid: a springy overshoot), the mitten draws back into an open-palm "ta-da" toward the box at
    // chest height (472-484: back to the chest). The far mitten stays at rest. Never a long arm, never above the shoulder, never across the face.
    const B = boxLidAt(t);
    if (f >= 462 && f < 488) {
      const tap = k1(f, [[462, 0], [466, 1], [470, 1], [473, 0]]), show = k1(f, [[470, 0], [474, 1], [482, 1], [488, 0]]);
      const cw: V3 = [B.C[0] + BOX_W * 0.5 - 0.09, B.C[1] + 0.05, B.C[2] + BOX_D * 0.5 + 0.02], corner = onCard(cw);
      const knock = 0.025 * UM * Math.abs(Math.sin(((f - 466) / 2) * Math.PI)) * (f >= 466 && f < 470 ? 1 : 0);
      const pres = T()(-0.28, 0.45);
      s.R = lerpP(s.R, [corner[0], corner[1] - MIT_R * UM * 0.6 - knock], sm(tap)); s.flatR = 0.5 * tap; s.anR = lerp(s.anR, 0, tap);
      s.R = lerpP(s.R, pres, sm(show)); s.anR = lerp(s.anR, -0.5, show);
      s.m = f >= 470 ? "o" : "smile"; s.eyes = { ...s.eyes, look: [-0.6, 0.35] }; s.brow = 0.5 * show;
      if (tap > 0.3) { s.near = { h: "R", dz: 0 }; dzNear = nearDz(cw); }
    }
    // ---- PEEK0: leans in toward the box, eyes down into it ----
    if (Cr.peek0 > 0.001) { s.lean = -0.12 * Cr.peek0; s.eyes = { ...s.eyes, look: [-0.7, 0.8], wide: 0.4 * Cr.peek0 }; s.m = "o"; s.brow = 0.6 * Cr.peek0; }
    // ---- SHRUG0 ON "saved" 490: open mittens out at chest height, brows up, the "meh" mouth ----
    if (Cr.shrug0 > 0.001) {
      const u = Cr.shrug0;
      s.R = lerpP(s.R, T()(-0.54, 0.69), u); s.L = lerpP(s.L, T()(0.54, 0.69), u); s.anR = lerp(s.anR, -0.9, u); s.anL = lerp(s.anL, 0.9, u);
      s.bR = lerp(s.bR, -1.1, u); s.bL = lerp(s.bL, 1.1, u); s.flatR = s.flatL = 0.25 * u;
      s.sq = lerp(s.sq, -0.06, u); s.hop = 0.03 * u; s.lean = lerp(s.lean, 0, u);
      s.m = "meh"; s.brow = 1.2 * u; s.eyes = { ...s.eyes, look: [0, 0], wide: 0.2 * u }; s.near = null;
    }
    if (f >= 508) { s.m = "meh"; s.brow = 0.6; s.eyes = { ...s.eyes, bot: 0.1 }; }
  }
  // clamp both mittens (never a stretched arm); the mitten on its contact point wins (the arm reaches it)
  const TT = T();
  s.R = reach(TT(-SH_X, SH_Y), s.R, ARM_L * UM);
  s.L = reach(TT(SH_X, SH_Y), s.L, ARM_L * UM);
  return { s, K, dzNear };
};

// ======================================================================================================================
// CONTRACTS + the cards
// ======================================================================================================================
export type DmWho = CrewWho;
/** the head (face) centre (world) of a crew member: its eye line */
export const dmCharHead = (_id: number, t: number, who: DmWho): V3 => at(crewSoles(t, who), 0, EYE_Y, 0.02);
/** a crew member's mitten (world, on its card). side R = its RIGHT (screen-left), L = its LEFT. c1's RIGHT = the projector ON press;
 *  c0's LEFT = the SAVE press (the rocker's OFF half is on its screen-right) */
export const dmHandAt = (id: number, t: number, who: DmWho, side: "R" | "L" = "R"): V3 => {
  if (id !== 2) return dmCharHead(id, t, who);
  const P = crewPlan(t, camOf(id, F(t)).C, who);
  return unitW(P.K, side === "R" ? P.s.R : P.s.L);
};
const CREW_BB: BB = [mU(-0.8, 0)[0], mU(0, 1.25)[1], mU(0.8, 0)[0], mU(0, -0.02)[1]];

/** every supporting character's cards (shot 2 only) */
export const dmChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  if (id !== 2) return;
  for (const who of ["c0", "c1"] as CrewWho[]) {
    const Pl = crewPlan(t, C, who), s = Pl.s, key = fkey(s);
    windowed(P, B, `dm${who}|${key}`, Pl.K, CREW_BB, (p) => { drawBody(p, s); drawMittens(p, s, s.near ? (s.near.h === "B" ? "none" : s.near.h === "R" ? "L" : "R") : "all"); }, { shadow: true, cap: 1100 });
    if (s.near) {
      // the touching mitten(s) on a nearer homothety card: identical on screen, but IN FRONT of the prop it presses / lifts
      const Kn = nearer(Pl.K, C, Pl.dzNear), hs = s.near.h;
      const pts = hs === "B" ? [s.R, s.L] : [hs === "R" ? s.R : s.L], m = MIT_R * UM * 1.6;
      const bb: BB = [Math.min(...pts.map((q) => q[0])) - m, Math.min(...pts.map((q) => q[1])) - m, Math.max(...pts.map((q) => q[0])) + m, Math.max(...pts.map((q) => q[1])) + m];
      windowed(P, B, `dm${who}n|${key}|${Math.round(Pl.dzNear * 100)}`, Kn, bb, (p) => drawMittens(p, s, hs), { shadow: false, cap: 600 });
    }
  }
};
