// OWNER: agent c (cast + fx). Every EFFECT card for "Mosquito" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (headAt, earAt, signHomeAt, bugsAt, crownPt, bucketLipAt):
//   THE HEARTS (swarmAt.hearts): tiny pink hearts popping off the happy mosquitoes (a BURST ON "favorite" 25, ON "magnet" 686 + 732), off the
//     two that land + hug BEAN's shoulder / sleeve (shot 1), off the pile (shot 2), the sniffers (shot 3), the halo (shot 4).
//   THE BUZZ TICKS (swarmAt.buzz): 2-3 tiny soft curved motion ticks behind a few flying bugs (never zigzag bolts, never tubes).
//   THE STINK SQUIGGLES (socksAt.stink; shot 2): soft WAVY lines (pale green, short, 3 per window) rising off the socks; THE SOCK POOF (219).
//   THE STAMP DUST (the x100 slam 289): a soft round dust puff at the cabinet's base + a few hearts.
//   THE SMELL PUFFS (smellAt; shot 3): soft ROUND cream-yellow puffs rising off BEAN's collar + his mitten (bigger + more on "way more"),
//     little sniff ticks at the bugs' noses (smellAt.sniff); THE CHEESE ICONS (cheeseAt.icons): little yellow cheese WEDGES (holes, an ink
//     outline, a shine) popping out of the puffs. Never over his face.
//   THE SOAP BUBBLES (bubblesAt; shot 3): a gush of round bubbles arcing from the bucket lip over BEAN ON "showers" 635, then a fluffy pile of
//     bubbles round his head + shoulders (his FACE stays clear), soft pops 652-662, a few drips (drip).
//   THE CROWN SPARKLES (crownAt.sparkle 686 + 732), PAL's CLAP TICKS (cheerAt.beat), THE FOLLOW SPARKLE (760) + THE POOFS: ONE round LIGHT
//     cloud over the whole sign 812-822 (opaque at 812-813 while board + pole vanish together under it), the crown's poof 816-824.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face; no tube / worm / bolt shapes.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, MQ_PAL, SHOTS, FOLLOW_W, swarmAt, socksAt, stampAt, smellAt, cheeseAt, bubblesAt, crownAt, followAt, beanNeckPt, portPt,
  podPt, palHeadPt, beatPh, BEAT_P, k1,
} from "./story";
import { signHomeAt, signPoofAt, headAt, handAt } from "./cast";
import { bugsAt, crownPt, bucketLipAt, BUG_R, helperPoofPt } from "./cast_mq_bugs";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm2 = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const TAU = Math.PI * 2;
/** PAL's clap weight (cast_mq_bean's local timing: the claps start once his slice is down) */
const clapW = (f: number) => k1(f, [[693, 0], [706, 1], [738, 1], [747, 0]]);
type G = CanvasRenderingContext2D;
const P = MQ_PAL;
const heart = (g: G, x: number, y: number, r: number, a: number) => {
  if (a < 0.02) return;
  g.save(); g.globalAlpha *= cl(a); g.translate(x, y); g.scale(r / 30, r / 30);
  const path = () => { g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(-40, -4, -18, -34, 0, -12); g.bezierCurveTo(18, -34, 40, -4, 0, 22); };
  g.lineWidth = 10; g.strokeStyle = INK; path(); g.stroke(); g.fillStyle = P.heartFx; path(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(-12, -10, 6, 4, -0.5, 0, TAU); g.fill();
  g.restore();
};
/** a cartoon CLOUD from round puffs: the ink rims first, then the fills, a sheen */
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
/** ONE SOLID round cloud: every puff's ink disc first, then every puff's light cream fill (one union: no inner rims, no hole, no ring), one
 *  soft sheen; never dark */
const solidCloud = (g: G, puffs: [number, number, number][], lw: number, fill = "#fff8ea") => {
  if (!puffs.length) return;
  g.save();
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.75)"; const [x0, y0, r0] = puffs[0]; g.beginPath(); g.ellipse(x0 - r0 * 0.35, y0 - r0 * 0.45, r0 * 0.4, r0 * 0.22, -0.4, 0, TAU); g.fill();
  g.restore();
};
/** a solid round cloud of radius ~R (px) about (cx, cy): a core disc + n overlapping rim puffs, all scaled by k about the centre */
const roundCloud = (cx: number, cy: number, R: number, k: number, n = 10): [number, number, number][] => {
  const o: [number, number, number][] = [[cx, cy, R * 0.68 * k]];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.35; o.push([cx + Math.cos(a) * R * 0.66 * k, cy + Math.sin(a) * R * 0.66 * k, R * (0.31 + 0.03 * (i % 3)) * k]); }
  return o;
};
const puffRing = (cx: number, cy: number, R: number, k: number, n = 8): [number, number, number][] => {
  const out: [number, number, number][] = [[cx, cy, R * 0.45 * k]];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.3; out.push([cx + Math.cos(a) * R * 0.55 * k, cy + Math.sin(a) * R * 0.4 * k, R * (0.26 + 0.05 * (i % 3)) * k]); }
  return out;
};
/** FILLED round puffs flying out (the poof) */
const burst = (g0: G, cx: number, cy: number, r: number, k: number, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  // all ink discs first, then all the white fills (one union outline: never ring-on-ring), composited with ONE alpha
  withAlpha(g0, Math.min(1, 2.5 * (1 - k)), (g) => {
    const P2s: [number, number, number][] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + 0.35, d = r * (0.25 + 0.6 * Math.sqrt(k)), q = r * 0.3 * (1 - k) ** 0.8;
      if (q >= 1) P2s.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, q]);
    }
    g.save();
    g.fillStyle = INK; for (const [x, y, q] of P2s) { g.beginPath(); g.arc(x, y, q + Math.max(2, r * 0.03), 0, TAU); g.fill(); }
    g.fillStyle = "#ece6f4"; for (const [x, y, q] of P2s) { g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
    g.fillStyle = "#ffffff"; for (const [x, y, q] of P2s) { g.beginPath(); g.arc(x - q * 0.08, y - q * 0.12, q * 0.88, 0, TAU); g.fill(); }
    g.restore();
  });
};
const bubble = (g: G, x: number, y: number, r: number, a = 1) => {
  if (a < 0.02) return;
  g.save(); g.globalAlpha *= cl(a);
  g.fillStyle = "rgba(232,246,255,0.55)"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  g.lineWidth = Math.max(3, r * 0.12); g.strokeStyle = P.bubbleRim; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.38, r * 0.26, r * 0.15, -0.6, 0, TAU); g.fill();
  g.restore();
};
const wedge = (g: G, x: number, y: number, r: number, a = 1) => {
  if (a < 0.02) return;
  g.save(); g.globalAlpha *= cl(a); g.translate(x, y);
  g.beginPath(); g.moveTo(-r, r * 0.55); g.lineTo(r, r * 0.55); g.lineTo(r, -r * 0.65); g.closePath();
  g.fillStyle = P.cheese; g.fill(); g.lineWidth = Math.max(4, r * 0.12); g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  g.fillStyle = P.cheeseHole; for (const [hx, hy, hr] of [[0.3, 0.3, 0.14], [-0.2, 0.42, 0.1], [0.65, 0.2, 0.09]]) { g.beginPath(); g.arc(hx * r, hy * r, hr * r, 0, TAU); g.fill(); }
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C, place = SHOTS[id - 1].place;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft });
  };
  // ---- THE HEARTS off the happy bugs (a little heart rising above each, phase-staggered) ----
  const S = swarmAt(t);
  for (const b of bugsAt(id, t)) {
    const k = Math.max(b.heart, S.hearts * (b.i % 3 === 0 ? 1 : 0));
    if (k < 0.05) continue;
    const ph = ((f / 20) + b.i * 0.37) % 1;
    card(`mqHeart|${q8(k)}|${Math.round(ph * 10)}`, (p) => heart(p.g, 256, 400 - 260 * ph, 70, k * Math.sin(Math.PI * ph)), at(b.p, 0.02, BUG_R * 1.5, 0), BUG_R * 2.4, BUG_R * 2.4, 0.04);
  }
  if (place === "lab") {
    // THE STINK PUFFS: small ROUND green-grey smell puffs rising straight UP off each SOCK (from the sock tops, above the bugs: never near a
    // bug's face, never a line / squiggle / strand); each grows in, drifts up, then shrinks away + THE SOCK POOF
    const So = socksAt(t);
    if (So.stink > 0.03) for (const sd of ["L", "R"] as const) for (const sx of [-1, 1]) for (let j = 0; j < 2; j++) {
      const ph = (((f - 180) / 22 + j * 0.5 + (sx > 0 ? 0.25 : 0) + (sd === "R" ? 0.12 : 0)) % 1 + 1) % 1;
      const r = 0.052 * So.stink * Math.sin(Math.PI * ph) ** 0.6 * (j ? 0.8 : 1);
      if (r < 0.006) continue;
      const Pt = at(portPt(sd), sx * 0.13 + 0.03 * Math.sin(ph * 5 + j * 2 + sx), 0.21 + 0.17 * ph, 0.06);
      card(`mqStinkPuff|${j}`, (p) => cloud(p.g, puffRing(256, 256, 220, 1, 5), "#c8d8b0", "#eef4e0", 7, 1, "#a8b898"), Pt, r * 2.6, r * 2.6, 0.03);
    }
    if (So.poof > 0.05) for (const sd of ["L", "R"] as const) card(`mqSockPoof|${sd}|${q8(So.poof)}`, (p) => cloud(p.g, puffRing(256, 256, 220, 1 - 0.4 * (1 - So.poof), 8), "#ffffff", "#ffffff", 8, So.poof), at(portPt(sd), 0, 0.15, 0.1), 0.45, 0.45, 0.05);
    // THE STAMP DUST at the cabinet base on the slam
    if (f >= 286 && f < 304) { const u = (f - 286) / 18; card(`mqDust|${Math.round(u * 36)}`, (p) => cloud(p.g, puffRing(256, 300, 230, 0.6 + 0.4 * u, 7), "#fff6ea", "#ffffff", 6, 1 - sm2(u)), at(podPt(), 0, -0.6, 0.3), 1.2, 1.2, 0.1); }
    void stampAt;
  }
  if (place === "yard") {
    // THE SMELL PUFFS: soft ROUND cream-yellow puffs rising off BEAN's collar + his mitten and drifting UP + screen-RIGHT, away from his face;
    // each grows in, then shrinks away at the top (never an alpha fade, never over his face) + THE CHEESE WEDGES popping out of them
    const Sm = smellAt(t), Cz = cheeseAt(t);
    if (Sm.on > 0.02) {
      // (6 SEPARATE puffs, each on its own fanned-out drift direction + speed: gaps between them, varied sizes, never one stacked column)
      const N = beanNeckPt(), Hm = handAt(id, t, "L"), more = 1 + 0.4 * Sm.more, NP = 6;
      for (let k = 0; k < NP; k++) {
        const ph = (((f - 360) / (40 + 9 * (k % 3)) + k / NP) % 1 + 1) % 1, src = k % 2 ? at(Hm, 0.05, 0.05, 0.02) : at(N, 0.13, -0.01, 0.12);
        const fan = [0.25, 0.75, 0.45, 1.0, 0.1, 0.6][k];
        const P0 = at(src, (0.12 + 0.36 * fan) * ph ** 0.8, (0.38 - 0.2 * fan) * ph, 0.02);
        const r = (0.024 + 0.036 * Math.sin(Math.PI * Math.min(1, ph * 1.15)) ** 0.7) * more * Sm.on * [1, 0.7, 1.15, 0.85, 0.75, 1.05][k];
        if (r < 0.006) continue;
        card(`mqSmell|${k % 3}`, (p) => cloud(p.g, puffRing(256, 256, 220, 1, 5), P.smell, P.smellHi, 6, 1, P.smellDk), P0, r * 2.6, r * 2.6, 0.03);
      }
      if (Cz.icons > 0.02) {
        // (up in the puffs' drift, clear of BEAN's face + every sniffer bug)
        const W3: [number, number, number, number][] = [[0.32, 0.5, 0.05, 0], [0.52, 0.38, 0.045, 1.3], [0.6, 0.15, 0.04, 2.6]];
        for (const [dx, dy, r, ph] of W3) {
          const Pt = at(N, dx, dy + 0.012 * Math.sin(f * 0.18 + ph), 0.2);
          card(`mqWedge|${q8(Cz.icons)}`, (p) => wedge(p.g, 256, 280, 170 * Math.min(1.12, Cz.icons), 1), Pt, r * 3.4, r * 3.4, 0.08);
        }
      }
      // tiny SNIFF ticks at two sniffers' noses (smellAt.sniff)
      if (Sm.sniff > 0.25 && Sm.sniff > 9) for (const b of bugsAt(id, t)) {
        if (b.i > 1) continue;
        card(`mqSniff|${q8(Sm.sniff)}`, (p) => { const g = p.g; g.lineCap = "round"; for (const a of [-0.5, 0, 0.5]) { g.lineWidth = 18; g.strokeStyle = INK; g.beginPath(); g.moveTo(256 + Math.cos(Math.PI + a) * 120, 256 + Math.sin(Math.PI + a) * 120); g.lineTo(256 + Math.cos(Math.PI + a) * (120 + 110 * Sm.sniff), 256 + Math.sin(Math.PI + a) * (120 + 110 * Sm.sniff)); g.stroke(); g.lineWidth = 8; g.strokeStyle = "#fff4c8"; g.stroke(); } }, at(b.p, -0.02, 0, 0.02), BUG_R * 3, BUG_R * 3, 0.03);
      }
    }
    // THE SOAP BUBBLES: the gush from the bucket lip arcing over BEAN ON "showers" (635), then a fluffy pile round his head + shoulders (his
    // FACE stays clear), soft pops 652-662, a few soapy drips
    const Bb = bubblesAt(t);
    if (Bb.tip > 0.05 && f < 652) {
      const L = bucketLipAt(id, t), H = headAt(id, t), NB = 12;
      for (let k = 0; k < NB; k++) {
        const u = (((f - 630) / 9 + k / NB) % 1 + 1) % 1, Pt: V3 = [L[0] + (H[0] - L[0]) * u, L[1] + (H[1] + 0.32 - L[1]) * u + 0.25 * Math.sin(Math.PI * u), L[2] + (H[2] + 0.1 - L[2]) * u];
        const r = (0.025 + 0.012 * (k % 3)) * Bb.tip * Math.min(1, u * 6);
        if (r > 0.004) card(`mqGush|${k % 3}`, (p) => bubble(p.g, 256, 256, 200, 1), Pt, r * 2.6, r * 2.6, 0.05);
      }
    }
    if (Bb.foam > 0.02) {
      const H = headAt(id, t);
      card(`mqFoam|${q8(Bb.foam)}|${Math.round(f / 2) % 12}`, (p) => {
        // (drawn at 1 / 1.4 about the centre on a 1.4x card: no bubble ever reaches the card edge)
        p.g.save(); p.g.translate(256, 256); p.g.scale(1 / 1.4, 1 / 1.4); p.g.translate(-256, -256);
        for (let i = 0; i < 30; i++) {
          const a = (i / 30) * TAU + 0.2 * Math.sin(i * 1.7), r = 205 + 34 * ((i * 5) % 3), x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r * 0.92 + 4 * Math.sin(f * 0.3 + i);
          if (y > 120 && y < 400 && Math.abs(x - 256) < 175) continue;
          const pop = f > 652 ? cl(1 - (f - 652 - (i % 5) * 1.6) / 4) : 1;
          bubble(p.g, x, y, (20 + 9 * ((i * 3) % 4)) * Math.min(1, Bb.foam * 1.4) * pop, 1);
        }
        p.g.restore();
      }, at(H, 0, 0.02, 0), 0.78 * 1.4, 0.78 * 1.4, 0.14);
    }
    if (Bb.drip > 0.05) {
      const H = headAt(id, t);
      for (let k = 0; k < 3; k++) { const ph = (((f - 640) / 14 + k / 3) % 1 + 1) % 1; card(`mqDrip|${k}`, (p) => { const g = p.g; g.fillStyle = P.bubbleRim; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(256, 90); g.bezierCurveTo(330, 260, 330, 400, 256, 420); g.bezierCurveTo(182, 400, 182, 260, 256, 90); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(232, 330, 22, 34, 0, 0, TAU); g.fill(); }, at(H, (k - 1) * 0.3, -0.12 - 0.22 * ph, 0.12), 0.05 * Bb.drip, 0.05 * Bb.drip, 0.02); }
    }
    // THE HELPER's POOFS: ONE small solid light cloud just BEHIND it, full size on 614 (it pops up on its stool in front) + on 653 (it shrinks away)
    if (id === 3) for (const f0 of [614, 653]) if (f >= f0 && f < f0 + 9) {
      const k = 1 - sm2((f - f0) / 9);
      if (k > 0.05) card(`mqHelperPoof|${Math.round(f)}`, (p) => solidCloud(p.g, roundCloud(256, 256, 236, k, 9), 8 * Math.max(0.4, k)), helperPoofPt(), 1.0, 1.0, 0);
    }
    // THE CROWN SPARKLES + THE CROWN POOF
    const Cr = crownAt(t);
    if (Cr.sparkle > 0.05) card(`mqCrownSpark|${q8(Cr.sparkle)}`, (p) => { for (const [x, y, r] of [[90, 150, 50], [420, 130, 44], [256, 60, 36]] as number[][]) drawSparkle(p.g, x, y, r, Cr.sparkle, P.sparkGold); }, crownPt(t), 0.4, 0.4, 0.08);
    // THE CROWN POOF: ONE small solid light cloud, full size on 816 (the crown gone under it), shrinking away as one piece
    if (f >= 816 && f < 824) { const k = 1 - sm2((f - 816) / 8); if (k > 0.05) card(`mqCrownPoof|${Math.round(f)}`, (p) => solidCloud(p.g, roundCloud(256, 256, 210, k, 8), 8 * Math.max(0.4, k)), at(crownPt(t), 0, 0.05, 0), 0.4, 0.4, 0.1); }
    // PAL's CLAP TICKS: ON each clap (the same beat envelope cast_mq_bean claps on), between his mittens at chest height
    if (id === 4 && f >= 693 && f < 747) {
      const cw = clapW(f), bp = beatPh(f) * BEAT_P, d = Math.min(bp, BEAT_P - bp), shut = cw * Math.exp(-((d / 2.4) ** 2));
      if (shut > 0.5) { const Pt = at(palHeadPt(), 0, -0.3, 0.3); card(`mqClap|${q8(shut)}`, (p) => { const g = p.g; g.lineCap = "round"; for (let i = 0; i < 5; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 4), r0 = 130, r1 = 130 + 80 * shut; g.lineWidth = 16; g.strokeStyle = INK; g.beginPath(); g.moveTo(256 + Math.cos(a) * r0, 300 + Math.sin(a) * r0); g.lineTo(256 + Math.cos(a) * r1, 300 + Math.sin(a) * r1); g.stroke(); g.lineWidth = 8; g.strokeStyle = "#fff4c8"; g.stroke(); } }, Pt, 0.34, 0.34, 0.05); }
    }
    // THE FOLLOW SPARKLE + THE SIGN POOF: ONE round LIGHT cloud swallowing the whole sign (board + pole) from BEHIND BEAN's body plane (the
    // sign's layer is behind his body: the cloud never crosses his face); opaque over 812-815 (board + pole vanish together ON 813 under it),
    // then bursting into FILLED puffs
    const Fo = followAt(t);
    if (id === 4 && Fo.sparkle > 0.03) { const sh = signHomeAt(id, t); card(`mqSpark|${q8(Fo.sparkle)}`, (p) => { for (let i = 0; i < 6; i++) drawSparkle(p.g, 80 + i * 70, 60 + 30 * (i % 2), 26, Fo.sparkle, "#fff4c8"); }, sh, FOLLOW_W * 1.6, FOLLOW_W * 0.8, 0.05, { cw: 1024, ch: 512 }); }
    if (id === 4 && f >= 813 && f < 823) {
      // ONE solid round light-cream cloud, FULL SIZE on 813 (the same frame board + pole vanish under it), then shrinking away as ONE piece
      const k = 1 - sm2((f - 813) / 9), D = 2.0;
      if (k > 0.04) card(`mqPoof|${Math.round(f)}`, (p) => solidCloud(p.g, roundCloud(256, 256, 240, k, 10), 9 * Math.max(0.4, k)), signPoofAt(id, 812 / FPS), D, D, 0.07);
    }
  }
  return out;
};
