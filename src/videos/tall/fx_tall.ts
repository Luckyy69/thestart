// OWNER: cast + fx. The EFFECT drawings for "Morning Giant" (Canvas2D, ink outlines, unit cards: each draws into a cw x ch
// canvas). Placement + timing are fx.ts's.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad, FONT } from "./fx_draw";
import { TALL_PAL } from "./story";
import { drawCushFace, CushMood } from "./cast_cush";
import { xVertebra, xCushion } from "./fx_port";

/** a comic sound word with an ink rim + white halo, wobbling per letter (w x h canvas) */
export const dWordT = (p: Pen, word: string, w: number, h: number, size: number, cols: string[], ph = 0, tilt = -0.08) => local(p, w / 2, h / 2, tilt, () => {
  const g = p.g, n = word.length, step = Math.min((w * 0.9) / n, size * 0.72);
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * step, y = 6 * Math.sin(ph * 2.1 + i * 1.3), r = 0.1 * Math.sin(ph * 1.7 + i * 2.1);
    local(p, x, y, r, () => {
      g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
      g.lineWidth = size * 0.3; g.strokeStyle = WHITE; g.strokeText(word[i], 0, 0);
      g.lineWidth = size * 0.17; g.strokeStyle = INK; g.strokeText(word[i], 0, 0);
      g.fillStyle = vgrad(p, -size / 2, size / 2, cols); g.fillText(word[i], 0, 0);
      g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(-size * 0.14, -size * 0.22, size * 0.08, size * 0.04, -0.6, 0, Math.PI * 2); g.fill();
      g.restore();
    });
  }
});
/** a spiky comic burst behind a word (512 x 512) */
export const dBurstT = (p: Pen, fill: string, inner: string, ph = 0, seed = 1) => {
  p.poly(starPts(256, 256, 240, 13, 0.66, 0.2 + ph * 0.1, seed, 0.22), fill, 12);
  p.poly(starPts(256, 256, 170, 13, 0.74, 0.45 + ph * 0.1, seed + 5, 0.16), inner, 0);
};
/** a big "!" (256 x 384) */
export const dBang = (p: Pen) => local(p, 128, 200, 0.12, () => {
  p.poly([[-34, -170], [34, -170], [18, 50], [-18, 50]], "#fff27a", 12);
  p.ell(0, 112, 34, 34, "#fff27a", 12);
  p.stroke([[-14, -150], [-8, 20]], 9, rgba(WHITE, 0.9));
});
/** soft puffy dust/cloud (512 x 512, soft card): v 0..1 grows + fades */
export const dPuffT = (p: Pen, v: number, seed: number, col = "#ffffff", shade = "#e6e2f0") => {
  const k = 0.45 + 0.6 * (1 - (1 - v) * (1 - v)), a = 1 - Math.max(0, (v - 0.4) / 0.6);
  alpha(p, a, () => {
    for (let i = 0; i < 9; i++) {
      const an = (i / 9) * Math.PI * 2 + rnd(seed, i), d = 120 * k * (0.6 + 0.5 * rnd(seed + 1, i)), x = 256 + Math.cos(an) * d, y = 256 + Math.sin(an) * d * 0.7, r = (56 + 34 * rnd(seed + 2, i)) * k;
      p.poly(puffPts(x, y, r, r * 0.86, 7, seed + i, 1.16), i % 2 ? shade : col, 7);
    }
    p.poly(puffPts(256, 256, 96 * k, 80 * k, 8, seed + 20, 1.16), col, 7);
  });
};
/** motion / speed lines (512 x 512): n strokes along +x, fading toward the tail */
export const dSpeedT = (p: Pen, seed: number) => {
  for (let i = 0; i < 6; i++) {
    const y = 90 + i * 66 + 20 * rnd(seed, i), x0 = 40 + 80 * rnd(seed + 1, i), x1 = 470 - 60 * rnd(seed + 2, i);
    p.stroke([[x0, y], [x1, y]], 20, INK); p.stroke([[x0 + 6, y], [x1 - 6, y]], 9, WHITE);
  }
};
/** a dust ring on the floor (512 x 256, soft) */
export const dDust = (p: Pen, v: number, seed: number) => alpha(p, 1 - v, () => {
  for (let i = 0; i < 10; i++) {
    const s = i % 2 ? -1 : 1, d = (60 + 170 * v) * (0.5 + 0.5 * rnd(seed, i)), x = 256 + s * d, y = 180 - 40 * rnd(seed + 1, i) * (1 - v * 0.5), r = 26 + 26 * rnd(seed + 2, i);
    p.poly(puffPts(x, y, r * (0.7 + 0.6 * v), r * 0.8 * (0.7 + 0.6 * v), 6, seed + i, 1.14), i % 3 ? "#efe6dc" : "#d8cfc8", 5);
  }
});
/** the ZOOM BUBBLE ("1 cm"): R = bubble radius px, card 2.7R x 2.7R, the tail toward (tx, ty) (card px) */
export const dZoom = (p: Pen, C: number, R: number, tail: P2) => {
  const g = p.g, ang = Math.atan2(tail[1] - C, tail[0] - C), tl = Math.min(R * 1.32, Math.hypot(tail[0] - C, tail[1] - C));
  // the tail (a wedge from the rim toward the marks)
  const n: P2 = [Math.cos(ang), Math.sin(ang)], q: P2 = [-n[1], n[0]];
  const tip: P2 = [C + n[0] * tl, C + n[1] * tl], b0: P2 = [C + n[0] * R * 0.8 + q[0] * R * 0.2, C + n[1] * R * 0.8 + q[1] * R * 0.2], b1: P2 = [C + n[0] * R * 0.8 - q[0] * R * 0.2, C + n[1] * R * 0.8 - q[1] * R * 0.2];
  p.poly([b0, tip, b1], WHITE, 12);
  // the lens rim (chunky cream ring) + the field (the painted casing, warm wood)
  p.ell(C, C, R, R, "#fff4dc", 12);
  p.poly([b0, tip, b1], WHITE, 0);
  const Ri = R * 0.86;
  p.clip(ellCircle(C, C, Ri), () => {
    const gr = g.createLinearGradient(C - Ri, 0, C + Ri, 0); gr.addColorStop(0, "#f6e2b8"); gr.addColorStop(1, "#e8c890");
    g.fillStyle = gr; g.fillRect(C - Ri, C - Ri, 2 * Ri, 2 * Ri);
    // the RULER down the left: big ticks
    g.fillStyle = "#ffe066"; g.fillRect(C - Ri, C - Ri, Ri * 0.42, 2 * Ri);
    for (let i = -6; i <= 6; i++) { const y = C + i * Ri * 0.18, L = i % 2 ? 0.16 : 0.3; p.stroke([[C - Ri, y], [C - Ri + Ri * L, y]], R * 0.022, INK); }
    p.stroke([[C - Ri * 0.58, C - Ri], [C - Ri * 0.58, C + Ri]], R * 0.02, INK);
    // the two pencil marks: last night's (lower) + this morning's (higher, fresh)
    const yHi = C - Ri * 0.32, yLo = C + Ri * 0.34;
    for (const [y, c] of [[yLo, "#6a6a78"], [yHi, "#2a2a34"]] as const) { p.stroke([[C - Ri * 0.5, y], [C + Ri * 0.12, y + 4]], R * 0.075, INK); p.stroke([[C - Ri * 0.5, y], [C + Ri * 0.12, y + 4]], R * 0.045, c); }
    // the red double arrow between them
    const ax = C - Ri * 0.06;
    p.stroke([[ax, yHi + R * 0.07], [ax, yLo - R * 0.07]], R * 0.04, "#e8302a");
    p.poly([[ax, yHi + R * 0.03], [ax - R * 0.07, yHi + R * 0.13], [ax + R * 0.07, yHi + R * 0.13]], "#e8302a", R * 0.015);
    p.poly([[ax, yLo - R * 0.03], [ax - R * 0.07, yLo - R * 0.13], [ax + R * 0.07, yLo - R * 0.13]], "#e8302a", R * 0.015);
    // "1 cm" big + friendly
    local(p, C + Ri * 0.5, C + Ri * 0.02, -0.08, () => letter(p, "1 cm", 0, 0, R * 0.36, vgrad(p, -R * 0.18, R * 0.18, ["#fff6a0", "#ff8a2a"]), R * 0.06, R * 0.02, Ri * 0.95));
    // the lens shine
    p.ell(C - Ri * 0.45, C - Ri * 0.62, Ri * 0.3, Ri * 0.1, rgba(WHITE, 0.55), 0, 0, 360, -28);
  });
  p.ell(C, C, Ri, Ri, null, R * 0.03);
  p.ell(C, C, R, R, null, 12);
};
const ellCircle = (cx: number, cy: number, r: number): P2[] => { const o: P2[] = []; for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
/** the "1 cm" TAG (512 x 256): a little flag on a stick with a bracket */
export const dTag = (p: Pen) => {
  p.poly([[40, 70], [440, 70], [480, 128], [440, 186], [40, 186]], "#fff4dc", 10);
  letter(p, "1 cm", 240, 130, 104, vgrad(p, -52, 52, ["#fff6a0", "#ff8a2a"]), 18, 6, 360);
};
/** the "23" counter (512 x 512): number n on a burst; done = the final "23!" */
export const dCount = (p: Pen, n: number, done: boolean, ph: number) => {
  dBurstT(p, done ? "#ffd84a" : "#fff4dc", done ? "#fff27a" : "#ffffff", ph, 3);
  letter(p, done ? `${n}!` : String(n), 256, 266, done ? 210 : 230, vgrad(p, -110, 110, done ? ["#9ff4ff", "#2fa8c0"] : ["#bff6ff", "#4ab8d0"]), 34, 10, 440);
};
/** a water DROPLET (128 x 192): fat teardrop pointing up (the card is rotated along its velocity) */
export const dDrop = (p: Pen) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, r = 44; const x = Math.sin(a) * r * (1 - 0.0 * Math.cos(a)), yb = Math.cos(a); pts.push([64 + x * (yb > 0 ? 1 : (1 + yb) ** 0.9), 120 - yb * r * (yb > 0 ? 1 : 2.3)]); }
  p.poly(pts, TALL_PAL.water, 7);
  p.ell(50, 120, 12, 18, rgba(WHITE, 0.8), 0, 0, 360, 20);
  p.dot(78, 140, 6, rgba(WHITE, 0.6));
};
/** a little water SPLAT (256 x 128) */
export const dSplat = (p: Pen, v: number) => alpha(p, 1 - v * v, () => {
  p.ell(128, 92, 70 + 30 * v, 18, TALL_PAL.water, 6);
  for (let i = 0; i < 5; i++) { const a = Math.PI * (0.15 + 0.7 * (i / 4)), d = 40 + 60 * v; p.ell(128 - Math.cos(a) * d * 1.3, 80 - Math.sin(a) * d * 0.8, 10, 12, TALL_PAL.water, 4); }
});
/** the height RULER beside the tower (256 x 1024): yellow, big ticks; the "this morning" dashed line at fracTop */
export const dRuler = (p: Pen) => {
  p.poly([[70, 10], [186, 10], [186, 1014], [70, 1014]], "#ffd84a", 9);
  for (let i = 0; i <= 40; i++) { const y = 20 + i * 24.5, L = i % 5 === 0 ? 70 : 34; p.stroke([[70, y], [70 + L, y]], i % 5 === 0 ? 7 : 4, INK); }
};
/** the red ARROW pointing left at the tower top (256 x 128) */
export const dArrow = (p: Pen) => { p.poly([[20, 64], [100, 10], [100, 40], [236, 40], [236, 88], [100, 88], [100, 118]], "#ff3a3a", 9); p.stroke([[110, 54], [222, 54]], 6, rgba(WHITE, 0.7)); };
/** a dashed "was here" line (256 x 64) */
export const dDash = (p: Pen) => { p.g.setLineDash([26, 18]); p.stroke([[10, 32], [246, 32]], 10, "#ffffff"); p.g.setLineDash([]); };
/** the POP-ART burst behind the meme (1024 x 1024): rays + halftone dots, two drawings */
export const dPopArt = (p: Pen, ph: number) => {
  const C = 512, n = 18;
  for (let i = 0; i < n; i++) {
    const a0 = ((i + (ph ? 0.5 : 0)) / n) * Math.PI * 2, a1 = a0 + Math.PI / n;
    p.poly([[C, C], [C + Math.cos(a0) * 520, C + Math.sin(a0) * 520], [C + Math.cos(a1) * 520, C + Math.sin(a1) * 520]], i % 2 ? "#ff4a8a" : "#ffd23a", 0);
  }
  p.clip(starPts(C, C, 500, 16, 0.8, ph * 0.2), () => { for (let y = 20; y < 1024; y += 34) for (let x = (y / 34) % 2 ? 17 : 0; x < 1024; x += 34) p.dot(x, y, 6 + 6 * Math.hypot(x - C, y - C) / 600, rgba("#ffffff", 0.35)); });
  p.poly(starPts(C, C, 500, 16, 0.8, ph * 0.2), null, 14);
};
/** a "Z" (256 x 256) */
export const dZ = (p: Pen, s = 1) => local(p, 128, 132, -0.15, () => letter(p, "Z", 0, 0, 170 * s, vgrad(p, -85, 85, ["#ffffff", "#c8d0ff"]), 24, 8));
/** wiggle lines (256 x 256) */
export const dWiggle = (p: Pen, ph: number, col?: string) => {
  for (let i = 0; i < 3; i++) {
    const a = -0.9 + i * 0.9 + (ph ? 0.1 : -0.1);
    if (!col) { p.stroke([[128 + Math.cos(a) * 60, 128 + Math.sin(a) * 60], [128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110]], 14, INK); continue; }
    // (qa) a coloured, curved stroke with an ink rim (a cartoon "ahh" line)
    const pts: P2[] = []; for (let k = 0; k <= 8; k++) { const r = 56 + 64 * (k / 8), b = a + 0.22 * Math.sin((k / 8) * Math.PI); pts.push([128 + Math.cos(b) * r, 128 + Math.sin(b) * r]); }
    p.stroke(pts, 22, INK); p.stroke(pts, 11, col);
  }
};
/** a sparkle star (256 x 256) */
export const dSparkle = (p: Pen, col = "#fff27a") => { p.poly(starPts(128, 128, 112, 4, 0.24), col, 9); p.dot(128, 128, 16, WHITE); };

/** THE X-RAY INSET (bubble radius R in a cw x cw canvas centred at C, tail toward `tail`): the spine lying FLAT: 4 vertebrae
 *  with 3 jelly cushions between them; each cushion sips water through a bendy STRAW from a fat droplet above it. */
export type InsetS = { fill: number; drop: number; mood: CushMood; jig: number; ph: number; straw: number };
export const dInset = (p: Pen, C: number, R: number, tail: P2, s: InsetS) => {
  const g = p.g;
  const ang = Math.atan2(tail[1] - C, tail[0] - C), tl = Math.min(R * 1.3, Math.hypot(tail[0] - C, tail[1] - C)), n: P2 = [Math.cos(ang), Math.sin(ang)], q: P2 = [-n[1], n[0]];
  const tip: P2 = [C + n[0] * tl, C + n[1] * tl], b0: P2 = [C + n[0] * R * 0.8 + q[0] * R * 0.18, C + n[1] * R * 0.8 + q[1] * R * 0.18], b1: P2 = [C + n[0] * R * 0.8 - q[0] * R * 0.18, C + n[1] * R * 0.8 - q[1] * R * 0.18];
  p.poly([b0, tip, b1], TALL_PAL.xray, 12);
  p.ell(C, C, R, R, TALL_PAL.xray, 12);
  p.poly([b0, tip, b1], TALL_PAL.xray, 0);
  const Ri = R * 0.9;
  p.clip(ellCircle(C, C, Ri), () => {
    const bg = g.createRadialGradient(C, C, Ri * 0.1, C, C, Ri); bg.addColorStop(0, "#1c5a72"); bg.addColorStop(1, "#06202e");
    g.fillStyle = bg; g.fillRect(C - Ri, C - Ri, 2 * Ri, 2 * Ri);
    g.strokeStyle = "rgba(159,244,255,0.1)"; g.lineWidth = 3; for (let i = -10; i <= 10; i++) { g.beginPath(); g.moveTo(C + i * Ri * 0.1, C - Ri); g.lineTo(C + i * Ri * 0.1, C + Ri); g.stroke(); }
    // (qa) ZOOMED in: the 3 sipping cushions are big (the outer vertebrae run off under the rim)
    g.save(); g.translate(C, C); g.scale(1.28, 1.28); g.translate(-C, -C);
    // the flat spine (vertebrae as horizontal drums seen side-on = rotated)
    const cy = C + Ri * 0.28, vw = Ri * 0.26, vh = Ri * 0.62;
    const cw0 = Ri * 0.07 + Ri * 0.08 * s.fill, cxs: number[] = [];
    let x = C - (3 * vw + 2 * cw0 * 2) / 2 - cw0 * 2 - vw; // 5 vertebrae (the outer two cut by the rim), 4 cushions: the middle 3 sip
    for (let i = 0; i < 5; i++) {
      g.save(); g.translate(x + vw / 2, cy); g.rotate(Math.PI / 2); xVertebra(g, 0, -vw / 2, vw / 2, vh / 2, R * 0.9); g.restore();
      x += vw;
      if (i < 4) { cxs.push(x + cw0); x += cw0 * 2; }
    }
    cxs.splice(0, 1);
    cxs.forEach((cx, i) => {
      const hw = cw0 * (1 + 0.15 * s.jig * (i % 2 ? -1 : 1)), hh = vh * 0.44;
      xCushion(g, cx, cy, hw, hh, R * 0.9, false, s.fill);
      const fp = new Pen(g); fp.ol = 4;
      drawCushFace(fp, cx, cy - hh * 0.05, Math.min(hw / 36, hh / 50), s.mood, i + 1, s.ph, 1, false, 0.55);
      // the bendy straw from its mouth up to a fat droplet
      if (s.straw > 0.02) {
        const mx = cx, my = cy - hh * 0.05 + Math.min(hw / 36, hh / 50) * 14, top = C - Ri * 0.42, dx = (i - 1) * Ri * 0.06;
        const pts: P2[] = [[mx, my], [mx + 8, my - 30], [mx + dx * 0.5 + 14, cy - hh - 20], [mx + dx, top + 40]];
        alpha(p, s.straw, () => {
          p.stroke(pts, 26, INK); p.stroke(pts, 16, "#ff6a8a");
          for (let k = 0; k < 4; k++) { const u = (k + 0.5) / 4, a = pts[Math.floor(u * 3)], b = pts[Math.floor(u * 3) + 1], f = u * 3 - Math.floor(u * 3); p.stroke([[a[0] + (b[0] - a[0]) * f - 7, a[1] + (b[1] - a[1]) * f], [a[0] + (b[0] - a[0]) * f + 7, a[1] + (b[1] - a[1]) * f]], 6, WHITE); }
        });
        // the droplet (shrinks as it is slurped)
        const dr = Ri * 0.16 * s.drop;
        if (dr > 2) local(p, mx + dx, top - dr * 0.4, 0, () => {
          const d: P2[] = []; for (let k = 0; k <= 36; k++) { const a = (k / 36) * Math.PI * 2, yb = Math.cos(a); d.push([Math.sin(a) * dr * (yb > 0 ? 1 : (1 + yb) ** 0.9), -yb * dr * (yb > 0 ? 1 : 2.1)]); }
          p.poly(d, TALL_PAL.water, 6); p.ell(-dr * 0.35, dr * 0.1, dr * 0.22, dr * 0.32, rgba(WHITE, 0.8), 0, 0, 360, 20);
        });
      }
    });
    g.restore();
    p.ell(C - Ri * 0.45, C - Ri * 0.65, Ri * 0.28, Ri * 0.08, rgba(WHITE, 0.25), 0, 0, 360, -26);
  });
  p.ell(C, C, Ri, Ri, null, 8);
  p.ell(C, C, R, R, null, 12);
};

/** GRAVITY's "OUT OF OFFICE" sign (1024 x 768): a wooden door-hanger on a rope loop, his grumpy face doodle, big letters */
export const dSign = (p: Pen) => {
  const g = p.g;
  // (qa) the rope: from the board's top corners up to the card's right edge (hooked over GRAVITY's chair, props_space)
  const rope: P2[] = [[300, 210], [700, 120], [1014, 130]], rope2: P2[] = [[930, 210], [1014, 130]];
  for (const r of [rope, rope2]) { p.stroke(r, 26, INK); p.stroke(r, 14, "#c8a060"); }
  const board: P2[] = [[60, 200], [964, 200], [990, 230], [990, 700], [964, 730], [60, 730], [34, 700], [34, 230]];
  const gr = g.createLinearGradient(0, 200, 0, 730); gr.addColorStop(0, "#e8a860"); gr.addColorStop(1, "#b8743a");
  p.path(board, true); g.fillStyle = gr; g.fill();
  p.clip(board, () => { for (let i = 0; i < 9; i++) p.stroke([[30, 236 + i * 58 + 10 * Math.sin(i)], [994, 230 + i * 58 + 14 * Math.sin(i * 1.7)]], 4, rgba("#8a4a1a", 0.35)); });
  p.poly(board, null, 14);
  for (const [x, y] of [[80, 245], [944, 245], [80, 685], [944, 685]] as const) p.dot(x, y, 12, "#5a3a1a");
  // the grumpy face doodle (a little kettlebell with a scowl) at the left
  local(p, 190, 470, -0.1, () => {
    p.stroke([[-50, -70], [-60, -140], [60, -140], [50, -70]], 18, INK);
    p.ell(0, 0, 100, 92, "#3b3f4c", 10);
    for (const sd of [-1, 1]) { p.ell(sd * 34, -16, 20, 16, WHITE, 6); p.poly([[sd * 34 - 22, -34], [sd * 34 + 22, -34], [sd * 34 + 22, -16], [sd * 34 - 22, -16]], "#1e2028", 0); p.dot(sd * 34, -8, 7); }
    p.stroke([[-62, -46], [-8, -34]], 12); p.stroke([[62, -46], [8, -34]], 12);
    p.stroke([[-30, 44], [0, 34], [30, 44]], 9);
    // "zzz" holiday sun doodle
    p.ell(84, -96, 26, 26, "#ffd23a", 6);
  });
  letter(p, "OUT OF", 620, 380, 150, vgrad(p, -75, 75, ["#fff8e0", "#ffd890"]), 26, 0, 640);
  letter(p, "OFFICE", 620, 570, 170, vgrad(p, -85, 85, ["#fff8e0", "#ffd890"]), 28, 0, 660);
};

/** the MEASURING TAPE (256 x 1024 canvas): the blade from the case (bottom) up to the hook at the top; a big flag "+N cm" */
export const dTape = (p: Pen) => {
  p.poly([[96, 60], [160, 60], [160, 900], [96, 900]], "#ffd21a", 7);
  for (let i = 0; i < 34; i++) { const y = 70 + i * 24.5, L = i % 5 === 0 ? 40 : 20; p.stroke([[96, y], [96 + L, y]], i % 5 === 0 ? 6 : 3.5, INK); }
  p.poly([[86, 40], [170, 40], [170, 64], [86, 64]], "#8a8a9a", 6);
  // the case
  p.poly([[40, 880], [216, 880], [230, 1000], [26, 1000]], "#e8302a", 9);
  p.ell(128, 940, 44, 44, "#ffd21a", 7); p.dot(128, 940, 14, "#5a5a6a");
};
export const dTapeFlag = (p: Pen, cm: string) => {
  p.poly([[20, 40], [440, 40], [492, 128], [440, 216], [20, 216]], "#fff4dc", 11);
  letter(p, cm, 240, 132, 120, vgrad(p, -60, 60, ["#fff6a0", "#ff8a2a"]), 20, 6, 400);
};
/** (qa) the SPLASH (1024 x 768): v 0..1. A blue-white water CROWN rising from the pool (its base arc on canvas y ~600 =
 *  the water line), an ink rim, white highlights, fat flying DROPS in arcs and sheets of water sloshing over the rim. */
export const dSplash = (p: Pen, v: number, seed = 4) => {
  const up = Math.sin(Math.PI * Math.min(1, v * 1.1)), h = 430 * up + 30, w = 260 + 190 * Math.min(1, v * 1.6), a = 1 - Math.max(0, (v - 0.72) / 0.28);
  const BL = "#7ccaff", BL2 = "#d8f2ff";
  alpha(p, a, () => {
    // the sheets sloshing over the rim (left + right, low)
    for (const sd of [-1, 1]) {
      const k = Math.min(1, v * 2.2), x0 = 512 + sd * (w * 0.75), x1 = 512 + sd * (w * 0.75 + 170 * k);
      p.poly([[x0, 600], [x0 + sd * 40, 560 - 40 * up], [x1, 600 + 30 * k], [x1 - sd * 30, 650], [x0, 640]], BL, 8);
    }
    // the crown: spikes on an arc (front half), tips leaning outward
    const n = 11, crown: P2[] = [[512 - w, 640]];
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = 512 - w + 2 * w * u, base = 600 + 40 * Math.sin(Math.PI * u), lean = (u - 0.5) * 120 * up;
      const tipH = h * (0.55 + 0.45 * Math.sin(Math.PI * u)) * (0.75 + 0.5 * rnd(seed, i));
      crown.push([x - 26, base - tipH * 0.45], [x + lean, base - tipH], [x + 26, base - tipH * 0.45]);
    }
    crown.push([512 + w, 640], [512, 668]);
    p.poly(crown, BL, 10);
    p.poly(crown.map(([x, y]) => [512 + (x - 512) * 0.78, 640 - (640 - y) * 0.7] as P2), BL2, 0);
    p.poly(crown, null, 10);
    // highlights
    for (let i = 0; i < 5; i++) { const x = 512 + (i - 2) * w * 0.34; p.stroke([[x, 610], [x + (i - 2) * 10, 610 - h * 0.4]], 8, rgba(WHITE, 0.85)); }
    // the flying DROPS (arcs outward + up, then falling)
    for (let i = 0; i < 16; i++) {
      const sd = i % 2 ? 1 : -1, sp = 0.5 + 0.5 * rnd(seed + 2, i), x = 512 + sd * (w * 0.4 + 420 * v * sp), y = 600 - h * (0.7 + 0.5 * rnd(seed + 3, i)) * Math.sin(Math.PI * Math.min(1, v * 1.3)) + 260 * v * v;
      const r = 14 + 12 * rnd(seed + 4, i);
      p.poly([[x, y - r * 1.7], [x + r, y], [x, y + r], [x - r, y]], BL, 6); p.dot(x - r * 0.3, y - r * 0.2, r * 0.3, rgba(WHITE, 0.9));
    }
  });
};
/** the BOOP star (512 x 512): a pink cartoon impact star + "BOOP!" */
export const dBoop = (p: Pen, ph: number) => {
  p.poly(starPts(256, 230, 200, 8, 0.55, ph * 0.2), "#ff9ad0", 11);
  letter(p, "BOOP!", 256, 236, 120, vgrad(p, -60, 60, ["#ffffff", "#ffd0ec"]), 22, 0, 380);
};
/** toast CRUMBS flying (512 x 512): v 0..1 */
export const dCrumbs = (p: Pen, v: number, seed = 9) => {
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI * (0.1 + 0.8 * rnd(seed, i)), sp = 140 + 160 * rnd(seed + 1, i), x = 256 + Math.cos(a) * sp * v * 1.3, y = 300 + Math.sin(a) * sp * v + 300 * v * v, r = 9 + 10 * rnd(seed + 2, i);
    local(p, x, y, rnd(seed + 3, i) * 6 + v * 4, () => p.poly([[-r, -r * 0.6], [r * 0.8, -r * 0.8], [r, r * 0.5], [-r * 0.6, r * 0.8]], i % 3 ? "#d8904a" : "#ffd890", 4));
  }
};
void glow;
