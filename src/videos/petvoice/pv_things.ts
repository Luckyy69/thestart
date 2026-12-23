// OWNER: cast. THE THINGS that are drawn, not built: the king's crown, the PUPPY and its friends, THE OLD DOG and the other grown-ups. All of them face us, all of them sit on their own cushion, ledge or step; closed mouths, no tongues.
// Drawing space: the foot at (0, 0), 100 units = the animal's height, y down.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, glow, lerp, cl01, WHITE } from "./pv_kit";
import { Beast, BeastSt } from "./story";
type C3 = [number, number, number]; const DK: C3 = [0.8, 0.66, 0.7];
/** THE CROWN: massive, square, five flat merlons; w = 100 units wide, its lower edge at y = 0 */
export const drawCrown = (p: Pen, tiny = false) => {
  const Q: P2[] = [[-50, 0]]; const n = tiny ? 3 : 5, w = 100 / (n * 2 - 1); for (let i = 0; i < n; i++) { const x = -50 + i * 2 * w; Q.push([x - (i === 0 ? 3 : 0), -50], [x + w + (i === n - 1 ? 3 : 0), -50]); if (i < n - 1) Q.push([x + w, -33], [x + 2 * w, -33]); } Q.push([50, 0], ...thru([50, 0], [0, 7], [-50, 0], 10));
  const g = p.g; g.lineJoin = "round"; p.poly(Q.map(([x, y]): P2 => [x, y + 3]), "#a85a14", 7); p.shadedFill(Q, "#ffc832", "#d88a1e", -2.3, 50, 0.35); p.clip(Q, () => { glow(p, -26, -40, 34, "#fff6c0", 0.85); p.poly([[-56, -16], ...thru([-56, -16], [0, -9], [56, -16], 8), [56, 12], [-56, 12]], "#e89a22", 2.4); }); p.poly(Q, null, 4.6);
  for (const x of tiny ? [0] : [-31, 0, 31]) p.poly(rrect(x - 7, -30 + (x ? 0 : 1), x + 7, -17 + (x ? 0 : 1), 2.5), x ? "#2fd0d8" : "#e0244e", 3.4);
};
type Fur = { c: string; d: string; m: string; ear: string; in: string; patch?: string };
const PUPS: Partial<Record<Beast, Fur>> = {
  puppy: { c: "#ffc266", d: "#e08f3a", m: "#fff0cc", ear: "#d0782e", in: "#f4a45a" }, pupB: { c: "#fff4e2", d: "#d8b8a8", m: "#ffffff", ear: "#8a5238", in: "#b87a58", patch: "#b87a50" }, pupC: { c: "#8a5a40", d: "#5a3430", m: "#f0c8a0", ear: "#5c3228", in: "#8a5a48" },
  pupD: { c: "#aab4d8", d: "#7078ac", m: "#f0f4ff", ear: "#646c9c", in: "#8a92c0" }, pupE: { c: "#ffdca8", d: "#dca46a", m: "#fff6e0", ear: "#f08a5a", in: "#ffb088", patch: "#f08a5a" },
};
/** ONE PUPPY: a big round head on a small loaf of a body, wide flat ears lying on the head; they lift like two little wings */
export const drawPup = (p: Pen, b: BeastSt) => {
  const F = PUPS[b.w]!, g = p.g, e = b.ear, tx = b.turn * 7, R = 37;
  const body = [...rrect(-33, -38, 33, 0, 17)] as P2[]; p.shadedFill(body, F.c, F.d, -2.3, 30, 0.35); p.clip(body, () => { p.ell(tx * 0.3, -14, 17, 18, F.m, 0); glow(p, 0, -34, 30, F.d, 0.7); }); p.poly(body, null, 4.2);
  local(p, 0, -44, b.tilt, () => {
    const H: P2[] = Array.from({ length: 56 }, (_, i) => { const a = (i / 56) * 6.2832, x = Math.cos(a), y = Math.sin(a); return [x * R * (1.12 + 0.05 * Math.max(0, y)), -12 + y * R * (y < 0 ? 0.98 : 0.86)]; });
    p.shadedFill(H, F.c, F.d, -2.3, R, 0.35);
    p.clip(H, () => { if (F.patch) p.ell(17 + tx * 0.5, -22, 19, 21, F.patch, 0); p.ell(tx, 9, 21, 14, F.m, 0); p.ell(tx * 0.8, -40, 6, 14, rgba(F.m, 0.85), 0); glow(p, -16, -36, 22, "#fffbe0", 0.55); for (const sd of [-1, 1]) p.ell(tx + sd * 28, 3, 7.5, 5, rgba("#ff5a7a", 0.55), 0); });
    p.poly(H, null, 4.6);
    // the ears: flat flaps folded over the sides of the crown (0), lifted wide (1)
    for (const sd of [-1, 1]) { const rx = sd * 20 + tx * 0.35, ry = -43, an = lerp(1.02, -0.18, cl01((e + 0.2) / 1.2)) + (e > 1 ? -0.1 * (e - 1) : 0); local(p, rx, ry, sd * an, () => { const L = 33 + 4 * Math.max(0, e), q: P2[] = [...thru([sd * -8, -7], [sd * L * 0.5, -15], [sd * L, -7], 10), ...thru([sd * L, -7], [sd * (L + 7), 4], [sd * (L - 3), 11], 8).slice(1), ...thru([sd * (L - 3), 11], [sd * L * 0.45, 16], [sd * -6, 8], 10).slice(1)]; p.shadedFill(q, F.ear, mul(F.ear, DK), -2.3, 16, 0.3); if (e > 0.45) p.clip(q, () => p.ell(sd * L * 0.55, 2, L * 0.34, 6, rgba(F.in, cl01((e - 0.45) * 3)), 0)); p.poly(q, null, 4.4); }); }
    // the eyes: big, dark, wet; they GROW
    const lid = cl01(b.lid);
    for (const sd of [-1, 1]) { const x = tx + sd * 16.5, y = -11, r = 8.6 + 4.6 * b.eyeK; if (b.happy > 0.5) { g.lineCap = "round"; p.stroke(thru([x - 9, y + 4], [x, y - 7], [x + 9, y + 4], 10), 4.6); continue; } if (lid > 0.78) { g.lineCap = "round"; p.stroke(thru([x - 9, y], [x, y + 5], [x + 9, y], 10), 4.6); continue; }
      const E: P2[] = Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 6.2832; return [x + r * Math.cos(a), y + r * 1.1 * Math.sin(a)]; }); p.poly(E, "#2a1420", 3.6); p.clip(E, () => { const q = g.createLinearGradient(0, y, 0, y + r * 1.1); q.addColorStop(0, "rgba(138,64,60,0)"); q.addColorStop(1, "rgba(214,120,84,0.95)"); g.fillStyle = q; g.fillRect(x - r, y, 2 * r, r * 1.2); const lx = b.look[0] * r * 0.22, ly = b.look[1] * r * 0.2; p.dot(x - r * 0.32 + lx, y - r * 0.4 + ly, r * 0.36, WHITE); p.dot(x + r * 0.36 + lx, y + r * 0.34 + ly, r * 0.18, rgba(WHITE, 0.9)); if (lid > 0.05) p.poly(rrect(x - r - 3, y - r * 1.2 - 4, x + r + 3, y - r * 1.1 + 2.2 * r * lid, 1), F.c, 0); }); if (lid > 0.05) p.stroke([[x - r, y - r * 1.1 + 2.2 * r * lid], [x + r, y - r * 1.1 + 2.2 * r * lid]], 3.6); }
    const bw = 3 + 3 * b.eyeK; for (const sd of [-1, 1]) p.ell(tx + sd * 14, -27 - bw, 4.6, 2.5, mul(F.ear, [0.9, 0.9, 0.95]), 0, 0, 360, sd * -14);
    const n: P2[] = rrect(tx * 1.25 - 5.4, -1.5, tx * 1.25 + 5.4, 5.6, 3.2); p.poly(n, "#2a1420", 2.4); p.ell(tx * 1.25 - 1.6, 0.5, 2, 1.1, rgba(WHITE, 0.85), 0); g.lineCap = "round"; const mx = tx * 1.2, my = 9 - 1.2 * b.happy; p.stroke([...thru([mx - 9, my], [mx - 4.5, my + 5 + b.happy], [mx, my + 0.5], 8), ...thru([mx, my + 0.5], [mx + 4.5, my + 5 + b.happy], [mx + 9, my], 8).slice(1)], 3.4);
  });
};
type Dog = { c: string; d: string; c1: string; d1: string; m: string; ear: string; HW: number; HH: number; style: "old" | "shag" | "bull" | "point"; nose: string };
const DOGS: Partial<Record<Beast, Dog>> = {
  old: { c: "#7f8cb8", d: "#4c5688", c1: "#a4b2dc", d1: "#7480b4", m: "#aeb8dc", ear: "#5a6698", HW: 52, HH: 40, style: "old", nose: "#241a34" }, dogA: { c: "#b4703c", d: "#7a3f28", c1: "#b4703c", d1: "#7a3f28", m: "#e0a868", ear: "#7a4026", HW: 33, HH: 31, style: "shag", nose: "#2a1420" },
  dogB: { c: "#f0d8b8", d: "#c49a80", c1: "#f0d8b8", d1: "#c49a80", m: "#fff2dc", ear: "#8a5a48", HW: 40, HH: 29, style: "bull", nose: "#2a1420" }, dogC: { c: "#3f4468", d: "#23263e", c1: "#3f4468", d1: "#23263e", m: "#f4f6ff", ear: "#2c3052", HW: 31, HH: 33, style: "point", nose: "#14101e" },
};
const heavyEye = (p: Pen, x: number, y: number, r: number, b: BeastSt, skin: string, sd: number) => { const lid = cl01(b.lid), g = p.g; g.lineCap = "round"; if (lid > 0.93) { p.stroke(thru([x - r, y + r * 0.25], [x, y + r * 0.62], [x + r, y + r * 0.25], 10), 4.4); p.stroke(thru([x - r * 0.8, y + r], [x, y + r * 1.32], [x + r * 0.8, y + r], 10), 2.6, rgba(INK, 0.55)); return; }
  const E: P2[] = Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 6.2832; return [x + r * Math.cos(a), y + r * 0.95 * Math.sin(a)]; }), yl = y - r * 0.95 + 1.9 * r * lid; p.poly(E, "#fff8ea", 4); p.clip(E, () => { p.dot(x + b.look[0] * r * 0.5, y + r * 0.12 + b.look[1] * r * 0.35, r * 0.46, "#241a34"); p.dot(x + b.look[0] * r * 0.5 - r * 0.14, y + b.look[1] * r * 0.35, r * 0.13, WHITE); p.poly(rrect(x - r - 4, y - r - 6, x + r + 4, yl, 1), skin, 0); }); p.stroke([[x - r * 1.02, yl + sd * 0.6], [x + r * 1.02, yl - sd * 0.6]], 4.4); p.stroke(thru([x - r * 0.9, y + r * 1.12], [x, y + r * 1.42], [x + r * 0.9, y + r * 1.12], 10), 2.6, rgba(INK, 0.5)); };
/** A GROWN-UP DOG: a deadpan square head on a broad square chest. The OLD one lies like a sofa: head and two far-apart square paws on the step */
export const drawDog = (p: Pen, b: BeastSt) => {
  const D = DOGS[b.w]!, k = b.k, mixQ = (a: string, z: string) => (k > 0.99 ? z : k < 0.01 ? a : k > 0.5 ? z : a), c = mixQ(D.c, D.c1), d = mixQ(D.d, D.d1), g = p.g, old = D.style === "old", j = b.jig, W = D.HW, H = D.HH;
  if (old) {
    const B: P2[] = [[-104, 0], ...thru([-106, -30], [-96, -62], [-62, -66], 10), ...thru([-62, -66], [0, -74], [62, -66], 14), ...thru([62, -66], [96, -62], [106, -30], 10), [104, 0]]; p.shadedFill(B, c, d, -2.3, 90, 0.35); p.clip(B, () => { glow(p, -50, -60, 50, "#eef2ff", 0.35); glow(p, 0, -20, 80, d, 0.8); for (const sd of [-1, 1]) p.stroke(thru([sd * 74, -58], [sd * 86, -34], [sd * 80, -8], 10), 3, rgba(INK, 0.35)); }); p.poly(B, null, 4.8);
    for (const sd of [-1, 1]) { const q = rrect(sd * 78 - 21, -17, sd * 78 + 21, 9, 7); p.shadedFill(q, D.m, c, -2.3, 20, 0.3); p.poly(q, null, 4.4); for (const u of [-7, 7]) p.stroke([[sd * 78 + u, -3], [sd * 78 + u, 6]], 3, rgba(INK, 0.7)); }
  } else { const B: P2[] = [[-W * 1.02, 0], ...thru([-W * 1.0, -20], [-W * 0.98, -46], [-W * 0.66, -54], 10), [W * 0.66, -54], ...thru([W * 0.66, -54], [W * 0.98, -46], [W * 1.0, -20], 10), [W * 1.02, 0]]; p.shadedFill(B, c, d, -2.3, W, 0.35); p.clip(B, () => { p.poly(rrect(-W * 0.45, -44, W * 0.45, 6, 12), D.m, 0); glow(p, 0, -44, W, d, 0.8); }); p.poly(B, null, 4.8); }
  const cy = old ? -42 : -66, cx = b.turn * 5; local(p, cx, cy, b.tilt, () => {
    // ears: flat squares folded down the upper corners
    const ear = (sd: number) => { if (D.style === "point") { const q: P2[] = [[sd * W * 0.98, -H * 0.5], [sd * W * 0.95, -H * 1.36], [sd * W * 0.3, -H * 0.9]]; g.lineJoin = "round"; p.poly(q, D.ear, 5); return; } const w = old ? 19 : D.style === "bull" ? 13 : 15, h = old ? 34 : D.style === "bull" ? 15 : 34; local(p, sd * (W - 3), -H * 0.86, sd * (old ? -0.1 : D.style === "bull" ? -0.5 : -0.04), () => { const q = rrect(sd > 0 ? -4 : -w, -4, sd > 0 ? w : 4, h, 7); p.shadedFill(q, D.ear, mul(D.ear, DK), -2.3, h * 0.6, 0.3); p.poly(q, null, 4.6); }); };
    if (D.style === "point") { ear(-1); ear(1); }
    const Hd = rrect(-W, -H, W, H, old ? 20 : 15); p.shadedFill(Hd, c, d, -2.3, W, 0.35); p.clip(Hd, () => { glow(p, -W * 0.5, -H * 0.8, W * 0.7, "#fff8f0", 0.4); if (D.style === "point") p.poly(rrect(-7, -H - 4, 7, H, 3), D.m, 0); if (old || D.style === "bull") { g.lineCap = "round"; for (const i of old ? [0, 1, 2] : [0, 1]) p.stroke(thru([-W * (0.5 - 0.09 * i), -H * (0.86 - 0.17 * i)], [0, -H * (0.62 - 0.17 * i)], [W * (0.5 - 0.09 * i), -H * (0.86 - 0.17 * i)], 12), 3.4, rgba(INK, 0.6)); } }); p.poly(Hd, null, 5);
    if (D.style !== "point") { ear(-1); ear(1); }
    const r = old ? 11 : 7.6, ex = old ? 25 : W * 0.48, ey = old ? -9 : -H * 0.2; for (const sd of [-1, 1]) heavyEye(p, sd * ex, ey, r, b, mul(c, [0.86, 0.86, 0.92]), sd);
    if (D.style === "shag") { const q: P2[] = [[-W - 2, -H - 3], [W + 2, -H - 3], [W + 1, -H * 0.42]]; for (let i = 0; i <= 6; i++) { const x = W + 1 - ((2 * W + 2) * (i + 0.5)) / 7; q.push([x, -H * (i % 2 ? 0.5 : 0.34)]); } q.push([-W - 1, -H * 0.42]); g.lineJoin = "round"; p.shadedFill(q, mul(c, [1.14, 1.1, 1.05]), c, -2.3, W, 0.3); p.poly(q, null, 4.4); }
    // the muzzle: ONE broad square cushion with a drooping lower edge (the jowls), a flat nose, a straight mouth
    const mw = old ? 33 : W * 0.62, mt = old ? 1 : 1, mb = H * (old ? 0.96 : 0.9), jy = 2.6 * j, q: P2[] = [[-mw * 0.7, mt], [mw * 0.7, mt], ...thru([mw * 0.95, mt + 8], [mw * 1.1, mb * 0.6 + jy * 0.4], [mw, mb + jy], 8), ...thru([mw, mb + jy], [mw * 0.5, mb + 5 + jy], [mw * 0.3, mb - 3], 8).slice(1), ...thru([-mw * 0.3, mb - 3], [-mw * 0.5, mb + 5 - jy], [-mw, mb - jy], 8), ...thru([-mw, mb - jy], [-mw * 1.1, mb * 0.6], [-mw * 0.95, mt + 8], 8).slice(1)];
    p.shadedFill(q, D.m, mul(D.m, DK), -2.3, mw, 0.35); p.poly(q, null, 4.4); const nw = old ? 11 : 8, n = rrect(-nw, mt - 4, nw, mt + (old ? 10 : 7), 4); p.poly(n, D.nose, 3); p.ell(-nw * 0.35, mt - 0.5, nw * 0.3, 1.8, rgba(WHITE, 0.7), 0); g.lineCap = "round"; const my = mt + (old ? 23 : 15); p.stroke(thru([-mw * 0.5, my + 2], [0, my - 1.5], [mw * 0.5, my + 2], 12), 4.2);
  });
};
/** the top of the head (its own 0 .. 100 height), for a hat */
export const headTop = (w: Beast): number => (w === "old" ? 82 : 97);
