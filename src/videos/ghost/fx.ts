// OWNER: agent c (cast + fx). Every EFFECT card for "Ghost Colours": camera-facing cards placed in SCREEN space (1440 x 2560 px at a
// depth just in front of their subject), pure functions of (id, t) + story / cast / body state; closed frame ranges only; never over a face
// (the bubble's tail stops outside the head), never in the watermark corner (x < 560, y 190-300 px), two-drawing pairs at most (no strobe).
//   1 THE HOOK (INVERTED by Ghost.tsx: drawn in NORMAL colours): SHOCK TICKS round his head (0-20, punching out + fading), a SWISH arc by
//     each hand on the flip (24-32), ZOOM TICKS round the pointing fingertip (70-78). NOTHING from 104 (THE STARE).
//   3 THE SENSOR ROOM: a DING twinkle beside each dial as it lights (591 / 596 / 601), the YAWN's sleepy wavy lines (642-662), the BLUE
//     BLAST streaks from the window to the blue worker + flying sweat (686-726), "Zzz" (766+: three drawn Z's, >= 6 % of the frame),
//     CRANK ARCS round each knob (795-815), the YELLOW! slam twinkles BESIDE the sign (829-842) + a confetti burst from its ends (832-850).
//   4 THE TURN: golden motes drifting in the flood, the blue worker's JOLT ticks (868-875).
//   6 THE MEME: shimmer twinkles along the ghost sweep (942-952), THE BUBBLE "I'M NOT REAL?!" (958+: a jagged scream bubble up beside his
//     head, its tail toward his mouth), PAINT FLECKS flying off him on "screen" (959-967), a POKE RING where his finger goes through (972-980).
//   7 THE STUDIO: a paint DAB ping at the brush tip (1000-1006), a proud twinkle by the painter (1004-1012).
//   8 FOLLOW: twinkles round the sign as it pops (1041-1051), a glint on the thumbs-up (1052-1058); from 1096 only frame 0's fx (the shock
//     ticks ramp back in 1110-1124 so 1128 == frame 0).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, GH_PAL, sensorAt, memeAt, paintTip, endAt, turnAt, beanSoles } from "./story";
import { headAt, handAt, pokeTipAt, signAt, mouthAt } from "./cast";
import { yellowAt, dialAt, windowAt } from "./body";
import { camB, CamB, ndc, fromNdc, visH } from "./fx_cam";
import { P2, rgba, local, alpha, glow, letter, vgrad, rnd, cl01, WHITE } from "./fx_draw";
import { twinkle, dRlTing, dRlTicks, dRlPing } from "./fx_rl_draw";

const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
type Scr = [number, number, number];
/** a world point -> [px x, px y, depth] (1440 x 2560) */
const toScr = (B: CamB, P: V3): Scr => { const [x, y, d] = ndc(B, P); return [(x + 1) * 720, (1 - y) * 1280, d]; };
const WM = { x1: 560, y0: 170, y1: 320 };

// ---------------- drawings (pure functions of quantised params) ----------------
/** sleepy wavy lines (512 x 256): three rising squiggles */
const dWavy = (p: Pen, v: number, ph: number) => alpha(p, Math.sin(Math.PI * cl01(v)), () => {
  for (let i = 0; i < 3; i++) {
    const pts: P2[] = [];
    for (let j = 0; j <= 16; j++) { const u = j / 16; pts.push([60 + u * 390, 200 - i * 62 - 40 * v + Math.sin(u * TAU * 1.5 + ph * 1.4 + i) * 16]); }
    p.stroke(pts, 18, INK); p.stroke(pts, 9, "#c8d8ff");
  }
});
/** blast streaks (512 x 128): soft blue speed streaks along +x */
const dStreak = (p: Pen, v: number, seed: number) => alpha(p, v, () => {
  for (let i = 0; i < 4; i++) {
    const y = 24 + 80 * (i / 3) + 10 * (rnd(seed, i) - 0.5), L = 200 + 200 * rnd(seed + 1, i), x1 = 500 - 90 * rnd(seed + 2, i), x0 = x1 - L, w = 4 + 5 * rnd(seed + 3, i);
    const pts: P2[] = [[x0, y], [x1, y - w], [x1 + 10, y], [x1, y + w]];
    p.poly(pts, rgba(GH_PAL.blueLight, 0.75), 0);
    p.poly(pts.map(([a, b]) => [a + 40, b * 0.6 + y * 0.4] as P2), rgba("#e0ecff", 0.85), 0);
  }
});
const dDrop = (p: Pen) => { p.poly([[64, 14], [92, 70], [64, 112], [36, 70]], "#bfe8ff", 7); p.ell(56, 68, 7, 12, rgba(WHITE, 0.85), 0); };
/** the Zzz (512 x 512): a big Z + two smaller z's rising diagonally (reads "Zzz"), floating with ph */
const dZzz = (p: Pen, a: number, ph: number, dir: number) => alpha(p, a, () => {
  // (QA-B 15) BLUE-filled letters with the heavy ink rim: they read over the white window as well as the blue glow
  const cols = ["#d4e8ff", "#4a86f0"];
  // the slots rise up + away from his head (a steep diagonal: compact, stays inside the frame); the BIG "Z" is the leftmost
  const sz = dir > 0 ? [220, 160, 116] : [116, 160, 220];
  const Zs: [number, number, number][] = [[0.36, 0.78, sz[0]], [0.58, 0.48, sz[1]], [0.76, 0.2, sz[2]]];
  Zs.forEach(([x, y, s0], i) => {
    const s = s0, big = s0 === 220;
    const bob = Math.sin((ph + i * 0.25) * TAU) * 10;
    const X = dir > 0 ? x * 512 : (1 - x) * 512;
    local(p, X, y * 512 + bob, -0.15 * dir + 0.06 * Math.sin((ph + i * 0.3) * TAU), () => letter(p, big ? "Z" : "z", 0, 0, s, vgrad(p, -s / 2, s / 2, cols), s * 0.17, s * 0.05));
  });
});
/** a crank arc (256): a curved arrow round the knob (two drawings) */
const dCrank = (p: Pen, ph: number) => {
  const a0 = ph ? -0.3 : 0.5, a1 = a0 + 2.4, r = 92;
  const pts: P2[] = [];
  for (let i = 0; i <= 16; i++) { const an = a0 + (a1 - a0) * (i / 16); pts.push([128 + Math.cos(an) * r, 128 + Math.sin(an) * r]); }
  p.stroke(pts, 20, INK); p.stroke(pts, 10, WHITE);
  const e = pts[pts.length - 1], an = a1 + Math.PI / 2, d: P2 = [Math.cos(an), Math.sin(an)], n: P2 = [-d[1], d[0]];
  p.poly([[e[0] + d[0] * 26, e[1] + d[1] * 26], [e[0] + n[0] * 20 - d[0] * 6, e[1] + n[1] * 20 - d[1] * 6], [e[0] - n[0] * 20 - d[0] * 6, e[1] - n[1] * 20 - d[1] * 6]], WHITE, 7);
};
/** confetti (512): bits flying up + out from the centre (v 0..1), the hat colours + yellow */
const dConfetti = (p: Pen, v: number, seed: number, dir: number) => alpha(p, 1 - cl01((v - 0.65) / 0.35), () => {
  const cols = [GH_PAL.hatR, GH_PAL.hatG, GH_PAL.hatB, GH_PAL.yellow, WHITE];
  for (let i = 0; i < 16; i++) {
    const an = -Math.PI / 2 + dir * (0.2 + 1.2 * rnd(seed, i)), sp = 120 + 130 * rnd(seed + 1, i), d = sp * (1 - (1 - v) * (1 - v));
    const x = 256 + Math.cos(an) * d, y = 256 + Math.sin(an) * d + 160 * v * v;
    local(p, x, y, v * 9 * (rnd(seed + 2, i) - 0.5) + i, () => p.poly([[-12, -6], [12, -6], [12, 6], [-12, 6]], cols[i % cols.length], 3), 1, 0.4 + 0.6 * Math.abs(Math.cos(v * 12 + i)));
  }
});
/** a golden mote (64) */
const dMote = (p: Pen) => { glow(p, 32, 32, 30, "#fff0b0", 0.9); p.dot(32, 32, 5, WHITE); };
/** a swish (512 x 256): a curved motion arc with two trailing ticks */
const dSwish = (p: Pen, v: number, dir: number) => alpha(p, Math.sin(Math.PI * cl01(v)), () => {
  const pts: P2[] = [];
  for (let i = 0; i <= 18; i++) { const u = i / 18, an = Math.PI * (1.15 + 0.7 * u); pts.push([256 + Math.cos(an) * 200 * dir, 230 + Math.sin(an) * 150]); }
  p.stroke(pts, 22, INK); p.stroke(pts, 11, WHITE);
  for (const k of [0.25, 0.55]) { const q = pts[Math.round(k * 18)]; p.stroke([[q[0], q[1] + 22], [q[0] + 30 * dir, q[1] + 44]], 14, INK); }
});
/** THE BUBBLE (1024 x 640): a jagged scream bubble, "I'M NOT" / "REAL?!"; its tail toward (tx, ty) (canvas px) */
const dBubble = (p: Pen, k: number, tx: number, ty: number, ph: number) => {
  if (k < 0.02) return;
  const ux0 = tx - 512, uy0 = ty - 300;
  local(p, 512, 300, 0, () => {
    const R: P2[] = [];
    const n = 22;
    for (let i = 0; i < n * 2; i++) {
      const an = (i / (n * 2)) * TAU, out = i % 2 === 0 ? 1 : 0.86 + 0.03 * Math.sin(i * 3.1 + ph);
      R.push([Math.cos(an) * 450 * out, Math.sin(an) * 255 * out]);
    }
    const d = Math.hypot(ux0, uy0) || 1, ux = ux0 / d, uy = uy0 / d, base = 190, tipL = d / k;
    const tail: P2[] = [[ux * base - uy * 64, uy * base + ux * 64], [ux * tipL, uy * tipL], [ux * base + uy * 64, uy * base - ux * 64]];
    p.poly(tail, GH_PAL.bubble, 14);
    p.poly(R, GH_PAL.bubble, 14);
    const b2 = base * 0.72, tl2 = tipL - 16;
    p.poly([[ux * b2 - uy * 52, uy * b2 + ux * 52], [ux * tl2, uy * tl2], [ux * b2 + uy * 52, uy * b2 - ux * 52]], GH_PAL.bubble, 0);
    letter(p, "I'M NOT", 0, -92, 205, vgrad(p, -190, 0, ["#ff4a5a", "#c81a3a"]), 30, 0, 760);
    letter(p, "REAL?!", 0, 118, 262, vgrad(p, 0, 240, ["#ff4a5a", "#c81a3a"]), 36, 0, 800);
  }, k);
};
/** paint flecks (256): a little painted stroke (seeded colour) */
const dFleck = (p: Pen, seed: number) => {
  const cols = [GH_PAL.stripeRed, "#ffd23a", GH_PAL.hatB, GH_PAL.hatG, "#ff9ab8", GH_PAL.skin];
  const col = cols[Math.floor(rnd(seed, 1) * cols.length)];
  const pts: P2[] = [[40, 140], [110, 100 + 30 * rnd(seed, 2)], [180, 120], [220, 96]];
  p.stroke(pts, 42, INK); p.stroke(pts, 32, col); p.stroke(pts.map(([x, y]) => [x, y - 8] as P2), 8, rgba(WHITE, 0.4));
};
/** shock ticks round a head (512): the frame-0 hook state at v = 0 (no ticks below the head: his hands) */
const dShock = (p: Pen, v: number) => dRlTicks(p, v, 9, WHITE, 168, 11, false, (an) => Math.sin(an) > 0.55);

// ---------------- fxAt ----------------
export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  const B = camB(id, f);
  const pxm = (d: number) => visH(B, d) / 2560;
  /** a card at screen px (x, y), depth d, size w x h px; cw x ch canvas */
  const put = (key: string, x: number, y: number, d: number, w: number, h: number, cw: number, ch: number, draw: (p: Pen) => void, o: { rot?: number; soft?: boolean } = {}) => {
    if (w < 2 || h < 2 || d <= 0.05) return;
    // the watermark corner stays calm
    if (x - w / 2 < WM.x1 && y + h / 2 > WM.y0 && y - h / 2 < WM.y1) return;
    const W = fromNdc(B, x / 720 - 1, 1 - y / 1280, d), m = pxm(d);
    out.push({ key, cw, ch, draw, x: W[0], y: W[1], z: W[2], w: w * m, h: h * m, rot: o.rot, soft: o.soft ?? true });
  };
  const head = (who: "bean" | "R" | "G" | "B" | "painter" = "bean"): Scr => toScr(B, headAt(id, t, who));
  /** a head radius on screen (px) */
  const headR = (S: Scr, m = 0.25) => m / pxm(S[2]);
  /** (QA-B 15) the "Zzz" of the sleeping BLUE worker (3 + 4): ANCHORED above his (tipped) hard hat, rising up-right; the big "Z" >= 6 % of
   *  the frame height; the card clamped inside the frame and below the watermark band (put() would drop it there = a pop) */
  const zzzAt = (a: number, ph: number) => {
    if (a <= 0.01) return;
    const S = head("B"), hr = headR(S, 0.17), sz = Math.min(560, Math.max(380, 1.6 * hr));
    let x = S[0] - 0.12 * sz + 0.45 * hr, y = S[1] - 1.75 * hr - 0.3 * sz;
    x = Math.min(1440 - 24 - sz / 2, Math.max(24 + sz / 2, x));
    y = Math.max((x - sz / 2 < WM.x1 ? WM.y1 + 24 : 24) + sz / 2, y);
    put(`zzz|${Math.round(ph * 30)}|${Math.round(a * 10)}`, x, y, S[2] - 0.1, sz, sz, 512, 512, (p) => dZzz(p, a, ph, 1));
  };
  void cam;

  // ================= 1 THE HOOK + 8 THE LOOP's shock (frame 0 == 1129) =================
  if (id === 1 && f <= 104) {
    const S = head(), r = headR(S);
    if (f <= 20) { const v = f / 20; put(`shock|${f}`, S[0], S[1] - 0.1 * r, S[2] - 0.3, 3.2 * r, 3.2 * r, 512, 512, (p) => dShock(p, v)); }
    if (f >= 24 && f <= 32) for (const sd of ["R", "L"] as const) {
      const Hn = toScr(B, handAt(id, t, sd)), v = (f - 24) / 8, dir = sd === "R" ? -1 : 1;
      put(`swish|${sd}|${f}`, Hn[0] + dir * 0.95 * r, Hn[1] - 0.75 * r, Hn[2] - 0.15, 1.6 * r, 0.8 * r, 512, 256, (p) => dSwish(p, v, dir));
    }
    if (f >= 70 && f <= 78) {
      const Hn = toScr(B, handAt(id, t, "R")), v = (f - 70) / 8;
      put(`zoom|${f}`, Hn[0], Hn[1], Hn[2] - 0.12, 2.1 * r, 2.1 * r, 512, 512, (p) => dRlTicks(p, v, 8, WHITE, 150, 4, false, (an) => Math.sin(an) < -0.35 && Math.cos(an) > -0.2));
    }
  }
  if (id === 8 && f >= 1110) {
    const S = head(), r = headR(S), a = sm((f - 1110) / 14);
    put(`shockIn|${Math.round(a * 20)}`, S[0], S[1] - 0.1 * r, S[2] - 0.3, 3.2 * r, 3.2 * r, 512, 512, (p) => alpha(p, a, () => dShock(p, 0)));
  }

  // ================= 3 THE SENSOR ROOM =================
  if (id === 3) {
    const Sx = sensorAt(id, t);
    // the dial DINGS (beside the dial's upper-right rim, never over its face)
    for (const [who, f0] of [["R", 591], ["G", 596], ["B", 601]] as ["R" | "G" | "B", number][]) {
      if (f < f0 || f > f0 + 12) continue;
      const Dl = dialAt(id, t, who), P = toScr(B, [Dl.C[0] + Dl.d * 0.62, Dl.C[1] + Dl.d * 0.5, Dl.C[2] + 0.05]), sz = 0.22 / pxm(P[2]), v = (f - f0) / 12;
      put(`ding|${who}|${f - f0}`, P[0], P[1], P[2], sz, sz, 256, 256, (p) => dRlTing(p, v, f0));
    }
    // the YAWN's sleepy lines (beside his head, toward the room)
    if (f >= 642 && f <= 662) {
      const S = head("B"), r = headR(S, 0.2), v = (f - 642) / 20;
      // (QA-B 23) from the mouth out toward screen-left, between his head and his raised hand
      put(`yawn|${f >> 1}`, S[0] - 1.75 * r, S[1] + 0.3 * r, S[2] - 0.1, 1.6 * r, 0.8 * r, 512, 256, (p) => dWavy(p, v, f >> 1));
    }
    // THE BLUE BLAST: streaks from the window toward him + flying sweat
    if (Sx.blast > 0.01) {
      const S = head("B"), Wn = toScr(B, windowAt(id, t).C), r = headR(S, 0.2);
      const dx = S[0] - Wn[0], dy = S[1] - Wn[1], ang = Math.atan2(dy, dx), ph = (f >> 1) % 2;
      for (let i = 0; i < 4; i++) {
        const u = 0.3 + 0.14 * i, ox = -Math.sin(ang) * (i - 1.5) * 1.3 * r, oy = Math.cos(ang) * (i - 1.5) * 1.3 * r;
        const cx = Wn[0] + dx * u + ox, cy = Wn[1] + dy * u + oy;
        put(`blast|${i}|${ph}|${Math.round(Sx.blast * 10)}`, cx, cy, S[2] + 0.2, 4.2 * r, 1.05 * r, 512, 128, (p) => dStreak(p, Sx.blast, i * 7 + ph * 3), { rot: -ang });
      }
      if (f >= 692 && f <= 724) for (let i = 0; i < 3; i++) {
        const v = ((f - 692 + i * 5) % 14) / 14, sd = i % 2 ? 1 : -1;
        put(`sweat|${i}|${Math.round(v * 14)}`, S[0] + sd * (1.25 + 0.9 * v) * r, S[1] - (0.5 - 0.6 * v * v) * r, S[2] - 0.05, 0.3 * r, 0.3 * r, 128, 128, (p) => alpha(p, 1 - v, () => dDrop(p)), { rot: sd * 0.6 });
      }
    }
    zzzAt(Sx.zzz, Sx.zzzPh);
    // CRANK ARCS round the red + green knobs (QA-B 14: big enough to read in the wide C3win)
    if (f >= 795 && f <= 815) for (const who of ["R", "G"] as const) {
      const Dl = dialAt(id, t, who), P = toScr(B, Dl.knob), sz = 0.36 / pxm(P[2]);
      put(`crank|${who}|${(f >> 1) % 2}`, P[0], P[1], P[2] - 0.08, sz, sz, 256, 256, (p) => dCrank(p, (f >> 1) % 2));
    }
    // YELLOW!: slam twinkles BESIDE the sign + the confetti burst from its two ends
    if (f >= 829 && f <= 842) {
      const Y = yellowAt(id, t), v = (f - 829) / 13;
      for (const sd of [-1, 1]) {
        const P = toScr(B, [Y.C[0] + sd * (Y.w / 2 + 0.16), Y.C[1] + 0.05, Y.C[2] + 0.05]), sz = 0.34 / pxm(P[2]);
        put(`ysp|${sd}|${f - 829}`, P[0], P[1], P[2], sz, sz, 256, 256, (p) => dRlTing(p, v, sd + 3));
      }
    }
    if (f >= 832 && f <= 850) {
      const Y = yellowAt(id, t), v = (f - 832) / 18;
      for (const sd of [-1, 1]) {
        const P = toScr(B, [Y.C[0] + sd * (Y.w / 2 + 0.05), Y.C[1], Y.C[2] + 0.08]), sz = 1.25 / pxm(P[2]);
        put(`conf|${sd}|${f - 832}`, P[0], P[1], P[2], sz, sz, 512, 512, (p) => dConfetti(p, v, sd + 5, sd));
      }
    }
  }

  // ================= 4 THE TURN =================
  if (id === 4) {
    const Tn = turnAt(id, t), Sx4 = sensorAt(id, t);
    zzzAt(Sx4.zzz, Sx4.zzzPh);   // (QA-B 16) the snore carries over the cut, fading 866-870 as he jolts awake
    if (Tn.flood > 0.05) {
      const Wn = windowAt(id, t);
      for (let i = 0; i < 14; i++) {
        const u = rnd(31, i), w = rnd(32, i), ph = (f / 90 + rnd(33, i)) % 1;
        const X: V3 = [Wn.C[0] + (u - 0.5) * 2.6 + 0.15 * Math.sin(ph * TAU + i), Wn.C[1] - 0.6 + w * 1.6 + 0.25 * ph, Wn.C[2] + 1.4 + 1.2 * rnd(34, i)];
        const P = toScr(B, X), sz = (0.05 + 0.03 * rnd(35, i)) / pxm(P[2]);
        put(`mote|${i}`, P[0], P[1], P[2], sz, sz, 64, 64, dMote);
      }
    }
    if (f >= 868 && f <= 875) {
      const S = head("B"), v = (f - 868) / 7, r = headR(S, 0.2);
      put(`jolt|${f}`, S[0], S[1] - 0.2 * r, S[2] - 0.12, 3.6 * r, 3.6 * r, 512, 512, (p) => dRlTicks(p, v, 8, WHITE, 165, 9, false, (an) => Math.sin(an) > 0.4));
    }
  }

  // ================= 6 THE MEME =================
  if (id === 6) {
    const M = memeAt(id, t), S = head(), r = headR(S);
    // the shimmer along the ghost sweep front
    if (f >= 942 && f <= 952) {
      const O = beanSoles(id, t), y = -0.02 + 1.78 * M.ghost;
      for (let i = 0; i < 4; i++) {
        const P = toScr(B, [O[0] + (-0.28 + 0.56 * rnd(41, i + f)), O[1] + y, O[2] + 0.12]), sz = (0.07 + 0.04 * rnd(42, i)) / pxm(P[2]);
        put(`shim|${i}|${f}`, P[0], P[1], P[2], sz, sz, 128, 128, (p) => twinkle(p, 64, 64, 56, "#dff6ff"));
      }
    }
    // THE BUBBLE: up + right of his head (beside it: never over his face or hands), the tail toward his mouth
    if (M.bubble > 0.01) {
      // as big as the frame allows (>= 6 % caps): up + right of his head, clear of the watermark (x >= 570) + the frame edges; it may
      // overlap the top of his hair, never his face (its bottom stays above his brows)
      let bw = Math.min(3.2 * r, 870), bh = bw * 0.625;
      let cx = S[0] + 0.55 * r + bw * 0.4, cy = S[1] - 1.45 * r - bh * 0.3;
      cx = Math.max(570 + bw / 2, Math.min(cx, 1440 - bw / 2 - 20)); cy = Math.max(cy, bh / 2 + 36);
      const brow = S[1] - 0.42 * r;
      if (cy + bh / 2 > brow) { bh = Math.max(300, brow - 36); bw = bh / 0.625; cy = 36 + bh / 2; cx = Math.max(570 + bw / 2, Math.min(cx, 1440 - bw / 2 - 20)); }
      const Mo = toScr(B, mouthAt(id, t));
      // the tail: toward his mouth, ending just OUTSIDE his head (hair included: a 1.25 r circle round the head centre)
      const ux = Mo[0] - cx, uy = Mo[1] - cy, dl = Math.hypot(ux, uy) || 1, dxn = ux / dl, dyn = uy / dl;
      const ox = cx - S[0], oy = cy - S[1], R = 1.25 * r, bq = ox * dxn + oy * dyn, cq = ox * ox + oy * oy - R * R, disc = bq * bq - cq;
      const enter = disc > 0 ? Math.max(0, -bq - Math.sqrt(disc)) : dl;
      const k = 1024 / bw, stop = Math.min(dl, enter) - 12;
      const tx = 512 + dxn * stop * k, ty = 300 + dyn * stop * k;
      const kk = M.bubble, ph = (f >> 1) % 2;
      const W = fromNdc(B, cx / 720 - 1, 1 - cy / 1280, S[2] - 0.2), m = pxm(S[2] - 0.2);
      out.push({ key: `bubble|${Math.round(kk * 40)}|${Math.round(tx)},${Math.round(ty)}|${ph}`, cw: 1024, ch: 640, draw: (p) => dBubble(p, kk, tx, ty, ph), x: W[0], y: W[1], z: W[2], w: bw * m, h: bh * m, soft: false });
    }
    // (QA-B 5) "screen": ghostly cyan sparkles drift off his wobbling outline (body height only: never over the face)
    if (f >= 959 && f <= 967) {
      const O = beanSoles(id, t), v = (f - 959) / 8;
      for (let i = 0; i < 6; i++) {
        const sd = i % 2 ? 1 : -1, y = 0.3 + 0.6 * rnd(51, i), d = 0.32 + 0.3 * v;
        const P = toScr(B, [O[0] + sd * d, O[1] + y + 0.12 * v, O[2] + 0.1]), sz = (0.07 + 0.04 * rnd(53, i)) / pxm(P[2]);
        put(`gsp|${i}|${f >> 1}`, P[0], P[1], P[2], sz, sz, 128, 128, (p) => alpha(p, 1 - v * v, () => twinkle(p, 64, 64, 56, "#c8f4ff")));
      }
    }
    void dFleck;
    // THE POKE RING where the finger passes through
    if (f >= 972 && f <= 980) {
      const P = toScr(B, pokeTipAt(id, t)), v = (f - 972) / 8, sz = 0.16 / pxm(P[2]);
      // (QA-B 10) a soft cyan "through" PUFF (twinkles, no ring: the ring read as a crosshair)
      put(`poke|${f}`, P[0], P[1], P[2] - 0.15, sz, sz, 256, 256, (p) => alpha(p, 1 - v, () => { twinkle(p, 128, 128, 40 + 70 * v, "#d8f8ff"); twinkle(p, 70, 170, 20 + 30 * v, "#bff0ff"); twinkle(p, 190, 160, 18 + 26 * v, "#bff0ff"); }));
    }
  }

  // ================= 7 THE STUDIO =================
  if (id === 7) {
    if (f >= 1000 && f <= 1006) {
      const P = toScr(B, paintTip()), v = (f - 1000) / 6, sz = 0.2 / pxm(P[2]);
      put(`dab|${f}`, P[0], P[1], P[2] - 0.1, sz, sz, 512, 512, (p) => dRlPing(p, v, GH_PAL.stripeRed));
    }
    if (f >= 1004 && f <= 1012) {
      const S = head("painter"), v = (f - 1004) / 8, sz = 0.26 / pxm(S[2]);
      put(`proud|${f}`, S[0] + 1.1 * sz, S[1] - 0.6 * sz, S[2] - 0.1, sz, sz, 256, 256, (p) => dRlTing(p, v, 7));
    }
  }

  // ================= 8 FOLLOW =================
  if (id === 8 && f < 1096) {
    const Sg = signAt(id, t), E = endAt(id, t);
    if (Sg && f >= 1041 && f <= 1051) {
      const v = (f - 1041) / 10;
      for (const [dx, dy, s] of [[0.5, -0.24, 1], [-0.46, 0.22, 0.7], [0.44, 0.26, 0.6]] as [number, number, number][]) {
        const Q = toScr(B, [Sg[0] + dx, Sg[1] - dy, Sg[2] + 0.05]), sz = (0.2 * s) / pxm(Q[2]);
        put(`sgs|${dx}|${f - 1041}`, Q[0], Q[1], Q[2] - 0.05, sz, sz, 256, 256, (p) => dRlTing(p, v, dx * 10));
      }
    }
    if (E.thumbs > 0.9 && f >= 1052 && f <= 1058) {
      const Hn = toScr(B, handAt(id, t, "R")), v = (f - 1052) / 6, sz = 0.16 / pxm(Hn[2]);
      put(`glint|${f}`, Hn[0] - 0.05 * sz, Hn[1] - 0.75 * sz, Hn[2] - 0.12, sz, sz, 256, 256, (p) => dRlTing(p, v, 2));
    }
  }
  return out;
};
