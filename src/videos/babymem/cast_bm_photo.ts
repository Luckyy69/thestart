// OWNER: agent c (cast). THE BABY POLAROIDS held by BEAN + the shrug row (and photo-baby waving in the meme). A white instant-photo frame
// (thick BLANK bottom margin: no writing) with a square picture: baby BEAN (or a row bean's own baby: variant v) SITTING on a mint playmat in
// his FULL long-sleeved ROMPER (covered legs + feet, a duck patch), a single hair curl, big cute eyes, a tiny red nose, rosy cheeks, his
// mitten hands at his CHEST (THE BABY RULES). In the meme (wave 0..1) photo-baby WAVES: his right arm (screen-left) up at SHOULDER height, a
// round mitten hand swinging (no fingers: a mitten). turn 0.6 .. 1: how flat the photo faces the lens (0.6 = a 3/4 turn: the frame
// narrows + its far edge shades). Pure Canvas2D, centred on (cx, cy), w px wide (the frame is 1.2 w tall).
import { BM_PAL } from "./story";

const INK = BM_PAL.ink;
type Var = { romper: string; romperDk: string; hair: string; bg: string; bgDk: string; skin: string };
const VARS: Var[] = [
  { romper: BM_PAL.romper, romperDk: BM_PAL.romperDk, hair: BM_PAL.curl, bg: BM_PAL.photoBg, bgDk: BM_PAL.photoBgDk, skin: BM_PAL.skin },
  { romper: "#ffc0d8", romperDk: "#e890b0", hair: "#2a1a14", bg: "#fff0b0", bgDk: "#f0d080", skin: "#e8b48a" },
  { romper: "#c0d0ff", romperDk: "#8aa0e8", hair: "#c8783a", bg: "#ffd8c8", bgDk: "#f0b098", skin: "#ffd9b8" },
  { romper: "#fff0a0", romperDk: "#e8c860", hair: "#e8c86a", bg: "#d8f0c8", bgDk: "#a8d898", skin: "#c88a62" },
];
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill();
  if (lw > 0) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};

/** the picture: baby sitting, centred in a square of side ps at (x0, y0) */
const drawPhotoBaby = (g: CanvasRenderingContext2D, x0: number, y0: number, ps: number, v: Var, wave: number, wavePh: number) => {
  const u = ps / 100, lw = Math.max(1.2, 1.6 * u);
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  // the backdrop: a soft wall + the mint playmat floor
  const gr = g.createLinearGradient(0, y0, 0, y0 + ps); gr.addColorStop(0, v.bg); gr.addColorStop(1, v.bgDk);
  g.fillStyle = gr; g.fillRect(x0, y0, ps, ps);
  g.fillStyle = BM_PAL.mat; g.fillRect(x0, y0 + ps * 0.78, ps, ps * 0.22);
  g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x0 + ps * (0.15 + 0.35 * i), y0 + ps * 0.9, 2.4 * u, 0, Math.PI * 2); g.fill(); }
  const cx = x0 + ps * 0.5;
  // the legs (in the romper, feet covered), forward
  for (const sd of [-1, 1]) ell(g, cx + sd * 15 * u, y0 + 87 * u, 11 * u, 8 * u, v.romper, lw);
  // the body (romper) + the duck patch
  ell(g, cx, y0 + 72 * u, 22 * u, 20 * u, v.romper, lw);
  ell(g, cx + 6 * u, y0 + 74 * u, 5.5 * u, 4.5 * u, BM_PAL.duckPatch, Math.max(1, lw * 0.6));
  ell(g, cx + 10 * u, y0 + 70 * u, 3.5 * u, 3.2 * u, BM_PAL.duckPatch, Math.max(1, lw * 0.6));
  // the arms: the left (screen-right) mitten at his chest; the right (screen-left) at his chest or WAVING at shoulder height
  const sleeve = (sx: number, sy: number, hx: number, hy: number) => {
    g.strokeStyle = INK; g.lineWidth = 9.5 * u + 2 * lw; g.beginPath(); g.moveTo(sx, sy); g.lineTo(hx, hy); g.stroke();
    g.strokeStyle = v.romper; g.lineWidth = 9.5 * u; g.beginPath(); g.moveTo(sx, sy); g.lineTo(hx, hy); g.stroke();
    ell(g, hx, hy, 5.2 * u, 5 * u, v.skin, lw);
  };
  sleeve(cx + 16 * u, y0 + 62 * u, cx + 8 * u, y0 + 66 * u);
  const wk = Math.max(0, Math.min(1, wave)), sw = wk * Math.sin(wavePh * 0.55) * 0.45;
  const ax = -17 + (-12) * wk, ay = 66 - 24 * wk;
  const hx = cx + (ax + 7 * Math.sin(sw) * wk) * u, hy = y0 + (ay - 2 * Math.abs(Math.sin(sw)) * wk) * u;
  sleeve(cx - 16 * u, y0 + 62 * u, hx, hy);
  if (wk > 0.3) { g.strokeStyle = INK; g.lineWidth = lw; for (const k of [-1, 1]) { g.beginPath(); g.arc(hx, hy, 9 * u, -Math.PI / 2 + k * 0.5 - 0.25, -Math.PI / 2 + k * 0.5 + 0.25); g.globalAlpha = wk * 0.8; g.stroke(); } g.globalAlpha = 1; }
  // the head
  const hcx = cx, hcy = y0 + 38 * u, R = 21 * u;
  ell(g, hcx, hcy, R, R * 0.96, v.skin, lw);
  for (const sd of [-1, 1]) ell(g, hcx + sd * 12 * u, hcy + 7 * u, 4.5 * u, 2.8 * u, "rgba(255,120,120,0.45)");
  // the hair curl
  g.strokeStyle = INK; g.lineWidth = 4.2 * u + 1.6 * lw; g.beginPath(); g.arc(hcx + 2 * u, hcy - R - 2 * u, 4.5 * u, Math.PI * 0.9, Math.PI * 2.6); g.stroke();
  g.strokeStyle = v.hair; g.lineWidth = 4.2 * u; g.beginPath(); g.arc(hcx + 2 * u, hcy - R - 2 * u, 4.5 * u, Math.PI * 0.9, Math.PI * 2.6); g.stroke();
  // big cute eyes (dark ovals + two highlights), a tiny red nose, a happy open smile (dark plum, no tongue)
  for (const sd of [-1, 1]) {
    ell(g, hcx + sd * 8 * u, hcy - 1 * u, 3.8 * u, 4.8 * u, "#2a1a20");
    ell(g, hcx + sd * 8 * u - 1.2 * u, hcy - 2.6 * u, 1.4 * u, 1.4 * u, "#ffffff");
  }
  ell(g, hcx, hcy + 5 * u, 2.8 * u, 2.4 * u, "#ff5a4a", Math.max(1, lw * 0.6));
  g.beginPath(); g.moveTo(hcx - 6 * u, hcy + 9.5 * u); g.quadraticCurveTo(hcx, hcy + 17 * u, hcx + 6 * u, hcy + 9.5 * u); g.closePath();
  g.fillStyle = BM_PAL.mouthDk; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.restore();
};

/** THE BABY POLAROID: centred on (cx, cy), w px wide; turn 0.6..1; wave 0..1 (photo-baby waves), wavePh frames; v = the baby variant (0 =
 *  baby BEAN, 1..3 = the shrug row's babies) */
export const drawBabyPhoto = (g: CanvasRenderingContext2D, cx: number, cy: number, w: number, turn = 1, wave = 0, wavePh = 0, v = 0) => {
  const t = Math.max(0, Math.min(1, (turn - 0.6) / 0.4)), sx = 0.74 + 0.26 * t, sk = 0.07 * (1 - t);
  const h = w * 1.2, m = w * 0.075, ps = w - 2 * m;
  g.save(); g.translate(cx, cy); g.transform(sx, sk, 0, 1, 0, 0);
  // a soft drop shadow, the frame, the picture, the far-edge shade (the 3/4 turn), a glossy sheen
  g.fillStyle = "rgba(40,20,40,0.18)"; rr(g, -w / 2 + w * 0.03, -h / 2 + w * 0.04, w, h, w * 0.035); g.fill();
  rr(g, -w / 2, -h / 2, w, h, w * 0.035); g.fillStyle = BM_PAL.polaroid; g.fill();
  g.save(); g.clip();
  g.fillStyle = BM_PAL.polaroidDk; g.fillRect(-w / 2, h / 2 - m * 0.8, w, m);
  g.restore();
  g.lineWidth = Math.max(2, w * 0.03); g.strokeStyle = INK; rr(g, -w / 2, -h / 2, w, h, w * 0.035); g.stroke();
  g.save(); g.beginPath(); g.rect(-ps / 2, -h / 2 + m, ps, ps); g.clip();
  drawPhotoBaby(g, -ps / 2, -h / 2 + m, ps, VARS[v % VARS.length], wave, wavePh);
  const sh = g.createLinearGradient(-ps / 2, 0, ps / 2, 0); sh.addColorStop(0, "rgba(255,255,255,0.16)"); sh.addColorStop(0.5, "rgba(255,255,255,0)"); sh.addColorStop(1, `rgba(40,30,60,${0.18 * (1 - t)})`);
  g.fillStyle = sh; g.fillRect(-ps / 2, -h / 2 + m, ps, ps);
  g.restore();
  g.lineWidth = Math.max(1.5, w * 0.016); g.strokeStyle = INK; g.strokeRect(-ps / 2, -h / 2 + m, ps, ps);
  g.restore();
};
