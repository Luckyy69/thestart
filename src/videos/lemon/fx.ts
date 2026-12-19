// OWNER: agent c (cast + fx). Every EFFECT card for "Lemon" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (lemonAt3, headAt, mouthPt, headScr):
//   THE CUT (shot 1, cutAt): a ROUND curved SWOOSH arc of light across the lemon 89-95 (NO knife, no blade) + 5-7 round JUICE DROPLETS
//     splashing out ON 96 (round drops, never jets).
//   THE SOUR SPARKS (shot 2, sourAt.sparks 149-176): small round lime-yellow star sparkles popping round BEAN's head (never over the face).
//   THE INSIDE BUBBLE (shot 3, pumpAt.open 219-225 springy, closes 268-274): a round cut-away bubble beside BEAN's cheek (insidePt, INSIDE_R,
//     screen-left) with 2 round tail dots toward his cheek; inside: a soft pink cheek cross-section with TWO round SALIVA PUMPS (wide round
//     blue blobs with big cute eyes, waking 226-230) PUMPING (ph: squash = a droplet launches) ROUND droplet fountains (splash), a switch-on
//     burst ON "on" 259 (pumpAt.on).
//   THE POOF (shot 3, poofAt.k 359-378): ONE solid round light poof cloud over BEAN's hands (hides the lemon vanishing), drifting apart into
//     round puffs; THE LOOP's pop-back (poofAt.back 635-646): a round sparkle pop as the whole lemon springs back.
//   MIND-BLOWN PUFFS (shot 4, mindblownAt.puffs 491-512): round light puffs popping out round BEAN's head (never over the face).
//   THE GULP RING (shot 5, gulpAt.ring ON 616): a soft round ring pop beside his collar (no bump, no knob).
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, LM_PAL, INSIDE_R, pumpAt, cutAt, sourAt, poofAt, mindblownAt, gulpAt, insidePt, inShot, lemonRestPt } from "./story";
import { headScr, headAt, mouthPt, lemonAt3 } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = LM_PAL;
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

/** THE INSIDE BUBBLE (canvas 1024 x 1024): the round bubble, a pink cheek cross-section, TWO round SALIVA PUMPS + their droplet fountains */
const inside = (g: G, U: ReturnType<typeof pumpAt>, f: number) => {
  const R = 440, cx = 512, cy = 512;
  g.save();
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 14, 0, TAU); g.fill();
  g.fillStyle = P.insideBg; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
  // (QA B5) the floor = a NEUTRAL CHEEK CROSS-SECTION (never a mouth floor / tongue bed): a pale skin-beige band with a gently wavy top,
  // a lighter inner layer line and a few round gland dots; no pink, nothing tongue-shaped
  g.fillStyle = "#f2d9c4"; g.strokeStyle = INK; g.lineWidth = 12;
  const wave = (dy: number) => { g.moveTo(cx - R, cy + dy); for (let i = 1; i <= 24; i++) { const x = cx - R + (2 * R * i) / 24; g.lineTo(x, cy + dy + 10 * Math.sin((i / 24) * Math.PI * 5)); } };
  g.beginPath(); wave(150); g.lineTo(cx + R, cy + R); g.lineTo(cx - R, cy + R); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#e2c2a8"; g.lineWidth = 10; g.beginPath(); wave(230); g.stroke();
  g.fillStyle = "#e6c6ae"; for (const [x, y, r] of [[-300, 300, 16], [-90, 330, 12], [120, 300, 15], [310, 330, 12], [-200, 380, 10], [220, 385, 10]]) { g.beginPath(); g.arc(cx + x, cy + y, r, 0, TAU); g.fill(); }
  // the two pumps (squash on ph 0, stretched tall-but-round on 0.5; the second half a beat behind)
  for (const [i, x0] of [[0, cx - 185], [1, cx + 185]] as [number, number][]) {
    const ph = (U.ph + i * 0.5) % 1, s = Math.cos(ph * TAU), sq = 1 - 0.16 * s, rx = 150 / Math.sqrt(sq), ry = 128 * sq, base = cy + 150, by = base - ry;
    g.fillStyle = INK; g.beginPath(); g.ellipse(x0, by, rx + 12, ry + 12, 0, 0, TAU); g.fill();
    g.fillStyle = P.pumpDk; g.beginPath(); g.ellipse(x0, by, rx, ry, 0, 0, TAU); g.fill();
    g.fillStyle = P.pump; g.beginPath(); g.ellipse(x0 - rx * 0.06, by - ry * 0.1, rx * 0.9, ry * 0.84, 0, 0, TAU); g.fill();
    g.fillStyle = P.pumpHi; g.beginPath(); g.ellipse(x0 - rx * 0.4, by - ry * 0.5, rx * 0.24, ry * 0.14, -0.4, 0, TAU); g.fill();
    // big cute eyes (shut lines until they wake)
    for (const sd of [-1, 1]) {
      const ex = x0 + sd * rx * 0.34, ey = by - ry * 0.05;
      if (U.wake < 0.5) { g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); g.moveTo(ex - 26, ey); g.quadraticCurveTo(ex, ey + 14, ex + 26, ey); g.stroke(); }
      else { g.fillStyle = INK; g.beginPath(); g.ellipse(ex, ey, 38, 45, 0, 0, TAU); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(ex, ey, 30, 37, 0, 0, TAU); g.fill(); g.fillStyle = "#2a1a20"; g.beginPath(); g.ellipse(ex, ey + 5, 20, 25, 0, 0, TAU); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex - 7, ey - 5, 8, 0, TAU); g.fill(); g.beginPath(); g.arc(ex + 6, ey + 12, 3.5, 0, TAU); g.fill(); }
      // rosy cheeks
      g.fillStyle = "rgba(255,138,170,0.55)"; g.beginPath(); g.ellipse(x0 + sd * rx * 0.62, by + ry * 0.3, 24, 14, 0, 0, TAU); g.fill();
    }
    // a happy closed smile
    g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.arc(x0, by + ry * 0.3, 24, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    // the droplet fountain: round drops rising + falling in an arc above the pump
    if (U.splash > 0.02) for (let j = 0; j < 4; j++) {
      const u = (ph + j / 4) % 1, x = x0 + (j % 2 ? 1 : -1) * 90 * u, y = by - ry - 280 * u * (1 - u) * 3.2 * U.splash, r = 16 + 6 * (1 - u);
      g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + 6, 0, TAU); g.fill(); g.fillStyle = P.drop; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      g.fillStyle = P.dropHi; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, TAU); g.fill();
    }
  }
  // the switch-on burst (ON "on" 259): a soft white flash ring
  if (U.on > 0.02) { g.globalAlpha = cl(U.on); g.strokeStyle = "#ffffff"; g.lineWidth = 26; g.beginPath(); g.arc(cx, cy, R * (0.6 + 0.3 * (1 - U.on)), 0, TAU); g.stroke(); g.globalAlpha = 1; }
  void f;
  g.restore();
};
/** the CUT swoosh (canvas 512 x 512): a round curved arc of light sweeping across (u 0..1), soft white with a pale edge */
const swoosh = (g: G, u: number) => {
  const a0 = Math.PI * 1.15, a1 = a0 + Math.PI * 0.75 * cl(u * 1.15), r = 200;
  g.save(); g.lineCap = "round";
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 46; g.beginPath(); g.arc(256, 330, r, a0, a1); g.stroke();
  g.strokeStyle = P.swoosh; g.lineWidth = 20; g.beginPath(); g.arc(256, 330, r, a0, a1); g.stroke();
  g.restore();
};
/** round droplets (canvas 512 x 512) flying out from the centre (k = the splash envelope) */
const droplets = (g: G, k: number, n: number, col: string, hi: string, u = 1 - k) => {
  // round juice TEARDROPS (tail pointing back along the flight), small + pale, in two side fans
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, j = Math.floor(i / 2), a0 = [-0.2, 0, 0.18][j % 3] * Math.PI, a = side > 0 ? a0 : Math.PI - a0;
    const d = 40 + 205 * Math.sqrt(u), x = 256 + Math.cos(a) * d, y = 256 + Math.sin(a) * d + 50 * u * u, r = (11 - 1.5 * j) * cl(k * 1.5);
    const vx = Math.cos(a), vy = Math.sin(a) + 0.4 * u, vl = Math.hypot(vx, vy) || 1, ang = Math.atan2(vy / vl, vx / vl);
    g.save(); g.translate(x, y); g.rotate(ang);
    const drop = () => { g.beginPath(); g.moveTo(-r * 2.1, 0); g.quadraticCurveTo(-r * 0.6, -r * 1.05, 0, -r); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(-r * 0.6, r * 1.05, -r * 2.1, 0); g.closePath(); };
    g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 5; drop(); g.stroke(); g.fillStyle = col; drop(); g.fill();
    g.fillStyle = hi; g.beginPath(); g.arc(r * 0.1, -r * 0.35, r * 0.32, 0, TAU); g.fill();
    g.restore();
  }
};
/** ONE round SOUR SPARK (canvas 512 x 512): a lime fizz ball (ink ring, a shine) + a tiny four-point twinkle beside it */
const fizz = (g: G, k: number, i: number) => {
  const r = 150 * (0.55 + 0.45 * cl(k)), cx = 256, cy = 256;
  g.save(); g.globalAlpha = cl(k * 1.6);
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, r + 22, 0, TAU); g.fill();
  g.fillStyle = P.sourSpark; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(cx - r * 0.35, cy - r * 0.38, r * 0.28, r * 0.18, -0.5, 0, TAU); g.fill();
  g.restore();
  if (i % 2 === 0) drawSparkle(g, cx + r * 1.15, cy - r * 1.05, 60, k, "#ffffff");
};
/** a soft round ring (canvas 512 x 512) */
const ring = (g: G, k: number) => { g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#ffffff"; g.lineWidth = 22; g.beginPath(); g.arc(256, 256, 120 + 100 * (1 - k), 0, TAU); g.stroke(); g.restore(); };
/** puffs round a centre (canvas 512 x 512): n round puffs on a ring that grows with u */
const puffRing = (g: G, u: number, n: number, a: number) => {
  const pf: [number, number, number][] = [];
  for (let i = 0; i < n; i++) { const an = (i / n) * TAU + 0.3, d = 90 + 120 * u; pf.push([256 + Math.cos(an) * d, 256 + Math.sin(an) * d, 40 * (1 - 0.5 * u)]); }
  cloud(g, pf, P.poof, "#ffffff", 6, a, P.poofShade);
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
  // ---- THE CUT (shot 1): the swoosh + the juice droplets at the lemon ----
  const Cu = cutAt(t), lm = lemonAt3(id, t);
  if (id === 1 && lm && Cu.swoosh > 0.02) card(`lmSwoosh|${q8(Cu.swoosh)}`, (p) => swoosh(p.g, Cu.swoosh), at(lm, 0, 0.02, 0.02), 0.36, 0.36, 0.05);
  // (the droplets burst out to the SIDES from the cut 96-110 and fall away: progress u, fading k; never up toward the face, never on a mitten)
  const su = cl((f - 96) / 12), sk = f >= 96 && f < 108 ? 1 - su * su : 0;
  if (id === 1 && lm && sk > 0.02) card(`lmSplash|${q8(su)}|${q8(sk)}`, (p) => droplets(p.g, sk, 6, P.lemonHi, "#ffffff", su), at(lm, 0, -0.01, 0.02), 0.95, 0.95, 0.06);
  // ---- THE SOUR SPARKS (shot 2) round BEAN's head ----
  const So = sourAt(t);
  if (So.sparks > 0.02) {
    const H = headAt(id, t, "bean");
    for (let i = 0; i < 5; i++) {
      const an = (i / 5) * TAU + 0.5 + 0.2 * Math.sin(f * 0.3 + i), Pt = at(H, Math.cos(an) * 0.3, Math.sin(an) * 0.27 + 0.03, 0.03), k = guard(Pt, 0.08) * So.sparks * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.5 + i * 1.7)));
      if (k > 0.03) card(`lmSour|${i}|${q8(k)}`, (p) => fizz(p.g, k, i), Pt, 0.085, 0.085, 0.04);
    }
  }
  // ---- THE INSIDE BUBBLE (shot 3) ----
  const Pu = pumpAt(t);
  if (id === 3 && Pu.open > 0.02) {
    const c = insidePt(), D = 2 * INSIDE_R * Pu.open;
    card(`lmInside|${Math.round(f * 2)}`, (p) => inside(p.g, Pu, f), c, D, D, 0.05, { cw: 1024, ch: 1024 });
    // the tail dots toward his cheek (screen-right / down of the bubble)
    for (let i = 0; i < 2; i++) { const Pt = at(c, 0.26 + 0.07 * i, -0.2 - 0.05 * i, 0.02), r = (0.05 - 0.015 * i) * Pu.open; card(`lmTail|${i}|${q8(Pu.open)}`, (p) => cloud(p.g, [[256, 256, 200]], P.insideBg, "#ffffff", 14), Pt, r, r, 0.04); }
  }
  // ---- THE POOF (shot 3) + THE LOOP's pop-back (shot 5) ----
  const Po = poofAt(t), pc = lm ?? lemonRestPt();
  if (id === 3 && Po.k > 0.02) {
    const u = cl((f - 361) / 17);
    // ONE solid round light cloud: it blooms 358-361 (scale), holds, then swells softly + fades AS ONE PIECE 366-378 (never a ring of beads)
    const sc = cl((f - 357.5) / 3.5), bl = 0.7 + 0.3 * Math.sin((Math.PI / 2) * sc), sw = 1 + 0.25 * u, R = 112 * bl * sw;
    const lobes: [number, number, number][] = [[256, 262, R], [256 - R * 0.62, 282, R * 0.66], [256 + R * 0.62, 282, R * 0.66], [256 - R * 0.42, 262 - R * 0.55, R * 0.6], [256 + R * 0.4, 262 - R * 0.6, R * 0.58]];
    card(`lmPoof|${q8(Po.k)}|${q8(u)}|${q8(sc)}`, (p) => cloud(p.g, lobes, P.poof, "#ffffff", 9, f < 366 ? 1 : Po.k, P.poofShade), pc, 0.56, 0.56, 0.08);
  }
  if (id === 5 && Po.back > 0.02) card(`lmBack|${q8(Po.back)}`, (p) => drawSparkle(p.g, 256, 256, 220, Po.back, P.sparkGold), at(pc, 0.06, 0.06, 0.02), 0.16, 0.16, 0.05);
  // ---- MIND-BLOWN PUFFS (shot 4) round BEAN's head ----
  const Mb = mindblownAt(t);
  if (id === 4 && Mb.puffs > 0.02) {
    const H = headAt(id, t, "bean"), u = cl((f - 491) / 21);
    for (let i = 0; i < 4; i++) {
      const an = Math.PI * (1.12 + 0.253 * i), Pt = at(H, Math.cos(an) * (0.31 + 0.09 * u), -Math.sin(an) * (0.3 + 0.09 * u) + 0.03, 0.03), k = guard(Pt, 0.15) * Mb.puffs;
      if (k > 0.03) card(`lmBlown|${i}|${q8(k)}|${q8(u)}`, (p) => cloud(p.g, [[256, 266, 150], [190, 300, 95], [322, 300, 95]], P.poof, "#ffffff", 10, k, P.poofShade), Pt, 0.15 * (0.8 + 0.3 * u), 0.15 * (0.8 + 0.3 * u), 0.04);
    }
  }
  // ---- THE GULP RING (shot 5) beside his collar ----
  const Gu = gulpAt(t);
  if (id === 5 && Gu.ring > 0.02) { const Pt = at(mouthPt(id, t), 0.16, -0.14, 0.03), k = guard(Pt, 0.1) * Gu.ring; if (k > 0.03) card(`lmGulp|${q8(k)}`, (p) => ring(p.g, k), Pt, 0.1, 0.1, 0.04); }
  return out;
};
