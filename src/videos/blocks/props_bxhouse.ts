// OWNER: agent b (props). THE CANDY HOUSES: five different little houses that share the crate silhouette (1 u wide, a rounded block body), so they read as blocks in a row:
// own roof each (dome, double tier, big moon hood, rounded gable, barrel), scalloped eaves, round windows (they JIGGLE: story jig) with flower boxes, a round-top door.
import * as THREE from "three";
import { BX_PAL as P, Block, Stamp } from "./story";
import { canvasTex, decal, rbox, sph, cylZ, ringZ, T, merge, extrude, tint } from "./props_kit";
import { dk, lt, mixC, tintY, pressStamp } from "./props_bxcrate";
type Geo = THREE.BufferGeometry;
const ROOF = ["#7b3fc0", "#e2553c", "#8a3fd0", "#2f6fd0", "#e0487a"], DOOR = ["#ffc53d", "#2f8fd0", "#2fb8b0", "#ff7f5a", "#ffd23a"], FLOW = ["#ffd23a", "#ff72b0", "#fff0d4", "#ff72b0", "#ff8a5a"];
const arch = (w: number, h: number) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.closePath(); return s; };
/** a rounded gable (a fat soft triangle) */
const gable = (w: number, h: number, r: number) => { const s = new THREE.Shape(), a = Math.atan2(h, w / 2), dx = Math.cos(a) * r, dy = Math.sin(a) * r; s.moveTo(-w / 2 + r, 0); s.lineTo(w / 2 - r, 0); s.quadraticCurveTo(w / 2, 0, w / 2 - dx, dy); s.lineTo(dx * 1.5, h - dy * 1.5); s.quadraticCurveTo(0, h, -dx * 1.5, h - dy * 1.5); s.lineTo(-w / 2 + dx, dy); s.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0); return s; };
export const houseGeo = (b: Block, u: number) => {
  const i = b.c, g: Geo[] = [], roof = ROOF[i], rh = lt(roof, 0.12), rd = dk(roof, 0.6), y0 = u * 1.06;
  g.push(tintY(T(rbox(u * 0.95, u * 1.12, u * 0.8, u * 0.12, 5), 0, u * 0.56, 0), dk(b.col, 0.66), lt(b.col, 0.12), 0, u * 1.1));
  g.push(tint(T(rbox(u * 0.98, u * 0.13, u * 0.86, u * 0.055, 4), 0, u * 0.065, 0), dk(b.col, 0.5)));
  const R = (q: Geo, a = 0, z = 1) => g.push(tintY(q, rd, rh, y0 + a * u, y0 + z * u * 0.6));
  if (i === 0) { const s = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2); s.scale(u * 0.5, u * 0.56, u * 0.46); R(T(s, 0, y0 + u * 0.06, 0)); g.push(tint(sph(u * 0.075, 0, y0 + u * 0.66, 0), P.dayTag)); }
  else if (i === 1) { R(T(rbox(u, u * 0.32, u * 0.92, u * 0.15, 5), 0, y0 + u * 0.16, 0)); R(T(rbox(u * 0.64, u * 0.3, u * 0.7, u * 0.14, 5), 0, y0 + u * 0.4, 0)); }
  else if (i === 2) { R(T(rbox(u, u * 0.44, u * 0.92, u * 0.21, 6), 0, y0 + u * 0.2, 0)); R(T(rbox(u * 0.58, u * 0.26, u * 0.66, u * 0.125, 5), 0, y0 + u * 0.5, 0)); }
  else if (i === 3) R(T(extrude(gable(u * 1.0, u * 0.66, u * 0.14), u * 0.92, u * 0.05, 4), 0, y0 + u * 0.03, 0));
  else { const s = new THREE.CylinderGeometry(u * 0.5, u * 0.5, u * 0.92, 48, 1, false, -Math.PI / 2, Math.PI); s.rotateX(-Math.PI / 2); s.scale(1, 0.92, 1); R(T(s, 0, y0 + u * 0.05, 0)); R(T(rbox(u, u * 0.14, u * 0.94, u * 0.06, 4), 0, y0 + u * 0.06, 0)); }
  // scalloped eaves: round drops in two candy tones
  for (let k = 0; k < 6; k++) g.push(tint(sph(u * 0.088, (k - 2.5) * u * 0.163, y0 + u * 0.015, u * 0.41, 1, 0.85, 0.45, 22), k % 2 ? "#fff0d4" : rh));
  // the door: a round-top leaf in a cream frame, a round pane, a step
  g.push(tint(T(extrude(arch(u * 0.33, u * 0.55), u * 0.05, u * 0.012), 0, u * 0.1, u * 0.41), "#fff0d4")); g.push(tintY(T(extrude(arch(u * 0.25, u * 0.49), u * 0.05, u * 0.012), 0, u * 0.1, u * 0.435), dk(DOOR[i], 0.7), DOOR[i], u * 0.1, u * 0.5));
  g.push(tint(T(rbox(u * 0.42, u * 0.09, u * 0.2, u * 0.035, 3), 0, u * 0.045, u * 0.46), mixC(P.plazaRing, "#ffffff", 0.2)));
  g.push(tint(ringZ(u * 0.052, u * 0.014, 0, u * 0.43, u * 0.462, 28, 10), '#fff0d4')); g.push(tint(cylZ(u * 0.05, u * 0.01, 0, u * 0.43, u * 0.462), '#ffe9a0')); g.push(tint(sph(u * 0.02, u * 0.085, u * 0.27, u * 0.47), P.dayTag));
  // flower boxes under the windows
  for (const s of [-1, 1]) { g.push(tint(T(rbox(u * 0.27, u * 0.09, u * 0.12, u * 0.04, 3), s * u * 0.3, u * 0.525, u * 0.44), rd)); for (let k = 0; k < 3; k++) g.push(tint(sph(u * 0.05, s * u * 0.3 + (k - 1) * u * 0.08, u * 0.59, u * 0.46, 1, 1, 0.8, 16), k === 1 ? "#5fcf62" : FLOW[i])); }
  return merge(g, true);
};
const winMap = () => canvasTex("bxWin", 256, 256, (g) => {
  const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "#ffd873"); q.addColorStop(1, "#fff3bd"); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,170,90,0.45)"; g.beginPath(); g.ellipse(128, 236, 120, 62, 0, 0, 7); g.fill();
  // a fat cream cross bar (four round panes) + a soft glass glint
  g.strokeStyle = "#fff0d4"; g.lineWidth = 24; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(78, 78, 13, 25, 0.75, 0, 7); g.fill();
});
export const houseWins = (u: number, i: number) => [-0.3, 0.3].map((x) => {
  const w = new THREE.Mesh(new THREE.CircleGeometry(u * 0.125, 40), new THREE.MeshBasicMaterial({ map: winMap() })); w.position.set(x * u, u * 0.74, u * 0.408);
  w.add(new THREE.Mesh(ringZ(u * 0.135, u * 0.028), new THREE.MeshPhongMaterial({ color: i % 2 ? "#ffffff" : "#fff0d4", emissive: "#5a4030" }))); return w;
});
/** the roof medallion: the crate stamp on a cream-edged disc */
export const houseSign = (s: Stamp, u: number, i: number) => {
  const y = [1.27, 1.22, 1.27, 1.3, 1.29][i], d = decal(u * 0.34, u * 0.34, canvasTex(`bxHs|${s}|${i}`, 256, 256, (g) => { g.fillStyle = "#fff0d4"; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.fillStyle = dk(ROOF[i], 0.7); g.beginPath(); g.arc(128, 128, 98, 0, 7); g.fill(); pressStamp(g, s, 128, 128, 56, ROOF[i]); }));
  d.position.set(0, u * y, u * [0.47, 0.475, 0.475, 0.475, 0.475][i]); return d;
};
