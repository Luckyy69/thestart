// OWNER: agent c (cast + fx). Every EFFECT card for "Fearsmell" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (nosePt, headAt, padAt, trayAt3, signHomeAt, signPoofAt):
//   THE SMELL PUFFS (puffAt): soft ROUND green-grey puffs (2-3 overlapping round blobs, a light ink edge: never a wavy tube / hose / straw)
//     travelling along a soft ARC from the jar's mouth (jarMouthPt) or a nose to a nose (cast nosePt), growing in, shrinking into the nose.
//     THE NOSE DOMINO (shot 4): jar -> SCI B -> PIP -> PAL -> drifting to BEAN, bumping his collar ON 612, fizzling 612-622.
//   THE PAD HOPS (shot 2): the four cotton pads hop (staggered arcs) from PAL's + PIP's armpits onto SCI B's tray 114-128 (padHopU), then from
//     the tipped tray into THE FEAR JAR 160-172 (padsAt.toJar).
//   THE POPCORN HOPS: a few kernels hop out of the bowls ON the ghost's boo 157 (popcornAt.spill).
//   THE RING BURST (popAt.ring 469-481): a ring of little sparkles expanding round BEAN's head ON "wide".
//   THE DOMINO POP STARS: little yellow stars round each popper's head ON its pop (558 / 566 / 576).
//   THE FOLLOW SPARKLE (640) + THE POOF: ONE round LIGHT cloud over the whole sign 703-713 (opaque at 703-705 while board + pole vanish
//     together ON 704 under it), then shrinking + fading.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face (the puffs only touch a NOSE as they shrink into it).
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, FS_PAL, FOLLOW_W, DOMINO_POP, puffAt, PuffEnd, padsAt, popcornAt, popAt, followAt, jarMouthPt, fearJarPt, wob, inShot } from "./story";
import { signHomeAt, signPoofAt, headAt, headScr, nosePt, padAt, padHopU, trayAt3, handAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm2 = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = FS_PAL;
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a soft arc a -> b (u 0..1) lifted by hop metres in the middle */
const arc = (a: V3, b: V3, u: number, hop: number): V3 => at(mix3(a, b, u), 0, hop * Math.sin(Math.PI * u), 0);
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

/** ONE SMELL PUFF (canvas 512 x 512): 3 overlapping round green-grey blobs with a light ink edge */
const puff = (g: G, k: number, wig: number) => {
  if (k < 0.02) return;
  const r = 120 * k;
  cloud(g, [[256 - r * 0.55, 270 + 10 * wig, r * 0.7], [256 + r * 0.5, 262 - 10 * wig, r * 0.75], [256, 236, r * 0.85]], P.puff, P.puffHi, 5, 0.92, P.puffDk);
};
/** a tiny round cotton pad (canvas 256 x 256) */
const pad = (g: G) => { g.fillStyle = INK; g.beginPath(); g.ellipse(128, 128, 104, 82, 0, 0, TAU); g.fill(); g.fillStyle = P.pad; g.beginPath(); g.ellipse(128, 128, 94, 72, 0, 0, TAU); g.fill(); g.fillStyle = P.padDk; g.beginPath(); g.ellipse(140, 146, 50, 26, 0, 0, TAU); g.fill(); };
/** a popcorn kernel (canvas 256 x 256) */
const kernel = (g: G) => cloud(g, [[110, 130, 60], [150, 120, 56], [130, 96, 50]], P.corn, "#ffffff", 8, 1, P.cornDk);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft });
  };
  // ---- THE SCREEN GUARD: an fx item fades (never pops) as it nears a FACE, the hook band (0-78) or the watermark corner ----
  const B = camB(id, Math.max(0, f));
  const heads = inShot(id).map((w) => headScr(id, t, w));
  const guard = (Pt: V3, size: number, faceK = 1.05, faces = true) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    if (faces) for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); }
    if (f < 78 && id === 1) k *= cl((y - h - 0.37 * 2560) / 40);
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  // ---- THE SMELL PUFFS ----
  // every flight is a soft BEZIER that comes INTO a nose from BELOW (and leaves a nose downward): never across an eye; the puff is
  // nose-sized as it nears / leaves a nose, a little trail of two smaller round puffs behind it (round blobs: never a tube)
  const end = (e: PuffEnd): V3 => (e === "jar" ? jarMouthPt(id) : nosePt(id, t, e));
  // (jar -> nose: rises, then comes in SIDEWAYS at nose height (between the eye and the mouth); nose -> nose: leaves + arrives nearly
  // level, sagging a little in between (under the faces' eye lines))
  const bez = (P0: V3, P1: V3, P2: V3, P3: V3, u: number): V3 => {
    const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    return [0, 1, 2].map((j) => a * P0[j] + b * P1[j] + c * P2[j] + d * P3[j]) as V3;
  };
  const flight = (a: V3, b: V3, u: number, fromJar: boolean): V3 => {
    const dx = b[0] - a[0];
    if (fromJar) return bez(a, at(a, dx * 0.1, (b[1] - a[1]) * 0.7, 0), [b[0] - dx * 0.45, b[1], b[2] + (a[2] - b[2]) * 0.3], b, u);
    return bez(a, at(a, dx * 0.35, -0.06, 0.02), at(b, -dx * 0.35, -0.06, 0.02), b, u);
  };
  /** the puff's size factor along its flight: grows out of the jar (or out of a nose small), shrinks to nose size into the nose */
  const sizeAt = (u: number, fromJar: boolean) => (fromJar ? 0.25 + 0.75 * sm2(u / 0.3) : 0.35 + 0.65 * sm2((u - 0.12) / 0.3)) * (1 - 0.68 * sm2((u - 0.5) / 0.45));
  /** the puff card width (m): a little bigger on the wide domino row so every hop reads at phone size */
  const PUFF_W = id === 4 ? 0.22 : 0.18;
  puffAt(t).forEach((Pf, i) => {
    if (Pf.k < 0.02) return;
    // (the PAL -> BEAN drift never enters a nose: it BONKS up under his puffed screen-left CHEEK (from below-front), keeps a readable size, squashes
    // ON the bump, then pops (the burst below))
    const drift = Pf.from === "pal" && Pf.to === "bean", fj = Pf.from === "jar", sq = 1 - 0.3 * Pf.bump, wig = Math.sin(f * 0.5 + i);
    const A = end(Pf.from), Bn = drift ? at(headAt(id, t, "bean"), -0.33, -0.16, 0.5) : end(Pf.to);
    for (const [du, sc, al] of [[0.2, 0.45, 0.55], [0.1, 0.65, 0.8], [0, 1, 1]] as [number, number, number][]) {
      const uu = Pf.u - du;
      if (uu < 0.02) continue;
      const Pt = flight(A, Bn, uu, fj), k = Pf.k * (drift ? 0.5 + 0.35 * sm2((uu - 0.1) / 0.3) : sizeAt(uu, fj)) * sc * (du > 0 ? al * cl(1 - Pf.bump * 2) : 1) * guard(Pt, 0.12, 1.05, false);
      if (k < 0.03) continue;
      card(`fsPuff|${q8(k)}|${Math.round(wig * 4)}|${q8(du ? 1 : sq)}`, (p) => puff(p.g, k, du ? 0 : wig), Pt, PUFF_W, PUFF_W * (du ? 1 : sq), 0.03 + du * 0.01);
    }
  });
  // ---- THE BONK POP (shot 4, 612-619): the drift puff bursts into little round puffs + a sparkle off BEAN's puffed cheek ----
  if (id === 4 && f >= 612 && f < 619) {
    const C0 = at(headAt(id, t, "bean"), -0.345, -0.16, 0.5), v = sm2((f - 612) / 6), a = 1 - sm2((f - 614) / 5);
    const puffs: [number, number, number][] = [];
    for (let i = 0; i < 6; i++) { const an = (i / 6) * TAU + 0.5, R = 40 + 150 * v; puffs.push([256 + Math.cos(an) * R, 256 + Math.sin(an) * R, 46 * (1 - 0.6 * v)]); }
    card(`fsBonk|${f}`, (p) => { cloud(p.g, puffs, P.puff, P.puffHi, 6, a, P.puffDk); drawSparkle(p.g, 256, 256, 90 * (1 - v), a, P.popStar); }, C0, 0.3, 0.3, 0.05);
  }
  // ---- THE PAD HOPS (shot 2) ----
  const Pd = padsAt(t);
  if (id === 2) {
    const tray = trayAt3(id, t) ?? fearJarPt(), jar = fearJarPt();
    for (let i = 0; i < 4; i++) {
      const u = padHopU(i, t);
      if (u > 0 && u < 1) { const Pt = arc(padAt(id, i, (110 + 3 * i) / FPS), at(tray, (i - 1.5) * 0.06, 0.02, 0), sm2(u), 0.22); card(`fsPad`, (p) => pad(p.g), Pt, 0.15, 0.15, 0.03, { cw: 256, ch: 256 }); }
      const v = cl((Pd.toJar * 12 - 2 * i) / 6);
      if (v > 0 && v < 1) { const Pt = arc(at(tray, (i - 1.5) * 0.06, 0.02, 0), at(jar, 0, 0.12, 0), sm2(v), 0.18); card(`fsPad`, (p) => pad(p.g), Pt, 0.15, 0.15, 0.03, { cw: 256, ch: 256 }); }
    }
  }
  // ---- THE POPCORN HOPS (the boo, shot 2) ----
  for (const who of ["pal", "pip"] as const) {
    const sp = popcornAt(t, who).spill;
    if (id !== 2 || sp < 0.03) continue;
    const a = handAt(id, t, "R", who), b = handAt(id, t, "L", who), c = at(mix3(a, b, 0.5), 0, 0.08, 0);
    for (let i = 0; i < 4; i++) {
      const u = 1 - sp, Pt = at(c, (i - 1.5) * 0.07 * (1 + 2 * u), 0.25 * Math.sin(Math.PI * Math.min(1, u * 1.4)) + 0.02 * i, 0.02), k = Math.min(1, sp * 3) * guard(Pt, 0.05);
      if (k > 0.03) card(`fsCorn|${q8(k)}`, (p) => { p.g.globalAlpha *= k; kernel(p.g); }, Pt, 0.05, 0.05, 0.02, { cw: 256, ch: 256 });
    }
  }
  // ---- THE RING BURST (shot 3, ON "wide" 469) ----
  const Pp = popAt(t);
  // one round ring of little sparkles just OUTSIDE his head (radius 0.31 -> 0.43 m: never over the eyes), visible ON "wide" 469 itself
  if (id === 3 && f >= 469 && f < 481) {
    const hb = headAt(id, t, "bean"), r = cl((f - 468) / 13), a = 1 - sm2((r - 0.55) / 0.45);
    card(`fsRing|${Math.round(f)}`, (p) => { p.g.save(); p.g.globalAlpha = a * 0.85; p.g.lineWidth = 26 * (1 - 0.5 * r); p.g.strokeStyle = P.ring; p.g.beginPath(); p.g.ellipse(512, 512, (0.33 + 0.14 * r) * 512, (0.33 + 0.14 * r) * 512 * 1.05, 0, 0, TAU); p.g.stroke(); p.g.restore(); for (let i = 0; i < 20; i++) { const an = (i / 20) * TAU + 0.1, R = (0.31 + 0.12 * r) * 512; if (i % 2) { p.g.globalAlpha = a; p.g.fillStyle = P.ring; p.g.beginPath(); p.g.arc(512 + Math.cos(an) * R, 512 + Math.sin(an) * R * 1.05, 6, 0, TAU); p.g.fill(); p.g.globalAlpha = 1; } else drawSparkle(p.g, 512 + Math.cos(an) * R, 512 + Math.sin(an) * R * 1.05, 17 - 5 * r, a, P.ring); } }, hb, 2, 2, 0.05, { cw: 1024, ch: 1024 });
  }
  // ---- THE DOMINO POP STARS (shot 4) ----
  if (id === 4) for (const [who, p0] of Object.entries(DOMINO_POP) as ["sciB" | "pip" | "pal", number][]) {
    const w = wob(f, p0, 1, 6);
    if (w < 0.03) continue;
    const h = headAt(id, t, who);
    for (let i = 0; i < 3; i++) {
      const an = Math.PI * (0.2 + 0.3 * i), Pt = at(h, Math.cos(an) * 0.28 * (1.4 - w * 0.4), 0.12 + Math.sin(an) * 0.22, 0.04), k = w * guard(Pt, 0.08, 0.9);
      if (k > 0.03) card(`fsStar|${q8(k)}`, (p) => drawSparkle(p.g, 256, 256, 200, k, P.popStar), Pt, 0.08, 0.08, 0.04);
    }
  }
  // ---- THE FOLLOW SPARKLE + THE SIGN POOF (shot 5): ONE round LIGHT cloud swallowing the whole sign from BEHIND BEAN's body plane ----
  const Fo = followAt(t);
  if (id === 5 && Fo.sparkle > 0.03) { const sh = signHomeAt(id, t); card(`fsSpark|${q8(Fo.sparkle)}`, (p) => { for (let i = 0; i < 6; i++) drawSparkle(p.g, 80 + i * 70, 60 + 30 * (i % 2), 26, Fo.sparkle, "#fff4c8"); }, sh, FOLLOW_W * 1.6, FOLLOW_W * 0.8, 0.05, { cw: 1024, ch: 512 }); }
  // THE POOF: ONE SOLID round CREAM cloud, at FULL SIZE on 704 = the very frame board + pole vanish (followAt.sign 0 from 704), fully opaque
  // 704-706 (a tiny swell); then it BURSTS into its soft FILLED round puffs drifting apart, shrinking + fading by 714 (no ring, never dark)
  if (id === 5 && f >= 704 && f < 714) {
    const C0 = signPoofAt(id, 700 / FPS), D = 1.95;
    const sw = 1 + 0.05 * sm2((f - 704) / 2), v = sm2((f - 706) / 8), a = 1 - sm2((f - 708) / 6);
    const puffs: [number, number, number][] = [[256, 262, 128 * sw * (1 - 0.75 * v)]];
    for (let i = 0; i < 8; i++) {
      const an = (i / 8) * TAU + 0.2, rr = (1 + 0.7 * v) * sw;
      puffs.push([256 + Math.cos(an) * 104 * rr, 262 + Math.sin(an) * 88 * rr, (88 + 10 * (i % 2)) * sw * (1 - 0.55 * v)]);
    }
    card(`fsPoof|${f}`, (p) => cloud(p.g, puffs, "#fff6e6", "#fffbf2", 9, a, "#f2e4cc"), C0, D, D, 0.07);
  }
  return out;
};
