// OWNER: cast (agent c). The HELD PROPS of "Two Noses" (drawn IN the hands, on the character cards, so they can never leave a grip):
//   the clip-on CLOWN NOSE in BEAN's fist (hand-local), the "IT'S ONE NOSE" sign (KNOW IT), the "1 NOSE?" mugshot PLACARD (THE MEME), the
//   map-reader's telescopic brass POINTER STICK, his fat MARKER and his rubber STAMP. Text spelled exactly (the brief's list).
// Units: card units (BEAN units: 1 unit = SU * card scale metres); hand-local props: the wrist at 0,0, the fingers toward -y.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, rrect, thru, lerp, cl01 } from "./cast_kit";
import { TN_PAL } from "./story";
import { clownBall } from "./cast_tn_head";

const FONT = "Arial Black, 'Liberation Sans', Arial, sans-serif";
/** bold hand-lettering, horizontally condensed by sx (ink rim + fill) */
export const word = (p: Pen, s: string, x: number, y: number, size: number, fill: string, ink: number, sx = 0.86, tilt = 0, maxW = 0) => {
  const g = p.g; g.save(); g.translate(x, y); g.rotate(tilt);
  g.font = `900 ${size}px ${FONT}`;
  if (maxW > 0) { const tw = g.measureText(s).width + ink; if (tw * sx > maxW) sx = maxW / tw; }
  g.scale(sx, 1); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (ink > 0) { g.lineWidth = ink; g.strokeStyle = INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};

// ---------------- held in a hand (hand-local) ----------------
export type Held = { kind: "clown"; r: number; dangle?: number } | { kind: "marker"; cap?: number } | { kind: "stamp"; word?: string; squash?: number };
/** under = before the fingers (the thing sits IN the curl), over = after them */
export const drawHeld = (p: Pen, h: Held | undefined, phase: "under" | "over") => {
  if (!h) return;
  if (h.kind === "clown" && phase === "under") {
    // the ball pinched at the fingertips (above the knuckles) + the slack elastic loop dangling below the fist
    const d = h.dangle ?? 1;
    if (d > 0.01) { const L = thru([-10, -44], [-26 * d, 6 + 26 * d], [12, -40], 10); p.stroke(L, 4.6, TN_PAL.elastic); }
    local(p, 0, -44 - h.r * 0.55, 0, () => clownBall(p, h.r));
  }
  if (h.kind === "marker" && phase === "under") {
    // a fat black marker through the fist, its felt tip out of the thumb side (toward -x, down-left in hand-local)
    local(p, 0, -24, -1.2, () => {
      p.poly(rrect(-11, -46, 11, 40, 9), "#2a2a36", 3.4);
      p.poly(rrect(-11, 14, 11, 22, 3), "#e0403a", 0);
      p.poly([[-7, -46], [7, -46], [4, -60], [-4, -60]], "#3a3a46", 3);
      p.poly([[-4, -60], [4, -60], [2, -68], [-2, -68]], INK, 2);
      p.stroke([[-5, -30], [-5, 30]], 3, rgba("#ffffff", 0.3));
    });
  }
  if (h.kind === "stamp" && phase === "under") {
    // the rubber stamp: a round wooden knob in the fist, a short neck, the red rubber block below the hand (toward +y = the wrist side is
    // up when the hand slams down: the arm holds it knob-up, so it sits BEYOND the knuckles = -y)
    const sq = h.squash ?? 0;
    local(p, 0, -34, 0, () => {
      p.ell(0, 0, 20, 17, "#c8844a", 3.6); p.ell(-6, -6, 6, 4, rgba("#ffffff", 0.45), 0);
      p.poly(rrect(-8, -30, 8, -6, 3), "#a86a3a", 3.2);
      p.poly(rrect(-30 - 4 * sq, -48 + 3 * sq, 30 + 4 * sq, -28, 4), "#8a5a3a", 3.4);
      p.poly(rrect(-28 - 4 * sq, -56 + 4 * sq, 28 + 4 * sq, -47 + 3 * sq, 2), TN_PAL.stampRed, 3);
    });
  }
};

// ---------------- "IT'S ONE NOSE" (KNOW IT: in BEAN's LEFT fist, beside him) ----------------
/** the sign's board size (units at BEAN's scale): three hand-lettered lines, caps >= 6 % of C5know */
export const ONE_W = 0.56, ONE_H = 0.6;
export const oneNoseSign = (p: Pen, c: P2, grip: P2, um: number, k = 1) => {
  const w = ONE_W * um, h = ONE_H * um, g = p.g, px = c[0] - 0.1 * um * k;
  const pl: P2[] = [[px, c[1]], [grip[0], grip[1] + 0.06 * um]];
  g.lineCap = "round"; p.stroke(pl, 0.026 * um + 9, INK); p.stroke(pl, 0.026 * um, "#c8925a"); p.stroke(pl.map(([x, y]) => [x - 3, y] as P2), 3, rgba("#ffe0b0", 0.6));
  if (k < 0.02) return;
  local(p, c[0], c[1], -0.04, () => {
    const B = rrect(-w / 2, -h / 2, w / 2, h / 2, 18, 6);
    p.poly(rrect(-w / 2 + 8, -h / 2 + 10, w / 2 + 8, h / 2 + 10, 18, 6), rgba(INK, 0.22), 0);
    p.poly(B, TN_PAL.sign, 7);
    p.clip(B, () => {
      // cardboard: a few soft fibres + a darker edge band
      for (let i = 0; i < 5; i++) p.stroke([[-w / 2, -h / 2 + (i + 0.5) * h / 5 + 7], [w / 2, -h / 2 + (i + 0.5) * h / 5 - 5]], 2, rgba("#d8c8a0", 0.45));
      p.poly(rrect(-w / 2, h / 2 - 14, w / 2, h / 2, 0), rgba("#d8c8a0", 0.6), 0);
    });
    const sz = 0.168 * um;
    word(p, "IT'S", 0, -h * 0.29, sz, TN_PAL.signInk, 0, 0.92, -0.02);
    word(p, "ONE", 0, 0, sz, TN_PAL.nose, sz * 0.09, 0.92, 0.015);
    word(p, "NOSE", 0, h * 0.3, sz, TN_PAL.signInk, 0, 0.86, -0.01);
    // (QA-B fix 4) no tape / cap over the lettering: the pole simply runs up behind the board
  }, k);
};

// ---------------- "1 NOSE?" (THE MEME: the mugshot placard in both hands) ----------------
export const placard = (p: Pen, c: P2, w: number, h: number) => {
  local(p, c[0], c[1], 0, () => {
    const B = rrect(-w / 2, -h / 2, w / 2, h / 2, 10, 5);
    p.poly(rrect(-w / 2 + 6, -h / 2 + 8, w / 2 + 6, h / 2 + 8, 10, 5), rgba(INK, 0.25), 0);
    p.poly(B, TN_PAL.placard, 6.5);
    p.poly(rrect(-w / 2 + 12, -h / 2 + 12, w / 2 - 12, h / 2 - 12, 6, 5), null, 3);
    word(p, "1 NOSE?", 0, h * 0.06, h * 0.56, TN_PAL.placardInk, 0, 0.84, 0, 0.85 * (w - 24)); // (QA-B fix 20) fits 85 % of the inner width
    // two little screws
    for (const sd of [-1, 1]) { p.ell(sd * (w / 2 - 20), -h / 2 + 20, 5, 5, "#c8ccd4", 2); p.stroke([[sd * (w / 2 - 20) - 3, -h / 2 + 20], [sd * (w / 2 - 20) + 3, -h / 2 + 20]], 1.6, INK); }
  });
};

// ---------------- the map-reader's things ----------------
/** the telescopic brass POINTER STICK from a (in his fist) to the tip b (card units); w its width; tap = a bend on impact */
export const pointerStick = (p: Pen, a: P2, b: P2, w: number) => {
  const g = p.g, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  g.lineCap = "round";
  // three telescopic sections (thinner toward the tip) + brass collars
  const secs: [number, number, number][] = [[-0.12, 0.42, 1], [0.4, 0.74, 0.78], [0.72, 1, 0.6]];
  for (const [s0, s1, k] of secs) {
    const A: P2 = [a[0] + ux * L * s0, a[1] + uy * L * s0], B2: P2 = [a[0] + ux * L * s1, a[1] + uy * L * s1];
    p.stroke([A, B2], w * k + 6, INK); p.stroke([A, B2], w * k, TN_PAL.brass); p.stroke([[A[0] - uy * w * k * 0.2, A[1] + ux * w * k * 0.2], [B2[0] - uy * w * k * 0.2, B2[1] + ux * w * k * 0.2]], w * k * 0.28, rgba("#fff0b0", 0.75));
    p.dot(B2[0], B2[1], w * k * 0.62 + 2, INK); p.dot(B2[0], B2[1], w * k * 0.62, "#e8c060");
  }
  // the rubber tip
  p.ell(b[0], b[1], w * 0.62, w * 0.62, "#e8e0d0", 3);
};
/** the stamp imprint word is body's (on the paper); this is only the stamp itself (drawHeld "stamp") */
export const stampFist = (_k: number) => _k;
export { lerp, cl01 };
