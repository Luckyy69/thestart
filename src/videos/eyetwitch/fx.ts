// OWNER: agent c (cast + fx). Every EFFECT card for "Eyetwitch" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (cupAt3, mirrorAt3, magAt3, headScr):
//   THE INSIDE BUBBLE (shot 2, muscleAt.open 177-183 springy, to the cut 380): a round "x-ray" thought-bubble beside BEAN's head (insidePt,
//     INSIDE_R) with a few small round tail dots toward his twitching eye; inside: a pink EYELID curve and THE LID MUSCLE = a round ORANGE
//     SPRING-BLOB character (cute dot eyes, a smile, a little coil under it) BOUNCING on the lid at muscleAt.rate (phase ph: jump / squash),
//     sweating from 249 ("again and again"), flinching ON each trigger badge (278 / 292 / 312).
//   THE STEAM: 2-3 soft round white puffs rising off BEAN's cup (cupAt3; held or on the table via props) — round blobs, never a tube.
//   THE MIRROR TING (mirrorAt.ting ON 524) + THE MAGNIFIER GLINT (magnifierAt.glint ON 486): a small sparkle star on the glass / the rim.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, ET_PAL, INSIDE_R, muscleAt, mirrorAt, magnifierAt, sipAt, insidePt, inShot, CUP_BEAN_T } from "./story";
import { headScr, cupAt3, mirrorAt3, magAt3 } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm2 = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = ET_PAL;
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

/** THE INSIDE BUBBLE (canvas 1024 x 1024): the round bubble, the pink lid, THE LID MUSCLE bouncing */
const inside = (g: G, M: ReturnType<typeof muscleAt>, f: number) => {
  const R = 440, cx = 512, cy = 512;
  g.save();
  g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, R + 14, 0, TAU); g.fill();
  g.fillStyle = P.insideBg; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
  g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
  // the eyelid: a big soft pink curve across the lower half
  g.fillStyle = P.lidPink; g.strokeStyle = INK; g.lineWidth = 12;
  g.beginPath(); g.moveTo(cx - R, cy + 140); g.quadraticCurveTo(cx, cy + 40, cx + R, cy + 140); g.lineTo(cx + R, cy + R); g.lineTo(cx - R, cy + R); g.closePath(); g.fill(); g.stroke();
  // THE LID MUSCLE: a cute ROUND WIDE orange spring-blob (wider than tall) sitting on a squat COIL-BUN of 3 wide round rings; it does
  // jumping jacks on the lid (jump = up, squash = the landing), its two SHORT round nub-arms fly up at the top of each hop
  const up = 95 * M.jump, sq = 1 - 0.22 * M.squash + 0.08 * M.jump, fl = 12 * M.flinch * Math.sin(f * 2.2);
  const rx = 168 / Math.sqrt(sq), ry = 132 * sq, bx = cx + fl, lid = cy + 92, base = lid - up, coilH = 62 * (1 - 0.45 * M.squash), by = base - coilH - ry * 0.86;
  const bot = by + ry * 0.88;
  // its soft round shadow on the lid (smaller while it is up in the air)
  g.fillStyle = "rgba(150,60,60,0.25)"; g.beginPath(); g.ellipse(bx, lid + 6, 120 * (1 - 0.4 * M.jump), 18, 0, 0, TAU); g.fill();
  g.save(); g.translate(cx, base); g.scale(1.18, 1.18); g.translate(-cx, -base);
  // the coil-bun: 3 wide flat rings between the lid and the blob's bottom (ink under, orange over)
  for (let i = 0; i < 3; i++) {
    const y = base - (i + 0.5) * ((base - bot) / 3), w = 92 - 6 * i, h = 17 + 4 * sq;
    g.lineWidth = 34; g.strokeStyle = INK; g.beginPath(); g.ellipse(bx, y, w, h, 0, 0, TAU); g.stroke();
    g.lineWidth = 18; g.strokeStyle = P.coil; g.beginPath(); g.ellipse(bx, y, w, h, 0, 0, TAU); g.stroke();
    g.lineWidth = 5; g.strokeStyle = P.muscleHi; g.beginPath(); g.ellipse(bx, y - 3, w * 0.9, h * 0.8, 0, Math.PI * 1.1, Math.PI * 1.5); g.stroke();
  }
  // the SHORT round nub-arms (up at the top of the jump, down at the landing): round, never long
  const armA = -0.35 + 1.05 * M.jump;
  for (const sd of [-1, 1]) {
    const sx = bx + sd * rx * 0.8, sy = by + ry * 0.34, ex = sx + sd * Math.cos(armA) * 66, ey = sy - Math.sin(armA) * 66;
    g.lineCap = "round"; g.lineWidth = 58; g.strokeStyle = INK; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke();
    g.lineWidth = 40; g.strokeStyle = P.muscle; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(ex, ey, 34, 0, TAU); g.fill();
    g.fillStyle = P.muscleHi; g.beginPath(); g.arc(ex, ey, 23, 0, TAU); g.fill();
  }
  // the body
  g.fillStyle = INK; g.beginPath(); g.ellipse(bx, by, rx + 13, ry + 13, 0, 0, TAU); g.fill();
  g.fillStyle = P.muscleDk; g.beginPath(); g.ellipse(bx, by, rx, ry, 0, 0, TAU); g.fill();
  g.fillStyle = P.muscle; g.beginPath(); g.ellipse(bx - rx * 0.06, by - ry * 0.1, rx * 0.9, ry * 0.84, 0, 0, TAU); g.fill();
  // soft muscle "stripes" (fibre arcs: it IS a muscle) + the shine
  g.strokeStyle = "rgba(208,102,30,0.55)"; g.lineWidth = 9; g.lineCap = "round";
  for (const dx of [-0.62, 0.62]) { g.beginPath(); g.ellipse(bx + dx * rx * 0.5, by + ry * 0.1, rx * 0.34, ry * 0.62, 0, dx < 0 ? Math.PI * 0.62 : -Math.PI * 0.38, dx < 0 ? Math.PI * 1.25 : Math.PI * 0.25); g.stroke(); }
  g.fillStyle = P.muscleHi; g.beginPath(); g.ellipse(bx - rx * 0.42, by - ry * 0.55, rx * 0.26, ry * 0.15, -0.4, 0, TAU); g.fill();
  // its face: BIG cute eyes (white, dark pupil, two shines; squeezed into happy-shut arcs when it flinches), rosy cheeks, a little smile
  const ey0 = by - ry * 0.08, fk = cl(M.flinch * 1.6);
  for (const sd of [-1, 1]) {
    const ex = bx + sd * rx * 0.34;
    g.fillStyle = "rgba(255,110,140,0.45)"; g.beginPath(); g.ellipse(ex + sd * 28, ey0 + 62, 30, 16, 0, 0, TAU); g.fill();
    if (fk > 0.5) {
      g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(ex - sd * 26, ey0 - 18); g.lineTo(ex + sd * 14, ey0); g.lineTo(ex - sd * 26, ey0 + 18); g.stroke();
    } else {
      g.fillStyle = INK; g.beginPath(); g.ellipse(ex, ey0, 42, 50, 0, 0, TAU); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(ex, ey0, 33, 41, 0, 0, TAU); g.fill();
      g.fillStyle = "#2a1a20"; g.beginPath(); g.ellipse(ex + sd * 4, ey0 + 6, 22, 27, 0, 0, TAU); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex + sd * 4 - 8, ey0 - 4, 9, 0, TAU); g.fill(); g.beginPath(); g.arc(ex + sd * 4 + 7, ey0 + 15, 4, 0, TAU); g.fill();
    }
  }
  g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = "round";
  g.beginPath(); g.arc(bx, ey0 + 46, 24, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke();
  // the sweat drops (again and again): round teardrops beside its head
  if (M.sweat > 0.03) {
    g.globalAlpha = M.sweat;
    for (const [dx, dy] of [[-rx - 34, -ry * 0.55], [rx + 30, -ry * 0.75]]) {
      const x = bx + dx, y = by + dy;
      g.fillStyle = INK; g.beginPath(); g.arc(x, y, 25, 0, TAU); g.moveTo(x - 20, y - 12); g.lineTo(x, y - 52); g.lineTo(x + 20, y - 12); g.fill();
      g.fillStyle = P.sweat; g.beginPath(); g.arc(x, y, 18, 0, TAU); g.moveTo(x - 14, y - 10); g.lineTo(x, y - 42); g.lineTo(x + 14, y - 10); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x - 6, y - 4, 5, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  }
  g.restore();
  g.restore();
};
/** soft round steam puffs (canvas 512 x 512) */
const steam = (g: G, f: number, a: number) => {
  const puffs: [number, number, number][] = [];
  for (let i = 0; i < 3; i++) { const u = ((f / 40 + i / 3) % 1); puffs.push([256 + Math.sin(u * TAU + i) * 40, 460 - u * 380, 40 + 50 * u]); }
  cloud(g, puffs, P.steam, "#ffffff", 4, 0.55 * a, "#f4f0ec");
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
  // ---- THE INSIDE BUBBLE (shot 2) ----
  const Mu = muscleAt(t);
  if (id === 2 && Mu.open > 0.02) {
    const c = insidePt(), D = 2 * INSIDE_R * Mu.open;
    card(`etInside|${Math.round(f * 2)}`, (p) => inside(p.g, Mu, f), c, D, D, 0.05, { cw: 1024, ch: 1024 });
    // the tail dots toward his twitching eye (screen-right / down of the bubble)
    for (let i = 0; i < 3; i++) { const Pt = at(c, 0.3 + 0.06 * i, -0.24 - 0.05 * i, 0.02), r = (0.05 - 0.012 * i) * Mu.open; card(`etTail|${i}|${q8(Mu.open)}`, (p) => cloud(p.g, [[256, 256, 200]], P.insideBg, "#ffffff", 14), Pt, r, r, 0.04); }
  }
  // ---- THE STEAM off BEAN's cup ----
  const Sp = sipAt(t), cup = cupAt3(id, t) ?? (Sp.held < 0.5 ? CUP_BEAN_T : null);
  if (cup) { const Pt = at(cup, 0, 0.14, 0.02), k = guard(Pt, 0.2); if (k > 0.03) card(`etSteam|${Math.round(f) % 40}|${q8(k)}`, (p) => steam(p.g, f, k * Sp.steam), Pt, 0.16, 0.22, 0.03); }
  // ---- THE MIRROR TING + THE MAGNIFIER GLINT (shot 4) ----
  const ting = mirrorAt(t).ting, mi = mirrorAt3(id, t);
  if (mi && ting > 0.03) card(`etTing|${q8(ting)}`, (p) => drawSparkle(p.g, 256, 256, 200, ting, P.spark), at(mi, -0.05, 0.05, 0.02), 0.1, 0.1, 0.03);
  const gl = magnifierAt(t).glint, mg = magAt3(id, t);
  if (mg && gl > 0.03) card(`etGlint|${q8(gl)}`, (p) => drawSparkle(p.g, 256, 256, 200, gl, P.spark), at(mg, -0.05, 0.05, 0.02), 0.1, 0.1, 0.03);
  return out;
};
