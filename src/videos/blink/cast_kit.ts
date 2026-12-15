// OWNER: cast. Shared Canvas2D drawing kit for "Off and On Again" (forked from onion/cast_kit: the channel's Pen style: thick-thin
// plum ink, painted crescents, bean heads). Geometry helpers, hands, the FACE system (eyes / mouths / brows per
// expression) and bold lettering. Used by cast_bean.ts, cast_foot.ts, cast_folk.ts. New here: the EEEE meme (spiral-pop
// eyes + a gritted-teeth grimace), gamer / snore / dead-line / IT expressions.
import { Pen, INK, mul } from "../bridge/toon";

export type P2 = [number, number];
export type C3 = [number, number, number];
export const WHITE = "#ffffff", MOUTH = "#5a1424", TONGUE = "#6e1a30", BLUSH = "#ff5a7a";   // (QA B9) TONGUE is a dark plum: never a pink tongue lobe
export const rad = (d: number) => (d * Math.PI) / 180;
export const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** (QA fix A2) the ink scale of the window card being drawn (cast_tn_kit inkScaled sets it): limb BODIES divide their stroke width by it so
 *  a forearm keeps its true width in the close-ups (only the outlines thin) */
export const INKS = { k: 1 };
export const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const mixP = (a: P2, b: P2, k: number): P2 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const qbez = (a: P2, c: P2, b: P2, n = 12): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]); }
  return out;
};
/** quadratic curve passing through k at its middle */
export const thru = (a: P2, k: P2, b: P2, n = 12) => qbez(a, [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], b, n);
export const ellPts = (cx: number, cy: number, rx: number, ry: number, n = 40, rot = 0): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, x = rx * Math.cos(a), y = ry * Math.sin(a); out.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); }
  return out;
};
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };
export const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 6): P2[] => {
  const pts: P2[] = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]] as const)
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};
export const limb = (p: Pen, pts: P2[], col: string, w: number, ink: number) => { p.stroke(pts, w + 2 * ink, INK); p.stroke(pts, w, col); };
export const tapered = (p: Pen, a: P2, b: P2, wa: number, wb: number, col = INK) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2], [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]], col, 0);
  p.dot(a[0], a[1], wa / 2, col); p.dot(b[0], b[1], wb / 2, col);
};
export const glow = (p: Pen, x0: number, y0: number, r: number, col: string, a: number) => {
  if (a <= 0.01 || r <= 0) return;
  const g = p.g, gr = g.createRadialGradient(x0, y0, 0, x0, y0, r);
  gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0));
  g.fillStyle = gr; g.beginPath(); g.arc(x0, y0, r, 0, Math.PI * 2); g.fill();
};
export const local = (p: Pen, x: number, y: number, a: number, fn: () => void, k = 1, ky = k) => { const g = p.g; g.save(); g.translate(x, y); g.rotate(a); if (k !== 1 || ky !== 1) g.scale(k, ky); fn(); g.restore(); };
export const alpha = (p: Pen, a: number, fn: () => void) => { const g = p.g; g.save(); g.globalAlpha *= cl01(a); fn(); g.restore(); };
export const SH_SKIN: C3 = [0.95, 0.84, 0.86], SH_HAIR: C3 = [0.62, 0.6, 0.74], SH_CLOTH: C3 = [0.7, 0.72, 0.86];
const FONT = "Arial Black, 'Liberation Sans', Arial, sans-serif";
/** bold comic lettering: ink rim + fill (+ white halo) */
export const letter = (p: Pen, s: string, x: number, y: number, size: number, fill: string, ink = size * 0.16, halo = 0, maxW?: number) => {
  const g = p.g; g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (halo) { g.lineWidth = ink + 2 * halo; g.strokeStyle = WHITE; g.strokeText(s, x, y, maxW); }
  if (ink) { g.lineWidth = ink; g.strokeStyle = INK; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
export const starPts = (cx: number, cy: number, r: number, n = 5, inner = 0.45, rot = -Math.PI / 2): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < n * 2; i++) { const a = rot + (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * inner : r; out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  return out;
};
/** puffy cloud ring of bumps round an ellipse */
export const puffPts = (cx: number, cy: number, rx: number, ry: number, bumps: number, seed: number, bulge = 1.14): P2[] => {
  const ring: P2[] = [];
  for (let i = 0; i < bumps; i++) {
    const a0 = (i / bumps) * Math.PI * 2, a1 = ((i + 1) / bumps) * Math.PI * 2, r0 = 0.9 + 0.08 * rnd(seed, i), r1 = 0.9 + 0.08 * rnd(seed, (i + 1) % bumps);
    const P0: P2 = [cx + Math.cos(a0) * rx * r0, cy + Math.sin(a0) * ry * r0], P1: P2 = [cx + Math.cos(a1) * rx * r1, cy + Math.sin(a1) * ry * r1];
    const am = (a0 + a1) / 2, C: P2 = [cx + Math.cos(am) * rx * bulge, cy + Math.sin(am) * ry * bulge];
    ring.push(...qbez(P0, C, P1, 6).slice(0, -1));
  }
  return ring;
};
/** a little lightning zigzag from a to b (n kinks, seeded) */
export const zig = (a: P2, b: P2, n: number, amp: number, seed: number): P2[] => {
  const out: P2[] = [a], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  for (let i = 1; i < n; i++) { const u = i / n, o = (i % 2 ? 1 : -1) * amp * (0.6 + 0.4 * rnd(seed, i)); out.push([a[0] + dx * u + nx * o, a[1] + dy * u + ny * o]); }
  out.push(b);
  return out;
};
/** underdamped spring 0 -> 1 with overshoot (s = seconds since the trigger) */
export const spring = (s: number, w = 13, d = 5) => (s <= 0 ? 0 : 1 - Math.exp(-d * s) * Math.cos(w * s));

// ======================================================================================================================
// HANDS (local frame: palm centre 0,0, fingers toward -y, forearm toward +y)
// ======================================================================================================================
export type HandK = "open" | "fist" | "splay" | "rest" | "point" | "pat" | "grip" | "cup" | "thumb" | "pad" | "thumbup";
export const HAND_WRIST = 170;
const SHD = "#7a3a6a";
const finger = (p: Pen, B: P2, a: number, L: number, w: number, skin: string) => {
  const d: P2 = [Math.sin(a), -Math.cos(a)], n: P2 = [Math.cos(a), Math.sin(a)];
  const T: P2 = [B[0] + d[0] * L, B[1] + d[1] * L];
  const side = (sg: number, u: number): P2 => [B[0] + d[0] * L * u + n[0] * sg * w / 2, B[1] + d[1] * L * u + n[1] * sg * w / 2];
  const C: P2 = [T[0] - d[0] * w / 2, T[1] - d[1] * w / 2];
  const pts: P2[] = [side(1, -0.15), side(1, 1 - w / (2 * L))];
  for (let i = 1; i < 16; i++) { const th = (i / 16) * Math.PI, r = w / 2; pts.push([C[0] + n[0] * Math.cos(th) * r + d[0] * Math.sin(th) * r, C[1] + n[1] * Math.cos(th) * r + d[1] * Math.sin(th) * r]); }
  pts.push(side(-1, 1 - w / (2 * L)), side(-1, -0.15));
  p.poly(pts, skin, 0);
  p.clip(pts, () => p.poly([[B[0] + n[0] * w * 0.2 - d[0] * 30, B[1] + n[1] * w * 0.2 - d[1] * 30], [B[0] + n[0] * w - d[0] * 30, B[1] + n[1] * w - d[1] * 30], [T[0] + n[0] * w + d[0] * w, T[1] + n[1] * w + d[1] * w], [T[0] + n[0] * w * 0.2 + d[0] * w, T[1] + n[1] * w * 0.2 + d[1] * w]], rgba(SHD, 0.16), 0));
  p.poly(pts, null, 5);
};
const curl = (p: Pen, C: P2, w: number, h: number, skin: string) => {
  const pts = rrect(C[0] - w / 2, C[1] - h / 2, C[0] + w / 2, C[1] + h / 2, w * 0.45, 6);
  p.poly(pts, skin, 0);
  p.clip(pts, () => p.poly([[C[0] - w, C[1] + h * 0.15], [C[0] + w, C[1] + h * 0.15], [C[0] + w, C[1] + h], [C[0] - w, C[1] + h]], rgba(SHD, 0.18), 0));
  p.poly(pts, null, 5);
};
export const drawHand = (p: Pen, kind: HandK, skin: string, mirror = false) => {
  const g = p.g;
  g.save();
  if (mirror) g.scale(-1, 1);
  limb(p, [[0, 40], [0, HAND_WRIST]], skin, 92, 5);
  const palm = [...ellPts(0, 0, 70, 66, 40)];
  const fingersUp = (angs: number[], lens: number[], spread = 1) => { const xs = [-48, -16, 16, 48]; for (let i = 0; i < 4; i++) finger(p, [xs[i] * spread, -40 + Math.abs(xs[i]) * 0.14], angs[i], lens[i], 34, skin); };
  const thumb = (a: number, L: number, base: P2 = [-56, 4]) => finger(p, base, a, L, 37, skin);
  const palmFill = () => {
    p.poly(palm, skin, 0);
    p.clip(palm, () => { p.ell(30, 30, 70, 60, rgba(SHD, 0.12), 0); p.stroke(thru([-40, 22], [-5, 34], [30, 48], 8), 3, rgba(INK, 0.35)); });
    p.poly(palm, null, 5.5);
  };
  const fist = (skip = -1) => { palmFill(); for (let i = 0; i < 4; i++) if (i !== skip) curl(p, [-48 + i * 32, -40 + Math.abs(i - 1.5) * 4], 33, 68, skin); p.poly(rrect(-78, -8, 14, 28, 18, 6), skin, 5); };
  switch (kind) {
    case "open": case "rest": case "pat": {
      const sp = kind === "rest" ? 0.5 : kind === "pat" ? 0.2 : 1;
      fingersUp([-0.24 * sp, -0.08 * sp, 0.08 * sp, 0.24 * sp], kind === "pat" ? [104, 118, 112, 90] : [120, 138, 130, 104]);
      palmFill(); thumb(-0.95, 94);
      break;
    }
    case "splay": fingersUp([-0.7, -0.25, 0.25, 0.7], [122, 140, 134, 110], 1.12); palmFill(); thumb(-1.55, 96); break;
    case "grip": fingersUp([-0.1, -0.03, 0.03, 0.1], [70, 80, 76, 62]); palmFill(); thumb(-0.6, 70); break;
    case "cup": fingersUp([0.3, 0.35, 0.4, 0.45], [96, 110, 104, 86]); palmFill(); thumb(-0.3, 80); break;
    case "point": finger(p, [-46, -36], -0.06, 150, 36, skin); fist(0); break;
    case "fist": fist(); break;
    case "thumb": fist(); finger(p, [-60, 2], -Math.PI / 2 - 0.12, 96, 46, skin); break; // a thumbs-UP (thumb along local -x)
    case "thumbup": { // QA-B A#2: a clear THUMBS-UP seen from the front: a fist with the curled fingers stacked across it, the thumb UP
      p.poly(rrect(-58, -46, 52, 44, 30, 8), skin, 0);
      p.clip(rrect(-58, -46, 52, 44, 30, 8), () => p.ell(20, 30, 60, 40, rgba(SHD, 0.14), 0));
      p.poly(rrect(-58, -46, 52, 44, 30, 8), null, 5.5);
      for (let i = 0; i < 4; i++) p.poly(rrect(-30, -40 + i * 21, 64, -40 + i * 21 + 24, 11, 6), skin, 4.5);
      finger(p, [-40, -34], -0.06, 92, 42, skin);
      break;
    }
    case "pad": { // gripping a gamepad: fingers curled round its far side, the thumb on top (pressed)
      fingersUp([0.5, 0.55, 0.6, 0.65], [60, 70, 66, 54]); palmFill(); finger(p, [-50, -10], -0.35, 84, 36, skin); break;
    }
  }
  g.restore();
};

// ======================================================================================================================
// FACES (local frame: head centre 0,0, y down, head half-width a)
// ======================================================================================================================
export type Expr =
  | "hum" | "wince" | "glare" | "zap" | "lookup" | "ponder" | "deadpan" | "calm" | "sip" | "scream" | "halfScream" | "fine"
  | "shrug" | "grin" | "smirk" | "laugh" | "proud" | "jolly" | "worry"
  | "strain" | "crackSq" | "smug" | "curious" | "meme" | "read" | "startle" | "shush" | "gasp" | "newborn" | "hi" | "beam"
  | "yawn" | "sleep" | "tsk" | "sly" | "happy" | "sulk" | "tears" | "intent"
  | "ouch" | "peek" | "pop" | "bawl" | "pinch" | "puff" | "bliss" | "frozen" | "talk" | "eureka" | "duck" | "brr" | "squash" | "wheee" | "downDead" | "stern" | "hug"
  | "gamer" | "puzzled" | "eeee" | "owow" | "freeze" | "listen" | "stareUp" | "relieved" | "snore" | "hello" | "itMeh" | "itTalk" | "itSip" | "gulp" | "determined" | "honk" | "tumble"
  | "headrush" | "strain2" | "gsag" | "ko" | "sheepish" | "snack" | "cautious" | "sobbing" | "suspect" | "owch" | "sting" | "monster" | "blast" | "dazed" | "cross" | "uhoh" | "yearn" | "brave" | "innocent" | "sneaky" | "smushed" | "furious" | "proudPt";
type EyeK = "wide" | "half" | "lazy" | "happy" | "shut" | "round" | "blink" | "angry" | "zap" | "bulge" | "tight" | "side" | "sly" | "bubble" | "sparkle" | "down" | "pop" | "squeeze" | "x" | "eeee" | "spiral" | "bigSpiral";
type MouthK = "pucker" | "grit" | "flat" | "zap" | "ooh" | "squiggle" | "smile" | "grin" | "scream" | "halfScream" | "sip" | "meh" | "smirk" | "laugh" | "wobble"
  | "O" | "wail" | "tongue" | "content" | "pout" | "yawn" | "shh" | "drop" | "beam" | "bawl" | "puffed" | "talk" | "squish" | "eeee" | "tiny" | "snore" | "talkFlat" | "honk" | "tongueBig" | "pressed";
const EXPR: Record<Expr, { eye: [EyeK, EyeK]; brow: [[number, number], [number, number]]; mouth: MouthK; blush?: number }> = {
  hum: { eye: ["happy", "happy"], brow: [[-8, -9], [-8, -9]], mouth: "pucker", blush: 0.45 },
  wince: { eye: ["shut", "shut"], brow: [[13, -7], [13, -7]], mouth: "grit", blush: 0.25 },
  glare: { eye: ["lazy", "half"], brow: [[9, 6], [-6, -9]], mouth: "flat" },
  zap: { eye: ["zap", "zap"], brow: [[-40, -30], [-36, -26]], mouth: "zap" },
  lookup: { eye: ["round", "round"], brow: [[-13, -12], [-13, -12]], mouth: "ooh" },
  ponder: { eye: ["round", "round"], brow: [[6, 4], [-16, -22]], mouth: "squiggle" },
  deadpan: { eye: ["lazy", "lazy"], brow: [[4, 4], [4, 4]], mouth: "flat" },
  calm: { eye: ["happy", "happy"], brow: [[-5, -5], [-5, -5]], mouth: "smile", blush: 0.4 },
  sip: { eye: ["happy", "happy"], brow: [[-3, -2], [-3, -2]], mouth: "sip", blush: 0.45 },
  scream: { eye: ["bulge", "bulge"], brow: [[-32, -22], [-32, -22]], mouth: "scream" },
  halfScream: { eye: ["happy", "bulge"], brow: [[-4, -3], [-24, -30]], mouth: "halfScream" },
  fine: { eye: ["lazy", "lazy"], brow: [[2, 2], [2, 2]], mouth: "meh" },
  shrug: { eye: ["half", "half"], brow: [[-15, -8], [-15, -8]], mouth: "meh" },
  grin: { eye: ["round", "round"], brow: [[-9, -8], [-9, -8]], mouth: "grin", blush: 0.3 },
  smirk: { eye: ["sly", "sly"], brow: [[8, 2], [-16, -20]], mouth: "smirk" },
  laugh: { eye: ["tight", "tight"], brow: [[-12, -16], [-12, -16]], mouth: "laugh", blush: 0.6 },
  proud: { eye: ["half", "half"], brow: [[-6, -8], [-6, -8]], mouth: "flat" },
  jolly: { eye: ["happy", "happy"], brow: [[-8, -8], [-8, -8]], mouth: "smile", blush: 0.4 },
  worry: { eye: ["wide", "wide"], brow: [[-12, 4], [-12, 4]], mouth: "wobble" },
  strain: { eye: ["shut", "shut"], brow: [[10, -4], [10, -4]], mouth: "tongue", blush: 0.5 },
  crackSq: { eye: ["tight", "tight"], brow: [[12, -8], [12, -8]], mouth: "grit", blush: 0.6 },
  smug: { eye: ["lazy", "lazy"], brow: [[-10, -14], [-10, -14]], mouth: "content", blush: 0.5 },
  curious: { eye: ["round", "round"], brow: [[-14, -10], [-14, -10]], mouth: "ooh" },
  meme: { eye: ["bubble", "bubble"], brow: [[-22, -16], [-22, -16]], mouth: "O" },
  read: { eye: ["down", "down"], brow: [[-2, -2], [-2, -2]], mouth: "meh" },
  startle: { eye: ["wide", "wide"], brow: [[-22, -18], [-22, -18]], mouth: "ooh" },
  shush: { eye: ["angry", "angry"], brow: [[14, 2], [14, 2]], mouth: "shh" },
  gasp: { eye: ["bulge", "bulge"], brow: [[-30, -24], [-30, -24]], mouth: "drop" },
  newborn: { eye: ["happy", "happy"], brow: [[-4, -4], [-4, -4]], mouth: "sip", blush: 0.6 },
  hi: { eye: ["sparkle", "sparkle"], brow: [[-14, -12], [-14, -12]], mouth: "smile", blush: 0.7 },
  beam: { eye: ["happy", "happy"], brow: [[-12, -14], [-12, -14]], mouth: "beam", blush: 0.8 },
  yawn: { eye: ["shut", "shut"], brow: [[-6, 4], [-6, 4]], mouth: "yawn", blush: 0.3 },
  sleep: { eye: ["blink", "blink"], brow: [[2, 2], [2, 2]], mouth: "sip", blush: 0.5 },
  tsk: { eye: ["half", "half"], brow: [[16, 4], [16, 4]], mouth: "pout" },
  sly: { eye: ["sly", "sly"], brow: [[10, 4], [-18, -24]], mouth: "smirk" },
  happy: { eye: ["happy", "happy"], brow: [[-10, -12], [-10, -12]], mouth: "grin", blush: 0.6 },
  sulk: { eye: ["half", "half"], brow: [[-10, 8], [-10, 8]], mouth: "pout" },
  tears: { eye: ["tight", "tight"], brow: [[-12, 4], [-12, 4]], mouth: "beam", blush: 0.6 },
  intent: { eye: ["round", "round"], brow: [[2, 0], [2, 0]], mouth: "flat" },
  ouch: { eye: ["shut", "wide"], brow: [[14, -8], [-20, -12]], mouth: "grit", blush: 0.3 },
  peek: { eye: ["half", "round"], brow: [[2, 2], [-22, -26]], mouth: "ooh" },
  pop: { eye: ["pop", "pop"], brow: [[-40, -30], [-44, -34]], mouth: "O" },
  bawl: { eye: ["tight", "tight"], brow: [[-14, 6], [-14, 6]], mouth: "bawl", blush: 0.7 },
  pinch: { eye: ["squeeze", "squeeze"], brow: [[12, -6], [12, -6]], mouth: "pout", blush: 0.4 },
  puff: { eye: ["bulge", "bulge"], brow: [[-26, -20], [-26, -20]], mouth: "puffed", blush: 1 },
  bliss: { eye: ["happy", "happy"], brow: [[-12, -16], [-12, -16]], mouth: "content", blush: 0.7 },
  frozen: { eye: ["round", "round"], brow: [[-12, -12], [-12, -12]], mouth: "beam", blush: 0.5 },
  talk: { eye: ["round", "round"], brow: [[-14, -14], [-14, -14]], mouth: "talk", blush: 0.5 },
  eureka: { eye: ["wide", "wide"], brow: [[-24, -18], [-24, -18]], mouth: "grin" },
  duck: { eye: ["bulge", "bulge"], brow: [[-30, -22], [-30, -22]], mouth: "drop" },
  brr: { eye: ["half", "half"], brow: [[-12, 4], [-12, 4]], mouth: "wobble" },
  squash: { eye: ["squeeze", "x"], brow: [[10, -4], [-10, -16]], mouth: "squish", blush: 0.6 },
  wheee: { eye: ["happy", "happy"], brow: [[-14, -16], [-14, -16]], mouth: "laugh", blush: 0.6 },
  downDead: { eye: ["down", "down"], brow: [[4, 4], [4, 4]], mouth: "flat" },
  stern: { eye: ["half", "half"], brow: [[12, 2], [12, 2]], mouth: "flat" },
  hug: { eye: ["squeeze", "squeeze"], brow: [[14, -6], [14, -6]], mouth: "grit", blush: 0.6 },
  gamer: { eye: ["side", "side"], brow: [[12, 2], [12, 2]], mouth: "tongueBig" },
  puzzled: { eye: ["down", "down"], brow: [[6, 4], [-16, -24]], mouth: "squiggle" },
  eeee: { eye: ["eeee", "eeee"], brow: [[-34, -44], [-44, -34]], mouth: "eeee", blush: 0.5 },
  owow: { eye: ["squeeze", "squeeze"], brow: [[-16, 8], [-16, 8]], mouth: "wobble", blush: 0.7 },
  freeze: { eye: ["round", "round"], brow: [[0, 2], [-10, -16]], mouth: "wobble", blush: 0.4 },
  listen: { eye: ["half", "half"], brow: [[2, 2], [2, 2]], mouth: "flat" },
  stareUp: { eye: ["lazy", "lazy"], brow: [[4, 4], [-18, -26]], mouth: "flat" },
  relieved: { eye: ["lazy", "lazy"], brow: [[-6, -8], [-6, -8]], mouth: "tiny", blush: 0.3 },
  snore: { eye: ["blink", "blink"], brow: [[2, 2], [2, 2]], mouth: "snore", blush: 0.4 },
  hello: { eye: ["round", "half"], brow: [[-14, -10], [2, 4]], mouth: "ooh" },
  itMeh: { eye: ["lazy", "lazy"], brow: [[3, 3], [3, 3]], mouth: "flat" },
  itTalk: { eye: ["lazy", "lazy"], brow: [[3, 3], [3, 3]], mouth: "talkFlat" },
  itSip: { eye: ["blink", "blink"], brow: [[-2, -2], [-2, -2]], mouth: "sip" },
  gulp: { eye: ["bulge", "bulge"], brow: [[-26, -18], [-26, -18]], mouth: "wobble" },
  determined: { eye: ["angry", "angry"], brow: [[16, 2], [16, 2]], mouth: "grit" },
  honk: { eye: ["angry", "angry"], brow: [[18, 4], [18, 4]], mouth: "honk", blush: 0.6 },
  tumble: { eye: ["spiral", "spiral"], brow: [[-20, -10], [-10, -20]], mouth: "O" },
  headrush: { eye: ["pop", "bigSpiral"], brow: [[-22, -16], [-34, -26]], mouth: "O" },
  strain2: { eye: ["squeeze", "squeeze"], brow: [[15, -9], [15, -9]], mouth: "pressed", blush: 1 },
  gsag: { eye: ["lazy", "lazy"], brow: [[9, 13], [9, 13]], mouth: "drop", blush: 0.3 },
  ko: { eye: ["x", "x"], brow: [[-6, -4], [-6, -4]], mouth: "snore" },
  sheepish: { eye: ["side", "side"], brow: [[-15, 5], [-15, 5]], mouth: "wobble", blush: 0.8 },   // (qa) brows up + pinched, eyes glancing aside, a wobbly smile (the half-lids read SMUG)
  snack: { eye: ["sparkle", "sparkle"], brow: [[-14, -12], [-14, -12]], mouth: "beam", blush: 0.7 },
  cautious: { eye: ["round", "round"], brow: [[-9, -3], [-9, -3]], mouth: "tiny", blush: 0.2 },
  sobbing: { eye: ["squeeze", "squeeze"], brow: [[-20, 8], [-20, 8]], mouth: "wail", blush: 0.8 },
  suspect: { eye: ["angry", "half"], brow: [[16, 6], [-16, -24]], mouth: "pucker" },
  owch: { eye: ["squeeze", "squeeze"], brow: [[14, -8], [14, -8]], mouth: "scream", blush: 0.5 },
  sting: { eye: ["tight", "tight"], brow: [[-14, 6], [-14, 6]], mouth: "wobble", blush: 0.6 },
  monster: { eye: ["lazy", "lazy"], brow: [[18, 0], [18, 0]], mouth: "grin" },
  blast: { eye: ["pop", "pop"], brow: [[-40, -30], [-44, -34]], mouth: "O" },
  dazed: { eye: ["lazy", "half"], brow: [[2, 6], [-4, -2]], mouth: "squiggle" },
  cross: { eye: ["round", "round"], brow: [[-10, 2], [-10, 2]], mouth: "ooh" },
  uhoh: { eye: ["wide", "wide"], brow: [[-16, 2], [-16, 2]], mouth: "wobble" },
  yearn: { eye: ["half", "half"], brow: [[-14, 6], [-14, 6]], mouth: "pout", blush: 0.5 },
  brave: { eye: ["angry", "angry"], brow: [[14, 2], [14, 2]], mouth: "pout" },
  innocent: { eye: ["sparkle", "sparkle"], brow: [[-16, -12], [-16, -12]], mouth: "ooh", blush: 0.6 },
  sneaky: { eye: ["sly", "sly"], brow: [[12, 2], [12, 2]], mouth: "grin" },
  smushed: { eye: ["squeeze", "round"], brow: [[10, -4], [-16, -20]], mouth: "squish", blush: 0.7 },
  furious: { eye: ["angry", "angry"], brow: [[18, 4], [18, 4]], mouth: "grit", blush: 0.8 },
  proudPt: { eye: ["happy", "happy"], brow: [[-10, -14], [-10, -14]], mouth: "content", blush: 0.5 },
};
export type FaceS = { e: Expr; look?: P2; k?: number; shake?: number; cross?: boolean; /** -1 | 1: that eye winks (a happy arc) */ wink?: number };
const eye = (p: Pen, kind: EyeK, x: number, y: number, u: number, side: number, look: P2, k: number, shake: number, skin: string) => {
  const lx = look[0], ly = look[1], j = (shake % 2 ? 0.7 : -0.7) * u;
  const lidCol = mul(skin, [0.93, 0.85, 0.88]);
  switch (kind) {
    case "wide": {
      p.ell(x, y - u, 11 * u, 13 * u, WHITE, 3.2 * u);
      const px = x + lx * 4.4 * u, py = y - u + ly * 5.5 * u;
      p.ell(px, py, 4 * u, 4.6 * u, INK, 0); p.dot(px - 1.2 * u, py - 1.6 * u, 1.3 * u, WHITE);
      break;
    }
    case "round": {
      p.ell(x, y - u, 9.6 * u, 10.8 * u, WHITE, 3 * u);
      const px = x + lx * 4 * u, py = y - u + ly * 4.4 * u;
      p.ell(px, py, 4.8 * u, 5.4 * u, INK, 0); p.dot(px - 1.5 * u, py - 1.9 * u, 1.5 * u, WHITE);
      break;
    }
    case "half": case "lazy": case "sly": {
      const lidY = kind === "half" ? y - 1.2 * u : kind === "sly" ? y + 1.2 * u : y + 2.8 * u, wpts = ellPts(x, y, 10 * u, 8.6 * u, 30);
      p.poly(wpts, WHITE, 0);
      p.clip(wpts, () => {
        const px = x + lx * 4.6 * u, py = y + 2.6 * u + ly * 1.5 * u;
        p.ell(px, py, 4.6 * u, 5.2 * u, INK, 0); p.dot(px - 1.2 * u, py - 1.2 * u, 1.2 * u, WHITE);
        const tilt = kind === "sly" ? side * 2.5 * u : 0;
        p.poly([[x - 14 * u, y - 13 * u], [x + 14 * u, y - 13 * u], [x + 14 * u, lidY + tilt], [x - 14 * u, lidY - tilt]], lidCol, 0);
      });
      p.poly(wpts, null, 2.4 * u);
      const tl = kind === "sly" ? side * 2.5 * u : 0;
      p.stroke(thru([x - 11.5 * u, lidY + 0.6 * u - tl], [x, lidY - 0.8 * u], [x + 11.5 * u, lidY + 0.6 * u + tl], 8), 4 * u);
      if (kind === "lazy") p.arc(x, y + 10.5 * u, 8 * u, 3.2 * u, 20, 160, 1.7 * u, mul(skin, [0.86, 0.84, 0.84]));   // QA-B #19: a skin-tone crease, not a purple "black eye"
      break;
    }
    case "angry": {
      const wpts = ellPts(x, y, 10.5 * u, 9.5 * u, 30);
      p.poly(wpts, WHITE, 0);
      p.clip(wpts, () => {
        const px = x + lx * 4 * u, py = y + 2 * u + ly * 2 * u;
        p.ell(px, py, 4.4 * u, 5 * u, INK, 0);
        p.poly([[x - side * 14 * u, y - 1 * u], [x + side * 14 * u, y - 12 * u], [x + side * 14 * u, y - 16 * u], [x - side * 14 * u, y - 16 * u]], lidCol, 0);
      });
      p.poly(wpts, null, 2.4 * u);
      break;
    }
    case "bulge": { // a scream: big round eyes, pin pupils that shiver
      const r = 14 * u * (1 + 0.25 * cl01(k)), cy = y - 4 * u;
      p.ell(x, cy, r, r * 1.12, WHITE, 3.6 * u);
      p.dot(x + j * 0.6, cy + u, 2.6 * u);
      break;
    }
    case "zap": { // THE MEME: two HUGE mismatched eyeballs, bloodshot, crazed pin pupils pointing different ways
      const s = side < 0 ? 1.0 : 1.16, r = 15 * u * s, ox = side * 5.5 * u, cy = y - 10 * u + (side < 0 ? 0 : -2 * u);
      glow(p, x + ox, cy, r * 1.3, "#8af4ff", 0.4);
      p.ell(x + ox, cy, r, r * 1.08, WHITE, 4.2 * u);
      for (let i = 0; i < 5; i++) {
        const a0 = rad((side > 0 ? 100 : -20) + 34 * i + (shake % 2) * 8);
        p.stroke(zig([x + ox + Math.cos(a0) * r * 0.96, cy + Math.sin(a0) * r * 1.03], [x + ox + Math.cos(a0 + 0.15) * r * 0.5, cy + Math.sin(a0 + 0.15) * r * 0.54], 3, 1.6 * u, i + side * 7), 1.4 * u, "#ff3a52");
      }
      const pd: P2 = side < 0 ? [-0.45, -0.5] : [0.4, 0.45], pj = shake % 2 ? 1.2 * u : -1.2 * u;
      p.dot(x + ox + pd[0] * r * 0.55 + pj, cy + pd[1] * r * 0.55, 3.4 * u);
      p.dot(x + ox + pd[0] * r * 0.55 + pj - 1.1 * u, cy + pd[1] * r * 0.55 - 1.2 * u, 1 * u, WHITE);
      break;
    }
    case "bubble": { // THE MEME: two HUGE glassy soap-BUBBLE eyes bulging out of the head (rainbow film, window glints)
      const r = 21 * u * (0.7 + 0.3 * cl01(k)), ox = side * 3.5 * u, cy = y - 9 * u, jt = (shake % 2 ? 1 : -1) * 0.6 * u;
      glow(p, x + ox, cy, r * 1.45, "#9af6ff", 0.55);
      p.ell(x + ox + jt, cy, r, r * 1.04, "#f4fdff", 4.6 * u);
      p.clip(ellPts(x + ox + jt, cy, r, r * 1.04, 40), () => {
        p.arc(x + ox + jt, cy, r * 0.9, r * 0.92, 20, 150, 4 * u, rgba("#ff8ad8", 0.55));
        p.arc(x + ox + jt, cy, r * 0.8, r * 0.82, 30, 140, 3 * u, rgba("#ffe46a", 0.55));
        p.arc(x + ox + jt, cy, r * 0.9, r * 0.92, 200, 280, 4 * u, rgba("#7ad8ff", 0.6));
        p.ell(x + ox + jt, cy + r * 0.85, r * 0.9, r * 0.35, rgba("#8ac8ff", 0.25), 0);
      });
      // tiny shocked pupils staring dead ahead (into the lens), a jitter on the buzz
      const px = x + ox + jt - side * 1.2 * u, py = cy + 1.5 * u;
      p.dot(px, py, 3.3 * u); p.dot(px - 1 * u, py - 1.1 * u, 1 * u, WHITE);
      // window glints: a big curved one + two dots
      p.stroke(thru([x + ox + jt - r * 0.62, cy - r * 0.18], [x + ox + jt - r * 0.5, cy - r * 0.55], [x + ox + jt - r * 0.15, cy - r * 0.7], 8), 3.4 * u, WHITE);
      p.dot(x + ox + jt + r * 0.45, cy - r * 0.45, 2.4 * u, WHITE); p.dot(x + ox + jt + r * 0.58, cy - r * 0.22, 1.3 * u, WHITE);
      break;
    }
    case "pop": { // THE MEME: two GIANT eyeballs bulging out of the head under the pressure, mismatched, veined, pin pupils
      const s = side < 0 ? 1.0 : 1.14, r = 22 * u * s * (0.75 + 0.25 * cl01(k)), ox = side * 7 * u, cy = y - 12 * u + (side < 0 ? 2 * u : -3 * u), jt = (shake % 2 ? 1 : -1) * 0.9 * u;
      glow(p, x + ox, cy, r * 1.35, "#9af6ff", 0.45);
      p.ell(x + ox + jt, cy + r * 0.12, r * 1.02, r * 0.4, rgba("#5a1a3a", 0.25), 0); // a socket shadow under the ball
      p.ell(x + ox + jt, cy, r, r * 1.06, WHITE, 4.8 * u);
      p.clip(ellPts(x + ox + jt, cy, r, r * 1.06, 40), () => {
        p.ell(x + ox + jt + r * 0.25, cy + r * 0.35, r * 0.95, r * 0.8, rgba("#9ab8ff", 0.22), 0);
        for (let i = 0; i < 5; i++) { const a0 = rad((side > 0 ? 10 : 110) + 32 * i + (shake % 2) * 7); p.stroke(zig([x + ox + jt + Math.cos(a0) * r, cy + Math.sin(a0) * r * 1.06], [x + ox + jt + Math.cos(a0 + 0.15) * r * 0.76, cy + Math.sin(a0 + 0.15) * r * 0.8], 2, 1.2 * u, i + side * 5), 1.2 * u, "#ff5a72"); }
      });
      const px = x + ox + jt - side * 1.5 * u + lx * r * 0.5, py = cy + 2 * u + ly * r * 0.3; // nystagmus: the pupil drifts + snaps back
      p.dot(px, py, 2.1 * u); p.dot(px - 0.7 * u, py - 0.8 * u, 0.6 * u, WHITE);
      p.stroke(thru([x + ox + jt - r * 0.66, cy - r * 0.2], [x + ox + jt - r * 0.52, cy - r * 0.58], [x + ox + jt - r * 0.15, cy - r * 0.74], 8), 3.6 * u, WHITE);
      p.dot(x + ox + jt + r * 0.5, cy - r * 0.45, 2.2 * u, WHITE);
      break;
    }
    case "squeeze": { // squeezed shut hard: a tight zigzag lid + crow's feet
      p.stroke([[x - 10 * u, y - 1 * u], [x - 4 * u, y + 2.5 * u], [x + 2 * u, y - 0.5 * u], [x + 9 * u, y + 2 * u]], 4.2 * u);
      for (let i = 0; i < 3; i++) p.stroke([[x + side * 12 * u, y - 3 * u + i * 3.4 * u], [x + side * 16.5 * u, y - 5.5 * u + i * 4.6 * u]], 1.8 * u);
      break;
    }
    case "eeee": { // THE MEME: two HUGE round staring eyeballs, tiny shivering pin pupils, red veins, electric rims
      const r = (side < 0 ? 19 : 22.5) * u * (0.75 + 0.25 * cl01(k)), ox = side * (side < 0 ? 3 : 6) * u, cy = y - 10 * u - (side < 0 ? 0 : 2.5 * u), jt = (shake % 2 ? 1 : -1) * 0.8 * u;
      glow(p, x + ox, cy, r * 1.5, "#fff27a", 0.5);
      p.ell(x + ox + jt, cy, r, r * 1.08, WHITE, 4.6 * u);
      p.clip(ellPts(x + ox + jt, cy, r, r * 1.08, 40), () => {
        p.ell(x + ox + jt + r * 0.3, cy + r * 0.4, r, r * 0.8, rgba("#a8b8ff", 0.25), 0);
        for (let i = 0; i < 6; i++) { const a0 = rad((side > 0 ? 0 : 180) + 60 * i + 17 + (shake % 2) * 9); p.stroke(zig([x + ox + jt + Math.cos(a0) * r, cy + Math.sin(a0) * r * 1.08], [x + ox + jt + Math.cos(a0 + 0.12) * r * 0.62, cy + Math.sin(a0 + 0.12) * r * 0.66], 3, 1.3 * u, i + side * 9), 1.3 * u, "#ff4a64"); }
      });
      const pd: P2 = side < 0 ? [0.22, 0.12] : [-0.18, -0.16], px = x + ox + jt + pd[0] * r, py = cy + pd[1] * r;
      p.dot(px, py, 2.4 * u); p.dot(px - 0.8 * u, py - 0.9 * u, 0.8 * u, WHITE);
      p.stroke(thru([x + ox + jt - r * 0.66, cy - r * 0.2], [x + ox + jt - r * 0.52, cy - r * 0.6], [x + ox + jt - r * 0.15, cy - r * 0.76], 8), 3.4 * u, WHITE);
      break;
    }
    case "spiral": { // dizzy: a spiral swirl
      const pts: P2[] = []; for (let i = 0; i <= 40; i++) { const a = i * 0.42 * side + (shake % 2) * 1.2, r = (1 + i * 0.25) * u; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
      p.ell(x, y, 11 * u, 11 * u, WHITE, 3 * u); p.stroke(pts, 2.4 * u);
      break;
    }
    case "bigSpiral": { // a HUGE dizzy eyeball: a swirl that spins between two drawings
      const r = 24 * u, ox = side * 7 * u, cy = y - 12 * u - 2 * u, ph = (shake % 2) * 0.9;
      glow(p, x + ox, cy, r * 1.35, "#9af6ff", 0.4);
      p.ell(x + ox, cy, r, r * 1.05, WHITE, 4.8 * u);
      const pts: P2[] = []; for (let i = 0; i <= 64; i++) { const a = i * 0.36 * side + ph, rr = (1.5 + i * 0.3) * u; pts.push([x + ox + Math.cos(a) * rr, cy + Math.sin(a) * rr * 1.03]); }
      p.stroke(pts, 3.1 * u);
      break;
    }
    case "x": { p.stroke([[x - 7 * u, y - 6 * u], [x + 7 * u, y + 6 * u]], 4 * u); p.stroke([[x + 7 * u, y - 6 * u], [x - 7 * u, y + 6 * u]], 4 * u); break; }
    case "sparkle": { // baby: big glossy eyes with two highlights
      p.ell(x, y - u, 10 * u, 12 * u, INK, 0);
      p.ell(x - 3 * u, y - 5 * u, 3.6 * u, 4 * u, WHITE, 0); p.dot(x + 3.5 * u, y + 3.5 * u, 1.8 * u, WHITE);
      break;
    }
    case "down": { // looking down (reading / peering at his knuckles): lids half over pupils that sit low
      const wpts = ellPts(x, y, 10 * u, 9.5 * u, 30);
      p.poly(wpts, WHITE, 0);
      p.clip(wpts, () => { p.ell(x + lx * 3 * u, y + 4.5 * u, 4.8 * u, 5.2 * u, INK, 0); p.dot(x + lx * 3 * u - 1.4 * u, y + 2.8 * u, 1.3 * u, WHITE); p.poly([[x - 14 * u, y - 13 * u], [x + 14 * u, y - 13 * u], [x + 14 * u, y - 2 * u], [x - 14 * u, y - 2 * u]], lidCol, 0); });
      p.poly(wpts, null, 2.4 * u);
      p.stroke(thru([x - 11 * u, y - 1.4 * u], [x, y - 2.8 * u], [x + 11 * u, y - 1.4 * u], 8), 4 * u);
      break;
    }
    case "happy": p.arc(x, y + 3 * u, 9 * u, 8 * u, 200, 340, 4.4 * u); break;
    case "tight": { // laughing: squeezed shut arcs + a tear
      p.arc(x, y + 1 * u, 10 * u, 7 * u, 200, 340, 4.6 * u);
      p.ell(x + side * 9 * u, y + 7 * u, 2.6 * u, 3.8 * u, "#bfe8ff", 1.6 * u);
      break;
    }
    case "shut": { const o = side * 9 * u; p.stroke([[x - o, y - 6.5 * u], [x + o * 0.55, y], [x - o, y + 6.5 * u]], 4.4 * u); break; }
    case "side": {
      p.ell(x, y - u, 10 * u, 11 * u, WHITE, 3 * u);
      p.ell(x + 5 * u, y - u + ly * 3 * u, 4.4 * u, 5 * u, INK, 0);
      break;
    }
    case "blink": p.stroke(thru([x - 9.5 * u, y], [x, y + 2 * u], [x + 9.5 * u, y], 8), 3.8 * u); break;
  }
};
const mouth = (p: Pen, kind: MouthK, mx: number, my: number, u: number, k: number, shake: number) => {
  const sh = shake % 2 ? 1 : -1;
  switch (kind) {
    case "pucker": p.ell(mx + 3 * u, my + 2 * u, 4.4 * u, 4 * u, "#ff7a8a", 2.6 * u); p.dot(mx + 3 * u, my + 2 * u, 1.6 * u, MOUTH); break;
    case "grit": { const pts = rrect(mx - 14 * u, my - 4.5 * u, mx + 14 * u, my + 5.5 * u, 3.5 * u); p.poly(pts, WHITE, 3 * u); p.stroke([[mx - 13 * u, my + 0.5 * u], [mx + 13 * u, my + 0.5 * u]], 1.4 * u); for (let i = -2; i <= 2; i++) p.stroke([[mx + i * 5 * u, my - 4 * u], [mx + i * 5 * u, my + 5 * u]], 1.2 * u); break; }
    case "flat": p.stroke([[mx - 8 * u, my + 1.4 * u], [mx + 8 * u, my + 1.4 * u]], 3.6 * u); break;
    case "meh": p.stroke(thru([mx - 9 * u, my + 3 * u], [mx, my + 1 * u], [mx + 9 * u, my + 3 * u], 8), 3.4 * u); break;
    case "zap": { // THE MEME grimace: a huge rigid rectangle of teeth, both rows, gums, a lightning gap that chatters
      const w = 27 * u, h = 17 * u, y0 = my - 4 * u;
      const box = rrect(mx - w, y0 - h / 2, mx + w, y0 + h / 2, 5 * u);
      p.poly(box, "#ff8a9a", 0);
      p.clip(box, () => {
        p.poly(rrect(mx - w - 2 * u, y0 - h / 2 + 2.6 * u, mx + w + 2 * u, y0 - 0.6 * u + sh * 0.5 * u, u), WHITE, 0);
        p.poly(rrect(mx - w - 2 * u, y0 + 1.4 * u + sh * 0.5 * u, mx + w + 2 * u, y0 + h / 2 - 2.4 * u, u), WHITE, 0);
        p.stroke(zig([mx - w, y0 + 0.4 * u + sh * 0.5 * u], [mx + w, y0 + 0.4 * u - sh * 0.5 * u], 9, 0.9 * u, 3 + (shake % 2)), 1.8 * u, "#2a1846");
        for (let i = -4; i <= 4; i++) { p.stroke([[mx + i * 5.6 * u, y0 - h / 2], [mx + i * 5.6 * u, y0 - 0.6 * u]], 1.3 * u); p.stroke([[mx + i * 5.6 * u + 2.8 * u, y0 + 1.4 * u], [mx + i * 5.6 * u + 2.8 * u, y0 + h / 2]], 1.3 * u); }
      });
      p.poly(box, null, 3.8 * u);
      for (const s of [-1, 1]) p.stroke([[mx + s * (w + 1 * u), y0 - h * 0.2], [mx + s * (w + 4.5 * u), y0 - h * 0.45]], 2.2 * u); // tension creases
      break;
    }
    case "ooh": p.ell(mx, my + 1.5 * u, 4.4 * u, 5.6 * u, MOUTH, 2.8 * u); p.ell(mx, my + 4.5 * u, 2.6 * u, 1.8 * u, TONGUE, 0); break;
    case "squiggle": { const s: P2[] = []; for (let i = 0; i <= 14; i++) s.push([mx - 9 * u + i * 1.4 * u, my + 2.4 * u * Math.sin(i * 0.95) - i * 0.25 * u]); p.stroke(s, 3.4 * u); break; }
    case "smile": { const pts = [...thru([mx - 11 * u, my - 2 * u], [mx, my - 1 * u], [mx + 11 * u, my - 2 * u], 8), ...thru([mx + 11 * u, my - 2 * u], [mx, my + 9 * u], [mx - 11 * u, my - 2 * u], 10).slice(1)]; p.poly(pts, MOUTH, 0); p.clip(pts, () => p.ell(mx, my + 7 * u, 6 * u, 3.5 * u, TONGUE, 0)); p.poly(pts, null, 3 * u); break; }
    case "grin": { const pts = [...thru([mx - 15 * u, my - 4 * u], [mx, my - 2.5 * u], [mx + 15 * u, my - 4 * u], 10), ...thru([mx + 15 * u, my - 4 * u], [mx, my + 13 * u], [mx - 15 * u, my - 4 * u], 12).slice(1)]; p.poly(pts, MOUTH, 0); p.clip(pts, () => { p.ell(mx, my + 10 * u, 8 * u, 4 * u, TONGUE, 0); p.poly([[mx - 16 * u, my - 8 * u], [mx + 16 * u, my - 8 * u], [mx + 16 * u, my], [mx - 16 * u, my]], WHITE, 1.2 * u); }); p.poly(pts, null, 3.2 * u); break; }
    case "scream": { // a HUGE wobbling scream: tonsils, tongue, top teeth
      const w = 21 * u, h = (36 + 6 * cl01(k)) * u, top = my - 9 * u, pts: P2[] = [];
      for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2, r = 1 + 0.05 * Math.sin(a * 6 + sh); pts.push([mx + Math.cos(a) * w * r, top + h / 2 + Math.sin(a) * h / 2 * r]); }
      p.poly(pts, "#4a0c1c", 0);
      p.clip(pts, () => {
        p.ell(mx, top + h * 0.95, w * 0.8, h * 0.3, TONGUE, 2 * u);
        p.poly([[mx - w, top - 2 * u], [mx + w, top - 2 * u], [mx + w, top + 5 * u], [mx - w, top + 5 * u]], WHITE, 1.4 * u);
        p.ell(mx + sh * u, top + h * 0.3, 2.4 * u, 4 * u, "#ff5a78", 0);
      });
      p.poly(pts, null, 3.6 * u);
      break;
    }
    case "halfScream": { // screen-left half calm (a sip line), screen-right half SCREAMING
      p.stroke(thru([mx - 12 * u, my + 2 * u], [mx - 6 * u, my + 3.5 * u], [mx, my + 2 * u], 6), 3.2 * u);
      const pts = [...thru([mx, my - 2 * u], [mx + 9 * u, my - 7 * u], [mx + 16 * u, my - 4 * u], 8), ...thru([mx + 16 * u, my - 4 * u], [mx + 12 * u, my + 16 * u], [mx, my + 4 * u], 10).slice(1)];
      p.poly(pts, "#4a0c1c", 0); p.clip(pts, () => { p.ell(mx + 9 * u, my + 12 * u, 7 * u, 4 * u, TONGUE, 0); p.poly([[mx, my - 9 * u], [mx + 18 * u, my - 9 * u], [mx + 18 * u, my - 3 * u], [mx, my - 3 * u]], WHITE, 1 * u); }); p.poly(pts, null, 3.2 * u);
      break;
    }
    case "sip": p.stroke(thru([mx - 6 * u, my + 3 * u], [mx, my + 5.5 * u], [mx + 6 * u, my + 3 * u], 8), 3.2 * u); break;
    case "smirk": p.stroke(thru([mx - 10 * u, my + 2 * u], [mx, my + 2.4 * u], [mx + 10 * u, my - 4 * u], 8), 3.8 * u); p.stroke([[mx + 10 * u, my - 4 * u], [mx + 12.5 * u, my - 1.5 * u]], 2.4 * u); break;
    case "laugh": { // head-back guffaw: a wide open D mouth
      const w = 18 * u, h = (17 + 5 * sh * 0.5) * u;
      const pts = [...thru([mx - w, my - 4 * u], [mx, my - 6 * u], [mx + w, my - 4 * u], 10), ...thru([mx + w, my - 4 * u], [mx, my - 4 * u + h * 1.5], [mx - w, my - 4 * u], 12).slice(1)];
      p.poly(pts, MOUTH, 0); p.clip(pts, () => { p.ell(mx, my + h * 0.95, 10 * u, 5 * u, TONGUE, 0); p.poly([[mx - w, my - 9 * u], [mx + w, my - 9 * u], [mx + w, my - 0.5 * u], [mx - w, my - 0.5 * u]], WHITE, 1.2 * u); }); p.poly(pts, null, 3.4 * u);
      break;
    }
    case "O": { // THE MEME mouth: a PERFECT round "O" (the bubble shape again), tongue + throat dark, lips ringed
      const r = 15 * u * (0.6 + 0.4 * Math.min(1.25, k)), cy = my + 5 * u;
      p.ell(mx, cy, r * 1.12, r * 1.12, "#ff9aa8", 3.4 * u);
      p.ell(mx, cy, r * 0.8, r * 0.8, "#3a0818", 3 * u);
      p.clip(ellPts(mx, cy, r * 0.8, r * 0.8, 30), () => { p.ell(mx, cy + r * 0.75, r * 0.55, r * 0.32, TONGUE, 0); p.ell(mx, cy - r * 0.45, r * 0.12, r * 0.2, "#ff5a78", 0); });
      p.stroke(thru([mx - r * 0.7, cy - r * 0.72], [mx - r * 0.35, cy - r * 0.98], [mx, cy - r * 1.02], 6), 1.8 * u, rgba(WHITE, 0.8));
      break;
    }
    case "tongue": { // concentration: a pressed smile with the tongue poking out of the corner
      p.stroke(thru([mx - 9 * u, my + 1 * u], [mx, my + 3 * u], [mx + 9 * u, my], 8), 3.4 * u);
      p.ell(mx + 8 * u, my + 3.4 * u, 3.6 * u, 4.2 * u, TONGUE, 2.4 * u); p.stroke([[mx + 8 * u, my + 1.5 * u], [mx + 8 * u, my + 5 * u]], 1 * u, rgba("#a02040", 0.7));
      break;
    }
    case "content": { // smug: a wide closed self-satisfied smile, both corners curled up hard
      p.stroke(thru([mx - 15 * u, my - 3 * u], [mx, my + 6 * u], [mx + 15 * u, my - 3 * u], 10), 3.8 * u);
      for (const s2 of [-1, 1]) p.stroke(thru([mx + s2 * 15 * u, my - 3 * u], [mx + s2 * 17.5 * u, my - 4.5 * u], [mx + s2 * 17 * u, my - 7 * u], 4), 2.8 * u);
      break;
    }
    case "pout": { const pts = thru([mx - 8 * u, my + 4 * u], [mx, my - 1.5 * u], [mx + 8 * u, my + 4 * u], 8); p.stroke(pts, 3.6 * u); p.ell(mx, my + 5.4 * u, 3.6 * u, 1.6 * u, "#ff8a9a", 1.4 * u); break; }
    case "yawn": { p.ell(mx, my + 5 * u, 9 * u, 12 * u, "#4a0c1c", 3 * u); p.clip(ellPts(mx, my + 5 * u, 9 * u, 12 * u, 30), () => p.ell(mx, my + 14 * u, 6 * u, 4 * u, TONGUE, 0)); break; }
    case "shh": { p.ell(mx, my + 2 * u, 4.6 * u, 3.6 * u, "#d8506a", 2.6 * u); p.stroke([[mx - 2 * u, my + 2 * u], [mx + 2 * u, my + 2 * u]], 1.4 * u, MOUTH); break; }
    case "drop": { // the jaw DROPS: a long hanging oval
      const w = 11 * u, h = (24 + 10 * cl01(k)) * u;
      p.ell(mx, my + h * 0.42, w, h * 0.55, "#4a0c1c", 3.4 * u);
      p.clip(ellPts(mx, my + h * 0.42, w, h * 0.55, 30), () => { p.ell(mx, my + h * 0.85, w * 0.8, h * 0.22, TONGUE, 0); p.poly([[mx - w, my - 2 * u], [mx + w, my - 2 * u], [mx + w, my + 3 * u], [mx - w, my + 3 * u]], WHITE, 1 * u); });
      break;
    }
    case "beam": { const pts = [...thru([mx - 17 * u, my - 4 * u], [mx, my - 1 * u], [mx + 17 * u, my - 4 * u], 10), ...thru([mx + 17 * u, my - 4 * u], [mx, my + 16 * u], [mx - 17 * u, my - 4 * u], 12).slice(1)]; p.poly(pts, MOUTH, 0); p.clip(pts, () => { p.ell(mx, my + 13 * u, 9 * u, 5 * u, TONGUE, 0); p.poly([[mx - 18 * u, my - 8 * u], [mx + 18 * u, my - 8 * u], [mx + 18 * u, my + 1.5 * u], [mx - 18 * u, my + 1.5 * u]], WHITE, 1.2 * u); }); p.poly(pts, null, 3.2 * u); break; }
    case "bawl": { // a baby BAWL: a wide wailing trapezoid mouth, wobbling tongue
      const w = 17 * u, h = (19 + 3 * sh) * u, pts = [...thru([mx - w, my - 3 * u], [mx, my + 1 * u], [mx + w, my - 3 * u], 10), ...thru([mx + w, my - 3 * u], [mx, my + h * 1.35], [mx - w, my - 3 * u], 12).slice(1)];
      p.poly(pts, "#4a0c1c", 0); p.clip(pts, () => { p.ell(mx + sh * u, my + h * 0.95, 9 * u, 5 * u, TONGUE, 0); p.ell(mx, my + 2.5 * u, 2.4 * u, 3.6 * u, "#ff5a78", 0); }); p.poly(pts, null, 3.2 * u);
      break;
    }
    case "wail": { // a crumpled SOB: a wide downturned open frown, the lower lip quivering
      const w = 17 * u, pts: P2[] = [...thru([mx - w, my + 8 * u], [mx, my - 6 * u], [mx + w, my + 8 * u], 12)];
      for (let i = 0; i <= 12; i++) { const x = mx + w - (2 * w * i) / 12; pts.push([x, my + 8 * u + 3 * u * Math.sin((i / 12) * Math.PI) * 0.4 + (i % 2 ? 1 : -1) * 0.9 * u * sh]); }
      p.poly(pts, "#4a0c1c", 0); p.clip(pts, () => p.ell(mx, my + 10 * u, 9 * u, 3 * u, TONGUE, 0)); p.poly(pts, null, 3.2 * u);
      break;
    }
    case "puffed": p.ell(mx, my + 3 * u, 5 * u, 3.4 * u, "#d8506a", 2.6 * u); break; // lips clamped shut round held air
    case "talk": { // a big professional open smile (teeth + tongue): the "Enjoy your flight" flap
      const pts = [...thru([mx - 17 * u, my - 4 * u], [mx, my - 2 * u], [mx + 17 * u, my - 4 * u], 10), ...thru([mx + 17 * u, my - 4 * u], [mx, my + 22 * u], [mx - 17 * u, my - 4 * u], 12).slice(1)];
      p.poly(pts, MOUTH, 0); p.clip(pts, () => { p.ell(mx, my + 17 * u, 9 * u, 5.5 * u, TONGUE, 0); p.poly([[mx - 18 * u, my - 8 * u], [mx + 18 * u, my - 8 * u], [mx + 18 * u, my + 1.5 * u], [mx - 18 * u, my + 1.5 * u]], WHITE, 1.2 * u); }); p.poly(pts, null, 3.2 * u);
      break;
    }
    case "eeee": { // THE MEME grimace: an ultra-wide "EEEE": lips pulled back + DOWN at the corners, both rows of teeth
      // clamped, a chattering gap, gums, the corners dimpled with tension creases (shake = the two-drawing chatter)
      const w = 30 * u, h = 15 * u, y0 = my + 1 * u, droop = 7 * u;
      const top = thru([mx - w, y0 + droop * 0.6], [mx, y0 - h * 0.62], [mx + w, y0 + droop * 0.6], 16);
      const bot = thru([mx + w, y0 + droop * 0.6], [mx, y0 + h * 0.75], [mx - w, y0 + droop * 0.6], 16).slice(1);
      const lip = [...top, ...bot];
      p.poly(lip, "#ff8c9c", 0);
      p.clip(lip, () => {
        p.poly([[mx - w - 4 * u, y0 - h], [mx + w + 4 * u, y0 - h], [mx + w + 4 * u, y0 + h], [mx - w - 4 * u, y0 + h]], "#ff7088", 0);
        const tt = thru([mx - w * 0.92, y0 + droop * 0.5], [mx, y0 - h * 0.42], [mx + w * 0.92, y0 + droop * 0.5], 14);
        const tb = thru([mx + w * 0.92, y0 + droop * 0.5], [mx, y0 + h * 0.55], [mx - w * 0.92, y0 + droop * 0.5], 14).slice(1);
        const teeth = [...tt, ...tb];
        p.poly(teeth, WHITE, 0);
        p.clip(teeth, () => {
          const gap = thru([mx - w, y0 + droop * 0.55 + sh * 0.4 * u], [mx, y0 + 0.8 * u - sh * 0.4 * u], [mx + w, y0 + droop * 0.55 + sh * 0.4 * u], 14);
          p.stroke(gap, 2.2 * u, "#3a1030");
          for (let i = -6; i <= 6; i++) { const xx = mx + i * 4.6 * u, yy = y0 + droop * 0.6 * (i / 6) ** 2; p.stroke([[xx, yy - h], [xx + 0.4 * u, yy + 0.8 * u]], 1.2 * u); p.stroke([[xx + 2.3 * u, yy + 0.9 * u], [xx + 2.5 * u, yy + h]], 1.2 * u); }
          p.ell(mx, y0 - h * 0.3, w * 0.7, h * 0.18, rgba("#ffffff", 0.6), 0);
        });
        p.poly(teeth, null, 2.2 * u);
      });
      p.poly(lip, null, 3.8 * u);
      for (const s2 of [-1, 1]) { // tension creases + dimples at the corners
        p.stroke([[mx + s2 * (w + 1 * u), y0 + droop * 0.6 - 3 * u], [mx + s2 * (w + 6 * u), y0 + droop * 0.6 - 8 * u]], 2.2 * u);
        p.stroke([[mx + s2 * (w + 1.5 * u), y0 + droop * 0.6 + 2 * u], [mx + s2 * (w + 6 * u), y0 + droop * 0.6 + 6 * u]], 2.2 * u);
        p.arc(mx + s2 * 12 * u, y0 + h + 4 * u, 6 * u, 2.4 * u, 20, 160, 1.6 * u, rgba(INK, 0.6)); // chin strain
      }
      break;
    }
    case "tongueBig": { // pure gamer concentration: lips pressed sideways, a BIG tongue poking out of the corner
      p.stroke(thru([mx - 11 * u, my + 2 * u], [mx - 1 * u, my + 3.5 * u], [mx + 9 * u, my - 0.5 * u], 8), 3.6 * u);
      local(p, mx + 8 * u, my + 2 * u, 0.5 + (shake % 2) * 0.12, () => {
        const tg: P2[] = [...thru([-5 * u, 0], [-6.5 * u, 8 * u], [0, 12 * u], 8), ...thru([0, 12 * u], [6.5 * u, 8 * u], [5 * u, 0], 8).slice(1)];
        p.poly(tg, TONGUE, 2.6 * u); p.stroke([[0, 2 * u], [0, 8 * u]], 1.2 * u, rgba("#a02040", 0.7));
      });
      break;
    }
    case "pressed": { // lips clamped hard: a thin flat line, dimpled corners, a puffed-cheek tension crease
      p.stroke(thru([mx - 9 * u, my + 2.5 * u], [mx, my + 1.6 * u], [mx + 9 * u, my + 2.5 * u], 8), 3.8 * u);
      for (const s2 of [-1, 1]) { p.stroke([[mx + s2 * 10.5 * u, my + 0.4 * u], [mx + s2 * 12.5 * u, my + 3.6 * u]], 2.4 * u); p.stroke(thru([mx + s2 * 17 * u, my - 6 * u], [mx + s2 * 20 * u, my + 1 * u], [mx + s2 * 17 * u, my + 8 * u], 6), 1.8 * u, rgba(INK, 0.5)); }
      break;
    }
    case "tiny": p.stroke(thru([mx - 6 * u, my + 2 * u], [mx, my + 4.2 * u], [mx + 6 * u, my + 1.5 * u], 8), 3 * u); break;
    case "snore": { // a slack open snore: a soft round "o" with a drool corner
      p.ell(mx + 2 * u, my + 4 * u, 6 * u, 7.5 * u * (0.7 + 0.3 * cl01(k)), "#4a0c1c", 2.8 * u);
      p.clip(ellPts(mx + 2 * u, my + 4 * u, 6 * u, 7.5 * u * (0.7 + 0.3 * cl01(k)), 30), () => p.ell(mx + 2 * u, my + 9 * u, 4.5 * u, 3 * u, TONGUE, 0));
      p.ell(mx + 8.5 * u, my + 9 * u, 1.6 * u, 2.6 * u, "#bfe8ff", 1.2 * u);
      break;
    }
    case "talkFlat": { // a deadpan talking flap: a flat-topped small open slot
      const pts = [...thru([mx - 9 * u, my], [mx, my - 0.5 * u], [mx + 9 * u, my], 8), ...thru([mx + 9 * u, my], [mx, my + 9 * u], [mx - 9 * u, my], 8).slice(1)];
      p.poly(pts, MOUTH, 2.8 * u); p.clip(pts, () => p.ell(mx, my + 8 * u, 5 * u, 3 * u, TONGUE, 0));
      break;
    }
    case "honk": { // a furious little honk: a puckered blast
      p.ell(mx, my + 3 * u, 6.5 * u, 5 * u, "#4a0c1c", 3 * u); p.ell(mx, my + 3 * u, 2.5 * u, 1.8 * u, TONGUE, 0);
      break;
    }
    case "squish": { const pts = ellPts(mx + 4 * u, my, 7 * u, 3 * u, 20, -0.25); p.poly(pts, MOUTH, 2.6 * u); break; }
    case "wobble": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([mx - 10 * u + i * 1.65 * u, my + 2 * u + 1.7 * u * Math.sin(i * 1.6 + (shake % 2) * 0.9) - 2.5 * u * Math.sin((i / 12) * Math.PI)]); p.stroke(s, 3.4 * u); break; }
  }
};
export type FaceOpt = { nose?: string; noseGlow?: number; noBrow?: boolean; shift?: number; mouthDy?: number; skipMouth?: boolean; noNose?: boolean; browCol?: string; browW?: number; /** skip the expression's pink cheek glow (BEAN draws his own exact blush discs) */ noBlush?: boolean };
/** the face: eyes + brows + nose + mouth (head centre 0,0, half-width a). shift = 3/4 turn (-1..1, face toward screen +-x) */
export const face = (p: Pen, f: FaceS, a: number, skin: string, lid: number, opt: FaceOpt = {}) => {
  const u = a / 50, D = EXPR[f.e], look = f.look ?? [0, 0], k = f.k ?? 1, shake = f.shake ?? 0, sx = (opt.shift ?? 0) * a * 0.45;
  const ex = 0.37 * a * (1 - 0.2 * Math.abs(opt.shift ?? 0)), ey = -0.05 * a;
  if (D.blush && !opt.noBlush) for (const s of [-1, 1]) glow(p, sx + s * 0.6 * a, 0.3 * a, 0.27 * a, BLUSH, 0.55 * D.blush);
  for (const s of [-1, 1]) {
    const x = sx + s * ex;
    let ek = D.eye[s < 0 ? 0 : 1];
    if (f.wink === s) ek = "happy";
    if (lid >= 1 && ["wide", "round", "half", "lazy", "angry", "sly", "side", "down", "sparkle"].includes(ek)) ek = "blink";
    else if (lid > 0 && (ek === "wide" || ek === "round")) ek = "half";
    eye(p, ek, x, ey, u, s, f.cross ? [-s * 0.95, 0.35] : look, k, shake, skin);
    if (opt.noBrow) continue;
    const bw = D.brow[s < 0 ? 0 : 1], big = ek === "wide" || ek === "bulge" || ek === "zap" || ek === "bubble" || ek === "pop";
    const by = ey - (big ? 23 : 18) * u - (ek === "zap" ? 12 * u : ek === "pop" ? 22 * u : ek === "eeee" ? 16 * u : 0);
    const b0: P2 = [x - s * 8 * u, by + bw[0] * u], b1: P2 = [x + s * 9 * u, by + bw[1] * u];
    if (ek === "zap" || ek === "eeee") p.stroke(zig(b0, b1, 4, 2.2 * u, s + 5 + (shake % 2)), 5 * u);
    else tapered(p, b0, b1, 6 * u * (opt.browW ?? 1), 3.4 * u * (opt.browW ?? 1), opt.browCol ?? INK);
  }
  const nb = opt.nose ?? mul(skin, [0.97, 0.86, 0.85]), ng = opt.noseGlow ?? 0;
  if (opt.noNose) { if (!opt.skipMouth) mouth(p, D.mouth, sx * 0.9, 0.45 * a + (opt.mouthDy ?? 0) * u, u, k, shake); return; }
  if (ng > 0.01) { glow(p, sx * 1.05, 0.17 * a, 34 * u, "#fff27a", 0.9 * ng); glow(p, sx * 1.05, 0.17 * a, 16 * u, "#ffffff", 0.9 * ng); }
  p.ell(sx * 1.05, 0.17 * a, 6.6 * u * (1 + 0.25 * ng), 5.4 * u * (1 + 0.25 * ng), ng > 0.01 ? "#ff6a5a" : nb, 2.2 * u);
  p.dot(sx * 1.05 - 2 * u, 0.14 * a - 1.4 * u, 1.5 * u * (1 + ng), "rgba(255,255,255,0.85)");
  if (ng > 0.01) for (let i = 0; i < 8; i++) { const an = (i / 8) * Math.PI * 2 + 0.3; p.stroke([[sx * 1.05 + Math.cos(an) * 10 * u, 0.17 * a + Math.sin(an) * 9 * u], [sx * 1.05 + Math.cos(an) * 15 * u, 0.17 * a + Math.sin(an) * 13.5 * u]], 1.8 * u, "#fff27a"); }
  if (!opt.skipMouth) mouth(p, D.mouth, sx * 0.9, 0.45 * a + (opt.mouthDy ?? 0) * u, u, k, shake);
};
