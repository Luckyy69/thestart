// OWNER: agent c (cast + fx). BEAN's NEW drawings for "Blind Spot" (the channel's BEAN from cast_nb / cast_bean: bean head, messy brown
// hair, the red nose, the tomato-and-cream STRIPED tee, joggers, blue sneakers, the green headset round his neck: IDENTICAL parts, only
// re-posed). BEAN units (soles y 975, centre x 300, head centre NB_HEAD).
//   yawHead   his head TURNED by `yaw` (rad: 0 = facing the lens (== nbHead), +pi/2 = profile facing screen-RIGHT, +-pi = the back of his
//             head): every feature rides a sphere (eyes, brows, nose, mouth, ears, blush), the hair = the front cap (foreshortened) over
//             a back-hair mass whose hairline runs fringe -> temples -> nape. Continuous: no drawing swaps.
//   yawBody   his body turned by `yaw` (legs, sneakers pointing the way he faces, the tee + pocket, the headset, the arms near / far),
//             + the R arm's forward REACH to the hole (the loop).
//   slapArm   THE PIRATE SLAP: his LEFT arm (screen-right) from the wind-up (the open hand raised beside his head) to the hand FLAT over
//             his LEFT eye (fingers up across his forehead), a front-card drawing (after the head).
//   memeBean  THE PEAK close-up: the head outline INTACT but the jaw dropped to his chest (the bean stretched), his LEFT eye (screen-
//             right) SQUEEZED shut (a crinkled chevron + crow's feet + a crushed brow), his RIGHT eye (screen-left) a HUGE bulging eyeball
//             (pin pupil, red veins, big catch-light), a long dark mouth (top teeth, uvula, tongue), the face drained cool at the top, BOTH
//             HANDS on his cheeks (squashing them in), sweat beads. Generic cartoon shock.
//   followSign the generic FOLLOW pill (pink, a white disc with a drawn "+", FOLLOW) on a wooden stick.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, SH_HAIR, glow, cl01, lerp, tapered, drawHand, HAND_WRIST, letter, limb } from "./cast_kit";
import { SKIN_B, B_A, leg, sneaker, HAIR, TEE, TEE_DK, STRIPE, HS, HS_DK, HEADSET_ON, POCKET_ON } from "./cast_bean";
import { drawEyeFace } from "./fx_port";
import { NB_HEAD, EYE_X, EYE_Y, SCLERA, NbHeadS, mouthN, noseDraw, nArm, wristOf, ArmP, NB_SR, NB_SL, NOSE_Y, MOUTH_C, TONGUE_C, nbHead } from "./cast_nb";

const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };

// ======================================================================================================================
// THE HAIR (cast_bean hairCap split: the cap + the two cowlick tufts)
// ======================================================================================================================
const capPts = (a: number): P2[] => [...thru([-1.0 * a, 0.0 * a], [-0.8 * a, -0.9 * a], [0.02 * a, -1.04 * a], 10), ...thru([0.02 * a, -1.04 * a], [0.8 * a, -0.9 * a], [1.0 * a, -0.05 * a], 10).slice(1),
  ...thru([1.0 * a, -0.05 * a], [0.86 * a, -0.42 * a], [0.56 * a, -0.5 * a], 6).slice(1), [0.42 * a, -0.34 * a], [0.3 * a, -0.5 * a],
  ...thru([0.3 * a, -0.5 * a], [0.06 * a, -0.32 * a], [-0.16 * a, -0.46 * a], 8).slice(1), [-0.3 * a, -0.3 * a], [-0.46 * a, -0.48 * a],
  ...thru([-0.46 * a, -0.48 * a], [-0.82 * a, -0.32 * a], [-1.0 * a, 0.0 * a], 6).slice(1)];
const tufts = (p: Pen, a: number, kx = 1, dx = 0, up = 0) => {
  const T = (pts: P2[]) => pts.map(([x, y], i) => [dx + x * kx, y - (i === 1 ? up * a : 0)] as P2);
  p.poly(T([[-0.1 * a, -1.0 * a], [-0.26 * a, -1.32 * a], [0.06 * a, -1.04 * a]]), HAIR, 4.5);
  p.poly(T([[0.08 * a, -1.02 * a], [0.22 * a, -1.26 * a], [0.24 * a, -0.98 * a]]), HAIR, 4.5);
};
/** the back-hair mass for a turned head (clipped to the head): hairline from the fringe (front) over the temples to the nape (back) */
const backHair = (p: Pen, a: number, yaw: number, lt: number, hp: P2[]) => {
  const line: P2[] = [], N = 44;
  for (let i = 0; i <= N; i++) {
    const x = -1.06 * a + (2.12 * a * i) / N, al = Math.asin(Math.max(-1, Math.min(1, x / a))), phi = al - yaw;
    line.push([x, -0.5 * a + 0.92 * a * (1 - Math.cos(phi)) / 2]);
  }
  const reg: P2[] = [...line, [1.1 * a, -1.6 * a], [-1.1 * a, -1.6 * a]];
  p.clip(hp, () => {
    p.gradFill(reg, HAIR, mul(HAIR, SH_HAIR), lt, 0.3);
    // strands on the back of the head (they fade in as he turns away)
    const bk = cl01(-Math.cos(yaw) * 1.4);
    if (bk > 0.02) alpha(p, bk, () => {
      const cx = -0.15 * a * Math.sin(yaw);
      for (let i = 0; i < 5; i++) { const an = -2.3 + i * 0.4; p.stroke(thru([cx, -0.86 * a], [cx + Math.cos(an) * 0.45 * a, -0.86 * a + Math.sin(an) * -0.3 * a + 0.35 * a], [cx + Math.cos(an) * 0.75 * a, 0.1 * a + 0.1 * a * Math.abs(i - 2)], 8), 3.5, rgba(INK, 0.45)); }
    });
    p.stroke(line, 5, INK);
  });
};
const earAt = (p: Pen, x: number, sd: number, a: number, skin: string, kx = 1) => local(p, x, 0.08 * a, 0, () => {
  p.ell(0, 0, 0.17 * a, 0.23 * a, skin, 4.5);
  p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
}, Math.max(0.45, kx), 1);

// ======================================================================================================================
// THE TURNED HEAD
// ======================================================================================================================
const A_E = 0.95 * B_A, PHI_E = Math.asin(EYE_X / (0.95 * B_A));
/** BEAN's head turned by yaw (see header). yaw 0 draws exactly nbHead. */
export const yawHead = (p: Pen, s: NbHeadS, yaw: number, at: P2 = NB_HEAD) => {
  if (Math.abs(yaw) < 1e-3) { nbHead(p, s, at); return; }
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, g = p.g;
  // the skull (ears, hair) turns by yaw; the FACE features ride a flatter sphere (yawF = 0.8 yaw) so a profile keeps a readable eye + mouth
  const yawF = 0.8 * yaw;
  const X = (phi: number, R: number) => R * Math.sin(phi + yawF), Z = (phi: number) => Math.cos(phi + yawF), z0 = Math.cos(yawF);
  const Xs = (phi: number, R: number) => R * Math.sin(phi + yaw), Zs = (phi: number) => Math.cos(phi + yaw);
  local(p, at[0], at[1], s.tilt, () => {
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    const ears = [-1, 1].map((sd) => { const ph = sd * (Math.PI / 2 + 0.15); return { sd, x: Xs(ph, 0.98 * a), z: Zs(ph) }; });
    for (const E of ears) if (E.z < 0.3) earAt(p, E.x, E.sd, a, skin);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => { for (const sd of [-1, 1]) { const z = Z(sd * 0.62); if (z > 0.02) glow(p, X(sd * 0.62, 0.97 * a), 0.36 * a, 0.22 * a, "#ff7a8a", (0.3 + 0.35 * s.blush) * z); } });
    backHair(p, a, yaw, lt, hp);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    for (const E of ears) if (E.z >= 0.3) earAt(p, E.x, E.sd, a, skin, 1 - 0.3 * E.z);
    // the eyes + brows (on the sphere, foreshortened)
    const bu = s.bulge, scl: [number, number] = [SCLERA[0] * (1 + 0.3 * bu), SCLERA[1] * (1 + 0.34 * bu)];
    const lookX = Math.max(-1, Math.min(1, s.look[0] + 0.9 * Math.sin(yawF)));
    for (const sd of [-1, 1]) {
      const phi = sd * PHI_E, z = Z(phi);
      if (z < 0.1) continue;
      const kx = sm((z - 0.1) / 0.5), x = X(phi, A_E), wk = sd > 0 ? cl01(s.wink) : 0;
      local(p, x, 0, 0, () => {
        const sh = (s as NbHeadS & { shut?: number }).shut ?? 0;
        if (sh >= 0.45) { p.arc(0, EYE_Y + 8, 20, 14, 196, 344, 6.5); for (const k of [0, 1]) { const an = (sd < 0 ? 200 : 340) * Math.PI / 180 + sd * (k ? 0.18 : -0.1), r = 21; p.stroke([[Math.cos(an) * r, EYE_Y + 8 + Math.sin(an) * 14], [Math.cos(an) * (r + 9) + sd * 3, EYE_Y + 8 + Math.sin(an) * 14 - 6]], 4, INK); } }
        else if (wk > 0.3) p.arc(0, EYE_Y + 6, 18, 12, 200, 340, 6);
        else drawEyeFace(g, 0, EYE_Y, s.R * (1 - 0.3 * bu), { look: [lookX, s.look[1]], sclera: scl, top: Math.max(s.top, wk, Math.min(0.995, sh / 0.8)), bot: s.bot, skin, ink: 4.2, pupil: 0.4 - 0.16 * bu });
        const by = EYE_Y - SCLERA[1] - 11 - 9 * bu + (sd < 0 ? -s.browAsym : 0.5 * s.browAsym);
        tapered(p, [-sd * 15, by + s.brow[0]], [sd * 17, by + s.brow[1]], 12, 7, INK);
      }, Math.max(0.05, kx), 1);
    }
    // mouth + nose (the nose rides out past the cheek in profile)
    if (z0 > -0.05) local(p, X(0, 0.86 * a), 0, 0, () => mouthN(p, s.mouth, 0, 0.45 * a, s.ph), Math.max(0.3, z0), 1);
    if (z0 > -0.05) noseDraw(p, s, X(0, 1.0 * a), NOSE_Y); // (EIGEN QA-B 17) only once the turn shows the face (never on the back of his head)
    // the front hair cap (foreshortened) + the cowlick tufts
    if (z0 > 0.03) local(p, X(0, 0.3 * a), 0, 0, () => { const c = capPts(a); p.gradFill(c, HAIR, mul(HAIR, SH_HAIR), lt, 0.3); p.poly(c, null, 5); }, Math.pow(z0, 0.7), 1);
    tufts(p, a, Math.max(0.4, Math.abs(z0)), X(0, 0.12 * a));
    if (s.sweat > 0.05) local(p, X(-1.1, 0.9 * a), -0.45 * a + (s.ph ? 3 : 0), -0.3, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.6 + 0.5 * s.sweat);
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE TURNED BODY
// ======================================================================================================================
export type YawBodyS = { yaw: number; light: number; ph: number; /** 0..1 his R arm reaches forward-up (to the hole) */ reach: number; /** skip his R arm (a real 3D arm card draws it) */ noR?: boolean; /** skip his L arm (cast draws it: the glass / curtain arm) */ noL?: boolean };
const torsoYaw = (p: Pen, c: P2, RX: number, RY: number, light: number, yaw: number) => local(p, c[0], c[1], 0, () => {
  const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60);
  p.shadedFill(pts, TEE, TEE_DK, light, RX, 0.4);
  p.clip(pts, () => { for (let i = 0; i < 6; i++) { const y = -0.7 * RY + i * 0.3 * RY; p.poly(rrect(-2 * RX, y, 2 * RX, y + 0.12 * RY, 2), rgba(STRIPE, 0.9), 0); } });
  p.inkRing(pts, 5, thickAngle(light), 0.4);
  const ph = 0.45, z = Math.cos(ph + yaw);
  if (POCKET_ON.v && z > 0.08) local(p, 0.9 * RX * Math.sin(ph + yaw), -0.285 * RY, 0, () => {
    p.poly(rrect(-0.185 * RX, -0.165 * RY, 0.185 * RX, 0.165 * RY, 8), mul(TEE, [0.92, 0.9, 0.9]), 4);
    p.ell(0, 0.015 * RY, 0.1 * RX, 0.07 * RY, "#7a4a2a", 2.5);
  }, sm((z - 0.08) / 0.4), 1);
});
const headsetYaw = (p: Pen, H: P2, a: number, yaw: number, layer: "back" | "front") => {
  if (!HEADSET_ON.v) return; // (QA fix C18)
  const y = H[1] + 1.02 * a, cups = [-1, 1].map((sd) => ({ sd, x: H[0] + 0.66 * a * Math.sin(sd * 1.15 + yaw) / Math.sin(1.15), z: Math.cos(sd * 1.15 + yaw) }));
  const z0 = Math.cos(yaw);
  if (layer === "front") {
    const dip = 0.32 * a * z0, L = cups[0], R = cups[1];
    if (z0 > -0.2) { const c = thru([L.x, y - 0.05 * a], [(L.x + R.x) / 2, y + dip], [R.x, y - 0.05 * a], 12); p.stroke(c, 20, INK); p.stroke(c, 11, "#3a3a46"); }
  }
  for (const C of cups) {
    if ((layer === "front") !== (C.z >= 0)) continue;
    local(p, C.x, y + 0.04 * a, C.sd * 0.35 * Math.max(0, z0), () => {
      p.poly(rrect(-0.24 * a, -0.3 * a, 0.24 * a, 0.3 * a, 0.16 * a), HS, 5);
      if (C.z > -0.3) { p.poly(rrect(-0.15 * a, -0.2 * a, 0.15 * a, 0.2 * a, 0.1 * a), HS_DK, 3.5); p.dot(0, 0, 0.06 * a, "#9affc8"); }
    }, Math.max(0.35, Math.abs(C.z)), 1);
  }
};
export const yawBody = (p: Pen, s: YawBodyS) => {
  const olS = p.ol; p.ol = 5;
  const yaw = s.yaw, lt = s.light, Zs = (phi: number) => Math.cos(phi + yaw), fw = Math.sign(Math.sin(yaw)) || 1;
  // legs (far first) + sneakers pointing the way he faces
  const legs = [-1, 1].map((sd) => ({ sd, z: Zs(sd * Math.PI / 2) })).sort((A, B) => A.z - B.z);
  for (const { sd } of legs) {
    const k = sd * Math.cos(yaw), hip: P2 = [300 + 38 * k, 662], knee: P2 = [300 + 46 * k + 4 * Math.sin(yaw), 806], foot: P2 = [300 + 44 * k + 6 * Math.sin(yaw), 950];
    leg(p, [hip, knee, foot], 64);
    let sdE = sd * Math.cos(yaw) + Math.sin(yaw); sdE = Math.max(-1, Math.min(1, sdE)); if (Math.abs(sdE) < 0.22) sdE = 0.22 * (sdE < 0 ? -1 : 1);
    sneaker(p, [foot[0] - sdE * 6, foot[1] + 22], sdE, 0);
  }
  // the hips, the far arm, the torso, the headset, the near arm
  p.ell(300, 650, 98, 46, "#6f8a7a", 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul("#6f8a7a", [0.85, 0.85, 0.9]), 4);
  const arms = [-1, 1].map((sd) => ({ sd, x: 300 + 86 * Math.sin(sd * Math.PI / 2 + yaw), z: Zs(sd * Math.PI / 2) }));
  const armOf = (sd: number, x: number): ArmP => {
    const reach = sd < 0 ? sm(s.reach) : 0;
    const hang: ArmP = { el: [x + 8 * fw * Math.abs(Math.sin(yaw)) + sd * 8 * Math.cos(yaw), 566], gp: [x + 14 * fw * Math.abs(Math.sin(yaw)) + sd * 6 * Math.cos(yaw), 668], hand: "rest", ex: sd * -0.25 * Math.cos(yaw) };
    if (reach < 0.001) return hang;
    const fwd: ArmP = { el: [x + 92 * fw, 470], gp: [x + 196 * fw, 392], hand: "point", ex: 0 };
    return { el: mixP(hang.el, fwd.el, reach), gp: mixP(hang.gp, fwd.gp, reach), hand: reach < 0.5 ? "rest" : "point", ex: lerp(hang.ex, 0, reach) };
  };
  const drawArm = (sd: number, x: number) => { if (sd < 0 && s.noR) return; if (sd > 0 && s.noL) return; const A = armOf(sd, x); nArm(p, [x, 462], A.el, wristOf(A), A.hand, sd > 0, A.ex, false); };
  for (const A of arms) if (A.z < 0) drawArm(A.sd, A.x);
  p.poly(rrect(NB_HEAD[0] - 0.24 * B_A, NB_HEAD[1] + 0.5 * B_A, NB_HEAD[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  headsetYaw(p, NB_HEAD, B_A, yaw, "back");
  torsoYaw(p, [300, 540], 100, 112, lt, yaw);
  headsetYaw(p, NB_HEAD, B_A, yaw, "front");
  for (const A of arms) if (A.z >= 0) drawArm(A.sd, A.x);
  p.ol = olS;
};

// ======================================================================================================================
// THE PIRATE SLAP (his LEFT arm = screen-right, a front drawing after the head)
// ======================================================================================================================
/** the open hand FLAT over his LEFT eye: the palm centre (card units) at k = 1 */
export const SLAP_PALM: P2 = [NB_HEAD[0] + EYE_X + 4, NB_HEAD[1] + EYE_Y - 4];
/** up 0..1 = the wind-up (the hand raised beside his head, palm out), on 0..1 = the slap onto the eye; bob = his head offset (units) */
export const slapArm = (p: Pen, up: number, on: number, dy = 0) => {
  const olS = p.ol; p.ol = 5;
  const sh: P2 = [NB_SL[0], NB_SL[1]];
  const rest = { el: [406, 566] as P2, palm: [394, 640] as P2, rot: -0.25 };
  // (blind QA fix B9) ONE chain shoulder -> elbow -> hand, the elbow BELOW the shoulder + inside the close-up (units < ~470): the wind-up
  // hand raised palm-out beside his cheek (visible), then the slap over the eye with the elbow tucked in front of his chest
  const wind = { el: [452, 552] as P2, palm: [458, 412] as P2, rot: 0.1 };
  const hit = { el: [430, 528] as P2, palm: [SLAP_PALM[0], SLAP_PALM[1] + dy] as P2, rot: -0.62 };
  const u = sm(up), v = sm(on);
  const el = mixP(mixP(rest.el, wind.el, u), hit.el, v), palm = mixP(mixP(rest.palm, wind.palm, u), hit.palm, v), rot = lerp(lerp(rest.rot, wind.rot, u), hit.rot, v);
  const hk = lerp(0.42, 0.5, Math.max(u, v));
  // the wrist sits HAND_WRIST * 0.8 * hk below the palm along the hand's axis (fingers up-left across his forehead on the hit)
  const d: P2 = [Math.sin(rot), -Math.cos(rot)], wr: P2 = [palm[0] - d[0] * HAND_WRIST * 0.8 * hk, palm[1] - d[1] * HAND_WRIST * 0.8 * hk];
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1]));
  nArm(p, sh, el, wr, u > 0.3 || v > 0.3 ? "open" : "rest", true, rot - an, false, hk);
  p.ol = olS;
};

// ======================================================================================================================
// THE MEME (shot 4)
// ======================================================================================================================
export type MemeBS = { light: number; ph: number; bulge: number; jaw: number; shake: number; sweat: number };
/** the stretched meme head outline (head-local) */
export const memeHeadPts = (a: number, jaw: number): P2[] => blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => {
  const y2 = y > 0.1 * a ? 0.1 * a + (y - 0.1 * a) * (1 + 0.85 * jaw) : y;
  const pinch = 0.07 * Math.exp(-(((y2 - 0.5 * a) / (0.32 * a)) ** 2));
  return [x * (1 - pinch) * (1 - 0.1 * cl01((y2 - 0.7 * a) / (0.9 * a))), y2] as P2;
});
/** the cheek points the palms press (head-local; +-x) */
export const MEME_CHEEK: P2 = [0.9 * B_A, 0.52 * B_A];
const memeArm = (p: Pen, sd: number, H: P2, a: number) => {
  const sh: P2 = sd < 0 ? NB_SR : NB_SL, hk = 0.5;
  const palm: P2 = [H[0] + sd * (MEME_CHEEK[0] + 0.06 * a), H[1] + MEME_CHEEK[1]];
  const el: P2 = [300 + sd * 196, 600];
  const rot = sd * 0.32;   // fingers up + a little inward (hugging his face)
  const d: P2 = [Math.sin(rot), -Math.cos(rot)], wr: P2 = [palm[0] - d[0] * HAND_WRIST * 0.8 * hk, palm[1] - d[1] * HAND_WRIST * 0.8 * hk];
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1]));
  nArm(p, sh, el, wr, "open", sd > 0, rot - an, false, hk);
};
const memeHead = (p: Pen, s: MemeBS, a: number) => {
  const lt = s.light, g = p.g, jaw = s.jaw, skin = SKIN_B;
  const hp = memeHeadPts(a, jaw);
  for (const sd of [-1, 1]) earAt(p, sd * 0.97 * a, sd, a, skin);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
  p.clip(hp, () => {
    glow(p, 0, -0.75 * a, 0.95 * a, "#7aa8ff", 0.42);             // the face DRAINS cool from the top (shock)
    for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.62 * a, 0.2 * a, "#ff7a8a", 0.3);
  });
  p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  // the hair: lifted in shock (the tufts spring up)
  local(p, 0, -0.06 * a, 0, () => { const c = capPts(a); p.gradFill(c, HAIR, mul(HAIR, SH_HAIR), lt, 0.3); p.poly(c, null, 5); tufts(p, a, 1, 0, 0.22); });
  // THE MOUTH: the jaw dropped (a long dark rounded slot), top teeth, a uvula, the tongue
  const my0 = 0.3 * a, my1 = my0 + (0.35 + 1.0 * jaw) * a, mw = 0.36 * a * (0.8 + 0.2 * jaw);
  const m: P2[] = [];
  for (let i = 0; i < 48; i++) { const t = (i / 48) * TAU, c = Math.cos(t), sn = Math.sin(t); m.push([c * mw * (sn > 0 ? 0.86 : 1), (my0 + my1) / 2 + sn * (my1 - my0) / 2]); }
  p.poly(m, MOUTH_C, 6);
  p.clip(m, () => {
    p.ell(0, my1 + 0.02 * a, mw * 0.95, 0.42 * a, "#3a0614", 0);
    p.poly(rrect(-mw, my0 - 0.1 * a, mw, my0 + 0.14 * a, 0.05 * a), WHITE, 3);
    for (let i = -2; i <= 2; i++) p.stroke([[i * mw * 0.36, my0 + 0.02 * a], [i * mw * 0.36, my0 + 0.13 * a]], 2.4, rgba(INK, 0.45));
    p.poly([[-0.05 * a, my0 + 0.12 * a], [0.05 * a, my0 + 0.12 * a], [0.035 * a, my0 + 0.3 * a], [0, my0 + 0.34 * a], [-0.035 * a, my0 + 0.3 * a]], "#ff5a78", 2.5);
    p.ell(0, my1 - 0.08 * a, mw * 0.75, 0.24 * a, TONGUE_C, 4); p.stroke([[0, my1 - 0.26 * a], [0, my1 - 0.08 * a]], 3, rgba("#c8405a", 0.8));
  });
  p.poly(m, null, 6);
  // THE SQUEEZED EYE (his LEFT = screen-right): a hard chevron, crow's feet, a crushed brow, wrinkles
  const ex = EYE_X + 0.02 * a, ey = EYE_Y + 0.02 * a;
  p.stroke([[ex + 0.2 * a, ey - 0.13 * a], [ex - 0.13 * a, ey + 0.01 * a], [ex + 0.2 * a, ey + 0.12 * a]], 9, INK);
  for (let i = 0; i < 3; i++) { const an = -0.5 + i * 0.5; p.stroke([[ex + 0.27 * a + Math.cos(an) * 0.02 * a, ey + Math.sin(an) * 0.08 * a], [ex + 0.4 * a + Math.cos(an) * 0.06 * a, ey + Math.sin(an) * 0.16 * a]], 4, rgba(INK, 0.8)); }
  p.stroke(thru([ex - 0.16 * a, ey + 0.2 * a], [ex + 0.02 * a, ey + 0.25 * a], [ex + 0.2 * a, ey + 0.2 * a], 8), 3.5, rgba(INK, 0.55));
  tapered(p, [ex - 0.22 * a, ey - 0.2 * a], [ex + 0.26 * a, ey - 0.34 * a], 14, 8, INK);
  // THE BULGING EYE (his RIGHT = screen-left): huge, pin pupil, red veins, a big catch-light
  const bx = -0.36 * a, by = -0.06 * a, b = s.bulge, rx = 0.45 * a * b, ry = 0.49 * a * b;
  p.ell(bx + 0.03 * a, by + 0.05 * a, rx * 1.04, ry * 1.04, rgba(INK, 0.25), 0);
  drawEyeFace(g, bx, by, 0.16 * a, { look: [0.1, 0.05], sclera: [rx, ry], top: 0, bot: 0, skin, ink: 7, pupil: 0.3 });
  p.clip(ellPts(bx, by, rx, ry), () => {
    for (let i = 0; i < 5; i++) {
      const an = 0.6 + i * 1.15, r0 = 0.98, pts: P2[] = [];
      for (let k = 0; k <= 5; k++) { const r = r0 - k * 0.09, w = (k % 2 ? 1 : -1) * 0.04; pts.push([bx + Math.cos(an + w) * rx * r, by + Math.sin(an + w) * ry * r]); }
      p.stroke(pts, 3, rgba("#e0303a", 0.75));
    }
  });
  p.ell(bx - 0.14 * a, by - 0.18 * a, 0.08 * a, 0.06 * a, rgba(WHITE, 0.95), 0);
  // the nose (on top: the red ball between the eyes)
  p.ell(0, NOSE_Y + 0.02 * a, 18, 15, "#ff5a4a", 4.5); p.ell(-5, NOSE_Y - 3, 5.4, 3.6, rgba(WHITE, 0.85), 0);
  for (const sd of [-1, 1]) p.ell(sd * 7.5, NOSE_Y + 0.02 * a + 7.5, 4.8, 3.6, "#5a0e1a", 0);
  // sweat beads on the forehead (two drawings)
  for (const [x, y, r] of [[0.32, -0.6, 0.9], [-0.02, -0.66, 0.75]] as [number, number, number][]) local(p, x * a, y * a + (s.sweat ? 2 : 0), 0, () => { p.poly([[0, -12], [7, 2], [6, 7], [0, 10], [-6, 7], [-7, 2]], "#bfe8ff", 3); p.ell(-2, 2, 2, 3, rgba(WHITE, 0.9), 0); }, r);
};
const ellPts = (cx: number, cy: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const t = (i / n) * TAU; o.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return o; };
/** THE MEME close-up drawing (BEAN units: the torso + headset under the dropped jaw, the head, both arms up to his cheeks) */
export const memeBean = (p: Pen, s: MemeBS, body: (p: Pen) => void) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, H: P2 = [NB_HEAD[0] + 2.2 * s.shake, NB_HEAD[1] + (s.shake > 0 ? -1 : 1)];
  body(p);
  local(p, H[0], H[1], 0.012 * s.shake, () => memeHead(p, s, a));
  for (const sd of [-1, 1]) memeArm(p, sd, H, a);
  p.ol = olS;
};

// ======================================================================================================================
// THE FOLLOW SIGN (BEAN units, centred on c; the stick runs down to the grip `g`)
// ======================================================================================================================
export const SIGN_W = 330, SIGN_H = 112;
export const followSign = (p: Pen, c: P2, rot: number, kx: number, grip: P2 | null, k = 1) => {
  const olS = p.ol; p.ol = 5;
  // (QA-B fix 15) the pole meets the board's (rotated) bottom edge: it stays attached while the sign swings
  if (grip) { const a = SIGN_H * 0.3 * k, top: P2 = [c[0] - Math.sin(rot) * a, c[1] + Math.cos(rot) * a]; limb(p, [grip, top], "#c8925a", 14, 4.5); }
  local(p, c[0], c[1], rot, () => {
    const pill = rrect(-SIGN_W / 2, -SIGN_H / 2, SIGN_W / 2, SIGN_H / 2, SIGN_H / 2);
    p.poly(rrect(-SIGN_W / 2 + 6, -SIGN_H / 2 + 8, SIGN_W / 2 + 6, SIGN_H / 2 + 8, SIGN_H / 2), rgba(INK, 0.28), 0);
    p.poly(pill, "#ff4a6a", 6);
    p.clip(pill, () => p.poly(rrect(-SIGN_W / 2 + 14, -SIGN_H / 2 + 6, SIGN_W / 2 - 14, -SIGN_H * 0.12, 24), rgba(WHITE, 0.2), 0));
    const cx = -SIGN_W / 2 + SIGN_H / 2 + 4;
    p.ell(cx, 0, SIGN_H * 0.34, SIGN_H * 0.34, WHITE, 4.5);
    p.poly(rrect(cx - 18, -5.5, cx + 18, 5.5, 4), "#ff4a6a", 0); p.poly(rrect(cx - 5.5, -18, cx + 5.5, 18, 4), "#ff4a6a", 0);
    letter(p, "FOLLOW", cx + SIGN_H * 0.36 + (SIGN_W / 2 - cx - SIGN_H * 0.36) / 2 + 2, 3, 66, WHITE, 9, 0, SIGN_W - SIGN_H - 34);
  }, Math.max(0.04, kx) * k, k);
  p.ol = olS;
};
void glow; void drawHand; void alpha;
