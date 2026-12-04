// OWNER: agent b (interior). The painted Canvas2D pictures of THE PROPS (static, cached by key via ctex). Generic, no brands.
//   roadSignTex   the green motorway boards "ARMS" (a drawn arrow up-left) / "LEGS" (a drawn arrow up-right): white letters + border
//   townSignTex   the cream town banner "STOMACH" (warm red letters, a drawn butterfly at each end)
//   sbSignTex     the yellow hard-hat construction sign "SECOND / BRAIN" (a hazard-striped border, a drawn hard hat each side)
//   sbBackTex     its plain grey back (braces)
//   clipTex       the running-order clipboard (squiggle lines, NO words)
//   capeTex / tutuTex / starSuitTex   costume cut-outs on hangers (alpha)
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { INK, rr, vgrad, word, rivet, clampT } from "./body_art";
import { drawButterfly } from "./fx_port";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const arrowDiag = (g: G, x: number, y: number, s: number, dir: -1 | 1, col: string) => {
  // a bold arrow pointing up-left (dir -1) or up-right (dir 1): shaft + a fat head
  g.save(); g.translate(x, y); g.rotate(dir * Math.PI / 4); g.fillStyle = col; g.lineJoin = "round";
  g.beginPath(); g.moveTo(0, -s * 0.62); g.lineTo(s * 0.44, -s * 0.12); g.lineTo(s * 0.15, -s * 0.12); g.lineTo(s * 0.15, s * 0.56); g.lineTo(-s * 0.15, s * 0.56); g.lineTo(-s * 0.15, -s * 0.12); g.lineTo(-s * 0.44, -s * 0.12); g.closePath(); g.fill();
  g.restore();
};
/** road boards: ROADBOARD m (the canvas aspect matches) */
export const ROADBOARD = { w: 2.4, h: 0.7 };
export const roadSignTex = (kind: "arms" | "legs") => clampT(ctex(`bfp_road_${kind}`, 1536, 448, (g) => {
  const W = 1536, H = 448;
  g.clearRect(0, 0, W, H);
  rr(g, 2, 2, W - 4, H - 4, 46); g.fillStyle = INK; g.fill();
  rr(g, 12, 12, W - 24, H - 24, 38); g.fillStyle = vgrad(g, 0, H, ["#2f8a54", "#21784a", "#1a6640"]); g.fill();
  rr(g, 30, 30, W - 60, H - 60, 26); g.strokeStyle = "#ffffff"; g.lineWidth = 14; g.stroke();
  const arms = kind === "arms", ax = arms ? 205 : W - 205;
  g.fillStyle = "#ffffff"; arrowDiag(g, ax, H / 2 + 6, 250, arms ? -1 : 1, "#ffffff");
  word(g, arms ? "ARMS" : "LEGS", arms ? 860 : W - 860, H / 2 + 12, 360, "#ffffff", { maxW: 1000 });
  g.fillStyle = "rgba(255,255,255,0.08)"; g.beginPath(); g.ellipse(W * 0.4, 50, W * 0.5, 50, 0, 0, TAU); g.fill();
}));
export const roadBackTex = () => ctex("bfp_roadback", 128, 64, (g) => { g.fillStyle = "#8a909c"; g.fillRect(0, 0, 128, 64); g.strokeStyle = "#6a707c"; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 8 + i * 16); g.lineTo(128, 8 + i * 16); g.stroke(); } });
/** the town banner: TOWNBOARD m */
export const TOWNBOARD = { w: 2.1, h: 0.56 }; // QA-A A#2: narrower (no end butterflies) so the whole word fits every gut framing
export const townSignTex = () => clampT(ctex("bfp_town2", 1664, 442, (g) => {
  const W = 1664, H = 442;
  g.clearRect(0, 0, W, H);
  rr(g, 2, 2, W - 4, H - 4, 70); g.fillStyle = INK; g.fill();
  rr(g, 14, 14, W - 28, H - 28, 60); g.fillStyle = vgrad(g, 0, H, ["#fff8ea", "#fbe8cc"]); g.fill();
  rr(g, 34, 34, W - 68, H - 68, 44); g.strokeStyle = "#e07a8a"; g.lineWidth = 10; g.stroke();
  word(g, "STOMACH", W / 2, H / 2 + 18, 360, "#c8283a", { stroke: 0, maxW: 1480 });
}));
/** the SECOND BRAIN sign: SBBOARD m */
export const SBBOARD = { w: 1.95, h: 0.95 };
const hardHat = (g: G, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.lineJoin = "round";
  g.beginPath(); g.moveTo(-s * 0.5, s * 0.15); g.quadraticCurveTo(-s * 0.48, -s * 0.5, 0, -s * 0.52); g.quadraticCurveTo(s * 0.48, -s * 0.5, s * 0.5, s * 0.15); g.closePath();
  g.fillStyle = "#ffcc1e"; g.fill(); g.strokeStyle = INK; g.lineWidth = s * 0.08; g.stroke();
  rr(g, -s * 0.7, s * 0.1, s * 1.4, s * 0.18, s * 0.08); g.fillStyle = "#ffcc1e"; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(0, -s * 0.5); g.lineTo(0, s * 0.1); g.lineWidth = s * 0.1; g.stroke();
  g.restore();
};
export const sbSignTex = () => clampT(ctex("bfp_sb", 1536, 748, (g) => {
  const W = 1536, H = 748;
  g.clearRect(0, 0, W, H);
  rr(g, 2, 2, W - 4, H - 4, 40); g.fillStyle = INK; g.fill();
  // the hazard-striped border
  g.save(); rr(g, 12, 12, W - 24, H - 24, 32); g.clip();
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, W, H); g.fillStyle = "#1d1a20";
  for (let k = -12; k < 30; k++) { g.beginPath(); g.moveTo(k * 90, 0); g.lineTo(k * 90 + 45, 0); g.lineTo(k * 90 + 45 + H, H); g.lineTo(k * 90 + H, H); g.closePath(); g.fill(); }
  g.restore();
  rr(g, 62, 62, W - 124, H - 124, 22); g.fillStyle = vgrad(g, 62, H - 62, ["#ffdc3a", "#ffcc1e", "#f4b814"]); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  word(g, "SECOND", W / 2, 232, 300, INK, { maxW: W - 230 });
  word(g, "BRAIN", W / 2, 506, 300, INK, { maxW: 880 });
  hardHat(g, 172, 500, 138); hardHat(g, W - 172, 500, 138);
  for (const [x, y] of [[96, 96], [W - 96, 96], [96, H - 96], [W - 96, H - 96]]) rivet(g, x, y, 12);
}));
export const sbBackTex = () => clampT(ctex("bfp_sbback", 512, 256, (g) => {
  g.fillStyle = "#7a808c"; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#5a606c"; g.lineWidth = 18; g.strokeRect(9, 9, 494, 238);
  g.beginPath(); g.moveTo(20, 20); g.lineTo(492, 236); g.moveTo(492, 20); g.lineTo(20, 236); g.stroke();
}));
/** the running-order clipboard (squiggles only) */
export const clipTex = () => clampT(ctex("bfp_clip", 256, 352, (g) => {
  rr(g, 0, 0, 256, 352, 20); g.fillStyle = "#a8743e"; g.fill();
  g.fillStyle = "#fffaf0"; g.fillRect(24, 40, 208, 290);
  g.fillStyle = "#cfd4de"; rr(g, 78, 12, 100, 44, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.strokeStyle = "#5a6a9a"; g.lineWidth = 5; g.lineCap = "round";
  for (let i = 0; i < 9; i++) { const y = 74 + i * 28, w = 90 + ((i * 37) % 80); g.beginPath(); g.moveTo(40, y); for (let x = 40; x < 40 + w; x += 12) g.lineTo(x, y + Math.sin(x * 0.4 + i) * 3); g.stroke(); }
  g.fillStyle = "#e0242a"; for (const y of [74, 158, 242]) { g.beginPath(); g.arc(210, y, 7, 0, TAU); g.fill(); }
}));
/** costume cut-outs on their hangers (alpha): 256 x 512 each */
const hanger = (g: G) => {
  g.strokeStyle = "#cfd4de"; g.lineWidth = 8; g.lineCap = "round";
  g.beginPath(); g.arc(128, 26, 16, Math.PI * 1.1, Math.PI * 2.2); g.stroke();
  g.beginPath(); g.moveTo(128, 44); g.lineTo(30, 92); g.lineTo(226, 92); g.closePath(); g.stroke();
};
export const capeTex = () => clampT(ctex("bfp_cape", 256, 512, (g) => {
  g.clearRect(0, 0, 256, 512); hanger(g);
  g.beginPath(); g.moveTo(60, 92); g.lineTo(196, 92); g.quadraticCurveTo(250, 300, 236, 500); g.lineTo(20, 500); g.quadraticCurveTo(6, 300, 60, 92); g.closePath();
  g.fillStyle = vgrad(g, 92, 500, ["#7a2a9a", "#5a1a7a"]); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 10; for (const x of [90, 140, 180]) { g.beginPath(); g.moveTo(x, 120); g.quadraticCurveTo(x - 10, 300, x - 6, 480); g.stroke(); }
  g.fillStyle = "#ffcc1e"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k / 10) * TAU, r = k % 2 ? 22 : 50; g.lineTo(128 + r * Math.cos(a), 240 + r * Math.sin(a)); } g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
}));
export const tutuTex = () => clampT(ctex("bfp_tutu", 256, 512, (g) => {
  g.clearRect(0, 0, 256, 512); hanger(g);
  g.fillStyle = "#ff9ac8"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(80, 92); g.lineTo(176, 92); g.lineTo(186, 250); g.lineTo(70, 250); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(70, 246);
  for (let k = 0; k <= 12; k++) { const x = 10 + (k / 12) * 236; g.lineTo(x, k % 2 ? 330 : 360); }
  g.lineTo(186, 246); g.closePath(); g.fillStyle = "#ffc8e4"; g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; for (const [x, y] of [[110, 150], [146, 190], [100, 210], [150, 130]]) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
}));
export const starSuitTex = () => clampT(ctex("bfp_starsuit", 256, 512, (g) => {
  g.clearRect(0, 0, 256, 512); hanger(g);
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k / 10) * TAU, r = k % 2 ? 56 : 122; g.lineTo(128 + r * Math.cos(a), 250 + r * Math.sin(a)); } g.closePath();
  g.fillStyle = vgrad(g, 120, 380, ["#ffe27a", "#f0b830"]); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(128, 236, 32, 22, 0, 0, TAU); g.fill();   // the face hole
  g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.beginPath(); g.moveTo(70, 210); g.lineTo(86, 196); g.stroke();
}));
export const tapeTex = () => ctex("bfp_tape", 64, 16, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 64, 16); g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(0, 12, 64, 4); });
void THREE;
