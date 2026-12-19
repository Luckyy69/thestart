// OWNER: agent c (cast + fx). Every EFFECT card for "Pitbull" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (headAt, headScr, handAt, keyWorldAt, ticketHandAt, writerCatchAt, phoneWorldAt):
//   THE GIANT CURSOR (THE ISLE, cursorAt): a big glossy white cartoon ARROW cursor (a thick ink outline, a soft drop shadow, a gloss band;
//     NEVER a hand / pointing-finger cursor), its tip just above Pitbull's head: frame 0 = it has just let go (rising 0-26, fading 16-30);
//     THE LOOP: it comes down 1622-1640, CLICKS (a squash + a round click ring) at 1642 = frame 0's drop.
//   THE LIGHTBULB (THE DEN, bulbAt at bulbPt): a round cartoon bulb (glass, a round filament loop, a warm glow, a screw base), springy pop
//     541-544, a ring of ROUND sparkle dots ON 544 (no hard rays), a soft pulse.
//   THE PAPER-PLANE TICKET (ticketAt): shot 6 pops onto Pitbull's open LEFT palm (screen-right) 1120-1126, the toss sends it off screen-right
//     1136-1140; shot 7 in through the window, a loop-de-loop, into the writer's mittens at his chest by 1168, then held there. A cream paper
//     plane with a red ticket stripe, NO text; a trail of round dots.
//   THE PHONE BUZZ (phoneAt.buzz): little round-ended curved arcs either side of the phone.
//   THE HEART BLIZZARD (THE MAP shot 5, blizzardAt): little red HEART icons (never thumbs) swirling down a funnel into the Kodiak counter,
//     the rate rising to a frenzy by 903.
//   CONFETTI (confettiAt): round dots + little stars + hearts bursting ON 957 (trophy), 1322 (the show), 1580 (MR. WORLDWIDE); never
//     streamers / tubes; pieces near a face shrink away.
//   THE SNOW PUFF at the plane's wheels ON 1249, the KEY SHING sparkles ON 1455, the key's sparkle-off 1614-1620, the bear's bell sparkles.
// Every fx card sits a little IN FRONT of what it decorates; nothing pops on one frame; no words; nothing over a face.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, PB_PAL, cursorAt, bulbAt, bulbPt, ticketAt, TICKET_PATH, along3, shotAt, phoneAt, blizzardAt, kodiakPt, confettiAt, planeAt,
  PLANE_TOUCH, Pl, keyAt, packageAt, pkgPt, inShot, hash2, WF,
} from "./story";
import { headAt, headScr, keyWorldAt, ticketHandAt, writerCatchAt, phoneWorldAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";
import { heartPts } from "./cast_pb";

const P = PB_PAL;
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const cl = (v: number) => Math.max(0, Math.min(1, v));
const q8 = (v: number) => Math.round(v * 8);
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const smooth = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
let OFF: HTMLCanvasElement | null = null;
/** draw fn at full opacity offscreen, then composite with alpha a (a fading cloud never shows its inner ink rims) */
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
const cloud = (g: G, puffs: [number, number, number][], fill: string, hi: string, lw: number, a = 1, shade = "#dde4f2") => {
  if (a < 0.02 || !puffs.length) return;
  if (a < 0.99) { withAlpha(g, a, (h) => cloud(h, puffs, fill, hi, lw, 1, shade)); return; }
  g.save();
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = shade; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.06, y - r * 0.12, r * 0.92, r * 0.84, 0, 0, TAU); g.fill(); }
  g.fillStyle = hi; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.42, r * 0.34, r * 0.2, -0.4, 0, TAU); g.fill(); }
  g.restore();
};
const pathOf = (g: G, pts: [number, number][]) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };

// ---------------- THE CURSOR (canvas 512: the TIP at the centre, the arrow body up-left of it after the card rotation) ----------------
const CURSOR: [number, number][] = [[0, 0], [0, 300], [72, 232], [124, 350], [178, 326], [128, 212], [222, 212]];
const cursorDraw = (g: G, click: number) => {
  g.save(); g.translate(256, 256);
  const sq = 1 - 0.12 * click; g.scale(1 + 0.06 * click, sq);
  g.translate(-6, -8);
  // the soft drop shadow
  g.save(); g.translate(18, 22); pathOf(g, CURSOR); g.fillStyle = "rgba(20,24,48,0.28)"; g.fill(); g.restore();
  pathOf(g, CURSOR); g.lineJoin = "round"; g.lineWidth = 34; g.strokeStyle = INK; g.stroke();
  const gr = g.createLinearGradient(0, 0, 160, 300); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.7, "#f2f5ff"); gr.addColorStop(1, P.cursorDk);
  pathOf(g, CURSOR); g.fillStyle = gr; g.fill();
  // a gloss band
  g.save(); pathOf(g, CURSOR); g.clip(); g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.moveTo(18, 40); g.lineTo(36, 40); g.lineTo(36, 220); g.lineTo(18, 238); g.closePath(); g.fill(); g.restore();
  g.restore();
};
/** the click ring (canvas 512): a soft round ring growing out */
const ring = (g: G, k: number, col = "#ffffff") => { g.save(); g.globalAlpha = cl(k); g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.arc(256, 256, 120 + 110 * (1 - k), 0, TAU); g.stroke(); g.strokeStyle = col; g.lineWidth = 18; g.stroke(); g.restore(); };

// ---------------- THE LIGHTBULB (canvas 512) ----------------
const bulbDraw = (g: G, glow: number, pulse: number) => {
  const cx = 256, cy = 210, R = 132;
  if (glow > 0.02) { const gr = g.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 1.9); gr.addColorStop(0, `rgba(255,226,122,${0.55 * glow * pulse})`); gr.addColorStop(1, "rgba(255,226,122,0)"); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R * 1.9, 0, TAU); g.fill(); }
  // the glass: a round bulb narrowing into the neck
  const glass = () => { g.beginPath(); g.arc(cx, cy, R, Math.PI * 0.78, Math.PI * 2.22); g.quadraticCurveTo(cx + R * 0.45, cy + R * 0.95, cx + R * 0.42, cy + R * 1.22); g.lineTo(cx - R * 0.42, cy + R * 1.22); g.quadraticCurveTo(cx - R * 0.45, cy + R * 0.95, cx + R * Math.cos(Math.PI * 0.78), cy + R * Math.sin(Math.PI * 0.78)); g.closePath(); };
  glass(); g.lineWidth = 26; g.strokeStyle = INK; g.stroke();
  const gr = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R * 1.2);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, glow > 0.5 ? P.bulbGlow : P.bulbGlass); gr.addColorStop(1, glow > 0.5 ? "#ffb83a" : "#e8e2c0");
  glass(); g.fillStyle = gr; g.fill();
  // the round filament loop
  g.strokeStyle = glow > 0.5 ? "#ff8a1a" : "#a89a70"; g.lineWidth = 12; g.lineCap = "round";
  g.beginPath(); g.moveTo(cx - 34, cy + R * 1.15); g.lineTo(cx - 30, cy + 22); g.arc(cx, cy + 10, 30, Math.PI, 0); g.lineTo(cx + 34, cy + R * 1.15); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(cx - R * 0.45, cy - R * 0.42, R * 0.2, R * 0.12, -0.7, 0, TAU); g.fill();
  // the screw base: chunky rounded bands + a round tip
  for (let i = 0; i < 3; i++) { const y = cy + R * 1.22 + i * 30; g.beginPath(); g.roundRect(cx - R * 0.46 + i * 4, y, R * 0.92 - i * 8, 32, 14); g.fillStyle = i % 2 ? "#7a8090" : P.bulbBase; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.arc(cx, cy + R * 1.22 + 100, 24, 0, TAU); g.fillStyle = "#5a6070"; g.fill(); g.lineWidth = 12; g.stroke();
};
/** a ring of round sparkle dots (canvas 512) */
const dotRing = (g: G, k: number, n: number, col: string) => {
  const r0 = 150 + 90 * (1 - k);
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU - Math.PI / 2, x = 256 + Math.cos(a) * r0, y = 256 + Math.sin(a) * r0, r = 22 * cl(k * 1.4); g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + 7, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
};

// ---------------- THE PAPER-PLANE TICKET (canvas 512, pointing +x) ----------------
const ticketDraw = (g: G) => {
  g.save(); g.translate(256, 256); g.lineJoin = "round"; g.lineWidth = 16; g.strokeStyle = INK;
  // the far wing (shade), the body, the near wing with the red ticket stripe
  const far: [number, number][] = [[200, 0], [-170, -120], [-110, -10]];
  const body: [number, number][] = [[200, 0], [-150, 40], [-90, 10]];
  const near: [number, number][] = [[200, 0], [-190, 110], [-100, 20]];
  pathOf(g, far); g.fillStyle = "#e8d6a8"; g.fill(); g.stroke();
  pathOf(g, body); g.fillStyle = "#d8c08a"; g.fill(); g.stroke();
  pathOf(g, near); g.fillStyle = P.ticket; g.fill();
  g.save(); pathOf(g, near); g.clip(); g.fillStyle = P.ticketStripe; g.beginPath(); g.moveTo(-60, -20); g.lineTo(-20, -20); g.lineTo(-90, 140); g.lineTo(-130, 140); g.closePath(); g.fill();
  for (let i = 0; i < 4; i++) { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-56 - i * 18, 10 + i * 30, 6, 0, TAU); g.fill(); }
  g.restore();
  pathOf(g, near); g.stroke();
  g.restore();
};
const dot = (g: G, r: number, col: string) => { g.fillStyle = INK; g.beginPath(); g.arc(256, 256, r + 30, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(256, 256, r, 0, TAU); g.fill(); };

// ---------------- THE PHONE BUZZ (canvas 512): two round-ended arcs ")" ----------------
const buzzArcs = (g: G, k: number, side: number) => {
  g.save(); g.globalAlpha = cl(k * 1.4); g.lineCap = "round";
  for (let i = 0; i < 2; i++) {
    const r = 90 + i * 70;
    for (const [w, c] of [[34, INK], [16, "#ffffff"]] as [number, string][]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.arc(256 - side * 130, 256, r, side > 0 ? -0.5 : Math.PI - 0.5, side > 0 ? 0.5 : Math.PI + 0.5); g.stroke(); }
  }
  g.restore();
};

// ---------------- HEARTS + CONFETTI pieces (canvas 256) ----------------
const heartDraw = (g: G, col: string) => {
  const pts = heartPts(128, 128, 96);
  g.save(); g.lineJoin = "round"; pathOf(g, pts); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.fillStyle = col; g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(92, 92, 22, 13, -0.6, 0, TAU); g.fill(); g.restore();
};
const CONF = ["#ff3a5a", "#ffd23a", "#3ac8ff", "#7ae05a", "#ff8a3a", "#c87aff", "#ffffff"];
const confDraw = (g: G, kind: number, col: string) => {
  if (kind === 0) { g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 92, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(128, 128, 74, 0, TAU); g.fill(); g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc(104, 104, 20, 0, TAU); g.fill(); return; }
  if (kind === 1) { drawSparkle(g, 128, 128, 110, 1, col); return; }
  heartDraw(g, col);
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, pl = shotAt(f).place, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean; rot?: number } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft, rot: o.rot });
  };
  const B = camB(id, Math.max(0, f));
  const heads = inShot(id).filter((w) => w !== "crowd").map((w) => headScr(id, t, w));
  /** 0..1: how far an fx item (world point, size m) keeps clear of every face (1 = clear) */
  const guard = (Pt: V3, size: number, faceK = 1.15) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 50); }
    return k;
  };
  /** the screen angle (card rot) of a world direction from A to B */
  const scrAng = (A: V3, Bp: V3) => { const a = ndc(B, A), b = ndc(B, Bp); return Math.atan2((b[1] - a[1]) / (9 / 16), b[0] - a[0]); };

  // ---- THE CURSOR (THE ISLE) ----
  if (pl === "isle") {
    const Cu = cursorAt(t);
    if (Cu.k > 0.02) {
      const H = headAt(id, t, "pb"), tip = at(H, 0.03, 0.27 + (Cu.y - 0.45), 0.08), w = 0.62 * Cu.k;
      card(`cursor|${q8(Cu.click)}`, (p) => cursorDraw(p.g, Cu.click), tip, w, w, 0.05, { rot: Math.PI + 0.42 });
      if (Cu.click > 0.05) card(`click|${q8(Cu.click)}`, (p) => ring(p.g, Cu.click), tip, 0.3, 0.3, 0.06);
    }
  }
  // ---- THE LIGHTBULB (shot 3) ----
  if (pl === "den") {
    const Bu = bulbAt(t);
    if (Bu.k > 0.02) {
      const b = bulbPt(), pulse = 0.85 + 0.15 * Math.sin(f * 0.25), s = 0.34 * Bu.k;
      card(`bulb|${q8(Bu.glow)}|${Math.round(pulse * 10)}`, (p) => bulbDraw(p.g, Bu.glow, pulse), at(b, 0, 0.02, 0), s, s, 0.05);
      if (Bu.rays > 0.03) card(`bulbRays|${q8(Bu.rays)}`, (p) => dotRing(p.g, Bu.rays, 10, P.sparkGold), at(b, 0, 0.05, 0), 0.62, 0.62, 0.06);
    }
  }
  // ---- THE PAPER-PLANE TICKET ----
  const T = ticketAt(t);
  if (id === 6 && T.fold > 0.02 && T.thrown < 1) {
    const hnd = ticketHandAt(id, t), u = smooth(T.thrown), base = at(hnd, 0.0, 0.075, 0.02);
    const Pt = at(base, 1.9 * u, 0.55 * u * u + 0.25 * u, 0.4 * u), s = 0.2 * Math.min(1, T.fold * 1.1);
    card(`ticket`, (p) => ticketDraw(p.g), Pt, s, s, 0.04, { rot: -0.12 - 0.35 * u });
    for (let i = 1; i <= 3; i++) if (u > 0.08 * i) { const ui = smooth(T.thrown - 0.12 * i); card(`tdot`, (p) => dot(p.g, 70, "#ffffff"), at(base, 1.9 * ui - 0.08, 0.55 * ui * ui + 0.25 * ui, 0.4 * ui), 0.035, 0.035, 0.03); }
  }
  if (id === 7) {
    const Pth = TICKET_PATH(); Pth[Pth.length - 1] = at(writerCatchAt(id, Math.max(t, 1168 / FPS)), 0, 0.02, 0.03);
    const pos = (u: number): V3 => (T.held ? at(writerCatchAt(id, t), 0, 0.02, 0.03) : along3(Pth, u));
    const u = T.u, Pt = pos(u), ang = T.held ? -0.15 : scrAng(along3(Pth, Math.max(0, u - 0.02)), along3(Pth, Math.min(1, u + 0.02)));
    if (T.u > 0.001 || T.held) {
      card(`ticket`, (p) => ticketDraw(p.g), Pt, 0.2, 0.2, 0.02, { rot: -ang });
      if (!T.held) for (let i = 1; i <= 5; i++) { const ui = u - 0.035 * i; if (ui > 0) card(`tdot`, (p) => dot(p.g, 70, "#ffffff"), along3(Pth, ui), 0.032 * (1 - i * 0.12), 0.032 * (1 - i * 0.12), 0.02); }
    }
  }
  // ---- THE PHONE BUZZ (shot 6) ----
  const Ph = phoneAt(t);
  if (id === 6 && Ph.buzz > 0.05) {
    const pc = phoneWorldAt(id, t);
    if (pc) for (const sd of [-1, 1]) { const Pt: V3 = [pc[0] + B.R[0] * 0.1 * sd, pc[1] + 0.01, pc[2] + B.R[2] * 0.1 * sd]; card(`buzz|${sd}|${q8(Ph.buzz)}`, (p) => buzzArcs(p.g, Ph.buzz, sd), Pt, 0.13, 0.13, 0.04); }
  }
  // ---- THE HEART BLIZZARD (shot 5) ----
  const Bz = blizzardAt(t);
  if (id === 5 && Bz.k > 0.02) {
    const K = at(kodiakPt(), 0, 1.25, 0), n = Math.round(14 + Bz.rate * 2.4);
    for (let i = 0; i < n; i++) {
      const per = 70 - 25 * cl((Bz.rate - 6) / 18), ph = ((f - 814) / per + hash2(i, 7)) % 1, a0 = hash2(i, 3) * TAU;
      if (f - 814 < ph * per - 1) continue;
      const r = 0.15 + 3.3 * Math.pow(1 - ph, 0.85), a = a0 + ph * TAU * 1.3, y = 4.2 * Math.pow(1 - ph, 1.1);
      const Pt = at(K, Math.cos(a) * r, y, Math.sin(a) * r * 0.8), s = (0.17 + 0.07 * hash2(i, 9)) * Bz.k * Math.min(1, ph * 6) * (ph > 0.9 ? 1 - (ph - 0.9) * 8 : 1);
      if (s > 0.01) card(`bzh|${i % 3}`, (p) => heartDraw(p.g, ["#ff3a5a", "#ff5a8a", "#ff2a3a"][i % 3]), Pt, s, s, 0.02, { cw: 256, ch: 256, rot: 0.35 * Math.sin(f * 0.15 + i) });
    }
  }
  // ---- CONFETTI (957 / 1322 / 1580) ----
  const Cf = confettiAt(t);
  if (Cf.k > 0.02 && Cf.t0 > 0) {
    const t0 = Cf.t0, c0: V3 | null = t0 === WF.won && id === 5 ? at(kodiakPt(), 0, 1.3, 0) : t0 === WF.coast && id === 9 ? Pl("hangar", -0.2, 3.3, -5.2) : t0 === WF.mr && id === 11 ? at(headAt(id, t, "pb"), 0, 0.6, 0.15) : null;
    if (c0) {
      const sp = t0 === WF.coast ? 2.6 : t0 === WF.won ? 1.5 : 1.25, dt = (f - t0) / FPS, n = t0 === WF.coast ? 46 : 36;
      for (let i = 0; i < n; i++) {
        const an = hash2(i, 11) * TAU, v = sp * (0.6 + 0.8 * hash2(i, 13)), vx = Math.cos(an) * v, vy = Math.abs(Math.sin(an)) * v * 0.9 + 0.8 * sp;
        const e = 1 - Math.exp(-dt * 3.2), dx = (vx / 3.2) * e, dyv = (vy / 3.2) * e - 0.9 * sp * Math.max(0, dt - 0.15) * dt;
        const Pt: V3 = [c0[0] + B.R[0] * dx + B.U[0] * dyv, c0[1] + B.U[1] * dyv, c0[2] + B.R[2] * dx + B.U[2] * dyv];
        const kind = i % 3, col = CONF[i % CONF.length], s0 = (kind === 1 ? 0.11 : 0.075) * (sp / 1.5) * (0.8 + 0.4 * hash2(i, 17));
        const s = s0 * Math.min(1, (f - t0 + 1) / 3) * Cf.k * guard(Pt, s0);
        if (s > 0.008) card(`cf|${kind}|${col}`, (p) => confDraw(p.g, kind, col), Pt, s, s, 0.05, { cw: 256, ch: 256, rot: hash2(i, 19) * TAU + dt * (hash2(i, 23) - 0.5) * 8 });
      }
    }
  }
  // ---- THE SNOW PUFF at the wheels (touchdown ON 1249) ----
  const Pl8 = planeAt(t);
  if (id === 8 && Pl8.puff > 0.03 && f >= WF.landed) {
    const u = cl((f - WF.landed) / 26), k = Pl8.puff;
    for (const [dx, dz, s0] of [[-1.2, 0.8, 1.0], [0.6, 1.0, 0.8], [1.8, 0.4, 0.6]] as [number, number, number][]) {
      const c = Pl("kodiak", PLANE_TOUCH[0] + dx, 0.25 + 0.5 * u * s0, PLANE_TOUCH[2] + dz), w = (1.4 + 1.6 * u) * s0;
      const R = 110 * (0.8 + 0.2 * u);
      card(`puff|${q8(u)}|${q8(k)}|${s0}`, (p) => cloud(p.g, [[256, 290, R], [256 - R * 0.75, 310, R * 0.7], [256 + R * 0.75, 310, R * 0.7], [256 - R * 0.35, 240, R * 0.65], [256 + R * 0.4, 236, R * 0.6]], "#ffffff", "#ffffff", 9, cl(k * 1.5), "#d8e4f6"), c, w, w, 0.1);
    }
  }
  // ---- THE KEY: the SHING (ON 1455) + the sparkle-off (THE LOOP 1614-1620) ----
  const Ky = keyAt(t);
  if (id === 10 && Ky.shing > 0.03) {
    const kc = keyWorldAt(id, t);
    if (kc) for (let i = 0; i < 4; i++) {
      const an = -0.6 + i * 1.3, r = 0.22 + 0.12 * (1 - Ky.shing), Pt: V3 = [kc[0] + B.R[0] * Math.cos(an) * r, kc[1] + Math.sin(an) * r * 0.7 + 0.05, kc[2] + B.R[2] * Math.cos(an) * r];
      const k = Ky.shing * guard(Pt, 0.12), s = (i % 2 ? 0.1 : 0.16) * (0.6 + 0.4 * k);
      if (k > 0.04) card(`shing|${i % 2}|${q8(k)}`, (p) => drawSparkle(p.g, 256, 256, 230, k, i % 2 ? "#ffffff" : P.sparkGold), Pt, s, s, 0.06);
    }
  }
  if (id === 11 && Ky.gone > 0.01 && Ky.gone < 0.999) {
    const kc = keyWorldAt(id, (1614 + 2) / FPS) ;
    if (kc) for (let i = 0; i < 6; i++) {
      const an = (i / 6) * TAU + 0.4, r = 0.08 + 0.28 * Ky.gone, Pt: V3 = [kc[0] + B.R[0] * Math.cos(an) * r, kc[1] + Math.sin(an) * r, kc[2] + B.R[2] * Math.cos(an) * r];
      const k = Math.sin(Math.PI * Ky.gone) * guard(Pt, 0.1);
      if (k > 0.04) card(`koff|${i % 2}|${q8(k)}`, (p) => drawSparkle(p.g, 256, 256, 230, k, i % 2 ? "#ffffff" : P.sparkGold), Pt, 0.12, 0.12, 0.06);
    }
  }
  // ---- THE BELL SPARKLES (shot 9) ----
  const Pk = packageAt(t);
  if (id === 9 && Pk.bells > 0.08) {
    const pc = pkgPt();
    for (let i = 0; i < 3; i++) {
      const Pt = at(pc, -0.18 + 0.18 * i, 0.5 + 0.08 * Math.sin(f * 0.4 + i * 2), 0.1), k = Pk.bells * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.35 + i * 1.7))) * guard(Pt, 0.08);
      if (k > 0.05) card(`bell|${i % 2}|${q8(k)}`, (p) => drawSparkle(p.g, 256, 256, 230, k, i % 2 ? "#ffffff" : P.sparkGold), Pt, 0.09, 0.09, 0.05);
    }
  }
  return out;
};
