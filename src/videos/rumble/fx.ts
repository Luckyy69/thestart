// OWNER: agent c (cast + fx). Every EFFECT card for "Muscle Rumble": camera-facing cards placed in SCREEN space (1440 x 2560 px at a depth
// just in front of their subject), pure functions of (id, t) + story / cast / props state; closed frame ranges only; never over a face (cards
// near a head are pushed clear of it), never in the watermark corner (x < 560, y 170-320 px), two-drawing pairs at most (no strobe).
// On-screen TEXT here is exactly: "RUMBLE" + "Zzz" (the rest of the exhaustive list, "20 / SEC" + "HUM" + "FOLLOW", are props / cast).
//   THE RUMBLE RINGS (THE signature): wobbly orange rings pulsing OUT of the flexed fist + the left ear (frame 0 == 1147: the phase is
//     ringPh(f), period RING_P 37; 1147 = 31 x 37), only the arcs AWAY from his face; THE PAUSE: faint, both ears; from 306 full.
//   1 THE HOOK: the "sound" JOLT ticks round his head (23-31), "plip" twinkles at the ears as the thumbs pop in (121-131), SQUEEZE lines at
//     the fists (172-186), "RUMBLE" (314-397: chunky shaking orange letters beside his trembling forearm, never over the face).
//   2 THE MUSCLE HALL: YANK ticks at the near workers' fists on every heave + a sweat flick (482-547).
//   3 THE HUM LAB: the "Zzz" from THE EAR GUARD (640+), a DING twinkle beside the "20 / SEC" plaque (578-590).
//   4 THE EAR CANAL: THE RUMBLE WAVE (a fat glowing sine ribbon travelling up the canal 726-746), the BOOM ring on the eardrum (746), the
//     follow-up wave train (748-769).
//   5 THE STAGE: strain sweat + shake lines (830-920), HAIR-BLOW speed lines (886-898), the relief puff (924-938), the cricket's chirp notes.
//   6 THE MEME: LIGHTNING bolts + sparkle FOUNTAINS on the pyro (1000 / 1006), music notes flying off every strum, a glow on the neck.
//   7 FOLLOW: twinkles round the sign as it pops (1062-1074), a glint on the thumbs-up (1072-1080), then frame 0's rings (1118-1147).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, MR_PAL, ARM, EAR, STAGE, CRICKET_L, hookAt, fibreAt, humAt, canalAt, stageAt, memeAt, endAt, ringPh, canalPt, EARDRUM_L, ropeGrip, twitchK, ROPE_HALF, STRUM_P } from "./story";
import { headAt, earAt, handAt, forearmAt, signAt, mouthAt } from "./cast";
import { plaqueAt } from "./props";
import { camB, CamB, ndc, fromNdc, visH } from "./fx_cam";
import { P2, rgba, local, alpha, glow, letter, vgrad, rnd, cl01, WHITE, shaky, fxPuff } from "./fx_draw";
import { twinkle, dRlTing, dRlTicks } from "./fx_rl_draw";

const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
type Scr = [number, number, number];
const toScr = (B: CamB, P: V3): Scr => { const [x, y, d] = ndc(B, P); return [(x + 1) * 720, (1 - y) * 1280, d]; };
const WM = { x1: 560, y0: 170, y1: 320 };
const pair = (f: number) => (Math.floor(f / 2) % 2 ? 1 : -1);

// ---------------- drawings (pure functions of quantised params) ----------------
/** THE RUMBLE RINGS (512): three wobbly orange arcs travelling OUT of the centre (ph 0..1 = one RING_P period), only the sector round the
 *  angle cA (canvas radians: 0 = screen-right, -PI/2 = up) +- span/2: they spread AWAY from his face + his arm */
const dRings = (p: Pen, ph: number, a: number, cA: number, span: number) => local(p, -Math.cos(cA) * RING_OFF, -Math.sin(cA) * RING_OFF, 0, () => {
  for (let i = 0; i < 3; i++) {
    const u = (ph + i / 3) % 1, r = 70 + 150 * u, fade = Math.sin(Math.PI * u);
    if (fade < 0.03) continue;
    const pts: P2[] = [];
    for (let j = 0; j <= 30; j++) {
      const an = cA - span / 2 + span * (j / 30), rr = r * (1 + 0.008 * Math.sin(an * 5 + i * 2));   // (QA fix A3 / C3) clean round ripples
      pts.push([256 + Math.cos(an) * rr, 256 + Math.sin(an) * rr]);
    }
    // (hard cut-out card: the arcs FADE by thinning, never by alpha; a = the strength: faint = thin)
    const k = fade * (0.35 + 0.65 * a);
    p.g.lineCap = "round";
    // (QA fix A3 / C3) thin, clean ripples (they read as sound, not as worms)
    p.stroke(pts, (15 - 4 * u) * k, INK); p.stroke(pts, (8.5 - 2 * u) * k, MR_PAL.rumble); p.stroke(pts, 3 * k, MR_PAL.ring);
  }
});
/** how far (canvas px of 512) the ring centre sits from the card centre, opposite the kept sector */
const RING_OFF = 130;
/** a sweat drop (128) */
const dDrop = (p: Pen) => { p.poly([[64, 14], [92, 70], [64, 112], [36, 70]], "#bfe8ff", 7); p.ell(56, 68, 7, 12, rgba(WHITE, 0.85), 0); };
/** the Zzz (512): a big Z + two smaller z's rising up-right, bobbing with ph */
const dZzz = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  const cols = ["#d4e8ff", "#4a86f0"];
  const Zs: [number, number, number][] = [[0.3, 0.76, 230], [0.56, 0.46, 165], [0.78, 0.2, 120]];
  Zs.forEach(([x, y, s], i) => {
    const bob = Math.sin((ph + i * 0.25) * TAU) * 10;
    local(p, x * 512, y * 512 + bob, -0.15 + 0.06 * Math.sin((ph + i * 0.3) * TAU), () => letter(p, i === 0 ? "Z" : "z", 0, 0, s, vgrad(p, -s / 2, s / 2, cols), s * 0.17, s * 0.05));
  });
});
/** speed / shake lines (512 x 256) along +x, v 0..1 */
const dLines = (p: Pen, v: number, seed: number, col: string) => alpha(p, 1 - cl01((v - 0.55) / 0.45), () => {
  for (let i = 0; i < 4; i++) {
    const y = 50 + 156 * (i / 3) + 14 * (rnd(seed, i) - 0.5), L = 140 + 160 * rnd(seed + 1, i), x1 = 480 - 80 * rnd(seed + 2, i) - 50 * v, x0 = x1 - L;
    p.g.lineCap = "round"; p.stroke([[x0, y], [x1, y]], 20, INK); p.stroke([[x0, y], [x1, y]], 10, col);
  }
});
/** a music note (256): an eighth note (or two beamed), col fill */
const dNote = (p: Pen, col: string, two: boolean) => {
  const head = (x: number, y: number) => local(p, x, y, -0.4, () => p.ell(0, 0, 34, 25, col, 9));
  if (!two) {
    p.stroke([[150, 180], [150, 50]], 22, INK); p.stroke([[150, 180], [150, 50]], 9, col);
    p.stroke([[150, 50], [200, 92], [196, 130]], 20, INK); p.stroke([[150, 50], [200, 92], [196, 130]], 8, col);
    head(122, 186);
  } else {
    p.poly([[96, 60], [196, 40], [196, 66], [96, 86]], INK, 0); p.poly([[100, 64], [192, 46], [192, 60], [100, 80]], col, 0);
    for (const [x, y] of [[100, 70], [192, 50]]) { p.stroke([[x, y], [x, y + 130]], 22, INK); p.stroke([[x, y], [x, y + 130]], 9, col); }
    head(74, 200); head(166, 182);
  }
};
/** THE RUMBLE WAVE (512 x 256): a fat glowing orange sine ribbon along +x, a = alpha, ph = travel phase */
const dWave = (p: Pen, a: number, ph: number, amp: number) => alpha(p, a, () => {
  const pts: P2[] = [];
  for (let i = 0; i <= 48; i++) { const u = i / 48, env = Math.sin(Math.PI * u) ** 0.7; pts.push([16 + 480 * u, 128 + amp * env * Math.sin(u * TAU * 2.5 - ph * TAU)]); }
  for (let i = 0; i <= 6; i++) glow(p, 40 + 72 * i, 128, 90, MR_PAL.rumble, 0.35);
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, 44, rgba(INK, 0.75)); p.stroke(pts, 30, MR_PAL.rumble); p.stroke(pts, 12, MR_PAL.rumbleHi); p.stroke(pts, 4, WHITE);
});
/** the BOOM ring (512): a fat ring flashing out + radiating ticks (v 0..1) */
const dBoom = (p: Pen, v: number) => {
  const r = 60 + 180 * (1 - (1 - v) * (1 - v)), a = 1 - cl01((v - 0.4) / 0.6);
  alpha(p, a, () => {
    glow(p, 256, 256, r * 1.1, MR_PAL.rumbleHi, 0.5);
    p.arc(256, 256, r, r, 0, 360, 30, INK); p.arc(256, 256, r, r, 0, 360, 18, MR_PAL.rumble); p.arc(256, 256, r, r, 0, 360, 6, MR_PAL.ring);
  });
  dRlTicks(p, v, 10, MR_PAL.rumbleHi, 150, 9);
};
/** a LIGHTNING bolt (256 x 512): a jagged rumble-orange bolt with a white core + glow (s = seed, k = alpha) */
const dBolt = (p: Pen, s: number, k: number) => alpha(p, k, () => {
  // (QA-B fix 15) a CLEAR bolt: a fat zigzag that narrows to a point, a white-hot core (never a thin outline that reads as a limb)
  const pts: P2[] = [];
  for (let i = 0; i <= 5; i++) pts.push([128 + (i % 2 ? 1 : -1) * (34 + 30 * rnd(s, i)) * (i === 0 ? 0.2 : 1), 20 + 440 * (i / 5)]);
  pts.push([128 + 10, 500]);
  glow(p, 128, 256, 220, MR_PAL.rumbleHi, 0.55);
  p.g.lineJoin = "miter";
  p.stroke(pts, 54, INK); p.stroke(pts, 38, MR_PAL.rumble); p.stroke(pts, 22, MR_PAL.rumbleHi); p.stroke(pts, 10, "#ffffff");
});
/** a sparkle FOUNTAIN (512): sparks shooting UP + falling (v 0..1) */
const dFount = (p: Pen, v: number, seed: number) => alpha(p, 1 - cl01((v - 0.6) / 0.4), () => {
  // (QA-B fix 14) a roaring GERB: a hot flash at the can, a dense column of warm streaking sparks (each a short bright trail) + twinkles
  glow(p, 256, 490, 150 * (1 - 0.6 * v), MR_PAL.rumbleHi, 0.85);
  glow(p, 256, 330, 120 * (1 - v), MR_PAL.rumble, 0.35);
  p.g.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const an = -Math.PI / 2 + 0.5 * (rnd(seed, i) - 0.5), sp = 380 + 110 * rnd(seed + 1, i), w = Math.sqrt(cl01(v * 1.5 - 0.15 * rnd(seed + 3, i))), d = sp * w;
    if (w <= 0) continue;
    const x = 256 + Math.cos(an) * d, y = 495 + Math.sin(an) * d + 120 * w * w, tl = 0.2;
    const x0 = 256 + Math.cos(an) * d * (1 - tl), y0 = 495 + Math.sin(an) * d * (1 - tl) + 120 * (w * (1 - tl)) ** 2;
    p.stroke([[x0, y0], [x, y]], 9, rgba(MR_PAL.rumble, 0.85)); p.stroke([[x0, y0], [x, y]], 4, "#fff6d8");
    if (i % 3 === 0) twinkle(p, x, y, 16 + 12 * rnd(seed + 2, i), i % 2 ? MR_PAL.rumbleHi : WHITE);
  }
});

// ---------------- fxAt ----------------
export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS);
  const B = camB(id, f);
  const pxm = (d: number) => visH(B, d) / 2560;
  // the heads on screen this frame (cards near them are pushed clear)
  const heads: Scr[] = [];
  /** a card at screen px (x, y), depth d, size w x h px; cw x ch canvas */
  const put = (key: string, x: number, y: number, d: number, w: number, h: number, cw: number, ch: number, draw: (p: Pen) => void, o: { rot?: number; soft?: boolean; fit?: boolean } = {}) => {
    if (w < 2 || h < 2 || d <= 0.05) return;
    // fit: a big centred card SHRINKS (about its centre) until it clears the watermark corner (never a pop: the size is a smooth function)
    if (o.fit && x - w / 2 < WM.x1 && y + h / 2 > WM.y0 && y - h / 2 < WM.y1) {
      const k = Math.max(0, Math.max(2 * (x - WM.x1) / w, y > WM.y1 ? 2 * (y - WM.y1) / h : 2 * (WM.y0 - y) / h));
      w *= k * 0.98; h *= k * 0.98;
      if (w < 40) return;
    }
    if (x - w / 2 < WM.x1 && y + h / 2 > WM.y0 && y - h / 2 < WM.y1) return;
    const W = fromNdc(B, x / 720 - 1, 1 - y / 1280, d), m = pxm(d);
    // (1 + 7: the open golden sky has no depth behind a see-through card: the sky pass paints over it) -> hard cut-out ink cards there
    out.push({ key, cw, ch, draw, x: W[0], y: W[1], z: W[2], w: w * m, h: h * m, rot: o.rot, soft: o.soft ?? !(id === 1 || id === 7) });
  };
  const head = (who: "bean" | "guard" = "bean"): Scr => toScr(B, headAt(id, t, who));
  const headR = (S: Scr, m = 0.25) => m / pxm(S[2]);
  /** a box (centre x, y, size w x h) moved clear of every head + inside the frame (+ below the watermark band) */
  const clear = (x: number, y: number, w: number, h: number): [number, number] => {
    let X = Math.min(1440 - 24 - w / 2, Math.max(24 + w / 2, x)), Y = Math.min(2560 - 24 - h / 2, Math.max(24 + h / 2, y));
    for (const H of heads) {
      const r = headR(H) * 1.12, dx = Math.max(Math.abs(X - H[0]) - w / 2, 0), dy = Math.max(Math.abs(Y - H[1]) - h / 2, 0);
      if (Math.hypot(dx, dy) < r) {
        // push it to the side it already leans to (sideways first, else up)
        const sx = X >= H[0] ? 1 : -1, nx = H[0] + sx * (r + w / 2 + 8);
        if (nx - w / 2 >= 24 && nx + w / 2 <= 1416) X = nx; else Y = H[1] - r - h / 2 - 8;
      }
    }
    if (X - w / 2 < WM.x1 && Y + h / 2 > WM.y0 && Y - h / 2 < WM.y1) Y = WM.y1 + 8 + h / 2;
    return [X, Y];
  };
  /** the rumble rings out of world point P (size in metres; cA, span: the sector kept), alpha a */
  const rings = (key: string, P: V3, mSize: number, a: number, cA: number, span = 2.1) => {
    if (a < 0.01) return;
    const S = toScr(B, P), sz = mSize / pxm(S[2]), ph = Math.round(ringPh(f) * 37) / 37, aq = Math.round(a * 20) / 20, o = (RING_OFF / 512) * sz;
    put(`rings|${key}|${ph}|${aq}|${cA}`, S[0] + Math.cos(cA) * o, S[1] + Math.sin(cA) * o, S[2] - 0.35, sz, sz, 512, 512, (p) => dRings(p, ph, aq, cA, span));
  };
  const tick = (key: string, P: V3, v: number, mSize: number, skip?: (an: number) => boolean, col = WHITE, n = 8) => {
    const S = toScr(B, P), sz = mSize / pxm(S[2]), vq = Math.round(v * 12) / 12;
    put(`tick|${key}|${vq}`, S[0], S[1], S[2] - 0.08, sz, sz, 512, 512, (p) => dRlTicks(p, vq, n, col, 150, 5, false, skip));
  };
  const ting = (key: string, x: number, y: number, d: number, sz: number, v: number, seed = 1) => {
    if (v < 0 || v > 1) return;
    const vq = Math.round(v * 12) / 12;
    put(`ting|${key}|${vq}`, x, y, d, sz, sz, 256, 256, (p) => dRlTing(p, vq, seed));
  };
  void cam;

  // ================= 1 THE HOOK + 7 THE LOOP (frame 0 == 1147) =================
  if (id === 1 || id === 7) {
    const Hd = head(); heads.push(Hd);
    const r = headR(Hd);
    let kFist = 0, kEars = 0;
    if (id === 1) { const Hk = hookAt(1, t); kFist = f < 101 ? Hk.ring : 0; kEars = f >= 101 ? Math.min(1, 1.5 * Hk.hum) : 0; }
    else kFist = endAt(7, t).ring;
    // frame 0 (== 1147): out of the flexed fist by his ear, spreading UP + right (away from his face + his forearm); THE PAUSE (faint) +
    // THE RUMBLE: out of both thumbs-in-ears fists, spreading outward
    // (QA fix A3) frame 0: the ripples come OFF THE HUMMING FOREARM, spreading to screen-right (away from his face)
    rings("fistL", forearmAt(id, t, 0.5), 0.54, kFist, -0.12, 1.7);
    if (kEars > 0.01) { rings("earL", handAt(id, t, "L"), 0.4, kEars, -0.85, 1.4); rings("earR", handAt(id, t, "R"), 0.4, kEars, -Math.PI + 0.85, 1.4); }
    if (id === 1) {
      const Hk = hookAt(1, t);
      // "sound" (25): the jolt ticks round his head (not below it: his hands)
      if (f >= 23 && f <= 31) put(`jolt|${f}`, Hd[0], Hd[1] - 0.1 * r, Hd[2] - 0.3, 3.3 * r, 3.3 * r, 512, 512, (p) => dRlTicks(p, (f - 23) / 8, 9, WHITE, 160, 11, false, (an) => Math.sin(an) > 0.1 || (Math.cos(an) > 0.55 && Math.sin(an) > -0.6)));
      // the "plip" as each thumb pops in (121-131): a twinkle just OUTSIDE each ear
      if (f >= 121 && f <= 131) for (const sd of ["L", "R"] as const) {
        const E = toScr(B, earAt(id, t, sd)), dir = sd === "L" ? 1 : -1;
        ting(`plip${sd}`, E[0] + dir * 0.55 * r, E[1] - 0.5 * r, E[2] - 0.2, 0.75 * r, (f - 121) / 10, sd === "L" ? 2 : 5);
      }
      // the squeeze (176): little shake ticks round each fist (only the ones away from his head)
      if (f >= 172 && f <= 186) for (const sd of ["L", "R"] as const) {
        const dir = sd === "L" ? 1 : -1;
        tick(`sq${sd}`, handAt(id, t, sd), (f - 172) / 14, 0.3, (an) => Math.cos(an) * dir < -0.1, WHITE, 7);
      }
      // "RUMBLE" (314-397): chunky SHAKING orange letters beside his trembling forearm, never over the face, never top-left
      if (Hk.label > 0.01) {
        const Fa = toScr(B, forearmAt(id, t, 0.6)), w = 820, h = 385, k = Hk.label;
        const [x, y] = clear(Fa[0] + 0.15 * r, Fa[1] - 0.55 * r, w, h);
        const ph = f % 4 < 2 ? 0 : 1, kq = Math.round(k * 20) / 20;
        put(`rumble|${ph}|${kq}`, x, y, Fa[2] - 0.25, w * kq, h * kq, 1024, 480, (p) => shaky(p, "RUMBLE", 1024, 480, 230, ph * 1.7, 10, ["#ffe27a", MR_PAL.rumble, MR_PAL.rumbleDk], 36, 12, 0.86));
      }
    } else {
      const E = endAt(7, t);
      // the sign pop (1062-1074): twinkles round the board
      const Sg = signAt(7, t);
      if (Sg && f >= 1062 && f <= 1076) {
        const S = toScr(B, Sg), w = 0.6 / pxm(S[2]);
        // (QA-B fix 23) on the board's OUTER (right + top) edge: never over the thumbs-up hand or his cheek
        for (const [dx, dy, sd] of [[0.1, -0.68, 1], [0.66, -0.4, 2], [0.62, 0.48, 3]] as [number, number, number][])
          ting(`sign${sd}`, S[0] + dx * w, S[1] + dy * w * 0.6, S[2] - 0.15, 0.32 * w, (f - 1062 - sd) / 10, sd);
      }
      // (QA-B fix 8) the fling's SWOOSH: speed lines trailing the spinning sign (1109-1113)
      if (Sg && f >= 1109 && f <= 1113) {
        const S1 = toScr(B, Sg), S0p = signAt(7, (f - 1) / FPS), S0 = S0p ? toScr(B, S0p) : S1, an = Math.atan2(S1[1] - S0[1], S1[0] - S0[0]), w = 0.7 / pxm(S1[2]);
        put(`swoosh|${f}`, S1[0] - Math.cos(an) * 0.55 * w, S1[1] - Math.sin(an) * 0.55 * w, S1[2] - 0.1, 0.9 * w, 0.4 * w, 512, 256, (p) => dLines(p, (f - 1109) / 5, 31, "#fff6e0"), { rot: an });
      }
      // the thumbs-up glint (1072-1080)
      if (E.thumbs > 0.5 && f >= 1072 && f <= 1080) {
        const Hn = toScr(B, handAt(7, t, "R"));
        ting("thumb", Hn[0] - 0.25 * r, Hn[1] - 0.55 * r, Hn[2] - 0.15, 0.7 * r, (f - 1072) / 8, 7);
      }
    }
  }

  // ================= 2 THE MUSCLE HALL: yank ticks + sweat on the near workers =================
  if (id === 2 && fibreAt(2, t).twitch > 0.01) {
    for (let col = -ROPE_HALF; col <= ROPE_HALF; col++) for (let k = 0; k < 2; k++) {
      // a heave starts: its first 5 frames
      let s0 = -1;
      for (let j = 0; j < 6; j++) if (twitchK(col, k, f - j) > 0.05 && twitchK(col, k, f - j - 1) <= 0.05) { s0 = j; break; }
      if (s0 < 0) continue;
      const Gw = at(ARM, ...ropeGrip(col, k, f)), G = toScr(B, Gw);
      if (G[2] < 0.6 || G[0] < 40 || G[0] > 1400 || G[1] < 330 || G[1] > 2520) continue;
      const v = s0 / 5;
      tick(`yank${col}|${k}`, Gw, v, 0.16, (an) => Math.cos(an) > 0.3, "#fff4c8", 6);
      // a sweat flick off his head (screen-right of the hard hat)
      const Gq = ropeGrip(col, k, f), Hs = toScr(B, at(ARM, Gq[0], 0.42, Gq[2])), hr = 0.07 / pxm(Hs[2]);   // (QA fix A1) the worker stands ON his rope
      put(`ydrop|${Math.round(v * 5)}`, Hs[0] + hr * (1.1 + 0.6 * v), Hs[1] - hr * (0.4 - 0.9 * v), Hs[2] - 0.05, 0.6 * hr, 0.6 * hr, 128, 128, (p) => alpha(p, 1 - v * 0.6, () => dDrop(p)));
    }
  }

  // ================= 3 THE HUM LAB: the Zzz + the plaque ding =================
  if (id === 3) {
    const Hm = humAt(3, t);
    const G = head("guard"); heads.push(G);
    if (Hm.zzz > 0.01) {
      const hr = headR(G, 0.17), sz = Math.min(560, Math.max(400, 1.7 * hr)), ph = Math.round(((f % 60) / 60) * 30) / 30;
      // ANCHORED above his cap, rising up-right; the big "Z" >= 6 % of the frame; clamped in the frame + below the watermark band
      let x = G[0] - 0.1 * sz + 0.5 * hr, y = G[1] - 1.7 * hr - 0.32 * sz;
      x = Math.min(1440 - 24 - sz / 2, Math.max(24 + sz / 2, x));
      y = Math.max((x - sz / 2 < WM.x1 ? WM.y1 + 24 : 24) + sz / 2, y);
      const a = Math.round(Hm.zzz * 10) / 10;
      put(`zzz|${ph}|${a}`, x, y, G[2] - 0.1, sz, sz, 512, 512, (p) => dZzz(p, a, ph));
    }
    if (f >= 578 && f <= 592) {
      const Pq = plaqueAt(3, t), S = toScr(B, Pq.C), w = Pq.w / pxm(S[2]), h = Pq.h / pxm(S[2]);
      // beside the plaque (its two outer corners), never over "20 / SEC"
      ting("pq1", S[0] + 0.62 * w, S[1] - 0.55 * h, S[2] - 0.1, 0.3 * w, (f - 578) / 12, 3);
      ting("pq2", S[0] - 0.62 * w, S[1] + 0.5 * h, S[2] - 0.1, 0.22 * w, (f - 580) / 12, 6);
    }
  }

  // ================= 4 THE EAR CANAL: the wave, the boom, the train =================
  if (id === 4) {
    const K = canalAt(4, t);
    const ribbon = (key: string, u: number, len: number, a: number, amp: number) => {
      const u0 = Math.max(0, u - len), P0 = toScr(B, at(EAR, ...canalPt(u0))), P1 = toScr(B, at(EAR, ...canalPt(u)));
      const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
      if (L < 20) return;
      const uq = Math.round(u * 40) / 40, ph = (f % 8) / 8, aq = Math.round(a * 10) / 10;
      put(`wave|${key}|${uq}|${Math.round(ph * 8)}|${aq}`, (P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2, (P0[2] + P1[2]) / 2 - 0.3, L * 1.1, L * 0.55, 512, 256, (p) => dWave(p, aq, ph, amp), { rot: -Math.atan2(P1[1] - P0[1], P1[0] - P0[0]) });
    };
    if (f >= 726 && f <= 748) ribbon("main", 0.25 + 0.75 * K.wave, 0.34, 1 - cl01((f - 746) / 3), 70);
    if (f >= 744 && f <= 758) {
      const D = toScr(B, at(EAR, ...EARDRUM_L)), sz = 1.5 / pxm(D[2]);
      put(`boom|${f}`, D[0], D[1], D[2] - 0.35, sz, sz, 512, 512, (p) => dBoom(p, (f - 744) / 14), { fit: true });
    }
    if (K.train > 0.01 && f <= 769) for (let j = 0; j < 2; j++) {
      const u = (((f - 748) / 18 + j * 0.5) % 1), a = Math.sin(Math.PI * u) * K.train * 0.85;
      if (a > 0.05) ribbon(`train${j}`, 0.3 + 0.7 * u, 0.2, a, 40);
    }
  }

  // ================= 5 THE STAGE =================
  if (id === 5) {
    const S5 = stageAt(5, t);
    const Hd = head(); heads.push(Hd);
    const r = headR(Hd);
    // the strain: sweat drops flying off his temples (alternating sides) + shake lines at the fists
    if (f >= 830 && f <= 920 && S5.squeeze > 0.3) {
      const u = (f % 10) / 10, sd = Math.floor(f / 10) % 2 ? 1 : -1;
      put(`sdrop|${Math.round(u * 5)}|${sd}`, Hd[0] + sd * r * (1.05 + 0.4 * u), Hd[1] - r * (0.55 - 0.8 * u * u), Hd[2] - 0.1, 0.3 * r, 0.3 * r, 128, 128, (p) => alpha(p, 1 - u * 0.5, () => dDrop(p)));
      for (const s of ["L", "R"] as const) {
        const dir = s === "L" ? 1 : -1, H = toScr(B, handAt(5, t, s)), ph = pair(f) > 0 ? 1 : 0, sq = Math.round(S5.squeeze * 4) / 4;
        put(`shk|${s}|${ph}|${sq}`, H[0] + dir * 0.6 * r, H[1], H[2] - 0.1, 0.6 * r, 0.3 * r, 512, 256, (p) => alpha(p, sq, () => dLines(p, ph * 0.2, 4 + ph, WHITE)), { rot: dir > 0 ? 0 : Math.PI });
      }
    }
    // "louder" (887): the hair-blow speed lines streaming back off both sides of his head
    // (QA-B fix 16) BIG wind lines (longer, ~2x) streaming back off both sides + over the top of his head
    if (f >= 886 && f <= 902) {
      const v = (f - 886) / 16;
      for (const sd of [-1, 1]) put(`blow|${sd}|${f}`, Hd[0] + sd * 1.75 * r, Hd[1] - 0.5 * r, Hd[2] - 0.1, 1.9 * r, 0.8 * r, 512, 256, (p) => dLines(p, v, 7 + sd, "#fff6e0"), { rot: sd > 0 ? -0.3 : Math.PI + 0.3 });
    }
    // the relief puff (924-938): a little cloud out of his mouth, beside his face (never over it)
    // (QA-B fix 12) the puff blows out of his mouth to screen-left at mouth height on "go" (928), once both open hands have dropped below
    // his shoulders (never on a hand), drifting out + up, never over the face
    if (f >= 928 && f <= 942) {
      const v = (f - 928) / 14, M = toScr(B, mouthAt(5, t)), sz = 0.7 * r * (0.55 + 0.45 * v);
      put(`puff|${f}`, M[0] - (1.25 + 0.45 * v) * r, M[1] - 0.05 * r - 0.3 * r * v, M[2] - 0.15, sz, sz * 0.8, 512, 512, (p) => fxPuff(p, 1 - v * v, 5));
    }
    // the cricket's chirp notes (965 + 983): two little notes popping up off it
    for (const [f0, s] of [[965, 1], [983, 2]] as [number, number][]) if (f >= f0 && f <= f0 + 12) {
      const v = (f - f0) / 12, C = toScr(B, at(STAGE, CRICKET_L[0], CRICKET_L[1] + 0.18, CRICKET_L[2])), sz = 0.2 / pxm(C[2]);
      for (let j = 0; j < 2; j++) {
        const vj = cl01(v * 1.3 - 0.25 * j), a = 1 - cl01((vj - 0.6) / 0.4), vq = Math.round(vj * 12) / 12;
        if (vj <= 0) continue;
        const k = 0.7 + 0.3 * sm(vq * 3);
        put(`chirp|${s}|${j}|${vq}`, C[0] + sz * (0.3 + 0.6 * j + 0.3 * vq), C[1] - sz * (0.6 + 1.6 * vq), C[2] - 0.05, sz * k, sz * k, 256, 256,
          (p) => alpha(p, a, () => local(p, 128, 128, (j ? 0.25 : -0.2), () => local(p, -128, -128, 0, () => dNote(p, "#c8ff9a", j === 1)))));
      }
    }
  }

  // ================= 6 THE MEME =================
  if (id === 6) {
    const M = memeAt(6, t);
    const Hd = head(); heads.push(Hd);
    const r = headR(Hd);
    // a warm glow on the guitar neck (behind the strings)
    const N = toScr(B, forearmAt(6, t, 0.5)), gq = Math.round((0.5 + 0.5 * (1 - M.strum)) * 10) / 10;
    if (f >= 1000) put(`neckglow|${gq}`, N[0], N[1], N[2] + 0.02, 1.6 * r, 1.6 * r, 256, 256, (p) => glow(p, 128, 128, 126, MR_PAL.rumble, 0.5 * gq));
    // PYRO (QA-B fix 14 / 15): rumble LIGHTNING in the sky ABOVE the guitar neck (screen-right, a clear bolt, white-hot core) on 1000 + 1006,
    // and two big warm spark FOUNTAINS (gerbs) roaring up from the floor at both frame edges on every strum (overlapping bursts: never dark)
    for (const [f0, j] of [[1000, 0], [1006, 1]] as [number, number][]) if (f >= f0 && f <= f0 + 14) {
      const v = (f - f0) / 14, kb = Math.round((1 - cl01((v - 0.3) / 0.7)) * 6) / 6, pf = pair(f) > 0 ? 1 : 0;
      if (kb > 0) put(`bolt|${j}|${kb}|${pf}`, j ? 1210 : 1020, j ? 640 : 520, N[2] + 1.0, j ? 300 : 260, j ? 820 : 700, 256, 512, (p) => dBolt(p, f0 + pf, kb), { rot: j ? -0.18 : 0.22 });
    }
    if (f >= 1000) for (const sd of [-1, 1]) for (let n = Math.floor((f - 1000) / STRUM_P) - 1; n <= Math.floor((f - 1000) / STRUM_P); n++) {
      if (n < 0) continue;
      const f0 = 1000 + n * STRUM_P, v = (f - f0) / 14;
      if (v < 0 || v > 1) continue;
      put(`fount|${sd}|${n % 3}|${f - f0}`, 720 + sd * 590, 1330, N[2] - 1.3, 640, 1660, 512, 512, (p) => dFount(p, v, 7 + (n % 3) * 5 + (sd > 0 ? 2 : 0)));
    }
    // the STRUM SMEAR: speed lines trailing the strumming hand on each down-stroke (2-4 frames after the snap)
    if (f >= 1000) {
      const u = ((f - 1000) % STRUM_P);
      if (u >= 1 && u <= 3) {
        const H1 = toScr(B, handAt(6, t, "R")), H0 = toScr(B, handAt(6, (f - 1) / FPS, "R")), an = Math.atan2(H1[1] - H0[1], H1[0] - H0[0]);
        put(`smear|${u}`, H1[0] - Math.cos(an) * 0.75 * r, H1[1] - Math.sin(an) * 0.75 * r, H1[2] - 0.12, 1.3 * r, 0.6 * r, 512, 256, (p) => dLines(p, (u - 1) / 3, 21 + u, "#fff2c0"), { rot: an });
      }
    }
    // music notes flying off every strum (up + out, never over the face)
    if (f >= 1000) {
      const u = ((f - 1000) % STRUM_P) / STRUM_P, n = Math.floor((f - 1000) / STRUM_P);
      const Hs = toScr(B, handAt(6, t, "R")), sz = 0.55 * r;
      for (let j = 0; j < 2; j++) {
        const sd = (n + j) % 2 ? 1 : -1, x0 = Hs[0] + sd * (0.4 + 1.4 * u) * r, y0 = Hs[1] - (0.3 + 1.2 * u) * r;
        const [x, y] = clear(x0, y0, sz, sz);
        const ci = (n + j) % 3, col = [MR_PAL.rumbleHi, MR_PAL.rockCyan, MR_PAL.rockPink][ci], uq = Math.round(u * 7);
        put(`mnote|${ci}|${j}|${uq}|${sd}`, x, y, Hs[2] - 0.1, sz, sz, 256, 256, (p) => alpha(p, 1 - (uq / 7) * 0.7, () => local(p, 128, 128, sd * 0.25, () => local(p, -128, -128, 0, () => dNote(p, col, j === 1)))));
      }
    }
  }
  return out;
};
