// OWNER: agent c (cast). BEAN for "Song Chills": the ONE figure (the name / itch / stare bean skeleton: bodyPts at the BODY CONTRACT sizes, the
// nb head at HEAD_K) STANDING on the rooftop, repainted: a MUSTARD hoodie (a hood roll behind the neck, a kangaroo pocket, two white drawstrings,
// a ribbed hem; the LEFT sleeve to the wrist with a ribbed cuff, the RIGHT sleeve PUSHED UP to the elbow: a bunched ring + his SHORT bare
// forearm), dark-teal jeans, white sneakers, big round WIRELESS headphones (coral cups, a teal padded band over the hair: no cord, no logo).
// Extras drawn ON his card (they can never drift off him): THE GRIMACE (THE SECONDHAND CRINGE's clenched teeth, corners pulled DOWN-and-out,
// a squeeze crease at the shut eye), THE FOLLOW sign in his LEFT fist (board above-right of his head, never across his face).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, letter, mixP, INKS } from "./cast_kit";
import { SKIN_B, B_A } from "./cast_bean";
import { NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { CH_PAL } from "./story";
import { UM, ArmS, ARM_W, INK_W, rlArm } from "./cast_rl_limb";
import { rlHead, bodyPts, HEAD_K, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { Look, sleeveArm, drawLegs, drawTop, standLeg2, SLEEVE_W } from "./cast_ch_kit";

export const BEAN_LOOK: Look = { skin: SKIN_B, cloth: CH_PAL.hoodie, clothDk: CH_PAL.hoodieDk, cuff: CH_PAL.cuff, pants: CH_PAL.jeans, pantsDk: CH_PAL.jeansDk,
  shoe: CH_PAL.sneaker, shoeDk: "#b8b4ac", sole: "#d8d0c4" };
type L2 = ReturnType<typeof standLeg2>;
export type ChBeanS = {
  light: number; ph: number;
  pelvis: P2; lean: number;
  /** shoulders hunched to the ears 0..1 (the hood roll rises) */ hunch: number;
  legR: L2; legL: L2;
  armR: ArmS; armL: ArmS;
  head: NbHeadS; headYaw: number; headTilt: number; headDy: number; headDx: number;
  /** THE GRIMACE overlay 0..1 (+ the squeeze crease on the shut screen-left eye) */ grim: number;
  /** THE FOLLOW sign about his LEFT fist: grip (units) + scale k (0 = gone) */
  sign?: { grip: P2; k: number };
};

// ---------------- THE HEADPHONES (head-local units, a = B_A): a teal padded band over the hair + two big coral cups over the ears ----------------
const phones = (p: Pen, yaw: number) => {
  const a = B_A, sx = 0.32 * a * Math.sin(yaw), g = p.g;
  g.lineCap = "round"; g.lineJoin = "round";
  // the band (over the top of the hair; a soft pad on its underside)
  const band = thru([-1.02 * a + sx * 0.4, -0.12 * a], [sx * 0.6, -1.3 * a], [1.02 * a + sx * 0.4, -0.12 * a], 24);
  p.stroke(band, 0.2 * a + 2 * 5, INK); p.stroke(band, 0.2 * a, CH_PAL.band);
  p.stroke(band.slice(3, 21).map(([x, y]) => [x, y - 0.045 * a] as P2), 0.05 * a, rgba(WHITE, 0.35));
  // the cups (the far one narrower when the head turns)
  for (const sd of [-1, 1]) {
    const w = 0.27 * a * (1 - 0.35 * Math.max(0, -sd * Math.sin(yaw))), cx = sd * 1.0 * a + sx * 0.5, cy = 0.04 * a;
    p.ell(cx - sd * 0.06 * a, cy, w * 0.75, 0.4 * a, CH_PAL.phonesDk, 5);   // the pad against the head
    p.ell(cx + sd * 0.04 * a, cy, w, 0.37 * a, CH_PAL.phones, 5.5);
    p.ell(cx + sd * 0.06 * a, cy, w * 0.55, 0.22 * a, CH_PAL.phonesDk, 0);
    p.ell(cx + sd * 0.02 * a, cy - 0.17 * a, w * 0.45, 0.08 * a, rgba(WHITE, 0.45), 0);
    // the yoke joining the cup to the band
    p.stroke([[cx + sd * 0.0 * a, cy - 0.33 * a], [sd * 1.0 * a + sx * 0.4, -0.2 * a]], 0.09 * a + 9, INK);
    p.stroke([[cx + sd * 0.0 * a, cy - 0.33 * a], [sd * 1.0 * a + sx * 0.4, -0.2 * a]], 0.09 * a, CH_PAL.band);
  }
};

// ---------------- THE GRIMACE (head-local; replaces the mouth line: clenched flat teeth, the corners pulled DOWN-and-out) ----------------
const grimace = (p: Pen, k: number) => {
  const a = B_A, my = 0.45 * a + 4, g = p.g;
  g.save(); g.globalAlpha *= Math.max(0, Math.min(1, k));
  const top = thru([-36, my + 4], [0, my - 7], [36, my + 4], 14), bot = thru([36, my + 8], [0, my + 17], [-36, my + 8], 14);
  const m: P2[] = [[-44, my + 14], ...top, [44, my + 14], ...bot];
  p.poly(m, WHITE, 0);
  p.clip(m, () => {
    p.stroke(thru([-44, my + 8], [0, my + 4], [44, my + 8], 12), 3.2, INK);
    for (const x of [-26, -13, 0, 13, 26]) p.stroke([[x, my - 8], [x, my + 20]], 2.4, rgba(INK, 0.5));
    p.stroke(thru([-36, my + 14], [0, my + 16], [36, my + 14], 10), 4, rgba("#c8b8c8", 0.5));
  });
  p.poly(m, null, 5.5);
  // the corner creases (DOWN-and-out) + a chin crease
  for (const sd of [-1, 1]) p.stroke(thru([sd * 44, my + 14], [sd * 52, my + 22], [sd * 55, my + 32], 6), 4.4, INK);
  p.stroke(thru([-14, my + 36], [0, my + 33], [14, my + 36], 6), 3.4, rgba(INK, 0.55));
  // the squeeze creases at the SHUT eye (screen-left: three short ticks fanning out from its outer corner) + the squint's cheek push
  const ex = -EYE_X, ey = EYE_Y + 8;
  for (const an of [-0.55, 0, 0.5]) p.stroke([[ex - 26 * Math.cos(an), ey + 22 * Math.sin(an)], [ex - 40 * Math.cos(an), ey + 32 * Math.sin(an)]], 4.2, INK);
  p.stroke(thru([EYE_X - 20, ey + 22], [EYE_X, ey + 26], [EYE_X + 20, ey + 22], 6), 3.2, rgba(INK, 0.6));
  g.restore();
};

// ---------------- THE PUSHED-UP RIGHT SLEEVE: the hoodie over the upper arm, a bunched ring at the elbow, then the SHORT bare forearm ----------------
const pushedArm = (p: Pen, A: ArmS, L: Look, part: "arm" | "hand") => {
  if (part === "hand") { rlArm(p, { ...A, skin: L.skin, sleeve: false, bridge: "short" }, "hand"); return; }
  rlArm(p, { ...A, skin: L.skin, sleeve: false }, "arm");
  const S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]], g = p.g;
  g.lineCap = "round"; g.lineJoin = "round";
  const cw = SLEEVE_W / INKS.k;
  const curve = [S, mixP(S, E, 0.5), E];
  p.stroke(curve, cw + 2 * INK_W, INK); p.stroke(curve, cw, L.cloth); p.stroke(curve, cw, rgba(L.clothDk, 0.18));
  p.stroke(curve.slice(1).map(([x, y]) => [x + 3, y + 0.3 * cw] as P2), cw * 0.28, rgba(L.clothDk, 0.4));
  // the bunched ring: a soft fat DONUT round the elbow joint (aligned to the forearm) with two fold lines: never a slab
  const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-u[1], u[0]];
  const an = Math.atan2(u[1], u[0]), rc = mixP(E, W, Math.min(0.1, 0.03 * UM / dl));
  const rx = Math.min(0.045 * UM, 0.3 * dl + 6), ry = cw * 0.6;
  p.ell(rc[0], rc[1], rx, ry, L.cuff, 4.6, 0, 360, an);
  for (const f of [-0.35, 0.3]) { const c: P2 = [rc[0] + u[0] * rx * f, rc[1] + u[1] * rx * f]; p.stroke(thru([c[0] + n[0] * ry * 0.8, c[1] + n[1] * ry * 0.8], [c[0] + u[0] * 4, c[1] + u[1] * 4], [c[0] - n[0] * ry * 0.8, c[1] - n[1] * ry * 0.8], 6), 2.6, rgba(INK, 0.35)); }
  p.ell(rc[0] - n[0] * ry * 0.4, rc[1] - n[1] * ry * 0.4, rx * 0.5, ry * 0.18, rgba(WHITE, 0.25), 0, 0, 360, an);
  void ARM_W;
};

// ---------------- THE FOLLOW SIGN (the generic pink pill on a pole; the pole rises from his LEFT fist beside his head; the board above-right) ----------------
export const SIGN_W = 0.46 * UM, SIGN_H = 0.2 * UM;
/** the board centre for a grip (units) at scale k: ABOVE + to the RIGHT of his head (the pole runs up outside his left ear cup) */
export const signCentre = (grip: P2, k: number): P2 => [grip[0] + 0.12 * UM * k, grip[1] - 0.66 * UM * k];

/** the head centre on his card (units) */
export const beanHC = (s: Pick<ChBeanS, "pelvis" | "lean" | "headDy" | "headDx">): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.headDx, B.head[1] + s.headDy]; };

export const chBean = (p: Pen, s: ChBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BEAN_LOOK, lt = s.light;
  const hc = beanHC(s);
  // the legs (jeans + sneakers) under the hoodie
  drawLegs(p, s.legR, s.legL, L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  // the HOOD roll behind the neck (rises with the hunch)
  local(p, B.neck[0], B.neck[1] - 0.012 * UM - 0.03 * UM * s.hunch, s.lean, () => {
    p.ell(0, 0, (0.17 + 0.02 * s.hunch) * UM, (0.06 + 0.035 * s.hunch) * UM, L.clothDk, 5);
    p.ell(0, -0.012 * UM, (0.13 + 0.02 * s.hunch) * UM, (0.035 + 0.025 * s.hunch) * UM, L.cloth, 0);
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  // THE HOODIE (a kangaroo pocket + the drawstrings + the hem rib)
  drawTop(p, B.torso, s.lean, L, lt, { w: 1.08, seed: 31, extra: (q) => {
    const pk: P2[] = [[-0.62 * TORSO_RX, 0.78 * TORSO_RY], [-0.44 * TORSO_RX, 0.18 * TORSO_RY], [0.44 * TORSO_RX, 0.18 * TORSO_RY], [0.62 * TORSO_RX, 0.78 * TORSO_RY]];
    q.poly(pk, L.clothDk, 0); q.poly(pk.map(([x, y]) => [x * 0.97, y + 3] as P2), L.cloth, 0); q.stroke([pk[0], pk[1], pk[2], pk[3]], 3, rgba(INK, 0.5));
    for (const sd of [-1, 1]) {
      const st = thru([sd * 0.09 * TORSO_RX, -0.93 * TORSO_RY], [sd * 0.13 * TORSO_RX, -0.65 * TORSO_RY], [sd * 0.1 * TORSO_RX, -0.4 * TORSO_RY], 8);
      q.stroke(st, 6, rgba(INK, 0.6)); q.stroke(st, 3.6, WHITE); q.ell(st[st.length - 1][0], st[st.length - 1][1] + 3, 4, 5, WHITE, 2.4);
    }
  } });
  // THE HEAD + THE HEADPHONES (+ THE GRIMACE)
  rlHead(p, s.head, hc, s.headYaw, s.headTilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.headTilt, () => { phones(p, s.headYaw); if (s.grim > 0.01) grimace(p, s.grim); }, HEAD_K);
  // the arms (the pushed-up right sleeve; the left sleeve to the wrist), the FOLLOW sign, then the HANDS in front
  pushedArm(p, s.armR, L, "arm");
  sleeveArm(p, s.armL, L, "arm", lt);
  // (the FOLLOW sign + pole are drawn by interior props.ts at cast signAt / handAt(L): only the fist is drawn here)
  pushedArm(p, s.armR, L, "hand");
  sleeveArm(p, s.armL, L, "hand", lt);
  p.ol = olS;
};
