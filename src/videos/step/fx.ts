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
import { V3, FPS, SP_PAL, GHOST_W, RISE, TREAD, FRONT_Z, FRONT_DROP1, PHANTOM_Y, k1, cycSin, STAIRS, joltAt, slamAt, lurchAt, ghostStepAt, plopAt, stepAt, seatAt, inShot } from "./story";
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

/** (QA A3) THE JOLT BURST (canvas 512, centred on BEAN's HEAD): a ring of ROUND puffs (big yellow balls alternating with small white ones)
 *  on a BIG radius (well clear of the head + the hair), only round the TOP of him: the lower sector (below ~15 deg under the head centre)
 *  stays empty, so nothing ever reaches his shoulders, arms, belly or hips; a few round sparks just outside */
const burst = (g: G, k: number, u: number, ph: number) => {
  const n = 18, R = 168 + 14 * u, rot = ph * 0.05, LO = 0.27;
  const ok = (a: number) => Math.sin(a) < LO;
  g.save(); g.globalAlpha = cl(k);
  // a soft warm glow arc behind the puffs (upper part only)
  g.strokeStyle = "rgba(255,226,92,0.3)"; g.lineWidth = 64; g.lineCap = "round";
  g.beginPath(); g.arc(256, 256, R, Math.PI - Math.asin(LO) + 0.15, TAU + Math.asin(LO) - 0.15); g.stroke();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rot;
    if (!ok(a)) continue;
    const big = i % 2 === 0, r = big ? 30 + 4 * u : 17, rr = R + (big ? 0 : 8), x = 256 + Math.cos(a) * rr, y = 256 + Math.sin(a) * rr;
    g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + 7, 0, TAU); g.fill();
    g.fillStyle = big ? P.jolt : "#ffffff"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    if (big) { g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.35, r * 0.32, r * 0.2, -0.5, 0, TAU); g.fill(); }
  }
  for (let i = 0; i < n; i += 3) {
    const a = (i / n) * TAU + rot + 0.17;
    if (!ok(a)) continue;
    const r = R + 56 + 8 * u, x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r;
    g.fillStyle = INK; g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, 6.5, 0, TAU); g.fill();
  }
  g.restore();
};
/** curved round-capped LURCH arcs (canvas 512): two ")" motion arcs (mirrored by sd), never straight sticks */
const arcs = (g: G, k: number, sd: number) => {
  g.save(); g.globalAlpha = cl(k); g.lineCap = "round";
  for (const [r, a] of [[150, 0.55], [210, 0.48]]) {
    g.beginPath(); if (sd > 0) g.arc(96, 256, r, -a, a); else g.arc(416, 256, r, Math.PI - a, Math.PI + a);
    g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = "#ffffff"; g.lineWidth = 15; g.stroke();
  }
  g.restore();
};
/** (QA A4) THE FALL PUFFS (canvas 512, the shoe at the bottom centre): small ROUND air puffs whooshing out to both sides above the falling
 *  shoe (two diagonal pairs, round clouds only: no bars, no ticks) */
const fallPuffs = (g: G, k: number, u: number) => {
  const pf: [number, number, number][] = [];
  for (const sd of [-1, 1]) { pf.push([256 + sd * (118 + 30 * u), 330 - 20 * u, 34], [256 + sd * (170 + 50 * u), 200 - 30 * u, 24]); }
  cloud(g, pf, "#ffffff", "#ffffff", 9, k, "#e8eef8");
};
/** (QA A6) THE PHANTOM STEP (where BEAN's foot EXPECTS a normal step): the top face on a FLAT card (canvas 1024 x 512 = width x TREAD) or
 *  the front face on a camera card (canvas 1000 x 200): a faint cyan fill + a fat DASHED white outline (the blueprint look of THE GHOST STEP) */
const phantom = (g: G, a: number, sh: number, W: number, H: number) => {
  g.save(); g.globalAlpha = cl(a); g.lineJoin = "round"; g.lineCap = "round";
  const m = 16;
  g.fillStyle = "rgba(118,236,255,0.2)"; g.fillRect(m, m, W - 2 * m, H - 2 * m);
  g.setLineDash([40, 26]); g.lineDashOffset = -sh * 10;
  g.strokeStyle = INK; g.lineWidth = 20; g.strokeRect(m, m, W - 2 * m, H - 2 * m);
  g.strokeStyle = P.ghostLine; g.lineWidth = 10; g.strokeRect(m, m, W - 2 * m, H - 2 * m);
  g.restore();
};
/** a round SHOCK RING (canvas 512), u = its growth */
const shock = (g: G, k: number, u: number) => { g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#ffffff"; g.lineWidth = 18; g.beginPath(); g.ellipse(256, 256, 120 + 110 * u, (120 + 110 * u) * 0.35, 0, 0, TAU); g.stroke(); g.restore(); };
/** THE BLUEPRINT STEP (canvas 1024 x 512): a translucent cyan slab seen from the front-top, a fat dashed outline, faint grid lines */
/** THE BLUEPRINT STEP (canvas 1024 x 512, card GHOST_CW x GHOST_CW / 2): a flat wide translucent cyan slab seen from the front-top: the top
 *  face (y 120..270, its centre GHOST_TOP_V) + the front face (270..420), a fat dashed outline, faint grid lines, a soft cyan glow.
 *  a = overall alpha (with the flicker), b = the build (the dashed outline first, then the fill) */
const GHOST_CW = GHOST_W * 0.95, GHOST_TOP_V = 195;
const ghostSlab = (g: G, a: number, b: number, sh: number) => {
  const top = [[140, 120], [884, 120], [944, 270], [80, 270]], front = [[80, 270], [944, 270], [944, 420], [80, 420]];
  const path = (pts: number[][]) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const lineK = cl(b * 2.2), fillK = cl((b - 0.4) / 0.6);
  g.save(); g.globalAlpha = cl(a); g.lineJoin = "round";
  if (fillK > 0.01) {
    g.save(); g.globalAlpha = cl(a) * fillK;
    g.shadowColor = "rgba(120,236,255,0.9)"; g.shadowBlur = 40;
    g.fillStyle = `rgba(118,236,255,${0.46 + 0.06 * sh})`; path(top); g.fill();
    g.fillStyle = "rgba(80,206,240,0.36)"; path(front); g.fill();
    g.shadowBlur = 0;
    g.strokeStyle = `rgba(214,250,255,${0.4 + 0.15 * sh})`; g.lineWidth = 5;
    for (let i = 1; i < 6; i++) { const u = i / 6; g.beginPath(); g.moveTo(140 + 744 * u, 120); g.lineTo(80 + 864 * u, 270); g.stroke(); g.beginPath(); g.moveTo(80 + 864 * u, 270); g.lineTo(80 + 864 * u, 420); g.stroke(); }
    g.beginPath(); g.moveTo(110, 195); g.lineTo(914, 195); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.35)"; path([[170, 132], [520, 132], [480, 170], [150, 170]]); g.fill();
    g.restore();
  }
  if (lineK > 0.01) {
    g.globalAlpha = cl(a) * lineK;
    g.setLineDash([46, 26]); g.lineCap = "round"; g.lineDashOffset = -sh * 12;
    for (const pts of [front, top]) { path(pts); g.strokeStyle = INK; g.lineWidth = 22; g.stroke(); path(pts); g.strokeStyle = P.ghostLine; g.lineWidth = 12; g.stroke(); }
  }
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
  if (id === 1 && Jo.burst > 0.02) { const H = headAt(id, t, "bean"), u = cl((f - 76) / 20), ph = Math.floor(f / 2) % 2, sc = 1 + 0.03 * Jo.zap; card(`spJolt|${q8(Jo.burst)}|${q8(u)}|${ph}|${q8(sc)}`, (p) => burst(p.g, Jo.burst, u, ph), at(H, 0, 0.03, -0.05), 1.5 * sc, 1.5 * sc, 0.02); }
  // ---- THE SLAM (shot 2): speed ticks, the shock ring, the dust puffs at the front shoe ----
  const Sl = slamAt(t);
  if (id === 2) {
    const sp = shoeAt(id, t, "R");
    if (Sl.speed > 0.02) { const u = cl((f - 130) / 11); card(`spFall|${q8(Sl.speed)}|${q8(u)}`, (p) => fallPuffs(p.g, Sl.speed, u), at(sp, 0, 0.1, 0.02), 0.3, 0.3, 0.03); }
    // (QA A6) THE PHANTOM STEP: the normal step BEAN's foot expected (top at PHANTOM_Y, one TREAD deep, just past the landing's edge), drawn
    // dashed while the shoe hovers on it 112-128; the shoe plunges THROUGH it 128-141 and it fades as the shoe lands on the real tread
    const ph = k1(f, [[112, 0.6], [115, 1], [134, 1], [146, 0]]);
    if (ph > 0.02) {
      const xc = stepAt(t).p[0] - 0.17, sh = Math.round(cycSin(f, 2) * 4) / 4, PW = 0.84;
      out.push({ key: `spPhTop|${q8(ph)}|${sh}`, cw: 1024, ch: 512, draw: (p) => phantom(p.g, ph, sh, 1024, 512), x: xc, y: STAIRS[1] + PHANTOM_Y + 0.004, z: STAIRS[2] + FRONT_Z + 0.005 + TREAD / 2, w: PW, h: TREAD + 0.01, flat: true });
      card(`spPhFront|${q8(ph)}|${sh}`, (p) => phantom(p.g, ph * 0.9, sh, 1000, 200), [xc, STAIRS[1] + PHANTOM_Y - (FRONT_DROP1 - RISE) / 2, STAIRS[2] + FRONT_Z + TREAD + 0.01], PW, FRONT_DROP1 - RISE + 0.02, 0, { cw: 1000, ch: 200 });
    }
    if (Sl.impact > 0.02) card(`spShock|${q8(Sl.impact)}`, (p) => shock(p.g, Sl.impact, 1 - Sl.impact), at(sp, 0, 0.0, 0.03), 0.42, 0.42, 0.03);
    // ROUND dust puffs rolling out from under the shoe both ways (+ a small one rising behind), growing + softening as they go
    if (Sl.dust > 0.02) { const u = cl((f - 141) / 29); for (const [sd, dy, sz] of [[-1, 0.03, 1], [1, 0.03, 1], [-0.35, 0.09, 0.7], [0.4, 0.1, 0.6]] as [number, number, number][]) { const w = 0.17 * sz * (0.75 + 0.55 * u); card(`spDust|${sd}|${q8(Sl.dust)}|${q8(u)}`, (p) => cloud(p.g, [[256, 290, 120], [175, 322, 82], [337, 322, 82]], P.dust, "#ffffff", 10, Sl.dust, P.dustShade), at(sp, sd * (0.1 + 0.16 * u), dy + 0.04 * u, 0.05), w, w, 0.05); } }
  }
  // ---- THE LURCH TICKS (shot 3): short motion arcs beside his shoulders ----
  const Lu = lurchAt(t);
  // (curved ")" arcs beside the HEAD, outside the flailing mittens' reach: never straight sticks near a hand)
  if (id === 3 && Lu.k > 0.05) { const H = headAt(id, t, "bean"); for (const sd of [-1, 1]) { const Pt = at(H, sd * 0.4, 0.04, 0.02), k = guard(Pt, 0.2, 0.9) * Lu.k; if (k > 0.03) card(`spLurch|${sd}|${q8(k)}`, (p) => arcs(p.g, k, sd), Pt, 0.2, 0.2, 0.03); } }
  // ---- THE GHOST STEP (shot 4): the blueprint slab on the landing ----
  const Gs = ghostStepAt(t);
  // fitted UNDER BEAN's shoes on his card plane: the top face's centre at (his base x, RISE); in FRONT of his legs while he stands behind it
  // (380-412: the standing shoe seen through the cyan), BEHIND his shoes once he stands on it (crossfade 412-420 as the back foot comes up)
  if (id === 4 && Gs.on > 0.02) {
    const bx = stepAt(t).p[0], z = seatAt("bean", 4)[2], hC = GHOST_CW / 2, oy = ((256 - GHOST_TOP_V) / 512) * hC;
    const Pt: V3 = [bx + 0.01, STAIRS[1] + RISE - oy, z], u = cl((f - 412) / 8), sh = Math.round(Gs.shimmer * 4) / 4, bk = Math.round(Gs.k * 16) / 16;
    // (QA B3) always BEHIND his shoes (both feet read on / in front of the slab, never inside it)
    void u; card(`spGhostB|${q8(Gs.on)}|${q8(bk)}|${sh}`, (p) => ghostSlab(p.g, Gs.on, bk, sh), Pt, GHOST_CW, hC, 0.06, { cw: 1024, ch: 512 });
  }
  // ---- THE PLOP DUST (shot 4) ----
  const Pl = plopAt(t);
  // (QA B4) THE FREEZE reads: the slab is gone, BEAN hangs at its height, and his SHADOW stays down on the landing (a soft dark oval that
  // shrinks a touch while he hangs), so the gap under his shoes shows; THE PLOP = big round dust clouds + a wide squash ring
  if (id === 4 && f >= 466 && f < 503) {
    const bx = stepAt(t).p[0], z = seatAt("bean", 4)[2] + 0.1, a = k1(f, [[466, 0], [471, 1], [497, 1], [502, 0]]), sc = 1 - 0.15 * k1(f, [[470, 0], [494, 1], [499, 0]]);
    out.push({ key: `spShadow|${q8(a)}|${q8(sc)}`, cw: 512, ch: 256, draw: (p) => { const g = p.g; g.save(); const gr = g.createRadialGradient(256, 128, 10, 256, 128, 250); gr.addColorStop(0, `rgba(40,30,60,${0.5 * a})`); gr.addColorStop(0.6, `rgba(40,30,60,${0.3 * a})`); gr.addColorStop(1, "rgba(40,30,60,0)"); g.fillStyle = gr; g.beginPath(); g.ellipse(256, 128, 250, 120, 0, 0, TAU); g.fill(); g.restore(); }, x: bx, y: STAIRS[1] + 0.004, z: STAIRS[2] + z, w: 0.62 * sc, h: 0.3 * sc, flat: true, soft: true });
  }
  if (id === 4 && Pl.dust > 0.02) { const u = cl((f - 499) / 21); for (const side of ["R", "L"] as const) { const sp = shoeAt(id, t, side); card(`spPlop|${side}|${q8(Pl.dust)}|${q8(u)}`, (p) => cloud(p.g, [[256, 290, 120], [180, 320, 80], [330, 320, 80]], P.dust, "#ffffff", 10, Pl.dust, P.dustShade), at(sp, (side === "R" ? -1 : 1) * (0.12 + 0.16 * u), 0.04 + 0.04 * u, 0.04), 0.26 * (0.8 + 0.45 * u), 0.26 * (0.8 + 0.45 * u), 0.04); } }
  if (id === 4 && Pl.impact > 0.02) { const sp = shoeAt(id, t, "R"); card(`spPlopRing|${q8(Pl.impact)}`, (p) => shock(p.g, Pl.impact, 1 - Pl.impact), at(sp, 0.085, 0.01, 0.03), 0.85, 0.85, 0.03); }
  return out;
};
