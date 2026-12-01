// OWNER: agent c (cast). BEAN's SHOCKED MEME head (THE PEAK, 839-871, "your WHITE BLOOD CELLS."): one glance = "WAIT...
// WHAT?!": two GIANT eyeballs BULGING out of his skull (bigger than his cheeks, pop lines round them) with tiny pinprick
// pupils and tiny white-blue SPARKLES zipping round INSIDE them (the cells he is seeing: peakAt.shine), brows flung sky-high,
// the colour DRAINING out of his face (blue shock stripes down the forehead), the jaw DROPPED to his chest (a huge dark mouth,
// the top teeth, the tongue lolling out over his lip), every hair STANDING STRAIGHT UP, sweat drops flying off.
// k (0..1) = how far into the meme: the whole drawing eases between his normal stunned head (k 0) and the full meme (k 1), so
// the meme lands in one frame at 839 (k 1) and EASES back off 868-876 (no pop). ph = the two-drawing jitter (frame pairs);
// spk = the sparkle frame (a new sparkle position every 2 frames).
// Drawn head-local (head centre 0,0, half-width a = B_A) inside the MEME card (cast.ts: x 300 +- 196, y 322..975 bean units).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, MOUTH, TONGUE, rgba, rrect, local, thru, glow, tapered, ellPts, starPts, SH_SKIN } from "./cast_kit";
import { SKIN_B, HAIR, B_A, hairCap, ear } from "./cast_bean";
import { THROAT, THROAT_DK, UVULA, tearDrop } from "./cast_yawn";
import { IRIS_PAL } from "./story";

const hh = (i: number, s: number) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

/** the skull with the jaw dropped by k (below the eyes the head stretches down; the cheeks narrow a touch) */
const memeSkull = (a: number, k: number): P2[] => blobPts(0, 0, headBlob(23, a, 0), 96).map(([x, y]) => {
  if (y <= 0.02 * a) return [x * (1 + 0.04 * k), y * (1 + 0.06 * k)] as P2;
  const u = Math.min(1, y / a);
  return [x * (1 - 0.14 * k * u), y * (1 + 1.75 * k)] as P2;
});

/** a GIANT bulging eyeball with pin pupils + sparkles zipping inside */
const bulgeEye = (p: Pen, x: number, y: number, r: number, side: number, ph: number, spk: number, shine: number, k: number) => {
  const u = B_A / 50, jt = (ph ? 1 : -1) * 1.2 * u;
  glow(p, x, y, r * 1.4, "#bff4ff", 0.5 * k);
  // the socket shadow + the ball
  p.ell(x + jt, y + r * 0.12, r * 1.04, r * 0.5, rgba("#5a1a3a", 0.22), 0);
  const ball = ellPts(x + jt, y, r, r * 1.06, 48);
  p.poly(ball, WHITE, 0);
  p.clip(ball, () => {
    p.ell(x + jt + r * 0.28, y + r * 0.42, r * 0.95, r * 0.75, rgba("#9ab8ff", 0.25), 0);   // a cool shade under the ball
    // bloodshot veins creeping in from the edge
    for (let i = 0; i < 6; i++) {
      const a0 = (side > 0 ? 0.3 : 2.8) + i * 1.05 + (ph ? 0.08 : 0), r0 = r * 1.0, r1 = r * 0.7;
      const pts: P2[] = [];
      for (let j = 0; j <= 5; j++) { const t = j / 5, rr = r0 + (r1 - r0) * t, aa = a0 + 0.12 * Math.sin(j * 2.3 + i); pts.push([x + jt + Math.cos(aa) * rr, y + Math.sin(aa) * rr * 1.06]); }
      p.stroke(pts, 1.5 * u, "#ff4a62");
    }
    // the tiny shocked iris (BEAN's hazel) + a pinprick pupil, staring straight at the lens
    const ix = x + jt - side * 2 * u, iy = y + 2 * u, ri = r * (0.26 - 0.08 * k);
    p.ell(ix, iy, ri, ri, IRIS_PAL.iris, 2 * u);
    p.dot(ix, iy, ri * 0.42, IRIS_PAL.pupil);
    p.dot(ix - ri * 0.35, iy - ri * 0.4, ri * 0.2, WHITE);
    // THE SPARKLES zipping round inside the eye (white-blue dots with short comet tails)
    if (shine > 0.02) for (let i = 0; i < 4; i++) {
      const sp = 0.9 + 0.5 * hh(i, side), ang = spk * 0.55 * sp + hh(i, 3 + side) * 6.3, rad = r * (0.42 + 0.36 * hh(i, 5)), wob = 0.14 * Math.sin(spk * 0.9 + i);
      const px = x + jt + Math.cos(ang) * rad * (1 + wob), py = y + Math.sin(ang * 1.3) * rad * 0.9;
      const tx = -Math.sin(ang), ty = Math.cos(ang * 1.3) * 1.17, tl = Math.hypot(tx, ty) || 1;
      glow(p, px, py, 11 * u, "#5ad0ff", 0.9 * shine);
      p.stroke([[px - (tx / tl) * 16 * u * shine, py - (ty / tl) * 16 * u * shine], [px, py]], 3 * u, rgba("#7adcff", 0.9 * shine));
      p.poly(starPts(px, py, 6.5 * u * (0.6 + 0.4 * shine), 4, 0.28, (spk + i) * 0.4), "#ffffff", 0);
      p.dot(px, py, 2 * u, "#ffffff");
    }
    // a window glint
    p.stroke(thru([x + jt - r * 0.66, y - r * 0.18], [x + jt - r * 0.52, y - r * 0.58], [x + jt - r * 0.16, y - r * 0.74], 8), 3.6 * u, WHITE);
  });
  p.poly(ball, null, 4.8 * u);
  // POP lines round the bulge (2 drawings)
  if (k > 0.3) for (let i = 0; i < 4; i++) {
    const an = (side > 0 ? -1.25 : -1.9) + side * i * 0.42 + (ph ? 0.06 : -0.06), r0 = r * 1.18, r1 = r * (1.42 + 0.06 * (i % 2));
    p.stroke([[x + Math.cos(an) * r0, y + Math.sin(an) * r0], [x + Math.cos(an) * r1, y + Math.sin(an) * r1]], 3.4 * u * k);
  }
};

/** every hair standing STRAIGHT UP (k: how far) over his normal cap */
const frightHair = (p: Pen, a: number, k: number, ph: number) => {
  const n = 15;
  for (let i = 0; i < n; i++) {
    const v = i / (n - 1), bx = (v - 0.5) * 1.72 * a, by = -0.92 * a - 0.32 * a * Math.sin(v * Math.PI);
    const L = a * (0.2 + 0.5 * Math.sin(v * Math.PI) + 0.1 * hh(i, 9)) * k, lean = (v - 0.5) * 0.7 + (ph ? 0.04 : -0.04) * ((i % 2) * 2 - 1);
    const w = 0.1 * a, d: P2 = [Math.sin(lean), -Math.cos(lean)], nn: P2 = [-d[1], d[0]];
    const tip: P2 = [bx + d[0] * L, by + d[1] * L], mid: P2 = [bx + d[0] * L * 0.55, by + d[1] * L * 0.55];
    p.poly([[bx + nn[0] * w, by + nn[1] * w], [mid[0] + nn[0] * w * 0.6, mid[1] + nn[1] * w * 0.6], tip, [mid[0] - nn[0] * w * 0.6, mid[1] - nn[1] * w * 0.6], [bx - nn[0] * w, by - nn[1] * w]], i % 2 ? HAIR : mul(HAIR, [1.2, 1.1, 1.05]), 4.5);
  }
};

/** THE MEME head (head-local). k 0..1 (see the header), lt = the light angle */
export const drawMemeHead = (p: Pen, k: number, ph: number, spk: number, shine: number, lt: number) => {
  const a = B_A, u = a / 50, olS = p.ol; p.ol = 5;
  local(p, 0, 0, (ph ? 0.025 : -0.025) * k, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, SKIN_B);
    // the hair stands up BEHIND the crown line (drawn first, the cap covers its roots)
    local(p, 0, -0.2 * a, 0, () => frightHair(p, a, k, ph), 1.05, 1);
    const hp = memeSkull(a, k);
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a * (1 + k), 0.35);
    // the colour DRAINS: a cold blue wash down from the crown + the shock stripes on the forehead
    p.clip(hp, () => {
      const g = p.g, gr = g.createLinearGradient(0, -a, 0, 0.1 * a);
      gr.addColorStop(0, rgba("#5a6ad8", 0.55 * k)); gr.addColorStop(1, rgba("#5a6ad8", 0));
      g.fillStyle = gr; g.fillRect(-2 * a, -1.2 * a, 4 * a, 1.4 * a);
      for (let i = 0; i < 7; i++) { const x = (-0.42 + i * 0.14) * a; p.stroke([[x, -0.92 * a], [x, (-0.58 + 0.05 * (i % 2)) * a]], 2.6 * u * k, rgba("#3a3aa8", 0.75)); }
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // the normal hair cap (pushed up by the standing hair)
    local(p, 0, -0.2 * a - 0.06 * a * k, 0, () => hairCap(p, a, lt), 1.05, 1);
    // THE MOUTH: from under the nose down to the dropped chin
    const chin = 0.92 * a * (1 + 1.75 * k), top = 0.42 * a, bot = Math.max(top + 0.3 * a, chin - 0.3 * a), hw = (0.3 + 0.32 * k) * a, cy = (top + bot) / 2, hh2 = (bot - top) / 2;
    const mp: P2[] = [];
    for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); mp.push([hw * c * (1 + 0.12 * s) * (ph ? 1.01 : 0.99), cy + hh2 * (s < 0 ? -(Math.abs(s) ** 1.6) : Math.abs(s) ** 0.8)]); }
    p.poly(mp, THROAT, 0);
    p.clip(mp, () => {
      glow(p, 0, cy, hw * 1.2, THROAT_DK, 1);
      // the top teeth (a chunky row)
      for (let i = 0; i < 6; i++) { const x0 = (-0.7 + i * 0.235) * hw; p.poly(rrect(x0, top - 8 * u, x0 + 0.22 * hw, top + 0.16 * hh2 + (i === 2 || i === 3 ? 0.06 * hh2 : 0), 4 * u), WHITE, 2.2 * u); }
      // the uvula wobbling
      const sw = (ph ? 1 : -1) * 0.06 * hw, uy = top + 0.2 * hh2, ul = 0.34 * hh2;
      p.poly([[-0.07 * hw, uy], [0.07 * hw, uy], [0.09 * hw + sw, uy + ul], [sw, uy + ul + 0.12 * hw], [-0.09 * hw + sw, uy + ul]], UVULA, 2.6 * u);
      // the tongue lying in the jaw
      p.ell(0, bot - 0.08 * hh2, 0.7 * hw, 0.32 * hh2, TONGUE, 3 * u);
      p.stroke([[0, bot - 0.32 * hh2], [0, bot - 0.02 * hh2]], 2.2 * u, "#c83a5a");
    });
    p.poly(mp, null, 6 * u);
    // ... and lolling OUT over the bottom lip
    if (k > 0.2) { const tw = 0.36 * hw, ty = bot - 0.04 * hh2; const tg: P2[] = [...thru([-tw, ty], [-tw * 1.06, ty + 0.5 * tw * k], [0, ty + 0.8 * tw * k + (ph ? 3 : 0)], 8), ...thru([0, ty + 0.8 * tw * k + (ph ? 3 : 0)], [tw * 1.06, ty + 0.5 * tw * k], [tw, ty], 8).slice(1)]; p.poly(tg, TONGUE, 3 * u); p.stroke([[0, ty + 4], [0, ty + 0.55 * tw * k]], 2 * u, "#c83a5a"); }
    // the nose
    p.ell(0, 0.24 * a, 7.5 * u, 6.2 * u, "#ff5a4a", 2.4 * u); p.dot(-2.4 * u, 0.24 * a - 2.2 * u, 1.9 * u, "rgba(255,255,255,0.85)");
    // THE EYES: giant + bulging
    const er = (0.3 + 0.36 * k) * a, ey = -0.12 * a - 0.12 * a * k;
    for (const sd of [-1, 1]) bulgeEye(p, sd * (0.4 + 0.12 * k) * a, ey, er * (sd > 0 ? 1.04 : 1) * (ph ? 1.02 : 1), sd, ph, spk, shine, k);
    // brows flung sky-high (arched, floating), over the hair with a skin halo
    for (const sd of [-1, 1]) {
      const bx = sd * (0.42 + 0.12 * k) * a, by = ey - er - (6 + 8 * k) * u + (ph ? 1.5 * u : 0);
      const b0: P2 = [bx - sd * 16 * u, by + 5 * u], b1: P2 = [bx + sd * 14 * u, by + 2 * u];
      p.stroke(thru(b0, [bx, by - 5 * u], b1, 8), 5.2 * u, INK);
      tapered(p, b0, [bx - sd * 4 * u, by - 3 * u], 6 * u, 5 * u);
    }
    // sweat drops flying off (2 drawings)
    if (k > 0.3) for (const [x, y, r] of [[-1.38, -0.62, -0.7], [1.42, -0.42, 0.7], [-1.3, 0.3, -1.0], [1.32, 0.42, 1.0]] as const) tearDrop(p, x * a + (ph ? 5 : -5), y * a, 9 * u * k, r);
  });
  p.ol = olS;
};
void MOUTH;
