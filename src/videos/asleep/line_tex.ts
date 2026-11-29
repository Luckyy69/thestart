// OWNER: interior agent. Canvas textures for the LINE (inside the leg) + BRAIN HQ: FOOT HQ's red brick, the round enamel
// FOOT sign (portal 0 landing), the "FOOT HQ" fascia, the door, the pigeonhole window, the "WIPE YOUR TOES" doormat, the
// signpost boards, the little roadside signs, the giant DENIM (jeans back: seams, pocket with the bean-logo stitching,
// belt loops) + the striped tee; BRAIN HQ's panelling, wallpaper, floorboards, the filing-cabinet labels, the clock,
// the "EMPLOYEE OF THE MONTH: THE NOSE" frame, the rota board and the marquee "BRAIN HQ" sign.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

const TAU = Math.PI * 2;
const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const SERIF = "'DejaVu Serif', 'Liberation Serif', serif";
const HAND = "'Comic Neue', 'Comic Sans MS', 'DejaVu Sans', sans-serif";
const INK = "#1c1420";
const no = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const txt = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, col: string, o: { font?: string; w?: number; stroke?: number; sc?: string; max?: number; align?: CanvasTextAlign } = {}) => {
  g.font = `${o.w ?? 900} ${size}px ${o.font ?? FONT}`; g.textAlign = o.align ?? "center"; g.textBaseline = "middle";
  if (o.stroke) { g.lineJoin = "round"; g.lineWidth = o.stroke; g.strokeStyle = o.sc ?? INK; g.strokeText(s, x, y, o.max); }
  g.fillStyle = col; g.fillText(s, x, y, o.max);
};

/** red brick (1 m x 1 m tile): chunky cartoon bricks, varied reds, ink mortar */
export const brickTex = () => ctex("asBrick", 512, 512, (g, r) => {
  g.fillStyle = "#e9c9a8"; g.fillRect(0, 0, 512, 512);
  const bh = 512 / 12, bw = 512 / 4;
  for (let row = 0; row < 12; row++) for (let i = -1; i < 5; i++) {
    const x = i * bw + (row % 2 ? bw / 2 : 0), y = row * bh;
    const c = ["#c4513a", "#b8462f", "#cf5d42", "#a9412e", "#c95a3c"][Math.floor(r() * 5)];
    g.fillStyle = c; rr(g, x + 4, y + 4, bw - 8, bh - 8, 5); g.fill();
    g.fillStyle = "rgba(255,210,170,0.25)"; g.fillRect(x + 8, y + 7, bw - 20, 4);
    g.fillStyle = "rgba(60,10,20,0.18)"; g.fillRect(x + 6, y + bh - 12, bw - 12, 5);
    g.strokeStyle = "rgba(40,16,24,0.55)"; g.lineWidth = 2.5; rr(g, x + 4, y + 4, bw - 8, bh - 8, 5); g.stroke();
    if (r() < 0.2) { g.fillStyle = "rgba(255,240,220,0.3)"; g.beginPath(); g.arc(x + 20 + r() * (bw - 40), y + bh / 2, 3 + r() * 4, 0, TAU); g.fill(); }
  }
});

/** the round enamel FOOT HQ sign (portal 0 landing): royal-blue enamel, cream ring + rivets, a cute chubby foot logo */
export const footSignTex = () => no(ctex("asFootSign", 1024, 1024, (g) => {
  const c = 512;
  g.clearRect(0, 0, 1024, 1024);
  g.fillStyle = INK; g.beginPath(); g.arc(c, c, 510, 0, TAU); g.fill();
  g.fillStyle = "#f6ecd2"; g.beginPath(); g.arc(c, c, 494, 0, TAU); g.fill();
  g.fillStyle = "#1f4fa8"; g.beginPath(); g.arc(c, c, 470, 0, TAU); g.fill();
  const gr = g.createRadialGradient(c - 140, c - 180, 30, c, c, 470); gr.addColorStop(0, "rgba(255,255,255,0.28)"); gr.addColorStop(0.5, "rgba(255,255,255,0.0)"); gr.addColorStop(1, "rgba(0,0,40,0.25)");
  g.fillStyle = gr; g.beginPath(); g.arc(c, c, 470, 0, TAU); g.fill();
  g.strokeStyle = "#f6ecd2"; g.lineWidth = 12; g.beginPath(); g.arc(c, c, 420, 0, TAU); g.stroke();
  // lettering round the ring
  const arcText = (s: string, a0: number, rad: number, top: boolean) => {
    g.font = `900 70px ${FONT}`; g.fillStyle = "#f6ecd2"; g.textAlign = "center"; g.textBaseline = "middle";
    const step = 0.13;
    for (let i = 0; i < s.length; i++) {
      const a = a0 + (i - (s.length - 1) / 2) * step * (top ? 1 : -1);
      g.save(); g.translate(c + rad * Math.cos(a), c + rad * Math.sin(a)); g.rotate(a + (top ? Math.PI / 2 : -Math.PI / 2)); g.fillText(s[i], 0, 0); g.restore();
    }
  };
  arcText("FOOT HQ", -Math.PI / 2, 356, true);
  arcText("EST. BIRTH", Math.PI / 2, 360, false);
  // the foot logo: a chubby sole with five round toes, ink-lined
  g.save(); g.translate(c, c + 40); g.rotate(-0.12);
  g.lineWidth = 16; g.strokeStyle = INK; g.fillStyle = "#ffcfae";
  g.beginPath(); g.ellipse(0, 40, 120, 175, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#ffb894"; g.beginPath(); g.ellipse(-10, 120, 70, 55, 0, 0, TAU); g.fill();
  const toes: [number, number, number][] = [[-95, -150, 44], [-25, -185, 38], [38, -180, 33], [88, -158, 28], [125, -122, 24]];
  for (const [x, y, rr2] of toes) { g.fillStyle = "#ffcfae"; g.beginPath(); g.arc(x, y, rr2, 0, TAU); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x - rr2 * 0.3, y - rr2 * 0.35, rr2 * 0.22, 0, TAU); g.fill(); }
  // a happy face on the foot
  g.fillStyle = INK; g.beginPath(); g.arc(-45, 10, 15, 0, TAU); g.arc(45, 10, 15, 0, TAU); g.fill();
  g.lineWidth = 12; g.beginPath(); g.arc(0, 45, 40, 0.25, Math.PI - 0.25); g.stroke();
  g.fillStyle = "rgba(255,110,120,0.55)"; g.beginPath(); g.arc(-80, 50, 20, 0, TAU); g.arc(80, 50, 20, 0, TAU); g.fill();
  g.restore();
  // rivets
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.26; g.fillStyle = "#c8c0b0"; g.beginPath(); g.arc(c + 482 * Math.cos(a), c + 482 * Math.sin(a), 7, 0, TAU); g.fill(); }
  // chipped enamel speckles
  g.fillStyle = "rgba(30,20,40,0.5)"; for (let i = 0; i < 9; i++) { const a = i * 2.3, d = 440 + (i % 3) * 8; g.beginPath(); g.arc(c + d * Math.cos(a), c + d * Math.sin(a), 4 + (i % 4), 0, TAU); g.fill(); }
}));

/** the "FOOT HQ" fascia board over the door (+ "SORTING OFFICE") */
export const fasciaTex = () => no(ctex("asFascia", 1024, 256, (g) => {
  g.fillStyle = "#1d3c2e"; rr(g, 4, 4, 1016, 248, 26); g.fill();
  g.strokeStyle = "#e8c070"; g.lineWidth = 10; rr(g, 20, 20, 984, 216, 18); g.stroke();
  txt(g, "FOOT HQ", 512, 112, 120, "#f8dc8a", { font: SERIF, stroke: 10, sc: "#0e1e16" });
  txt(g, "~ NERVE SORTING OFFICE ~", 512, 200, 40, "#e8c070", { w: 700 });
}));

/** a green front door with a round window, a brass mail slot and a little notice */
export const doorTex = () => no(ctex("asDoor", 256, 512, (g) => {
  g.fillStyle = "#2e7a5a"; rr(g, 0, 0, 256, 512, 120); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; rr(g, 4, 4, 248, 504, 118); g.stroke();
  g.strokeStyle = "rgba(10,40,30,0.6)"; g.lineWidth = 5; rr(g, 34, 250, 188, 220, 14); g.stroke();
  g.fillStyle = "#ffe6a0"; g.beginPath(); g.arc(128, 140, 58, 0, TAU); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = "rgba(40,30,20,0.6)"; g.lineWidth = 5; g.beginPath(); g.moveTo(70, 140); g.lineTo(186, 140); g.moveTo(128, 82); g.lineTo(128, 198); g.stroke();
  g.fillStyle = "#e8c070"; rr(g, 70, 300, 116, 26, 6); g.fill(); g.fillStyle = INK; g.fillRect(80, 309, 96, 8);
  g.fillStyle = "#e8c070"; g.beginPath(); g.arc(210, 330, 14, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.fillStyle = "#fbf6e8"; g.fillRect(64, 370, 128, 62); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(64, 370, 128, 62);
  txt(g, "PUSH", 128, 390, 22, INK, { w: 900 }); txt(g, "(GENTLY)", 128, 416, 17, "#a03030", { w: 700 });
}));

/** the pigeonhole window: through the glass, rows of cubbies stuffed with letters (labelled toes) */
export const pigeonTex = () => no(ctex("asPigeon", 512, 512, (g) => {
  g.fillStyle = "#6a3a22"; g.fillRect(0, 0, 512, 512);
  const cw = 512 / 4, ch = 512 / 4, lab = ["BIG TOE", "TOE 2", "TOE 3", "TOE 4", "PINKY", "HEEL", "ARCH", "ANKLE", "SOLE", "TICKLE", "ITCH", "SOCK", "COLD", "WARM", "OUCH", "MISC"];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = i * cw, y = j * ch;
    g.fillStyle = "#3a1c10"; g.fillRect(x + 10, y + 10, cw - 20, ch - 34);
    const n = 1 + ((i * 3 + j * 5) % 4);
    for (let k = 0; k < n; k++) { g.fillStyle = ["#fbf6e8", "#f6e0b0", "#e8f0ff", "#ffd6d6"][(i + j + k) % 4]; g.save(); g.translate(x + 30 + k * 18, y + 60); g.rotate(-0.2 + 0.15 * k); g.fillRect(-16, -26, 46, 32); g.strokeStyle = "rgba(0,0,0,0.4)"; g.lineWidth = 2; g.strokeRect(-16, -26, 46, 32); g.restore(); }
    g.fillStyle = "#f2e2b0"; g.fillRect(x + 16, y + ch - 26, cw - 32, 18);
    txt(g, lab[j * 4 + i], x + cw / 2, y + ch - 17, 14, INK, { w: 800 });
  }
  // glass sheen + mullions
  const gr = g.createLinearGradient(0, 0, 512, 512); gr.addColorStop(0, "rgba(255,255,255,0.0)"); gr.addColorStop(0.42, "rgba(255,255,255,0.0)"); gr.addColorStop(0.47, "rgba(255,255,255,0.35)"); gr.addColorStop(0.55, "rgba(255,255,255,0.0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#f4ead2"; g.fillRect(250, 0, 12, 512); g.fillRect(0, 250, 512, 12);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 506, 506);
}));

/** small upper window: warm light, a desk lamp silhouette and a "WE NEVER SLEEP" sticker */
export const upWinTex = () => no(ctex("asUpWin", 256, 320, (g) => {
  g.fillStyle = "#ffd88a"; g.fillRect(0, 0, 256, 320);
  const gr = g.createRadialGradient(128, 120, 10, 128, 160, 200); gr.addColorStop(0, "#fff2c0"); gr.addColorStop(1, "#e8a050"); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#8a4a2a"; g.fillRect(0, 250, 256, 70);
  g.fillStyle = "#5a3a5a"; g.beginPath(); g.moveTo(150, 250); g.lineTo(160, 180); g.lineTo(200, 160); g.lineTo(215, 175); g.lineTo(175, 190); g.lineTo(168, 250); g.fill();
  g.fillStyle = "#fbf6e8"; g.save(); g.translate(64, 70); g.rotate(-0.1); g.fillRect(-44, -22, 88, 44); txt(g, "WE NEVER", 0, -8, 13, INK); txt(g, "SLEEP*", 0, 10, 13, INK); g.restore();
  txt(g, "*except when sat on", 128, 290, 13, "#fbe6c0", { w: 700 });
  g.fillStyle = "#f4ead2"; g.fillRect(122, 0, 12, 320); g.fillRect(0, 150, 256, 10);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 314);
}));

/** the doormat: "WIPE YOUR TOES" (coir, a little foot icon) */
export const matTex = () => no(ctex("asMat", 512, 256, (g, r) => {
  g.fillStyle = "#c08a4a"; rr(g, 0, 0, 512, 256, 30); g.fill();
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${90 + r() * 80},${50 + r() * 50},20,0.35)`; g.fillRect(r() * 512, r() * 256, 2, 5); }
  g.strokeStyle = "#5a3018"; g.lineWidth = 10; rr(g, 18, 18, 476, 220, 20); g.stroke();
  txt(g, "WIPE YOUR", 256, 96, 62, "#4a2410", { font: HAND });
  txt(g, "TOES", 256, 170, 72, "#4a2410", { font: HAND });
}));

/** wooden signpost arrow boards ([0] BRAIN HQ up-right, [1] FOOT HQ left) */
export const postTex = (i: number) => no(ctex("asPost" + i, 512, 128, (g, r) => {
  g.fillStyle = "#e9cf98"; g.beginPath();
  if (i === 0) { g.moveTo(6, 10); g.lineTo(440, 10); g.lineTo(506, 64); g.lineTo(440, 118); g.lineTo(6, 118); }
  else { g.moveTo(506, 10); g.lineTo(72, 10); g.lineTo(6, 64); g.lineTo(72, 118); g.lineTo(506, 118); }
  g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  for (let k = 0; k < 9; k++) { g.strokeStyle = "rgba(120,80,30,0.25)"; g.lineWidth = 2; g.beginPath(); const y = 22 + k * 11 + r() * 4; g.moveTo(40, y); g.bezierCurveTo(180, y + 4, 300, y - 4, 470, y); g.stroke(); }
  if (i === 0) { txt(g, "BRAIN HQ  1 m ↑", 232, 66, 58, "#3a1c30", { font: HAND }); }
  else { txt(g, "← FOOT HQ", 290, 66, 60, "#1c3a30", { font: HAND }); }
}));

/** little roadside signs: 0 "SPEED LIMIT 120 m/s" (the real top nerve speed), 1 "PLEASE DO NOT SIT ON THE NERVE",
 *  2 "MESSAGE STOP" (a bus-stop flag), 3 "CAUTION: TICKLISH" */
export const roadTex = (i: number) => no(ctex("asRoad" + i, 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  if (i === 0) {
    g.fillStyle = INK; g.beginPath(); g.arc(256, 256, 252, 0, TAU); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(256, 256, 240, 0, TAU); g.fill();
    g.strokeStyle = "#d42a2a"; g.lineWidth = 46; g.beginPath(); g.arc(256, 256, 200, 0, TAU); g.stroke();
    txt(g, "120", 256, 236, 150, INK); txt(g, "m/s", 256, 340, 62, INK, { w: 800 });
    txt(g, "NERVE LIMIT", 256, 126, 30, "#d42a2a", { w: 900 });
  } else if (i === 1) {
    g.fillStyle = "#ffd23a"; rr(g, 8, 8, 496, 496, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 14; rr(g, 8, 8, 496, 496, 40); g.stroke();
    txt(g, "PLEASE", 256, 92, 66, INK); txt(g, "DO NOT", 256, 170, 66, INK); txt(g, "SIT ON", 256, 248, 66, INK); txt(g, "THE NERVE", 256, 326, 62, INK);
    // a tiny butt + a red "no" slash
    g.fillStyle = "#3a5fa8"; g.beginPath(); g.arc(226, 428, 34, 0, TAU); g.arc(286, 428, 34, 0, TAU); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = "#d42a2a"; g.lineWidth = 12; g.beginPath(); g.arc(256, 428, 62, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(212, 384); g.lineTo(300, 472); g.stroke();
  } else if (i === 2) {
    g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(256, 256, 190, 0, TAU); g.fill();
    txt(g, "MESSAGE", 256, 215, 64, "#1f4fa8"); txt(g, "STOP", 256, 300, 92, "#1f4fa8");
    // a little envelope icon
    g.fillStyle = "#fbf6e8"; g.fillRect(206, 110, 100, 60); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(206, 110, 100, 60); g.beginPath(); g.moveTo(206, 110); g.lineTo(256, 146); g.lineTo(306, 110); g.stroke();
  } else {
    g.fillStyle = "#ffd23a"; g.beginPath(); g.moveTo(256, 14); g.lineTo(498, 256); g.lineTo(256, 498); g.lineTo(14, 256); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 14; g.stroke();
    txt(g, "CAUTION", 256, 200, 58, INK); txt(g, "TICKLISH", 256, 270, 58, INK); txt(g, "AREA", 256, 336, 48, INK);
  }
}));

/** the giant JEANS seen from behind (planar map: u = x / 3.2 + 0.5, v = y / 3.4 over the butt's local box): indigo
 *  twill, a centre seam, the yoke V, two back pockets (the right one with BEAN's bean-logo stitching), the waistband
 *  with belt loops + a leather patch "BEANS 501" */
export const DENIM_W = 3.2, DENIM_H = 3.4;
export const denimTex = () => no(ctex("asDenim", 2048, 2048, (g, r) => {
  const S = 2048, X = (x: number) => (x / DENIM_W + 0.5) * S, Y = (y: number) => (1 - y / DENIM_H) * S;
  g.fillStyle = "#33599e"; g.fillRect(0, 0, S, S);
  // twill: fine diagonal lines + mottled fading
  // (qa1) twill alpha 0.55 -> 0.16: the planar-projected line family slices the giant cheeks into hard concentric contour rings
  // (the look-up 254-282 + the jam 330-362 read as wood grain / moire); kept as a faint weave
  for (let i = -S; i < S * 2; i += 7) { g.strokeStyle = `rgba(${20 + r() * 20},${40 + r() * 30},${90 + r() * 40},0.16)`; g.lineWidth = 2.2; g.beginPath(); g.moveTo(i, 0); g.lineTo(i - S * 0.55, S); g.stroke(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(200,220,255,${0.03 + r() * 0.06})`; g.fillRect(r() * S, r() * S, 2 + r() * 40, 2); }
  // fades on the cheeks (worn denim highlights)
  for (const sx of [-1, 1]) {
    const gr = g.createRadialGradient(X(sx * 0.66), Y(0.82), 30, X(sx * 0.66), Y(0.82), 520);
    gr.addColorStop(0, "rgba(170,200,240,0.42)"); gr.addColorStop(1, "rgba(170,200,240,0)"); g.fillStyle = gr; g.fillRect(0, 0, S, S);
  }
  const stitch = (pts: [number, number][], col = "#f0a040", w = 7, dash = [22, 14], off = 0) => {
    g.setLineDash(dash); g.lineDashOffset = off; g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round";
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke(); g.setLineDash([]);
  };
  const seam = (pts: [number, number][]) => { g.strokeStyle = "rgba(14,26,60,0.85)"; g.lineWidth = 10; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke(); };
  // centre seam + double stitching
  seam([[0, 0], [0, 2.38]]); stitch([[-0.05, 0], [-0.05, 2.38]]); stitch([[0.05, 0], [0.05, 2.38]]);
  // the yoke V
  seam([[-1.6, 1.98], [0, 1.72], [1.6, 1.98]]); stitch([[-1.6, 1.92], [0, 1.66], [1.6, 1.92]]); stitch([[-1.6, 1.86], [0, 1.6], [1.6, 1.86]]);
  // back pockets
  for (const sx of [-1, 1]) {
    const cx = sx * 0.68, top = 1.5, bot = 0.82, w = 0.42;
    const P: [number, number][] = [[cx - w, top], [cx + w, top], [cx + w * 0.92, bot + 0.16], [cx, bot], [cx - w * 0.92, bot + 0.16]];
    g.fillStyle = "#2f5394"; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.closePath(); g.fill();
    g.strokeStyle = "rgba(10,20,50,0.9)"; g.lineWidth = 10; g.stroke();
    stitch([...P, P[0]].map(([x, y]) => [x + (cx - x) * 0.06, y + ((top + bot) / 2 - y) * 0.06] as [number, number]));
    stitch([[cx - w, top - 0.07], [cx + w, top - 0.07]]);
    // rivets
    for (const s of [-1, 1]) { g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(X(cx + s * w), Y(top - 0.02), 13, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); }
    if (sx > 0) {
      // BEAN's bean logo stitched in orange: a bean outline with a smile
      g.save(); g.translate(X(cx), Y(1.12)); g.rotate(-0.25);
      g.setLineDash([16, 10]); g.strokeStyle = "#f0a040"; g.lineWidth = 9;
      g.beginPath(); g.ellipse(0, 0, 120, 82, 0, 0, TAU); g.stroke();
      g.beginPath(); g.arc(0, -10, 50, 0.3, Math.PI - 0.3); g.stroke();
      g.setLineDash([]); g.fillStyle = "#f0a040"; g.beginPath(); g.arc(-36, -30, 11, 0, TAU); g.arc(36, -30, 11, 0, TAU); g.fill();
      g.restore();
    } else {
      // the classic arcs
      stitch([[cx - w * 0.8, 1.3], [cx - w * 0.3, 1.05], [cx, 1.22], [cx + w * 0.3, 1.05], [cx + w * 0.8, 1.3]], "#f0a040", 8);
    }
  }
  // waistband + belt loops + the leather patch
  g.fillStyle = "#2b4f90"; g.fillRect(0, Y(2.62), S, Y(2.36) - Y(2.62));
  g.strokeStyle = "rgba(10,20,50,0.9)"; g.lineWidth = 10; g.beginPath(); g.moveTo(0, Y(2.36)); g.lineTo(S, Y(2.36)); g.moveTo(0, Y(2.62)); g.lineTo(S, Y(2.62)); g.stroke();
  stitch([[-1.6, 2.41], [1.6, 2.41]]); stitch([[-1.6, 2.57], [1.6, 2.57]]);
  for (const x of [-1.2, -0.45, 0, 0.45, 1.2]) {
    g.fillStyle = "#3a64ac"; g.fillRect(X(x) - 34, Y(2.68), 68, Y(2.3) - Y(2.68)); g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(X(x) - 34, Y(2.68), 68, Y(2.3) - Y(2.68));
    stitch([[x, 2.66], [x, 2.32]], "#f0a040", 6, [14, 10]);
  }
  g.fillStyle = "#b07a44"; rr(g, X(0.6), Y(2.6), X(1.05) - X(0.6), Y(2.38) - Y(2.6), 12); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  txt(g, "BEANS 501", (X(0.6) + X(1.05)) / 2, (Y(2.6) + Y(2.38)) / 2, 40, "#4a2810", { font: SERIF });
}));
/** the striped tee above the jeans (horizontal stripes, 1 m tile) */
export const teeTex = () => ctex("asTee", 256, 256, (g) => {
  g.fillStyle = "#ffcf3a"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#e8473a"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 64 + 8, 256, 26);
  g.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 64 + 30, 256, 4);
});

// ============================== BRAIN HQ ==============================
/** the back + side walls: honey wood wainscot to 0.8 m, a stale sage wallpaper with tiny neuron sprigs above, a picture
 *  rail (tile = 1 m wide x 3 m tall) */
export const hqWallTex = () => ctex("asHqWall", 512, 1536, (g, r) => {
  const H = 1536, py = H / 3;
  g.fillStyle = "#b9c9a4"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(160,180,140,0.45)"; g.fillRect(x, 0, 30, H); }
  // tiny neuron sprigs
  for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 100 + 40;
    g.strokeStyle = "rgba(120,90,110,0.55)"; g.lineWidth = 3; g.fillStyle = "rgba(200,120,150,0.6)";
    g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + j; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14 * Math.cos(a + 0.4), y + 14 * Math.sin(a + 0.4), x + 22 * Math.cos(a), y + 22 * Math.sin(a)); g.stroke(); }
  }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(90,100,70,${r() * 0.08})`; g.fillRect(r() * 512, r() * H, 6, 6); }
  // a stain (stale office)
  const st = g.createRadialGradient(360, 300, 4, 360, 300, 90); st.addColorStop(0, "rgba(150,130,70,0.25)"); st.addColorStop(1, "rgba(150,130,70,0)"); g.fillStyle = st; g.fillRect(250, 200, 220, 220);
  const d0 = H - 0.85 * py;
  g.fillStyle = "#b07440"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 128) {
    g.fillStyle = "#9a6232"; rr(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.7)"; g.lineWidth = 4; rr(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.stroke();
    g.fillStyle = "rgba(255,220,160,0.25)"; g.fillRect(x + 20, d0 + 34, 88, 6);
  }
  g.fillStyle = "#7a4a22"; g.fillRect(0, d0 - 16, 512, 18); g.fillStyle = INK; g.fillRect(0, d0 - 18, 512, 4);
  g.fillStyle = "#6a3c1a"; g.fillRect(0, H - 26, 512, 26);
  g.fillStyle = "#7a4a22"; g.fillRect(0, 0.2 * py, 512, 10); // picture rail (y 2.8)
});
/** dusty floorboards (1 m tile) */
export const hqFloorTex = () => ctex("asHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c08a54", "#b47e4a", "#c99460", "#ad7644"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512);
    const yj = r() * 512; g.fillRect(i * w, yj, w, 3);
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.05 + r() * 0.12})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, TAU); g.fill(); }
});
/** filing-cabinet drawer labels (4 drawers per texture, i picks a set) */
export const cabTex = (i: number) => no(ctex("asCab" + i, 256, 512, (g) => {
  const sets = [["MEMORIES", "(MISC.)", "SONG LYRICS", "(WRONG)", "EMBARRASSING", "MOMENTS", "WHERE I PUT", "MY KEYS"], ["FACES", "(NO NAMES)", "SMELLS", "1998-NOW", "DREAMS", "(WEIRD)", "PASSWORDS", "(FORGOTTEN)"]];
  const L = sets[i % 2];
  g.fillStyle = "#7d8c86"; g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 4; k++) {
    const y = k * 128;
    g.fillStyle = "#8e9e98"; rr(g, 10, y + 8, 236, 112, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; rr(g, 10, y + 8, 236, 112, 10); g.stroke();
    g.fillStyle = "#c8c2a8"; g.fillRect(60, y + 22, 136, 50); g.strokeStyle = "#3a3a3a"; g.lineWidth = 3; g.strokeRect(60, y + 22, 136, 50);
    txt(g, L[k * 2], 128, y + 38, 19, INK, { max: 128 }); txt(g, L[k * 2 + 1], 128, y + 60, 16, "#5a2a2a", { w: 700, max: 128 });
    g.fillStyle = "#d8d0b8"; rr(g, 88, y + 84, 80, 18, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; rr(g, 88, y + 84, 80, 18, 8); g.stroke();
  }
}));
/** the office clock face (stuck at 3:00 - it's that kind of afternoon) */
export const clockTex = () => no(ctex("asClock", 256, 256, (g) => {
  g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(128 + 96 * Math.sin(a), 128 - 96 * Math.cos(a)); g.lineTo(128 + 110 * Math.sin(a), 128 - 110 * Math.cos(a)); g.stroke(); }
  txt(g, "BRAIN TIME", 128, 178, 18, "#a03030", { w: 800 });
}));
/** "EMPLOYEE OF THE MONTH: THE NOSE" (a gilt frame, a proud cartoon nose with a little tie) */
export const eomTex = () => no(ctex("asEom", 384, 512, (g) => {
  g.fillStyle = "#c8962a"; g.fillRect(0, 0, 384, 512); g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 374, 502);
  g.strokeStyle = "#f0d070"; g.lineWidth = 8; g.strokeRect(22, 22, 340, 468);
  g.fillStyle = "#f4ead2"; g.fillRect(34, 34, 316, 444);
  txt(g, "EMPLOYEE", 192, 70, 40, "#8a1c1c", { font: SERIF }); txt(g, "OF THE MONTH", 192, 110, 32, "#8a1c1c", { font: SERIF });
  g.fillStyle = "#bfe0f0"; g.fillRect(70, 140, 244, 240); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(70, 140, 244, 240);
  // the nose: a big friendly nose with eyes, a tiny tie
  g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = "#f3b48e";
  g.beginPath(); g.moveTo(170, 175); g.bezierCurveTo(150, 250, 120, 300, 140, 325); g.bezierCurveTo(160, 345, 230, 345, 250, 322); g.bezierCurveTo(265, 300, 230, 250, 215, 175); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(170, 322, 11, 7, 0.3, 0, TAU); g.ellipse(222, 322, 11, 7, -0.3, 0, TAU); g.fill();
  g.beginPath(); g.arc(165, 200, 9, 0, TAU); g.arc(222, 200, 9, 0, TAU); g.fill();
  g.fillStyle = "#d83a3a"; g.beginPath(); g.moveTo(186, 345); g.lineTo(204, 345); g.lineTo(212, 378); g.lineTo(195, 392); g.lineTo(178, 378); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke();
  txt(g, "THE NOSE", 192, 420, 46, INK, { font: SERIF });
  txt(g, "“Always picks up”", 192, 458, 22, "#5a4a3a", { font: SERIF, w: 400 });
}));
/** cork board "SHIFT ROTA" + notes */
export const rotaTex = () => no(ctex("asRota", 512, 384, (g, r) => {
  g.fillStyle = "#c89a5a"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${120 + r() * 60},${70 + r() * 40},30,0.4)`; g.fillRect(r() * 512, r() * 384, 2, 2); }
  g.strokeStyle = "#6a3c1a"; g.lineWidth = 20; g.strokeRect(10, 10, 492, 364);
  const note = (x: number, y: number, rot: number, col: string, a: string, b: string, c2 = "") => {
    g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.fillRect(-80, -55, 160, 110);
    txt(g, a, 0, -26, 20, INK, { font: HAND, max: 150 }); txt(g, b, 0, 2, 18, INK, { font: HAND, w: 700, max: 150 }); if (c2) txt(g, c2, 0, 28, 18, "#a03030", { font: HAND, w: 700, max: 150 });
    g.fillStyle = "#d83a3a"; g.beginPath(); g.arc(0, -46, 8, 0, TAU); g.fill(); g.restore();
  };
  note(130, 110, -0.08, "#fff6a0", "SHIFT ROTA", "DAY: US", "NIGHT: ALSO US");
  note(370, 100, 0.07, "#bfe8ff", "WHO ATE MY", "YOGURT??", "- MOE");
  note(140, 270, 0.05, "#ffd0e0", "REMEMBER:", "BREATHING", "(AUTOMATIC)");
  note(375, 268, -0.06, "#d0ffc0", "FOOT LINE", "ALWAYS ON", "✓ ✓ ✓");
}));
/** the "BRAIN HQ" marquee sign: lettering on a plum board; bulbs are geometry (so they can light up) */
export const hqSignTex = () => no(ctex("asHqSign", 1024, 256, (g) => {
  g.fillStyle = "#5a2a5a"; rr(g, 4, 4, 1016, 248, 60); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; rr(g, 4, 4, 1016, 248, 60); g.stroke();
  g.strokeStyle = "#f2c8e0"; g.lineWidth = 6; rr(g, 26, 26, 972, 204, 44); g.stroke();
  txt(g, "BRAIN HQ", 512, 132, 150, "#ffe6f2", { font: SERIF, stroke: 14, sc: "#2a0c2a" });
}));
/** a little "PLEASE HOLD" sign + water-cooler and coffee labels (i: 0 hold, 1 cooler, 2 coffee) */
export const hqLabelTex = (i: number) => no(ctex("asHqLab" + i, 256, 128, (g) => {
  g.fillStyle = ["#fbf6e8", "#dff2ff", "#3a2418"][i]; rr(g, 4, 4, 248, 120, 14); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; rr(g, 4, 4, 248, 120, 14); g.stroke();
  if (i === 0) { txt(g, "PLEASE HOLD", 128, 50, 30, INK); txt(g, "(your call matters)", 128, 90, 20, "#5a5a5a", { w: 600 }); }
  if (i === 1) { txt(g, "SPINAL FLUID", 128, 48, 28, "#1f4fa8"); txt(g, "(just water)", 128, 90, 22, "#3a6aa8", { w: 600 }); }
  if (i === 2) { txt(g, "COFFEE", 128, 52, 44, "#f8dc8a"); txt(g, "decaf?? never", 128, 94, 20, "#f0c0a0", { w: 700 }); }
}));
/** the far horizon band of the leg world (pink muscle hills + the chalk-white femur cliffs; transparent sky) */
export const horizonTex = () => ctex("asHorizon", 2048, 256, (g, r) => {
  g.clearRect(0, 0, 2048, 256);
  const layer = (base: number, amp: number, col: string, ink: string, seed: number) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 256);
    const ys: number[] = [];
    for (let x = 0; x <= 2048; x += 16) { const y = base - amp * (0.5 + 0.3 * Math.sin(x * 0.006 + seed) + 0.2 * Math.sin(x * 0.017 + seed * 2)); ys.push(y); g.lineTo(x, y); }
    g.lineTo(2048, 256); g.closePath(); g.fill();
    g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); ys.forEach((y, i) => (i ? g.lineTo(i * 16, y) : g.moveTo(0, y))); g.stroke();
  };
  layer(170, 110, "#e9a0a6", "rgba(70,20,40,0.7)", 1.0);
  layer(210, 70, "#e48f98", "rgba(70,20,40,0.8)", 3.0);
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,230,160,0.8)"; const x = r() * 2048, y = 215 + r() * 30; g.beginPath(); g.arc(x, y, 5 + r() * 6, 0, TAU); g.fill(); }
});
