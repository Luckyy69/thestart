// OWNER: cast. The small actors of "Cringe" as 2D drawings: THE OWL (very wide, square-ish, two big flat half-shut eyes; its head turns), THE SLICE (a square slab of cake), the square THOUGHTS (each shows only its owner), the lost shoe.
// Every drawing: the foot centre = the origin, y up is negative, 100 = the thing's height.
import { Pen, INK, blobPts, mul } from "../bridge/toon";
import { P2, local, thru, rgba, glow, cl01, rrect, WHITE, HEAD_K, B_A } from "./cr_kit";
import { CR_PAL as P, Folk, Owl, Think } from "./story";
import { drawHead, HeadS } from "./cr_head";
import { SPEC, cosOf } from "./cr_folk";

/** THE OWL */
export const drawOwl = (p: Pen, o: Owl, rim: string) => {
  const g = p.g, T = o.turn, sh = 30 * T; g.lineJoin = "round"; g.lineCap = "round"; const ol = p.ol; p.ol = 3.4;
  for (const sd of [-1, 1]) { const q = rrect(sd * 24 - 13, -7, sd * 24 + 13, 3, 4); p.poly(q, P.beak, 3.2); for (const k of [-4, 4]) p.stroke([[sd * 24 + k, -2], [sd * 24 + k, 2]], 2); }
  // the body: one wide soft square
  const b = rrect(-64, -78, 64, -1, 30); p.shadedFill(b, P.owl, P.owlDk, -2.3, 74, 0.35);
  p.clip(b, () => { p.poly(rrect(-34 + sh * 0.3, -44, 34 + sh * 0.3, 8, 18), "#c9a4d8", 0); for (let r = 0; r < 3; r++) for (let k = -2; k <= 2; k++) p.poly(rrect(sh * 0.3 + k * 15 + (r % 2) * 7 - 5, -36 + r * 11, sh * 0.3 + k * 15 + (r % 2) * 7 + 5, -30 + r * 11, 3), "#8a5fa4", 0); glow(p, 60, -30, 40, rim, 0.55); }); p.poly(b, null, 3.6);
  // the folded wings: two flat panels at the sides
  for (const sd of [-1, 1]) { const w: P2[] = [[sd * 66, -58], [sd * 48, -50], [sd * 45, -20], [sd * 56, -5], [sd * 66, -14]]; p.shadedFill(w, "#7d5a9c", P.owlDk, -2.3, 40, 0.3); p.poly(w, null, 3.4); for (const k of [0, 1]) p.stroke([[sd * 63, -36 + k * 11], [sd * 52, -34 + k * 11]], 2.4, rgba(INK, 0.7)); }
  // THE HEAD (it turns on the body, wide + flat on top, two broad corners)
  local(p, sh * 0.12, -56, o.tilt, () => {
    const hw = 67, h: P2[] = [[-hw, -22], [-hw - 1, -47], [-hw + 20, -36], ...thru([-hw + 26, -36], [0, -33], [hw - 26, -36], 8), [hw - 20, -36], [hw + 1, -47], [hw, -22], ...thru([hw, -14], [hw - 6, 24], [30, 29], 8), ...thru([24, 29], [0, 31], [-24, 29], 6), ...thru([-30, 29], [-hw + 6, 24], [-hw, -14], 8)];
    p.shadedFill(h, P.owlHi, P.owl, -2.3, 70, 0.35); p.clip(h, () => { glow(p, -44, -26, 40, "#e8c8ff", 0.5); glow(p, 64, 0, 34, rim, 0.6); }); p.poly(h, null, 3.6);
    const X = (x: number) => { const an = Math.asin(Math.max(-0.95, Math.min(0.95, x / hw))) + T * 0.75; return Math.sin(an) * hw * 0.97; }, K = (x: number) => Math.max(0.42, Math.min(1.04, Math.cos(Math.asin(x / hw) + T * 0.75) / Math.cos(Math.asin(x / hw))));
    const mask: P2[] = [...rrect(-1, -1, 1, 1, 0.4, 6)].map(([x, y]) => [X(x * 57), 1 + y * 25]); p.poly(mask, "#e6c9e8", 0);
    for (const sd of [-1, 1]) { const x = X(sd * 29), k = K(sd * 29); local(p, x, -1, 0, () => {
      const r = 24, E = blobPts(0, 0, { a: r, b: r * 0.98, nTop: 2.5, nBot: 2.5, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 44); p.poly(E, "#fff3b8", 3.8);
      p.clip(E, () => { const px = o.look[0] * 10, py = 3 + o.look[1] * 9; p.dot(px, py, 11.5, "#ffb52e"); p.dot(px, py, 8, P.pupil); p.dot(px - 3, py - 3.4, 2.8, WHITE); const yl = -r + 2 * r * cl01(o.lid); p.poly([[-40, -40], [40, -40], [40, yl], [-40, yl]], "#a884c0", 0); p.stroke([[-40, yl], [40, yl]], 4.4); });
      p.poly(E, null, 3.8);
    }, k, 1); }
    const bx = X(0); p.poly([[bx - 9, 11], [bx + 9, 11], [bx + 5, 20], [bx, 24], [bx - 5, 20]], P.beak, 3.2);
  });
  p.ol = ol;
};
/** THE SLICE: a wide square slab, three layers, a flat iced lid (100 high) */
export const drawSlice = (p: Pen) => {
  const w = 100, ol = 6.5; p.g.lineJoin = "round"; const b = rrect(-w, -86, w, 0, 9); p.shadedFill(b, "#ffbe3c", "#e8872a", -2.3, 110, 0.3);
  p.clip(b, () => { p.poly([[-w, -58], [w, -58], [w, -44], [-w, -44]], P.rasp, 0); p.poly([[-w, -30], [w, -30], [w, -17], [-w, -17]], P.turq, 0); for (let i = 0; i < 9; i++) p.poly(rrect(-90 + i * 22, i % 2 ? -72 : -9, -82 + i * 22, i % 2 ? -66 : -4, 2), "#f09a30", 0); });
  p.poly(b, null, ol); const l: P2[] = [[-w - 7, -100], [w + 7, -100], [w + 7, -76], ...Array.from({ length: 25 }, (_, i): P2 => { const u = 1 - i / 24; return [(-1 + 2 * u) * (w + 7), -76 + 8 * Math.abs(Math.sin(u * Math.PI * 4))]; }), [-w - 7, -76]]; p.shadedFill(l, P.rasp, P.raspDk, -2.3, 110, 0.3); p.poly(l, null, ol); p.g.lineCap = "round"; p.stroke([[-w * 0.8, -91], [-w * 0.1, -91]], 6, "#ff9ac0"); for (const x of [-0.5, 0.05, 0.6]) p.poly(rrect(x * w - 11, -112, x * w + 11, -96, 4), x < 0 ? P.lemon : x > 0.3 ? P.turqHi : P.lemon, 5);
};
/** one low party shoe from the side, its square toe to the right (100 long units high) */
export const drawShoe = (p: Pen, c: string, d: string) => {
  p.g.lineJoin = "round"; p.g.lineCap = "round"; const u: P2[] = [[-78, -18], [-78, -78], ...thru([-70, -92], [-46, -86], [-22, -90], 6), [-6, -72], [22, -58], ...thru([64, -52], [88, -44], [88, -18], 8)]; p.shadedFill(u, c, d, -2.3, 90, 0.35); p.poly(u, null, 7);
  p.poly(rrect(-84, -24, 94, 0, 9), "#fff4e2", 7); p.poly([[-10, -76], [16, -64], [6, -40], [-22, -46]], "#ffd23c", 6); p.stroke([[52, -50], [48, -26]], 5.5); p.stroke(thru([-66, -70], [-52, -66], [-40, -70], 6), 6, rgba(WHITE, 0.6));
};
/** a neutral head record for pictures inside thoughts */
export const plainHead = (who: Folk, o: Partial<HeadS> = {}): HeadS => ({ who, lt: -2.3, yaw: 0, pitch: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0], wide: 0.95, happy: 0, brow: 10, mouth: "wobble", mk: 0.8, blush: 0.9, hl: 0, hy: 0, bL: 0, bR: 0, worry: 8, cheek: 0, rim: "#ffffff", ear: 0, blow: 0, eyeK: 0.5, fl: 0, pupil: 0.9, wind: -1, cross: 0, goo: 0, hatY: -1, hatR: 0, tuft: true, mask: false, phones: false, ...o });
const BG: Record<Think, [string, string]> = { hair: ["#ffe05a", "#ffb93a"], nose: ["#7af0e2", "#2fc4d0"], shoes: ["#ffb0cc", "#ff6fa4"], hat: ["#ffe05a", "#ffb93a"], teeth: ["#c8a8ff", "#9a6aec"], ear: ["#ffc27a", "#ff9a4a"], brow: ["#b4f08a", "#62cc6a"], glasses: ["#c8a8ff", "#9a6aec"] };
/** A SQUARE THOUGHT (foot of its tail = the origin, 100 high): a thick white square, inside only its owner; big = with its question */
export const drawThought = (p: Pen, w: Folk, t: Think, f: number, big: boolean) => {
  const g = p.g, q = rrect(-46, -100, 46, -8, 13), i0 = rrect(-40.5, -94.5, 40.5, -13.5, 9), wob = Math.sin(f * 0.55), ol = p.ol; g.lineJoin = "round"; g.lineCap = "round";
  p.poly(q.map(([x, y]): P2 => [x, y + 2.4]), "#e8246c", 2.2); p.poly(q, "#ffffff", 2.2); const G = g.createLinearGradient(0, -94, 0, -14); G.addColorStop(0, BG[t][0]); G.addColorStop(1, BG[t][1]); p.clip(i0, () => { g.fillStyle = G; g.fillRect(-60, -110, 120, 110); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) p.poly(rrect(-40 + i * 20, -94 + j * 20, -20 + i * 20, -74 + j * 20, 0.5), "rgba(255,255,255,0.16)", 0); });
  const S0 = SPEC[w], k = 27 / (B_A * HEAD_K), cy = big ? -45 : -48;
  p.clip(i0, () => {
    if (t === "shoes") { const c = cosOf(w, "day"); for (const [sd, a, b] of [[-1, "#ff4f6a", "#b01f4a"], [1, "#2f6af0", "#173a9c"]] as [number, string, string][]) local(p, sd * 3, (sd < 0 ? -48 : -20) - (big ? 0 : 3), 0.07 * wob * sd, () => drawShoe(p, a, b), 0.27 * sd, 0.27); void c; }
    else local(p, 0, cy + 9, 0.05 * wob, () => {
      const kk = (t === "hair" ? 0.72 : t === "ear" ? 0.74 : 0.86) * k, H = plainHead(w, { tilt: 0 });
      // her hair has a mind of its own: a wide wild heap of square locks
      if (t === "hair") { const c = S0.hair, R0 = 21; for (let n = 0; n < 13; n++) { const a = Math.PI * (1.12 - 1.24 * (n / 12)), r = R0 * (1.5 + 0.42 * ((n * 7) % 3) / 2 + 0.07 * Math.sin(f * 0.5 + n * 2)); local(p, Math.cos(a) * r * 0.92, -Math.sin(a) * r * 0.86 - 2, Math.PI / 2 - a, () => { const l = rrect(-7, -12, 7, 14, 4); p.poly(l, c, 2.2); p.stroke([[-2.5, -7], [-2.5, 4]], 2, S0.hi); }); } }
      if (t === "ear") for (const sd of [-1, 1]) { p.ell(sd * 27, -1, 14 + wob, 17 + wob, S0.skin, 2.6); p.ell(sd * 27.5, 0, 7.5, 9.5, rgba(S0.ear, 0.7), 0); }
      local(p, 0, 0, 0, () => drawHead(p, H, [0, 0]), kk);
      if (t === "nose") { const r = 12.5 + 1.2 * wob; p.shadedFill(blobPts(0, 6, { a: r * 1.12, b: r, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), "#ff6a5a", "#d23a48", -2.3, r, 0.35); p.ell(0, 6, r * 1.12, r, null, 2.6); p.ell(-6, 0, 5, 3.4, rgba(WHITE, 0.9), 0); }
      if (t === "brow") for (const sd of [-1, 1]) local(p, sd * 12, -17 + 1.5 * wob * sd, sd * 0.16, () => p.poly(rrect(-13, -6, 13, 6, 4), S0.hair, 2.4));
      if (t === "glasses") for (const sd of [-1, 1]) { const u = rrect(sd * 13 - 14, -13, sd * 13 + 14, 11, 4); g.save(); g.rotate(0.12 * wob); p.path(u, true); g.lineWidth = 6.5; g.strokeStyle = INK; g.stroke(); g.lineWidth = 3.4; g.strokeStyle = "#e8246c"; g.stroke(); g.restore(); }
    });
    if (big) { const s = t === "hair" ? "MY HAIR?" : t === "nose" ? "MY NOSE?" : "MY SHOES?"; g.font = "900 15.5px 'Inter Display', 'Inter', 'Arial Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineWidth = 5.5; g.strokeStyle = INK; g.strokeText(s, 0, -78.5, 74); g.fillStyle = "#ffffff"; g.fillText(s, 0, -78.5, 74); }
  }); p.poly(i0, null, 1.6);
  // the tail: two little squares that lead down to the head
  for (const [x, y, r] of [[-6, -3.2, 3.6], [-1, 3.6, 2.4]]) p.poly(rrect(x - r, y - r, x + r, y + r, r * 0.45), "#ffffff", 1.9); void mul; p.ol = ol;
};
