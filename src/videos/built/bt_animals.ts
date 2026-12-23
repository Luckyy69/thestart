// OWNER: cast. THE THINGS that are drawn, not built: THE KOALA (the judge: broad, boxy, half asleep, a square dark waistcoat) and THE PAPER ANIMALS (a frog with its eyes on different floors, a crumpled bird, a lopsided elephant-ish box), folded out of flat square sheets.
// Drawing space: the foot at (0, 0), 100 units = the animal's height, y down. Folds are flat, angular and simple; no trunk, no long neck; closed mouths, no tongues.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, rgba, thru, rrect, glow, lerp, cl01, WHITE, local } from "./bt_kit";
import { Beast, BeastSt, smooth } from "./story";
type C3 = [number, number, number]; const DK: C3 = [0.76, 0.7, 0.8];
/** one flat facet of folded paper: a soft light from the upper left, a crisp ink edge, a paler cut edge just inside */
const facet = (p: Pen, q: P2[], c: string, k = 1, ink = 3.4) => {
  const col = k === 1 ? c : mul(c, [Math.min(1.25, k), Math.min(1.22, k), Math.min(1.2, k + (k < 1 ? 0.05 : 0))]), g = p.g; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of q) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  p.poly(q, col, 0); p.clip(q, () => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, "rgba(255,255,255,0.26)"); gr.addColorStop(0.5, "rgba(255,255,255,0.02)"); gr.addColorStop(1, "rgba(60,20,90,0.2)"); g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.lineJoin = "round"; p.path(q, true); g.lineWidth = 4.6; g.strokeStyle = "rgba(255,255,255,0.4)"; g.stroke(); }); g.lineJoin = "round"; p.poly(q, null, ink);
};
const crease = (p: Pen, q: P2[], c: string) => { const g = p.g; g.lineCap = "round"; g.lineJoin = "round"; p.stroke(q, 1.7, rgba(mul(c, [0.5, 0.45, 0.6]), 0.75)); };
export const PAPERC: Record<Beast, { c: string; b: string; e: string }> = { frog: { c: "#3fd45a", b: "#d8ffc0", e: "#1f9a58" }, bird: { c: "#ff4f8a", b: "#ffd6e4", e: "#c01f6a" }, ele: { c: "#7a86ff", b: "#dfe2ff", e: "#4a4ad0" } };
/** a square sheet standing on its corner -> three folds -> a small fat packet (u 0 .. 1) */
const drawSheet = (p: Pen, w: Beast, u: number) => {
  const { c, b } = PAPERC[w], f1 = smooth(u / 0.3), f2 = smooth((u - 0.3) / 0.28), f3 = smooth((u - 0.6) / 0.2), end = smooth((u - 0.8) / 0.2), S = lerp(1.06, 1.5, end), g = p.g;
  g.save(); g.translate(0, 26 * end * f3); g.scale(S, S);
  const ct = Math.cos(f1 * Math.PI), T: P2 = [0, -50 - 50 * ct], cr = 17, sideL: P2 = [lerp(-50, 16, f2), -50 + 6 * Math.sin(f2 * Math.PI)], sideR: P2 = [lerp(50, -16, f2), -50 - 9 * Math.sin(f2 * Math.PI)];
  const tip = 34 * f3, tipY = -tip;
  // the sheet's own lower half (its corners fold in over two upright creases)
  const base: P2[] = f2 > 0.01 ? [[-cr, -50], [cr, -50], [cr, -cr], [0, 0], [-cr, -cr]] : [[-50, -50], [50, -50], [0, 0]];
  facet(p, base, c); if (f1 < 0.5) facet(p, [[-50, -50], T, [50, -50]], c); else if (f2 < 0.01) facet(p, [[-50, -50], T, [50, -50]], b);
  if (f1 > 0 && f1 < 1) crease(p, [[-50, -50], [50, -50]], c); if (f1 === 0) crease(p, [[-46, -50], [46, -50]], c);
  if (f2 > 0.01) { facet(p, [[cr, -50], sideR, [cr, -cr]], f2 > 0.5 ? b : c, f2 > 0.5 ? 0.95 : 1); facet(p, [[-cr, -50], sideL, [-cr, -cr]], f2 > 0.5 ? c : b, f2 > 0.5 ? 1.08 : 1); }
  if (f3 > 0.01) facet(p, [[-cr, -cr], [cr, -cr], [0, tipY]], f3 > 0.5 ? b : c, 0.98);
  g.restore();
};
/** a glued-on round paper eye */
const pEye = (p: Pen, x: number, y: number, r: number, b: BeastSt, col: string, off: P2) => { const g = p.g; g.lineCap = "round"; if (b.happy > 0.5) { p.stroke(thru([x - r * 0.9, y + r * 0.35], [x, y - r * 0.6], [x + r * 0.9, y + r * 0.35], 10), 4.4); return; } if (b.lid > 0.9) { p.stroke(thru([x - r, y], [x, y + r * 0.5], [x + r, y], 10), 4.4); return; }
  const E: P2[] = Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 6.2832; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }); p.poly(E, "#ffffff", 3.6); p.clip(E, () => { const px = x + (b.look[0] * 0.42 + off[0]) * r, py = y + (b.look[1] * 0.42 + off[1]) * r; p.dot(px, py, r * 0.5, "#241736"); p.dot(px - r * 0.17, py - r * 0.18, r * 0.18, WHITE); if (b.lid > 0.03) p.poly(rrect(x - r - 3, y - r - 3, x + r + 3, y - r + 2 * r * b.lid, 1), col, 0); }); if (b.lid > 0.03) { const yl = y - r + 2 * r * b.lid, hw = Math.sqrt(Math.max(0, r * r - (yl - y) ** 2)); p.stroke([[x - hw, yl], [x + hw, yl]], 3.6); } };
/** ONE FINISHED ANIMAL */
const drawFolded = (p: Pen, s: BeastSt) => {
  const { c, b, e } = PAPERC[s.w], d = Math.max(0, s.droop), pr = s.pride, g = p.g; g.lineCap = "round"; g.lineJoin = "round"; const sm = 1 - 2 * d;   // (sm: the smile 1 .. -1)
  const mouth = (q: P2[]) => p.stroke(q, 3.8);
  if (s.w === "frog") {
    facet(p, [[-60, 0], [-20, 0], [-38, -23 + 5 * d]], e); facet(p, [[62, 0], [18, 0], [40, -17 + 5 * d]], e, 1.1);
    facet(p, [[-42, 0], [40, 0], [31, -44], [-33, -40]], c, 0.92); facet(p, [[-14, 0], [22, 0], [6, -34]], b); crease(p, [[-42, 0], [-10, -40]], c);
    const hy = 7 * d, R = (x: number, y: number): P2 => [x + (y + 40) * 0.05 * d, y + hy];
    // the eye towers: two different floors
    facet(p, [R(10, -66), R(42, -64), R(41, -112 + 16 * d), R(9, -108 + 16 * d)], c, 0.96); facet(p, [R(-46, -58), R(-12, -66), R(-15, -90 + 5 * d), R(-44, -84 + 5 * d)], c, 1.06);
    facet(p, [R(-46, -34), R(-60, -54), R(-22, -75), R(32, -70), R(56, -49), R(44, -30), R(0, -24)], c, 1.06); p.clip([R(-46, -34), R(-60, -54), R(-22, -75), R(32, -70), R(56, -49), R(44, -30), R(0, -24)], () => { p.poly([R(-60, -54), R(-2, -47), R(56, -49), R(44, -30), R(0, -24), R(-46, -34)], rgba(b, 0.55), 0); p.poly([R(32, -70), R(56, -49), R(18, -48)], rgba(e, 0.35), 0); }); crease(p, [R(-22, -75), R(-2, -47)], c); crease(p, [R(32, -70), R(18, -48)], c); g.lineJoin = "round"; p.poly([R(-46, -34), R(-60, -54), R(-22, -75), R(32, -70), R(56, -49), R(44, -30), R(0, -24)], null, 3.6);
    mouth([R(-36, -47 - 3 * sm), R(-17, -41 + 2 * sm), R(2, -44 + 4 * sm), R(20, -38 + 4 * sm), R(41, -45 - 4 * sm)]); p.ell(...R(-40, -38), 6, 3.6, rgba("#ff5a7a", 0.5), 0); p.ell(...R(42, -37), 6, 3.6, rgba("#ff5a7a", 0.5), 0);
    pEye(p, ...R(-29, -79 + 4 * d), 12.5, s, c, [-0.18, 0.16]); pEye(p, ...R(25, -96 + 15 * d), 16, s, c, [0.2, -0.12]); return;
  }
  if (s.w === "bird") {
    const wg = 26 * d - 8 * pr, W = (x: number, y: number): P2 => [x, y + 9 * d];
    facet(p, [[40, -40], [80, -60 + 26 * d], [84, -34 + 22 * d], [52, -16]], e, 1.1);   // the bent tail
    facet(p, [[-14, -50], [-60, -92 + wg * 1.6], [-76, -58 + wg], [-40, -28]], c, 1.1); facet(p, [[-14, -50], [-60, -92 + wg * 1.6], [-34, -52 + wg * 0.5]], b);   // the good wing
    facet(p, [[16, -48], [46, -80 + wg * 1.4], [58, -52 + wg * 0.6], [38, -30]], c, 0.86);   // the short one
    facet(p, [[-56, -26], [-22, -54], [30, -52], [58, -22], [34, 0], [-30, 0]], c); facet(p, [[-22, -54], [30, -52], [4, -14]], c, 1.12); facet(p, [[-30, 0], [34, 0], [4, -14]], e, 1.05); crease(p, [[-56, -26], [-34, -20], [-24, -30], [-10, -16]], c); crease(p, [[58, -22], [40, -26], [34, -14], [18, -20]], c);
    facet(p, [W(-26, -48), W(-34, -76), W(-8, -100), W(26, -90), W(30, -58), W(10, -44)], c, 1.05); facet(p, [W(26, -90), W(30, -58), W(8, -66)], e, 1.15); facet(p, [W(-8, -100), W(-20, -112 + 8 * d), W(8, -110 + 8 * d), W(10, -95)], b);
    facet(p, [W(-19, -70), W(17, -73), W(3, -47 + 2 * d)], "#ffb02a"); p.stroke([W(-13, -66 + 2 * d), W(-1, -60 - 3 * d), W(12, -68 + 3 * d)], 3.2);
    pEye(p, ...W(-15, -80), 11, s, c, [0.25, 0.1]); pEye(p, ...W(12, -86), 14, s, c, [-0.28, 0.0]); p.ell(...W(-27, -64), 5, 3.2, rgba("#ffe0ea", 0.65), 0); return;
  }
  // the box that wanted to be an elephant
  const ea = 22 * d - 7 * pr, H = (x: number, y: number): P2 => [x, y + 6 * d];
  facet(p, [H(-26, -78), H(-84, -98 + ea * 1.7), H(-92, -44 + ea), H(-28, -30)], c, 1.1); facet(p, [H(-34, -70), H(-74, -84 + ea * 1.6), H(-80, -52 + ea), H(-34, -40)], b); facet(p, [H(28, -80), H(60, -84 + ea * 1.4), H(68, -56 + ea * 0.8), H(32, -46)], c, 0.86);
  facet(p, [[-40, 0], [-6, 0], [-8, -26], [-36, -26]], e, 1.1); facet(p, [[10, 0], [44, 0], [38, -26], [10, -26]], e); facet(p, [[-38, -8], [40, -10], [34, -40], [-34, -36]], c, 0.86);
  const F: P2[] = [H(-34, -84), H(34, -90), H(40, -24), H(-36, -18)]; facet(p, F, c, 1.04); crease(p, [H(-34, -84), H(4, -52), H(40, -24)], c); facet(p, [H(34, -90), H(12, -88), H(36, -66)], b);
  facet(p, [H(-19, -46), H(20, -49), H(25, -24), H(-17, -20)], c, 1.18); crease(p, [H(-16, -36), H(21, -39)], c); facet(p, [H(-20, -34), H(-31, -34), H(-23, -22)], "#fffbe8"); facet(p, [H(24, -36), H(36, -38), H(28, -25)], "#fffbe8");
  p.stroke([H(-10, -28 - 1.5 * sm), H(2, -27 + 2 * sm), H(16, -30 - 2 * sm)], 3.4); pEye(p, ...H(-19, -63), 9.5, s, c, [0.1, 0.12]); pEye(p, ...H(17, -70), 13, s, c, [-0.1, -0.1]); p.ell(...H(-26, -50), 5, 3.2, rgba("#ff7aa0", 0.5), 0); p.ell(...H(30, -53), 5, 3.2, rgba("#ff7aa0", 0.5), 0);
};
export const drawBeast = (p: Pen, s: BeastSt) => {
  const g = p.g; if (s.open < 0.02) { drawSheet(p, s.w, s.fold); return; } const o = s.open, k = lerp(0.42, 1, o) * (1 + 0.16 * s.pride), kx = lerp(0.34, 1, o) * (1 + 0.14 * s.pride); g.save(); g.scale(kx, k); drawFolded(p, s); g.restore();
};
/** a deadpan half-shut eye */
const heavyEye = (p: Pen, x: number, y: number, r: number, lid0: number, look: [number, number], skin: string, sd: number) => { const lid = cl01(lid0), g = p.g; g.lineCap = "round"; if (lid > 0.93) { p.stroke(thru([x - r, y + r * 0.2], [x, y + r * 0.55], [x + r, y + r * 0.2], 10), 3.6); return; }
  const E: P2[] = Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 6.2832; return [x + r * Math.cos(a), y + r * 0.95 * Math.sin(a)]; }), yl = y - r * 0.95 + 1.9 * r * lid; p.poly(E, "#fff8ea", 3.2); p.clip(E, () => { p.dot(x + look[0] * r * 0.45, y + r * 0.22 + look[1] * r * 0.35, r * 0.46, "#241a34"); p.dot(x + look[0] * r * 0.45 - r * 0.14, y + r * 0.1 + look[1] * r * 0.35, r * 0.14, WHITE); p.poly(rrect(x - r - 4, y - r - 6, x + r + 4, yl, 1), skin, 0); }); p.stroke([[x - r * 1.04, yl + sd * 0.5], [x + r * 1.04, yl - sd * 0.5]], 3.8); p.stroke(thru([x - r * 0.8, y + r * 1.15], [x, y + r * 1.4], [x + r * 0.8, y + r * 1.15], 10), 2, rgba(INK, 0.5)); };
/** THE JUDGE: a koala like a chest of drawers. The desk hides him from the waistcoat down */
export const drawKoala = (p: Pen, k: { lid: number; look: [number, number]; sq: number; tilt: number }) => {
  const c = "#8e9cc4", d = "#5a6496", l = "#c4cdea", g = p.g; g.lineJoin = "round"; g.lineCap = "round";
  const B: P2[] = [[-62, 4], [-62, -26], ...thru([-62, -26], [-58, -44], [-40, -46], 8), [40, -46], ...thru([40, -46], [58, -44], [62, -26], 8), [62, 4]]; p.shadedFill(B, c, d, -2.3, 60, 0.35); p.poly(B, null, 4);
  // the square dark waistcoat, its light shirt front and one flat square bow tie
  const V = rrect(-44, -46, 44, 6, 4); p.shadedFill(V, "#3a2c5e", "#1c1438", -2.3, 46, 0.3); p.poly(V, null, 4); const sh: P2[] = [[-17, -47], [17, -47], [15, 6], [-15, 6]]; p.poly(sh, "#fff4e0", 3.6); p.poly(rrect(-17, -39, 17, -27, 3), "#d8264e", 3.8); p.poly(rrect(-5, -39, 5, -27, 2), "#8e1440", 3.2); p.poly(rrect(24, -24, 37, -11, 2.5), "#ffc83a", 3.4);
  local(p, 0, -44, k.tilt, () => {
    for (const s of [-1, 1]) { const q = rrect(s * 51 - 19, -60, s * 51 + 19, -21, 13); p.shadedFill(q, c, d, -2.3, 22, 0.35); p.poly(q, null, 4.2); const i = rrect(s * 53 - 10.5, -51, s * 53 + 10.5, -29, 7); p.poly(i, l, 0); }
    const H = rrect(-47, -56, 47, 6, 19); p.shadedFill(H, c, d, -2.3, 46, 0.35); p.clip(H, () => { glow(p, -20, -46, 34, "#eef2ff", 0.45); p.poly(rrect(-30, -10, 30, 12, 9), l, 0); }); p.poly(H, null, 4.4);
    heavyEye(p, -25, -28, 9.4, k.lid, k.look, mul(c, [0.86, 0.86, 0.92]), -1); heavyEye(p, 25, -28, 9.4, k.lid, k.look, mul(c, [0.86, 0.86, 0.92]), 1); for (const s of [-1, 1]) p.stroke([[s * 34, -44.5], [s * 16, -43]], 4.2, mul(d, DK));
    const n = rrect(-15, -29, 15, -6, 9); p.shadedFill(n, "#4a3a66", "#241a3c", -2.3, 15, 0.35); p.poly(n, null, 3.8); p.ell(-5, -23.5, 5.5, 2.8, rgba(WHITE, 0.6), 0); p.stroke([[-15, 0.5], [15, 0.5]], 3.8);
  });
};
