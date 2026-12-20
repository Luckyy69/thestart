// OWNER: agent c (cast + fx). Every EFFECT card for "Slowtime" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, mouthPt, headScr):
//   THE BALL (ballAt): ONE big round soft ball (red + white halves, a round shine; ONE round shape, never held at the belly): in PAL's flat palm
//     (where 0), flying (1: spinning on ballAt.spin, slowed in the slow-mo), in THE BUSH (2: half hidden, a little bounce on the bonk), resting
//     on the grass at PAL's feet (3, shot 4). THE HOOK: crawling past BEAN's cheek, zipping off at THE SNAP 44-48.
//   THE MOTION PUFFS (ballAt.trail): round soft white puffs left behind the ball, HANGING + stretched apart in the slow-mo (never streaks).
//   THE CLOCK FACE (clockAt, clockPt): a round cream clock face behind BEAN's head (no numerals: round dots at the hours), the big hand
//     crawling (turn), a slow tick nudge (tick); swells in with the slow-mo, pops out at THE SNAP / THE DUCK.
//   THE HANGING PETALS + LEAVES (petalsAt): small round petals + round leaves almost frozen in the air, turning slowly (slowPh drift).
//   THE LEAF PUFFS (THE BONK, ballAt.bonk at BONK_F 241): round green leaf puffs + a few round leaves popping out of THE BUSH (bushPt(0)).
//   THE SNAP WHOOSH (hook 44-48 / the duck 229-233): a round whoosh puff where the ball zips off (round puffs only, never speed lines).
//   THE MIND-BLOWN SPARKLES (mindBlownAt.sparkle, 642-668): round sparkle puffs + round twinkles popping round BEAN's head (never over his face).
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face (the ball may pass in front of BEAN's cheek in the hook + the crawl:
// never over his eyes); nothing tube- or stick-shaped.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, SL_PAL, BALL_R, BALL_HAND, ballAt, clockAt, clockPt, petalsAt, mindBlownAt, bushPt, beanHeadPt, inShot, slowmoAt, slowPh, shotAt, wrapF,
  hookSide, integ, k1, wob, ballFacePt, BONK_F, TOTAL, BUSHES, palPopAt,
} from "./story";
import { headScr, headAt, handAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = SL_PAL;
let OFF: HTMLCanvasElement | null = null;
/** draw fn at full opacity on an offscreen copy, then composite it with alpha a (a fading cloud never shows its inner ink rims) */
const withAlpha = (g: G, a: number, fn: (h: G) => void) => {
  if (a >= 0.99) { fn(g); return; }
  const W = g.canvas.width, H = g.canvas.height;
  if (!OFF) OFF = document.createElement("canvas");
  if (OFF.width !== W || OFF.height !== H) { OFF.width = W; OFF.height = H; }
  const h = OFF.getContext("2d") as G;
  h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, W, H); h.setTransform(g.getTransform());
  fn(h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = cl(a); g.drawImage(OFF, 0, 0); g.restore();
};
const cloud = (g0: G, puffs: [number, number, number][], fill: string, hi: string, lw: number, a = 1, shade = "#e2d8ef") => {
  if (a < 0.02 || !puffs.length) return;
  if (a < 0.99) { withAlpha(g0, a, (h) => cloud(h, puffs, fill, hi, lw, 1, shade)); return; }
  const g = g0;
  g.save();
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = shade; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.06, y - r * 0.12, r * 0.92, r * 0.84, 0, 0, TAU); g.fill(); }
  g.fillStyle = hi; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.42, r * 0.34, r * 0.2, -0.4, 0, TAU); g.fill(); }
  g.restore();
};

const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const hsh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

// ================= THE BALL'S PATHS (agent c; drawn here, mirrored for the lead) =================
/** (agent c: replaces story HOOK_BALL for the DRAWING) THE HOOK CRAWL, in frame from frame 0: the ball drifts in from the screen-right edge
 *  (w -16 = 746), is already CLOSE beside his screen-right cheek at frame 0 (scroll-stopper), crawls a few cm by THE SNAP 44, then ZIPS past
 *  BEHIND his ear (44-48, behind the body card) and is gone. Keyed on the slow-time clock (integ of slowmoAt.rate) so it crawls in the slow-mo. */
export const HOOK_PTS: V3[] = [[0.74, 1.37, 1.42], [0.37, 1.36, 1.18], [0.31, 1.35, 1.12], [0.1, 1.41, 0.74], [-0.8, 1.45, 0.42]];
const hookRate = (g: number) => slowmoAt((g < 0 ? g + TOTAL : g) / FPS).rate;
const hookD0 = integ(hookRate, -16, 0), hookD1 = integ(hookRate, -16, 44);
export const hookBallAt = (w: number): { on: number; p: V3; spin: number } | null => {
  if (w < -16 || w >= 48) return null;
  let p: V3;
  if (w < 44) {
    const d = integ(hookRate, -16, w);
    p = d < hookD0 ? lerp3(HOOK_PTS[0], HOOK_PTS[1], 1 - (1 - d / hookD0) ** 2) : lerp3(HOOK_PTS[1], HOOK_PTS[2], (d - hookD0) / (hookD1 - hookD0));
  } else {
    const u = (w - 44) / 4;
    p = u < 0.5 ? lerp3(HOOK_PTS[2], HOOK_PTS[3], u * 2) : lerp3(HOOK_PTS[3], HOOK_PTS[4], (u - 0.5) * 2);
  }
  const spin = 0.9 * integ(hookRate, -16, Math.min(w, 44)) * 0.1 + (w > 44 ? (w - 44) * 0.6 : 0);
  return { on: Math.min(1, (w + 16) / 3, (48 - w) / 1.5), p, spin };
};
/** the nestle point in THE BUSH (half in its front-top surface, so it reads as stuck in the leaves, never swallowed whole) */
const nestPt = (): V3 => { const b = bushPt(0), r = BUSHES[0][2]; return [b[0] + 0.1 * r, b[1] + 0.42 * r, b[2] + 0.74 * r]; };
/** PAL's palm top (the ball resting ON the open flat palm) */
const palmBall = (id: number, t: number): V3 => add3(handAt(id, t, "R", "pal"), [0.0, BALL_R + 0.015, 0]);
/** THE BALL as drawn: [centre, opacity, spin, size k, mode] (mode 0 palm, 1 flying, 2 bush, 3 grass) */
type BallD = { p: V3; on: number; spin: number; sc: number; where: number; v: V3 };
const ballD = (id: number, t: number): BallD | null => {
  const f = t * FPS;
  if (id === 1 && f >= 48) {
    // (story ballAt's hook branch returns "off" for shot 1 >= 48, so its palm branch is never reached: drawn here) THE BALL pops onto PAL's
    // palm once his hand is up (50-55)
    const sc = palPopAt(t);
    return sc < 0.02 ? null : { p: palmBall(id, t), on: 1, spin: 0, sc, where: 0, v: [0, 0, 0] };
  }
  if (hookSide(f)) {
    const h = hookBallAt(wrapF(f)), h0 = hookBallAt(wrapF(f) - 1);
    if (!h) return null;
    return { p: h.p, on: h.on, spin: h.spin, sc: 1, where: 1, v: h0 ? [h.p[0] - h0.p[0], h.p[1] - h0.p[1], h.p[2] - h0.p[2]] : [-0.02, 0, -0.01] };
  }
  const B = ballAt(t);
  if (B.on < 0.02) return null;
  if (B.where === 0) {
    // ON the palm: shot 1 pops onto the palm once his hand is up (50-54), shot 2 rides the wind dip
    const sc = id === 1 ? palPopAt(t) : 1;
    if (sc < 0.02) return null;
    return { p: palmBall(id, t), on: 1, spin: 0, sc, where: 0, v: [0, 0, 0] };
  }
  if (B.where === 1) {
    // the flight: story's path, but (a) leaving from where the palm really was at 112 (a 6-frame blend), (b) after his face it heads for the
    // NEST in the bush's front (never through the bush's middle)
    let p = B.p;
    if (B.u > 1) { const Fc = ballFacePt(), N = nestPt(), v = (B.u - 1) / 0.6, a = 0.3 * Math.sin(Math.PI * Math.min(1, v * 1.4)); p = lerp3(Fc, N, v); p = [p[0], p[1] + a * (1 - v), p[2]]; }
    if (id === 2 && f < 118) { const d = palmBall(id, 111.9 / FPS), k = 1 - sm((f - 112) / 6); p = add3(p, [(d[0] - BALL_HAND[0]) * k, (d[1] - BALL_HAND[1]) * k, (d[2] - BALL_HAND[2]) * k]); }
    const B0 = ballAt(t - 1 / FPS);
    return { p, on: 1, spin: B.spin, sc: 1, where: 1, v: [B.p[0] - B0.p[0], B.p[1] - B0.p[1], B.p[2] - B0.p[2]] };
  }
  if (B.where === 2) {
    // stuck in THE BUSH: a soft little bounce on the bonk, then still
    const a = f - BONK_F, bob = a < 0 ? 0 : 0.05 * Math.exp(-a / 5) * Math.abs(Math.sin(a * 0.7));
    return { p: add3(nestPt(), [0, bob, 0]), on: 1, spin: 0.3, sc: 1, where: 2, v: [0, 0, 0] };
  }
  // (cam pass) story's rest point rolls off WITH PAL on his exit 734-746 (ballAt.p / spin)
  return { p: B.p, on: B.on, spin: 0.6 + B.spin, sc: 1, where: 3, v: [0, 0, 0] };
};

// ================= DRAWINGS (canvas units, ink outlines) =================
/** THE BALL (canvas 512): ONE soft round beach ball: alternating red + white GORES (curved segments) round a slightly tilted axis, a soft
 *  shade on the lower right, a round shine top-left, a thick ink outline. spin rolls the gores. */
const ballDraw = (g: G, spin: number) => {
  const R = 214;
  g.save(); g.translate(256, 256);
  g.beginPath(); g.arc(0, 0, R + 8, 0, TAU); g.fillStyle = INK; g.fill();
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip();
  g.fillStyle = P.ballWhite; g.fillRect(-R, -R, 2 * R, 2 * R);
  g.rotate(-0.42);
  const N = 6, gw = TAU / N;
  for (let k = 0; k < N; k += 2) {
    const a0 = spin + k * gw, a1 = a0 + gw;
    const xs = (a: number) => { const m = ((a % TAU) + TAU) % TAU; return m; };
    // a gore's visible part: longitudes clipped to the front half (-pi/2 .. pi/2)
    for (const off of [0, TAU, -TAU]) {
      let l0 = xs(a0) - Math.PI + off, l1 = l0 + gw;
      l0 = Math.max(-Math.PI / 2, l0); l1 = Math.min(Math.PI / 2, l1);
      if (l1 <= l0) continue;
      g.beginPath();
      for (let i = 0; i <= 24; i++) { const lat = -Math.PI / 2 + (i / 24) * Math.PI; g.lineTo(R * Math.cos(lat) * Math.sin(l0), R * Math.sin(lat)); }
      for (let i = 24; i >= 0; i--) { const lat = -Math.PI / 2 + (i / 24) * Math.PI; g.lineTo(R * Math.cos(lat) * Math.sin(l1), R * Math.sin(lat)); }
      g.closePath(); g.fillStyle = P.ballRed; g.fill();
    }
    void a1;
  }
  // the round pole cap (white with a red ring) at the top of the tilted axis
  g.beginPath(); g.arc(0, -R * 0.97, R * 0.2, 0, TAU); g.fillStyle = P.ballWhite; g.fill();
  g.rotate(0.42);
  // soft shade (lower right) + warm bounce
  const sh = g.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.2, 0, 0, R * 1.05);
  sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(0.7, "rgba(80,20,60,0.06)"); sh.addColorStop(1, "rgba(60,10,50,0.32)");
  g.fillStyle = sh; g.fillRect(-R, -R, 2 * R, 2 * R);
  g.restore();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(-R * 0.4, -R * 0.48, R * 0.24, R * 0.13, -0.6, 0, TAU); g.fill();
  g.beginPath(); g.arc(-R * 0.13, -R * 0.62, R * 0.05, 0, TAU); g.fill();
  g.restore();
};
/** a fat round-ended WEDGE hand (clock face: never a thin stick): from the hub to length L, width w0 at the hub, w1 at the tip */
const wedge = (g: G, an: number, L: number, w0: number, w1: number, col: string) => {
  g.save(); g.rotate(an);
  g.beginPath(); g.moveTo(-w0, 0); g.lineTo(-w1, -L); g.arc(0, -L, w1, Math.PI, 0); g.lineTo(w0, 0); g.arc(0, 0, w0, 0, Math.PI); g.closePath();
  g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); g.fillStyle = col; g.fill();
  g.restore();
};
/** THE CLOCK FACE (canvas 512): a soft dreamy glow, a fat ink rim, a cream face with a pale inner ring, 12 round hour dots (bigger at the
 *  quarters; NO numerals), two fat round-ended wedge hands, a round coral hub */
const clockDraw = (g: G, turn: number) => {
  g.save(); g.translate(256, 256);
  const gl = g.createRadialGradient(0, 0, 150, 0, 0, 252); gl.addColorStop(0, "rgba(255,250,230,0.55)"); gl.addColorStop(1, "rgba(255,250,230,0)");
  g.fillStyle = gl; g.beginPath(); g.arc(0, 0, 252, 0, TAU); g.fill();
  g.beginPath(); g.arc(0, 0, 200, 0, TAU); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, 182, 0, TAU); g.fillStyle = "#ffd9a8"; g.fill();
  g.beginPath(); g.arc(0, 0, 164, 0, TAU); g.fillStyle = P.clockFace; g.fill();
  g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.ellipse(-62, -92, 58, 26, -0.55, 0, TAU); g.fill();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU, q = i % 3 === 0, r = q ? 15 : 9;
    g.beginPath(); g.arc(Math.cos(a) * 136, Math.sin(a) * 136, r, 0, TAU); g.fillStyle = q ? P.clockDot : P.clockHand; g.fill();
  }
  wedge(g, (turn / 12) * TAU, 78, 17, 12, P.clockHand);
  wedge(g, turn * TAU, 118, 14, 9, P.clockHand);
  g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, 17, 0, TAU); g.fillStyle = P.clockDot; g.fill();
  g.restore();
};
/** a round PETAL (pink / white) or a round LEAF (canvas 128): a soft ellipse, a lighter inner blush, an ink rim */
const petal = (g: G, kind: number, rot: number) => {
  g.save(); g.translate(64, 64); g.rotate(rot);
  const col = kind === 0 ? P.leaf : kind === 1 ? P.petalA : P.petalB, hi = kind === 0 ? "#c8f49a" : kind === 1 ? "#ffe0ea" : "#ffeef4";
  g.beginPath(); g.ellipse(0, 0, 44, kind === 0 ? 26 : 32, 0, 0, TAU); g.fillStyle = col; g.fill();
  g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(-10, -6, 20, 10, -0.2, 0, TAU); g.fillStyle = hi; g.fill();
  g.restore();
};
/** ONE soft round puff cluster (canvas 512): three overlapping circles (a little cloud), fill / shade / shine */
const puffBlob = (g: G, a: number, fill: string, shade: string, seed: number) => {
  const r = 120, o = (i: number) => hsh(seed, i) - 0.5;
  cloud(g, [[256 + 60 * o(1), 270, r * 0.9], [190 + 30 * o(2), 300, r * 0.62], [320 + 30 * o(3), 296, r * 0.66]], fill, "#ffffff", 13, a, shade);
};
/** a round sparkle TWINKLE (canvas 256): a round glowing dot with a white core + a soft ring (round only: no star points) */
const twinkleDot = (g: G, a: number) => withAlpha(g, a, (h) => {
  const gl = h.createRadialGradient(128, 128, 20, 128, 128, 124); gl.addColorStop(0, "rgba(255,246,200,0.95)"); gl.addColorStop(1, "rgba(255,246,200,0)");
  h.fillStyle = gl; h.beginPath(); h.arc(128, 128, 124, 0, TAU); h.fill();
  h.beginPath(); h.arc(128, 128, 54, 0, TAU); h.fillStyle = INK; h.fill();
  h.beginPath(); h.arc(128, 128, 44, 0, TAU); h.fillStyle = "#ffe25a"; h.fill();
  h.beginPath(); h.arc(116, 114, 16, 0, TAU); h.fillStyle = "#ffffff"; h.fill();
});
/** a round RING (canvas 256): an expanding round ring (mind-blown / snap) */
const ring = (g: G, a: number, col: string) => withAlpha(g, a, (h) => {
  h.lineWidth = 17; h.strokeStyle = INK; h.beginPath(); h.arc(128, 128, 108, 0, TAU); h.stroke();
  h.lineWidth = 9; h.strokeStyle = col; h.stroke();
});

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft });
  };
  // ---- THE SCREEN GUARD: an fx item fades (never pops) as it nears a FACE or the watermark corner ----
  const B = camB(id, Math.max(0, f));
  const heads = inShot(id).map((w) => headScr(id, t, w));
  const guard = (Pt: V3, size: number, faceK = 1.05, faces = true) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    if (faces) for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); }
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  const S = slowmoAt(t), ph = slowPh(t), hk = hookSide(f), w = hk ? wrapF(f) : f;
  const H = id === 1 || hk ? beanHeadPt() : headAt(id, t, "bean");

  // ---- THE CLOCK FACE (behind BEAN's head: swells in with a soft overshoot, the hands crawl, a slow tick nudge, pops out at the snap) ----
  const Ck = clockAt(t);
  if (Ck.k > 0.02 && (id === 1 || id === 2 || id === 4)) {
    const kk = Ck.k, pop = 1 + 0.12 * Math.sin(Math.PI * cl(kk)) * (kk < 1 ? 1 : 0);
    // (the hook: lifted a touch so the round face shows above + beside his big head, still under the hook band)
    const Pt = id === 1 || hk ? add3(clockPt(), [0.0, 0.06, 0]) : add3(clockPt(), [-0.25, 0.22, 0]), wd = (id === 1 || hk ? 0.68 : 0.8) * (0.55 + 0.45 * sm(kk)) * pop, turn = Ck.turn + 0.012 * Ck.tick;
    card(`slClock|${q8(kk)}|${Math.round(turn * 480)}`, (p) => withAlpha(p.g, sm(kk), (h) => clockDraw(h, turn)), Pt, wd, wd, -0.05);
  }
  // ---- THE HANGING PETALS + LEAVES (almost frozen in the air, turning slowly; spread round BEAN in the slow-mo frames) ----
  const Pe = petalsAt(t);
  if (Pe.k > 0.02 && (id === 1 || id === 2 || id === 4)) {
    const wide = id === 2, n = wide ? 14 : 11, sx = wide ? 2.4 : 1.25, sy = wide ? 1.5 : 0.95, Hc = beanHeadPt();
    for (let i = 0; i < n; i++) {
      const hx = hsh(i, 1), hy = hsh(i, 2), hz = hsh(i, 3);
      // (QA B2) shot 2: the petals visibly DRIFT (a slow crawl in the slow-mo, not frozen)
      const dk = wide ? 0.022 : 0.0009, dky = wide ? 0.012 : 0.0006;
      const x = Hc[0] - sx * 0.5 + sx * hx + (wide ? -0.35 - 0.4 : 0.05) + dk * ph * (0.6 + hz), y = Hc[1] - sy * 0.55 + sy * hy + (wide ? 0.25 : 0) - dky * ph * (0.5 + hx), z = Hc[2] + 0.18 + 0.45 * hz;
      // (shot 2: a few drift nearer the lens for depth: bigger on screen)
      const zz = wide ? z + (i % 3 === 0 ? 0.9 : 0.25) : z;
      const Pt: V3 = [x, y + 0.012 * Math.sin(ph * 0.05 + i), zz], sz = (wide ? 0.12 : 0.075) * (0.8 + 0.4 * hsh(i, 4));
      const k = Pe.k * guard(Pt, sz, 1.0), rot = i * 1.3 + (wide ? 0.06 : 0.012) * ph * (i % 2 ? 1 : -1), kind = i % 4 === 0 ? 0 : i % 4 === 2 ? 2 : 1;
      if (k > 0.03) card(`slPetal|${kind}|${q8(k)}|${Math.round(rot * 12)}`, (p) => withAlpha(p.g, k, (h) => petal(h, kind, rot)), Pt, sz, sz, 0.02, { cw: 128, ch: 128 });
    }
  }
  // ---- THE BALL + its round MOTION PUFFS (hanging + stretched apart in the slow-mo; never streaks) ----
  const Bd = ballD(id, t);
  if (Bd && Bd.on > 0.02) {
    const wd = 2 * BALL_R * 1.06 * Bd.sc, sp = Math.round(Bd.spin * 16) / 16;
    card(`slBall|${q8(Bd.on)}|${sp}`, (p) => withAlpha(p.g, Bd.on, (h) => ballDraw(h, sp)), Bd.p, wd, wd, Bd.where === 0 ? 0.02 : 0.01);
    const sp3 = Math.hypot(Bd.v[0], Bd.v[1], Bd.v[2]);
    if (Bd.where === 1 && sp3 > 1e-4) {
      const dir: V3 = [-Bd.v[0] / sp3, -Bd.v[1] / sp3, -Bd.v[2] / sp3], sl = S.k;
      for (let i = 1; i <= 4; i++) {
        const gap = BALL_R * (1.05 + (i - 1) * (1.0 + 0.45 * sl)), sz = BALL_R * (1.25 - 0.2 * i) * (1 + 0.15 * Math.sin(ph * 0.06 + i)), dr = 0.012 * Math.sin(ph * 0.05 + i * 2);
        const Pt: V3 = [Bd.p[0] + dir[0] * gap, Bd.p[1] + dir[1] * gap + dr, Bd.p[2] + dir[2] * gap], k = Bd.on * (1 - (i - 1) * 0.2) * guard(Pt, sz * 2, 0.85);
        if (k > 0.03) card(`slTrail|${i}|${q8(k)}`, (p) => puffBlob(p.g, k * 0.92, P.puff, P.puffDk, i), Pt, sz * 2.1, sz * 2.1, -0.01);
      }
    }
  }
  // ---- THE SNAP WHOOSH (hook 44-50: where the ball zips off past his ear; the duck 229-235: over his ducked head): round puffs blooming +
  //      fading (round only), never over a face ----
  {
    const snapAge = hk ? w - 44 : id === 2 ? f - 229 : -1;
    if (snapAge >= 0 && snapAge < 9) {
      const u = snapAge / 9, a = (1 - u) * sm(snapAge / 1.5);
      // (puffs left BEHIND the ball where it just was: the hook = along its zip, the duck = along its whip over his head)
      const at = (i: number): V3 => hk ? lerp3(HOOK_PTS[2], HOOK_PTS[3], i * 0.3) : add3(ballAt((229 + i * 1.4) / FPS).p, [0, 0.06, 0]);
      for (let i = 0; i < 4; i++) {
        if (!hk && snapAge < i * 1.4) continue;
        const Pt = add3(at(i), [0.02 * u, 0.06 * u, 0]), sz = BALL_R * (1.5 + 0.9 * u) * (1 - 0.12 * i), k = a * guard(Pt, sz * 2, 0.9);
        if (k > 0.03) card(`slWhoosh|${i}|${q8(k)}`, (p) => puffBlob(p.g, k, P.whoosh, P.puffDk, i + 7), Pt, sz * 2, sz * 2, 0.02);
      }
    }
  }
  // ---- THE LEAF PUFFS (THE BONK 241: round green puffs bursting out of THE BUSH + round leaves tumbling down) ----
  if (id === 2 && f >= BONK_F - 0.5 && f < BONK_F + 26) {
    const N = nestPt(), age = f - BONK_F, u = 1 - Math.exp(-age / 4), a = Math.min(1, age / 1.5 + 0.5) * (1 - sm((age - 6) / 9));
    for (let i = 0; i < 6; i++) {
      const an = (i / 6) * TAU + 0.5, r = 0.1 + 0.32 * u, Pt: V3 = [N[0] + Math.cos(an) * r, N[1] + 0.05 + Math.sin(an) * r * 0.75, N[2] + 0.12];
      const sz = 0.2 + 0.12 * u, k = a * guard(Pt, sz, 1.0);
      if (k > 0.03) card(`slLeafPuff|${i}|${q8(k)}`, (p) => puffBlob(p.g, k, i % 2 ? "#b8f08a" : P.leafPuff, P.leafDk, i + 3), Pt, sz, sz, 0.05);
    }
    for (let i = 0; i < 5; i++) {
      const an = -Math.PI / 2 + (i - 2) * 0.55, v0 = 0.05 + 0.015 * i, x = N[0] + Math.cos(an) * v0 * age * 0.8 * (i % 2 ? 1 : 1.3);
      const y = N[1] + 0.1 + 0.055 * age - 0.0028 * age * age, Pt: V3 = [x + (i - 2) * 0.05, y, N[2] + 0.15 + 0.02 * i];
      const k = Math.min(1, age / 2) * (1 - sm((age - 14) / 10)) * guard(Pt, 0.09, 1.0), rot = i + age * 0.25 * (i % 2 ? 1 : -1);
      if (k > 0.03) card(`slBonkLeaf|${q8(k)}|${Math.round(rot * 8)}`, (p) => withAlpha(p.g, k, (h) => petal(h, 0, rot)), Pt, 0.09, 0.09, 0.06, { cw: 128, ch: 128 });
    }
  }
  // ---- THE MIND-BLOWN SPARKLES (round sparkle puffs + round glints + expanding round rings round his head; never over his face) ----
  const Mb = mindBlownAt(t);
  if (id === 3 && Mb.sparkle > 0.02) {
    const Hb = headAt(id, t, "bean"), bu = Mb.u, burst = 1 - Math.exp(-bu * 6);
    for (let i = 0; i < 8; i++) {
      // a fan ABOVE + beside the head (angles from the screen-left ear over the top to the screen-right ear)
      const an = Math.PI * (1.06 + (i / 7) * 0.88), r = (0.46 + 0.26 * burst + 0.03 * Math.sin(f * 0.4 + i)) * (i % 2 ? 1.14 : 1);
      const Pt: V3 = [Hb[0] + Math.cos(an) * r, Hb[1] + 0.06 - Math.sin(an) * r * 0.92, Hb[2] + 0.06];
      const pop = Math.min(1, k1(f, [[642 + i * 0.8, 0], [645 + i * 0.8, 1.15], [647 + i * 0.8, 1]])), sz = (i % 2 ? 0.36 : 0.44) * pop; // (cam pass) bigger: they read at C3memeIn
      const k = Mb.sparkle * guard(Pt, sz, 1.0);
      if (k > 0.03 && sz > 0.01) {
        if (i % 2) card(`slSpark|${q8(k)}`, (p) => twinkleDot(p.g, k), Pt, sz, sz, 0.06, { cw: 256, ch: 256 });
        else card(`slSparkPuff|${i}|${q8(k)}`, (p) => puffBlob(p.g, k, P.sparkle, "#ffe08a", i), Pt, sz, sz, 0.06);
      }
    }
  }
  return out;
};
