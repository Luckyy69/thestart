// OWNER: agent a (sets). INSIDE THE EYE: painted textures for sets_eye.ts:
//   irisTex     the IRIS wall's front (fx_eye drawIrisFace with the pupil cut out: THE same picture as fx's EYEPORT card)
//   scleraTex   the white of the eye round it (faint warm veins toward the rim)
//   picGoldTex  shot 2's projected PICTURE on the retina: the golden hillside as BEAN sees it (sky, low sun, hills, a tree,
//               the meadow), soft and bright (a projection), kept light in the middle so the ghosts' shadows read
//   picNoonTex  shot 5's picture: the plain deep-blue noon sky (a white sun glow, two small clouds low)
//   silAtlas    the ghosts' shadow silhouettes: cast_ghost drawGhostSil(kind, pose) for 5 kinds x 4 poses, soft-edged
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { drawIrisFace } from "./fx_eye";
import { drawGhostSil, GhostPose } from "./cast_ghost";
import { GHOSTS } from "./story";

const TAU = Math.PI * 2;
export const irisTex = () => {
  const t = ctex("flEyeIrisWall", 2048, 2048, (g) => { g.clearRect(0, 0, 2048, 2048); drawIrisFace(g, 1024, 1024, 1000, { hole: true }); });   // (fixA #11) the catch-light is sets_eye's own fading overlay
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; t.needsUpdate = true;
  return t;
};
/** the sclera disc: 1024 px across = 2 * sclR (the iris covers the middle) */
export const scleraTex = (irisK: number) => ctex("flEyeSclera", 1024, 1024, (g, r) => {
  const c = 512;
  const gr = g.createRadialGradient(c, c, c * irisK, c, c, c);
  gr.addColorStop(0, "#fff6f2"); gr.addColorStop(0.45, "#fbefea"); gr.addColorStop(0.85, "#f4d8d2"); gr.addColorStop(1, "#ecc4bc");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  // a soft grey-blue limbal shadow ring just outside the iris
  const lg = g.createRadialGradient(c, c, c * irisK * 0.98, c, c, c * irisK * 1.25);
  lg.addColorStop(0, "rgba(120,110,140,0.35)"); lg.addColorStop(1, "rgba(120,110,140,0)");
  g.fillStyle = lg; g.fillRect(0, 0, 1024, 1024);
  // a few thin, wiggly veins creeping in from the rim (never near the iris)
  g.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    let a = r() * TAU, rad = c * (0.98 - 0.02 * r()), w = 2.6;
    g.strokeStyle = `rgba(${200 + 30 * r()},${70 + 30 * r()},${80 + 20 * r()},0.55)`;
    g.beginPath(); g.moveTo(c + Math.cos(a) * rad, c + Math.sin(a) * rad);
    const stop = c * (irisK + 0.22 + 0.25 * r());
    while (rad > stop) { rad -= 10; a += (r() - 0.5) * 0.06; g.lineTo(c + Math.cos(a) * rad, c + Math.sin(a) * rad); }
    g.lineWidth = w; g.stroke();
  }
});

/** a soft ink-outlined painted landscape: shot 2's golden picture (2048 square; the picture disc fills it) */
export const picGoldTex = () => ctex("flEyePicGold", 2048, 2048, (g, r) => {
  const S = 2048;
  // sky: warm gold at the horizon -> peach -> soft lilac-blue at the top
  const sk = g.createLinearGradient(0, 0, 0, S * 0.7);
  sk.addColorStop(0, "#b9b8ea"); sk.addColorStop(0.35, "#f6c4b6"); sk.addColorStop(0.75, "#ffd89a"); sk.addColorStop(1, "#ffe8b0");
  g.fillStyle = sk; g.fillRect(0, 0, S, S);
  // the low sun glow (left, near the horizon)
  const sx = S * 0.24, sy = S * 0.6;
  let gr = g.createRadialGradient(sx, sy, 0, sx, sy, S * 0.45);
  gr.addColorStop(0, "rgba(255,250,215,1)"); gr.addColorStop(0.12, "rgba(255,236,170,0.9)"); gr.addColorStop(0.45, "rgba(255,210,140,0.35)"); gr.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, S * 0.045, 0, TAU); g.fill();
  // soft golden clouds
  const cloud = (x: number, y: number, w: number) => {
    for (let k = 0; k < 6; k++) { const cx = x + (k - 2.5) * w * 0.16, cy = y - Math.sin((k / 5) * Math.PI) * w * 0.1; const cr = w * (0.1 + 0.06 * Math.sin(k * 2.1 + 1)); const cg = g.createRadialGradient(cx, cy - cr * 0.3, 0, cx, cy, cr); cg.addColorStop(0, "rgba(255,236,206,0.95)"); cg.addColorStop(0.7, "rgba(250,196,170,0.8)"); cg.addColorStop(1, "rgba(250,196,170,0)"); g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, cr, 0, TAU); g.fill(); }
  };
  cloud(S * 0.68, S * 0.3, S * 0.42); cloud(S * 0.3, S * 0.2, S * 0.3); cloud(S * 0.86, S * 0.52, S * 0.22);
  // hills: far lilac, mid blue-green, near warm green (ink lines on top)
  const hill = (y0: number, amp: number, f: number, ph: number, fill: string, lw: number) => {
    g.beginPath(); g.moveTo(0, S);
    for (let x = 0; x <= S; x += 8) g.lineTo(x, y0 - amp * (0.6 * Math.sin((x / S) * f + ph) + 0.4 * Math.sin((x / S) * f * 2.3 + ph * 1.7)));
    g.lineTo(S, S); g.closePath(); g.fillStyle = fill; g.fill();
    g.strokeStyle = "rgba(40,24,40,0.85)"; g.lineWidth = lw; g.beginPath();
    for (let x = 0; x <= S; x += 8) { const y = y0 - amp * (0.6 * Math.sin((x / S) * f + ph) + 0.4 * Math.sin((x / S) * f * 2.3 + ph * 1.7)); if (x) g.lineTo(x, y); else g.moveTo(x, y); }
    g.stroke();
  };
  hill(S * 0.66, S * 0.035, 7, 0.4, "#b4a6d8", 6);
  hill(S * 0.72, S * 0.04, 5, 2.1, "#8fbf8a", 8);
  // a few distant fields + a tiny village (warm roofs) on the mid hill
  for (let i = 0; i < 14; i++) { const x = S * (0.08 + 0.84 * r()), y = S * (0.73 + 0.04 * r()); g.fillStyle = ["#e8c860", "#a8d070", "#d8a868", "#c0b0e0"][i % 4]; g.globalAlpha = 0.7; g.beginPath(); g.ellipse(x, y, S * 0.05, S * 0.012, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  for (let i = 0; i < 6; i++) { const x = S * (0.6 + 0.03 * i), y = S * 0.735; g.fillStyle = "#f2e4c8"; g.fillRect(x, y - 18, 34, 22); g.fillStyle = "#d8604a"; g.beginPath(); g.moveTo(x - 4, y - 18); g.lineTo(x + 17, y - 34); g.lineTo(x + 38, y - 18); g.closePath(); g.fill(); }
  hill(S * 0.82, S * 0.03, 3.4, 4.0, "#7cc45a", 10);
  // the near meadow: lighter, sunlit, a scatter of daisies + buttercups
  gr = g.createLinearGradient(0, S * 0.8, 0, S);
  gr.addColorStop(0, "rgba(255,236,150,0.0)"); gr.addColorStop(1, "rgba(255,236,150,0.35)");
  g.fillStyle = gr; g.fillRect(0, S * 0.78, S, S * 0.22);
  for (let i = 0; i < 160; i++) { const x = S * r(), y = S * (0.84 + 0.16 * r()), s = 5 + 9 * r() * ((y / S - 0.8) * 5); g.fillStyle = r() < 0.55 ? "#fffdf2" : "#ffd23a"; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  // the round shade tree on the left (ink-outlined)
  const tx = S * 0.17, ty = S * 0.6;
  g.fillStyle = "#7a5232"; g.fillRect(tx - 22, ty, 44, S * 0.2);
  g.strokeStyle = "rgba(40,24,40,0.9)"; g.lineWidth = 9; g.strokeRect(tx - 22, ty, 44, S * 0.2);
  for (const [dx, dy, rr, c] of [[0, -40, 170, "#4f9a3c"], [-120, 20, 120, "#5aa842"], [120, 10, 130, "#4a9238"], [-40, -170, 120, "#62b048"], [70, -120, 110, "#56a440"]] as [number, number, number, string][]) {
    g.fillStyle = c; g.beginPath(); g.arc(tx + dx, ty + dy, rr, 0, TAU); g.fill(); g.lineWidth = 9; g.stroke();
  }
  // two birds
  g.strokeStyle = "rgba(60,40,60,0.85)"; g.lineWidth = 8; g.lineCap = "round";
  for (const [bx, by, bs] of [[S * 0.55, S * 0.4, 36], [S * 0.62, S * 0.36, 26]] as [number, number, number][]) { g.beginPath(); g.moveTo(bx - bs, by); g.quadraticCurveTo(bx - bs * 0.4, by - bs * 0.6, bx, by); g.quadraticCurveTo(bx + bs * 0.4, by - bs * 0.6, bx + bs, by); g.stroke(); }
});
/** shot 5's picture: the clear deep-blue noon sky */
export const picNoonTex = () => ctex("flEyePicNoon", 1024, 1024, (g) => {
  const S = 1024;
  const sk = g.createLinearGradient(0, 0, 0, S);
  sk.addColorStop(0, "#1a5ed8"); sk.addColorStop(0.6, "#3a8af0"); sk.addColorStop(1, "#8cc8ff");
  g.fillStyle = sk; g.fillRect(0, 0, S, S);
  const gr = g.createRadialGradient(S * 0.82, S * 0.16, 0, S * 0.82, S * 0.16, S * 0.4);
  gr.addColorStop(0, "rgba(255,255,250,0.95)"); gr.addColorStop(0.2, "rgba(220,240,255,0.5)"); gr.addColorStop(1, "rgba(200,230,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  for (const [x, y, w] of [[0.2, 0.9, 0.22], [0.7, 0.94, 0.16]]) for (let k = 0; k < 5; k++) { const cx = S * (x + (k - 2) * w * 0.18), cy = S * (y - Math.sin((k / 4) * Math.PI) * 0.03), cr = S * w * 0.16; g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(cx, cy, cr, 0, TAU); g.fill(); }
});

/** the shadow atlas: 4 poses (rows) x 5 kinds (columns), cells of C px; each cell = drawGhostSil's square (the 600 x 1000
 *  card centred: the body centre at (0.5, 0.6) of the cell). White = shadow, soft-edged. */
export const SIL_POSES: GhostPose[] = ["drift", "wave", "watch", "puppet"];
export const SIL_C = 384;
export const silAtlas = () => {
  const t = ctex("flEyeGhostSil", SIL_C * 5, SIL_C * 4, (g) => {
    g.fillStyle = "#000"; g.fillRect(0, 0, SIL_C * 5, SIL_C * 4);
    const tmp = document.createElement("canvas"); tmp.width = SIL_C; tmp.height = SIL_C;
    const tg = tmp.getContext("2d")!;
    SIL_POSES.forEach((pose, row) => GHOSTS.forEach((G, col) => {
      tg.clearRect(0, 0, SIL_C, SIL_C);
      tg.save(); drawGhostSil(tg, G.kind, pose, SIL_C); tg.restore();
      // black ink -> white mask
      tg.globalCompositeOperation = "source-in"; tg.fillStyle = "#fff"; tg.fillRect(0, 0, SIL_C, SIL_C); tg.globalCompositeOperation = "source-over";
      g.save(); g.beginPath(); g.rect(col * SIL_C + 2, row * SIL_C + 2, SIL_C - 4, SIL_C - 4); g.clip();
      g.filter = "blur(3px)"; g.drawImage(tmp, col * SIL_C, row * SIL_C); g.restore();
    }));
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  return t;
};
