// OWNER: cast. The BEAN rig for "The Door Did It" (standing / marching / back-view poses) shared by BEAN (striped tee) and the
// two little LAB BEANS (numbered vests). Two cards each (cast.ts): a BODY card + a sharper HEAD card 1 cm in front, drawn in
// shared "bean units" (soles y 975, centre x 300, 1 unit = SU * scale).
//   BEAN:  march (profile facing screen right, knees up, arms swinging high, chin up, determined) | skid (leaning back,
//          heels sliding, startled) | blank (front, two dot eyes, flat mouth, arms hanging) | huh (patting his pockets,
//          one brow up) | stare (= blank, blinking) | hands (empty hands up, palms up, eyes down, lost) | meme (THE PEAK).
//   LAB BEANS: back (walking AWAY: back of the head, the vest number, a 2-frame walk) | turn (profile) | proud (front, the
//          spoon held high, beaming) | blank (front, dots).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, SH_HAIR, drawHand, HandK, FaceS, face, mixP, zig, letter, HAND_WRIST } from "./cast_kit";
import { SKIN_B, HAIR, TEE, TEE_DK, STRIPE, JOG, JOG_DK, SHOE, B_A, sneaker, headset, hairCap, staticHair, ear } from "./cast_bean";

export type Who = "bean" | "l1" | "l2";
export type Pose = "march" | "skid" | "blank" | "huh" | "hands" | "meme" | "back" | "turn" | "proud";
export type RigS = { who: Who; pose: Pose; ph: number; step: number; light: number; lid: number; shift: number; k: number };
type Fit = { skin: string; hair: string; tee: string; teeDk: string; stripe: string | null; pants: string; pantsDk: string; vest?: string; vestDk?: string; num?: string };
const FIT: Record<Who, Fit> = {
  bean: { skin: SKIN_B, hair: HAIR, tee: TEE, teeDk: TEE_DK, stripe: STRIPE, pants: JOG, pantsDk: JOG_DK },
  l1: { skin: "#ffe2cc", hair: "#2c2438", tee: "#ffffff", teeDk: "#c6d0e6", stripe: null, pants: "#566a92", pantsDk: "#3a4a6e", vest: "#35c27c", vestDk: "#1f8a58", num: "1" },
  l2: { skin: "#f6d2ae", hair: "#e8883a", tee: "#ffffff", teeDk: "#c6d0e6", stripe: null, pants: "#566a92", pantsDk: "#3a4a6e", vest: "#ff9a3a", vestDk: "#c8641c", num: "2" },
};
export const rigHead = (s: RigS): P2 => (s.pose === "march" ? [326, 346] : s.pose === "skid" ? [258, 354] : s.pose === "meme" ? [300, 350] : s.pose === "turn" ? [306, 342] : [300, 342]);
const SR: P2 = [214, 462], SL: P2 = [386, 462];

const legF = (p: Pen, f: Fit, pts: P2[], w = 62) => { limb(p, pts, f.pants, w, 5); p.stroke(thru(pts[0], mixP(pts[0], pts[pts.length - 1], 0.5), pts[pts.length - 1], 8), 3, rgba(f.pantsDk, 0.5)); };
const armF = (p: Pen, f: Fit, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.42) => {
  limb(p, [sh, el, wr], f.skin, 38, 5);
  const e = mixP(sh, el, 0.42);
  limb(p, [sh, e], f.tee, 58, 5);
  if (f.stripe) p.stroke([mixP(sh, e, 0.4), mixP(sh, e, 0.6)], 56, rgba(f.stripe, 0.9));
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, f.skin, mirror)), hk);
};
/** a front-on sneaker (toes toward us) */
const shoeF = (p: Pen, x: number, y: number, flip = 1, rot = 0) => local(p, x, y, rot, () => {
  p.poly(rrect(-46, -16, 46, 24, 18), SHOE, 5);
  p.poly(rrect(-46, 14, 46, 28, 6), WHITE, 4.5);
  p.ell(flip * 4, -4, 26, 12, rgba(WHITE, 0.4), 0);
  p.stroke([[-12, -22], [12, -22]], 3, INK);
});
const torsoF = (p: Pen, f: Fit, c: P2, RX: number, RY: number, light: number, tilt = 0, view: "front" | "back" | "prof" = "front") => local(p, c[0], c[1], tilt, () => {
  const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60);
  p.shadedFill(pts, f.tee, f.teeDk, light, RX, 0.4);
  if (f.stripe) p.clip(pts, () => { for (let i = 0; i < 6; i++) { const y = -0.7 * RY + i * 0.3 * RY; p.poly(rrect(-2 * RX, y, 2 * RX, y + 0.12 * RY, 2), rgba(f.stripe!, 0.9), 0); } });
  if (f.vest) p.clip(pts, () => {
    p.poly(rrect(-RX - 4, -0.7 * RY, RX + 4, RY + 4, 6), f.vest!, 0);
    p.poly(rrect(-RX - 4, 0.55 * RY, RX + 4, RY + 4, 6), rgba(f.vestDk!, 0.5), 0);
    if (view === "front") { p.poly([[-0.34 * RX, -RY - 4], [0.34 * RX, -RY - 4], [0.02 * RX, -0.12 * RY]], f.tee, 0); p.stroke([[0.02 * RX, -0.12 * RY], [0.02 * RX, RY]], 4, INK); }
  });
  p.inkRing(pts, 5, thickAngle(light), 0.4);
  if (f.vest && view === "front") { p.ell(0.55 * RX, -0.3 * RY, 0.2 * RX, 0.2 * RX, WHITE, 3.5); letter(p, f.num!, 0.55 * RX, -0.28 * RY, 0.26 * RX, INK, 0, 0); }
  else if (f.vest && view === "back") { p.ell(0, -0.1 * RY, 0.42 * RX, 0.42 * RX, WHITE, 4); letter(p, f.num!, 0, -0.07 * RY, 0.62 * RX, INK, 0, 0); }
  else if (!f.vest && view === "front") { p.poly(rrect(0.25 * RX, -0.45 * RY, 0.62 * RX, -0.12 * RY, 8), mul(f.tee, [0.92, 0.9, 0.9]), 4); p.ell(0.435 * RX, -0.27 * RY, 0.1 * RX, 0.07 * RY, "#7a4a2a", 2.5); }
});
const hips = (p: Pen, f: Fit, c: P2 = [300, 650], rx = 98) => { p.ell(c[0], c[1], rx, 46, f.pants, 5); p.poly(rrect(c[0] - 88, c[1] - 38, c[0] + 88, c[1] - 14, 8), mul(f.pants, [0.85, 0.85, 0.9]), 4); };
const neck = (p: Pen, f: Fit, H: P2, y1 = 462) => p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, y1, 14), f.skin, 4.5);
/** a spoon (chrome bowl + handle); drawn pointing UP from (x, y) = the handle's bottom */
export const spoonUp = (p: Pen, x: number, y: number, len: number, rot = 0) => local(p, x, y, rot, () => {
  p.stroke([[0, 0], [0, -len * 0.72]], len * 0.13 + 8, INK); p.stroke([[0, 0], [0, -len * 0.72]], len * 0.13, "#d8e2ee");
  p.ell(0, -len * 0.86, len * 0.2, len * 0.28, "#e8f0fa", 5);
  p.ell(-len * 0.05, -len * 0.92, len * 0.07, len * 0.12, rgba(WHITE, 0.95), 0);
});

// ---------------- the BODY card ----------------
export const drawRigBody = (p: Pen, s: RigS) => {
  const olS = p.ol; p.ol = 5;
  const f = FIT[s.who], pose = s.pose, ph = s.ph, lt = s.light, H = rigHead(s), j = ph ? 1 : -1;
  if (pose === "march") {
    const phi = s.step * Math.PI * 2;
    const leg = (a: number): [P2, P2, P2, number, number] => {
      const lift = Math.max(0, Math.cos(a)), fx = 300 + 104 * Math.sin(a), fy = 966 - 124 * lift, hip: P2 = [312, 662];
      return [hip, [(hip[0] + fx) / 2 + 56 + 34 * lift, (hip[1] + fy) / 2 - 36 - 86 * lift], [fx - 6, fy - 12], fx, fy];
    };
    const arms = (a: number): [P2, P2] => {
      const S: P2 = [318, 470], al = -1.15 * Math.sin(a), bend = al > 0 ? 1.4 : 0.5, E: P2 = [S[0] + 112 * Math.sin(al), S[1] + 112 * Math.cos(al)];
      const af = al + bend; return [E, [E[0] + 100 * Math.sin(af), E[1] + 100 * Math.cos(af)]];
    };
    const farA = Math.PI + phi, nearA = phi;
    const [eF, wF] = arms(farA); armF(p, f, [318, 470], eF, wF, "fist", false, 0, 0.4); // the far arm, behind
    for (const a of [farA, nearA]) {
      const [hip, knee, ank, fx, fy] = leg(a); legF(p, f, [hip, knee, ank], 62);
      sneaker(p, [fx + 4, fy + 8], 1, -0.12 * Math.max(0, Math.cos(a)));
    }
    hips(p, f, [310, 652], 88);
    neck(p, f, H, 470);
    torsoF(p, f, [316, 548], 90, 112, lt, 0.1, "prof");
    // the headset round his neck, in profile
    p.stroke(thru([262, 482], [300, 496], [352, 480], 8), 16, INK); p.stroke(thru([262, 482], [300, 496], [352, 480], 8), 9, "#3a3a46");
    p.ell(300, 492, 22, 28, "#2fbf6a", 5); p.ell(300, 492, 12, 17, "#1e7a46", 3.5);
    const [eN, wN] = arms(nearA); armF(p, f, [318, 470], eN, wN, "fist", false, 0, 0.42);
  } else if (pose === "skid") {
    // back leg bent, planted; the front leg stretched out, heel sliding
    legF(p, f, [[286, 662], [244, 806], [214, 946]], 62); sneaker(p, [216, 970], 1);
    legF(p, f, [[330, 662], [412, 812], [498, 940]], 62); sneaker(p, [520, 948], 1, -0.5);
    hips(p, f, [300, 654], 92);
    local(p, 300, 650, -0.3, () => {
      neck(p, f, [H[0] - 300 + 20, H[1] - 650 + 20], -188);
      armF(p, f, [10, -188], [100, -250], [160, -352 + 10 * j], "splay", false, -0.2, 0.42);
      torsoF(p, f, [0, -112], 88, 112, lt, 0, "prof");
      armF(p, f, [10, -188], [88, -160 + 10 * j], [172, -214], "splay", false, 0.2, 0.42);
    });
    for (let i = 0; i < 3; i++) p.stroke([[560 + 16 * i, 920 + i * 14], [610 + 16 * i, 920 + i * 14 + (ph ? 4 : -4)]], 7, INK); // skid ticks
  } else if (pose === "back") {
    const a = ph ? 1 : -1, bob = ph ? -4 : 0;
    const L = (side: number, up: boolean): P2[] => [[300 + side * 36, 664 + bob], [300 + side * 40, (up ? 760 : 800) + bob], [300 + side * 42, up ? 900 : 940]];
    legF(p, f, L(-1, a > 0), 60); shoeF(p, 262, a > 0 ? 930 : 960, 1, 0); legF(p, f, L(1, a < 0), 60); shoeF(p, 338, a < 0 ? 930 : 960, -1, 0);
    hips(p, f, [300, 652 + bob], 96);
    neck(p, f, H, 470 + bob);
    armF(p, f, [SR[0], SR[1] + bob], [176, 560 + 40 * a + bob], [186, 646 + 70 * a + bob], "fist", false, 0, 0.34);
    torsoF(p, f, [300, 540 + bob], 100, 112, lt, 0, "back");
    armF(p, f, [SL[0], SL[1] + bob], [424, 560 - 40 * a + bob], [414, 646 - 70 * a + bob], "fist", true, 0, 0.34);
  } else if (pose === "turn") {
    legF(p, f, [[290, 662], [288, 810], [292, 940]], 62); sneaker(p, [292, 972], 1);
    legF(p, f, [[320, 662], [330, 810], [346, 940]], 60); sneaker(p, [350, 972], 1);
    hips(p, f, [304, 652], 88); neck(p, f, H, 470);
    torsoF(p, f, [306, 548], 90, 112, lt, 0, "prof");
    armF(p, f, [314, 470], [300, 560], [316, 648], "rest", false, 0, 0.36);
  } else {
    // FRONT poses: blank | huh | hands | meme | proud
    const wide = pose === "meme" ? 26 : 0, bob = pose === "meme" ? (ph ? -6 : 4) : pose === "proud" ? (ph ? -8 : 0) : 0;
    legF(p, f, [[262, 662 + bob], [258 - wide, 800], [262 - wide, 928]], 64); shoeF(p, 262 - wide, 956, 1, wide ? -0.1 : 0);
    legF(p, f, [[338, 662 + bob], [342 + wide, 800], [338 + wide, 928]], 64); shoeF(p, 338 + wide, 956, -1, wide ? 0.1 : 0);
    hips(p, f, [300, 650 + bob]);
    neck(p, f, H, 462 + bob);
    const tl = pose === "meme" ? (ph ? 0.04 : -0.04) : 0;
    torsoF(p, f, [300, 538 + bob], 100, 112, lt, tl, "front");
    if (f.vest === undefined && pose !== "meme") headset(p, [H[0], H[1] + bob], B_A); // BEAN's headset round his neck
    if (pose === "blank") {
      armF(p, f, SR, [190, 560], [196, 650], "rest", false, 0, 0.32); armF(p, f, SL, [410, 560], [404, 650], "rest", true, 0, 0.32);
    } else if (pose === "huh") { // patting his pockets: the hands alternate
      armF(p, f, SR, [150, 592], [214, 684 + (ph ? 0 : 14)], "pat", false, 0.15, 0.4); armF(p, f, SL, [450, 592], [386, 684 + (ph ? 14 : 0)], "pat", true, -0.15, 0.4);
    } else if (pose === "hands") { // both empty hands up in front of his chest, palms up
      const k = s.k;
      armF(p, f, SR, [160, 548], [232, 560 - 10 * k], "open", false, -1.15, 0.44); armF(p, f, SL, [440, 548], [368, 560 - 10 * k], "open", true, 1.15, 0.44);
    } else if (pose === "proud") { // the spoon held HIGH in his right hand (screen left), the other fist on his hip
      armF(p, f, SR, [144, 400], [128, 270 + (ph ? -8 : 0)], "fist", false, 0, 0.42);
      spoonUp(p, 128, 262 + (ph ? -8 : 0), 270, 0.06);
      armF(p, f, SL, [450, 520], [380, 600], "fist", true, 0, 0.4);
    }
    // meme arms are drawn in the head card (over his head)
  }
  p.ol = olS;
};

// ---------------- faces ----------------
/** two plain dot eyes + a flat line: BLANK (lid > 0.5: the blink = two thin lines) */
const faceBlank = (p: Pen, a: number, lid: number, sh = 0, nose = "#ff5a4a") => {
  const u = a / 50, sx = sh * a * 0.45, ex = 0.37 * a * (1 - 0.2 * Math.abs(sh)), ey = -0.05 * a;
  for (const s of [-1, 1]) {
    if (lid > 0.5) p.stroke([[sx + s * ex - 8 * u, ey], [sx + s * ex + 8 * u, ey]], 5 * u);
    else p.dot(sx + s * ex, ey, 6.4 * u);
  }
  p.ell(sx * 1.05, 0.17 * a, 6.6 * u, 5.4 * u, nose, 2.2 * u);
  p.dot(sx * 1.05 - 2 * u, 0.14 * a - 1.4 * u, 1.5 * u, "rgba(255,255,255,0.85)");
  p.stroke([[sx * 0.9 - 0.15 * a, 0.46 * a], [sx * 0.9 + 0.15 * a, 0.46 * a]], 5 * u);
};
/** THE MEME face: one eye HUGE, one tiny, a wobbly zig-zag mouth, a sweat drop (ph = the two drawings) */
const faceMeme = (p: Pen, a: number, ph: number) => {
  const u = a / 50, j = ph ? 1 : -1;
  // big left eye
  const bx = -0.34 * a, by = -0.1 * a, br = 0.47 * a;
  glow(p, bx, by, br * 1.4, "#ffffff", 0.2);
  p.ell(bx, by, br, br * 1.06, WHITE, 5);
  for (let i = 0; i < 6; i++) { const an = rad(150 + i * 38 + 8 * j); p.stroke([[bx + Math.cos(an) * br * 0.95, by + Math.sin(an) * br], [bx + Math.cos(an) * br * 0.55, by + Math.sin(an) * br * 0.6]], 2.4 * u, "#e8304a"); }
  p.dot(bx + 4 * u * j, by + 6 * u, 4.6 * u); // a pin pupil
  // tiny right eye
  const tx = 0.52 * a, ty = 0.03 * a;
  p.ell(tx, ty, 0.11 * a, 0.11 * a, WHITE, 3.2); p.dot(tx - 2 * j, ty + 1, 2.4 * u);
  // brows: the big eye's flies up, the tiny one slams down
  p.stroke([[bx - 0.36 * a, by - 0.56 * a + 4 * j], [bx + 0.1 * a, by - 0.78 * a], [bx + 0.4 * a, by - 0.6 * a]], 7 * u);
  p.stroke([[tx - 0.2 * a, ty - 0.18 * a], [tx + 0.14 * a, ty - 0.06 * a]], 7 * u);
  // the nose + a wobbly zig-zag mouth
  p.ell(0.04 * a, 0.2 * a, 6.6 * u, 5.4 * u, "#ff5a4a", 2.2 * u);
  const pts: P2[] = []; const n = 9;
  for (let i = 0; i <= n; i++) pts.push([-0.52 * a + (1.04 * a * i) / n, 0.56 * a + (i % 2 ? -0.11 * a : 0.11 * a) + (i % 3 === 0 ? 0.04 * a * j : -0.03 * a * j)]);
  p.stroke(pts, 8 * u + 6, INK); p.stroke(pts, 8 * u, "#d8304a");
  // blush + a sweat drop
  glow(p, -0.62 * a, 0.3 * a, 0.27 * a, "#ff5a7a", 0.45); glow(p, 0.7 * a, 0.3 * a, 0.25 * a, "#ff5a7a", 0.4);
};

// ---------------- hair (back of the head) ----------------
const backHair = (p: Pen, a: number, hair: string, lt: number) => {
  const pts = blobPts(0, -0.05 * a, { ...headBlob(23, a * 1.02, 0) }, 48);
  p.gradFill(pts, hair, mul(hair, SH_HAIR), lt, 0.3); p.poly(pts, null, 5);
  p.stroke(thru([-0.1 * a, -0.5 * a], [0.12 * a, -0.62 * a], [0.02 * a, -0.82 * a], 8), 5, rgba(INK, 0.6)); // a whorl
  p.poly([[-0.08 * a, -1.0 * a], [-0.2 * a, -1.3 * a], [0.08 * a, -1.04 * a]], hair, 4.5);
};

// ---------------- the HEAD card ----------------
export const drawRigHead = (p: Pen, s: RigS) => {
  const olS = p.ol; p.ol = 5;
  const f = FIT[s.who], a = B_A, H = rigHead(s), lt = s.light, ph = s.ph, pose = s.pose, meme = pose === "meme", lid = s.lid;
  const tilt = pose === "march" ? -0.14 : pose === "skid" ? -0.26 : pose === "huh" ? 0.1 : pose === "hands" ? 0.06 : meme ? (ph ? 0.05 : -0.05) : pose === "proud" ? (ph ? 0.05 : -0.04) : 0;
  const prof = pose === "march" || pose === "skid" || pose === "turn";
  const sh = prof ? 0.85 : s.shift;
  local(p, H[0], H[1], tilt, () => {
    if (pose === "back") {
      for (const sd of [-1, 1]) ear(p, sd, a, f.skin);
      backHair(p, a, f.hair, lt);
      return;
    }
    if (meme) staticHair(p, a, ph, 1);
    if (!prof) for (const sd of [-1, 1]) ear(p, sd, a, f.skin);
    let hp = blobPts(0, 0, headBlob(23, a, 0));
    if (meme) hp = hp.map(([x, y]) => [x * (1 + (ph ? 0.012 : -0.012)), y * 1.05] as P2);
    p.shadedFill(hp, f.skin, mul(f.skin, SH_SKIN), lt, a, 0.4);
    if (meme) p.clip(hp, () => { glow(p, 0, 0.4 * a, 0.9 * a, "#fff4a0", 0.2); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (meme) faceMeme(p, a, ph);
    else if (pose === "blank" || pose === "turn") faceBlank(p, a, lid, sh);
    else {
      const fs: FaceS = pose === "march" ? { e: "determined", look: [1, -0.1] } : pose === "skid" ? { e: "startle", look: [1, 0.2], shake: ph }
        : pose === "huh" ? { e: "ponder", look: [-0.6, 0.7] } : pose === "hands" ? { e: "puzzled", look: [0, 1] } : { e: "beam" };
      face(p, fs, a, f.skin, lid, { nose: "#ff5a4a", shift: sh });
    }
    if (prof) { // the near ear, drawn over the head
      local(p, -0.2 * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.23 * a, f.skin, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, -60, 60, 3.5, rgba(INK, 0.55)); });
    }
    if (meme) {
      for (const [x, y, r] of [[-1.18, -0.5, -0.7], [1.22, -0.35, 0.7]] as const) local(p, x * a + (ph ? 5 : -5), y * a, r, () => p.poly([[0, -0.14 * a], [0.07 * a, 0.02 * a], [0, 0.08 * a], [-0.07 * a, 0.02 * a]], "#bfe8ff", 3.5));
      local(p, 0.62 * a, -0.62 * a, 0.3, () => { const k = ph ? 1.12 : 1; for (const r of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) local(p, 0, 0, r, () => p.stroke(thru([4 * k, -16 * k], [9 * k, -9 * k], [16 * k, -4 * k], 5), 5, "#e8304a")); });
      const band = [...thru([-0.95 * a, -0.3 * a], [0, -1.12 * a], [0.95 * a, -0.3 * a], 12), ...thru([0.95 * a, -0.3 * a], [0, -0.82 * a], [-0.95 * a, -0.3 * a], 12).slice(1)];
      p.poly(band, f.hair, 4.5);
    } else hairCap(p, a, lt, f.hair);
  });
  if (meme) { // both hands CLUTCHING his head: the arms come up round the sides (drawn here, over the head)
    const j = ph ? 1 : -1;
    armF(p, f, SR, [122, 410 + 8 * j], [170, 292 - 6 * j], "splay", false, 0.75, 0.4);
    armF(p, f, SL, [478, 410 - 8 * j], [430, 292 + 6 * j], "splay", true, -0.75, 0.4);
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[300 + sd * (206 + 10 * i), 300 + i * 44], [300 + sd * (226 + 10 * i), 292 + i * 44 + (ph ? 6 : -6)]], 6, INK); // shake ticks
    void zig;
  }
  p.ol = olS;
};
void [rnd, WHITE];
