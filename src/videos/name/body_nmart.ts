// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Name Gone"'s gag machines + props (static ones cached by key via
// ctex; nothing here redraws per frame). Generic designs only: no brands, no logos. The ONLY words: "NOW SERVING", "YOU", "UNREAD",
// "SAVED" + a DRAWN check mark (never a font glyph: "SAVED ✓"), all spelled exactly and drawn BIG (each word fills its plate).
//   serveFaceTex   THE "NOW SERVING" sign face: a dark box, brass edge, AMBER "NOW SERVING" header, a recessed number window (left empty:
//                  the roll strip + "YOU" are separate cards inside it)
//   rollTex        the number window's rolling blur: soft amber bars (NO digits), tiles vertically (scrolled by texture offset)
//   youTex         "YOU" in big glowing amber caps (transparent: an additive card)
//   unreadTex      the cream "UNREAD" label plate (ink caps, two brass screws)
//   savedTex       THE "SAVED ✓" STAMP: a green rounded stamp, white caps + a drawn check, a white inner rule, a slightly worn print
//   ginghamTex / glassTex / doorTex / dustTex / webTex / spotDotTex / stripeTex / woodTex / cakeTex / labelBlankTex / starTex
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NM_PAL } from "./story";
import { clampT } from "./body_nmkit";

type G = CanvasRenderingContext2D;
export const INK = NM_PAL.ink;
export const FONT = "'Inter Display', 'Inter', 'DejaVu Sans', sans-serif";
const TAU = Math.PI * 2;
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.lineTo(x + w - k, y); g.quadraticCurveTo(x + w, y, x + w, y + k); g.lineTo(x + w, y + h - k);
  g.quadraticCurveTo(x + w, y + h, x + w - k, y + h); g.lineTo(x + k, y + h); g.quadraticCurveTo(x, y + h, x, y + h - k); g.lineTo(x, y + k);
  g.quadraticCurveTo(x, y, x + k, y); g.closePath();
};
/** bold caps fitted to maxW (squeezed horizontally if needed), centred on (x, baseline-middle y) */
export const caps = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; spacing?: number } = {}) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textBaseline = "middle"; g.textAlign = "left";
  const sp = (o.spacing ?? 0.02) * size, ws = [...s].map((ch) => g.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = Math.min(1, maxW / tw); g.translate(x, y); g.scale(k, 1);
  let cx = -tw / 2;
  for (let i = 0; i < s.length; i++) {
    if (o.stroke) { g.lineJoin = "round"; g.lineWidth = o.stroke / k; g.strokeStyle = o.sc ?? INK; g.strokeText(s[i], cx, 0); }
    g.fillStyle = fill; g.fillText(s[i], cx, 0); cx += ws[i] + sp;
  }
  g.restore(); return tw * k;
};

// ---------------- THE "NOW SERVING" SIGN ----------------
export const SERVE_PX = { w: 1792, h: 1024 };
/** the window rectangle inside the face (px): x, y, w, h */
export const SERVE_WIN = { x: 170, y: 420, w: 1452, h: 520 };
export const serveFaceTex = () => clampT(ctex("nm_serveface", SERVE_PX.w, SERVE_PX.h, (g) => {
  const { w, h } = SERVE_PX;
  g.fillStyle = "#120d16"; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2c2232"); gr.addColorStop(1, "#140f18");
  rr(g, 18, 18, w - 36, h - 36, 70); g.fillStyle = gr; g.fill();
  g.lineWidth = 26; g.strokeStyle = NM_PAL.brass; g.stroke();
  rr(g, 40, 40, w - 80, h - 80, 56); g.lineWidth = 8; g.strokeStyle = "rgba(255,220,150,0.35)"; g.stroke();
  // the header: glowing amber caps
  g.save(); g.shadowColor = "rgba(255,170,50,0.9)"; g.shadowBlur = 40;
  caps(g, "NOW SERVING", w / 2, 228, 250, w - 230, NM_PAL.serveText, { spacing: 0.04 }); g.restore();
  caps(g, "NOW SERVING", w / 2, 228, 250, w - 230, "#ffc85a", { spacing: 0.04 });
  // the window recess
  const W = SERVE_WIN; rr(g, W.x - 22, W.y - 22, W.w + 44, W.h + 44, 46); g.fillStyle = NM_PAL.brass; g.fill();
  rr(g, W.x, W.y, W.w, W.h, 30); g.fillStyle = "#07050a"; g.fill();
  // screws
  for (const [x, y] of [[80, 80], [w - 80, 80], [80, h - 80], [w - 80, h - 80]]) { g.beginPath(); g.arc(x, y, 16, 0, TAU); g.fillStyle = "#e8c060"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
}));
/** the rolling blur strip: soft amber bars (NO digits), tiles in v */
export const rollTex = () => {
  const t = ctex("nm_roll", 512, 1024, (g) => {
    g.fillStyle = "#07050a"; g.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 6; i++) {
      const y = i * (1024 / 6) + 85, gr = g.createLinearGradient(0, y - 60, 0, y + 60);
      gr.addColorStop(0, "rgba(255,180,60,0)"); gr.addColorStop(0.5, "rgba(255,190,80,0.85)"); gr.addColorStop(1, "rgba(255,180,60,0)");
      g.fillStyle = gr;
      for (let j = 0; j < 3; j++) { const x = 90 + j * 120 + (hh(i, j) - 0.5) * 30; rr(g, x, y - 60, 86, 120, 30); g.fill(); }
    }
  });
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; return t;
};
export const youTex = () => clampT(ctex("nm_you", 1024, 400, (g) => {
  g.save(); g.shadowColor = "rgba(255,170,40,1)"; g.shadowBlur = 50;
  caps(g, "YOU", 512, 212, 330, 900, "#ffb43a", { spacing: 0.06 }); g.restore();
  caps(g, "YOU", 512, 212, 330, 900, "#ffd98a", { spacing: 0.06 });
}));

// ---------------- THE "UNREAD" LABEL ----------------
export const UNREAD_PX = { w: 1200, h: 440 };
export const unreadTex = () => clampT(ctex("nm_unread", UNREAD_PX.w, UNREAD_PX.h, (g) => {
  const { w, h } = UNREAD_PX;
  rr(g, 10, 10, w - 20, h - 20, 50); g.fillStyle = NM_PAL.label; g.fill(); g.lineWidth = 20; g.strokeStyle = INK; g.stroke();
  rr(g, 44, 44, w - 88, h - 88, 30); g.lineWidth = 6; g.strokeStyle = "rgba(36,23,38,0.35)"; g.stroke();
  caps(g, "UNREAD", w / 2, h / 2 + 8, 270, w - 230, INK, { spacing: 0.05 });
  for (const x of [72, w - 72]) { g.beginPath(); g.arc(x, h / 2, 20, 0, TAU); g.fillStyle = NM_PAL.brass; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(x - 11, h / 2 - 11); g.lineTo(x + 11, h / 2 + 11); g.stroke(); }
}));

// ---------------- THE "SAVED ✓" STAMP ----------------
export const SAVED_PX = { w: 1400, h: 560 };
const check = (g: G, x: number, y: number, s: number, col: string, lw: number) => {
  g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = lw;
  g.beginPath(); g.moveTo(x - s * 0.5, y + s * 0.02); g.lineTo(x - s * 0.14, y + s * 0.38); g.lineTo(x + s * 0.55, y - s * 0.42); g.stroke(); g.restore();
};
export const savedTex = () => clampT(ctex("nm_saved", SAVED_PX.w, SAVED_PX.h, (g) => {
  const { w, h } = SAVED_PX;
  rr(g, 14, 14, w - 28, h - 28, 90); g.fillStyle = NM_PAL.stamp; g.fill(); g.lineWidth = 22; g.strokeStyle = "#13602a"; g.stroke();
  rr(g, 52, 52, w - 104, h - 104, 62); g.lineWidth = 14; g.strokeStyle = "#ffffff"; g.stroke();
  const tw = caps(g, "SAVED", w / 2 - 120, h / 2 + 6, 290, 860, "#ffffff", { spacing: 0.04 });
  check(g, w / 2 - 120 + tw / 2 + 170, h / 2 + 4, 230, "#ffffff", 62);
  // a slightly worn rubber print (a few soft green specks over the white)
  for (let i = 0; i < 90; i++) { const x = hh(i, 1) * w, y = hh(i, 2) * h, r = 3 + hh(i, 3) * 9; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = `rgba(42,168,74,${0.35 + 0.4 * hh(i, 4)})`; g.fill(); }
}));

// ---------------- materials / surfaces ----------------
export const ginghamTex = () => ctex("nm_gingham", 512, 512, (g) => {
  g.fillStyle = "#fff8f2"; g.fillRect(0, 0, 512, 512);
  const n = 8, s = 512 / n;
  g.fillStyle = "rgba(224,64,74,0.55)"; for (let i = 0; i < n; i += 2) { g.fillRect(i * s, 0, s, 512); g.fillRect(0, i * s, 512, s); }
  g.fillStyle = "rgba(200,40,54,0.55)"; for (let i = 0; i < n; i += 2) for (let j = 0; j < n; j += 2) g.fillRect(i * s, j * s, s, s);
});
export const glassTex = () => clampT(ctex("nm_glass", 512, 640, (g) => {
  const gr = g.createLinearGradient(0, 0, 512, 640); gr.addColorStop(0, "#dceeff"); gr.addColorStop(1, "#b8d4f0"); g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  // one gentle diagonal sheen band (soft, no hard lines)
  g.save(); g.translate(256, 320); g.rotate(-0.6);
  const sh = g.createLinearGradient(-90, 0, 90, 0); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(0.5, "rgba(255,255,255,0.5)"); sh.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = sh; g.fillRect(-60, -500, 150, 1000);
  const s2 = g.createLinearGradient(130, 0, 190, 0); s2.addColorStop(0, "rgba(255,255,255,0)"); s2.addColorStop(0.5, "rgba(255,255,255,0.32)"); s2.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = s2; g.fillRect(130, -500, 60, 1000); g.restore();
}));
/** the round ear door: vertical honey planks, grain, ink seams */
export const doorTex = () => clampT(ctex("nm_door", 1024, 1024, (g) => {
  const n = 6, s = 1024 / n;
  for (let i = 0; i < n; i++) {
    const base = new THREE.Color(NM_PAL.door).offsetHSL((hh(i, 7) - 0.5) * 0.02, 0, (hh(i, 8) - 0.5) * 0.06);
    g.fillStyle = "#" + base.getHexString(); g.fillRect(i * s, 0, s, 1024);
    g.strokeStyle = "rgba(110,64,30,0.35)"; g.lineWidth = 3;
    for (let k = 0; k < 7; k++) { const x = i * s + 14 + hh(i, k) * (s - 28); g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(x + Math.sin(y * 0.01 + k) * 5, y); g.stroke(); }
    g.fillStyle = INK; g.fillRect(i * s - 4, 0, 8, 1024);
  }
}));
/** grey fuzz (alpha) for the dusty tray rim */
export const dustTex = () => clampT(ctex("nm_dust", 512, 128, (g) => {
  for (let i = 0; i < 900; i++) {
    const x = hh(i, 11) * 512, y = 128 - Math.pow(hh(i, 12), 1.6) * 110, r = 2 + hh(i, 13) * 7;
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = `rgba(${150 + hh(i, 14) * 40},${145 + hh(i, 14) * 40},${145 + hh(i, 14) * 40},${0.25 + 0.4 * hh(i, 15)})`; g.fill();
  }
}));
/** a little cobweb across a corner (alpha): radial threads + sagging arcs, the corner at the canvas top-left */
export const webTex = () => clampT(ctex("nm_web", 512, 512, (g) => {
  g.strokeStyle = "rgba(240,240,250,0.85)"; g.lineWidth = 3; g.lineCap = "round";
  const A = [0.05, 0.3, 0.55, 0.8, 1.05, 1.3, 1.52];
  for (const a of A) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 500, Math.sin(a) * 500); g.stroke(); }
  for (let r = 70; r < 480; r += 70) {
    g.beginPath();
    for (let i = 0; i < A.length - 1; i++) {
      const a0 = A[i], a1 = A[i + 1], am = (a0 + a1) / 2, rm = r * 0.86;
      if (i === 0) g.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
      g.quadraticCurveTo(Math.cos(am) * rm, Math.sin(am) * rm, Math.cos(a1) * r, Math.sin(a1) * r);
    }
    g.stroke();
  }
}));
/** the yellow "wait here" floor dot with two footprints (no words) */
export const spotDotTex = () => clampT(ctex("nm_spotdot", 512, 512, (g) => {
  g.beginPath(); g.arc(256, 256, 236, 0, TAU); g.fillStyle = "#ffd23a"; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(256, 256, 200, 0, TAU); g.lineWidth = 6; g.strokeStyle = "rgba(36,23,38,0.5)"; g.setLineDash([22, 18]); g.stroke(); g.setLineDash([]);
  for (const sx of [-1, 1]) {
    const x = 256 + sx * 62; g.fillStyle = INK;
    g.beginPath(); g.ellipse(x, 290, 40, 70, sx * 0.1, 0, TAU); g.fill();
    for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x - sx * 30 + sx * k * 20, 196 - (k === 0 ? 6 : k * 2), 12 - k * 1.5, 0, TAU); g.fill(); }
  }
}));
/** vertical stripes (paper cups, costumes) */
export const stripeTex = (key: string, a: string, b: string, n = 8) => ctex(`nm_stripe_${key}`, 256, 64, (g) => {
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * 256) / n, 0, 256 / n + 1, 64); }
});
/** warm wood with grain (tables, benches, the stool) */
export const woodTex = (key = "a", base = "#c8945a") => ctex(`nm_wood_${key}`, 512, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 256);
  for (let k = 0; k < 26; k++) {
    const y = hh(k, 21) * 256; g.strokeStyle = `rgba(110,60,24,${0.12 + 0.2 * hh(k, 22)})`; g.lineWidth = 2 + hh(k, 23) * 3;
    g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + k) * 4); g.stroke();
  }
});
/** the cake's side: cream sponge band with pink frosting drips at the top */
export const cakeTex = () => ctex("nm_cake", 1024, 256, (g) => {
  g.fillStyle = "#fff2dc"; g.fillRect(0, 0, 1024, 256);
  g.fillStyle = "#ff8ab0"; g.fillRect(0, 0, 1024, 60);
  for (let i = 0; i < 20; i++) { const x = (i + 0.5) * 51.2, d = 50 + hh(i, 31) * 80; g.beginPath(); g.moveTo(x - 18, 50); g.lineTo(x - 14, 50 + d - 16); g.arc(x, 50 + d - 16, 14, Math.PI, 0, true); g.lineTo(x + 18, 50); g.fill(); }
  g.fillStyle = "#e86a90"; g.fillRect(0, 230, 1024, 26);
});
/** a blank cream card / label holder face (no words) */
export const blankTex = () => ctex("nm_blank", 256, 128, (g) => { g.fillStyle = NM_PAL.label; g.fillRect(0, 0, 256, 128); g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 246, 118); });
/** the gold wall star (no words) */
export const starTex = () => clampT(ctex("nm_star", 512, 512, (g) => {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 100 : 236; g.lineTo(256 + Math.cos(a) * r, 262 + Math.sin(a) * r); }
  g.closePath(); g.fillStyle = "#ffcf3a"; g.fill(); g.lineJoin = "round"; g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(200, 210, 26, 0, TAU); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill();
}));
