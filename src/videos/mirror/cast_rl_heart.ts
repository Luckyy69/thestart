// OWNER: cast (agent c). THE HEART character for "Human Ruler": ONE design, drawn at three sizes (the heart room's star, the small copy
// inside BEAN's peek window, the TINY sleepy one in the "3 WEEKS" thought bubble). A CUTE red cartoon heart (classic rounded shape, glossy
// highlight, big friendly eyes, rosy cheeks, a determined grin), little white-gloved arms + tiny sneakers on the big one. NEVER anatomical.
// It SQUEEZES on every beat (story heartAt: lub big, dub smaller): squash narrow + tall, eyes squeezing with effort, cheeks puffing.
// Local frame: the heart BODY centred on (0, 0), width 100 (callers scale), y down; the body's bottom point at y +HEART_TIP.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, glow } from "./cast_kit";
import { RL_PAL } from "./story";
import { rlShoe } from "./cast_rl_limb";

/** the classic heart curve, width 100 (x -50..50), the lobes' top at y -HEART_TOP, the tip at +HEART_TIP */
export const HEART_TOP = 44, HEART_TIP = 50;
export const heartPts = (n = 72, sx = 1, sy = 1): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    out.push([x * 3.125 * sx, (-y * 3.21 - 3) * sy]);
  }
  return out;
};
export type HeartS = {
  /** squeeze envelope 0..1 (heartAt.beat) */ beat: number;
  /** 0 the room star (arms + legs) | 1 the window copy (arms tucked, no legs) | 2 the tiny sleepy bubble baby */ kind: 0 | 1 | 2;
  /** the eye look (-1..1 x, y) */ look?: P2;
  /** 0..1 a sweat drop flying off the brow (its flight progress) */ sweat?: number;
  /** 0..1 his right glove comes up into a THUMBS-UP */ thumbs?: number;
  /** eyelids 0 open .. 1 shut (a blink) */ lid?: number;
  /** a frame-pair phase (0/1) for tiny secondary motion */ ph?: number;
  /** the warm glow behind it 0..1 */ glowK?: number;
};
const GLOVE = "#fffdf8";
/** a little white cartoon glove (wrist-local: wrist at 0,0, fingers toward -y); thumbs = 0..1 a thumbs-up */
const glove = (p: Pen, thumbs: number, sd: number) => {
  const t = cl01(thumbs);
  p.poly(rrect(-15, -30, 15, 2, 12, 6), GLOVE, 4);
  if (t < 0.5) { for (let i = 0; i < 3; i++) p.poly(rrect(-14 + i * 10, -42 + Math.abs(i - 1) * 3, -5 + i * 10, -22, 5, 4), GLOVE, 3.5); }
  else for (let i = 0; i < 3; i++) p.poly(rrect(-12, -26 + i * 8, 12, -18 + i * 8, 4, 4), GLOVE, 3.2);
  // the thumb: out at the side -> straight UP (the thumbs-up)
  local(p, sd * 12, -14, lerp(sd * 0.9, 0, t), () => p.poly(rrect(-5, -24 - 8 * t, 5, 0, 5, 4), GLOVE, 3.5));
  p.poly(rrect(-16, -2, 16, 6, 3, 4), GLOVE, 3.5); // the cuff
};
/** THE HEART (body centred on 0,0, width 100). */
export const heartChar = (p: Pen, s: HeartS) => {
  const g = p.g, b = cl01(s.beat), k = s.kind, ph = s.ph ?? 0;
  const sx = 1 - 0.13 * b, sy = 1 + 0.1 * b;
  if ((s.glowK ?? 0) > 0.01) glow(p, 0, 0, 95 + 18 * b, "#ff8a6a", 0.5 * (s.glowK ?? 0) * (0.7 + 0.3 * b));
  // little legs + sneakers (the room star only), planted: the squeeze pumps the body above them
  if (k === 0) {
    for (const sd of [-1, 1]) {
      const hip: P2 = [sd * 16 * sx, 40 * sy], foot: P2 = [sd * 22, 92];
      g.lineCap = "round"; p.stroke([hip, foot], 13 + 9, INK); p.stroke([hip, foot], 13, RL_PAL.heartDk);
      local(p, foot[0], foot[1] + 4, 0, () => rlShoe(p, [0, 0], sd, 0), 0.24);
    }
  }
  // little arms (behind the body edge), gloved hands: pumping a little on each beat; his right one may give a THUMBS-UP
  if (k === 0 || k === 1) {
    for (const sd of [-1, 1]) {
      const th = sd < 0 ? cl01(s.thumbs ?? 0) : 0;
      const sh: P2 = [sd * 40 * sx, 2], pump = 6 * b;
      const hand: P2 = k === 1 ? [sd * 50, 20] : th > 0 ? [lerp(sd * 66, sd * 58, th), lerp(30 - pump, -38, th)] : [sd * 66, 30 - pump];
      g.lineCap = "round"; p.stroke(thru(sh, [sd * 58, 14 - pump * 0.5], hand, 8), 10 + 8, INK); p.stroke(thru(sh, [sd * 58, 14 - pump * 0.5], hand, 8), 10, RL_PAL.heartDk);
      local(p, hand[0], hand[1], k === 1 ? sd * 2.2 : lerp(sd * 2.4, -0.15, th), () => glove(p, th, sd), k === 1 ? 0.6 : 0.82);
    }
  }
  // the body: the classic heart, squashed on the beat, a soft shade, a glossy highlight
  const hp = heartPts(72, sx, sy);
  p.poly(hp, RL_PAL.heart, 0);
  p.clip(hp, () => {
    glow(p, 26, 34, 70, RL_PAL.heartDk, 0.75);
    glow(p, -22, -20, 40, RL_PAL.heartHi, 0.55);
    p.ell(-24 * sx, -26 * sy, 13, 8, rgba(WHITE, 0.8), 0, 0, 360, -0.6);
    p.ell(-36 * sx, -12 * sy, 4, 3, rgba(WHITE, 0.7), 0);
  });
  p.poly(hp, null, k === 2 ? 5 : 4.5);
  // the face
  const ey = -6 * sy, ex = 17 * sx, lk = s.look ?? [0, 0], lid = cl01(Math.max(s.lid ?? 0, 0.55 * b));
  if (k === 2) {
    // the tiny one: sleepy-cute happy closed eyes + a little "o" mouth + big blush
    for (const sd of [-1, 1]) p.arc(sd * ex, ey + 2, 7, 6, 200, 340, 4.5);
    for (const sd of [-1, 1]) p.ell(sd * 27 * sx, 9 * sy, 8, 5, rgba("#ff9ab0", 0.9), 0);
    p.ell(0, 14 * sy + 2 * b, 4.5, 3.5 + 2 * b, "#7a1424", 3);
  } else {
    for (const sd of [-1, 1]) {
      const rx = 11.5, ry = 14 * (1 - 0.65 * lid);
      p.ell(sd * ex, ey, rx, ry, WHITE, 4);
      if (lid < 0.85) {
        p.clip([...Array(24)].map((_, i) => [sd * ex + Math.cos((i / 24) * Math.PI * 2) * rx, ey + Math.sin((i / 24) * Math.PI * 2) * ry] as P2), () => {
          p.ell(sd * ex + 3 * lk[0], ey + 2 + 3 * lk[1], 7.5, 9, "#2a1424", 0);
          p.ell(sd * ex + 3 * lk[0] - 2.5, ey - 2 + 3 * lk[1], 2.8, 3.2, WHITE, 0);
        });
        p.ell(sd * ex, ey, rx, ry, null, 4);
      }
      // determined little brows (pulled down a touch on the squeeze)
      p.stroke([[sd * (ex - 9), ey - 19 + 4 * b], [sd * (ex + 8), ey - 21 - 1 * b + (ph ? 0.5 : 0)]], 4.5);
    }
    for (const sd of [-1, 1]) p.ell(sd * 30 * sx, 12 * sy, 8 + 3 * b, 5 + 2 * b, rgba("#ff9ab0", 0.85), 0);
    // the grin: a determined smile, gritted on the squeeze
    const my = 16 * sy, mw = 13;
    const m: P2[] = [...thru([-mw, my - 2], [0, my + 9 - 3 * b], [mw, my - 2], 10), ...thru([mw, my - 2], [0, my + 1], [-mw, my - 2], 8).slice(1)];
    p.poly(m, "#7a1424", 3.6); p.clip(m, () => p.poly(rrect(-mw, my - 5, mw, my + 2 + 2 * b, 2), WHITE, 0)); p.poly(m, null, 3.6);
  }
  // the sweat drop flying off its brow
  const sw = cl01(s.sweat ?? 0);
  if (sw > 0.01 && sw < 0.99) {
    const x = 34 + 40 * sw, y = -30 - 30 * Math.sin(sw * Math.PI) + 20 * sw;
    local(p, x, y, 0.5 + sw, () => p.poly([[0, -12], [7, 2], [0, 9], [-7, 2]], "#bfe8ff", 3), 1 - 0.3 * sw);
  }
};
