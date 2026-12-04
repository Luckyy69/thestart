// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards, camera-facing). World-anchored effects ride their subject
// (fx_cam projections of cast's points); the text pieces (RING!, RUN!, the HEY bubble, the nerve-cell LABEL) are SCREEN-anchored: a card
// 1.2 m in front of the lens covering an exact pixel rectangle of the 1080 x 1920 frame, so they always sit fully in frame, out of the
// watermark corner (top-left) and the caption band (bottom), and never over the faces / signs they comment on.
// (1) butterflies round BEAN's tummy (14-40), (2) the square's butterflies, RING! beside the belfry, clang rings, shock lines,
// (3) RUN! on the slam (upper right, never over the plate or his face) + the impact star, (4) speed lines, the sweat flick, the dust
// puff, (5) exhaust puffs, (6) the tumbleweed, THE HEY BUBBLE, flutter lines + butterflies lifting off, (7) THE SWARM, (8) the CLICK
// spark + the manhole motes, (9) the ding sparkle, THE LABEL, twinkles, (10) THE FLOOD up the cable vs the tiny "k"s, (11) buzz lines,
// the collar butterflies -> the calm V, the chat sparkle, the last butterfly out of the pocket.
// RULES: pure functions of (id, t); two-drawing alternations on frame pairs; nothing pops (scale in / out); every text piece is gone
// before its cut; emoji are DRAWN (fx_port).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, N_SWARM, N_UP, N_DOWN, GUT, NERVE, BACK, gutAt, nerveAt, swarmAt, bubbleUp, bubbleDown, cablePt, hqAt, backAt, carAt, N_CARS, clamp01, smooth,
  SBSIGN_L, TUMMY_L,
} from "./story";
import { headAt, handAt, memeSrc, stomPt, beanPt, phoneAt } from "./cast";
import { BELL_AT, SWITCH_AT, GRATE_AT, leverHandle } from "./body";
import { drawButterfly, chatWidth, drawChat } from "./fx_port";
import { glow, letter, starPts, rgba, WHITE, P2 } from "./cast_kit";
import { STOM_FACE } from "./cast_gut";
import { POCKET_AT, crouchHead } from "./cast_bf";
import { camB, CamB, ndc, fromNdc, visH, px, ASPECT } from "./fx_cam";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sm = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const rnd = (a: number, b: number) => { const x = Math.sin(a * 91.7 + b * 47.3) * 31871.519; return x - Math.floor(x); };
const PI = Math.PI;
const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;
let MEAS: CanvasRenderingContext2D | null = null;
const meas = () => (MEAS ??= document.createElement("canvas").getContext("2d"));
/** a pop scale: 0 -> overshoot -> 1 over d frames */
const pop = (f: number, f0: number, d = 5) => { const u = clamp01((f - f0) / d); return u >= 1 ? 1 : Math.sin(u * PI * 0.5) * (1 + 0.22 * Math.sin(u * PI)); };
const UP_SHOW: Record<string, string> = { "WE'RE NERVOUS": "WE'RE\nNERVOUS", "SO MANY PEOPLE": "SO MANY\nPEOPLE", "brb panicking": "brb\npanicking", "u ok??": "u ok?? {sweat}", "hello??": "hello?? {eyes}", HELP: "HELP {scream}" };

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), B: CamB = camB(id, f), ph = Math.floor(f / 2) % 2;
  /** a world card; canvas auto-sized from its projected size */
  const card = (key: string, draw: (g: CanvasRenderingContext2D) => void, P: V3, w: number, h: number, o: { soft?: boolean; rot?: number; res?: number } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const d = Math.max(0.3, ndc(B, P)[2]), pxh = (h / visH(B, d)) * 2560;
    const ch = o.res ?? Math.min(1400, Math.max(48, Math.ceil(pxh / 32) * 32)), cw = Math.min(2048, Math.max(32, Math.round((ch * w) / h)));
    out.push({ key: `${key}|${cw}x${ch}`, cw, ch, draw: (p: Pen) => draw(p.g), x: P[0], y: P[1], z: P[2], w, h, soft: o.soft, rot: o.rot });
  };
  /** a SCREEN card covering the pixel rect x0..x1, y0..y1 (1080 x 1920 space), drawn in screen px (s = canvas px per screen px) */
  const scr = (key: string, x0: number, y0: number, x1: number, y1: number, draw: (p: Pen, s: number) => void, o: { soft?: boolean; rot?: number; k?: number } = {}) => {
    const d = 1.2, vh = visH(B, d), k = o.k ?? 1, s = 1.3334;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, P = fromNdc(B, cx / 540 - 1, 1 - cy / 960, d);
    const cw = Math.round((x1 - x0) * s), ch = Math.round((y1 - y0) * s);
    if (k < 0.02) return;
    out.push({ key, cw, ch, draw: (p: Pen) => draw(p, s), x: P[0], y: P[1], z: P[2], w: ((x1 - x0) / 1080) * vh * ASPECT * k, h: ((y1 - y0) / 1920) * vh * k, soft: o.soft, rot: o.rot });
  };
  /** a butterfly of height h (m) at P */
  const fly = (key: string, P: V3, h: number, wing: number, kind: number, rot = 0) => {
    const rq = Math.round(rot * 8) / 8;
    card(`bf|${kind % 4}|${wing}|${rq}`, (g) => { const c = g.canvas; drawButterfly(g, c.width / 2, c.height / 2, c.height * 0.6, rq, wing ? 1 : 0.3, kind); }, P, h / 0.6, h / 0.6);
  };
  /** a soft glow blob */
  const blob = (key: string, P: V3, r: number, col: string, a: number) => {
    if (a < 0.03) return;
    const aq = Math.round(a * 10) / 10;
    card(`glow|${col}|${aq}`, (g) => { const c = g.canvas, gr = g.createRadialGradient(c.width / 2, c.height / 2, 0, c.width / 2, c.height / 2, c.width / 2); gr.addColorStop(0, rgba(col, aq)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); }, P, 2 * r, 2 * r, { soft: true, res: 128 });
  };
  /** short ink motion lines (n strokes radiating from the centre, inner..outer radius as fractions) */
  const lines = (key: string, P: V3, r: number, n: number, a0: number, a1: number, ink = INK, w = 0.06) => {
    card(`ln|${key}|${n}|${Math.round(a0 * 20)}|${Math.round(a1 * 20)}|${ink}`, (g) => {
      const c = g.canvas, R = c.width / 2; g.lineCap = "round"; g.strokeStyle = ink; g.lineWidth = R * w;
      for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * (i + 0.5)) / n; g.beginPath(); g.moveTo(R + Math.cos(a) * R * 0.62, R + Math.sin(a) * R * 0.62); g.lineTo(R + Math.cos(a) * R * 0.94, R + Math.sin(a) * R * 0.94); g.stroke(); }
    }, P, 2 * r, 2 * r, { res: 256 });
  };
  const toCam = (P: V3, dz: number): V3 => { const v: V3 = [B.C[0] - P[0], B.C[1] - P[1], B.C[2] - P[2]], l = Math.hypot(...v) || 1; return add(P, v, dz / l); };
  /** a sound word (screen rect, comic letters on a jagged burst) */
  const word = (key: string, s: string, cx: number, cy: number, H: number, fill: string, k: number, rot: number) => {
    const w = H * (0.62 * s.length + 0.9), h = H * 1.7;
    scr(`word|${key}|${s}|${Math.round(w)}`, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, (p, sc) => {
      const g = p.g, W = w * sc, Hh = h * sc;
      g.save();
      const burst = starPts(W / 2, Hh / 2, Math.min(W, Hh * 2.4) * 0.5, 14, 0.78, 0.1).map(([x, y]) => [W / 2 + (x - W / 2), Hh / 2 + (y - Hh / 2) * (Hh / Math.min(W, Hh * 2.4))] as P2);
      p.poly(burst, "#fff6d8", 6 * sc);
      letter(p, s, W / 2, Hh / 2 + H * sc * 0.04, H * sc * 1.05, fill, H * sc * 0.2, H * sc * 0.06, W * 0.88);
      g.restore();
    }, { k, rot });
  };

  // ======================= (1) THE HOOK: butterflies round his tummy =======================
  if (id === 1 && f >= 14) {
    const T = at(BACK, TUMMY_L[0], TUMMY_L[1], TUMMY_L[2] + 0.12), k = sm(f, 14, 6);
    for (let i = 0; i < 4; i++) {
      const a = f * 0.16 + (i * PI) / 2, P: V3 = [T[0] + Math.cos(a) * 0.26, T[1] + 0.05 * Math.sin(a * 2 + i) + (i % 2 ? 0.08 : -0.06), T[2] + Math.sin(a) * 0.1];
      fly(`t${i}`, P, 0.06 * k, (Math.floor(f / 2) + i) % 2, i, Math.cos(a) * 0.4);
    }
  }
  // ======================= (2) STRESS ALARM =======================
  if (id === 2) {
    const G = gutAt(id, t);
    for (let i = 0; i < 8; i++) {
      const a = (G.flutter + i / 8) * PI * 2, P = at(GUT, 0.55 + 0.95 * Math.cos(a), 1.8 + 0.2 * Math.sin(a * 2 + i), -1.8 + 0.45 * Math.sin(a));   // (QA-A A#2: below the banner line)
      fly(`sq${i}`, P, 0.2, (Math.floor(f / 2) + i) % 2, i, -Math.sin(a) * 0.5);
    }
    if (f >= 52 && f < 78) {
      // RING! beside the belfry (screen-right of it, never over the STRESS ALARM sign), clang rings round the bell
      const [bx, by] = px(B, BELL_AT), k = pop(f, 52) * (1 - sm(f, 72, 6));
      const cx = Math.min(1080 - 250, bx + 360), cy = Math.max(300, by - 165); // QA-A B#8: up in the sky, clear of the bell swing + the banner
      word("ring", "RING!", cx + (ph ? 4 : -4), cy, 118, "#ffd23a", k, ph ? 0.06 : -0.04);
      for (let j = 0; j < 2; j++) { const u = ((f - 52) / 9 + j * 0.5) % 1; card(`ring|${j}|${Math.round(u * 8)}`, (g) => { const c = g.canvas, R = c.width / 2; g.strokeStyle = rgba("#ffe27a", 1 - u); g.lineWidth = R * 0.07; g.beginPath(); g.arc(R, R, R * (0.4 + 0.5 * u), 0, PI * 2); g.stroke(); }, toCam(BELL_AT, 0.4), 0.9, 0.9, { soft: true, res: 256 }); }
    }
    if (f >= 57 && f < 76) lines("shock", toCam(stomPt(id, t, [STOM_FACE[0], STOM_FACE[1] - 40]), 0.06), 0.66, 5, -PI * 0.9 + (ph ? 0.1 : 0), -PI * 0.1 + (ph ? 0.1 : 0), INK, 0.035);
  }
  // ======================= (3) NERVOUS: the SLAM =======================
  if (id === 3) {
    const H = hqAt(id, t);
    if (f >= 122 && f < 131) {
      const k = pop(f, 122, 4);
      word("run", "RUN!", 830 + (ph ? 5 : -5), 460, 128, "#ff4a3a", k, ph ? -0.08 : -0.03);
      const hw = leverHandle(id, t);
      if (H.slam > 0.8) card(`impact|${ph}`, (g) => { const c = g.canvas, R = c.width / 2; g.fillStyle = "#fff2a8"; g.strokeStyle = INK; g.lineWidth = R * 0.05; g.beginPath(); starPts(R, R, R * 0.95, 9, 0.45, ph ? 0.2 : 0).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); }, toCam(at(hw, 0.02, 0.1, 0), 0.25), 0.4 * k, 0.4 * k, { res: 256 });
    }
  }
  // ======================= (4) READY TO RUN =======================
  if (id === 4) {
    const B4 = backAt(id, t), k = B4.crouch;
    const hd = crouchHead(k);
    if (k > 0.6) for (let i = 0; i < 4; i++) {
      // speed lines behind him (screen-right), quivering on frame pairs
      const P = toCam(beanPt(id, t, [520 + (B4.quiver ? 14 : 0) + i * 10, 640 + i * 70]), 0.05);
      card(`speed|${i}|${B4.quiver}`, (g) => { const c = g.canvas; g.strokeStyle = INK; g.lineCap = "round"; g.lineWidth = c.height * 0.3; g.beginPath(); g.moveTo(c.width * 0.08, c.height / 2); g.lineTo(c.width * 0.92, c.height / 2); g.stroke(); }, at(P, 0.12 + 0.05 * (i % 2), 0, 0), 0.32 - 0.04 * i, 0.03, { res: 32 });
    }
    if (f >= 131 && f < 142) { const u = (f - 131) / 11; for (let i = 0; i < 3; i++) blob(`dust${i}`, toCam(beanPt(id, t, [380 + i * 70, 960]), 0.1), 0.12 + 0.12 * u, "#e8d8c0", 0.7 * (1 - u)); }
    if (f >= 150 && f < 166) {
      const u = (f - 150) / 16, P0 = beanPt(id, t, [hd[0] + 40, hd[1] - 110], false);
      card(`flick|${Math.round(u * 4)}`, (g) => { const c = g.canvas; g.fillStyle = "#bfe8ff"; g.strokeStyle = INK; g.lineWidth = c.width * 0.06; g.beginPath(); g.moveTo(c.width / 2, c.height * 0.08); g.quadraticCurveTo(c.width * 0.92, c.height * 0.6, c.width / 2, c.height * 0.92); g.quadraticCurveTo(c.width * 0.08, c.height * 0.6, c.width / 2, c.height * 0.08); g.fill(); g.stroke(); }, toCam(at(P0, 0.35 * u, 0.25 * u - 0.5 * u * u, 0), 0.1), 0.05, 0.07, { res: 64, rot: -0.8 * u });
    }
  }
  // ======================= (5) BLOOD RUSHES: exhaust puffs =======================
  if (id === 5) for (let i = 0; i < N_CARS; i++) {
    const c = carAt(i, f, id);
    if (c.on < 0.2 || c.k <= 0 || c.k >= 1) continue;
    for (let j = 0; j < 2; j++) {
      const u = ((f + i * 3) / 8 + j * 0.5) % 1, back = 0.32 + 0.45 * u;
      blob(`puff${i}|${j}`, at(GUT, c.p[0] - Math.sin(c.yaw) * back, 0.12 + 0.1 * u, c.p[2] - Math.cos(c.yaw) * back), 0.09 + 0.1 * u, "#fff0f0", 0.8 * (1 - u) * c.on);
    }
  }
  // ======================= (6) HEY! =======================
  if (id === 6) {
    const G = gutAt(id, t);
    if (f >= 300 && f < 346) {
      // the tumbleweed bounces across the empty square, rolling, its soft shadow under it
      // QA-A B#12: it rolls BEHIND the stomach (z -2.2, never through its legs), in from the frame edge by ~303, an opaque inked ball
      // >= 10 % of the frame height
      const u = (f - 300) / 45, x = -1.2 + 3.8 * u, hop = Math.abs(Math.sin(u * PI * 4)) * 0.25, r = 0.3, WZ = -2.2;
      const P = at(GUT, x, r + hop, WZ);
      card(`weed|${Math.round(u * 45) % 6}`, (g) => {
        const c = g.canvas, R = c.width / 2;
        g.translate(R, R); g.rotate(u * 30);
        // a dense scribbly ball: a dark twiggy core, then ink-outlined tan twigs (opaque, it never reads as a ghost)
        g.fillStyle = "#7a4c22"; g.beginPath(); g.arc(0, 0, R * 0.62, 0, PI * 2); g.fill();
        g.lineCap = "round";
        for (const [col, lw] of [[INK, 0.1], ["#c8945a", 0.055]] as [string, number][]) {
          g.strokeStyle = col; g.lineWidth = R * lw;
          for (let i = 0; i < 26; i++) { const a = i * 2.4, b = a + 1.6 + rnd(i, 3); g.beginPath(); g.arc(R * 0.18 * rnd(i, 1), 0, R * (0.5 + 0.36 * rnd(i, 2)), a, b); g.stroke(); }
        }
        g.strokeStyle = "#c89a5a"; g.lineWidth = R * 0.03; for (let i = 0; i < 14; i++) { const a = i * 1.9; g.beginPath(); g.arc(0, 0, R * (0.3 + 0.5 * rnd(i, 7)), a, a + 1.2); g.stroke(); }
      }, P, 2 * r, 2 * r, { res: 256 });
      blob("weedsh", at(GUT, x, 0.02, WZ), 0.3 - 0.1 * hop, "#5a3a4a", 0.35);
    }
    if (G.hey > 0.02 && f < 380) {
      // THE BUBBLE: upper frame, tail to the stomach's mouth; HEY! >= 8 %, the question >= 5 %
      const [mx, my] = px(B, stomPt(id, t, [STOM_FACE[0], STOM_FACE[1] + 60]));
      const x0 = 100, x1 = 1060, y0 = 250, y1 = 1025, k = G.hey < 1 && f < 340 ? pop(f, 324, 6) : G.hey;
      scr(`hey|${Math.round(mx / 8)}|${Math.round(my / 8)}`, x0, y0, x1, y1 + 120, (p, s) => {
        const g = p.g, W = (x1 - x0) * s, Hh = (y1 - y0) * s, tx = (mx - x0) * s, ty = (my - y0) * s;
        g.save(); g.lineJoin = "round";
        const bx = W * 0.04, by = Hh * 0.02, bw = W * 0.92, bh = Hh * 0.8, r = bh * 0.32;
        const body = new Path2D(); body.moveTo(bx + r, by); body.arcTo(bx + bw, by, bx + bw, by + bh, r); body.arcTo(bx + bw, by + bh, bx, by + bh, r); body.arcTo(bx, by + bh, bx, by, r); body.arcTo(bx, by, bx + bw, by, r); body.closePath();
        const tailX = Math.max(bx + r, Math.min(bx + bw - r, tx)), tl = Math.min(Hh * 1.12, ty - s * 40);
        const tail = new Path2D(); tail.moveTo(tailX - 60 * s, by + bh - 6); tail.quadraticCurveTo(tailX - 10 * s, by + bh + 40 * s, tailX + (tx - tailX) * 0.6, tl); tail.quadraticCurveTo(tailX + 20 * s, by + bh + 30 * s, tailX + 50 * s, by + bh - 6); tail.closePath();
        g.fillStyle = rgba(INK, 0.25); g.save(); g.translate(8 * s, 12 * s); g.fill(body); g.restore();
        g.strokeStyle = INK; g.lineWidth = 14 * s; g.stroke(body); g.stroke(tail);
        g.fillStyle = "#fffdf4"; g.fill(body); g.fill(tail);
        g.fillStyle = rgba("#ffffff", 0.9); g.beginPath(); g.ellipse(bx + bw * 0.3, by + bh * 0.1, bw * 0.22, bh * 0.04, -0.05, 0, PI * 2); g.fill();
        // QA-A C#24: a bigger bubble, the question on three big lines
        letter(p, "HEY!", W / 2 + (ph ? 3 * s : -3 * s), by + bh * 0.18, 215 * s, "#ff4a5a", 22 * s, 0, bw * 0.9);
        letter(p, "WHERE'S", W / 2, by + bh * 0.45, 130 * s, "#241726", 0, 0, bw * 0.88);
        letter(p, "EVERYBODY", W / 2, by + bh * 0.66, 130 * s, "#241726", 0, 0, bw * 0.88);
        letter(p, "GOING?", W / 2, by + bh * 0.87, 140 * s, "#241726", 0, 0, bw * 0.88);
        g.restore();
      }, { k });
    }
    if (G.shake > 0.05) {
      // flutter lines round it (two drawings) + butterflies lifting off its body
      const P = toCam(stomPt(id, t, [300, 560]), 0.08);
      lines(`flut${ph}`, P, 0.6, 6, -PI * 1.2 + (ph ? 0.15 : 0), -PI * 0.3 + (ph ? 0.15 : 0), INK, 0.028);   // left + over the top: never across the switch
    }
    if (G.lift > 0.02) for (let i = 0; i < 5; i++) {
      const u = clamp01((f - 388 - i * 2) / 12); if (u <= 0) continue;
      // QA-A C#19: they lift off the body's EDGES and fly outward (never over its eyes / mouth)
      const ex = [96, 130, 400, 470, 506][i], ey = [700, 800, 890, 790, 690][i], dx = [-0.38, -0.26, 0.32, 0.24, 0.4][i];
      const P = toCam(stomPt(id, t, [ex, ey]), 0.1);
      fly(`lift${i}`, at(P, dx * u, 0.45 * u, 0), 0.1 * Math.min(1, u * 4), (Math.floor(f / 2) + i) % 2, i, (i - 2) * 0.2);
    }
  }
  // ======================= (7) THE PEAK: THE SWARM =======================
  if (id === 7) {
    const hc = headAt(id, t), U = B.U, R = B.R;
    const top = fromNdc(B, 0, 1, ndc(B, hc)[2]), half = (visH(B, ndc(B, hc)[2]) * ASPECT) / 2;
    for (let i = 0; i < N_SWARM; i++) {
      const s = swarmAt(i, f); if (s.on < 0.02) continue;
      const sd = s.src === 1 ? -1 : s.src === 2 ? 1 : i % 2 ? 1 : -1;
      const S = s.src === 0 ? memeSrc(t, 0, sd) : memeSrc(t, s.src);
      const lane = 0.2 + 0.12 * rnd(i, Math.floor((f - 400) / 18)), u = s.u;
      const dx = sd * Math.min(lane, 0.06 + 0.55 * u), dy = -0.03 + Math.max(0, u - 0.25) * (1.0 + 0.3 * Math.sin(s.ang));
      let P = toCam(add(add(S, R, dx), U, dy), 0.08);
      // keep inside the frame: shrink near the top / side edges
      const [nx, ny] = ndc(B, P), edge = clamp01(Math.min((0.94 - Math.abs(nx)) / 0.12, (0.93 - ny) / 0.1));
      const sz = (0.05 + 0.035 * u) * Math.min(1, u * 8 + 0.3) * edge;
      if (sz < 0.008) continue;
      P = add(P, U, 0);
      fly(`sw${i}`, P, sz, s.wing, i, sd * (0.3 + 0.4 * (1 - u)));
    }
    void top; void half;
  }
  // ======================= (8) THE TURN =======================
  if (id === 8) {
    const G = gutAt(id, t);
    if (f >= 446 && f < 453) {
      const k = pop(f, 446, 3) * (1 - sm(f, 450, 3));
      card(`click|${ph}`, (g) => { const c = g.canvas, R2 = c.width / 2; g.fillStyle = "#fff6c0"; g.strokeStyle = INK; g.lineWidth = R2 * 0.05; g.beginPath(); starPts(R2, R2, R2 * 0.9, 8, 0.4, ph ? 0.2 : 0).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); }, toCam(at(SWITCH_AT, 0.18, 0.05, 0), 0.2), 0.3 * k, 0.3 * k, { res: 256 });
    }
    if (G.grate > 0.05) for (let i = 0; i < 9; i++) {
      const u = ((f - 450) / 26 + i / 9) % 1, a = i * 2.39;
      blob(`mote${i}`, at(GRATE_AT, Math.cos(a) * 0.22 * (1 - u * 0.4), 0.05 + 0.9 * u, Math.sin(a) * 0.22), 0.035, "#9af4ff", 0.95 * G.grate * Math.min(1, (1 - u) * 3));
    }
  }
  // ======================= (9) THE SECOND BRAIN =======================
  if (id === 9) {
    const N = nerveAt(id, t);
    if (f >= 519 && f < 530) {
      const k = pop(f, 519, 3) * (1 - sm(f, 526, 4));
      const P = toCam(at(NERVE, SBSIGN_L[0] + 0.72, SBSIGN_L[1] + 0.42, SBSIGN_L[2]), 0.2);
      card(`ding`, (g) => { const c = g.canvas, R2 = c.width / 2; g.fillStyle = WHITE; g.beginPath(); starPts(R2, R2, R2 * 0.95, 4, 0.22, 0).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); }, P, 0.22 * k, 0.22 * k, { res: 128 });
      blob("dingG", P, 0.25 * k, "#c8f8ff", 0.7 * k);
    }
    if (N.twinkle > 0.03) for (let i = 0; i < 16; i++) {
      // QA-B C#23: inside C9label's view, BELOW the label (over the city, between the characters)
      const P = at(NERVE, -2.4 + 4.6 * rnd(i, 1), 0.3 + 1.0 * rnd(i, 2), -2.2 - 3 * rnd(i, 3)), tw = N.twinkle * (0.5 + 0.5 * Math.sin(f * 0.9 + i * 2));
      if (tw > 0.15) { card(`tw`, (g) => { const c = g.canvas, R2 = c.width / 2; g.fillStyle = "#e8fdff"; g.beginPath(); starPts(R2, R2, R2 * 0.95, 4, 0.2, 0).forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); }, P, 0.3 * tw, 0.3 * tw, { res: 96 }); blob(`twg${i}`, P, 0.2 * tw, "#9af4ff", 0.6 * tw); }
    }
    if (N.label > 0.02 && f < 613) {
      // THE LABEL: a glowing banner high in the sky (3 lines), clear of the watermark + the captions + the faces below
      const x0 = 24, x1 = 1056, y0 = 230, y1 = 806, k = f < 570 ? pop(f, 555, 6) : N.label;
      scr("label", x0, y0, x1, y1, (p, s) => {
        const g = p.g, W = (x1 - x0) * s, Hh = (y1 - y0) * s;
        const bx = 10 * s, by = 10 * s, bw = W - 20 * s, bh = Hh - 20 * s, r = 60 * s;
        const body = new Path2D(); body.moveTo(bx + r, by); body.arcTo(bx + bw, by, bx + bw, by + bh, r); body.arcTo(bx + bw, by + bh, bx, by + bh, r); body.arcTo(bx, by + bh, bx, by, r); body.arcTo(bx, by, bx + bw, by, r); body.closePath();
        g.fillStyle = "#0b2a6a"; g.fill(body); g.strokeStyle = "#7ae8ff"; g.lineWidth = 12 * s; g.stroke(body); g.strokeStyle = INK; g.lineWidth = 5 * s; g.stroke(body);
        g.save(); g.clip(body); const gr = g.createLinearGradient(0, by, 0, by + bh); gr.addColorStop(0, rgba("#3ae0ff", 0.35)); gr.addColorStop(0.5, rgba("#3ae0ff", 0)); g.fillStyle = gr; g.fillRect(0, 0, W, Hh); g.restore();
        // QA-B B#10: ~1.25x taller letters (HUNDREDS ~7 %, the rest ~6 % of the frame; maxW condenses the width only)
        letter(p, "HUNDREDS", W / 2, by + bh * 0.2, 176 * s, "#fff2a8", 22 * s, 0, bw * 0.94);
        letter(p, "OF MILLIONS", W / 2, by + bh * 0.51, 152 * s, "#ffffff", 20 * s, 0, bw * 0.94);
        letter(p, "OF NERVE CELLS", W / 2, by + bh * 0.81, 150 * s, "#9af4ff", 20 * s, 0, bw * 0.94);
      }, { k });
    }
  }
  // ======================= (10) TEXTING: THE FLOOD vs the tiny "k" =======================
  if (id === 10) {
    const H_UP = 0.34, M = meas();
    const typer = stomPt(id, t, [300, 640]);
    for (let i = 0; i < N_UP; i++) {
      const b = bubbleUp(i, f); if (b.on < 0.02 || !M) continue;
      const text = UP_SHOW[b.text] ?? b.text, n = text.split("\n").length, h = H_UP * (n > 1 ? 1.35 : 1);
      const wPx = chatWidth(M, 100, text) / 100, w = wPx * h;
      const isLong = (j: number) => j >= 0 && j < N_UP && (UP_SHOW[bubbleUp(j, f).text] ?? bubbleUp(j, f).text).includes("\n");
      // cam pass: the whole flood rides the RIGHT of the cable (the counter + the SECOND BRAIN sign hold the left column: no bubble over
      // the digits), a little stagger so neighbours read as a stream
      void isLong; const side = 1, zig = 0.05 * Math.sin(b.u * PI * 3 + i) + 0.03 * (i % 3);
      const cp = at(NERVE, ...cablePt(Math.max(b.u, 0.1)));
      let P = at(cp, side * (0.1 + w / 2) + zig, 0, 0.95);
      // QA-B B#11: out of the stomach's phone (just right of it, small) then up-right onto the cable: never over a worker's face
      const e = sm(b.u * 36, 0, 5);
      const S0 = at(typer, 0.36, 0.22, 1.0);
      P = [S0[0] + (P[0] - S0[0]) * e, S0[1] + (P[1] - S0[1]) * e, S0[2] + (P[2] - S0[2]) * e];
      let k = Math.min(1, b.on, 0.3 + 0.7 * e);
      // QA-B A#3: every bubble FULLY in frame: its right edge <= 0.9 NDC (slide it left along the camera's right axis); below the
      // caption band's top it stays tiny (it grows as it climbs out of it: never a bubble cut by the bottom edge or under a caption)
      const [nx, ny, nd] = ndc(B, P), halfW = (w * 1.08 * k) / 2 / (nd * B.th * ASPECT), over = nx + halfW - 0.9;
      if (over > 0) P = add(P, B.R, -over * nd * B.th * ASPECT);
      k *= sm(ny - (h * 0.5) / (nd * B.th), -0.74, 0.13);
      if (k < 0.04) continue;
      card(`up|${text}`, (g) => { const c = g.canvas, hh = c.height * 0.72; drawChat(g, c.width / 2, c.height * 0.42, hh, text, "gut"); }, P, w * 1.08 * k, (h / 0.72) * k);
    }
    for (let j = 0; j < N_DOWN; j++) {
      // QA-B A#4: the ONE hero "k": small (~0.6x an up bubble, still >= 4 % of the frame), dropping out of the brain's underside
      // on the LEFT of the cable (the flood rides right), held there above the counter: never by the sign, never in the caption band
      const b = bubbleDown(j, f); if (b.on < 0.02 || !M) continue;
      const h = 0.3, w = (chatWidth(M, 100, b.text) / 100) * h, cp = at(NERVE, ...cablePt(b.u));
      const P = at(cp, -(0.1 + w / 2), -0.08, 1.0), k = b.on >= 1 ? 1 : Math.sin(b.on * PI * 0.5) * (1 + 0.25 * Math.sin(b.on * PI));
      card(`dn|${b.text}`, (g) => { const c = g.canvas, hh = c.height * 0.72; drawChat(g, c.width / 2, c.height * 0.42, hh, b.text, "brain"); }, P, w * 1.08 * k, (h / 0.72) * k);
    }
    // the officer's "k" spark as he sends it
    if (f >= 680 && f < 687) blob("ksend", toCam(handAt(id, t, "officer"), 0.1), 0.12, "#ffffff", 0.9 * (1 - (f - 680) / 7));
  }
  // ======================= (11) THE BUTTON =======================
  if (id === 11) {
    const Bk = backAt(id, t);
    const buzzLines = (P: V3, r: number) => lines(`buzz${ph}`, toCam(P, 0.05), r, 8, ph ? 0.2 : 0, (ph ? 0.2 : 0) + 2 * PI, INK, 0.05);
    if (f >= 734 && f < 746) buzzLines(f < 738 ? beanPt(id, t, POCKET_AT) : phoneAt(t), 0.16);
    if (f >= 836 && f < 846) buzzLines(beanPt(id, t, POCKET_AT), 0.18);
    if (f >= 748 && f < 758) { const k = pop(f, 748, 3) * (1 - sm(f, 754, 4)); const P = toCam(at(phoneAt(t), 0.08, 0.1, 0), 0.03); card("chatspark", (g) => { const c = g.canvas, R2 = c.width / 2; g.fillStyle = WHITE; g.strokeStyle = rgba(INK, 0.6); g.lineWidth = R2 * 0.04; g.beginPath(); starPts(R2, R2, R2 * 0.95, 4, 0.22, 0).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); }, P, 0.06 * k, 0.06 * k, { res: 128 }); }
    // his butterflies: two nervous ones at his collar -> a neat calm V beside his head (784-800) -> they flutter off as he walks
    if (f < 812) {
      const nb = 5, form = Bk.formation, gone = 1 - sm(f, 802, 9);
      for (let i = 0; i < nb; i++) {
        const born = i < 2 ? 712 : 778 + i * 2;
        if (f < born) continue;
        const a = f * 0.25 + i * 2.1;
        // QA-B C#21: AT his collar (either side of the bow tie), QA-B B#14: the calm V close beside + above his head (in frame in C11face)
        const nerv = beanPt(id, t, [384 + 36 * (i % 2), 474 - 22 * (i % 2) - 6 * (i % 3)], false);   // the collar's screen-right side (clear of the phone)
        const jit: V3 = at(nerv, Math.abs(Math.cos(a)) * 0.05, 0.03 * Math.sin(a * 1.7), 0.08);
        // the V sits ABOVE his hair, screen-right of the spike; they fly there round the RIGHT of his head (a curve that stays outside
        // the face: never across his eyes / mouth)
        const hc = headAt(id, t, "bean"), row = [0, 1, 1, 2, 2][i], col = [0, -1, 1, -1, 1][i];
        const hp = (x: number, y: number, z = 0.12): V3 => add(add(add(hc, B.R, x), B.U, y), B.F, -z);
        const vP = hp(0.08 + 0.04 * row + col * 0.05, 0.39 - 0.05 * row + 0.012 * Math.sin(f * 0.2 + i));
        const c1 = hp(0.3, -0.36), c2 = hp(0.33, 0.2), q = form, r = 1 - q;
        const P: V3 = [0, 1, 2].map((k) => r * r * r * jit[k] + 3 * r * r * q * c1[k] + 3 * r * q * q * c2[k] + q * q * q * vP[k]) as V3;
        const kin = Math.min(1, (f - born) / 5) * gone;
        fly(`c${i}`, toCam(at(P, 0, 0.5 * (1 - gone), 0), 0.04), lerpN(0.075 - 0.03 * sm(f, 742, 10), 0.055, form) * kin, form > 0.5 ? (Math.floor(f / 4) + i) % 2 : (Math.floor(f / 2) + i) % 2, i + 1, form > 0.5 ? 0.15 : Math.sin(a) * 0.5);
      }
    }
    if (f >= 837) {
      // QA-B C#22: the last text: a BIG butterfly (~0.1 m) out of his pocket, out to his side, a loop OVER his head (never across his face or
      // the thumbs-up), then up and out of the frame
      const P0 = beanPt(id, t, POCKET_AT), hd = beanPt(id, t, [300, 342], false), R3 = B.R, U3 = B.U;
      const pt = (x: number, y: number): V3 => add(add(hd, R3, x), U3, y);
      let P: V3;
      if (f < 852) { const u = smooth((f - 837) / 15), A = pt(-0.5, 0.05); P = [P0[0] + (A[0] - P0[0]) * u, P0[1] + (A[1] - P0[1]) * u + 0.06 * Math.sin(u * PI), P0[2] + (A[2] - P0[2]) * u]; }
      else if (f < 868) { const a = PI - PI * smooth((f - 852) / 16); P = pt(0.5 * Math.cos(a), 0.05 + 0.36 * Math.sin(a)); }
      else { const u = (f - 868) / 12; P = pt(0.5 + 0.1 * u, 0.05 + 1.4 * u * u + 0.3 * u); }
      fly("last", toCam(P, 0.05), 0.17 * Math.min(1, (f - 836) / 6), Math.floor(f / 2) % 2, 1, f < 852 ? -0.3 : f < 868 ? 0.25 : 0.1);
    }
  }
  void cam; void headAt; void GUT;
  return out;
};
