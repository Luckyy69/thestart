// OWNER: agent b (interior). Canvas2D textures for the "Morning Giant" props (all generic: no logos, brands or real text
// beyond the gag words). Each is cached by key (bridge ctex); dynamic ones (the counter, the tape readout) cache one texture
// per value, so a canvas is only ever drawn once.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

type G = CanvasRenderingContext2D;
export const INK = "#241726";
const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const star = (g: G, x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => { g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = (k / (n * 2)) * Math.PI * 2 + rot, q = k % 2 ? r : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); };
const otxt = (g: G, s: string, x: number, y: number, px: number, fill: string, lw: number, ink = INK) => {
  g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (lw > 0) { g.strokeStyle = ink; g.lineWidth = lw; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
};

/** the fitted sheet: pale sky blue with little yellow stars + moons (tiles) */
export const sheetTex = () => ctex("tlp_sheet", 512, 512, (g, r) => {
  g.fillStyle = "#bfe0f6"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) {
    const x = (i % 6) * 85 + 30 + ((i / 6) | 0) % 2 * 40, y = ((i / 6) | 0) * 170 + 50 + r() * 30;
    if (i % 3 === 0) { g.fillStyle = "#ffe27a"; g.beginPath(); g.arc(x, y, 18, 0, Math.PI * 2); g.fill(); g.fillStyle = "#bfe0f6"; g.beginPath(); g.arc(x + 9, y - 6, 16, 0, Math.PI * 2); g.fill(); }
    else { g.fillStyle = "#ffd85a"; star(g, x, y, 16, 7); g.fill(); }
  }
  g.strokeStyle = "rgba(120,160,200,0.35)"; g.lineWidth = 3; for (let y = 0; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y + 2); g.lineTo(512, y + 2); g.stroke(); }
});

/** the wall clock face (12 bold ticks, 12 / 3 / 6 / 9) */
export const clockTex = () => clampT(ctex("tlp_clock2", 1024, 1024, (g) => {
  const c = 512;
  g.fillStyle = "#fff6e0"; g.beginPath(); g.arc(c, c, 510, 0, Math.PI * 2); g.fill();
  const gr = g.createRadialGradient(c, c, 300, c, c, 510); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(220,190,140,0.35)"); g.fillStyle = gr; g.fill();
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * Math.PI * 2, big = k % 5 === 0, r0 = big ? 400 : 445, r1 = 478;
    g.strokeStyle = INK; g.lineWidth = big ? 22 : 7; g.lineCap = "round";
    g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
  }
  // no numerals (the clock may sit near the watermark corner): a red dot at 12 + coloured quarter dots
  for (const [a, col, r0] of [[0, "#e8503a", 60], [0.25, "#3f7fd6", 40], [0.5, "#3aa84a", 40], [0.75, "#ffb02a", 40]] as const) { g.fillStyle = col; g.beginPath(); g.arc(c + Math.sin(a * Math.PI * 2) * 320, c - Math.cos(a * Math.PI * 2) * 320, r0, 0, Math.PI * 2); g.fill(); }
}));

/** a pencil / crayon stroke (alpha): graphite grain, a heavier start + a flick at the end */
export type MarkKind = "pencil" | "lo" | "red" | "blue" | "green" | "orange" | "chalk";
export const markTex = (kind: MarkKind) => clampT(ctex(`tlp_mark_${kind}`, 512, 64, (g, r) => {
  const col = { pencil: [40, 36, 48], lo: [62, 58, 72], red: [214, 46, 40], blue: [40, 96, 210], green: [40, 150, 70], orange: [240, 130, 30], chalk: [252, 250, 242] }[kind];
  for (let i = 0; i < 900; i++) {
    const x = 8 + r() * 496, u = x / 512, w = 22 - 6 * u + (u < 0.06 ? 6 : 0), y = 32 + (r() - 0.5) * w + Math.sin(u * 9) * 2;
    const a = 0.55 + 0.45 * r();
    g.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${a})`; g.fillRect(x, y - 2, 3 + r() * 5, 3 + r() * 2);
  }
  g.strokeStyle = `rgb(${col[0]},${col[1]},${col[2]})`; g.lineCap = "round"; g.lineWidth = 16;
  g.beginPath(); g.moveTo(14, 33); g.quadraticCurveTo(256, 30, 494, 34); g.stroke();
}));

/** the toy box: red painted wood with yellow stars */
export const toyBoxTex = () => ctex("tlp_toybox", 512, 512, (g) => {
  g.fillStyle = "#e0463a"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(0,0,0,0.08)"; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 512, 4);
  g.fillStyle = "#ffd447"; g.strokeStyle = INK; g.lineWidth = 6;
  for (const [x, y, s] of [[140, 170, 70], [360, 300, 90], [180, 400, 50], [400, 110, 45]] as const) { star(g, x, y, s, s * 0.45); g.fill(); g.stroke(); }
});

/** the paddling pool water: bright aqua with a white caustic net */
export const poolWaterTex = () => ctex("tlp_poolwater", 1024, 1024, (g, r) => {
  g.fillStyle = "#58cdf0"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 220; i++) {
    const x = r() * 1024, y = r() * 1024, s = 30 + r() * 60;
    g.strokeStyle = `rgba(235,255,255,${0.35 + 0.4 * r()})`; g.lineWidth = 4 + r() * 5;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + s, y - s * 0.4, x + s * 1.2, y + s * 0.5, x + s * 2, y + r() * 20); g.stroke();
  }
});

/** the capsule hull: off-white panels with seams + rivets, scorched streaks from the heat shield up (u around, v up) */
export const capsuleTex = () => ctex("tlp_capsule", 1024, 1024, (g, r) => {
  g.fillStyle = "#e4e2dc"; g.fillRect(0, 0, 1024, 1024);
  // panel bands
  for (let v = 0; v < 1024; v += 170) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, v, 1024, 6); }
  for (let u = 0; u < 1024; u += 128) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(u, 0, 5, 1024); for (let v = 30; v < 1024; v += 56) { g.fillStyle = "rgba(60,60,70,0.4)"; g.beginPath(); g.arc(u + 18, v, 5, 0, Math.PI * 2); g.fill(); } }
  // scorch: dark at the bottom (v low = canvas bottom), streaking up
  const gr = g.createLinearGradient(0, 1024, 0, 0); gr.addColorStop(0, "rgba(50,30,20,0.85)"); gr.addColorStop(0.18, "rgba(80,50,30,0.5)"); gr.addColorStop(0.45, "rgba(90,60,40,0.12)"); gr.addColorStop(1, "rgba(90,60,40,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) { const x = r() * 1024, h = 150 + r() * 500, w = 6 + r() * 22; const s = g.createLinearGradient(0, 1024, 0, 1024 - h); s.addColorStop(0, "rgba(40,25,15,0.6)"); s.addColorStop(1, "rgba(40,25,15,0)"); g.fillStyle = s; g.fillRect(x, 1024 - h, w, h); }
});

/** the parachute canopy: 12 gores alternating orange / white (u around), a darker skirt band */
export const chuteTex = () => ctex("tlp_chute", 1024, 256, (g) => {
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#fbf6ee" : "#ff7426"; g.fillRect((i * 1024) / 12, 0, 1024 / 12 + 1, 256); }
  g.fillStyle = "rgba(0,0,0,0.18)"; for (let i = 0; i < 12; i++) g.fillRect((i * 1024) / 12 - 2, 0, 4, 256);
  g.fillStyle = "rgba(120,30,0,0.25)"; g.fillRect(0, 236, 1024, 20);
});

/** the deck chair fabric: blue + white stripes */
export const stripeTex = () => ctex("tlp_stripe", 256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff8ec" : "#2e7fd8"; g.fillRect(i * 32, 0, 32, 256); } });

/** GRAVITY's OUT OF OFFICE door-hanger (front): wood, big words, his grumpy face doodle + a little palm tree */
export const signTex = () => clampT(ctex("tlp_sign", 1024, 640, (g, r) => {
  const wood = g.createLinearGradient(0, 0, 0, 640); wood.addColorStop(0, "#e9b46a"); wood.addColorStop(1, "#d79a4e"); g.fillStyle = wood; g.fillRect(0, 0, 1024, 640);
  g.strokeStyle = "rgba(120,70,30,0.35)"; g.lineWidth = 3; for (let i = 0; i < 26; i++) { const y = r() * 640; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + 20 * (r() - 0.5), 700, y + 20 * (r() - 0.5), 1024, y + 10); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 18; rr(g, 14, 14, 996, 612, 50); g.stroke();
  g.strokeStyle = "rgba(255,240,210,0.7)"; g.lineWidth = 8; rr(g, 40, 40, 944, 560, 36); g.stroke();
  otxt(g, "OUT OF", 600, 200, 150, "#fff4dc", 22);
  otxt(g, "OFFICE", 600, 380, 170, "#fff4dc", 24);
  // GRAVITY's grumpy face doodle (a kettlebell with a scowl) on the left
  g.fillStyle = "#3a3842"; g.strokeStyle = INK; g.lineWidth = 10;
  g.beginPath(); g.arc(190, 300, 115, 0, Math.PI * 2); g.fill(); g.stroke();
  g.lineWidth = 22; g.strokeStyle = "#3a3842"; g.beginPath(); g.arc(190, 190, 55, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  g.fillStyle = "#fff"; for (const x of [150, 230]) { g.beginPath(); g.ellipse(x, 290, 22, 15, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = INK; for (const x of [150, 230]) { g.beginPath(); g.arc(x, 295, 9, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = "#fff"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.moveTo(118, 262); g.lineTo(175, 276); g.moveTo(262, 262); g.lineTo(205, 276); g.stroke();
  g.beginPath(); g.moveTo(155, 350); g.quadraticCurveTo(190, 330, 225, 350); g.stroke();
  // a tiny palm tree + sun: "on holiday"
  g.fillStyle = "#ffd447"; g.beginPath(); g.arc(560, 530, 34, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.strokeStyle = "#7a4a22"; g.lineWidth = 12; g.beginPath(); g.moveTo(680, 590); g.quadraticCurveTo(690, 530, 670, 480); g.stroke();
  g.fillStyle = "#3aa84a"; for (const a of [-2.6, -2.0, -1.2, -0.5]) { g.beginPath(); g.ellipse(670 + Math.cos(a) * 34, 480 + Math.sin(a) * 18, 40, 12, a, 0, Math.PI * 2); g.fill(); }
}));

/** the measuring tape blade: bright yellow, black cm ticks (every 1 cm, longer every 5 cm, red every 10 cm), 1 m per tile (v) */
export const tapeTex = () => ctex("tlp_tape", 128, 1024, (g) => {
  g.fillStyle = "#ffd21e"; g.fillRect(0, 0, 128, 1024);
  for (let i = 0; i < 100; i++) { const y = 1024 - (i / 100) * 1024, big = i % 5 === 0, red = i % 10 === 0; g.fillStyle = red ? "#d42a20" : INK; g.fillRect(0, y - 2, big ? 70 : 34, red ? 6 : 4); }
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, 0, 5, 1024); g.fillRect(123, 0, 5, 1024);
});

/** the tape's readout flag "+N cm" */
export const tapeFlagTex = (n: number) => clampT(ctex(`tlp_tapeflag_${n}`, 1024, 512, (g) => {
  g.fillStyle = INK; rr(g, 8, 8, 1008, 496, 90); g.fill();
  g.fillStyle = n >= 5 ? "#ffe23a" : "#fff3c0"; rr(g, 30, 30, 964, 452, 72); g.fill();
  otxt(g, `+${n} cm`, 512, 262, 260, n >= 5 ? "#e8402a" : INK, n >= 5 ? 18 : 0);
}));

/** the "23" counter board (shot 2): a cream score panel, a big number, "!" on 23 */
export const counterTex = (n: number) => clampT(ctex(`tlp_count_${n}`, 1024, 768, (g) => {
  g.fillStyle = INK; rr(g, 6, 6, 1012, 756, 110); g.fill();
  g.fillStyle = n >= 23 ? "#ffe066" : "#fff6dc"; rr(g, 34, 34, 956, 700, 88); g.fill();
  otxt(g, n >= 23 ? "23!" : String(n), 512, 400, n >= 23 ? 470 : 500, n >= 23 ? "#ff5a3a" : "#2fa8c0", 26);
}));

/** the tower's measuring STAFF (a giant version of the bedroom chart): cream, ticks every 10 cm, red band every metre; 1 m per tile */
export const staffTex = () => ctex("tlp_staff", 128, 512, (g) => {
  g.fillStyle = "#fff1cf"; g.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 10; i++) { const y = 512 - (i / 10) * 512, big = i === 5; g.fillStyle = INK; g.fillRect(0, y - 4, big ? 84 : 52, 8); }
  g.fillStyle = "#e0443a"; g.fillRect(0, 500, 128, 12);
  g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, 0, 6, 512); g.fillRect(122, 0, 6, 512);
});

/** the floating clipboard's page (scribbles, no words) */
export const pageTex = () => clampT(ctex("tlp_page", 256, 320, (g, r) => {
  g.fillStyle = "#fbfbf4"; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = "rgba(60,80,160,0.6)"; g.lineWidth = 5; g.lineCap = "round";
  for (let y = 50; y < 300; y += 34) { g.beginPath(); g.moveTo(26, y); let x = 26; while (x < 200 + r() * 30) { x += 14 + r() * 16; g.lineTo(x, y + (r() - 0.5) * 6); } g.stroke(); }
  g.strokeStyle = "#e0443a"; g.lineWidth = 7; g.beginPath(); g.moveTo(190, 270); g.lineTo(204, 286); g.lineTo(232, 248); g.stroke();
}));
