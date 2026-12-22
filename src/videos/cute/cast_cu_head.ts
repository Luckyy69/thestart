// OWNER: agent c (cast). THE HEADS of "Cute": BEAN + PAL on the channel's own head blob, drawn as ONE turning, nodding form: every feature, the hair line and the ears sit on the same
// round head (W: yaw = the head turn, pitch = look up / down). BEAN = the brown cap + two cowlicks; PAL = round auburn curls. The hair swings with hl / hy (cast_cu_act's spring).
// Mouths are CLOSED (curves, a small dark "o"), or THE CLENCH: the closed teeth row as ONE simple white rounded shape (clenchMouth: BEAN's and the chick's are the same drawing).
// THE PRESSURE (press 0..1.2): two round rosy cheeks swell on the head's own outline and push the lower lids up (squint), nose + ears get rosier; the brows stay UP (delight, never anger).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp, glow, SH_SKIN, SH_HAIR, B_A, SKIN_B, HAIR, HEAD_K } from "./cast_cu_kit";
import { CU_PAL } from "./story";
import { MouthX } from "./cast_cu_act";

export type HeadS = {
  who: "bean" | "pal"; lt: number; yaw: number; pitch: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; happy: number; brow: number;
  mouth: MouthX; mk: number; blush: number; hl: number; hy: number;
  /** extra brow height per side (px), the inner ends lifted (px), cheeks full of held breath 0..1, the colour of the back rim light */
  bL: number; bR: number; worry: number; cheek: number; rim: string; press: number; squint: number;
};
const a = B_A, C0 = -0.1, R = 1.03;
const CUR = { hair: "#a4532a", hi: "#c9773f", lid: "#efb79a" };
/** a point of the FACE (head radii; 0 = centre, y down) -> the turned + nodded head (units); dep = its cos (1 = facing us) */
const W = (s: HeadS, x: number, y: number): P2 => { const u = Math.max(-1, Math.min(1, (x - C0) / R)), an = Math.max(-1.57, Math.min(1.57, Math.asin(u) + s.yaw)); return [(C0 + Math.sin(an) * R) * a, (y + 0.13 * s.pitch * Math.cos(Math.asin(u)) * Math.sqrt(Math.max(0.1, 1 - y * y))) * a]; };
const sxAt = (s: HeadS, x: number) => { const u = Math.asin(Math.max(-0.98, Math.min(0.98, (x - C0) / R))); return Math.max(0.55, Math.min(1.08, Math.cos(u + s.yaw) / Math.cos(u))); };

export const MOUTH_Y = 0.45 * a;
/** (contract) the head-local mouth centre */
export const mouthAt = (s: HeadS): P2 => W(s, 0, 0.5);

const ear = (p: Pen, s: HeadS, sd: number) => {
  // the ear on the near side slides in over the head, the far one tucks away behind it
  const an = (sd * Math.PI) / 2 + s.yaw, x = C0 + Math.sin(an) * (sd < 0 ? 1.07 : 1.07), w = 0.17 * (1 - 0.25 * Math.abs(Math.sin(s.yaw)));
  local(p, x * a, (0.08 + 0.05 * s.pitch) * a, 0, () => { p.ell(0, 0, w * a, 0.23 * a, SKIN_B, 5); p.ell(sd * 0.01 * a, 0.02 * a, w * 0.5 * a, 0.12 * a, rgba("#e8907a", 0.55), 0); if (s.press > 0.25) glow(p, 0, 0, 0.24 * a, "#ff5f7a", 0.75 * cl01((s.press - 0.25) / 0.7)); });
};
/** one curved loose lock from base b (units), length L, angle an (0 = up), curl c: a soft hooked tuft with a ROUND tip */
const lock = (p: Pen, b: P2, L: number, w: number, an: number, c: number, col: string) => local(p, b[0], b[1], an, () => {
  const q = [...thru([-w, 4], [-w * 0.7 + c * L * 0.25, -L * 0.55], [c * L * 0.55 - 3, -L], 8), ...thru([c * L * 0.55 + 3, -L + 3], [w * 0.75 + c * L * 0.18, -L * 0.45], [w, 4], 8)]; p.poly(q, col, 0); p.stroke(q, 4.5);   // (open at the root: no seam line on the cap)
});
const beanHair = (p: Pen, s: HeadS) => {
  const col = HAIR, hd = mul(col, SH_HAIR), q = (x: number, y: number) => W(s, x, y), nz = Math.min(1, Math.abs(s.yaw) / 0.3), sw = s.hl, up = s.hy;
  const seg = (A: P2, K: P2, B: P2, n = 8) => thru(q(...A), q(...K), q(...B), n).slice(1);
  const L0 = q(-1, 0), R0 = q(0.92, -0.03);
  const cap: P2[] = [
    ...thru([-1.1 * a, -0.02 * a], [-0.86 * a, -0.88 * a], [0.02 * a, -1.05 * a], 12), ...thru([0.02 * a, -1.05 * a], [0.79 * a, -0.9 * a], [0.93 * a, -0.08 * a], 12).slice(1),
    ...(s.yaw < 0 ? [[0.95 * a, 0.2 * a * nz] as P2, [R0[0], R0[1] + 0.2 * a * nz] as P2] : []), R0,
    ...seg([0.92, -0.03], [0.86, -0.42], [0.56, -0.5], 6), q(0.42, -0.34), q(0.3, -0.5), ...seg([0.3, -0.5], [0.06, -0.32], [-0.16, -0.46]), q(-0.3, -0.3), q(-0.46, -0.48), ...seg([-0.46, -0.48], [-0.82, -0.32], [-1, 0], 6),
    ...(s.yaw > 0 ? [[L0[0], L0[1] + 0.2 * a * nz] as P2, [-1.11 * a, 0.2 * a * nz] as P2] : []),
  ];
  p.gradFill(cap, col, hd, s.lt, 0.3);
  p.clip(cap, () => { p.g.lineCap = "round"; p.stroke(thru([-0.74 * a, -0.56 * a], [-0.5 * a, -0.86 * a], [-0.08 * a, -0.92 * a], 10), 0.1 * a, rgba("#a8653c", 0.75)); });
  p.poly(cap, null, 5);
  // the two cowlicks (they whip after the head)
  lock(p, [-0.05 * a, -1.0 * a], 0.33 * a * (1 + 0.3 * up), 0.1 * a, -0.42 + sw * 1.5, -0.25, col); lock(p, [0.14 * a, -0.99 * a], 0.27 * a * (1 + 0.3 * up), 0.085 * a, 0.42 + sw * 1.5, 0.3, col);
};
const palHair = (p: Pen, s: HeadS) => {
  const q = (x: number, y: number) => W(s, x, y), c = CUR.hair, seg: P2[] = [];
  for (let i = 0; i <= 14; i++) seg.push(q(0.92 - (1.92 * i) / 14, -0.52 + 0.46 * Math.pow(Math.abs((i / 14) * 2 - 1), 3)));
  const cap: P2[] = [...thru([-1.1 * a, -0.02 * a], [-0.86 * a, -0.88 * a], [0.02 * a, -1.05 * a], 12), ...thru([0.02 * a, -1.05 * a], [0.79 * a, -0.9 * a], [0.93 * a, -0.08 * a], 12).slice(1), ...(s.yaw < 0 ? [[0.95 * a, 0.12 * a] as P2] : []), ...seg, ...(s.yaw > 0 ? [[-1.11 * a, 0.12 * a] as P2] : [])];
  p.gradFill(cap, c, mul(c, SH_HAIR), s.lt, 0.3); p.poly(cap, null, 5);
  // round curls: the crown row on the silhouette, then the fringe row; each bobs with the spring, the top ones most
  const bob = (x: number, y: number, r: number, on: boolean) => {
    const h = Math.max(0, -y - 0.35), b = on ? [x * a, y * a] : q(x, y), dx = s.hl * h * 0.5 * a, dy = -s.hy * 0.14 * h * a;
    p.ell(b[0] + dx, b[1] + dy, r * a * (1 - 0.1 * s.hy * h), r * a * (0.92 + 0.14 * s.hy * h), c, 4.8); p.ell(b[0] + dx - r * 0.28 * a, b[1] + dy - r * 0.34 * a, r * 0.3 * a, r * 0.17 * a, rgba(CUR.hi, 0.95), 0, 0, 360, -25);
  };
  for (const [x, y, r] of [[-0.93, -0.42, 0.2], [0.83, -0.44, 0.19], [-0.72, -0.78, 0.25], [0.62, -0.82, 0.25], [-0.32, -1.02, 0.28], [0.22, -1.05, 0.29]] as [number, number, number][]) bob(x, y, r, true);
  for (const [x, y, r] of [[-0.66, -0.5, 0.19], [0.55, -0.52, 0.19], [-0.28, -0.64, 0.23], [0.18, -0.66, 0.22]] as [number, number, number][]) bob(x, y, r, false);
};
/** one eye at (0, 0): the soft dark dot -> the round white wide eye; lid = a real puffy skin eyelid; happy = "^" */
export const eye = (p: Pen, s: Pick<HeadS, "wide" | "happy" | "look"> & { squint?: number }, lid0: number, cute: number, lidCol = CUR.lid) => {
  const lid = cl01(lid0), wk = cl01(s.wide), h = cl01(s.happy), g = p.g, lk = s.look; g.lineCap = "round";
  if (h > 0.5) { const k = (h - 0.5) * 2; p.stroke(thru([-21, 9], [0, 9 - 19 * k], [21, 9], 14), 8); return; }
  if (lid > 0.8) { p.stroke(thru([-20, 1], [0, 13], [20, 1], 14), 7.5); return; }
  const rx = lerp(16.5, 25, wk), ry = lerp(22, 28, wk) * (1 - 0.5 * h), cx = lerp(lk[0] * 8, 0, wk), cy = lerp(2 + lk[1] * 6, 0, wk) + 8 * h, box = p;
  const E: P2[] = []; for (let i = 0; i < 44; i++) { const an = (i / 44) * Math.PI * 2; E.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an)]); }
  if (wk > 0.02) {
    box.poly(E, CU_PAL.eyeWhite, 5);
    const pr = lerp(16, cute > 0.5 ? 14 : 12, wk), px = cx + lk[0] * (rx - pr) * 0.86, py = cy + lk[1] * (ry - pr) * 0.86;
    p.clip(E, () => { p.dot(px, py, pr, CU_PAL.pupil); p.dot(px - pr * 0.34, py - pr * 0.38, pr * (0.38 + 0.08 * cute), WHITE); p.dot(px + pr * 0.36, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.9)); });
  } else { p.poly(E, CU_PAL.pupil, 0); if (lid < 0.75) p.clip(E, () => { p.dot(cx - 5.5, cy - 8, 6, WHITE); p.dot(cx + 5.5, cy + 8, 3, rgba(WHITE, 0.9)); }); }
  if (lid > 0.05) {
    // the lid: skin over the eye from the top, a fat ink lash line, a soft crease above
    const X = rx + 4, Y = ry + 5, yl = cy - ry + 2 * ry * lid * 0.94, u = Math.max(-1, Math.min(1, (yl - cy) / Y)), hw = X * Math.sqrt(1 - u * u), a1 = Math.asin(u), top: P2[] = [];
    for (let i = 0; i <= 24; i++) { const an = Math.PI - a1 + ((Math.PI + 2 * a1) * i) / 24; top.push([cx + X * Math.cos(an), cy + Y * Math.sin(an)]); }
    p.poly(top, lidCol, 0); p.stroke(top, 3.4, rgba(INK, 0.55)); p.stroke(thru([cx - hw - 2, yl], [cx, yl + 3.5 * lid], [cx + hw + 2, yl], 10), 7);
  }
  // the lower lid, pushed up by a round cheek (delight + pressure)
  const sq = cl01(s.squint ?? 0); if (sq > 0.03) {
    const X = rx + 5, Y = ry + 6, yl = cy + ry * (1 - 0.62 * sq), u = Math.max(-1, Math.min(1, (yl - cy) / Y)), hw = X * Math.sqrt(1 - u * u), up = 9 * sq, line = thru([cx - hw, yl + 3], [cx, yl - up], [cx + hw, yl + 3], 14);
    const E2 = Array.from({ length: 44 }, (_, i): P2 => { const an = (i / 44) * Math.PI * 2; return [cx + (rx + 3.4) * Math.cos(an), cy + (ry + 3.4) * Math.sin(an)]; });
    p.clip([...line, [cx + X * 1.3, cy + Y * 1.3], [cx - X * 1.3, cy + Y * 1.3]], () => p.poly(E2, "#ffc0b4", 0)); p.stroke(line, 6.5);
  }
};
/** THE CLENCH (contract: the same shape on BEAN and on the chick): one white rounded bar, a friendly smile curve, no lines inside, a small dimple at each end. k 0..1 = how wide, centre
 *  (0, 0), size s */
export const clenchMouth = (p: Pen, k0: number, s = 1, lw = 1) => {
  const k = cl01(k0), w = (22 + 15 * k) * s, h = (8 + 4.5 * k) * s, c = (7 + 6 * k) * s, q: P2[] = [], n = 16, y = (u: number) => c * (0.45 - u * u), H = (u: number) => h * (1 - 0.16 * u * u);
  for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1; q.push([u * w, y(u) - H(u)]); }
  for (let i = 1; i < 9; i++) { const an = -Math.PI / 2 + (Math.PI * i) / 9; q.push([w + Math.cos(an) * H(1), y(1) + Math.sin(an) * H(1)]); }
  for (let i = n; i >= 0; i--) { const u = (i / n) * 2 - 1; q.push([u * w, y(u) + H(u)]); }
  for (let i = 1; i < 9; i++) { const an = Math.PI / 2 + (Math.PI * i) / 9; q.push([-w + Math.cos(an) * H(1), y(1) + Math.sin(an) * H(1)]); }
  p.poly(q, CU_PAL.teeth, 0); p.clip(q, () => { p.g.lineCap = "round"; p.stroke(Array.from({ length: n + 1 }, (_, i): P2 => { const u = (i / n) * 2 - 1; return [u * w * 1.05, y(u) + H(u) * 0.95]; }), h * 0.55, "#dfe3fa"); }); p.poly(q, null, 6 * s * lw);
  for (const sd of [-1, 1]) { const x = sd * (w + H(1) + 4.5 * s), y0 = y(1) - 1.5 * s; p.stroke(thru([x - sd * 1.5 * s, y0 - 7.5 * s], [x + sd * 2.5 * s, y0 - 1 * s], [x - sd * 0.5 * s, y0 + 5 * s], 6), 5 * s * lw); }
};
const mouth = (p: Pen, m: MouthX, k0: number) => {
  const k = cl01(k0), g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const cv = (w: number, d: (u: number) => number, lw: number, n = 28) => { const q: P2[] = []; for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1; q.push([u * w, d(u)]); } p.stroke(q, lw); };
  if (m === "o") { const r = 6 + 8 * k; p.ell(0, 4, r, r * 1.18, CU_PAL.oMouth, 5.5); return; }
  if (m === "grin") { const w = 24 + 14 * k, d = 13 + 13 * k; cv(w, (u) => -4 + d * (1 - u * u), 8.5); for (const sd of [-1, 1]) p.stroke(thru([sd * (w - 5), -9], [sd * (w + 3), -6], [sd * (w + 4), 2], 6), 6); return; }
  if (m === "teeth") { local(p, 0, 4, 0, () => clenchMouth(p, k)); return; }
  if (m === "half") { const w = 24 + 6 * k; cv(w, (u) => 5 - (u > -0.2 ? 13 * k * Math.pow((u + 0.2) / 1.2, 1.7) : 0) + 2 * (1 - u * u), 8); p.stroke(thru([w - 4, -14 * k - 1], [w + 5, -11 * k], [w + 6, -2 * k], 6), 6); return; }   // (half a smile: one corner only)
  if (m === "purse") { const x0 = -7 * k, w = 13 + 3 * k; p.stroke(thru([x0 - w, 5 + 2 * k], [x0, 3], [x0 + w, 3 - 4 * k], 10), 8); return; }   // (pressed lips, pulled to one side)
  if (m === "frown") { cv(15 + 7 * k, (u) => 9 - (4 + 9 * k) * (1 - u * u), 8); return; }
  if (m === "flat") { cv(13 + 4 * k, (u) => 2 + 2.5 * u * u, 7.5); return; }
  if (m === "wobble") { cv(21, (u) => 3 + 4.2 * Math.sin(u * 5.6 + 0.7) + 5 * u * u, 7.5); return; }
  cv(13 + 14 * k, (u) => -1 + (4 + 12 * k) * (1 - u * u), 7.5);
};
const brows = (p: Pen, s: HeadS) => {
  const wk = cl01(s.wide), hc = s.who === "bean" ? "#9a6a48" : CUR.hi, wy = s.worry;
  for (const sd of [-1, 1]) {
    const bv = s.brow + (sd < 0 ? s.bL : s.bR), c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37), y = c[1] - lerp(37, 43, wk) - bv * 0.95, cr = (bv < -2 ? -bv * 0.7 : 0) - wy * 0.55;   // (cross: the inner ends dip)
    const A: P2 = [c[0] - sd * 18 * k, y + cr], B: P2 = [c[0] + sd * 23 * k, y + 5 + wy * 0.5], M: P2 = [c[0] + sd * 3 * k, (A[1] + B[1]) / 2 - 5];
    const q = thru(A, M, B, 12); p.g.lineCap = "round"; p.stroke(q, 9 + 7, hc); p.stroke(q, 9.5);
  }
};
/** THE HEAD at card point hc: hk = extra scale */
export const drawHead = (p: Pen, s: HeadS, hc: P2, hk = 1) => {
  const olS = p.ol; p.ol = 5;
  local(p, hc[0], hc[1], s.tilt, () => {
    const near = s.yaw > 0.12 ? -1 : s.yaw < -0.12 ? 1 : 0, hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]): P2 => { const u = (y / a - 0.36) / (0.34 + 0.3 * cl01(s.cheek)), ck = s.cheek + 0.95 * Math.max(0, s.press - 0.08), k = 1 + 0.25 * ck * Math.exp(-u * u); return [x * k, y - 0.03 * a * ck * Math.exp(-u * u)]; }), red = cl01((s.press - 0.18) / 0.82);
    for (const sd of [-1, 1]) if (sd !== near) ear(p, s, sd);
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), s.lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) { const c = W(s, sd * 0.6, 0.33), k = sxAt(s, sd * 0.6); glow(p, c[0], c[1], 0.27 * a, "#ff7a8a", 0.35 + 0.4 * s.blush); p.ell(c[0], c[1], 0.16 * a * k, 0.1 * a, rgba("#ff7d90", 0.25 + 0.4 * s.blush), 0); }
      // THE PRESSURE: soft rosy cheeks (only the cheeks: the rest of the face keeps its own colour)
      if (red > 0.02) for (const sd of [-1, 1]) { const c = W(s, sd * 0.76, 0.36), k = sxAt(s, sd * 0.6), r = a * (0.2 + 0.12 * red); glow(p, c[0], c[1], a * (0.34 + 0.24 * red), "#ff6f8f", 0.85 * red); p.ell(c[0], c[1], r * (0.5 + 0.5 * k), r * 0.86, rgba("#ff7f9a", 0.6 * red), 0); p.ell(c[0] - r * 0.28, c[1] - r * 0.4, r * 0.3, r * 0.17, rgba(WHITE, 0.85 * red), 0, 0, 360, -12); }
      // cheeks full of air: two round soft bulges with their inner fold
      if (s.cheek > 0.05) for (const sd of [-1, 1]) { const c = W(s, sd * 0.62, 0.42), r = 0.27 * a * (0.7 + 0.3 * s.cheek); glow(p, c[0], c[1], r * 1.1, "#ff6f86", 0.5 * s.cheek); p.ell(c[0] + sd * r * 0.1 - 4, c[1] - r * 0.42, r * 0.3, r * 0.16, rgba(WHITE, 0.75 * s.cheek), 0); }
      // a soft rim of light on the key side
      const g = p.g, dx = -Math.cos(s.lt) * 7, dy = -Math.sin(s.lt) * 7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = "rgba(255,250,235,0.6)"; g.fill("evenodd");
      // the back light of the place, on the far edge (it lifts the head off the picture)
      const bx = Math.cos(s.lt) * 8, by = Math.sin(s.lt) * 5; g.beginPath(); for (const [ox, oy] of [[0, 0], [bx, by]]) { hp.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(s.rim, 0.7); g.fill("evenodd");
    });
    p.inkRing(hp, 6, thickAngle(s.lt), 0.4);
    if (s.who === "bean") beanHair(p, s); else palHair(p, s);
    if (near) ear(p, s, near);
    const cute = s.mouth === "grin" ? 1 : 0;
    for (const [sd, lid] of [[-1, s.lidL], [1, s.lidR]] as [number, number][]) { const c = W(s, sd * 0.37, -0.05), k = sxAt(s, sd * 0.37); local(p, c[0], c[1], 0, () => eye(p, s, lid, cute), k, 1); }
    brows(p, s);
    // the round red ball nose rides a little in front of the face
    const n = W(s, 0, 0.17); local(p, n[0] + Math.sin(s.yaw) * 9, n[1] + 3 * s.pitch, 0, () => { p.shadedFill(blobPts(0, 0, { a: 19, b: 15.5, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 40), "#ff5a4a", "#d2342e", s.lt, 18, 0.4); p.ell(0, 0, 19, 15.5, null, 5); p.ell(-5.5, -5.5, 5.2, 3.4, rgba(WHITE, 0.92), 0); });
    const m = W(s, 0, 0.5), mk = sxAt(s, 0); local(p, m[0], m[1], 0, () => mouth(p, s.mouth, s.mk), Math.max(0.8, mk), 1);
  }, HEAD_K * hk);
  p.ol = olS;
};
