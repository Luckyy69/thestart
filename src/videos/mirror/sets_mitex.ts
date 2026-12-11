// OWNER: agent a (sets). "Mirror Eyes" painted textures (1 texture = 1 m unless noted; uv in metres): THE BATHROOM (mint glazed tiles,
// the warm checker floor, peach plaster, the frosted window with the low sun behind it, the striped shower curtain, the hall wallpaper,
// a generic framed print) + THE BOOTH (quilted cream padding, warm wood boards, the round rug, the porthole's low-sun sky, console dials).
// No words, no numerals, no logos anywhere.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { rrect } from "./sets_kit";

const TAU = Math.PI * 2, INK = "#241726";
const hex = (c: THREE.Color) => "#" + c.getHexString();

/** glossy square wall tiles (n per metre), light grout, a bevel + a painted glaze sheen on each */
export const tileTex = (key: string, base: string, grout: string, n = 8, accent?: string) => ctex("miTile" + key, 1024, 1024, (g, r) => {
  g.fillStyle = grout; g.fillRect(0, 0, 1024, 1024);
  const s = 1024 / n, gw = 5, c = new THREE.Color(base);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + gw / 2, y = j * s + gw / 2, w = s - gw, k = 0.97 + 0.05 * r();
    const cc = (accent && (i * 3 + j * 5) % 13 === 0 ? new THREE.Color(accent) : c.clone()).multiplyScalar(k);
    const hi = cc.clone().lerp(new THREE.Color("#ffffff"), 0.3), lo = cc.clone().multiplyScalar(0.9);
    const gr = g.createLinearGradient(x, y, x + w, y + w); gr.addColorStop(0, hex(hi)); gr.addColorStop(0.45, hex(cc)); gr.addColorStop(1, hex(lo));
    g.fillStyle = gr; rrect(g, x, y, w, w, 6); g.fill();
    g.lineWidth = 3; g.strokeStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.moveTo(x + 5, y + w - 7); g.lineTo(x + 5, y + 5); g.lineTo(x + w - 7, y + 5); g.stroke();
    g.strokeStyle = "rgba(20,60,70,0.2)"; g.beginPath(); g.moveTo(x + w - 4, y + 8); g.lineTo(x + w - 4, y + w - 4); g.lineTo(x + 8, y + w - 4); g.stroke();
    g.save(); rrect(g, x, y, w, w, 6); g.clip();
    const sh = g.createLinearGradient(x, y + w * 0.2, x + w * 0.6, y - w * 0.1);
    sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(0.5, "rgba(255,255,255,0.26)"); sh.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = sh; g.beginPath(); g.moveTo(x, y + w * 0.42); g.lineTo(x + w * 0.42, y); g.lineTo(x + w * 0.58, y); g.lineTo(x, y + w * 0.58); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.ellipse(x + w * 0.2, y + w * 0.16, w * 0.07, w * 0.03, -0.7, 0, TAU); g.fill();
    g.restore();
  }
});
/** the warm checker floor: terracotta + cream squares (0.25 m) with a soft glaze + a few chips of wear */
export const checkerTex = () => ctex("miChecker", 1024, 1024, (g, r) => {
  g.fillStyle = "#8a6a56"; g.fillRect(0, 0, 1024, 1024);
  const n = 4, s = 1024 / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const dark = (i + j) % 2 === 1, x = i * s + 3, y = j * s + 3, w = s - 6, k = 0.96 + 0.06 * r();
    const c = new THREE.Color(dark ? "#d8835a" : "#f6e6cc").multiplyScalar(k);
    g.fillStyle = hex(c); rrect(g, x, y, w, w, 8); g.fill();
    for (let m = 0; m < 30; m++) { const rad = 20 + 50 * r(), px = x + r() * w, py = y + r() * w, gr = g.createRadialGradient(px, py, 0, px, py, rad); gr.addColorStop(0, dark ? "rgba(255,200,160,0.10)" : "rgba(200,170,130,0.08)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(px - rad, py - rad, rad * 2, rad * 2); }
    const sh = g.createLinearGradient(x, y, x + w, y + w); sh.addColorStop(0, "rgba(255,255,255,0.16)"); sh.addColorStop(0.5, "rgba(255,255,255,0)"); g.fillStyle = sh; rrect(g, x, y, w, w, 8); g.fill();
  }
});
/** painted plaster: clean, a whisper of soft brush variation only (no blotches: they read as dirt / clouds in the shade), 1 m */
export const plasterTex = (key: string, base: string) => ctex("miPlaster2" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) {
    const x = r() * 512, y = r() * 512, rad = 80 + 120 * r(), gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, "rgba(255,252,246,0.07)"); gr.addColorStop(1, "rgba(255,252,246,0)");
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.fillStyle = gr; g.fillRect(x - rad + ox, y - rad + oy, rad * 2, rad * 2); }
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,250,${0.03 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** THE FROSTED WINDOW glass lit by the LOW SUN behind it: a hot blurred sun disc low in the glass, peach-gold glow, soft leaf shadows of a
 *  plant outside, frost speckle + a few drips (u 0..1 across, v 0..1 up) */
export const frostTex = () => ctex("miFrost", 512, 640, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 640);
  bg.addColorStop(0, "#ffc890"); bg.addColorStop(0.5, "#ffd8a0"); bg.addColorStop(1, "#f0a080");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 640);
  const sx = 300, sy = 400;
  const gr = g.createRadialGradient(sx, sy, 10, sx, sy, 330);
  gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.16, "rgba(255,246,210,0.95)"); gr.addColorStop(0.42, "rgba(255,214,140,0.55)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  // the sun disc itself (soft-edged through the frost)
  const d = g.createRadialGradient(sx, sy, 0, sx, sy, 62); d.addColorStop(0, "#ffffff"); d.addColorStop(0.65, "#fffbe8"); d.addColorStop(1, "rgba(255,248,220,0)");
  g.fillStyle = d; g.beginPath(); g.arc(sx, sy, 62, 0, TAU); g.fill();
  // blurred leaf shadows (a plant outside, lower left)
  g.filter = "blur(9px)"; g.fillStyle = "rgba(150,96,70,0.28)";
  for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(40 + i * 26, 620 - i * 34 + 14 * r(), 26, 64, 0.6 + 0.25 * r(), 0, TAU); g.fill(); }
  g.filter = "none";
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.2 * r()})`; g.beginPath(); g.arc(r() * 512, r() * 640, 1 + 3 * r(), 0, TAU); g.fill(); }
  for (let i = 0; i < 12; i++) { const x = r() * 512, y = r() * 300; g.strokeStyle = "rgba(255,255,255,0.3)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3 * r(), y + 60 + 120 * r()); g.stroke(); }
});
/** the shower curtain: teal + cream vertical stripes with soft fold shading (u across 1 m, v down) */
export const curtainTex = () => ctex("miCurtain", 512, 512, (g) => {
  const n = 8, s = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#fff4e4" : "#4ab0c8"; g.fillRect(i * s, 0, s, 512); }
  g.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < n; i++) g.fillRect(i * s + 6, 0, 6, 512);
  g.fillStyle = "#e8603a"; for (let i = 0; i < n; i++) if (i % 2) g.fillRect(i * s + s / 2 - 3, 0, 6, 512);
});
/** a fluffy towel: base + a woven border band */
export const towelTex = (key: string, base: string, band: string) => ctex("miTowel" + key, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const c = new THREE.Color(base), hi = hex(c.clone().lerp(new THREE.Color("#ffffff"), 0.35)), lo = hex(c.clone().multiplyScalar(0.8));
  for (let i = 0; i < 3000; i++) { g.fillStyle = r() < 0.5 ? hi : lo; g.globalAlpha = 0.3; g.fillRect(r() * 256, r() * 256, 2, 3); }
  g.globalAlpha = 1; g.fillStyle = band; g.fillRect(0, 196, 256, 18); g.fillRect(0, 222, 256, 7);
});
/** the hall's warm wallpaper: cream with soft ochre stripes + tiny dots */
export const hallPaperTex = () => ctex("miHallPaper", 512, 512, (g, r) => {
  g.fillStyle = "#f6e2bc"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(220,160,90,0.22)"; g.fillRect(i * 64 + 26, 0, 12, 512); }
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(200,110,80,0.35)"; g.beginPath(); g.arc(i * 64 + 2, j * 64 + 32 + (i % 2) * 32, 4, 0, TAU); g.fill(); }
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(255,255,255,${0.05 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** honey floorboards (along u), 1 m */
export const boardsTex = (key: string, base: string, dk: string) => ctex("miBoards" + key, 512, 512, (g, r) => {
  const n = 5, s = 512 / n;
  for (let j = 0; j < n; j++) {
    const c = new THREE.Color(base).multiplyScalar(0.92 + 0.12 * r());
    g.fillStyle = hex(c); g.fillRect(0, j * s, 512, s);
    for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(90,50,20,${0.06 + 0.06 * r()})`; g.lineWidth = 1 + 2 * r(); const y = j * s + r() * s; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + 6 * (r() - 0.5), 340, y + 6 * (r() - 0.5), 512, y); g.stroke(); }
    g.fillStyle = dk; g.fillRect(0, j * s, 512, 3);
    const cut = r() * 512; g.fillRect(cut, j * s, 3, s);
  }
});
/** a generic framed print: a little sailboat on a sea under a low sun (no words) */
export const printTex = () => ctex("miPrint", 384, 480, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 300); sky.addColorStop(0, "#8ab0e8"); sky.addColorStop(1, "#ffd0a0");
  g.fillStyle = sky; g.fillRect(0, 0, 384, 480);
  g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(250, 270, 46, 0, TAU); g.fill();
  g.fillStyle = "#4a8ac8"; g.fillRect(0, 300, 384, 180);
  g.strokeStyle = "#7ab8e8"; g.lineWidth = 5; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 0; x <= 384; x += 8) g.lineTo(x, 330 + k * 34 + 5 * Math.sin(x / 16 + k)); g.stroke(); }
  g.fillStyle = "#e0503a"; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(100, 300); g.lineTo(230, 300); g.lineTo(205, 330); g.lineTo(122, 330); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff8ea"; g.beginPath(); g.moveTo(165, 290); g.lineTo(165, 160); g.lineTo(225, 290); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#c8a070"; g.lineWidth = 16; g.strokeRect(8, 8, 368, 464);
});
// ---------------------------------------------------------------- THE BOOTH
/** quilted, button-tufted cream padding (diamonds 0.25 m), 1 m */
export const quiltTex = (key: string, base: string) => ctex("miQuilt" + key, 1024, 1024, (g) => {
  const c = new THREE.Color(base), hi = hex(c.clone().lerp(new THREE.Color("#ffffff"), 0.35)), lo = hex(c.clone().multiplyScalar(0.72));
  g.fillStyle = hex(c); g.fillRect(0, 0, 1024, 1024);
  const s = 256, h = s / 2;
  for (let j = -1; j <= 4; j++) for (let i = -1; i <= 4; i++) for (const o of [0, 1]) {
    const cx = i * s + o * h, cy = j * s + o * h;
    const gr = g.createRadialGradient(cx - 30, cy - 34, 10, cx, cy, h * 1.05);
    gr.addColorStop(0, hi); gr.addColorStop(0.6, hex(c)); gr.addColorStop(1, lo);
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - h); g.lineTo(cx + h, cy); g.lineTo(cx, cy + h); g.lineTo(cx - h, cy); g.closePath(); g.fill();
  }
  g.strokeStyle = lo; g.lineWidth = 4;
  // the stitched seams along the diamonds' edges: x - y = (2m + 1) h and x + y = (2m + 1) h
  for (let m = -10; m <= 10; m++) {
    const c0 = (2 * m + 1) * h;
    g.beginPath(); g.moveTo(c0, 0); g.lineTo(c0 + 1024, 1024); g.stroke();
    g.beginPath(); g.moveTo(c0 + 1024, 0); g.lineTo(c0, 1024); g.stroke();
  }
  for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) for (const o of [0, 1]) {
    const cx = i * s + o * h, cy = j * s + o * h;
    g.fillStyle = "#8a6a3a"; g.beginPath(); g.arc(cx, cy, 11, 0, TAU); g.fill();
    g.fillStyle = "#e8c070"; g.beginPath(); g.arc(cx - 3, cy - 3, 5, 0, TAU); g.fill();
  }
});
/** the round booth rug: concentric warm rings + a dotted border (u, v 0..1) */
export const rugTex = () => ctex("miRug", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  const rings: [number, string][] = [[510, "#7a3a4a"], [480, "#e8b060"], [455, "#3a6a8a"], [360, "#f4dcb0"], [330, "#c8604a"], [220, "#f4dcb0"], [190, "#3a6a8a"], [90, "#e8b060"]];
  for (const [rad, col] of rings) { g.fillStyle = col; g.beginPath(); g.arc(512, 512, rad, 0, TAU); g.fill(); }
  g.fillStyle = "#f4dcb0"; for (let k = 0; k < 48; k++) { const a = (k / 48) * TAU; g.beginPath(); g.arc(512 + Math.cos(a) * 467, 512 + Math.sin(a) * 467, 8, 0, TAU); g.fill(); }
  g.fillStyle = "#c8604a"; for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU; g.beginPath(); g.arc(512 + Math.cos(a) * 275, 512 + Math.sin(a) * 275, 14, 0, TAU); g.fill(); }
});
/** the porthole's view: a low evening sun over pink clouds (u, v 0..1) */
export const portSkyTex = () => ctex("miPortSky", 512, 512, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, "#7a8ad8"); sky.addColorStop(0.45, "#f8a8a0"); sky.addColorStop(0.75, "#ffc878"); sky.addColorStop(1, "#ffb070");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 512);
  const sx = 230, sy = 330, gr = g.createRadialGradient(sx, sy, 10, sx, sy, 230); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.25, "rgba(255,230,160,0.7)"); gr.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, 52, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,190,190,0.85)"; for (const [x, y, w] of [[90, 170, 110], [380, 130, 140], [420, 250, 90]] as [number, number, number][]) { g.beginPath(); g.ellipse(x, y, w, 22, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x + 30, y - 14, w * 0.5, 18, 0, 0, TAU); g.fill(); }
  g.fillStyle = "#6a5a9a"; g.fillRect(0, 430, 512, 82);
  g.fillStyle = "#8a6aa8"; g.beginPath(); g.moveTo(0, 440); for (let x = 0; x <= 512; x += 32) g.lineTo(x, 420 + 18 * Math.sin(x / 40)); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
});
/** a console's face: dials (needles, no numerals), knobs + tiny lamp sockets (u along the desk 0..1, v 0..1) */
export const dialsTex = (key: string, n: number) => ctex("miDials" + key, 256 * n, 256, (g, r) => {
  g.fillStyle = "#3a4a7a"; g.fillRect(0, 0, 256 * n, 256);
  g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(0, 0, 256 * n, 30);
  for (let i = 0; i < n; i++) {
    const cx = i * 256 + 128;
    if (i % 2 === 0) {
      g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(cx, 120, 82, 0, TAU); g.fill();
      g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(cx, 120, 70, 0, TAU); g.fill();
      g.strokeStyle = INK; g.lineWidth = 4; for (let k = 0; k <= 8; k++) { const a = Math.PI * (1.15 + 0.7 * (k / 8)); g.beginPath(); g.moveTo(cx + Math.cos(a) * 50, 128 + Math.sin(a) * 50); g.lineTo(cx + Math.cos(a) * 64, 128 + Math.sin(a) * 64); g.stroke(); }
      const a = Math.PI * (1.3 + 0.4 * r()); g.strokeStyle = "#e0242a"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, 128); g.lineTo(cx + Math.cos(a) * 58, 128 + Math.sin(a) * 58); g.stroke();
      g.fillStyle = INK; g.beginPath(); g.arc(cx, 128, 8, 0, TAU); g.fill();
    } else {
      for (let k = 0; k < 3; k++) { const x = cx - 70 + k * 70; g.fillStyle = "#1a2040"; g.beginPath(); g.arc(x, 110, 26, 0, TAU); g.fill(); g.fillStyle = ["#e8e4dc", "#d8a83a", "#e8e4dc"][k]; g.beginPath(); g.arc(x, 106, 20, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 106); g.lineTo(x + 12 * Math.cos(k * 1.7), 106 + 12 * Math.sin(k * 1.7)); g.stroke(); }
    }
    g.fillStyle = "#1a2040"; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(cx - 80 + k * 40, 218, 9, 0, TAU); g.fill(); }
  }
});
