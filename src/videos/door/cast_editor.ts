// OWNER: cast. THE EDITOR (shot 2): a little GENERIC film editor on a rolling office chair: a mustard BEANIE with a pom, big
// round glasses, a tiny mustache, an olive CARDIGAN with rolled sleeves, orange HEADPHONES round his neck, a red grease pencil
// behind the ear. One card (front view, soles = the chair's casters at y 975, head centre ~y 389).
// Poses: idle (hums at the flatbed) | nope (wags a finger, shakes his head) | proud (arms wide) | look (awe, watching the
// pieces flutter up) | snip (both hands on the scissors handles, tongue out) | point (directs at the slate, yanks the rope) |
// slam (k 0 wind-up .. 4 fists on the button) | mouse (steering the giant mouse) | wave (bye-bye) | zoom (scooting: legs up).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, glow, local, SH_SKIN, drawHand, HandK, FaceS, face, mixP, thru, HAND_WRIST } from "./cast_kit";
import { torso as _t } from "./cast_bean";

export type EdPose = "idle" | "nope" | "proud" | "look" | "snip" | "point" | "slam" | "mouse" | "wave" | "zoom";
export type EdS = { pose: EdPose; ph: number; k: number; light: number; lid: number; e: FaceS["e"] };
const SKIN = "#e9b98c", CARD = "#7f9c58", CARD_DK = "#5a7440", CUFF = "#a8c078", SHIRT = "#fff0d8", PANTS = "#4a4468", PANTS_DK = "#322e4c", BEANIE = "#e8ae2c", BEANIE_DK = "#b8801c";
export const ED_HEAD: P2 = [300, 389];
const A = 100;

const armE = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.4) => {
  limb(p, [sh, el, wr], SKIN, 36, 5);
  limb(p, [sh, mixP(sh, el, 0.86)], CARD, 62, 5);
  p.stroke([mixP(sh, el, 0.78), mixP(sh, el, 0.9)], 64, CUFF); // the rolled cuff
  p.stroke([mixP(sh, el, 0.78), mixP(sh, el, 0.78)], 64, INK);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN, mirror)), hk);
};
const shoe = (p: Pen, x: number, y: number, flip: number, rot = 0) => local(p, x, y, rot, () => {
  p.poly(rrect(-40, -14, 40, 22, 16), "#8a4a2a", 5); p.poly(rrect(-40, 12, 40, 24, 6), "#d8c8a8", 4); p.ell(flip * 4, -3, 22, 9, rgba(WHITE, 0.3), 0);
});
const chairBase = (p: Pen) => {
  // five-star base seen from the front: two spokes + casters, the gas-lift pole
  p.stroke([[300, 860], [300, 950]], 26, INK); p.stroke([[300, 860], [300, 950]], 16, "#9aa0b4");
  for (const [x, y] of [[170, 962], [430, 962], [235, 970], [365, 970]] as const) {
    p.stroke([[300, 940], [x, y - 6]], 20, INK); p.stroke([[300, 940], [x, y - 6]], 11, "#7a8098");
    p.ell(x, y + 2, 17, 13, "#2a2838", 4);
  }
};
const headphones = (p: Pen, a: number) => {
  // round his neck: a band under the chin + the two cups resting on the shoulders
  const y = 478;
  p.stroke(thru([300 - 0.62 * a, y - 6], [300, y + 28], [300 + 0.62 * a, y - 6], 10), 20, INK); p.stroke(thru([300 - 0.62 * a, y - 6], [300, y + 28], [300 + 0.62 * a, y - 6], 10), 11, "#ff8a2a");
  for (const sd of [-1, 1]) local(p, 300 + sd * 0.7 * a, y + 18, sd * 0.3, () => { p.poly(rrect(-24, -30, 24, 30, 16), "#ff8a2a", 5); p.poly(rrect(-15, -20, 15, 20, 10), "#c85a10", 3.5); });
};

export const drawEditor = (p: Pen, s: EdS) => {
  const olS = p.ol; p.ol = 5;
  const pose = s.pose, ph = s.ph, lt = s.light, j = ph ? 1 : -1, zoom = pose === "zoom", k = s.k;
  let sink = pose === "slam" ? 14 * Math.min(1, k / 4) : 0; // the squash when he slams the button
  const H: P2 = [300, ED_HEAD[1] + sink + (zoom ? 24 : 0)];
  // ---- speed lines (zoom): streaks trailing to the LEFT (he scoots left -> right)
  if (zoom) for (let i = 0; i < 6; i++) { const y = 520 + i * 70; p.stroke([[20 + 14 * (i % 2), y], [150 + 24 * (i % 3), y + (ph ? 3 : -3)]], 9, INK); p.stroke([[20 + 14 * (i % 2), y], [150 + 24 * (i % 3), y + (ph ? 3 : -3)]], 4, WHITE); }
  const lean = zoom ? 0.12 : 0;
  // ---- the chair (back + base) ----
  p.poly(rrect(196, 520 + sink, 404, 830, 40), "#3a3550", 5); p.poly(rrect(212, 540 + sink, 388, 800, 32), "#4a4568", 0);
  chairBase(p);
  // ---- legs: knees forward (foreshortened thighs), shins hanging; up in the air while scooting
  p.ell(300, 800, 124, 38, "#2e2a46", 5); // the seat cushion
  if (zoom) {
    limb(p, [[250, 790], [214, 700], [170, 640]], PANTS, 56, 5); shoe(p, 160, 628, -1, -0.8);
    limb(p, [[350, 790], [390, 700], [430, 640]], PANTS, 56, 5); shoe(p, 440, 628, 1, 0.8);
  } else {
    limb(p, [[250, 786], [228, 836], [236, 918]], PANTS, 56, 5); p.ell(236, 838, 34, 30, PANTS, 5); shoe(p, 238, 936, -1);
    limb(p, [[350, 786], [372, 836], [364, 918]], PANTS, 56, 5); p.ell(364, 838, 34, 30, PANTS, 5); shoe(p, 362, 936, 1);
  }
  // ---- torso: cardigan over a cream shirt ----
  local(p, 300, 650 + sink, lean, () => {
    const pts = blobPts(0, 0, { a: 108, b: 128, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 17 }, 60);
    p.shadedFill(pts, CARD, CARD_DK, lt, 108, 0.4);
    p.clip(pts, () => {
      p.poly([[-34, -140], [34, -140], [0, 10]], SHIRT, 0); // the shirt V
      p.stroke([[-34, -126], [0, 6]], 4, INK); p.stroke([[34, -126], [0, 6]], 4, INK);
      p.stroke([[0, 6], [0, 140]], 4, INK);
      for (const y of [20, 62, 104]) p.dot(0, y, 7, "#f2e0b0");
      for (const y of [20, 62, 104]) p.ell(0, y, 7, 7, null, 2.4);
      p.poly(rrect(52, 40, 96, 92, 6), CARD_DK, 3.5); // a pocket
    });
    p.inkRing(pts, 5, thickAngle(lt), 0.4);
  });
  headphones(p, A);
  // neck
  p.poly(rrect(H[0] - 24, H[1] + 0.5 * A, H[0] + 24, 500 + sink, 12), SKIN, 4.5);
  // ---- arms by pose ----
  const SRp: P2 = [214, 540 + sink], SLp: P2 = [386, 540 + sink];
  switch (pose) {
    case "idle": // hands working the flatbed controls
      armE(p, SRp, [170, 650], [236, 700 + (ph ? 4 : 0)], "grip", false, 0.9); armE(p, SLp, [430, 650], [364, 704 - (ph ? 4 : 0)], "grip", true, -0.9); break;
    case "nope": // the right hand wags an index finger, the left on the hip
      armE(p, SRp, [150, 560], [140 + 22 * j, 430], "point", false, 0.1 * j); armE(p, SLp, [440, 640], [380, 700], "fist", true, 0); break;
    case "proud": // arms flung wide, chest out
      armE(p, SRp, [120, 520 - 8 * j], [50, 440 - 14 * j], "splay", false, -0.5); armE(p, SLp, [480, 520 + 8 * j], [550, 440 + 14 * j], "splay", true, 0.5); break;
    case "look": // hands up in awe
      armE(p, SRp, [140, 520], [150, 410], "splay", false, -0.2 + 0.1 * j); armE(p, SLp, [460, 520], [450, 410], "splay", true, 0.2 - 0.1 * j); break;
    case "snip": { // both fists together, forward + down: the scissor handles; the squeeze (k) closes them
      const c = 30 - 18 * Math.min(1, k / 2);
      armE(p, SRp, [170, 640], [300 - c, 700], "grip", false, 1.3); armE(p, SLp, [430, 640], [300 + c, 700], "grip", true, -1.3); break;
    }
    case "point": // the right arm out to the slate (screen right), the left yanks the rope down
      armE(p, SLp, [470, 500], [560, 420], "point", true, 0.8); armE(p, SRp, [160, 600 + 10 * j], [190, 690 + 24 * j], "fist", false, 0); break;
    case "slam": { // k 0..4: 0 fists up over his head, 4 down on the button
      const u = Math.min(1, k / 4), y1 = 330 + 440 * u, y0 = 440 + 200 * u;
      armE(p, SRp, [150 - 30 * u, y0], [196 + 8 * u, y1], "fist", false, 0.35, 0.34 + 0.12 * u);
      armE(p, SLp, [450 + 30 * u, y0], [404 - 8 * u, y1], "fist", true, -0.35, 0.34 + 0.12 * u); break;
    }
    case "mouse": { // steering the giant mouse: both hands forward, sweeping with the cursor
      const sw = (k - 2) * 14;
      armE(p, SRp, [160, 650], [236 + sw, 700], "grip", false, 1.0); armE(p, SLp, [440, 650], [364 + sw, 706], "grip", true, -1.0); break;
    }
    case "wave": // bye-bye
      armE(p, SLp, [486, 470], [470, 330], "open", true, 0.1 + 0.34 * j); armE(p, SRp, [170, 650], [240, 700], "rest", false, 0.9); break;
    case "zoom":
      armE(p, SRp, [150, 600], [100, 540], "grip", false, 0.3); armE(p, SLp, [450, 600], [500, 540], "grip", true, -0.3); break;
  }
  // ---- the HEAD ----
  const tilt = pose === "nope" ? 0.14 * j : pose === "look" ? -0.12 : pose === "point" ? 0.1 : pose === "wave" ? 0.08 : pose === "zoom" ? 0.12 : pose === "slam" ? 0.06 : 0;
  local(p, H[0], H[1], tilt, () => {
    // wisps of grey hair at the sides under the beanie + the ears
    for (const sd of [-1, 1]) {
      p.poly([[sd * 0.86 * A, -0.5 * A], [sd * 1.08 * A, -0.1 * A], [sd * 0.94 * A, 0.12 * A], [sd * 0.84 * A, -0.1 * A]], "#c8c4d4", 4);
      local(p, sd * 0.98 * A, 0.12 * A, 0, () => { p.ell(0, 0, 0.17 * A, 0.23 * A, SKIN, 4.5); p.arc(0, 0, 0.08 * A, 0.12 * A, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); });
    }
    const hp = blobPts(0, 0, headBlob(41, A, 0));
    p.shadedFill(hp, SKIN, mul(SKIN, SH_SKIN), lt, A, 0.4);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    const look: P2 = pose === "look" ? [0, -1] : pose === "idle" ? [-0.7, 0.3] : pose === "point" ? [0.9, 0] : pose === "mouse" ? [0.6, -0.3] : pose === "snip" ? [0, 0.7] : pose === "slam" ? [0, 0.6] : pose === "wave" ? [0, 0] : [0, 0];
    face(p, { e: s.e, look }, A, SKIN, s.lid, { nose: "#e8806a", browCol: "#5a4a58" });
    // big round glasses over the eyes
    const ex = 0.37 * A, ey = -0.05 * A;
    for (const sd of [-1, 1]) { p.ell(sd * ex, ey, 0.31 * A, 0.31 * A, "rgba(190,230,255,0.16)", 5.5); p.arc(sd * ex, ey, 0.22 * A, 0.22 * A, 200, 250, 3.5, rgba(WHITE, 0.9)); }
    p.stroke([[-ex + 0.3 * A, ey - 2], [-0.02 * A, ey - 6], [ex - 0.3 * A, ey - 2]], 5.5, INK);
    // the tiny mustache
    for (const sd of [-1, 1]) p.poly([[0, 0.31 * A], [sd * 0.14 * A, 0.27 * A], [sd * 0.3 * A, 0.34 * A], [sd * 0.2 * A, 0.4 * A], [0, 0.36 * A]], "#5a3a2a", 3.5);
    // the BEANIE with a pom-pom, a ribbed band, + the red grease pencil behind the ear
    const cap: P2[] = [...thru([-1.02 * A, -0.28 * A], [-0.7 * A, -1.05 * A], [0, -1.18 * A], 10), ...thru([0, -1.18 * A], [0.7 * A, -1.05 * A], [1.02 * A, -0.28 * A], 10).slice(1), [0.86 * A, -0.42 * A], [0.4 * A, -0.5 * A], [0, -0.44 * A], [-0.5 * A, -0.52 * A], [-0.86 * A, -0.42 * A]];
    p.gradFill(cap, BEANIE, BEANIE_DK, lt, 0.3); p.poly(cap, null, 5);
    p.poly(rrect(-1.04 * A, -0.52 * A, 1.04 * A, -0.28 * A, 8), BEANIE_DK, 5);
    for (let i = -4; i <= 4; i++) p.stroke([[i * 0.22 * A, -0.5 * A], [i * 0.22 * A, -0.3 * A]], 3, rgba(INK, 0.45));
    p.ell(0.02 * A, -1.28 * A, 0.2 * A, 0.18 * A, "#fff0d8", 5);
    p.stroke([[0.92 * A, -0.3 * A], [1.2 * A, -0.7 * A]], 11, INK); p.stroke([[0.92 * A, -0.3 * A], [1.2 * A, -0.7 * A]], 6, "#e8302a");
  });
  void _t;
  p.ol = olS;
};
