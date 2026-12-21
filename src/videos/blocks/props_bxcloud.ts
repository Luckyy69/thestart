// OWNER: agent b (props). THE BLOCK CLOUDS: far up over the houses, drawn as crisp ink-outlined cartoon cards (opaque cut-outs: they really cover the sun disc). Puffy, but on
// the crate rhythm: every cell is one fat square puff with a pressed crate stamp, so the row reads as "the game" when the last one clicks shut.
import * as THREE from "three";
import { Block } from "./story";
import { canvasTex } from "./props_kit";
import { drawStamp } from "./props_bxcrate";
import { NOINK } from "../bridge/ink";
type G = CanvasRenderingContext2D;
const C = 420, PAD = 60;
/** the silhouette: a rounded slab + round puffs (top big, sides + foot small) */
const shape = (n: number, seed: number) => {
  const W = n * C, q: [number, number, number][] = [], h = (k: number) => { const s = Math.sin(seed * 91.7 + k * 47.3) * 43758.5; return s - Math.floor(s); };
  for (let i = 0; i < n; i++) { const x = PAD + i * C; q.push([x + C * 0.24, PAD + C * 0.3, C * (0.2 + 0.03 * h(i))], [x + C * 0.53, PAD + C * 0.23, C * (0.215 + 0.02 * h(i + 5))], [x + C * 0.79, PAD + C * 0.32, C * (0.18 + 0.02 * h(i + 9))]); for (let j = 0; j < 4; j++) q.push([x + C * (0.14 + 0.24 * j), PAD + C * 0.83, C * 0.125]); }
  q.push([PAD + C * 0.15, PAD + C * 0.6, C * 0.145], [PAD + W - C * 0.15, PAD + C * 0.6, C * 0.145]);
  return q;
};
const cloudMap = (b: Block, dusk: boolean) => canvasTex(`bxCloud|${b.n}|${b.stamp}|${dusk}|${b.c}`, b.n * C + 2 * PAD, C + 2 * PAD, (g: G) => {
  const W = b.n * C, q = shape(b.n, b.c + 1), path = (e: number) => { g.beginPath(); g.roundRect(PAD + C * 0.09 - e, PAD + C * 0.3 - e, W - C * 0.18 + 2 * e, C * 0.56 + 2 * e, C * 0.15 + e); g.fill(); for (const [x, y, r] of q) { g.beginPath(); g.arc(x, y, r + e, 0, 7); g.fill(); } };
  const pal = dusk ? { ink: "#1d1440", a: "#b9a4ff", b: "#7f69d8", c: "#54409f", hi: "#e2d6ff", st: "#fff0c8" } : { ink: "#2a1836", a: "#ffffff", b: "#ffe9d6", c: "#ffab92", hi: "#ffffff", st: "#ff9d86" };
  g.fillStyle = pal.ink; path(11);
  // the body: painted on its own layer, then clipped to the silhouette
  const cv = document.createElement("canvas"); cv.width = g.canvas.width; cv.height = g.canvas.height; const s = cv.getContext("2d")!; const g0 = g; g = s; g.fillStyle = "#fff"; path(0); g.globalCompositeOperation = "source-in";
  const L = g.createLinearGradient(0, PAD, 0, PAD + C); L.addColorStop(0, pal.a); L.addColorStop(0.5, pal.b); L.addColorStop(1, pal.c); g.fillStyle = L; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = "source-atop";
  // round form: every top puff gets its own soft light from the upper left; the foot puffs a rosy shade
  for (const [x, y, r] of q) if (r > C * 0.17) { const R = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r * 1.02); R.addColorStop(0, pal.hi); R.addColorStop(0.62, dusk ? "rgba(185,164,255,0.55)" : "rgba(255,250,244,0.6)"); R.addColorStop(1, dusk ? "rgba(127,105,216,0)" : "rgba(255,226,206,0)"); g.fillStyle = R; g.beginPath(); g.arc(x, y, r * 1.02, 0, 7); g.fill(); }
  // two short round-capped puff curls per cell (a drawn cartoon cloud)
  g.lineCap = "round"; g.strokeStyle = dusk ? "rgba(60,42,130,0.55)" : "rgba(238,140,122,0.6)"; g.lineWidth = 11;
  for (let i = 0; i < b.n; i++) { const x = PAD + i * C; g.beginPath(); g.arc(x + C * 0.53, PAD + C * 0.25, C * 0.2, 0.12 * Math.PI, 0.42 * Math.PI); g.stroke(); g.beginPath(); g.arc(x + C * 0.24, PAD + C * 0.31, C * 0.19, 0.55 * Math.PI, 0.85 * Math.PI); g.stroke(); }
  const st = document.createElement("canvas"); st.width = st.height = 300; for (let i = 0; i < b.n; i++) { const k = st.getContext("2d")!; k.clearRect(0, 0, 300, 300); drawStamp(k, b.stamp, 150, 150, C * 0.15, pal.st); g.drawImage(st, PAD + (i + 0.5) * C - 150, PAD + C * 0.6 - 150); }
  g0.drawImage(cv, 0, 0);
});
export const cloudMesh = (b: Block, u: number) => {
  const k = (C + 2 * PAD) / C, w = (b.n + (2 * PAD) / C) * u, m = new THREE.Mesh(new THREE.PlaneGeometry(w, k * u), new THREE.MeshBasicMaterial({ map: cloudMap(b, b.id === "q9"), alphaTest: 0.5, transparent: false, fog: false }));
  m.position.y = u * 0.5; m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 2; return m;
};
