// OWNER: agent a (sets). "Song Chills" (copied from stare sets_sttex) hand-painted canvas textures (all WORDLESS: no letters, logos or brands; calm at phone size,
// ink-friendly; tiles in METRES):
//   THE PLAZA   terracotta PAVING (big square tiles, soft wear), the town-house FACADES (a per-building painter: plaster, a string course,
//               tall shuttered windows only where the caller allows them (the watermark guard), a café ground floor with warm arched
//               windows + a glazed door), the striped AWNING cloth, warm sandstone.
//   GAZE HQ     navy-teal QUILTED panels (brass buttons), honey floor boards, the sky card + the painted low sun of THE VIEW.
//   THE LAB     pale floor tiles, the outside sky card.
// (quilt / boards / sky / sun recipes started from itch sets_ittex)
import { ctex } from "../bridge/paint";
import { G, noise, blot } from "./sets_kit";

const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };

// ======================================================================== THE PLAZA
/** warm terracotta PAVING (1 tile = 2 m: 5 x 5 square tiles of 0.4 m): each tile its own warm tone, a pale grout line, a soft worn centre,
 *  a lit top-left lip + a shaded lower-right lip (reads as tiles at phone size, never as noise) */
export const pavingTex = () => ctex("chPaving", 1024, 1024, (g, r) => {
  const S = 1024, N = 5, T = S / N;
  g.fillStyle = "#e8c8a0"; g.fillRect(0, 0, S, S);
  const tones = ["#e0966a", "#d88a5e", "#e8a476", "#d2825a", "#e49c70", "#dc9068"];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * T + 5, y = j * T + 5, w = T - 10;
    g.fillStyle = tones[Math.floor(r() * tones.length)]; g.fillRect(x, y, w, w);
    const gr = g.createRadialGradient(x + w * (0.35 + 0.3 * r()), y + w * (0.35 + 0.3 * r()), 4, x + w / 2, y + w / 2, w * 0.75);
    gr.addColorStop(0, "rgba(255,226,190,0.22)"); gr.addColorStop(1, "rgba(150,70,40,0.12)");
    g.fillStyle = gr; g.fillRect(x, y, w, w);
    for (let k = 0; k < 3; k++) blot(g, x + w * r(), y + w * r(), 20 + 40 * r(), r() < 0.5 ? "255,220,180" : "140,60,36", 0.1, S, S);
    g.fillStyle = "rgba(255,236,210,0.35)"; g.fillRect(x, y, w, 3); g.fillRect(x, y, 3, w);
    g.fillStyle = "rgba(110,48,30,0.28)"; g.fillRect(x, y + w - 4, w, 4); g.fillRect(x + w - 4, y, 4, w);
    if (r() < 0.25) { g.strokeStyle = "rgba(120,60,40,0.25)"; g.lineWidth = 1.5; g.beginPath(); let px = x + w * r(), py = y + 4; g.moveTo(px, py); for (let s = 0; s < 4; s++) { px += (r() - 0.5) * 30; py += w * 0.22; g.lineTo(px, py); } g.stroke(); }
  }
  noise(g, 0, 0, S, S, r, 5000, 0.03);
});

export type FacadeOpts = {
  wall: string; shutter: string; trim: string;
  /** windows: [centre x (m from the left edge), sill y (m from the bottom)] */
  wins: [number, number][];
  /** 0 = plain ground floor, 1 = CAFÉ (warm arched windows + a glazed door at doorX), 2 = a plain wooden door at doorX */
  ground: 0 | 1 | 2; doorX?: number; groundH?: number;
  /** the café's arched windows (centre x, m from the left edge; default: either side of the door) */
  arches?: number[];
  /** a painted flower box under these window indices */
  boxes?: number[];
};
/** a TOWN-HOUSE FACADE wm x hm metres (128 px/m, capped 2048 px): soft plaster, a pale string course over the ground floor + a cornice band
 *  at the top, tall louvred-shutter windows (only those listed: the caller drops the ones in the watermark corner), an optional café ground
 *  floor (wide arched windows glowing warm amber inside + a glazed door), painted geranium boxes. No words. */
export const facadeTex = (key: string, wm: number, hm: number, o: FacadeOpts) => {
  const PX = Math.min(128, 2048 / Math.max(wm, hm)), W = Math.round(wm * PX), H = Math.round(hm * PX), m = (v: number) => v * PX;
  return ctex("chFac" + key, W, H, (g, r) => {
    g.fillStyle = o.wall; g.fillRect(0, 0, W, H);
    for (let i = 0; i < Math.round(wm * hm * 0.8) + 6; i++) blot(g, r() * W, r() * H, m(0.3 + 1.1 * r()), r() < 0.5 ? "255,250,236" : "150,100,70", r() < 0.5 ? 0.08 : 0.06, W, H);
    // weather streaks under the cornice
    for (let i = 0; i < wm * 1.5; i++) { const x = r() * W, gr = g.createLinearGradient(0, m(0.3), 0, m(1.6)); gr.addColorStop(0, "rgba(120,80,60,0.12)"); gr.addColorStop(1, "rgba(120,80,60,0)"); g.fillStyle = gr; g.fillRect(x, m(0.3), m(0.1 + 0.25 * r()), m(1.3)); }
    noise(g, 0, 0, W, H, r, Math.round(wm * hm * 60), 0.025);
    const gh = o.groundH ?? 3.2, yG = H - m(gh);
    // the plinth (a darker stone band at the foot) + the string course over the ground floor + the cornice band at the top
    g.fillStyle = "rgba(110,70,50,0.22)"; g.fillRect(0, H - m(0.42), W, m(0.42)); g.fillStyle = "rgba(90,50,40,0.3)"; g.fillRect(0, H - m(0.42), W, 3);
    const band = (y: number, h: number) => { g.fillStyle = o.trim; g.fillRect(0, y, W, h); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, y, W, 3); g.fillStyle = "rgba(80,50,40,0.35)"; g.fillRect(0, y + h - 4, W, 4); g.fillStyle = "rgba(80,50,40,0.12)"; g.fillRect(0, y + h, W, m(0.08)); };
    band(yG - m(0.16), m(0.16)); band(0, m(0.22));
    // the upper windows: tall, white trim, mid-blue glass (never black), louvred shutters folded open, a sill
    o.wins.forEach(([cx0, sill], wi) => {
      const cx = m(cx0), by = H - m(sill), ww = m(0.78), wh = m(1.45), x0 = cx - ww / 2, y0 = by - wh, tr = m(0.07), sw = m(0.4);
      for (const sx of [x0 - tr - sw - m(0.02), x0 + ww + tr + m(0.02)]) {
        g.fillStyle = o.shutter; g.fillRect(sx, y0, sw, wh);
        for (let ly = y0 + m(0.06); ly < y0 + wh - m(0.04); ly += m(0.065)) { g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(sx + m(0.04), ly, sw - m(0.08), Math.max(1.5, m(0.014))); g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(sx + m(0.04), ly + m(0.014), sw - m(0.08), 1.5); }
        g.strokeStyle = "rgba(40,30,40,0.55)"; g.lineWidth = 2; g.strokeRect(sx, y0, sw, wh);
      }
      g.fillStyle = "#fbf4e6"; g.fillRect(x0 - tr, y0 - tr, ww + 2 * tr, wh + 2 * tr);
      const gl = g.createLinearGradient(0, y0, 0, y0 + wh); gl.addColorStop(0, "#9aa6e0"); gl.addColorStop(1, "#5a64ac");
      g.fillStyle = gl; g.fillRect(x0, y0, ww, wh);
      if (r() < 0.5) { g.fillStyle = ["#f7d0c8", "#f6ead2", "#dcebd6"][Math.floor(r() * 3)]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + ww * 0.4, y0); g.lineTo(x0, y0 + wh * 0.7); g.fill(); g.beginPath(); g.moveTo(x0 + ww, y0); g.lineTo(x0 + ww * 0.6, y0); g.lineTo(x0 + ww, y0 + wh * 0.7); g.fill(); }
      g.save(); g.beginPath(); g.rect(x0, y0, ww, wh); g.clip(); g.fillStyle = "rgba(255,255,255,0.42)";
      for (const [a, b] of [[0.3, m(0.07)], [0.58, m(0.03)]]) { g.save(); g.translate(x0 + ww * a, y0 + wh * 0.5); g.rotate(Math.PI / 4); g.fillRect(-b / 2, -wh, b, wh * 2); g.restore(); }
      g.restore();
      g.fillStyle = "#fbf4e6"; g.fillRect(cx - m(0.02), y0, m(0.04), wh); g.fillRect(x0, y0 + wh * 0.4, ww, m(0.04));
      g.strokeStyle = "rgba(60,45,40,0.6)"; g.lineWidth = 2; g.strokeRect(x0 - tr, y0 - tr, ww + 2 * tr, wh + 2 * tr);
      g.fillStyle = "#efe4d0"; g.fillRect(x0 - tr - m(0.06), by + tr, ww + 2 * tr + m(0.12), m(0.07)); g.fillStyle = "rgba(60,45,40,0.35)"; g.fillRect(x0 - tr - m(0.06), by + tr + m(0.07), ww + 2 * tr + m(0.12), m(0.03));
      if (o.boxes?.includes(wi)) {   // a painted geranium box on the sill
        const bx = x0 - tr, bw = ww + 2 * tr, byy = by + tr + m(0.1);
        for (let k = 0; k < 22; k++) { g.fillStyle = r() < 0.5 ? "#3e8a3a" : "#5aa83e"; ell(g, bx + bw * r(), byy - m(0.06) * r(), m(0.06), m(0.045)); g.fill(); }
        for (let k = 0; k < 12; k++) { g.fillStyle = ["#ff4a5a", "#ff6a8a", "#e8303a", "#ffffff"][Math.floor(r() * 4)]; ell(g, bx + bw * r(), byy - m(0.1) * r() - m(0.02), m(0.035), m(0.035)); g.fill(); }
        g.fillStyle = "#c8704a"; g.fillRect(bx, byy, bw, m(0.16)); g.fillStyle = "rgba(255,230,200,0.35)"; g.fillRect(bx, byy, bw, 3); g.strokeStyle = "rgba(60,30,20,0.5)"; g.lineWidth = 2; g.strokeRect(bx, byy, bw, m(0.16));
      }
    });
    // the ground floor
    const archWin = (cx: number, ww: number, top: number, bot: number, warm: boolean) => {
      const path = (k: number) => { g.beginPath(); g.moveTo(cx - ww / 2 - k, bot); g.lineTo(cx - ww / 2 - k, top + ww / 2); g.arc(cx, top + ww / 2, ww / 2 + k, Math.PI, 0); g.lineTo(cx + ww / 2 + k, bot); g.closePath(); };
      path(m(0.12)); g.fillStyle = "#f6ecda"; g.fill(); g.strokeStyle = "rgba(60,45,40,0.55)"; g.lineWidth = 2; g.stroke();
      path(0);
      const gr = g.createLinearGradient(0, top, 0, bot);
      if (warm) { gr.addColorStop(0, "#ffd890"); gr.addColorStop(0.5, "#f0a860"); gr.addColorStop(1, "#b8684a"); } else { gr.addColorStop(0, "#9aa6e0"); gr.addColorStop(1, "#4a5498"); }
      g.fillStyle = gr; g.fill();
      if (warm) {   // a warm café interior: two hanging lamp glows + a soft counter silhouette (no words)
        g.save(); path(0); g.clip();
        for (const fx of [0.3, 0.7]) { const lx = cx - ww / 2 + ww * fx, ly = top + ww * 0.55; const hg = g.createRadialGradient(lx, ly, 2, lx, ly, ww * 0.35); hg.addColorStop(0, "rgba(255,250,220,0.95)"); hg.addColorStop(1, "rgba(255,220,150,0)"); g.fillStyle = hg; g.fillRect(lx - ww, ly - ww, ww * 2, ww * 2); g.fillStyle = "rgba(90,50,30,0.6)"; g.fillRect(lx - 1, top, 2, ww * 0.5); }
        g.fillStyle = "rgba(120,60,40,0.55)"; g.fillRect(cx - ww / 2, bot - m(0.85), ww, m(0.85)); g.fillStyle = "rgba(255,220,170,0.35)"; g.fillRect(cx - ww / 2, bot - m(0.85), ww, 3);
        g.restore();
      }
      g.save(); path(0); g.clip(); g.fillStyle = "rgba(255,255,255,0.3)"; g.save(); g.translate(cx - ww * 0.15, (top + bot) / 2); g.rotate(Math.PI / 4); g.fillRect(-m(0.05), -m(3), m(0.1), m(6)); g.restore(); g.restore();
      g.fillStyle = "#3a5a4a"; g.fillRect(cx - m(0.02), top + ww * 0.15, m(0.04), bot - top - ww * 0.15); g.fillRect(cx - ww / 2, top + ww / 2 + m(0.15), ww, m(0.035));
      path(0); g.strokeStyle = "#2a4a3a"; g.lineWidth = m(0.05); g.stroke();
    };
    const door = (cx: number, glazed: boolean) => {
      const dw = m(1.1), dh = m(2.35), bot = H - m(0.02), top = bot - dh;
      const path = (k: number) => { g.beginPath(); g.moveTo(cx - dw / 2 - k, bot); g.lineTo(cx - dw / 2 - k, top + dw / 2); g.arc(cx, top + dw / 2, dw / 2 + k, Math.PI, 0); g.lineTo(cx + dw / 2 + k, bot); g.closePath(); };
      path(m(0.12)); g.fillStyle = "#f6ecda"; g.fill(); g.strokeStyle = "rgba(60,45,40,0.55)"; g.lineWidth = 2; g.stroke();
      path(0); g.fillStyle = glazed ? "#2e5a46" : "#7a4a2c"; g.fill();
      if (glazed) { const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, "#ffe0a0"); gr.addColorStop(1, "#c87850"); g.fillStyle = gr; g.fillRect(cx - dw / 2 + m(0.12), top + dw * 0.3, dw - m(0.24), dh * 0.55); g.fillStyle = "#2e5a46"; g.fillRect(cx - m(0.03), top + dw * 0.3, m(0.06), dh * 0.55); }
      else for (let x = cx - dw / 2 + m(0.14); x < cx + dw / 2; x += m(0.14)) { g.fillStyle = "rgba(40,20,10,0.4)"; g.fillRect(x - 1, top, 2, dh); }
      g.fillStyle = "#e8c45a"; ell(g, cx + dw * 0.32, top + dh * 0.58, m(0.035), m(0.035)); g.fill();
      path(0); g.strokeStyle = "rgba(30,20,15,0.7)"; g.lineWidth = 2.5; g.stroke();
    };
    if (o.ground === 1) {
      const dx = m(o.doorX ?? wm / 2);
      door(dx, true);
      const xs = o.arches ? o.arches.map(m) : [-1, 1].map((s) => dx + s * m(1.45));
      for (const cx of xs) if (cx > m(0.7) && cx < W - m(0.7)) archWin(cx, m(1.2), H - m(2.75), H - m(0.45), true);
    } else if (o.ground === 2) door(m(o.doorX ?? wm / 2), false);
  });
};
/** the café AWNING cloth (1 tile = 1 m across): red + cream stripes (0.25 m), a soft fold shading per stripe */
export const awningTex = () => ctex("chAwning", 512, 256, (g) => {
  for (let i = 0; i < 4; i++) {
    g.fillStyle = i % 2 ? "#fff4e4" : "#e0403a"; g.fillRect(i * 128, 0, 128, 256);
    const gr = g.createLinearGradient(i * 128, 0, i * 128 + 128, 0); gr.addColorStop(0, "rgba(255,255,255,0.12)"); gr.addColorStop(0.7, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(80,20,20,0.12)");
    g.fillStyle = gr; g.fillRect(i * 128, 0, 128, 256);
  }
});
/** warm sandstone (1 tile = 1 m): soft blocks */
export const sandTex = () => ctex("chSand", 512, 512, (g, r) => {
  g.fillStyle = "#ead2a6"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 512, 40 + 90 * r(), r() < 0.5 ? "255,240,210" : "170,130,90", 0.12, 512, 512);
  noise(g, 0, 0, 512, 512, r, 3000, 0.03);
});

// ======================================================================== GAZE HQ
/** navy-teal QUILTED panels (1 tile = one 0.6 m panel): a soft pillow gradient, a stitched inset, brass buttons at the corners */
export const navyQuiltTex = () => ctex("chNavyQ", 512, 512, (g, r) => {
  g.fillStyle = "#2a6070"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(130,220,210,0.5)"); gr.addColorStop(0.6, "rgba(60,150,160,0.2)"); gr.addColorStop(1, "rgba(10,30,60,0.5)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "160,220,230" : "10,30,60", 0.07, 512, 512);
  g.strokeStyle = "rgba(10,26,50,0.55)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(170,230,240,0.3)"; g.lineWidth = 4; g.strokeRect(9, 9, 494, 494);
  g.setLineDash([16, 12]); g.strokeStyle = "rgba(255,210,120,0.38)"; g.lineWidth = 3; g.strokeRect(30, 30, 452, 452); g.setLineDash([]);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#d8a83a"; ell(g, x, y, 20, 20); g.fill(); g.fillStyle = "rgba(255,244,200,0.9)"; ell(g, x - 5, y - 6, 8, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** warm honey floor boards (1 tile = 1 m) */
export const honeyBoardTex = () => ctex("chHoneyBd", 1024, 1024, (g, r) => {
  g.fillStyle = "#c08048"; g.fillRect(0, 0, 1024, 1024);
  const n = 6, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * h, sh = (r() - 0.5) * 0.2;
    g.fillStyle = sh > 0 ? `rgba(255,214,160,${sh * 2.2})` : `rgba(110,60,30,${-sh * 2.2})`; g.fillRect(x, 0, h, 1024);
    for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "120,64,30" : "250,200,140"},${0.1 + 0.12 * r()})`; g.lineWidth = 2 + 3 * r(); const xx = x + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(xx + 4 * Math.sin(y / 90 + k), y); g.stroke(); }
    g.fillStyle = "rgba(80,40,24,0.75)"; g.fillRect(x, 0, 4, 1024);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(x, j, h, 4);
  }
});
/** THE SKY CARD (1 px = 2 cm; bottom = 1 m below the floor .. 15 m up): the golden-hour sky seen out of the eye windows / the lab windows */
export const skyCardTex = (key: string, stops: [number, string][]) => ctex("chSky" + key, 64, 1024, (g) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  for (const [mtr, c] of stops) gr.addColorStop(Math.max(0, Math.min(1, (mtr + 1) / 16)), c);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 1024);
});
/** the painted low sun: a hot core, a crisp warm rim, a soft halo (transparent outside) */
export const sunTex = () => ctex("chSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,190,110,0.75)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 92, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 80);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 80, 0, TAU); g.fill();
});
/** a far hazy HILL + ROOFTOP silhouette strip (transparent above): the distance seen beyond the balustrades (1 tile = the whole strip) */
export const farStripTex = (key: string, col: string, haze: string) => ctex("chFar" + key, 2048, 256, (g, r) => {
  g.clearRect(0, 0, 2048, 256);
  g.save(); g.filter = "blur(3px)";
  g.fillStyle = col; g.beginPath(); g.moveTo(0, 256);
  for (let x = 0; x <= 2048; x += 16) g.lineTo(x, 150 - 40 * Math.sin(x * 0.004 + 1) - 22 * Math.sin(x * 0.013) - 10 * Math.sin(x * 0.04));
  g.lineTo(2048, 256); g.closePath(); g.fill();
  g.fillStyle = haze; for (let i = 0; i < 70; i++) { const x = r() * 2048, w = 20 + 40 * r(), h = 14 + 30 * r(); g.fillRect(x, 200 - h, w, h + 60); if (r() < 0.5) { g.beginPath(); g.moveTo(x - 4, 200 - h); g.lineTo(x + w / 2, 200 - h - 12); g.lineTo(x + w + 4, 200 - h); g.fill(); } }
  g.restore();
});

// ======================================================================== THE LAB
/** pale floor TILES (1 tile = 1.2 m: 4 x 4 tiles of 0.3 m): near-white, a cool grout, a soft sheen */
export const labTileTex = () => ctex("chLabTile", 1024, 1024, (g, r) => {
  g.fillStyle = "#c8d8d4"; g.fillRect(0, 0, 1024, 1024);
  const N = 4, T = 1024 / N;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * T + 4, y = j * T + 4, w = T - 8, k = r();
    g.fillStyle = k < 0.33 ? "#f2f6f4" : k < 0.66 ? "#eaf2ef" : "#f6f8f6"; g.fillRect(x, y, w, w);
    blot(g, x + w * r(), y + w * r(), 60 + 60 * r(), "255,255,255", 0.3, 1024, 1024);
    g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(x, y, w, 3); g.fillStyle = "rgba(120,150,150,0.25)"; g.fillRect(x, y + w - 3, w, 3);
  }
  noise(g, 0, 0, 1024, 1024, r, 2000, 0.015);
});
/** the lab's soft mint wall plaster (1 tile = 2 m) */
export const mintTex = () => ctex("chMint", 512, 512, (g, r) => {
  g.fillStyle = "#cfeee4"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14; i++) blot(g, r() * 512, r() * 512, 60 + 120 * r(), r() < 0.5 ? "240,255,250" : "150,200,190", 0.1, 512, 512);
  noise(g, 0, 0, 512, 512, r, 2500, 0.015);
});

// ======================================================================== "Song Chills" additions
/** warm wooden DECKING (1 tile = 1 m; boards run along x: 7 boards of ~0.143 m): honey + caramel boards, soft grain, dark gaps, a lit
 *  top lip + a shaded lower lip per board, a few screw dots (reads as decking at phone size, never as noise) */
export const deckTex = () => ctex("chDeck", 1024, 1024, (g, r) => {
  const S = 1024, N = 7, h = S / N;
  g.fillStyle = "#5a3420"; g.fillRect(0, 0, S, S);
  const tones = ["#d29a5e", "#c88c52", "#daa66a", "#c08048", "#d49c62"];
  for (let i = 0; i < N; i++) {
    const y = i * h + 4, bh = h - 8;
    // each board row is split once at a staggered butt joint
    const j = (0.25 + 0.5 * r()) * S;
    for (const [x0, x1] of [[0, j - 3], [j + 3, S]] as [number, number][]) {
      g.fillStyle = tones[Math.floor(r() * tones.length)]; g.fillRect(x0, y, x1 - x0, bh);
      for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "120,64,30" : "255,214,160"},${0.1 + 0.12 * r()})`; g.lineWidth = 1.5 + 2.5 * r(); const yy = y + 6 + (bh - 12) * r(); g.beginPath(); g.moveTo(x0, yy); for (let x = x0; x <= x1; x += 48) g.lineTo(x, yy + 3 * Math.sin(x / 70 + k)); g.stroke(); }
      for (let k = 0; k < 2; k++) blot(g, x0 + (x1 - x0) * r(), y + bh * r(), 30 + 50 * r(), r() < 0.5 ? "255,226,180" : "120,60,30", 0.1, S, S);
      g.fillStyle = "rgba(255,232,196,0.35)"; g.fillRect(x0, y, x1 - x0, 3);
      g.fillStyle = "rgba(70,36,18,0.35)"; g.fillRect(x0, y + bh - 4, x1 - x0, 4);
      for (const sx of [x0 + 18, x1 - 18]) for (const sy of [y + 14, y + bh - 14]) { g.fillStyle = "rgba(60,40,30,0.55)"; g.beginPath(); g.arc(sx, sy, 3.2, 0, TAU); g.fill(); }
    }
  }
  noise(g, 0, 0, S, S, r, 4000, 0.03);
});
/** warm RED BRICK (1 tile = 1 m: 4 bricks across x 14 courses of ~0.071 m): each brick its own tone, cream mortar, soft lit top edges */
export const brickTex = () => ctex("chBrick", 1024, 1024, (g, r) => {
  const S = 1024, rows = 14, cols = 4, bh = S / rows, bw = S / cols;
  g.fillStyle = "#ecd8bc"; g.fillRect(0, 0, S, S);
  const tones = ["#c8604a", "#b8543e", "#d26a50", "#c05a44", "#a84a38", "#d87458"];
  for (let j = 0; j < rows; j++) for (let i = -1; i < cols; i++) {
    const x = i * bw + (j % 2 ? bw / 2 : 0) + 5, y = j * bh + 4, w = bw - 10, hh = bh - 8;
    g.fillStyle = tones[Math.floor(r() * tones.length)]; g.fillRect(x, y, w, hh);
    blot(g, x + w * r(), y + hh * r(), 20 + 30 * r(), r() < 0.5 ? "255,200,170" : "110,40,30", 0.14, S, S);
    g.fillStyle = "rgba(255,220,190,0.3)"; g.fillRect(x, y, w, 3);
    g.fillStyle = "rgba(80,24,16,0.3)"; g.fillRect(x, y + hh - 3, w, 3);
  }
  noise(g, 0, 0, S, S, r, 4000, 0.035);
});
/** warm PLUM QUILTED panels (1 tile = one 0.6 m panel): a soft pillow gradient, a gold stitched inset, brass buttons at the corners */
export const plumQuiltTex = () => ctex("chPlumQ", 512, 512, (g, r) => {
  g.fillStyle = "#7a3a6e"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(255,170,210,0.5)"); gr.addColorStop(0.6, "rgba(190,90,160,0.2)"); gr.addColorStop(1, "rgba(50,10,50,0.5)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "255,190,220" : "50,10,50", 0.07, 512, 512);
  g.strokeStyle = "rgba(46,12,44,0.55)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(255,190,220,0.3)"; g.lineWidth = 4; g.strokeRect(9, 9, 494, 494);
  g.setLineDash([16, 12]); g.strokeStyle = "rgba(255,214,110,0.5)"; g.lineWidth = 3; g.strokeRect(30, 30, 452, 452); g.setLineDash([]);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#e0b040"; ell(g, x, y, 20, 20); g.fill(); g.fillStyle = "rgba(255,248,210,0.9)"; ell(g, x - 5, y - 6, 8, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** THE REWARD ROOM floor (1 tile = 1 m): teal tiles in a diamond pattern, gold diamonds at the crossings, a soft sheen */
export const rewardFloorTex = () => ctex("chRwFloor", 1024, 1024, (g, r) => {
  const S = 1024, N = 2, T = S / N;
  g.fillStyle = "#1e6e74"; g.fillRect(0, 0, S, S);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * T, y = j * T, k = (i + j) % 2;
    g.fillStyle = k ? "#2a8a8a" : "#237c80"; g.fillRect(x + 4, y + 4, T - 8, T - 8);
    blot(g, x + T * r(), y + T * r(), 90 + 80 * r(), "180,255,240", 0.1, S, S);
    g.fillStyle = "rgba(200,255,240,0.25)"; g.fillRect(x + 4, y + 4, T - 8, 4); g.fillStyle = "rgba(10,40,50,0.3)"; g.fillRect(x + 4, y + T - 8, T - 8, 4);
  }
  // gold diamonds at every tile crossing (quartered at the texture edges: seamless)
  for (const [cx, cy] of [[0, 0], [T, 0], [S, 0], [0, T], [T, T], [S, T], [0, S], [T, S], [S, S]]) {
    const d = 70;
    g.fillStyle = "#e8b23a"; g.beginPath(); g.moveTo(cx, cy - d); g.lineTo(cx + d, cy); g.lineTo(cx, cy + d); g.lineTo(cx - d, cy); g.closePath(); g.fill();
    g.fillStyle = "#ffd868"; g.beginPath(); g.moveTo(cx, cy - d * 0.55); g.lineTo(cx + d * 0.55, cy); g.lineTo(cx, cy + d * 0.55); g.lineTo(cx - d * 0.55, cy); g.closePath(); g.fill();
  }
  noise(g, 0, 0, S, S, r, 3000, 0.02);
});
/** the far CITY blocks' facade (1 tile = 4 x 4 m: 4 bays x 4 floors): pale plaster (tinted per building by vertex colour), windows in a soft
 *  mid-blue glass, some lit warm; `lit` = the EMISSIVE twin (only the warm windows, black elsewhere). No signs, no words. */
export const cityWinTex = (lit: boolean) => ctex("chCityWin" + (lit ? "L" : ""), 512, 512, (g, r) => {
  const S = 512, n = 4, c = S / n;
  g.fillStyle = lit ? "#000000" : "#f4eee6"; g.fillRect(0, 0, S, S);
  if (!lit) { for (let i = 0; i < 10; i++) blot(g, r() * S, r() * S, 40 + 60 * r(), r() < 0.5 ? "255,255,250" : "150,120,110", 0.08, S, S); g.fillStyle = "rgba(120,90,90,0.18)"; for (let j = 0; j < n; j++) g.fillRect(0, j * c + c - 8, S, 5); }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * c + c * 0.28, y = j * c + c * 0.22, w = c * 0.44, h = c * 0.52, on = r() < 0.3;
    if (lit) { if (on) { const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "#ffd890"); gr.addColorStop(1, "#f09858"); g.fillStyle = gr; g.fillRect(x, y, w, h); } continue; }
    g.fillStyle = "#e8dccc"; g.fillRect(x - 5, y - 5, w + 10, h + 10);
    const gr = g.createLinearGradient(0, y, 0, y + h);
    if (on) { gr.addColorStop(0, "#ffd890"); gr.addColorStop(1, "#f09858"); } else { gr.addColorStop(0, "#9aa6e0"); gr.addColorStop(1, "#5a64ac"); }
    g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(x + w * 0.15, y, w * 0.12, h);
    g.fillStyle = "#e8dccc"; g.fillRect(x + w / 2 - 2, y, 4, h);
  }
});
