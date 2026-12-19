// OWNER: agent a (sets). THE GIANT MAP (shots 2, 4, 5): real coastline shapes ([lon, lat] outlines, hand-simplified) for the US mainland,
// pale Canada + Mexico + Cuba, snowy Alaska and the tiny KODIAK island, extruded MAP_LAND_Y with a rounded inked coast edge, one big painted
// canvas over everything (sea: shallows halo, soft graticule, wave marks, a compass rose WITHOUT letters; land: region colours, deserts,
// plains, forests, cartoon mountain glyphs, the Great Lakes + Hudson Bay), a separate crisp canvas for Kodiak (its close-ups), and an outer
// sea disc matching the canvas edge. No text, no state names.
import * as THREE from "three";
import { MAP_K, MAP_LAND_Y, MAP_LON0, MAP_LAT0, KODIAK_LL } from "./story";
import { ctex } from "../bridge/paint";
import { hm, hp } from "./sets_mat";

type LL = [number, number][];
// ---------------------------------------------------------------- outlines (lon, lat)
const US: LL = [[-124.7, 48.4], [-122.8, 49.0], [-95.2, 49.0], [-95.0, 49.4], [-94.6, 48.7], [-91.0, 48.2], [-89.6, 48.0], [-84.6, 46.5], [-82.5, 45.3],
  [-82.4, 43.0], [-79.2, 43.4], [-76.3, 44.2], [-74.7, 45.0], [-71.5, 45.0], [-70.0, 46.7], [-69.2, 47.4], [-67.8, 47.1], [-67.8, 45.7], [-67.0, 44.8],
  [-68.8, 44.3], [-70.2, 43.7], [-70.7, 42.7], [-70.0, 42.05], [-70.0, 41.8], [-71.4, 41.4], [-72.9, 41.2], [-74.0, 40.6], [-74.0, 39.7], [-74.9, 38.9],
  [-75.1, 38.3], [-75.9, 37.1], [-76.3, 36.9], [-75.5, 35.3], [-76.5, 34.6], [-77.9, 33.9], [-79.2, 33.2], [-80.8, 32.1], [-81.4, 30.7], [-81.2, 29.5],
  [-80.5, 28.0], [-80.0, 26.7], [-80.1, 25.6], [-80.6, 25.1], [-81.1, 25.2], [-81.8, 26.1], [-82.7, 27.5], [-82.8, 28.9], [-83.7, 29.9], [-84.4, 29.9],
  [-85.4, 29.7], [-86.5, 30.4], [-88.0, 30.4], [-89.4, 30.2], [-89.2, 29.0], [-90.4, 29.1], [-91.8, 29.5], [-93.8, 29.7], [-94.8, 29.3], [-96.4, 28.3],
  [-97.2, 27.6], [-97.4, 26.0], [-99.1, 26.4], [-99.5, 27.5], [-101.4, 29.8], [-102.4, 29.8], [-103.1, 29.0], [-104.5, 29.6], [-106.4, 31.8],
  [-108.2, 31.8], [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-117.3, 33.2], [-118.4, 33.8], [-119.2, 34.2], [-120.6, 34.6],
  [-120.9, 35.4], [-121.9, 36.6], [-122.5, 37.7], [-123.0, 38.3], [-123.8, 39.8], [-124.4, 40.4], [-124.1, 41.9], [-124.5, 42.8], [-124.0, 44.6],
  [-123.9, 46.2], [-124.1, 47.0]];
const CANADA: LL = [[-141, 60.3], [-139.0, 60.3], [-137.6, 59.2], [-135.4, 59.7], [-133.3, 58.4], [-131.5, 56.6], [-130.0, 55.9], [-130.5, 54.7],
  [-130.3, 54.0], [-129.0, 52.8], [-128.0, 51.6], [-127.2, 50.6], [-125.5, 50.1], [-124.0, 49.3], [-123.2, 49.0], [-122.8, 49.0], [-95.2, 49.0],
  [-95.0, 49.4], [-94.6, 48.7], [-91.0, 48.2], [-89.6, 48.0], [-84.6, 46.5], [-82.5, 45.3], [-82.4, 43.0], [-79.2, 43.4], [-76.3, 44.2], [-74.7, 45.0],
  [-71.5, 45.0], [-70.0, 46.7], [-69.2, 47.4], [-67.8, 47.1], [-67.8, 45.7], [-67.0, 44.8], [-66.0, 45.2], [-66.0, 44.0], [-63.5, 44.6], [-60.0, 45.8],
  [-61.5, 45.6], [-64.0, 46.0], [-64.8, 47.5], [-65.5, 48.2], [-64.3, 48.9], [-66.5, 49.2], [-67.5, 49.3], [-64.5, 50.3], [-60.0, 50.2], [-57.0, 51.5],
  [-55.7, 52.5], [-58.0, 54.5], [-61.5, 56.5], [-64.5, 60.3], [-69.5, 59.0], [-71.5, 61.0], [-78.0, 62.3], [-80.0, 64.0], [-86.0, 66.5], [-90.0, 68.5],
  [-95.0, 68.5], [-100.0, 68.0], [-108.0, 68.5], [-115.0, 68.0], [-120.0, 69.5], [-126.0, 69.5], [-130.0, 70.0], [-136.0, 69.0], [-141, 69.6]];
const ALASKA: LL = [[-141, 69.6], [-143.5, 70.1], [-148, 70.4], [-152, 70.9], [-156.8, 71.3], [-160, 70.6], [-163.0, 69.6], [-166.2, 68.9], [-163.7, 68.4],
  [-161.8, 66.6], [-164.4, 66.6], [-168.0, 65.6], [-166.2, 64.6], [-161.0, 64.5], [-160.8, 63.6], [-163.0, 63.1], [-164.8, 62.6], [-166.0, 61.6],
  [-165.0, 60.5], [-162.5, 59.9], [-161.8, 58.7], [-158.5, 58.8], [-157.0, 58.7], [-157.5, 57.6], [-159.5, 56.0], [-161.5, 55.6], [-163.2, 55.0],
  [-164.8, 54.4], [-162.5, 55.3], [-160.0, 55.8], [-158.0, 56.7], [-156.0, 57.9], [-154.0, 58.9], [-153.2, 59.5], [-151.5, 60.7], [-150.0, 61.1],
  [-150.0, 59.7], [-148.5, 59.9], [-146.5, 60.6], [-144.0, 60.0], [-141.4, 59.9], [-139.5, 59.7], [-137.5, 58.7], [-136.0, 58.0], [-134.5, 57.0],
  [-133.6, 55.7], [-132.0, 55.0], [-130.5, 54.7], [-130.0, 55.9], [-131.5, 56.6], [-133.3, 58.4], [-135.4, 59.7], [-137.6, 59.2], [-139.0, 60.3], [-141, 60.3]];
// (fix) THE KODIAK ISLAND: a chunky, clearly SEPARATE cartoon island centred on the pin (KODIAK_LL), a wide band of sea between it and the
// Alaska peninsula / Kenai (an exaggerated gap: it's a cartoon)
const KODIAK_I: LL = Array.from({ length: 40 }, (_, i) => {
  const a = (i / 40) * Math.PI * 2, r = 1 + 0.09 * Math.sin(3 * a + 0.6) + 0.05 * Math.sin(5 * a + 1.9);
  return [KODIAK_LL[0] + 1.9 * r * Math.cos(a), KODIAK_LL[1] + 1.2 * r * Math.sin(a)] as [number, number];
});
const MEXICO: LL = [[-117.1, 32.5], [-114.8, 32.5], [-111.1, 31.3], [-108.2, 31.3], [-108.2, 31.8], [-106.4, 31.8], [-104.5, 29.6], [-103.1, 29.0],
  [-102.4, 29.8], [-101.4, 29.8], [-99.5, 27.5], [-99.1, 26.4], [-97.4, 26.0], [-97.7, 24.0], [-97.2, 21.5], [-96.0, 19.0], [-94.5, 18.2], [-92.0, 18.6],
  [-90.5, 19.8], [-90.3, 21.0], [-87.0, 21.5], [-87.5, 18.5], [-88.5, 16.0], [-88.0, 13.0], [-92.0, 14.5], [-96.0, 15.7], [-100.0, 17.0], [-105.5, 20.5],
  [-106.5, 23.2], [-109.0, 25.8], [-111.0, 28.0], [-112.8, 30.5], [-114.8, 31.8], [-114.5, 30.0], [-113.2, 28.5], [-111.5, 26.5], [-110.2, 24.2],
  [-109.5, 23.0], [-110.5, 23.3], [-112.2, 24.8], [-114.2, 27.2], [-115.6, 29.5], [-116.6, 31.5]];
const CUBA: LL = [[-84.9, 21.9], [-82.0, 23.2], [-80.0, 23.1], [-77.0, 21.5], [-74.2, 20.2], [-77.5, 19.9], [-80.0, 21.6], [-83.0, 22.0]];
const VANCOUVER: LL = [[-128.3, 50.8], [-125.0, 50.0], [-123.4, 48.4], [-124.8, 48.6], [-127.5, 50.0]];
const NEWFOUNDLAND: LL = [[-59.3, 47.6], [-55.5, 46.9], [-52.7, 47.6], [-53.5, 49.5], [-55.6, 51.5], [-57.5, 50.5]];
const LAKES: LL[] = [
  [[-92.1, 46.8], [-89.5, 48.0], [-86.5, 48.7], [-84.8, 47.9], [-84.6, 46.5], [-87.0, 46.4], [-90.4, 46.6]],
  [[-87.8, 41.6], [-86.6, 41.8], [-86.2, 43.0], [-86.4, 44.5], [-85.4, 45.4], [-84.8, 45.9], [-86.0, 45.9], [-87.6, 44.9], [-87.9, 43.5]],
  [[-84.6, 45.9], [-83.4, 45.8], [-81.7, 45.3], [-80.7, 45.0], [-81.7, 44.0], [-82.4, 43.0], [-83.3, 43.9], [-83.9, 44.0], [-83.4, 45.0]],
  [[-83.4, 41.7], [-81.6, 41.5], [-79.8, 42.1], [-78.9, 42.8], [-80.3, 42.6], [-82.2, 42.0]],
  [[-79.8, 43.3], [-78.0, 43.3], [-76.3, 43.5], [-76.4, 44.1], [-77.5, 43.9], [-79.3, 43.7]],
  [[-95, 59], [-92.5, 57], [-88, 56], [-82.5, 55], [-79.5, 51.5], [-79, 54.5], [-77, 56], [-78, 60], [-78, 62.5], [-85, 62.5], [-90, 63.5], [-94, 61]],
  [[-112.5, 41.4], [-112.0, 41.6], [-112.2, 41.0], [-112.8, 40.8]],
];
// ---------------------------------------------------------------- the canvas frame (lon / lat -> canvas px)
const LA = -174, LB = -46, TA = 6, TB = 76, CW = 4096, CH = Math.round((CW * (TB - TA)) / (LB - LA));
const px = (lon: number) => ((lon - LA) / (LB - LA)) * CW, py = (lat: number) => ((TB - lat) / (TB - TA)) * CH;
const pathLL = (g: CanvasRenderingContext2D, o: LL, P: (lon: number, lat: number) => [number, number] = (a, b) => [px(a), py(b)]) => {
  g.beginPath(); o.forEach(([a, b], i) => { const [x, y] = P(a, b); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath();
};
const SEA_DEEP = "#1f78c4", SEA = "#2a8ad0", SEA_SHALLOW = "#5cc0ec";
const INK = "#1c1424";
/** a cartoon mountain glyph (a triangle with a shaded flank + a snow cap), size s px */
const mtn = (g: CanvasRenderingContext2D, x: number, y: number, s: number, body: string, shade: string, cap = "#ffffff") => {
  g.fillStyle = body; g.beginPath(); g.moveTo(x - s, y); g.lineTo(x, y - s * 1.1); g.lineTo(x + s, y); g.closePath(); g.fill();
  g.fillStyle = shade; g.beginPath(); g.moveTo(x, y - s * 1.1); g.lineTo(x + s, y); g.lineTo(x + s * 0.15, y); g.closePath(); g.fill();
  g.fillStyle = cap; g.beginPath(); g.moveTo(x - s * 0.36, y - s * 0.7); g.lineTo(x, y - s * 1.1); g.lineTo(x + s * 0.36, y - s * 0.7); g.lineTo(x + s * 0.12, y - s * 0.62); g.lineTo(x - s * 0.08, y - s * 0.74); g.closePath(); g.fill();
  g.strokeStyle = "rgba(28,20,36,0.55)"; g.lineWidth = Math.max(1.5, s * 0.08); g.beginPath(); g.moveTo(x - s, y); g.lineTo(x, y - s * 1.1); g.lineTo(x + s, y); g.stroke();
};
const blob = (g: CanvasRenderingContext2D, lon: number, lat: number, rLon: number, rLat: number, c: string, a: number) => {
  const x = px(lon), y = py(lat), rx = (rLon / (LB - LA)) * CW, ry = (rLat / (TB - TA)) * CH;
  g.save(); g.translate(x, y); g.scale(1, ry / rx); const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)"); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, Math.PI * 2); g.fill(); g.restore();
};
const range = (g: CanvasRenderingContext2D, pts: LL, n: number, s: number, body: string, shade: string, seed: number) => {
  for (let i = 0; i < n; i++) {
    const u = i / Math.max(1, n - 1), k = u * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(k)), f = k - j;
    const lon = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f + Math.sin(i * 7.3 + seed) * 0.5, lat = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f + Math.cos(i * 5.1 + seed) * 0.4;
    mtn(g, px(lon), py(lat), s * (0.75 + 0.35 * Math.abs(Math.sin(i * 3.7 + seed))), body, shade);
  }
};
const mapTex = () => ctex("pbMapCanvas", CW, CH, (g, r) => {
  // ---- the sea
  const gr = g.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#2a86cc"); gr.addColorStop(1, "#2492d8");
  g.fillStyle = gr; g.fillRect(0, 0, CW, CH);
  // shallows halo round every coast (wide soft strokes)
  const lands = [US, CANADA, ALASKA, KODIAK_I, MEXICO, CUBA, VANCOUVER, NEWFOUNDLAND];
  for (const [w, a] of [[120, 0.18], [70, 0.28], [34, 0.45]] as [number, number][]) for (const o of lands) { pathLL(g, o); g.strokeStyle = SEA_SHALLOW; g.globalAlpha = a; g.lineWidth = w; g.lineJoin = "round"; g.stroke(); }
  g.globalAlpha = 1;
  // (fix) a crisp white SURF RING round Kodiak (it reads as an island at every distance)
  pathLL(g, KODIAK_I); g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 16; g.lineJoin = "round"; g.stroke();
  // graticule (every 10 deg, soft dashed white)
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 4; g.setLineDash([26, 18]);
  for (let lon = -170; lon <= -50; lon += 10) { g.beginPath(); g.moveTo(px(lon), 0); g.lineTo(px(lon), CH); g.stroke(); }
  for (let lat = 10; lat <= 70; lat += 10) { g.beginPath(); g.moveTo(0, py(lat)); g.lineTo(CW, py(lat)); g.stroke(); }
  g.setLineDash([]);
  // wave marks
  g.strokeStyle = "rgba(255,255,255,0.32)"; g.lineWidth = 5; g.lineCap = "round";
  for (let i = 0; i < 260; i++) { const x = r() * CW, y = r() * CH, w = 30 + r() * 30; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.25, y - 10, x + w * 0.5, y); g.quadraticCurveTo(x + w * 0.75, y + 10, x + w, y); g.stroke(); }
  // a compass rose (no letters) in the Pacific
  const rx = px(-136), ry = py(30), R = 150;
  g.save(); g.translate(rx, ry);
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R * 0.75, 0, Math.PI * 2); g.stroke();
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, L = k % 2 ? R * 0.6 : R; g.fillStyle = k % 2 ? "rgba(255,255,255,0.55)" : (k === 0 ? "#ffd23a" : "rgba(255,255,255,0.9)"); g.beginPath(); g.moveTo(Math.cos(a - 0.22) * 22, Math.sin(a - 0.22) * 22); g.lineTo(Math.cos(a - Math.PI / 2) * L, Math.sin(a - Math.PI / 2) * L); g.lineTo(Math.cos(a + 0.22) * 22, Math.sin(a + 0.22) * 22); g.closePath(); g.fill(); }
  g.restore();
  // fade the canvas border into the flat outer sea colour (no seam with the outer disc)
  for (const [x0, y0, x1, y1, w, h] of [[0, 0, 0, 260, CW, 260], [0, CH, 0, CH - 260, CW, 260], [0, 0, 260, 0, 260, CH], [CW, 0, CW - 260, 0, 260, CH]] as number[][]) {
    const e = g.createLinearGradient(x0, y0, x1, y1); e.addColorStop(0, SEA_DEEP); e.addColorStop(1, "rgba(31,120,196,0)"); g.fillStyle = e;
    g.fillRect(x1 < x0 ? CW - 260 : 0, y1 < y0 ? CH - 260 : 0, w, h);
  }
  // ---- the land (region fills, then the painted relief clipped to each)
  const fill = (o: LL, c: string, relief: () => void) => { g.save(); pathLL(g, o); g.fillStyle = c; g.fill(); g.clip(); relief(); g.restore(); };
  fill(CANADA, "#e6e8de", () => {
    blob(g, -115, 60, 14, 7, "#d4dcc4", 0.5); blob(g, -80, 52, 12, 6, "#d4dcc4", 0.45); blob(g, -100, 66, 20, 4, "#eef0f0", 0.8);
    range(g, [[-128, 58], [-121, 53.5], [-117, 50]], 16, 34, "#b8b0a8", "#9a9290", 3);
  });
  fill(VANCOUVER, "#e6e8de", () => {});
  fill(NEWFOUNDLAND, "#e6e8de", () => {});
  fill(MEXICO, "#eee6d2", () => { blob(g, -104, 24, 6, 5, "#e6d6b4", 0.4); range(g, [[-108, 28], [-104, 23], [-101, 20]], 8, 30, "#c8a888", "#a88a70", 5); });
  fill(CUBA, "#e0e4c8", () => {});
  fill(US, "#86cc62", () => {
    blob(g, -112, 34.5, 7, 4, "#e2c47e", 0.45); blob(g, -106.5, 33, 4, 3, "#e2c27a", 0.33); blob(g, -116.5, 38.5, 4, 3.5, "#c8c690", 0.33);
    blob(g, -100, 41, 5, 7, "#acd070", 0.30); blob(g, -99, 31.5, 4, 2.5, "#bcca78", 0.24);
    blob(g, -86, 36, 8, 5, "#66b458", 0.30); blob(g, -75, 43, 5, 3.5, "#62b056", 0.30); blob(g, -91, 46, 5, 2.5, "#64b056", 0.27);
    range(g, [[-117, 48.5], [-113, 45], [-111, 42], [-107.5, 39.5], [-106, 36]], 22, 36, "#b08a6a", "#8a6a54", 1);
    range(g, [[-121.6, 48.5], [-121.8, 45], [-121.6, 41.5], [-119.5, 38], [-118.4, 36]], 11, 28, "#a08a74", "#7a6a5a", 2);
    range(g, [[-84.5, 34.5], [-81.5, 36.8], [-79, 38.6], [-77, 40.5], [-75, 42]], 11, 22, "#5a9a4a", "#3a7a3a", 4);
    blob(g, -119.5, 37, 2.5, 2.5, "#ffffff", 0.0);
  });
  fill(ALASKA, "#eef4f8", () => {
    blob(g, -158, 61, 6, 3, "#dce8f0", 0.8);
    range(g, [[-154, 62], [-151, 63.1], [-147.5, 63.4], [-143, 62.6]], 10, 34, "#9aaac8", "#7a8aa8", 6);
    range(g, [[-160, 68.2], [-153, 68.2], [-146, 68.4]], 9, 26, "#a8b4cc", "#8a98b4", 7);
    range(g, [[-140, 60.8], [-137, 59.5], [-134, 58.2]], 6, 26, "#9aaac8", "#7a8aa8", 8);
    range(g, [[-161, 55.8], [-158, 56.9], [-155.5, 58.2]], 6, 18, "#9aaac8", "#7a8aa8", 9);
  });
  // lakes (+ a painted ink rim like the coasts)
  for (const o of LAKES) { pathLL(g, o); g.fillStyle = "#3ea2e4"; g.fill(); g.strokeStyle = "rgba(28,20,36,0.75)"; g.lineWidth = 5; g.stroke(); }
  // a soft darker rim just inside every coast (the land's own edge shading)
  for (const o of lands) { g.save(); pathLL(g, o); g.clip(); g.strokeStyle = "rgba(60,50,40,0.18)"; g.lineWidth = 26; g.stroke(); g.restore(); }
});
/** Kodiak's own crisp canvas (its close-ups: C4isle, C5storm, C5win) */
const KA = [KODIAK_LL[0] - 2.3, KODIAK_LL[0] + 2.3], KT = [KODIAK_LL[1] - 1.5, KODIAK_LL[1] + 1.5];
const kodiakTex = () => ctex("pbKodiakIsle", 1024, 1024, (g) => {
  const P = (lon: number, lat: number): [number, number] => [((lon - KA[0]) / (KA[1] - KA[0])) * 1024, ((KT[1] - lat) / (KT[1] - KT[0])) * 1024];
  g.fillStyle = "#eef4f8"; g.fillRect(0, 0, 1024, 1024);
  g.save(); pathLL(g, KODIAK_I, P); g.clip();
  const K0 = KODIAK_LL[0], K1 = KODIAK_LL[1], gr = g.createRadialGradient(...P(K0, K1), 10, ...P(K0, K1), 420); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#d6e6f0"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (const [lon, lat, s] of [[K0 - 0.55, K1 + 0.25, 96], [K0 + 0.35, K1 + 0.35, 120], [K0 + 0.95, K1 - 0.05, 70]] as number[][]) { const [x, y] = P(lon, lat); mtn(g, x, y + s * 0.5, s, "#9aaac8", "#7a8aa8"); }
  g.fillStyle = "#7ac06a"; for (const [lon, lat, s] of [[K0 - 0.7, K1 - 0.45, 70], [K0 + 0.2, K1 - 0.55, 56], [K0 - 1.05, K1 + 0.05, 44]] as number[][]) { const [x, y] = P(lon, lat); g.beginPath(); g.ellipse(x, y, s, s * 0.6, 0, 0, Math.PI * 2); g.fill(); }
  pathLL(g, KODIAK_I, P); g.strokeStyle = "rgba(60,50,40,0.2)"; g.lineWidth = 36; g.stroke();
  g.restore();
});

// ---------------------------------------------------------------- meshes
/** local map metres for (lon, lat) as the shape's 2D (x, y) (y = -z) */
const sh = (o: LL) => new THREE.Shape(o.map(([lon, lat]) => new THREE.Vector2((lon - MAP_LON0) * MAP_K, (lat - MAP_LAT0) * MAP_K)));
const landGeo = (o: LL, uvOf: (lon: number, lat: number) => [number, number]) => {
  const bev = 0.035, g = new THREE.ExtrudeGeometry(sh(o), { depth: MAP_LAND_Y - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: 0.06, bevelOffset: -0.06, bevelSegments: 2, curveSegments: 1 });
  g.rotateX(-Math.PI / 2); g.translate(0, bev, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const lon = p.getX(i) / MAP_K + MAP_LON0, lat = -p.getZ(i) / MAP_K + MAP_LAT0; uv.setXY(i, ...uvOf(lon, lat)); }
  g.computeVertexNormals();
  return g;
};
const uvMain = (lon: number, lat: number): [number, number] => [(lon - LA) / (LB - LA), (lat - TA) / (TB - TA)];
const uvKod = (lon: number, lat: number): [number, number] => [(lon - KA[0]) / (KA[1] - KA[0]), (lat - KT[0]) / (KT[1] - KT[0])];

export const buildMap = (root: THREE.Group) => {
  const t = mapTex(); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.flipY = true; t.needsUpdate = true;
  const kt = kodiakTex(); kt.wrapS = kt.wrapT = THREE.ClampToEdgeWrapping;
  const landM = hm("pbMapLand", { map: t }), sideM = hm("pbMapSide", { color: "#c8a878" }), kodM = hm("pbMapKod", { map: kt }), kodSide = hm("pbMapKodSide", { color: "#9ab0c8" });
  for (const o of [US, CANADA, ALASKA, MEXICO, CUBA, VANCOUVER, NEWFOUNDLAND]) {
    const m = new THREE.Mesh(landGeo(o, uvMain), [landM, sideM]); m.receiveShadow = true; m.castShadow = true; root.add(m);
  }
  const km = new THREE.Mesh(landGeo(KODIAK_I, uvKod), [kodM, kodSide]); km.receiveShadow = true; km.castShadow = true; root.add(km);
  // the painted sea quad (the canvas frame) + the outer sea disc (canvas edge colour), both glossy
  const x0 = (LA - MAP_LON0) * MAP_K, x1 = (LB - MAP_LON0) * MAP_K, z0 = -(TB - MAP_LAT0) * MAP_K, z1 = -(TA - MAP_LAT0) * MAP_K;
  const q = new THREE.PlaneGeometry(x1 - x0, z1 - z0); q.rotateX(-Math.PI / 2); q.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const sea = new THREE.Mesh(q, hp("pbMapSea", { map: t, shininess: 60, specular: "#8a9ab0" })); sea.receiveShadow = true; root.add(sea);
  const ring = new THREE.RingGeometry(1, 600, 64, 1); ring.rotateX(-Math.PI / 2);
  // the outer disc sits a hair lower, under the quad
  const od = new THREE.Mesh(new THREE.CircleGeometry(600, 64).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, -0.01, (z0 + z1) / 2), hp("pbMapSeaOut", { color: SEA_DEEP, shininess: 60, specular: "#8a9ab0" }));
  od.receiveShadow = true; root.add(od);
  void ring; void SEA; void INK;
};
