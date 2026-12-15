// OWNER: agent b (interior / props). Painted canvas maps for "Hotel"'s gag machines + labels (body.ts) and props (props.ts). Cached per key
// (ctex): drawn once. The ONLY words: "1st" / "NIGHT", "DO NOT" / "DISTURB", "LEFT", "RIGHT", "WAKE UP".
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { HT_PAL } from "./story";

const P = HT_PAL;
export const INK = "#241726";
const FONT = "'Inter Display', 'Inter', Arial, sans-serif";

const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.lineTo(x + w - k, y); g.quadraticCurveTo(x + w, y, x + w, y + k); g.lineTo(x + w, y + h - k);
  g.quadraticCurveTo(x + w, y + h, x + w - k, y + h); g.lineTo(x + k, y + h); g.quadraticCurveTo(x, y + h, x, y + h - k); g.lineTo(x, y + k);
  g.quadraticCurveTo(x, y, x + k, y); g.closePath();
};
/** bold capitals fitted to a box: one line per entry, each line px tall (capped by width) */
const words = (g: CanvasRenderingContext2D, lines: string[], cx: number, cy: number, w: number, px: number, fg: string, lh = 1.0, stroke = "", sw = 0) => {
  g.save();
  g.font = `900 ${px}px ${FONT}`;
  const tw = Math.max(...lines.map((l) => g.measureText(l).width));
  if (tw > w) { px *= w / tw; g.font = `900 ${px}px ${FONT}`; }
  g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const n = lines.length;
  lines.forEach((l, i) => {
    const y = cy + (i - (n - 1) / 2) * px * lh + px * 0.04;
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = sw; g.strokeText(l, cx, y); }
    g.fillStyle = fg; g.fillText(l, cx, y);
  });
  g.restore();
  return px;
};
/** a texture mapped onto an extruded / shape geometry whose shape spans w x h centred on 0 (UV = shape coords) */
export const shapeTex = (t: THREE.Texture, w: number, h: number) => {
  const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.repeat.set(1 / w, 1 / h); c.offset.set(0.5, 0.5); return c;
};

/** THE "1st NIGHT" FOB face: red, a cream double rim, "1st" over "NIGHT" (big, cream, ink-edged) */
export const fobTex = (aspect: number) => ctex(`htb_fob_${aspect.toFixed(3)}`, 640, Math.round(640 / aspect), (g) => {
  const W = 640, H = Math.round(640 / aspect);
  g.fillStyle = P.fob; g.fillRect(0, 0, W, H);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "rgba(255,255,255,0.10)"); gr.addColorStop(1, "rgba(0,0,0,0.12)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  rr(g, 18, 18, W - 36, H - 36, 46); g.lineWidth = 9; g.strokeStyle = P.fobInk; g.stroke();
  // the ring hole (top centre), drawn as a brass grommet
  g.beginPath(); g.arc(W / 2, 54, 22, 0, Math.PI * 2); g.fillStyle = P.keyBrass; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(W / 2, 54, 10, 0, Math.PI * 2); g.fillStyle = "#5a1a20"; g.fill();
  // "1st" (the "st" a little smaller, on the same baseline) + "NIGHT"
  const top = 96, bot = H - 34, lh = (bot - top) / 2;
  g.save(); g.textBaseline = "alphabetic"; g.lineJoin = "round";
  const pxA = lh * 1.02, pxB = pxA * 0.7;
  g.font = `900 ${pxA}px ${FONT}`; const w1 = g.measureText("1").width; g.font = `900 ${pxB}px ${FONT}`; const w2 = g.measureText("st").width;
  const x0 = W / 2 - (w1 + w2) / 2, by = top + lh * 0.86;
  for (const pass of [0, 1]) {
    g.font = `900 ${pxA}px ${FONT}`; g.textAlign = "left";
    if (pass === 0) { g.strokeStyle = "#5a1018"; g.lineWidth = 12; g.strokeText("1", x0, by); } else { g.fillStyle = P.fobInk; g.fillText("1", x0, by); }
    g.font = `900 ${pxB}px ${FONT}`;
    if (pass === 0) { g.strokeText("st", x0 + w1 + 2, by); } else { g.fillText("st", x0 + w1 + 2, by); }
  }
  g.restore();
  words(g, ["NIGHT"], W / 2, top + lh * 1.5, W - 90, lh * 0.98, P.fobInk, 1, "#5a1018", 12);
});

/** THE "DO NOT DISTURB" hanger face: cream, a navy rim band, "DO NOT" / "DISTURB" + a sleepy yellow moon; the knob hole is cut by the shape */
export const hangerTex = (aspect: number, holeY: number) => ctex(`htb_hanger_${aspect.toFixed(3)}_${holeY.toFixed(3)}`, 480, Math.round(480 / aspect), (g) => {
  const W = 480, H = Math.round(480 / aspect);
  g.fillStyle = P.hanger; g.fillRect(0, 0, W, H);
  rr(g, 14, 14, W - 28, H - 28, 40); g.lineWidth = 10; g.strokeStyle = P.hangerInk; g.stroke();
  // a ring round the knob hole
  g.beginPath(); g.arc(W / 2, holeY * H, W * 0.15, 0, Math.PI * 2); g.lineWidth = 8; g.strokeStyle = P.hangerInk; g.stroke();
  // the sleepy moon (a crescent with a closed happy eye) between the hole and the words
  const mx = W / 2, my = H * 0.42, mr = W * 0.1;
  g.save(); g.beginPath(); g.arc(mx, my, mr, 0, Math.PI * 2); g.arc(mx + mr * 0.55, my - mr * 0.3, mr * 0.85, 0, Math.PI * 2, true); g.fillStyle = P.hangerMoon; g.fill("evenodd");
  g.restore();
  g.beginPath(); g.arc(mx - mr * 0.45, my + mr * 0.05, mr * 0.2, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 5; g.strokeStyle = P.hangerInk; g.stroke();
  const top = H * 0.53, bot = H - 30, lh = (bot - top) / 2;
  words(g, ["DO NOT", "DISTURB"], W / 2, (top + bot) / 2, W - 54, lh * 0.98, P.hangerInk, 1.0);
});

/** a gable / desk plate face: cream board, a gold rim, the word big */
export const plateTex = (key: string, text: string, aspect: number, bg: string, fg: string, rim: string) => ctex(`htb_plate_${key}_${aspect.toFixed(3)}`, 1024, Math.round(1024 / aspect), (g) => {
  const W = 1024, H = Math.round(1024 / aspect);
  g.fillStyle = rim; g.fillRect(0, 0, W, H);
  rr(g, H * 0.07, H * 0.07, W - H * 0.14, H * 0.86, H * 0.16); g.fillStyle = bg; g.fill(); g.lineWidth = Math.max(6, H * 0.03); g.strokeStyle = INK; g.stroke();
  words(g, [text], W / 2, H / 2, W - H * 0.42, H * 0.74, fg, 1);
});

/** THE WALL CLOCK face: cream, 12 ink ticks (4 bold), a soft inner shade ring; NO digits */
export const clockTex = () => ctex("htb_clock", 512, 512, (g) => {
  const c = 256;
  g.fillStyle = P.clockFace; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(c, c, 150, c, c, 256); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(120,90,60,0.22)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.lineCap = "round"; g.strokeStyle = INK;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, big = i % 3 === 0, r0 = big ? 178 : 196, r1 = 226;
    g.lineWidth = big ? 22 : 11; g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
  }
});

/** THE SOUND-METER face: cream, a green -> yellow -> red arc band (no digits), ink tick marks; pivot at (0, -0.3 R) */
const meterAng = (L: number) => (-0.8 + 1.6 * L) * Math.PI * 0.5 - Math.PI / 2;
export const meterTex = (redOnly: boolean) => ctex(`htb_meter_${redOnly ? 1 : 0}`, 512, 512, (g) => {
  const c = 256, R = 256, px = c, py = c + 0.3 * R;
  if (!redOnly) { g.fillStyle = P.meterFace; g.fillRect(0, 0, 512, 512); }
  const band = (l0: number, l1: number, col: string) => { g.beginPath(); g.arc(px, py, R * 0.74, meterAng(l0), meterAng(l1)); g.lineWidth = R * 0.17; g.strokeStyle = col; g.stroke(); };
  if (redOnly) { g.lineCap = "butt"; band(0.72, 1.0, P.meterRed); return; }
  g.lineCap = "butt";
  band(0, 0.45, P.meterGreen); band(0.45, 0.72, P.meterYellow); band(0.72, 1.0, "#9a4048");
  g.beginPath(); g.arc(px, py, R * 0.74 + R * 0.085, meterAng(0), meterAng(1)); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(px, py, R * 0.74 - R * 0.085, meterAng(0), meterAng(1)); g.stroke();
  g.lineCap = "round";
  for (let i = 0; i <= 8; i++) {
    const a = meterAng(i / 8), r0 = R * 0.52, r1 = R * (i % 2 ? 0.58 : 0.62);
    g.lineWidth = i % 2 ? 6 : 10; g.beginPath(); g.moveTo(px + Math.cos(a) * r0, py + Math.sin(a) * r0); g.lineTo(px + Math.cos(a) * r1, py + Math.sin(a) * r1); g.stroke();
  }
});

/** a soft round glow sprite map */
export const glowTex = (key: string, inner: string, outer: string) => ctex(`htb_glow_${key}`, 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

/** the hotel headboard's soft channel fabric (vertical tufting) */
export const tuftTex = () => ctex("htb_tuft", 256, 256, (g) => {
  g.fillStyle = P.headboard; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) {
    const x = i * 64;
    const gr = g.createLinearGradient(x, 0, x + 64, 0); gr.addColorStop(0, "rgba(90,60,30,0.28)"); gr.addColorStop(0.25, "rgba(255,255,255,0.10)"); gr.addColorStop(0.6, "rgba(255,255,255,0.04)"); gr.addColorStop(1, "rgba(90,60,30,0.22)");
    g.fillStyle = gr; g.fillRect(x, 0, 64, 256);
  }
});
/** the white duvet: crisp cotton with soft quilting stitches */
export const duvetTex = () => ctex("htb_duvet", 256, 256, (g) => {
  g.fillStyle = P.duvet; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(150,140,175,0.35)"; g.lineWidth = 3; g.setLineDash([10, 8]);
  for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(0, 64 + i * 128); g.lineTo(256, 64 + i * 128); g.stroke(); g.beginPath(); g.moveTo(64 + i * 128, 0); g.lineTo(64 + i * 128, 256); g.stroke(); }
});
/** a simple walnut grain */
export const walnutTex = () => ctex("htb_walnut", 256, 256, (g, r) => {
  g.fillStyle = P.walnut; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(40,20,10,0.22)"; g.lineWidth = 2;
  for (let i = 0; i < 18; i++) { const y = r() * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + (r() - 0.5) * 18, 170, y + (r() - 0.5) * 18, 256, y); g.stroke(); }
});
/** a pink patchwork quilt (Righty's bed) */
export const pinkQuiltTex = () => ctex("htb_pquilt", 256, 256, (g) => {
  const cols = ["#ffb8c8", "#ffd6de", "#ff9ab2", "#ffe4ea"];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = cols[(i + j * 3) % 4]; g.fillRect(i * 64, j * 64, 64, 64); }
  g.strokeStyle = "rgba(160,70,100,0.45)"; g.lineWidth = 3; g.setLineDash([8, 6]);
  for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); }
});
