// OWNER: agent c (cast + fx). Every EFFECT card for "Tripback" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + the car (carAt / carW) + cast contracts (headScr, mouthPt):
//   THE DUST PUFFS: ROUND soft cream dust puffs rolling off the back wheels while driving (driveSpeed.k; bigger in IT FLIES BY: fliesAt.puffs),
//     each puff born on a loop-safe beat phase, drifting back + growing + fading (never smoke columns, never bar speed ticks).
//   THE WHOOSH-BY (shot 1 + the loop tail, whooshAt.k: the closest pass ON 7): a sweeping curved TRAIL of round puffs off the car's tail.
//   THE SPEED PUFFS (shot 3, fliesAt.arcs 164-194): two soft streams of small round puffs peeling off the rear corners (NO arcs, NO lines:
//     QA: ")" arcs beside the car read as pipes / ribs, so every speed fx is a ROUND PUFF).
//   THE U-TURN SWIRLS (98-112 round THE ARROW ROCK, 399-423 at the lay-by): a ring of round dust puffs swirling round the turn.
//   THE ZIP SWIRL (driveSpeed.zip 478-510: round the bend + the driveway swing): a big round dust swirl + round puffs, the gravel spray as round
//     pebble dots; a ring of round dust puffs pushed out under the car ON 508 + 516 (homeAt.boing / settle).
//   SNACK CRUMBS (palSnackAt.bite ON 534): 3-4 tiny round crumbs popping off PAL's snack (round dots, falling into the car).
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face; nothing tube- or stick-shaped.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, TB_PAL, k1, cyc, carW, carAt, driveSpeed, whooshAt, fliesAt, homeAt, palSnackAt, inShot, CAR_W, WHEEL_Z } from "./story";
import { headScr, handAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = TB_PAL;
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
  const guard = (Pt: V3, size: number, faceK = 1.05) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); }
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  const puff = (key: string, P0: V3, w: number, a: number) => { const Pt: V3 = [P0[0], Math.max(P0[1], w * 0.42), P0[2]], k = a * guard(Pt, w); if (k > 0.02) card(`tbDust|${key}|${q8(k)}`, (p) => cloud(p.g, [[256, 290, 120], [175, 322, 82], [337, 322, 82]], P.dust, "#ffffff", 10, k, P.dustShade), Pt, w, w, 0.05); };
  // ---- THE DUST PUFFS behind the back wheels (loop-safe: each puff lives one beat cycle; 4 per cycle per wheel) ----
  const D = driveSpeed(t), Fl = fliesAt(t), amt = cl(0.45 * D.k + 0.55 * Fl.puffs + D.zip);
  if (amt > 0.02) {
    for (let i = 0; i < 4; i++) {
      const u = (cyc(f, 2) + i / 4) % 1, a = amt * Math.sin(Math.PI * u);
      for (const sd of [-1, 1]) puff(`w${i}${sd}|${q8(u)}`, carW(t, [sd * CAR_W * 0.4, 0.14 + 0.2 * u, -WHEEL_Z - 0.35 - 1.7 * u * (0.5 + 0.5 * D.k)]), 0.26 + 0.38 * u, a);
    }
  }
  // ---- THE WHOOSH-BY (shot 1 + the loop tail): a soft sweeping TRAIL of ROUND puffs curving off the car's tail (never lines / bars) ----
  const W = whooshAt(t);
  if (W.k > 0.02) for (let i = 0; i < 6; i++) {
    const u = i / 5, ph = cyc(f, 4), Pt = carW(t, [0.35 * Math.sin(u * 2.2 + ph), 0.55 + 0.35 * Math.sin(u * Math.PI), -1.35 - 1.5 * u]);
    puff(`wh${i}|${q8(ph)}`, Pt, 0.5 - 0.25 * u, W.k * (1 - 0.6 * u));
  }
  // ---- THE SPEED PUFFS (shot 3, fliesAt.arcs): two soft streams of small ROUND puffs peeling off the rear corners, drifting back ----
  if (id === 3 && Fl.arcs > 0.02) for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {
    const u = (cyc(f, 4) + i / 4) % 1, Pt = carW(t, [sd * (CAR_W * 0.5 + 0.1 + 0.25 * u), 0.5 + 0.25 * Math.sin(u * Math.PI), -1.0 - 1.6 * u]);
    puff(`sp${sd}${i}|${q8(u)}`, Pt, 0.18 + 0.2 * u, Fl.arcs * Math.sin(Math.PI * u));
  }
  // ---- THE U-TURN SWIRLS: a ring of round dust puffs swirling out round the turning car ----
  const turn = f >= 98 && f < 118 ? k1(f, [[98, 0], [102, 1], [112, 1], [118, 0]]) : f >= 399 && f < 429 ? k1(f, [[399, 0], [404, 1], [423, 1], [429, 0]]) : 0;
  if (turn > 0.02) for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + f * 0.15, r = 1.1 + 0.25 * Math.sin(f * 0.3 + i);
    puff(`turn${i}|${q8(turn)}|${Math.round(f)}`, carW(t, [Math.cos(a) * r * 0.85, 0.25, -0.3 + Math.sin(a) * r * 1.1]), 0.8 + 0.15 * (i % 2), turn * (Math.sin(a) < 0.3 ? 0.85 : 0.45));
  }
  // ---- THE ZIP SWIRL (round the bend + the driveway swing): big round puffs + round gravel pebble dots ----
  if (D.zip > 0.02) for (let i = 0; i < 5; i++) {
    const u = (cyc(f, 4) + i / 5) % 1;
    puff(`zip${i}|${q8(u)}`, carW(t, [(i % 2 ? 1 : -1) * (0.5 + 0.5 * u), 0.2 + 0.3 * u, -1.3 - 1.8 * u]), 0.45 + 0.5 * u, D.zip * Math.sin(Math.PI * u));
  }
  // ---- THE BOING (ON 508 + 516): a ring of round dust puffs pushed out under the car as it squashes ----
  const Hm = homeAt(t);
  if (Hm.boing > 0.05 && f < 530) {
    const u = 1 - Hm.boing;
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.4; puff(`bo${i}|${q8(u)}`, carW(t, [Math.cos(a) * (0.9 + 0.5 * u), 0.08, Math.sin(a) * (1.3 + 0.5 * u)]), 0.3 + 0.15 * u, Hm.boing); }
  }
  // ---- SNACK CRUMBS (ON 534): 4 tiny round crumbs popping off PAL's snack, falling into the car ----
  const Sn = palSnackAt(t);
  if (id === 4 && Sn.bite > 0.05) {
    const h = handAt(id, t, "L", "pal"), m: V3 = [h[0], h[1] + 0.16, h[2]];
    for (let i = 0; i < 4; i++) { const a = -0.8 + i * 0.5, r = 0.06 + 0.06 * (1 - Sn.bite), Pt: V3 = [m[0] + Math.cos(a) * r, m[1] - 0.08 - 0.12 * (1 - Sn.bite), m[2]]; card(`tbCrumb|${i}|${q8(Sn.bite)}`, (p) => { const g = p.g; g.globalAlpha = cl(Sn.bite * 1.5); g.fillStyle = INK; g.beginPath(); g.arc(256, 256, 120, 0, TAU); g.fill(); g.fillStyle = P.crumb; g.beginPath(); g.arc(256, 256, 96, 0, TAU); g.fill(); g.globalAlpha = 1; }, Pt, 0.03, 0.03, 0.05); }
  }
  return out;
};
