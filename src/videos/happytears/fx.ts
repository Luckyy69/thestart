// OWNER: agent c (cast + fx). Every EFFECT card for "Happytears" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, shoeAt, headScr):
//   THE RUN DUST (shot 2, puppyAt.run 91-118): little ROUND grass-dust puffs kicked up behind the running puppy (soft cream balls, a few tiny
//     round grass flecks), fading as they go.
//   THE CATCH PUFFS (shot 2, catchAt.impact ON 124): a soft round "fwump" ring + two round puffs either side of BEAN + the puppy.
//   THE HEART BURST (shot 4, heartsAt 398-424): round sparkle HEARTS (heart / heartHi, ink rim) + twinkles bursting out round BEAN + the puppy
//     (never over a face).
//   THE PLIP (shot 4, sobAt.plip 580-592): ONE BIG round cartoon tear drop dropping off BEAN's jaw (screen-left) and falling to the grass;
//     THE SPLASH ON 592 (sobAt.splash): a round splash crown of droplets + two twinkles; THE HIC ON 588 (sobAt.hic): one small round twinkle
//     beside his head.
//   THE BULB FLASH (shot 3, bulbFlashAt ON 270): a round white flash ring bursting out round EVERY bulb as they pop on together (QA fix B2;
//     PAL no longer claps, so there are no clap rings).
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face; nothing tube- or stick-shaped.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, HY_PAL, YARD, GROUND_Y, BULB_N, puppyAt, catchAt, heartsAt, sobAt, bulbFlashAt, bulbPt, inShot } from "./story";
import { headScr, headAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = HY_PAL;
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

/** a round SHOCK / CLAP RING (canvas 512), u = its growth */
const ring = (g: G, k: number, u: number, flat = 0.35) => { g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#ffffff"; g.lineWidth = 18; g.beginPath(); g.ellipse(256, 256, 90 + 130 * u, (90 + 130 * u) * flat, 0, 0, TAU); g.stroke(); g.restore(); };
/** one round cartoon HEART (canvas units, centre x, y, size r) with an ink rim + a shine */
const heart = (g: G, x: number, y: number, r: number) => {
  const path = () => { g.beginPath(); g.moveTo(x, y + r * 0.9); g.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.75, y - r * 1.15, x, y - r * 0.45); g.bezierCurveTo(x + r * 0.75, y - r * 1.15, x + r * 1.5, y - r * 0.1, x, y + r * 0.9); g.closePath(); };
  g.lineJoin = "round"; path(); g.fillStyle = P.heart; g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.22; g.stroke();
  g.fillStyle = P.heartHi; g.beginPath(); g.ellipse(x - r * 0.42, y - r * 0.42, r * 0.22, r * 0.14, -0.6, 0, TAU); g.fill();
};
/** a 4-point round TWINKLE (canvas units) */
const twinkle = (g: G, x: number, y: number, r: number) => {
  g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, rr = i % 2 ? r * 0.32 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath();
  g.fillStyle = P.sparkle; g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.2; g.lineJoin = "round"; g.stroke();
};
/** THE HEART BURST (canvas 1024, centred between BEAN + the puppy): hearts flying OUT on a ring (the centre stays empty: the faces) */
const hearts = (g: G, k: number, u: number) => {
  g.save(); g.globalAlpha = cl(k);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.08 + 0.84 * (i / 8)), R = 300 + 170 * u + (i % 2) * 40; heart(g, 512 + Math.cos(a) * R, 560 + Math.sin(a) * R, 34 + (i % 3) * 8); }
  for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.15 + 0.7 * (i / 5)), R = 420 + 160 * u; twinkle(g, 512 + Math.cos(a) * R, 560 + Math.sin(a) * R, 20); }
  g.restore();
};
/** ONE BIG round tear drop (canvas 256) */
const tearDrop = (g: G, k: number) => {
  g.save(); g.globalAlpha = cl(k); const x = 128, y = 150, r = 70; g.beginPath();
  for (let j = 0; j <= 32; j++) { const a = (j / 32) * TAU, pull = Math.max(0, -Math.sin(a)); g.lineTo(x + r * Math.cos(a) * (1 - 0.7 * pull), y + r * Math.sin(a) - pull * r * 0.95); }
  g.closePath(); g.fillStyle = P.tear; g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  g.fillStyle = P.tearHi; g.beginPath(); g.ellipse(x - 22, y - 8, 16, 11, -0.5, 0, TAU); g.fill(); g.restore();
};
/** THE SPLASH CROWN (canvas 512): round droplets thrown up + out in a crown, two twinkles */
const splash = (g: G, k: number, u: number) => {
  g.save(); g.globalAlpha = cl(k);
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.1 + 0.8 * (i / 6)), R = 70 + 120 * u, x = 256 + Math.cos(a) * R, y = 330 + Math.sin(a) * R * 0.9 + 60 * u * u; g.fillStyle = INK; g.beginPath(); g.arc(x, y, 19, 0, TAU); g.fill(); g.fillStyle = P.tear; g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill(); }
  twinkle(g, 140, 160 - 30 * u, 26); twinkle(g, 380, 140 - 30 * u, 20);
  g.restore();
};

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
  const gy = YARD[1] + GROUND_Y;
  // ---- THE RUN DUST (shot 2): round puffs kicked up behind the running puppy ----
  const Pu = puppyAt(t);
  if (id === 2 && Pu.run > 0.02) {
    for (let i = 0; i < 3; i++) {
      const age = ((f - 91) / 4 + i / 3) % 1, a = Pu.run * (1 - age) * 0.9, Pt: V3 = [Pu.p[0] + 0.12 + 0.25 * age, gy + 0.05 + 0.06 * age, Pu.p[2] - 0.1 - 0.2 * age], w = 0.1 + 0.12 * age;
      card(`hyRun|${i}|${q8(a)}|${q8(age)}`, (p) => cloud(p.g, [[256, 290, 120], [175, 322, 82], [337, 322, 82]], P.dust, "#ffffff", 10, a, P.dustShade), Pt, w, w, 0.03);
    }
  }
  // ---- THE CATCH PUFFS (shot 2, ON 124) ----
  const Ca = catchAt(t);
  if (id === 2 && Ca.impact > 0.02) {
    const H = headAt(id, t, "bean"), u = 1 - Ca.impact;
    card(`hyFwump|${q8(Ca.impact)}`, (p) => ring(p.g, Ca.impact * 0.7, u, 0.9), at(Pu.p, 0.06, -0.02, 0.06), 0.8, 0.8, 0.1); // round the caught puppy (not a pale blob on his chest)
    for (const sd of [-1, 1]) card(`hyCatchPuff|${sd}|${q8(Ca.impact)}`, (p) => cloud(p.g, [[256, 290, 120], [175, 322, 82], [337, 322, 82]], P.dust, "#ffffff", 10, Ca.impact, P.dustShade), at(H, sd * (0.35 + 0.15 * u), -0.4, 0.05), 0.18, 0.18, 0.08);
  }
  // ---- THE HEART BURST (shot 4) ----
  const Ht = heartsAt(t);
  if (id === 4 && Ht.k > 0.02) { const H = headAt(id, t, "bean"), Pt = at(H, 0.1, 0.05, 0.05), u = Math.round(Ht.u * 16) / 16; card(`hyHearts|${q8(Ht.k)}|${u}`, (p) => hearts(p.g, Ht.k, u), Pt, 1.3, 1.3, 0.1, { cw: 1024, ch: 1024 }); }
  // ---- THE PLIP + SPLASH + HIC (shot 4) ----
  const Sb = sobAt(t);
  if (id === 4 && Sb.plip >= 0.2) {
    const H = headAt(id, t, "bean"), u = (Sb.plip - 0.2) / 0.8, y0 = H[1] - 0.12, y = y0 + (gy + 0.03 - y0) * u * u, Pt: V3 = [H[0] - 0.09, y, H[2] + 0.04];
    card(`hyPlip|${q8(u)}`, (p) => tearDrop(p.g, 1), Pt, 0.07, 0.07, 0.04, { cw: 256, ch: 256 });
  }
  if (id === 4 && Sb.splash > 0.02) { const H = headAt(id, t, "bean"), u = 1 - Sb.splash; card(`hySplash|${q8(Sb.splash)}`, (p) => splash(p.g, Sb.splash, u), [H[0] - 0.09, gy + 0.06, H[2] + 0.04], 0.3, 0.3, 0.04); }
  if (id === 4 && Sb.hic > 0.02) { const H = headAt(id, t, "bean"), Pt = at(H, -0.3, 0.12, 0.02), k = guard(Pt, 0.1) * Sb.hic; if (k > 0.03) card(`hyHic|${q8(k)}`, (p) => { p.g.save(); p.g.globalAlpha = k; twinkle(p.g, 256, 256, 150); p.g.restore(); }, Pt, 0.1, 0.1, 0.03); }
  // ---- THE BULB FLASH (shot 3, ON 270): a round flash ring round every bulb as they all pop on together ----
  const Bf = bulbFlashAt(t);
  if (id === 3 && Bf.k > 0.02) {
    const u = Math.round(Bf.u * 12) / 12;
    for (let i = 0; i < BULB_N; i++) { const Pt = bulbPt(i), k = guard(Pt, 0.9, 1.05) * Bf.k; if (k > 0.03) card(`hyBulbFlash|${i}|${q8(k)}|${u}`, (p) => ring(p.g, k, u, 1), Pt, 0.9, 0.9, 0.05); }
  }
  return out;
};
