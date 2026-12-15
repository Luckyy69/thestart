// OWNER: agent b (overlays). THE PICTURE-IN-BUBBLE (shot 3, 566-594 on the still C3meme: story insertAt; global frame; wired by the lead in
// Dreams.tsx UNDER the wipe, the hook text, the captions and the watermark). The spec (lead):
//   - A cloud-edged THOUGHT BUBBLE (bubble cream-white, bubbleRim lilac, two little round trail puffs toward BEAN's head) at INSERT_SCR
//     (x, y fractions; r = fraction of the frame WIDTH), screen-RIGHT of BEAN's head, never over his face, never in the watermark corner;
//     puffs in 566-571 (k), held, pops away 588-594 (round puffs).
//   - INSIDE it: a tiny DREAM CINEMA console: the "REC" lamp FLASHES ON 572 (rec: hot red, bold "REC" capitals readable), then ONE white
//     POLAROID of the pancake dream (fx_dm_dream drawDream) DROPS into the open SAVED DREAMS box (a little wooden box with a "SAVED" plate)
//     576-584 (drop), a tiny bounce + a sparkle ON landing 584 (land, sparkle).
//   - It says: "you WOKE UP mid-dream, so THIS one got saved". Deterministic; pixel sizes at 1080 x 1920 and scaled; nothing pops on one frame.
// BUILT (agent b): the cloud = a core disc + 12 rim lobes (lilac rim pass, then the cream fill pass), the inside clipped to 0.93 r: a plum
// cinema wall + a red carpet strip; THE REC LAMP top-centre (a dark box, red glass: dark plum until 571, FLASHES hot red 572 with a soft red
// halo, "REC" caps ~120 px = 6.2 % @1920 with INSERT_SCR r 0.26); THE POLAROID pops out of the lamp's base 573-576 (scale-in, a little turn)
// then drops 576-584 into the open box (it passes BEHIND the box front: it is IN the box), a bounce of the box + 4 sparkles + a gold glint
// on landing 584-592; THE BOX: an open wooden box at the bottom (its dark inside back rim, a brass "SAVED" plate, caps ~66 px: the brief's
// "SAVED alone" allowance). The 2 trail puffs go DOWN-left of the bubble (toward BEAN's head; the cam pass keeps them off his face). The pop
// away 588-594: the bubble shrinks (k) while 6 round filled puffs burst out.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { insertAt, DM_PAL, INSERT_SCR } from "./story";
import { drawDream } from "./fx_dm_dream";
import { caps, rr } from "./body_dm_art";

const W = 1080, H = 1920;
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const star4 = (g: G, x: number, y: number, r: number, fill: string, ink: string) => {
  g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * TAU - Math.PI / 2, q = j % 2 ? r * 0.3 : r; if (j) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = Math.max(2, r * 0.14); g.strokeStyle = ink; g.stroke();
};
const LOBES = 12;
const cloud = (g: G, r: number, pass: "rim" | "fill") => {
  const P = DM_PAL, lw = 12;
  g.fillStyle = pass === "rim" ? P.bubbleRim : P.bubble;
  const grow = pass === "rim" ? lw : 0;
  g.beginPath(); g.arc(0, 0, r * 0.94 + grow, 0, TAU); g.fill();
  for (let i = 0; i < LOBES; i++) { const a = (i / LOBES) * TAU + 0.2; g.beginPath(); g.arc(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, r * 0.2 + grow, 0, TAU); g.fill(); }
};

const draw = (g: G, f: number) => {
  const I = insertAt(f), P = DM_PAL, ink = P.ink;
  g.clearRect(0, 0, W, H);
  if (!I.on && !(f >= 588 && f < 594)) return;
  const cx = INSERT_SCR[0] * W, cy = INSERT_SCR[1] * H, r = INSERT_SCR[2] * W;
  // the pop away: round filled puffs bursting out while the bubble shrinks
  if (f >= 588 && f < 594) {
    const u = (f - 588) / 6;
    g.save(); g.globalAlpha = 0.95 * (1 - u * u);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.4, d = r * (0.5 + 0.6 * u), q = r * (0.22 + 0.06 * u);
      g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, q, 0, TAU); g.fillStyle = P.bubble; g.fill(); g.lineWidth = 8; g.strokeStyle = P.bubbleRim; g.stroke(); }
    g.restore();
  }
  if (I.k <= 0.01) return;
  g.save(); g.translate(cx, cy); g.scale(I.k, I.k);
  // the trail puffs (down toward BEAN's head: down-left when the bubble sits right of him, down-right when it sits left (cam pass))
  const side = INSERT_SCR[0] < 0.5 ? -1 : 1;
  for (const [x, y, q] of [[-0.62, 0.98, 0.1], [-0.8, 1.17, 0.06]]) {
    g.beginPath(); g.arc(side * x * r, y * r, q * r, 0, TAU); g.fillStyle = P.bubble; g.fill(); g.lineWidth = 10; g.strokeStyle = P.bubbleRim; g.stroke();
  }
  // a soft drop shadow, then the cloud (rim pass, fill pass)
  g.save(); g.translate(8, 12); g.globalAlpha = 0.22; g.fillStyle = "#1a1030"; g.beginPath(); g.arc(0, 0, r * 1.02, 0, TAU); g.fill(); g.restore();
  cloud(g, r, "rim"); cloud(g, r, "fill");
  // ---- the inside: a tiny DREAM CINEMA ----
  const ri = r * 0.9;
  g.save(); g.beginPath(); g.arc(0, 0, ri, 0, TAU); g.clip();
  const wall = g.createLinearGradient(0, -ri, 0, ri); wall.addColorStop(0, "#5a2a52"); wall.addColorStop(0.6, P.cnWall); wall.addColorStop(1, "#6a3060");
  g.fillStyle = wall; g.fillRect(-ri, -ri, 2 * ri, 2 * ri);
  g.fillStyle = P.carpet; g.fillRect(-ri, ri * 0.62, 2 * ri, ri);
  // the box's geometry (bottom centre) + the landing bounce
  const land = I.land, bw = r * 0.95, bh = r * 0.38, by = r * 0.38 - land * r * 0.03, bx = -bw / 2;
  // the box's open inside (dark back rim) first
  g.fillStyle = "#5a3418"; rr(g, bx + 6, by - r * 0.1, bw - 12, r * 0.16, 14); g.fill(); g.lineWidth = 7; g.strokeStyle = ink; g.stroke();
  // THE POLAROID: pops out under the lamp 573-576, drops 576-584 into the box (behind its front)
  const pIn = cl((f - 572.5) / 3.5);
  if (pIn > 0) {
    const pw = r * 0.42, ph = r * 0.5, y0 = 0, y1 = by + r * 0.05, py = y0 + (y1 - y0) * I.drop;
    const rot = (1 - I.drop) * 0.25 * Math.sin(f * 0.5) * (I.drop > 0 ? 1 : 0) + (1 - pIn) * 0.6;
    g.save(); g.translate(r * 0.02, py); g.rotate(rot); g.scale(pIn, pIn);
    g.fillStyle = "rgba(20,10,30,0.25)"; rr(g, -pw / 2 + 5, -ph / 2 + 7, pw, ph, 8); g.fill();
    g.fillStyle = P.polaroid; rr(g, -pw / 2, -ph / 2, pw, ph, 8); g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke();
    const ps = pw * 0.82, px0 = -ps / 2, py0 = -ph / 2 + pw * 0.09;
    g.save(); g.beginPath(); g.rect(px0, py0, ps, ps); g.clip(); drawDream(g, "pancake", 0, py0 + ps / 2, ps / 2, 0.25, {}); g.restore();
    g.lineWidth = 4; g.strokeStyle = ink; g.strokeRect(px0, py0, ps, ps);
    g.restore();
  }
  // the box front (wood, dark corners, the brass "SAVED" plate)
  const wood = g.createLinearGradient(0, by, 0, by + bh); wood.addColorStop(0, "#d8a468"); wood.addColorStop(1, P.box);
  g.fillStyle = wood; rr(g, bx, by, bw, bh, 16); g.fill(); g.lineWidth = 8; g.strokeStyle = ink; g.stroke();
  g.fillStyle = P.boxDk; for (const x of [bx + 4, bx + bw - 22]) { rr(g, x, by + 4, 18, bh - 8, 6); g.fill(); }
  const pw2 = bw * 0.7, ph2 = bh * 0.62;
  const brass = g.createLinearGradient(0, by + bh * 0.19, 0, by + bh * 0.19 + ph2); brass.addColorStop(0, "#fff0b0"); brass.addColorStop(1, "#d8a840");
  g.fillStyle = brass; rr(g, -pw2 / 2, by + bh * 0.19, pw2, ph2, 10); g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke();
  caps(g, "SAVED", 0, by + bh * 0.19 + ph2 / 2, ph2 * 0.98, pw2 - 30, P.boxInk, { spacing: 0.04 });
  // THE REC LAMP (top centre): dark until 571, FLASHES ON 572
  const rec = cl(I.rec), lw2 = r * 1.1, lh = r * 0.5, lx = -lw2 / 2, ly = -r * 0.74;
  if (rec > 0.02) {
    const halo = g.createRadialGradient(0, ly + lh / 2, 10, 0, ly + lh / 2, lw2 * 0.8);
    halo.addColorStop(0, `rgba(255,70,60,${(0.55 * rec).toFixed(3)})`); halo.addColorStop(1, "rgba(255,40,40,0)");
    g.fillStyle = halo; g.fillRect(-ri, -ri, 2 * ri, 2 * ri);
  }
  g.fillStyle = P.recBox; rr(g, lx - 14, ly - 14, lw2 + 28, lh + 28, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = ink; g.stroke();
  const glass = g.createRadialGradient(-lw2 * 0.1, ly + lh * 0.35, 10, 0, ly + lh / 2, lw2 * 0.6);
  const hot = rec > 0.02;
  glass.addColorStop(0, hot ? "#ffb0a0" : "#6a2a36"); glass.addColorStop(0.5, hot ? P.recOn : P.recOff); glass.addColorStop(1, hot ? "#c81818" : "#341018");
  g.save(); g.globalAlpha = 1; g.fillStyle = glass; rr(g, lx, ly, lw2, lh, 20); g.fill(); g.restore();
  if (hot && rec < 1) { g.fillStyle = `rgba(74,26,38,${(1 - rec).toFixed(3)})`; rr(g, lx, ly, lw2, lh, 20); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.35)"; rr(g, lx + 16, ly + 8, lw2 - 32, lh * 0.18, 10); g.fill();
  g.beginPath(); g.arc(lx + lw2 * 0.13, ly + lh / 2, lh * 0.15, 0, TAU); g.fillStyle = P.recText; g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke();
  caps(g, "REC", lx + lw2 * 0.6, ly + lh / 2, lh * 1.2, lw2 * 0.68, P.recText, { stroke: 12, spacing: 0.04 });
  // the landing sparkles + a glint on the box (584-592)
  if (I.sparkle > 0) {
    const u = I.sparkle;
    for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i - 1.5) * 0.7, d = r * (0.25 + 0.3 * u); star4(g, Math.cos(a) * d, by - r * 0.05 + Math.sin(a) * d * 0.6, r * 0.09 * (1 - u) * cl(u * 5), "#ffffff", ink); }
    star4(g, bw * 0.3, by + bh * 0.3, r * 0.08 * Math.sin(u * Math.PI), "#ffe680", ink);
  }
  g.restore();
  g.restore();
};

export const Insert: React.FC = () => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  const live = f >= 566 && f < 594;
  useLayoutEffect(() => {
    const c = ref.current; if (!c) return;
    const g = c.getContext("2d"); if (!g) return;
    draw(g, f);
  }, [f]);
  if (!live) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <canvas ref={ref} width={W} height={H} style={{ width: "100%", height: "100%" }} />
    </AbsoluteFill>
  );
};
