// OWNER: agent c (cast + fx). Every EFFECT card for "Step" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, shoeAt, mouthPt, headScr):
//   THE JOLT BURST (shot 1, joltAt.zap / burst 76-96): a ROUND zig-zag burst ring round BEAN (rounded star points, yellow + white, a couple of
//     tiny round sparks; never spikes at the hips, never over the face).
//   THE SLAM (shot 2, slamAt): speed TICKS above the falling shoe 130-141 (short round-capped dashes), a round SHOCK RING on the paving ON 141,
//     ROUND DUST PUFFS rolling out from under the shoe 141-170 (soft cream cloud balls, never smoke columns).
//   THE LURCH TICKS (shot 3, lurchAt.k): a few short round-capped motion arcs beside BEAN's shoulders while he squashes / stretches.
//   THE GHOST STEP (shot 4, ghostStepAt): THE BLUEPRINT STEP in the real world: a flat wide translucent CYAN slab (GHOST_W x TREAD x RISE) on
//     the landing at ghostPt(), a fat DASHED white-cyan outline, faint grid lines, a soft glow; the dashed outline draws first 380-384, the
//     fill 383-387, FULL ON "predicted" 388; a soft shimmer; THE BLINK-OUT 464-470 (two flickers, gone ON 470 with a tiny round "pip" spark).
//     (agent c: build it as a real 3D slab mesh if a camera-facing card reads flat.)
//   THE PLOP DUST (shot 4, plopAt.dust 499-520): round dust puffs from under BEAN's shoes + a small round shock ring ON 499.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face; nothing tube- or stick-shaped.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, SP_PAL, GHOST_W, joltAt, slamAt, lurchAt, ghostStepAt, plopAt, ghostPt, inShot } from "./story";
import { headScr, headAt, shoeAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = SP_PAL;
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

/** a ROUND zig-zag JOLT BURST ring (canvas 512): n rounded star points round a hollow centre (the character shows through) */
const burst = (g: G, k: number, u: number) => {
  const n = 12, R0 = 170 + 40 * u, R1 = 230 + 30 * u;
  g.save(); g.globalAlpha = cl(k); g.lineJoin = "round"; g.lineCap = "round";
  g.beginPath();
  for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * TAU, r = i % 2 ? R0 : R1; g.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r); }
  g.strokeStyle = INK; g.lineWidth = 34; g.stroke(); g.strokeStyle = P.jolt; g.lineWidth = 20; g.stroke(); g.strokeStyle = P.joltHi; g.lineWidth = 6; g.stroke();
  g.restore();
};
/** short round-capped SPEED TICKS (canvas 512): n vertical dashes above the falling shoe */
const ticks = (g: G, k: number, n = 4) => {
  g.save(); g.globalAlpha = cl(k); g.lineCap = "round";
  for (let i = 0; i < n; i++) { const x = 256 + (i - (n - 1) / 2) * 90, y0 = 120 + (i % 2) * 40; g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + 130); g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = 12; g.stroke(); }
  g.restore();
};
/** a round SHOCK RING (canvas 512), u = its growth */
const shock = (g: G, k: number, u: number) => { g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#ffffff"; g.lineWidth = 18; g.beginPath(); g.ellipse(256, 256, 120 + 110 * u, (120 + 110 * u) * 0.35, 0, 0, TAU); g.stroke(); g.restore(); };
/** THE BLUEPRINT STEP (canvas 1024 x 512): a translucent cyan slab seen from the front-top, a fat dashed outline, faint grid lines */
const ghostSlab = (g: G, k: number, sh: number) => {
  const top = [[170, 150], [854, 150], [944, 260], [80, 260]], front = [[80, 260], [944, 260], [944, 360], [80, 360]];
  const path = (pts: number[][]) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  g.save(); g.globalAlpha = cl(k);
  g.fillStyle = "rgba(106,232,255,0.42)"; path(top); g.fill(); g.fillStyle = "rgba(106,232,255,0.3)"; path(front); g.fill();
  g.strokeStyle = `rgba(191,244,255,${0.35 + 0.15 * sh})`; g.lineWidth = 4;
  for (let i = 1; i < 6; i++) { const u = i / 6; g.beginPath(); g.moveTo(170 + 684 * u, 150); g.lineTo(80 + 864 * u, 260); g.stroke(); }
  g.setLineDash([34, 22]); g.lineCap = "round";
  for (const pts of [top, front]) { path(pts); g.strokeStyle = INK; g.lineWidth = 16; g.stroke(); path(pts); g.strokeStyle = P.ghostLine; g.lineWidth = 9; g.stroke(); }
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
  // ---- THE JOLT BURST (shot 1) round BEAN (centred on his chest: the hollow centre leaves the face clear) ----
  const Jo = joltAt(t);
  if (id === 1 && Jo.burst > 0.02) { const H = headAt(id, t, "bean"), u = cl((f - 76) / 20); card(`spJolt|${q8(Jo.burst)}|${q8(u)}`, (p) => burst(p.g, Jo.burst, u), at(H, 0, -0.35, -0.05), 1.5, 1.5, 0.02); }
  // ---- THE SLAM (shot 2): speed ticks, the shock ring, the dust puffs at the front shoe ----
  const Sl = slamAt(t);
  if (id === 2) {
    const sp = shoeAt(id, t, "R");
    if (Sl.speed > 0.02) card(`spTicks|${q8(Sl.speed)}`, (p) => ticks(p.g, Sl.speed), at(sp, 0, 0.16, 0.02), 0.22, 0.22, 0.03);
    if (Sl.impact > 0.02) card(`spShock|${q8(Sl.impact)}`, (p) => shock(p.g, Sl.impact, 1 - Sl.impact), at(sp, 0, 0.01, 0.03), 0.4, 0.4, 0.03);
    if (Sl.dust > 0.02) { const u = cl((f - 141) / 29); for (const sd of [-1, 1]) card(`spDust|${sd}|${q8(Sl.dust)}|${q8(u)}`, (p) => cloud(p.g, [[256, 290, 120], [180, 320, 80], [330, 320, 80]], P.dust, "#ffffff", 10, Sl.dust, P.dustShade), at(sp, sd * (0.1 + 0.12 * u), 0.04 + 0.03 * u, 0.04), 0.14 * (0.8 + 0.5 * u), 0.14 * (0.8 + 0.5 * u), 0.04); }
  }
  // ---- THE LURCH TICKS (shot 3): short motion arcs beside his shoulders ----
  const Lu = lurchAt(t);
  if (id === 3 && Lu.k > 0.05) { const H = headAt(id, t, "bean"); for (const sd of [-1, 1]) { const Pt = at(H, sd * 0.42, -0.2, 0.02), k = guard(Pt, 0.18) * Lu.k; if (k > 0.03) card(`spLurch|${sd}|${q8(k)}`, (p) => ticks(p.g, k, 2), Pt, 0.18, 0.18, 0.03); } }
  // ---- THE GHOST STEP (shot 4): the blueprint slab on the landing ----
  const Gs = ghostStepAt(t);
  if (id === 4 && Gs.on > 0.02) card(`spGhost|${q8(Gs.on)}|${Math.round(Gs.shimmer * 4)}`, (p) => ghostSlab(p.g, Gs.on, Gs.shimmer), at(ghostPt(), 0, -0.02, 0), GHOST_W * 1.2, GHOST_W * 0.6, 0.02, { cw: 1024, ch: 512 });
  // ---- THE PLOP DUST (shot 4) ----
  const Pl = plopAt(t);
  if (id === 4 && Pl.dust > 0.02) { const u = cl((f - 499) / 21); for (const side of ["R", "L"] as const) { const sp = shoeAt(id, t, side); card(`spPlop|${side}|${q8(Pl.dust)}|${q8(u)}`, (p) => cloud(p.g, [[256, 290, 120], [180, 320, 80], [330, 320, 80]], P.dust, "#ffffff", 10, Pl.dust, P.dustShade), at(sp, (side === "R" ? -1 : 1) * (0.08 + 0.1 * u), 0.03 + 0.03 * u, 0.04), 0.16 * (0.8 + 0.4 * u), 0.16 * (0.8 + 0.4 * u), 0.04); } }
  if (id === 4 && Pl.impact > 0.02) { const sp = shoeAt(id, t, "R"); card(`spPlopRing|${q8(Pl.impact)}`, (p) => shock(p.g, Pl.impact, 1 - Pl.impact), at(sp, 0.085, 0.01, 0.03), 0.5, 0.5, 0.03); }
  return out;
};
