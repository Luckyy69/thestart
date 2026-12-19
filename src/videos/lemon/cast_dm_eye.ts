// OWNER: agent c (cast). "Dreams" (copied from the past FINAL cast_ps_eye, from the bones FINAL cast_bn_eye; originally from the upside FINAL cast_ud_eye): THE CUTE CARTOON EYE with SIMPLE LIDS (BEAN, the bone buddy, the crew, the chiefs). Head-local units
// (the nb head: B_A = 114). A white almond-round eye, a big dark iris with two highlights (never a pin pupil, never veins, never bloodshot),
// a skin-coloured UPPER LID that slides DOWN continuously (0 open .. 1 shut: no pop between "a sliver" and "closed"), its edge inked with 3
// little LASHES at the outer corner (they swing from up-out to down-out as the lid closes), a lower lid that rises for a squint. Drawn OVER
// the nb head's own eyes (it fully covers them), so the head's brows / mouth / nose stay.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, thru, WHITE } from "./cast_kit";

export type EyeO = {
  /** upper lid 0 (open) .. 1 (shut) */ lid: number;
  /** lower lid 0 .. 1 (the squint) */ bot?: number;
  /** look -1..1 (x + = screen right, y + = down) */ look?: P2;
  /** 0..1 the shocked WIDE eye (bigger white, the brows go up with it) */ wide?: number;
  /** the side of the face: -1 = screen-left eye, +1 = screen-right (the lashes sit on the OUTER corner) */ sd: -1 | 1;
  /** a heavy lid (a thicker lid line + a crease) 0..1 */ heavy?: number;
  skin: string;
  /** iris colour */ iris?: string;
  /** 0..1 THE BLANK "BUFFERING" STARE (QA fix B1): a small pupil, a pale glassy iris, two big glints (cute, never creepy) */ glassy?: number;
};
export const EYE_RX = 26, EYE_RY = 30;
const IRIS = "#4a2a16", PUPIL = "#120a10";

/** the eye's half-size at wide w */
export const eyeSize = (w = 0): [number, number] => [EYE_RX * (1 + 0.16 * w), EYE_RY * (1 + 0.2 * w)];

export const cuteEye = (p: Pen, cx: number, cy: number, o: EyeO) => {
  const g = p.g, [rx, ry] = eyeSize(o.wide ?? 0), lid = Math.max(0, Math.min(1, o.lid)), bot = Math.max(0, Math.min(1, o.bot ?? 0));
  const lk = o.look ?? [0, 0], sd = o.sd, hv = o.heavy ?? 0;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  const ell = () => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); };
  // the lid edge: y at the ends (on the ellipse) + a downward sag in the middle
  const yl = cy - ry + 1.78 * ry * lid, sag = ry * (0.08 + 0.22 * lid);
  const wl = rx * Math.sqrt(Math.max(0, 1 - ((yl - cy) / ry) ** 2));
  const lidPts = thru([cx - wl - 2, yl], [cx, yl + sag], [cx + wl + 2, yl], 14);
  const yb = cy + ry - 1.25 * ry * bot, wb = rx * Math.sqrt(Math.max(0, 1 - ((yb - cy) / ry) ** 2)), bsag = ry * 0.16;
  const botPts = thru([cx - wb - 2, yb], [cx, yb - bsag], [cx + wb + 2, yb], 12);
  // 1 the white + the iris (clipped to the eye)
  g.save(); ell(); g.clip();
  g.fillStyle = WHITE; g.fillRect(cx - rx - 2, cy - ry - 2, 2 * rx + 4, 2 * ry + 4);
  const R = rx * (0.66 - 0.06 * (o.wide ?? 0)), ix = cx + lk[0] * (rx - R) * 0.75, iy = cy + 2 + lk[1] * (ry - R) * 0.6;
  const gl = Math.max(0, Math.min(1, o.glassy ?? 0));
  g.fillStyle = o.iris ?? IRIS; g.beginPath(); g.arc(ix, iy, R, 0, Math.PI * 2); g.fill();
  if (gl > 0.01) { g.fillStyle = rgba("#9ab8d8", 0.75 * gl); g.beginPath(); g.arc(ix, iy, R, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = PUPIL; g.beginPath(); g.arc(ix, iy, R * (0.62 - 0.3 * gl), 0, Math.PI * 2); g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.arc(ix - R * 0.36, iy - R * 0.38, R * (0.3 + 0.12 * gl), 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(ix + R * 0.34, iy + R * 0.3, R * (0.13 + 0.1 * gl), 0, Math.PI * 2); g.fill();
  if (gl > 0.01) { g.strokeStyle = rgba(WHITE, 0.8 * gl); g.lineWidth = 3; g.beginPath(); g.arc(ix, iy, R * 0.82, Math.PI * 0.15, Math.PI * 0.55); g.stroke(); }
  // 2 the upper lid (skin) above the lid edge, the lower lid below its edge
  const lidSkin = rgba(o.skin, 1);
  if (lid > 0.003) {
    g.fillStyle = lidSkin; g.beginPath(); g.moveTo(cx - rx - 4, cy - ry - 4); g.lineTo(cx + rx + 4, cy - ry - 4); g.lineTo(cx + rx + 4, yl);
    for (let i = lidPts.length - 1; i >= 0; i--) g.lineTo(lidPts[i][0], lidPts[i][1]);
    g.lineTo(cx - rx - 4, yl); g.closePath(); g.fill();
    // a soft shade under the lid edge on the eyeball
    g.strokeStyle = rgba("#7a4a4a", 0.18); g.lineWidth = 6; g.beginPath(); lidPts.forEach(([x, y], i) => (i ? g.lineTo(x, y + 4) : g.moveTo(x, y + 4))); g.stroke();
  }
  if (bot > 0.003) {
    g.fillStyle = lidSkin; g.beginPath(); g.moveTo(cx - rx - 4, cy + ry + 4); g.lineTo(cx + rx + 4, cy + ry + 4); g.lineTo(cx + rx + 4, yb);
    for (let i = botPts.length - 1; i >= 0; i--) g.lineTo(botPts[i][0], botPts[i][1]);
    g.lineTo(cx - rx - 4, yb); g.closePath(); g.fill();
  }
  if (lid > 0.86) { // nearly shut: the last sliver under the lid edge fills with skin (no white crescent at the shut eye)
    g.save(); g.globalAlpha *= Math.min(1, (lid - 0.86) / 0.12);
    g.fillStyle = lidSkin; g.beginPath(); lidPts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineTo(cx + rx + 4, cy + ry + 4); g.lineTo(cx - rx - 4, cy + ry + 4); g.closePath(); g.fill();
    g.restore();
  }
  g.restore();
  // 3 the ink: the eye outline (full below the lid edge, a soft crease above it), the lid edge, the lower-lid edge, the lashes
  const shutK = Math.max(0, Math.min(1, (lid - 0.7) / 0.22));
  g.save(); g.beginPath(); g.moveTo(cx - rx - 8, yl); lidPts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(cx + rx + 8, yl);
  // (stop at the lower-lid edge too: the eye outline under the lower lid read as a 2nd rim = GLASSES)
  if (bot > 0.003) { g.lineTo(cx + rx + 8, yb); for (let i = botPts.length - 1; i >= 0; i--) g.lineTo(botPts[i][0], botPts[i][1]); g.lineTo(cx - rx - 8, yb); }
  else { g.lineTo(cx + rx + 8, cy + ry + 8); g.lineTo(cx - rx - 8, cy + ry + 8); }
  g.closePath(); g.clip();
  g.strokeStyle = rgba(INK, 1 - shutK); g.lineWidth = 4.6; ell(); g.stroke();
  g.restore();
  if (lid > 0.003) {
    g.save(); g.beginPath(); g.moveTo(cx - rx - 8, cy - ry - 8); g.lineTo(cx + rx + 8, cy - ry - 8); g.lineTo(cx + rx + 8, yl); for (let i = lidPts.length - 1; i >= 0; i--) g.lineTo(lidPts[i][0], lidPts[i][1]); g.lineTo(cx - rx - 8, yl); g.closePath(); g.clip();
    // (no ghost outline above the lid: it read as a pair of GLASSES)
    g.restore();
  } else {
    g.save();
    if (bot > 0.003) { g.beginPath(); g.moveTo(cx - rx - 8, cy - ry - 8); g.lineTo(cx + rx + 8, cy - ry - 8); g.lineTo(cx + rx + 8, yb); for (let i = botPts.length - 1; i >= 0; i--) g.lineTo(botPts[i][0], botPts[i][1]); g.lineTo(cx - rx - 8, yb); g.closePath(); g.clip(); }
    g.strokeStyle = INK; g.lineWidth = 4.6; ell(); g.stroke(); g.restore();
  }
  if (lid > 0.003) { g.strokeStyle = INK; g.lineWidth = 5.2 + 2.4 * hv + 1.2 * shutK; g.beginPath(); lidPts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  if (bot > 0.003) { g.strokeStyle = INK; g.lineWidth = 4.2; g.beginPath(); botPts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  if (hv > 0.01 && lid > 0.15 && shutK < 0.99) { // the heavy lid's crease (a soft arc above the lid edge)
    g.strokeStyle = rgba(INK, 0.4 * hv * (1 - shutK)); g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy - ry * 0.05, rx * 0.8, ry * 0.85, 0, Math.PI * 1.3, Math.PI * 1.7); g.stroke();
  }
  // the LASHES: 3 short blunt ticks at the OUTER end of the lid edge (or of the open eye's top): up-out when open, down-out when shut
  const end: P2 = lid > 0.003 ? [cx + sd * (wl + 1), yl] : [cx + sd * rx * 0.86, cy - ry * 0.5];
  const base = lid > 0.003 ? -0.9 + 1.55 * lid : -0.9;   // rad from the horizontal outward (- = up)
  for (let k = 0; k < 3; k++) {
    const a = base - 0.32 + k * 0.3, L = 10 - k * 1.5, x0 = end[0] - sd * k * 5.5, y0 = end[1] + (lid > 0.003 ? (k * 5.5 * (sag / Math.max(1, wl))) : k * 4);
    g.strokeStyle = INK; g.lineWidth = 3.8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + sd * Math.cos(a) * L, y0 + Math.sin(a) * L); g.stroke();
  }
  g.restore();
};
