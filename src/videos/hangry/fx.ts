// OWNER: cast + fx. Every EFFECT card (unlit Canvas2D cards, camera-facing). The list:
// (shot 1) the fork-TAP ticks at the plate (frame pairs), the meter's red-zone PING sparkles, the stomach GROWL: rumble arcs
//   round his belly + a big "GRRR!" burst over the tablecloth (>= 6 % of the frame height);
// (shots 2-4) the syrup GLUG bubbles on the drain, the officer's "PANIC!" burst + flying papers, sugar crumbs + sparkles at the
//   brain's mouth on the chomps, a sparkle pop round the "20 %" slice, the lever's "CLUNK!" burst + impact ring at the knob (250),
//   orange splashes at the funnel as the bottles pour;
// (shot 5) THE MEME: ear STEAM jets (two drawings), a red + yellow pop-art RAGE burst BEHIND him, spit flecks on the roar;
// (shot 6) THE LEAF (one autumn leaf tumbling across the EMPTY bear spot, >= 6 % of the frame height, a dust swirl under it),
//   slow-motion streaks + a tiny "z" behind the sloth;
// (shots 7-8) a sparkle on the doll hand-over + the catch, "it's you!" heart sparks on the compare, the cushion's landing puff,
//   stomach-growl arcs on both partners, a glint per pin jab, the dolls' "eep" sweat drops;
// (shot 9) the partner's "SNAP!" burst + a red rage puff, the "CHOMP!" burst + crumbs, a wink sparkle, THE HEART (>= 5 %).
// RULES: no pops (cards scale / fade in + out), pure functions of (id, t), two drawings on frame PAIRS, nothing over a face,
// every card FITTED inside the frame + out of the watermark corner + the caption band (fit(): screen space, from story camAt).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace, SU } from "../bridge/cast";
import { V3, FPS, METER_D, PORTAL_SPANS, CAFE, LAB, BEARSPOT_L, LTABLE_Y, camAt, hookAt, hqAt, memeAt, nobearAt, labAt, buttonAt, meterAt, smooth, GIVE_F } from "./story";
import { headAt, handAt, beanAt, BEAN_SC, sandwichAt, slothWorld, SLOTH_SC } from "./cast";
import { RAGE_EAR } from "./cast_hb";
import { TANK_AT, syrupY, FUNNEL_AT } from "./body";
import { METER_AT, leverKnobAt, CUSHION_AT } from "./props";
import { drawDial } from "./fx_port";
import { P2, WHITE, rgba, local, alpha, glow, thru, rnd } from "./cast_kit";
import { starPts, letter } from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));
const qq = (v: number, n = 12) => Math.round(v * n) / n;
const ASP = 1440 / 2560;

/** the DIALPORT card's world centre (== props METER_AT, 1 cm toward the lens so it sits over the meter's dial) */
export const DIALPORT_C: V3 = at(METER_AT, 0, 0, 0.01);
const USE_DIALPORT = false;
/** is the DIALPORT card on at frame f of shot id (its alpha): off (props' dial texture carries the portal) */
export const portK = (id: number, f: number) => {
  let k = 0;
  for (const P of PORTAL_SPANS) if (P.out === id && id === 1 && USE_DIALPORT) k = Math.max(k, Math.min(1, Math.max(0, (f - (P.f0 - 8)) / 6)));
  return k;
};

// ---------------- screen-space fitting (inside the frame, off the watermark + the captions) ----------------
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** move P (a card hw x hh metres half-size) inside the safe frame: |x| <= 0.92, -0.62 <= y <= 0.9 (NDC), out of the top-left
 *  watermark box (x < -0.16, y > 0.7) */
const fit = (id: number, f: number, P: V3, hw: number, hh: number): V3 => {
  const c = camAt(id, f), fw = nrm(sub(c.look, c.pos)), rt = nrm([-fw[2], 0, fw[0]]), up: V3 = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]];
  const d = sub(P, c.pos), z = dot(d, fw);
  if (z < 0.3) return P;
  const tv = Math.tan((c.fov * Math.PI) / 360), kx = z * tv * ASP, ky = z * tv, x0 = dot(d, rt) / kx, y0 = dot(d, up) / ky, sx = hw / kx, sy = hh / ky;
  const x = Math.max(-0.92 + sx, Math.min(0.92 - sx, x0));
  let y = Math.max(-0.62 + sy, Math.min(0.9 - sy, y0));
  if (x - sx < -0.16 && y + sy > 0.7) y = 0.7 - sy;
  const dx = (x - x0) * kx, dy = (y - y0) * ky;
  return [P[0] + rt[0] * dx + up[0] * dy, P[1] + rt[1] * dx + up[1] * dy, P[2] + rt[2] * dx + up[2] * dy];
};

// ---------------- drawers (canvas px) ----------------
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const grad = (p: Pen, y0: number, y1: number, cols: string[]) => { const g = p.g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); return g; };
/** a SOUND WORD on a jagged pop burst (two drawings: the burst's spikes + a tilt nudge) */
const dWord = (p: Pen, W: number, H: number, word: string, ph: number, burst: [string, string], txt: string[], tilt = -0.08, seed = 3) => {
  const R = H * 0.47;
  local(p, W / 2, H / 2, 0, () => {
    const pts = starPts(0, 0, R, 13, 0.72, -Math.PI / 2 + (ph ? 0.08 : 0), seed + ph, 0.25).map(([x, y]) => [x * (W / H) * 0.92, y] as P2);
    p.poly(pts, burst[0], 9);
    p.poly(pts.map(([x, y]) => [x * 0.8, y * 0.8] as P2), burst[1], 0);
  });
  local(p, W / 2, H * 0.52, tilt + (ph ? 0.025 : -0.025), () => {
    const size = H * 0.42;
    letter(p, word, 0, 0, size, grad(p, -size / 2, size / 2, txt), size * 0.17, size * 0.06, W * 0.84);
  });
};
const sparkle = (p: Pen, x: number, y: number, r: number, col: string) => { p.poly(starPts(x, y, r, 4, 0.24), col, Math.max(2, r * 0.12)); p.dot(x, y, r * 0.16, WHITE); };
const heart = (p: Pen, cx: number, cy: number, r: number, col: string, ink: number) => {
  const pts: P2[] = [];
  for (let i = 0; i < 48; i++) { const t = (i / 48) * Math.PI * 2; pts.push([cx + r * Math.pow(Math.sin(t), 3), cy - (r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16]); }
  p.poly(pts, col, ink);
  p.ell(cx - r * 0.42, cy - r * 0.38, r * 0.2, r * 0.13, rgba(WHITE, 0.85), 0);
};
const rumble = (p: Pen, W: number, H: number, ph: number, side: number, col = INK) => {
  // three wobbly arcs ")))" (side +1 = opening toward screen-right)
  for (let i = 0; i < 3; i++) {
    const r = H * (0.16 + 0.12 * i), cx = W / 2 - side * W * 0.3, pts: P2[] = [];
    for (let k = 0; k <= 14; k++) { const a = -0.75 + (1.5 * k) / 14, w = 1 + 0.05 * Math.sin(k * 2.3 + ph * 2 + i); pts.push([cx + side * Math.cos(a) * r * w, H / 2 + Math.sin(a) * r * w]); }
    p.stroke(pts, H * 0.045, col);
  }
};
/** QA-B #24: the cartoon ANGER mark (four red brackets bowed toward the centre), not a puff */
const angerMark = (p: Pen, cx: number, cy: number, k: number) => {
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const ox = cx + sx * 66 * k, oy = cy + sy * 66 * k, a0 = Math.atan2(-sy, -sx), pts: P2[] = [];
    for (let i = 0; i <= 10; i++) { const a = a0 - 0.62 + (1.24 * i) / 10; pts.push([ox + Math.cos(a) * 44 * k, oy + Math.sin(a) * 44 * k]); }
    p.stroke(pts, 30 * k, INK); p.stroke(pts, 17 * k, "#ff2a2a");
  }
};
const puff = (p: Pen, cx: number, cy: number, r: number, seed: number, col = "#ffffff") => {
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + rnd(seed, i), rr = r * (0.5 + 0.25 * rnd(seed, i + 7)); p.ell(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.45, rr, rr * 0.9, col, Math.max(3, r * 0.08)); }
  p.ell(cx, cy, r * 0.65, r * 0.55, col, 0);
};
const steamJet = (p: Pen, W: number, H: number, ph: number, k: number) => {
  // puffs travelling up the jet (two drawings: shifted half a step), a hot glow at the vent
  glow(p, W / 2, H * 0.9, W * 0.2, "#ffb0a0", 0.6);
  for (let i = 0; i < 4; i++) {
    const u = (i + (ph ? 0.5 : 0)) / 4, y = H * (0.86 - 0.66 * u), x = W / 2 + W * 0.06 * Math.sin(u * 7 + i), r = W * (0.13 + 0.2 * u) * k;
    alpha(p, 1 - 0.5 * u, () => puff(p, x, y, r, i * 3 + ph, "#ffffff"));
  }
};
const leafDraw = (p: Pen, W: number, H: number) => {
  // ONE autumn maple-ish leaf: lobes, veins, a stem; orange -> red
  const cx = W / 2, cy = H * 0.5, R = W * 0.4, pts: P2[] = [];
  for (let i = 0; i < 80; i++) {
    const a = (i / 80) * Math.PI * 2 - Math.PI / 2, lobe = 0.58 + 0.42 * Math.pow(Math.abs(Math.cos(a * 2.5)), 0.7), stemNotch = Math.abs(a - Math.PI / 2) < 0.35 ? 0.45 : 1;
    pts.push([cx + Math.cos(a) * R * lobe * stemNotch, cy + Math.sin(a) * R * lobe * stemNotch * 0.95]);
  }
  const g = p.g, gr = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  gr.addColorStop(0, "#ffb02a"); gr.addColorStop(0.55, "#f06a1a"); gr.addColorStop(1, "#c8321a");
  g.save(); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = gr; g.fill(); g.restore();
  p.poly(pts, null, W * 0.03);
  for (const a of [-Math.PI / 2, -Math.PI / 2 - 1.25, -Math.PI / 2 + 1.25, -Math.PI / 2 - 2.5, -Math.PI / 2 + 2.5]) p.stroke([[cx, cy + R * 0.2], [cx + Math.cos(a) * R * 0.72, cy + Math.sin(a) * R * 0.72]], W * 0.02, rgba("#8a2a10", 0.85));
  p.stroke(thru([cx, cy + R * 0.2], [cx + R * 0.06, cy + R * 0.6], [cx - R * 0.04, cy + R * 0.98], 8), W * 0.04, "#6a3a1a");
};
const paper = (p: Pen, W: number, H: number) => { p.poly([[W * 0.2, H * 0.12], [W * 0.82, H * 0.2], [W * 0.78, H * 0.9], [W * 0.16, H * 0.82]], "#fbfbf4", W * 0.03); for (let i = 0; i < 4; i++) p.stroke([[W * 0.28, H * (0.32 + 0.13 * i)], [W * 0.7, H * (0.36 + 0.13 * i)]], W * 0.03, rgba("#8aa0c8", 0.9)); };
const crumbs = (p: Pen, W: number, H: number, v: number, seed: number) => {
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (rnd(seed, i) - 0.5) * 2.6, r = W * (0.12 + 0.3 * v) * (0.6 + 0.5 * rnd(seed, i + 3)), x = W / 2 + Math.cos(a) * r, y = H / 2 + Math.sin(a) * r + H * 0.25 * v * v;
    local(p, x, y, rnd(seed, i) * 3, () => p.poly([[-W * 0.03, -W * 0.02], [W * 0.035, -W * 0.025], [W * 0.025, W * 0.03], [-W * 0.03, W * 0.02]], i % 3 ? "#e8b060" : "#fffaf0", W * 0.012));
  }
};
const drop = (p: Pen, x: number, y: number, r: number, rot: number) => local(p, x, y, rot, () => { p.poly([[0, -r * 1.5], [r * 0.8, r * 0.2], [0, r], [-r * 0.8, r * 0.2]], "#bfe8ff", Math.max(2, r * 0.2)); p.ell(-r * 0.25, 0, r * 0.18, r * 0.3, rgba(WHITE, 0.9), 0); });
const ring = (p: Pen, W: number, v: number, col: string) => alpha(p, 1 - v, () => { const g = p.g; g.save(); g.lineWidth = W * 0.05 * (1 - 0.6 * v); g.strokeStyle = col; g.beginPath(); g.arc(W / 2, W / 2, W * (0.15 + 0.32 * v), 0, Math.PI * 2); g.stroke(); g.restore(); });
const rageBurst = (p: Pen, W: number, ph: number) => {
  const c = W / 2;
  p.poly(starPts(c, c, W * 0.49, 18, 0.72, -Math.PI / 2 + (ph ? 0.06 : 0), 5 + ph, 0.18), "#ffd21a", 0);
  p.poly(starPts(c, c, W * 0.4, 18, 0.74, -Math.PI / 2 + 0.17 + (ph ? 0.06 : 0), 9 + ph, 0.2), "#ff2a1a", 0);
  const g = p.g; g.save(); g.beginPath(); g.arc(c, c, W * 0.3, 0, Math.PI * 2); g.clip();
  for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) { const px = c - W * 0.3 + (x + (y % 2) * 0.5) * W * 0.045, py = c - W * 0.3 + y * W * 0.045, r = W * 0.012 * (1 - Math.hypot(px - c, py - c) / (W * 0.33)); if (r > 0) p.dot(px, py, r, rgba("#ffe04a", 0.8)); }
  g.restore();
};
const streaks = (p: Pen, W: number, H: number, ph: number, dir: number) => { for (let i = 0; i < 4; i++) { const y = H * (0.2 + 0.2 * i), x0 = W / 2 - dir * W * (0.1 + 0.06 * (i % 2) + (ph ? 0.03 : 0)); p.stroke([[x0, y], [x0 - dir * W * 0.3, y]], H * 0.03, rgba("#ffffff", 0.9)); } };

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2;
  /** a camera-facing card: world centre P (fitted into the frame), w x h metres, cw x ch canvas px */
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean; nofit?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const Q = o.nofit ? P : fit(id, f, P, w * 0.5, h * 0.5);
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Q[0], y: Q[1], z: Q[2], w, h, rot: o.rot, soft: o.soft });
  };
  /** pop-in scale (a little overshoot) * the fade-out scale */
  const pop = (f0: number, f1: number, inD = 4, outD = 6) => { if (f < f0 || f >= f1 + outD) return 0; const u = Math.min(1, (f - f0) / inD), s = u < 1 ? 0.3 + 0.7 * u + 0.25 * Math.sin(Math.PI * u) : 1; return s * (1 - 0.4 * rmp(f, f1, outD)); };
  const fade = (f0: number, f1: number, inD = 4, outD = 6) => rmp(f, f0, inD) * (1 - rmp(f, f1, outD));
  const word = (key: string, w: string, P: V3, W: number, k: number, a: number, burst: [string, string], txt: string[], tilt = -0.08) => {
    if (k < 0.02 || a < 0.02) return;
    const kq = qq(k, 20), aq = qq(a, 10);
    card(`${key}|${pair}|${aq}`, (p) => alpha(p, aq, () => dWord(p, 768, 384, w, pair, burst, txt, tilt)), P, W * kq, W * 0.5 * kq, { cw: 768, ch: 384 });
  };
  const ek = portK(id, f);
  if (ek > 0.01) card(`dialport|${Math.round(ek * 8)}|${Math.round(meterAt(f) * 50)}`, (p) => { p.g.globalAlpha = ek; drawDial(p.g, 1024, 1024, 1000, { kind: "hangry", needle: meterAt(f) }); p.g.globalAlpha = 1; }, DIALPORT_C, METER_D * 1.02, METER_D * 1.02, { cw: 2048, ch: 2048, nofit: true });

  // ================= shot 1: THE HOOK =================
  if (id === 1) {
    const H = hookAt(id, t), B = beanAt(id, t);
    // the fork TAP ticks (two drawings), beside the plate
    if (f < 42) { const tk = 1 - rmp(f, 38, 4); card(`tap${H.tap}|${qq(tk)}`, (p) => alpha(p, tk, () => { for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * 0.6, r1 = H.tap ? 100 : 86; p.stroke([[128 + Math.cos(a) * 52, 160 + Math.sin(a) * 52], [128 + Math.cos(a) * r1, 160 + Math.sin(a) * r1]], 13, INK); } }), at(handAt(id, t), 0.03, -0.045, 0.05), 0.13, 0.13, { cw: 256, ch: 256 }); }   // QA B7: at the fork tip
    // the meter's PING sparkles (round the dial's rim, never over its face)
    const pg = pls(f, 17, 3, 5, 6);
    if (pg > 0.02) card(`ping|${qq(pg)}|${pair}`, (p) => alpha(p, pg, () => { sparkle(p, 60, 70, 50 * pg + (pair ? 6 : 0), "#fff27a"); sparkle(p, 455, 110, 40 * pg, "#ffffff"); sparkle(p, 460, 430, 30 * pg, "#ffc830"); }), at(METER_AT, 0.0, 0.0, 0.06), 0.52, 0.52);
    // the GROWL: rumble arcs either side of his belly + the big GRRR! burst over the tablecloth
    const gw = pls(f, 25, 4, 15, 6);
    if (gw > 0.02) {
      for (const sd of [-1, 1]) card(`rumble${sd}|${pair}|${qq(gw)}`, (p) => alpha(p, gw, () => rumble(p, 256, 256, pair, sd, "#3a2418")), at(B, sd * 0.3, 0.38, 0.12), 0.2, 0.2, { cw: 256, ch: 256 });
      word("grrr", "GRRR!", at(CAFE, 0.24, 0.5, 1.0), 0.62, pop(26, 42, 4, 6), fade(26, 42, 2, 6), ["#5a3418", "#a86a2a"], ["#fff6a0", "#ffb43a", "#e8501a"], -0.1);
    }
  }
  // ================= shots 2-4: BRAIN HQ =================
  if (id >= 2 && id <= 4) {
    const H = hqAt(id, t);
    // GLUG bubbles rising off the draining syrup (frame pairs)
    if (f >= 95 && f < 124) {
      const k = fade(95, 117, 3, 6);
      card(`glug${pair}|${qq(k)}`, (p) => alpha(p, k, () => { for (let i = 0; i < 6; i++) { const x = 60 + 390 * rnd(3, i), yy = 440 - ((rnd(5, i) * 300 + (pair ? 50 : 0)) % 380), r = 18 + 14 * rnd(7, i); p.ell(x, yy, r, r, rgba("#fff0c0", 0.9), 5); p.dot(x - r * 0.35, yy - r * 0.35, r * 0.25, WHITE); } }), [TANK_AT[0] + 0.1, syrupY(id, t) + 0.2, TANK_AT[2] + 0.78], 0.6, 0.6);
    }
    // the officer's PANIC! burst (above + screen-left of his head) + four papers flying off the console
    if (f >= 126 && f < 160) {
      const hd = headAt(id, t, "officer");
      word("panic", "PANIC!", at(hd, -0.6, 0.5, 0.1), 0.9, pop(127, 146, 4, 8), fade(127, 146, 2, 8), ["#ff2a1a", "#ffd21a"], ["#ffffff", "#ffe060", "#ff7a1a"], -0.12);
      const pk = fade(127, 146, 3, 8);
      for (let i = 0; i < 4; i++) {
        const u = Math.min(1, (f - 127) / 26), sd = i % 2 ? 1 : -1, P = at(hd, sd * (0.42 + 0.3 * u + 0.08 * i), -0.55 + 1.0 * u - 0.6 * u * u + 0.07 * i, 0.25);
        card(`paper${i}|${qq(pk)}`, (p) => alpha(p, pk, () => paper(p, 128, 128)), P, 0.2, 0.2, { cw: 128, ch: 128, rot: sd * (0.4 + 4 * u + i) });
      }
    }
    // the brain's chomps: sugar crumbs + sparkles at the corners of its mouth (frame pairs)
    if (H.eat > 0.05) {
      const bm = at(headAt(id, t, "brain"), 0, -0.3, 0.12), ea = qq(H.eat, 8);
      for (const sd of [-1, 1]) card(`bcrumb${sd}|${pair}|${ea}`, (p) => alpha(p, ea, () => { crumbs(p, 256, 256, pair ? 0.7 : 0.35, 4 + sd); sparkle(p, 128 + sd * 70, 70, pair ? 26 : 18, "#fff8d0"); }), at(bm, sd * 0.42, 0.06, 0), 0.22, 0.22, { cw: 256, ch: 256 });
    }
    // the "20 %" slice: a sparkle pop round it as it lands in the hand
    const sk = pls(f, 185, 3, 6, 6);
    if (sk > 0.02) card(`slice|${qq(sk)}|${pair}`, (p) => alpha(p, sk, () => { sparkle(p, 90, 100, 60 * sk, "#fff27a"); sparkle(p, 420, 130, 46 * sk, "#ffffff"); sparkle(p, 380, 420, 52 * sk, "#ffc830"); sparkle(p, 120, 400, 34 * sk, "#ffffff"); }), at(headAt(id, t, "brain"), 0.55, 0.15, 0.15), 0.6, 0.6);
    // the lever's CLUNK! + an impact ring at the knob (250)
    if (f >= 249 && f < 268) {
      const K = leverKnobAt(id, t), v = Math.min(1, (f - 249) / 10);
      card(`clunkring|${qq(v, 10)}`, (p) => ring(p, 256, v, "#ffe04a"), at(K, 0, 0, 0.12), 0.5, 0.5, { cw: 256, ch: 256 });
      word("clunk", "CLUNK!", at(headAt(id, t, "officer"), -0.3, 0.68, 0.12), 0.95, pop(249, 260, 3, 6), fade(249, 260, 1, 6), ["#ffd21a", "#ff7a1a"], ["#ffffff", "#ffe8a0", "#e8501a"], 0.1);
    }
    // the stress hormones pouring: orange splashes at the funnel
    if (f >= 282 && f < 318) {
      // QA A4: one splash where EACH stream lands in the trough (the streams' x: body_stress BOT_X + the tip reach)
      [-0.85, -0.51, 0.51, 0.85].forEach((dx, j) => {
        const k = fade(290 + 3 * j, 312, 3, 6);
        if (k > 0.02) card(`pour${j}|${(pair + j) % 2}|${qq(k)}`, (p) => alpha(p, k, () => { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (rnd(11 + j, i) - 0.5) * 2.2, r = 50 + 110 * rnd(13 + j, i) + ((pair + j) % 2 ? 22 : 0); p.ell(256 + Math.cos(a) * r, 330 + Math.sin(a) * r * 0.8, 18 + 10 * rnd(17, i), 22 + 12 * rnd(17, i), i % 2 ? "#ff7a1a" : "#ffd23a", 5); } }), at(FUNNEL_AT, dx, 0.08, 0.12), 0.36, 0.36);
      });
    }
  }
  // ================= shot 5: THE PEAK (no fades: fully on at 324, gone on the hard cut at 361) =================
  if (id === 5) {
    const M = memeAt(id, t), O = beanAt(id, t), BU = SU * BEAN_SC, hd = headAt(id, t);
    // the pop-art RAGE burst BEHIND him
    card(`rageburst|${pair}`, (p) => rageBurst(p, 1024, pair), [hd[0] - 0.08, hd[1] - 0.04, O[2] - 0.35], 1.08, 1.08, { cw: 1024, ch: 1024 });
    // ear STEAM jets (two drawings), angled up + out
    for (const sd of [-1, 1]) {
      const e = RAGE_EAR(sd), E: V3 = [O[0] + (e[0] - 300) * BU, O[1] + (975 - e[1]) * BU, O[2] + 0.06], k = qq(0.6 + 0.4 * M.steam, 10);
      card(`steam${sd}|${pair}|${k}`, (p) => steamJet(p, 256, 512, pair, k), at(E, sd * 0.09, 0.2, 0), 0.22, 0.44, { cw: 256, ch: 512, rot: -sd * 0.4 });
    }
    // spit flecks off the roar (two drawings), out to screen-left (he roars at the empty spot), beside the mouth
    if (M.roar > 0.7) card(`spit${pair}`, (p) => { for (let i = 0; i < 6; i++) drop(p, 60 + 380 * rnd(21, i + pair * 7), 80 + 340 * rnd(23, i + pair * 5), 16 + 8 * rnd(25, i), -1.2); }, at(hd, -0.4, -0.18, 0.12), 0.24, 0.24);
  }
  // ================= shot 6: NO BEAR =================
  if (id === 6) {
    const N = nobearAt(id, t);
    // THE LEAF: alone, tumbling across the empty bear spot (366-400), fading in + out
    if (f >= 366 && f < 404) {
      const u = N.leaf, k = rmp(f, 366, 2) * (1 - rmp(f, 400, 3)), S = at(CAFE, BEARSPOT_L[0], 0, BEARSPOT_L[2]);
      // QA B15: a BIG leaf blown in from off-frame left, tumbling + bouncing across the empty spot, out past BEAN's shins (right)
      const P = at(S, -0.62 + 2.4 * u, 0.72 - 0.42 * u + 0.12 * Math.abs(Math.sin(u * 9)), 0.05);
      card(`leaf|${qq(k, 8)}`, (p) => alpha(p, k, () => leafDraw(p, 256, 256)), P, 0.42, 0.42, { cw: 256, ch: 256, rot: 2.6 * Math.sin(u * 7) + u * 4, nofit: true });   // nofit: it blows in + out across the frame edges
      const dk = pls(f, 384, 4, 8, 8);
      if (dk > 0.02) card(`dust|${qq(dk)}|${pair}`, (p) => alpha(p, dk * 0.8, () => { for (let i = 0; i < 5; i++) p.ell(60 + 90 * i + (pair ? 8 : 0), 150 - 30 * Math.sin(i * 1.7), 26 + 8 * (i % 2), 18, rgba("#e8d0a8", 0.9), 3); }), at(S, 0.4, 0.1, 0), 0.4, 0.16, { cw: 512, ch: 256 });
    }
    // the sloth: slow-mo streaks behind it + a tiny "z"
    if (f >= 404) {
      const sk = fade(404, 446, 6, 4), Sw = slothWorld(id, t), top = (975 - 230) * SU * SLOTH_SC;
      card(`slstreak${pair}|${qq(sk)}`, (p) => alpha(p, sk, () => streaks(p, 256, 256, pair, 1)), at(Sw, -0.42, 0.75, 0), 0.32, 0.4, { cw: 256, ch: 256 });
      card(`slz|${qq(sk)}|${pair}`, (p) => alpha(p, sk, () => local(p, 128, 128, -0.15 + (pair ? 0.06 : 0), () => letter(p, "z", 0, 0, 150, grad(p, -75, 75, ["#ffffff", "#c8c8ff"]), 22, 8))), at(Sw, -0.14, top + 0.12, 0), 0.14, 0.14, { cw: 256, ch: 256 });
    }
  }
  // ================= shots 7-8: THE LAB =================
  if (id === 7 || id === 8) {
    const L = labAt(id, t);
    // the doll hand-over sparkle (the wife's hand) + the catch (the husband's)
    const gk = pls(f, GIVE_F - 2, 3, 6, 6);
    if (gk > 0.02) for (const w of ["wife", "husb"]) card(`give${w}|${qq(gk)}|${pair}`, (p) => alpha(p, gk, () => { sparkle(p, 90, 100, 44, "#fff27a"); sparkle(p, 410, 150, 34, "#ffffff"); sparkle(p, 300, 420, 38, "#ffc830"); }), at(handAt(id, t, w), 0, 0.2, 0.1), 0.42, 0.42);
    // "it's YOU!" heart sparks between the two raised dolls
    const ck = fade(576, 594, 4, 6);
    if (ck > 0.02) card(`cmp${pair}|${qq(ck)}`, (p) => alpha(p, ck, () => { heart(p, 130, 300 - (pair ? 14 : 0), 46, "#ff5a8a", 6); heart(p, 380, 190 + (pair ? 10 : 0), 36, "#ff8ab0", 5); sparkle(p, 260, 90, 34, "#fff27a"); }), at(LAB, 0.36, 1.5, -0.6), 0.32, 0.32);
    // the cushion's landing puff
    const pk = pls(f, 612, 2, 4, 8);
    if (pk > 0.02) card(`cush|${qq(pk)}`, (p) => alpha(p, pk, () => { for (let i = 0; i < 5; i++) puff(p, 70 + 93 * i, 170 - 20 * Math.sin(i), 34 + 10 * pk, i, "#f4f0ea"); }), [CUSHION_AT[0], LAB[1] + LTABLE_Y + 0.05, CUSHION_AT[2] + 0.2], 0.5, 0.2, { cw: 512, ch: 256 });
    // stomach GROWL arcs on both partners (650-670), beside their bellies
    if (L.growl > 0.02) for (const [w, sd] of [["wife", -1], ["husb", 1]] as const) { const hd = headAt(id, t, w), gq = qq(L.growl, 8); card(`cgrowl${w}|${pair}|${gq}`, (p) => alpha(p, gq, () => rumble(p, 256, 256, pair, sd, "#3a2418")), [hd[0] + sd * 0.08, hd[1] - 0.37, hd[2] + 0.86], 0.2, 0.2, { cw: 256, ch: 256 }); }   // QA-B #14: on the stomach
    // a glint on each pin jab + the dolls' "eep" sweat drops
    if (f >= 694 && f < 730) {
      for (const [w, sd] of [["wife", -1], ["husb", 1]] as const) {
        const hp = handAt(id, t, w), e2 = qq(L.eep * (1 - rmp(f, 724, 6)), 10);
        if (L.stab) card(`glint${w}`, (p) => sparkle(p, 64, 64, 54, "#ffffff"), at(hp, -sd * 0.12, 0.15, 0.25), 0.08, 0.08, { cw: 128, ch: 128 });
        if (e2 > 0.02) card(`eep${w}|${pair}|${e2}`, (p) => alpha(p, e2, () => { drop(p, 70, 80 + (pair ? 8 : 0), 22, -0.4); drop(p, 190, 60 - (pair ? 6 : 0), 16, 0.4); }), at(hp, sd * 0.19, 0.28, 0.22), 0.13, 0.13, { cw: 256, ch: 256 });
      }
    }
  }
  // ================= shot 9: THE BUTTON =================
  if (id === 9) {
    const B = buttonAt(id, t), ph9 = headAt(id, t, "pal");
    // the partner's SNAP!: a jagged burst between them (above the meter, off both faces) + a red rage puff over her head
    word("snap", "SNAP!", at(CAFE, 0.5, 1.66, 0.3), 0.72, pop(764, 794, 3, 7), fade(764, 794, 2, 7), ["#ff2a1a", "#ffd21a"], ["#ffffff", "#ffe060", "#ff5a1a"], 0.1);
    const rk = fade(764, 796, 4, 7);
    if (rk > 0.02) card(`rpuff${pair}|${qq(rk)}`, (p) => alpha(p, rk, () => angerMark(p, 128, 128, 1 + (pair ? 0.06 : 0))), at(ph9, 0.05, 0.38, 0.05), 0.24, 0.24, { cw: 256, ch: 256 });
    void B;
    // the CHOMP!: crumbs off the bite + the word (between them, above the meter)
    if (f >= 850 && f < 872) {
      const S = sandwichAt(id, t) ?? at(ph9, -0.1, -0.1, 0.2), v = Math.min(1, Math.max(0, (f - 852) / 10)), ck = fade(852, 864, 2, 6);
      card(`chcrumb|${qq(v, 10)}|${qq(ck)}`, (p) => alpha(p, ck, () => crumbs(p, 256, 256, v, 9)), at(S, -0.16, 0.04, 0.1), 0.26, 0.26, { cw: 256, ch: 256 });
      word("chomp", "CHOMP!", at(CAFE, 0.5, 1.66, 0.35), 0.8, pop(852, 864, 3, 6), fade(852, 864, 2, 6), ["#ffd21a", "#ff8a1a"], ["#ffffff", "#ffe8a0", "#e8501a"], -0.1);
    }
    // BEAN's wink sparkle (beside his winking eye's temple, off the face)
    const wk = pls(f, 858, 3, 6, 4);
    if (wk > 0.02) card(`wink|${qq(wk)}`, (p) => alpha(p, wk, () => sparkle(p, 64, 64, 50 * wk, "#fff27a")), at(headAt(id, t), 0.32, 0.22, 0.08), 0.1, 0.1, { cw: 128, ch: 128 });
    // THE HEART: pops + rises over the partner's head (866-), two sparkles
    if (B.heart > 0.01) {
      const u = B.heart, k = Math.min(1, u * 4), s = k < 1 ? 0.3 + 0.7 * k + 0.2 * Math.sin(Math.PI * k) : 1;
      card(`heart|${qq(s, 20)}|${pair}`, (p) => { heart(p, 256, 270, 170, "#ff3a5a", 12); sparkle(p, 70, 90, pair ? 34 : 26, "#fff27a"); sparkle(p, 450, 120, pair ? 24 : 30, "#ffffff"); }, at(ph9, -0.1, 0.36 + 0.06 * u, 0.06), 0.24 * s, 0.24 * s, { cw: 512, ch: 512 });
    }
  }
  void cam;
  return out;
};
