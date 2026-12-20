// OWNER: agent c (cast + fx). Every EFFECT card for "Tongue" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, headScr):
//   THE STRAIN PUFFS (shot 1 + the loop run-up, strainAt.puffs): small ROUND white effort puffs popping out in a crown ABOVE BEAN's head
//     (never in front of the face, never at the hands), a gentle loop-safe bob.
//   THE SCRUNCH PUFFS (shot 2, scrunchAt.puffs): the same round effort puffs, bigger, round the top of the close-up head.
//   THE LONE MOTE (shot 2, ceilingAt.mote / moteK 298-336): ONE soft round golden dust mote drifting slowly DOWN through the frame (the only
//     thing that moves on "Nothing"), a soft warm halo.
//   THE SLUMP PUFF (shot 3, giveUpAt ON 532): two small round dust puffs from the armchair cushion either side of BEAN as he slumps.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face; nothing tube- or stick-shaped (no speed ticks, no lines).
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, TG_PAL, cyc, cycSin, strainAt, scrunchAt, ceilingAt, giveUpAt, seatAt, inShot } from "./story";
import { headScr, headAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = TG_PAL;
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
  const guard = (Pt: V3, size: number, faceK = 1.05, faces = true) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    if (faces) for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); }
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  // ---- THE STRAIN / SCRUNCH PUFFS: a crown of round effort puffs above BEAN's head ----
  const Sr = strainAt(t), Sc = scrunchAt(t), pk = id === 2 ? Sc.puffs : id === 1 || id === 4 ? Sr.puffs : 0;
  if (pk > 0.02 && inShot(id).includes("bean")) {
    // four ROUND puffs ringing the top of the head (two each side, off the hair: never over the face), each puffing up + softening on its
    // own loop-safe beat (cyc), so the crown "steams" while he strains; a gentle bob
    // (THE SCRUNCH close-up fills the frame width: there its puffs sit tight on the hair-top corners, still never over the face)
    const H = headAt(id, t, "bean"), big = 1, fk = id === 2 ? 0.72 : 0.95;
    const ring: [number, number, number][] = id === 2 ? [[0, -0.21, 0.15], [1, -0.15, 0.25], [2, 0.15, 0.25], [3, 0.21, 0.15]] : [[0, -0.3, 0.13], [1, -0.19, 0.3], [2, 0.19, 0.3], [3, 0.3, 0.13]];
    for (const [i, dx, dy] of ring) {
      const ph = (cyc(f, 2) + i * 0.25) % 1, sw = Math.sin(Math.PI * ph), swell = 0.82 + 0.3 * sw, rise = 0.02 * sw;
      const bob = 0.01 * cycSin(f, 2, i * 0.33), Pt = at(H, dx * big * (1 + 0.12 * sw), (dy + bob + rise) * big, 0.02), k = guard(Pt, 0.1 * big, fk) * pk;
      const w = (0.11 + 0.015 * (i % 2)) * big * swell * (id === 2 ? 0.72 : 1);
      if (k > 0.03) card(`tgPuff|${i}|${q8(k)}`, (p) => cloud(p.g, [[256, 270, 130], [190, 300, 82], [322, 300, 82]], P.puff, "#ffffff", 10, k, P.puffShade), Pt, w, w, 0.03);
    }
  }
  // ---- THE LONE MOTE (shot 2): one soft golden mote drifting down through the frame ----
  const Ce = ceilingAt(t);
  if (id === 2 && Ce.moteK > 0.02) {
    const H = headAt(id, t, "bean"), u = Ce.mote, Pt = at(H, 0.12 + 0.05 * Math.sin(u * 5), 0.55 - 0.75 * u, 0.15), k = Ce.moteK * guard(Pt, 0.04, 0.6);
    if (k > 0.02) card(`tgMote|${q8(k)}`, (p) => { const g = p.g; g.save(); g.globalAlpha = cl(k); const gr = g.createRadialGradient(256, 256, 8, 256, 256, 250); gr.addColorStop(0, P.mote); gr.addColorStop(0.18, "rgba(255,232,176,0.8)"); gr.addColorStop(1, "rgba(255,232,176,0)"); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.fill(); g.restore(); }, Pt, 0.05, 0.05, 0, { soft: true });
  }
  // ---- THE SLUMP PUFF (shot 3): two small round dust puffs off the armchair cushion ON 532 ----
  const f0 = f - 532;
  if (id === 3 && f0 >= 0 && f0 < 16 && giveUpAt(t).k > 0) {
    const S = seatAt("bean", id), u = f0 / 16, k = Math.sin(Math.PI * Math.min(1, u * 1.4));
    for (const sd of [-1, 1]) { const Pt = at(S, sd * (0.3 + 0.12 * u), 0.04 + 0.05 * u, 0.12), w = 0.12 * (0.8 + 0.5 * u); card(`tgSlump|${sd}|${q8(k)}|${q8(u)}`, (p) => cloud(p.g, [[256, 290, 120], [180, 320, 80], [330, 320, 80]], P.dust, "#ffffff", 10, k, P.dustShade), Pt, w, w, 0.04); }
  }
  return out;
};
