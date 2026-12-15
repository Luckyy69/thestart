// OWNER: agent b (interior). The painted Canvas2D textures of "Blink Blackout"'s gag machines: THE DAY CLOCK face (dynamic: the 10 % wedge
// -> the night sky + moon + stars), THE CINEMA SCREEN content (his promenade view, the hand-mirror view + its oval mask), the plates ("10%",
// "EDITING ROOM", "DELETED", "NO BLINKS": glyph.ts drawPlate / drawStamp), the projector reels, the film frames. Static ones are cached by key
// (ctex); dynamic ones (DynTex) redraw only when their quantised key changes. Words drawn: ONLY "10%", "EDITING ROOM", "DELETED", "NO BLINKS".
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { BL_PAL } from "./story";
import { drawPlate, drawStamp, drawMoon, drawSparkle, drawFilmStrip } from "./glyph";

type G = CanvasRenderingContext2D;
const INK = BL_PAL.ink;
const TAU = Math.PI * 2;
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
const mixHex = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k))).getHexString();

/** a plain painted (two-tone Lambert) material, cached per colour */
const LM = new Map<string, THREE.MeshLambertMaterial>();
export const plainMat = (c: string) => { let m = LM.get(c); if (!m) { m = twoTone(new THREE.MeshLambertMaterial({ color: c })); LM.set(c, m); } return m; };
/** a canvas texture that redraws only when its key changes */
export class DynTex {
  cv: HTMLCanvasElement; g: G; tex: THREE.CanvasTexture; private key = "";
  constructor(public w: number, public h: number) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h; this.g = this.cv.getContext("2d")!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; clampTex(this.tex);
  }
  draw(key: string, fn: (g: G) => void) {
    if (key === this.key) return;
    this.key = key; this.g.clearRect(0, 0, this.w, this.h); fn(this.g); this.tex.needsUpdate = true;
  }
}

// ======================================== THE DAY CLOCK ========================================
export const CLOCK_PX = 1024;
/** the day-clock face (a CircleGeometry's UVs = the square canvas): cream face, 24 tick dots, a smiling sun icon, THE WEDGE (slice of the
 *  circle, clockwise from 12) navy -> a NIGHT SKY with a moon + stars (night 0..1, tw 0..1 twinkle), a thick ink rim */
export const drawClockFace = (g: G, slice: number, night: number, tw: number) => {
  const c = CLOCK_PX / 2, R = c - 30;
  // the face
  const gr = g.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.1, c, c, R);
  gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, mixHex(BL_PAL.clockFace, "#e8d2a8", 0.6));
  g.beginPath(); g.arc(c, c, R, 0, TAU); g.fillStyle = gr; g.fill();
  // 24 tick dots (no numbers); the 4 quarter dots a touch bigger
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU - Math.PI / 2, q = R * 0.87, r = i % 6 === 0 ? 15 : 8;
    g.beginPath(); g.arc(c + Math.cos(a) * q, c + Math.sin(a) * q, r, 0, TAU); g.fillStyle = mixHex(INK, BL_PAL.clockFace, 0.25); g.fill();
  }
  // the little smiling SUN (the day part): left of centre
  const sx = c - R * 0.5, sy = c - R * 0.12, sr = R * 0.15;
  g.save(); g.strokeStyle = BL_PAL.burstEdge; g.lineWidth = 14; g.lineCap = "round";
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; g.beginPath(); g.moveTo(sx + Math.cos(a) * sr * 1.3, sy + Math.sin(a) * sr * 1.3); g.lineTo(sx + Math.cos(a) * sr * 1.65, sy + Math.sin(a) * sr * 1.65); g.stroke(); }
  g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fillStyle = BL_PAL.clockSun; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(sx - sr * 0.35, sy - sr * 0.15, 8, 0, TAU); g.arc(sx + sr * 0.35, sy - sr * 0.15, 8, 0, TAU); g.fill();
  g.lineWidth = 7; g.beginPath(); g.arc(sx, sy + sr * 0.05, sr * 0.45, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
  g.restore();
  // THE WEDGE
  if (slice > 0.0005) {
    const a0 = -Math.PI / 2, a1 = a0 + slice * TAU;
    g.save();
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, R, a0, a1); g.closePath();
    const navy = mixHex(BL_PAL.wedge, BL_PAL.night, night);
    g.fillStyle = navy; g.fill();
    if (night > 0.01) {
      g.clip();
      const ng = g.createRadialGradient(c, c, R * 0.1, c, c, R);
      ng.addColorStop(0, mixHex(BL_PAL.night, "#2a3c8a", 0.6)); ng.addColorStop(1, BL_PAL.night);
      g.globalAlpha = night; g.fillStyle = ng; g.fillRect(0, 0, CLOCK_PX, CLOCK_PX); g.globalAlpha = 1;
      const am = a0 + slice * TAU * 0.5;
      // the stars (twinkle: each its own phase)
      const stars: [number, number, number][] = [[0.88, -0.32, 20], [0.4, 0.3, 16], [0.84, 0.3, 15], [0.3, -0.25, 13], [0.62, 0.38, 12]];
      stars.forEach(([q, da, r], i) => {
        const a = am + da * slice * TAU, k = night * (0.6 + 0.4 * Math.sin(tw * TAU + i * 1.7));
        drawSparkle(g, c + Math.cos(a) * R * q, c + Math.sin(a) * R * q, r * (0.85 + 0.25 * k), k, BL_PAL.star);
      });
      drawMoon(g, c + Math.cos(am) * R * 0.62, c + Math.sin(am) * R * 0.62, R * 0.13, night);
    }
    g.restore();
    // crisp ink edges of the wedge
    g.save(); g.strokeStyle = INK; g.lineWidth = 12; g.lineJoin = "round";
    g.beginPath(); g.moveTo(c + Math.cos(a0) * R, c + Math.sin(a0) * R); g.lineTo(c, c); g.lineTo(c + Math.cos(a1) * R, c + Math.sin(a1) * R); g.stroke(); g.restore();
  }
  // the centre pin + the thick ink rim
  g.beginPath(); g.arc(c, c, 18, 0, TAU); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(c, c, R, 0, TAU); g.lineWidth = 34; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(c, c, R - 30, 0, TAU); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,0.6)"; g.stroke();
};

// ======================================== PLATES (labels) ========================================
/** a plate texture (glyph drawPlate) on a transparent canvas; w x h px */
export const plateTex = (key: string, text: string, w: number, h: number, bg: string, fg: string, glow = 0) =>
  clampTex(ctex(`bl_plate_${key}`, w, h, (g) => { drawPlate(g, text, w / 2, h / 2, w - 12, h - 12, bg, fg, glow); }));
/** the "NO BLINKS" stamp (glyph drawStamp), transparent canvas */
export const stampTex = (w: number, h: number) => clampTex(ctex("bl_stamp_noblinks", w, h, (g) => { drawStamp(g, "NO BLINKS", w / 2, h / 2, w * 0.94, h * 0.72, -0.06); }));

// ======================================== THE CINEMA SCREEN ========================================
export const SCR_W = 1024, SCR_H = 752;
/** his view of the promenade at sunset: a soft painted view (the sea, the low sun, a beach hut, the railing; NO characters) */
export const promViewTex = () => clampTex(ctex("bl_scr_prom", SCR_W, SCR_H, (g) => {
  const W = SCR_W, H = SCR_H, hz = H * 0.56;
  const sky = g.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, BL_PAL.skyHigh); sky.addColorStop(0.55, "#f4a0a0"); sky.addColorStop(1, BL_PAL.skyLow);
  g.fillStyle = sky; g.fillRect(0, 0, W, hz + 2);
  // soft clouds
  g.fillStyle = "rgba(255,226,210,0.55)";
  for (const [x, y, s] of [[0.2, 0.18, 1], [0.32, 0.2, 0.7], [0.78, 0.12, 0.9]]) { for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(W * x + i * 34 * s, H * y + (i % 2) * 10, 60 * s, 22 * s, 0, 0, TAU); g.fill(); } }
  // THE LOW SUN + its halo
  const sx = W * 0.64, sy = hz - 34;
  const halo = g.createRadialGradient(sx, sy, 10, sx, sy, 230); halo.addColorStop(0, "rgba(255,250,220,0.95)"); halo.addColorStop(0.3, "rgba(255,210,140,0.55)"); halo.addColorStop(1, "rgba(255,180,120,0)");
  g.fillStyle = halo; g.fillRect(0, 0, W, hz);
  g.beginPath(); g.arc(sx, sy, 58, 0, TAU); g.fillStyle = "#fff4c0"; g.fill();
  // the far headland + a tiny lighthouse
  g.fillStyle = "#b98aa8"; g.beginPath(); g.moveTo(0, hz); g.quadraticCurveTo(W * 0.12, hz - 60, W * 0.3, hz - 18); g.lineTo(W * 0.34, hz); g.closePath(); g.fill();
  g.fillStyle = "#fff4f0"; g.fillRect(W * 0.17, hz - 98, 14, 50); g.fillStyle = BL_PAL.hutA; g.fillRect(W * 0.17, hz - 84, 14, 10);
  // the sea
  const sea = g.createLinearGradient(0, hz, 0, H); sea.addColorStop(0, "#58c8d0"); sea.addColorStop(1, BL_PAL.seaDk);
  g.fillStyle = sea; g.fillRect(0, hz, W, H - hz);
  g.fillStyle = "rgba(255,240,200,0.8)";
  for (let i = 0; i < 26; i++) { const y = hz + 8 + hs(i, 2) * 120, x = sx + (hs(i, 3) - 0.5) * (80 + (y - hz) * 2.2); g.fillRect(x - 14, y, 28 + hs(i, 4) * 26, 4); }
  // the beach hut on the left (coral stripes)
  const hx = W * 0.06, hy = H * 0.48, hw = 150, hh2 = 190;
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? "#fff4ec" : BL_PAL.hutA; g.fillRect(hx + (i * hw) / 5, hy, hw / 5 + 1, hh2); }
  g.fillStyle = "#e05a5a"; g.beginPath(); g.moveTo(hx - 16, hy + 4); g.lineTo(hx + hw / 2, hy - 64); g.lineTo(hx + hw + 16, hy + 4); g.closePath(); g.fill();
  g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineWidth = 5; g.strokeRect(hx, hy, hw, hh2);
  // the mint railing along the bottom + the paving
  g.fillStyle = BL_PAL.paving; g.fillRect(0, H * 0.86, W, H * 0.14);
  g.fillStyle = BL_PAL.rail;
  g.fillRect(0, H * 0.74, W, 12); g.fillRect(0, H * 0.8, W, 8);
  for (let x = 20; x < W; x += 92) g.fillRect(x, H * 0.74, 10, H * 0.12);
  // a soft projected-image vignette
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(60,30,40,0.25)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
}));
/** the mirror ellipse on the screen canvas (px): centre + radii (MIRROR_RX / MIRROR_RY over SCREEN_W / SCREEN_H) */
export const mirrorPx = (rx: number, ry: number, sw: number, sh: number) => ({ cx: SCR_W / 2, cy: SCR_H / 2, rx: (rx / sw) * SCR_W, ry: (ry / sh) * SCR_H, rim: (0.07 / sw) * SCR_W });
/** his view of the HAND MIRROR: the promenade (a touch softer) round a pink oval rim, a pale sky backdrop inside (the reflection is cast's) */
export const mirrorViewTex = (rx: number, ry: number, sw: number, sh: number) => clampTex(ctex("bl_scr_mirror", SCR_W, SCR_H, (g) => {
  const M = mirrorPx(rx, ry, sw, sh);
  g.drawImage(promViewTex().image as HTMLCanvasElement, 0, 0);
  g.fillStyle = "rgba(255,220,200,0.18)"; g.fillRect(0, 0, SCR_W, SCR_H);
  // inside: a soft pale sky (behind his reflection)
  g.save(); g.beginPath(); g.ellipse(M.cx, M.cy, M.rx, M.ry, 0, 0, TAU); g.clip();
  const bg = g.createLinearGradient(0, M.cy - M.ry, 0, M.cy + M.ry);
  bg.addColorStop(0, "#c8b8f0"); bg.addColorStop(0.55, "#ffd8c8"); bg.addColorStop(1, "#ffc89a");
  g.fillStyle = bg; g.fillRect(0, 0, SCR_W, SCR_H);
  const gl = g.createRadialGradient(M.cx + M.rx * 0.45, M.cy - M.ry * 0.5, 10, M.cx + M.rx * 0.45, M.cy - M.ry * 0.5, M.rx * 0.8);
  gl.addColorStop(0, "rgba(255,250,230,0.8)"); gl.addColorStop(1, "rgba(255,250,230,0)"); g.fillStyle = gl; g.fillRect(0, 0, SCR_W, SCR_H);
  g.restore();
  // THE PINK RIM (outside the oval: it lives on the mask plane, in front of the reflection)
  const r0 = M.rim;
  g.beginPath(); g.ellipse(M.cx, M.cy, M.rx + r0, M.ry + r0, 0, 0, TAU); g.ellipse(M.cx, M.cy, M.rx, M.ry, 0, 0, TAU, true);
  const pg = g.createLinearGradient(0, M.cy - M.ry, 0, M.cy + M.ry); pg.addColorStop(0, "#ffb0d8"); pg.addColorStop(1, "#e060a0");
  g.fillStyle = pg; g.fill("evenodd");
  g.lineWidth = 9; g.strokeStyle = INK;
  g.beginPath(); g.ellipse(M.cx, M.cy, M.rx + r0, M.ry + r0, 0, 0, TAU); g.stroke();
  g.beginPath(); g.ellipse(M.cx, M.cy, M.rx + 3, M.ry + 3, 0, 0, TAU); g.stroke();
  // the white plastic highlight (top-left)
  g.lineWidth = 10; g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.9)";
  g.beginPath(); g.ellipse(M.cx, M.cy, M.rx + r0 * 0.5, M.ry + r0 * 0.5, 0, Math.PI * 1.08, Math.PI * 1.38); g.stroke();
  g.beginPath(); g.ellipse(M.cx, M.cy, M.rx + r0 * 0.5, M.ry + r0 * 0.5, 0, Math.PI * 1.45, Math.PI * 1.5); g.stroke();
}));
/** the mask's alpha map: opaque outside the oval, a hole inside (green channel) */
export const mirrorMaskTex = (rx: number, ry: number, sw: number, sh: number) => {
  const t = ctex("bl_scr_mask", SCR_W, SCR_H, (g) => {
    const M = mirrorPx(rx, ry, sw, sh);
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, SCR_W, SCR_H);
    g.fillStyle = "#000000"; g.beginPath(); g.ellipse(M.cx, M.cy, M.rx, M.ry, 0, 0, TAU); g.fill();
  });
  t.colorSpace = THREE.NoColorSpace; return clampTex(t);
};
/** compose the screen: the promenade view -> the mirror view (mirror 0..1) + the diagonal SHINE (shine 0..1 at sweep position p 0..1) */
export const drawScreen = (g: G, mirror: number, shine: number, p: number, rx: number, ry: number, sw: number, sh: number) => {
  g.globalAlpha = 1; g.drawImage(promViewTex().image as HTMLCanvasElement, 0, 0);
  if (mirror > 0.001) { g.globalAlpha = Math.min(1, mirror); g.drawImage(mirrorViewTex(rx, ry, sw, sh).image as HTMLCanvasElement, 0, 0); g.globalAlpha = 1; }
  if (shine > 0.01) {
    g.save(); g.globalAlpha = shine * 0.75;
    const x = -SCR_W * 0.4 + p * SCR_W * 1.8;
    g.translate(x, SCR_H / 2); g.rotate(-0.5);
    const sg = g.createLinearGradient(-110, 0, 110, 0); sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(0.5, "rgba(255,255,255,0.95)"); sg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = sg; g.fillRect(-110, -SCR_H, 220, SCR_H * 2);
    g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(150, -SCR_H, 30, SCR_H * 2);
    g.restore();
  }
};

// ======================================== THE PROJECTOR + THE FILM ========================================
export const reelTex = () => clampTex(ctex("bl_reel", 512, 512, (g) => {
  g.fillStyle = BL_PAL.chrome; g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.fill();
  g.fillStyle = "#5a3a24"; g.beginPath(); g.arc(256, 256, 196, 0, TAU); g.fill();               // the film wound on (warm brown)
  g.strokeStyle = "rgba(255,220,160,0.25)"; g.lineWidth = 3; for (let r = 90; r < 196; r += 14) { g.beginPath(); g.arc(256, 256, r, 0, TAU); g.stroke(); }
  g.fillStyle = BL_PAL.chrome; g.beginPath(); g.arc(256, 256, 78, 0, TAU); g.fill();
  g.fillStyle = INK;
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; g.beginPath(); g.ellipse(256 + Math.cos(a) * 132, 256 + Math.sin(a) * 132, 50, 38, a, 0, TAU); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 243, 0, TAU); g.stroke();
  g.beginPath(); g.arc(256, 256, 22, 0, TAU); g.fill();
}));
/** the lamp-housing grille (the back cap, lit by the lamp: the warm emissive face) */
export const grilleTex = () => clampTex(ctex("bl_grille", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, "#fffbe8"); gr.addColorStop(0.6, "#ffd890"); gr.addColorStop(1, "#e89a40");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(90,50,20,0.75)"; g.lineWidth = 10; for (let y = 40; y < 230; y += 32) { g.beginPath(); g.moveTo(30, y); g.lineTo(226, y); g.stroke(); }
}));
/** one film frame (pale sunset frame or a NAVY blink frame), glyph drawFilmStrip with n = 1 */
export const frameTex = (dark: boolean) => clampTex(ctex(`bl_frame_${dark ? 1 : 0}`, 256, 240, (g) => { drawFilmStrip(g, 0, 0, 256, 240, 1, dark ? [0] : []); }));
