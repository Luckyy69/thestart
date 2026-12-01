// OWNER: agent a (sets). "Catch This Yawn": painted textures for THE CITY BUS (sets_bus.ts): the moquette, the ribbed floor,
// wall panels, the overhead ADVERT cards (generic + sleepy jokes, no brands), the route LED display, the street (pavement,
// asphalt, shop signs, awnings), the BUS STOP flag + timetable, the park backdrop. All generic: no real brands / liveries.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, rrect, noise, star } from "./sets_kit";

const TAU = Math.PI * 2;
const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const HAND = "'Comic Neue', 'Comic Sans MS', 'DejaVu Sans', sans-serif";
const INK = "#22182a";
const fit = (g: G, s: string, px: number, maxW: number, weight: string | number = 900, font = SANS) => {
  let p = px;
  g.font = `${weight} ${p}px ${font}`;
  while (g.measureText(s).width > maxW && p > 8) { p *= 0.94; g.font = `${weight} ${p}px ${font}`; }
  return p;
};
/** outlined text, centred */
export const otx = (g: G, s: string, x: number, y: number, px: number, col: string, o: { maxW?: number; ink?: string; lw?: number; weight?: string | number; font?: string; align?: CanvasTextAlign } = {}) => {
  fit(g, s, px, o.maxW ?? 1e9, o.weight ?? 900, o.font ?? SANS);
  g.textAlign = o.align ?? "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if ((o.lw ?? 0) > 0) { g.strokeStyle = o.ink ?? INK; g.lineWidth = o.lw!; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y);
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };

/** the seat MOQUETTE: a cheerful generic pattern (deep teal ground, orange + mustard squiggles, pink + cream dots); seamless */
export const moquetteTex = () => ctex("ywMoq", 512, 512, (g, r) => {
  g.fillStyle = "#1f5f6e"; g.fillRect(0, 0, 512, 512);
  noise(g, 0, 0, 512, 512, r, 9000, 0.06);
  const wrap = (fn: (ox: number, oy: number) => void) => { for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) fn(ox, oy); };
  for (let i = 0; i < 26; i++) {
    const x = r() * 512, y = r() * 512, a = r() * TAU, col = ["#f2873a", "#f6c53e", "#f2873a", "#e8556a"][i % 4], L = 38 + r() * 30;
    wrap((ox, oy) => {
      g.strokeStyle = col; g.lineWidth = 9; g.lineCap = "round"; g.beginPath();
      for (let k = 0; k <= 12; k++) { const u = k / 12, px = x + ox + Math.cos(a) * L * (u - 0.5) + Math.sin(u * TAU * 1.5) * 8 * -Math.sin(a), py = y + oy + Math.sin(a) * L * (u - 0.5) + Math.sin(u * TAU * 1.5) * 8 * Math.cos(a); if (k) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
    });
  }
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, s = 4 + r() * 6, col = i % 3 ? "#f8e6c8" : "#ff8aa8"; wrap((ox, oy) => { g.fillStyle = col; g.beginPath(); g.arc(x + ox, y + oy, s, 0, TAU); g.fill(); }); }
  for (let i = 0; i < 18; i++) { const x = r() * 512, y = r() * 512; wrap((ox, oy) => { g.strokeStyle = "#8ad8d0"; g.lineWidth = 4; g.beginPath(); g.moveTo(x + ox - 9, y + oy); g.lineTo(x + ox + 9, y + oy); g.moveTo(x + ox, y + oy - 9); g.lineTo(x + ox, y + oy + 9); g.stroke(); }); }
  // a faint woven grain
  g.globalAlpha = 0.08; for (let y = 0; y < 512; y += 4) { g.fillStyle = y % 8 ? "#000" : "#fff"; g.fillRect(0, y, 512, 1); } g.globalAlpha = 1;
});
/** the ribbed rubber FLOOR (cool slate blue-grey, fine ribs across, scuffs); 1 m tile */
export const floorTex = () => ctex("ywBusFloor", 512, 512, (g, r) => {
  g.fillStyle = "#5e6878"; g.fillRect(0, 0, 512, 512);
  noise(g, 0, 0, 512, 512, r, 6000, 0.07);
  for (let x = 0; x < 512; x += 16) { g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(x, 0, 5, 512); g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(x + 6, 0, 3, 512); }
  for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(20,20,30,${0.06 + r() * 0.08})`; g.lineWidth = 2 + r() * 3; g.beginPath(); const x = r() * 512, y = r() * 512; g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + r() * 40 - 20, x + 40 + r() * 50, y + r() * 30); g.stroke(); }
});
/** the lower WALL panel (warm cream laminate with a speckle) */
export const panelTex = () => ctex("ywBusPanel", 512, 512, (g, r) => {
  g.fillStyle = "#efe2c6"; g.fillRect(0, 0, 512, 512);
  noise(g, 0, 0, 512, 512, r, 9000, 0.05);
  for (let i = 0; i < 400; i++) { g.fillStyle = ["rgba(140,110,80,0.25)", "rgba(80,120,130,0.2)", "rgba(255,255,255,0.4)"][i % 3]; g.fillRect(r() * 512, r() * 512, 2, 2); }
});

/** the overhead ADVERT cards (3:1). Generic sleepy jokes; no brands. */
export type Ad = "naps" | "pillow" | "coffee" | "sock" | "snooze" | "sheep";
export const ADS: Ad[] = ["naps", "pillow", "coffee", "sock", "snooze", "sheep"];
export const adTex = (kind: Ad) => ctex("ywAd" + kind, 1152, 384, (g, r) => {
  const W = 1152, H = 384;
  const bg: Record<Ad, string> = { naps: "#ffe08a", pillow: "#c9e7ff", coffee: "#3a2418", sock: "#ffd3e0", snooze: "#e5d6ff", sheep: "#bdf0c4" };
  g.fillStyle = bg[kind]; g.fillRect(0, 0, W, H);
  noise(g, 0, 0, W, H, r, 4000, 0.04);
  if (kind === "naps") {
    otx(g, "NAPS", 300, 120, 150, "#e8443a", { lw: 12 });
    otx(g, "NOW IN 3 SIZES", 300, 255, 62, INK, { maxW: 520 });
    [[700, 0.55], [860, 0.8], [1040, 1.05]].forEach(([x, s], i) => {
      g.save(); g.translate(x, 210); g.scale(s, s);
      g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 9 / s; rrect(g, -70, -46, 140, 92, 40); g.fill(); g.stroke();
      g.strokeStyle = "rgba(34,24,42,0.3)"; g.lineWidth = 5 / s; g.beginPath(); g.moveTo(-40, 0); g.quadraticCurveTo(0, 14, 40, 0); g.stroke();
      g.restore(); otx(g, ["S", "M", "L"][i], x, 330, 46, INK);
    });
  } else if (kind === "pillow") {
    for (let i = 0; i < 5; i++) { const x = 760 + (i % 3) * 120 - (i > 2 ? -60 : 0), y = i > 2 ? 250 : 140; g.fillStyle = ["#fff", "#ffd6e6", "#fff4b8", "#d8f4ff", "#fff"][i]; g.strokeStyle = INK; g.lineWidth = 8; rrect(g, x - 80, y - 52, 160, 104, 46); g.fill(); g.stroke(); }
    otx(g, "PILLOW WORLD", 340, 130, 104, "#2a5aa8", { lw: 10, ink: "#ffffff", maxW: 600 });
    otx(g, "EVERYTHING IS SOFT", 340, 250, 52, INK, { maxW: 600 });
  } else if (kind === "coffee") {
    otx(g, "COFFEE?", 360, 140, 140, "#ffcf6a", { lw: 10, ink: "#120a06", maxW: 640 });
    otx(g, "you look like you need one", 360, 270, 52, "#f6e6d0", { maxW: 640, weight: 700, font: HAND });
    g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 830, 120, 170, 190, 24); g.fill(); g.stroke();
    g.beginPath(); g.arc(1010, 210, 46, -1.2, 1.2); g.stroke();
    g.fillStyle = "#6a3a1a"; ell(g, 915, 128, 76, 16); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 8; for (const x of [880, 920, 960]) { g.beginPath(); g.moveTo(x, 100); g.bezierCurveTo(x - 20, 70, x + 20, 50, x, 20); g.stroke(); }
  } else if (kind === "sock") {
    otx(g, "LOST:", 280, 110, 100, "#e8443a", { lw: 10, ink: "#ffffff" });
    otx(g, "ONE SOCK", 280, 220, 96, INK, { maxW: 480 });
    otx(g, "answers to 'Lefty'", 280, 315, 42, "#6a3a5a", { weight: 700, font: HAND });
    g.save(); g.translate(860, 190); g.rotate(-0.3);
    g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-50, -140); g.lineTo(40, -140); g.lineTo(40, 40); g.quadraticCurveTo(40, 120, -40, 120); g.lineTo(-120, 120); g.quadraticCurveTo(-160, 120, -160, 80); g.quadraticCurveTo(-160, 40, -110, 40); g.lineTo(-50, 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#e8443a"; g.fillRect(-48, -136, 86, 34); g.fillRect(-48, -80, 86, 20);
    g.restore();
  } else if (kind === "snooze") {
    otx(g, "SNOOZE BUTTON", 400, 120, 90, "#6a3ab0", { lw: 8, ink: "#ffffff", maxW: 700 });
    otx(g, "REPAIRS · 5 MORE MINUTES", 400, 240, 54, INK, { maxW: 700 });
    g.fillStyle = "#e8443a"; g.strokeStyle = INK; g.lineWidth = 10; ell(g, 970, 190, 120, 120); g.fill(); g.stroke();
    otx(g, "Zz", 970, 190, 96, "#ffffff", { lw: 8 });
  } else {
    otx(g, "COUNT SHEEP", 420, 120, 96, "#2a7a3a", { lw: 8, ink: "#ffffff", maxW: 700 });
    otx(g, "night classes · all welcome", 420, 240, 50, INK, { maxW: 700, weight: 700, font: HAND });
    for (let i = 0; i < 3; i++) {
      const x = 880 + i * 95, y = 210 - (i % 2) * 40;
      g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 7;
      for (let k = 0; k < 7; k++) { ell(g, x + Math.cos(k) * 30, y + Math.sin(k) * 18, 24, 22); g.fill(); g.stroke(); }
      g.fillStyle = "#2a2230"; ell(g, x + 40, y + 6, 18, 14); g.fill();
      otx(g, String(i + 1), x, y - 70, 40, INK);
    }
  }
  g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
});

/** the route LED display (amber dots on black) */
export const routeTex = (key: string, a: string, b: string) => ctex("ywRoute" + key, 1536, 256, (g) => {
  g.fillStyle = "#0c0a0e"; g.fillRect(0, 0, 1536, 256);
  const c = document.createElement("canvas"); c.width = 384; c.height = 64;
  const h = c.getContext("2d")!; h.fillStyle = "#000"; h.fillRect(0, 0, 384, 64); h.fillStyle = "#fff";
  h.font = `900 52px ${SANS}`; h.textBaseline = "middle"; h.textAlign = "left"; h.fillText(a, 8, 34);
  h.font = `800 40px ${SANS}`; let px = 40; while (h.measureText(b).width > 384 - 92 && px > 12) { px -= 2; h.font = `800 ${px}px ${SANS}`; }
  h.fillText(b, 88, 34);
  const d = h.getImageData(0, 0, 384, 64).data;
  for (let y = 0; y < 64; y += 2) for (let x = 0; x < 384; x += 2) {
    const on = d[(y * 384 + x) * 4] > 100;
    g.fillStyle = on ? "#ffb02a" : "#2a1c10"; g.beginPath(); g.arc(x * 4 + 4, y * 4 + 4, on ? 3.4 : 2.4, 0, TAU); g.fill();
  }
});

/** asphalt (warm grey, fine grain); 2 m tile */
export const asphaltTex = () => ctex("ywAsphalt", 512, 512, (g, r) => {
  g.fillStyle = "#6c6672"; g.fillRect(0, 0, 512, 512);
  noise(g, 0, 0, 512, 512, r, 16000, 0.09);
  for (let i = 0; i < 6; i++) { g.strokeStyle = "rgba(30,26,34,0.18)"; g.lineWidth = 3; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += r() * 50 - 25; y += r() * 50; g.lineTo(x, y); } g.stroke(); }
});
/** pavement slabs (0.6 m grid on a 1.2 m tile) */
export const paveTex = () => ctex("ywPave", 512, 512, (g, r) => {
  g.fillStyle = "#d8cbb8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = `hsl(${32 + r() * 8},${18 + r() * 8}%,${76 + r() * 6}%)`; g.fillRect(i * 256 + 4, j * 256 + 4, 248, 248); }
  noise(g, 0, 0, 512, 512, r, 6000, 0.06);
  g.strokeStyle = "#8a7c6c"; g.lineWidth = 6; for (const v of [2, 256, 510]) { g.beginPath(); g.moveTo(v, 0); g.lineTo(v, 512); g.stroke(); g.beginPath(); g.moveTo(0, v); g.lineTo(512, v); g.stroke(); }
});
/** brick (warm terracotta; 1 m tile) */
export const brickTex = (key: string, base: string) => ctex("ywBrick" + key, 512, 512, (g, r) => {
  g.fillStyle = "#cdb8a0"; g.fillRect(0, 0, 512, 512);
  const c = new THREE.Color(base);
  for (let row = 0; row < 16; row++) for (let k = -1; k < 5; k++) {
    const x = k * 128 + (row % 2) * 64, y = row * 32, j = (r() - 0.5) * 0.12, cc = c.clone().offsetHSL(0, 0, j);
    g.fillStyle = "#" + cc.getHexString(); g.fillRect(x + 3, y + 3, 122, 26);
  }
  noise(g, 0, 0, 512, 512, r, 5000, 0.07);
});
/** smooth render / stucco (1 m tile) */
export const renderTex = (key: string, base: string) => ctex("ywRender" + key, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256); noise(g, 0, 0, 256, 256, r, 3000, 0.05);
});
/** a shop FASCIA sign */
export const shopSignTex = (name: string, bg: string, fg: string) => ctex("ywShop" + name, 1024, 256, (g, r) => {
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 256); noise(g, 0, 0, 1024, 256, r, 2000, 0.05);
  g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(18, 18, 988, 220);
  otx(g, name, 512, 132, 140, fg, { maxW: 900, font: name.length > 9 ? SANS : HAND, lw: 0 });
  g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, 1012, 244);
});
/** striped AWNING */
export const awningTex = (key: string, a: string, b: string) => ctex("ywAwn" + key, 256, 128, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * 32, 0, 32, 128); }
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, 100, 256, 28);
});
/** a shop WINDOW display (goods, warm interior) */
export const shopWinTex = (kind: number) => ctex("ywShopWin" + kind, 512, 384, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, "#6a4a3a"); gr.addColorStop(1, "#3a2a2a"); g.fillStyle = gr; g.fillRect(0, 0, 512, 384);
  g.fillStyle = "rgba(255,210,140,0.35)"; g.fillRect(0, 0, 512, 60);
  g.fillStyle = "#8a6a4a"; g.fillRect(0, 260, 512, 20); g.fillRect(0, 140, 512, 12);
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 54, y = i % 2 ? 252 : 132, col = ["#f2c24a", "#e8556a", "#7ac4e0", "#f6e6c8", "#8ad870", "#f2873a"][(i + kind) % 6];
    g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 4;
    if (kind === 0) { ell(g, x + 18, y - 22, 24, 18); g.fill(); g.stroke(); }                    // bread loaves / buns
    else if (kind === 1) { g.fillRect(x, y - 70, 34, 70); g.strokeRect(x, y - 70, 34, 70); }       // books
    else { g.beginPath(); g.arc(x + 18, y - 36, 22, 0, TAU); g.fill(); g.stroke(); g.fillStyle = "#3a8a3a"; g.fillRect(x + 14, y - 16, 8, 16); } // flowers
  }
  g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(140, 0); g.lineTo(40, 384); g.lineTo(-60, 384); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(200, 0); g.lineTo(240, 0); g.lineTo(140, 384); g.lineTo(100, 384); g.closePath(); g.fill();
});
/** a house WINDOW (sash: warm curtains, a plant) */
export const houseWinTex = (kind: number) => ctex("ywHouseWin" + kind, 256, 384, (g) => {
  g.fillStyle = "#2c3a58"; g.fillRect(0, 0, 256, 384);
  const gr = g.createLinearGradient(0, 0, 256, 384); gr.addColorStop(0, "rgba(255,220,160,0.5)"); gr.addColorStop(1, "rgba(120,160,220,0.2)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 384);
  g.fillStyle = ["#e8556a", "#f2c24a", "#7ac4e0", "#8ad870"][kind % 4]; g.fillRect(0, 0, 50, 384); g.fillRect(206, 0, 50, 384);
  if (kind % 2) { g.fillStyle = "#c8643a"; g.fillRect(100, 330, 56, 40); g.fillStyle = "#3a9a4a"; g.beginPath(); g.arc(128, 316, 30, 0, TAU); g.fill(); }
  g.fillStyle = "#f6f0e4"; g.fillRect(0, 182, 256, 16); g.fillRect(120, 0, 14, 384);
  g.strokeStyle = "#f6f0e4"; g.lineWidth = 16; g.strokeRect(0, 0, 256, 384);
  g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.moveTo(20, 0); g.lineTo(80, 0); g.lineTo(20, 180); g.lineTo(-40, 180); g.closePath(); g.fill();
});
/** the BUS STOP flag (round-topped: "BUS STOP" + a "42" route badge) */
export const stopFlagTex = () => ctex("ywStopFlag", 512, 640, (g) => {
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 14; rrect(g, 10, 10, 492, 620, 60); g.fill(); g.stroke();
  g.fillStyle = "#e8443a"; g.beginPath(); g.arc(256, 210, 170, 0, TAU); g.fill(); g.lineWidth = 10; g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(70, 170, 372, 80); g.strokeRect(70, 170, 372, 80);
  otx(g, "BUS STOP", 256, 212, 66, "#1e3a8a", { maxW: 350 });
  g.fillStyle = "#1e3a8a"; rrect(g, 60, 420, 392, 170, 24); g.fill();
  otx(g, "42", 256, 505, 130, "#ffd23a", { lw: 0 });
});
/** the shelter's TIMETABLE panel (+ a sleepy joke) */
export const timetableTex = () => ctex("ywTimetable", 512, 768, (g, r) => {
  g.fillStyle = "#f8f4e8"; g.fillRect(0, 0, 512, 768); noise(g, 0, 0, 512, 768, r, 3000, 0.04);
  g.fillStyle = "#1e3a8a"; g.fillRect(0, 0, 512, 110); otx(g, "42", 70, 56, 72, "#ffd23a"); otx(g, "SLEEPY HOLLOW", 300, 56, 44, "#ffffff", { maxW: 330 });
  g.fillStyle = INK; g.font = `700 30px ${SANS}`; g.textAlign = "left"; g.textBaseline = "middle";
  const rows = ["06:12", "06:42", "07:12", "07:42", "... every", "30 mins", "...", "17:12", "17:42", "18:12"];
  rows.forEach((s, i) => { g.fillText(s, 40, 160 + i * 46); g.fillStyle = i % 2 ? INK : "#3a3a5a"; });
  g.fillStyle = "#ffd23a"; rrect(g, 250, 600, 230, 130, 18); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  otx(g, "NEXT BUS:", 365, 640, 30, INK, { maxW: 200 }); otx(g, "ANY MINUTE", 365, 690, 30, "#e8443a", { maxW: 210 });
});
/** the SHELTER advert box ("SLEEP IN" mattress joke) */
export const shelterAdTex = () => ctex("ywShelterAd", 512, 768, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 768); gr.addColorStop(0, "#7ac4e0"); gr.addColorStop(1, "#c9e7ff"); g.fillStyle = gr; g.fillRect(0, 0, 512, 768);
  for (let i = 0; i < 7; i++) { const y = 120 + i * 30; g.fillStyle = "rgba(255,255,255,0.8)"; ell(g, 120 + (i % 3) * 140, y, 60, 22); g.fill(); }
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 60, 420, 392, 120, 40); g.fill(); g.stroke();
  otx(g, "SLEEP IN.", 256, 610, 76, "#2a5aa8", { lw: 8, ink: "#ffffff" });
  otx(g, "you've earned it", 256, 690, 40, INK, { weight: 700, font: HAND });
  star(g, 420, 100, 30, 12); g.fillStyle = "#ffd23a"; g.fill();
});
/** the far PARK backdrop (a long strip: low hills, a hazy skyline, trees), seamless along u; transparent sky */
export const parkFarTex = () => ctex("ywParkFar", 2048, 512, (g, r) => {
  g.clearRect(0, 0, 2048, 512);
  // a hazy skyline (rooftops, a clock tower, chimneys)
  g.fillStyle = "#b8a6c8";
  g.beginPath(); g.moveTo(0, 512); let x = 0;
  while (x < 2048) { const w = 40 + r() * 90, h = 170 + r() * 120; g.lineTo(x, 512 - h); g.lineTo(x + w, 512 - h); x += w; if (r() < 0.12) { g.lineTo(x, 512 - h - 90); g.lineTo(x + 24, 512 - h - 110); g.lineTo(x + 48, 512 - h - 90); g.lineTo(x + 48, 512 - h); x += 48; } }
  g.lineTo(2048, 512); g.closePath(); g.fill();
  // hills
  g.fillStyle = "#9ab09a"; g.beginPath(); g.moveTo(0, 512);
  for (let k = 0; k <= 64; k++) { const u = k / 64; g.lineTo(u * 2048, 400 - 40 * Math.sin(u * TAU * 3) - 24 * Math.sin(u * TAU * 7 + 1)); }
  g.lineTo(2048, 512); g.closePath(); g.fill();
  // tree clumps
  for (let i = 0; i < 40; i++) { const tx = r() * 2048, ty = 420 + r() * 40, s = 24 + r() * 30; for (const ox of [-2048, 0, 2048]) { g.fillStyle = i % 2 ? "#6a8a6a" : "#7a9a72"; ell(g, tx + ox, ty, s * 1.3, s); g.fill(); } }
});

/** text-free PICTURE ads for the left cove (the watermark corner: no words there) */
export const picAdTex = (k: number) => ctex("ywPicAd" + k, 1152, 384, (g, r) => {
  const W = 1152, H = 384;
  g.fillStyle = ["#2a3a7a", "#c9e7ff", "#ffd3e0", "#ffe08a"][k % 4]; g.fillRect(0, 0, W, H); noise(g, 0, 0, W, H, r, 3000, 0.04);
  if (k % 4 === 0) { g.fillStyle = "#ffe8a0"; g.beginPath(); g.arc(300, 190, 110, 0, TAU); g.fill(); g.fillStyle = "#2a3a7a"; g.beginPath(); g.arc(350, 160, 100, 0, TAU); g.fill(); for (let i = 0; i < 9; i++) { star(g, 520 + i * 70, 80 + ((i * 53) % 220), 18, 7); g.fillStyle = "#fff4c0"; g.fill(); } }
  else if (k % 4 === 1) { for (let i = 0; i < 4; i++) { const x = 200 + i * 250, y = 170 + (i % 2) * 50; g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 8; for (let j = 0; j < 5; j++) { ell(g, x + Math.cos(j * 1.3) * 60, y + Math.sin(j * 1.3) * 26, 56, 42); g.fill(); } } }
  else if (k % 4 === 2) { for (let i = 0; i < 3; i++) { const x = 250 + i * 330; g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 9; rrect(g, x - 120, 110, 240, 160, 60); g.fill(); g.stroke(); g.strokeStyle = "rgba(34,24,42,0.3)"; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 60, 190); g.quadraticCurveTo(x, 210, x + 60, 190); g.stroke(); } }
  else { g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 440, 100, 200, 220, 26); g.fill(); g.stroke(); g.beginPath(); g.arc(660, 210, 50, -1.2, 1.2); g.stroke(); g.fillStyle = "#6a3a1a"; ell(g, 540, 110, 90, 18); g.fill(); g.strokeStyle = "rgba(120,80,60,0.6)"; g.lineWidth = 8; for (const x of [500, 540, 580]) { g.beginPath(); g.moveTo(x, 90); g.bezierCurveTo(x - 20, 60, x + 20, 40, x, 12); g.stroke(); } }
  g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
});
