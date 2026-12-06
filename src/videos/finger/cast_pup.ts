// OWNER: cast (agent c). THE FIVE FINGER PUPPETS: little wooden MARIONETTES shaped like fingers (honey wood, ink): a rounded finger-shaped
// body in two/three wooden "phalanx" blocks joined by brass knuckle pins, a pink FINGERNAIL cap on the crown (with its white half-moon),
// a cute painted face, tiny stick arms with ball hands (string-flapped), two peg legs + round peg feet, and a gold screw-eye STRING RING
// on top. THUMB short + stout (two blocks), INDEX keen, MIDDLE tallest (a bit grand), RING the star (a gold band round its waist,
// expressive brows), LITTLE small + shy (blush). One drawing in card units: soles y 975, centre x 300, the string ring at y RING_Y (the
// card's vertical through the soles, so it lands EXACTLY on story stringBot in every camera; cast.ts scales the card by PUP_H).
// Poses: lift (feet dangle), arms -1..1, tilt (the body swings about the RING: a marionette hangs from its string), bow (the top block
// hinges forward: the nail cap faces us, a slack loop of string from the ring), fold (the MIDDLE folded over, asleep), strain (the RING
// on tiptoe, arms up, trembling), lookUp / spotFace (blinking up into the spotlight), tangle (the face + arms only, for the front card
// over the tangle), shrug (palms up).
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, thru, cl01, lerp } from "./cast_kit";
import { FG_PAL } from "./story";

export const PUP_UH = 760, RING_Y = 975 - PUP_UH;
/** the five builds: body width factor, blocks, eye size, skin tint, personality */
const BUILD = [
  { w: 1.28, blocks: 2, eye: 1.0, tint: "#e8b070", brow: 0 },   // THUMB: short + stout
  { w: 1.0, blocks: 3, eye: 1.0, tint: "#e4ac6c", brow: 0.2 },  // INDEX
  { w: 0.98, blocks: 3, eye: 0.95, tint: "#dca066", brow: -0.1 }, // MIDDLE
  { w: 1.0, blocks: 3, eye: 1.08, tint: "#e6aa6a", brow: 0.6 }, // RING (the star)
  { w: 0.92, blocks: 3, eye: 1.1, tint: "#eab676", brow: 0.3 }, // LITTLE (shy)
];
export type PupS = {
  i: number; light: number; ph: number; lift: number; arms: number; tilt: number; bow: number; fold: number; strain: number; tremble: number;
  look: P2; blink: number; squint: number; shrug: number; mouth: "smile" | "ooh" | "grit" | "flat" | "sleep" | "grin" | "wobble"; blush: number;
  /** what to draw: the whole puppet, or only the face + arms (the front card over the tangle) */ part: "all" | "front";
};
const WOOD = FG_PAL.wood, WOOD_DK = FG_PAL.woodDk, WOOD_HI = FG_PAL.woodHi, NAIL = FG_PAL.nail, RINGC = FG_PAL.ring, RING_DK = FG_PAL.ringDk;
const BRASS = "#d8a83a";

const blockPts = (x0: number, y0: number, x1: number, y1: number, rTop: number, rBot: number): P2[] => {
  const o: P2[] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) { const a = Math.PI + (i / n) * (Math.PI / 2); o.push([x0 + rTop + Math.cos(a) * rTop, y0 + rTop + Math.sin(a) * rTop]); }
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * (Math.PI / 2); o.push([x1 - rTop + Math.cos(a) * rTop, y0 + rTop + Math.sin(a) * rTop]); }
  for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); o.push([x1 - rBot + Math.cos(a) * rBot, y1 - rBot + Math.sin(a) * rBot]); }
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + (i / n) * (Math.PI / 2); o.push([x0 + rBot + Math.cos(a) * rBot, y1 - rBot + Math.sin(a) * rBot]); }
  return o;
};
/** a wooden block: honey fill, a darker side away from the light, grain lines, ink */
const woodBlock = (p: Pen, pts: P2[], tint: string, lt: number, seed: number) => {
  p.gradFill(pts, lerpHex(tint, WOOD_HI, 0.25), lerpHex(tint, WOOD_DK, 0.75), lt, 0.3);
  p.clip(pts, () => {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let k = 0; k < 4; k++) { const x = x0 + (x1 - x0) * (0.2 + 0.2 * k) + 6 * Math.sin(seed + k); p.stroke(thru([x, y0 + 8], [x + 10 * Math.sin(seed * 3 + k), (y0 + y1) / 2], [x - 4, y1 - 8], 8), 3, rgba(WOOD_DK, 0.35)); }
    p.stroke([[x0 + 14, y0 + 18], [x0 + 14, y1 - 18]], 7, rgba(WHITE, 0.25));
  });
  p.poly(pts, null, 5);
};
const lerpHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), u = cl01(t);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - u) + ((pb >> s) & 255) * u).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};
/** one stick arm from the shoulder S at angle an (rad, 0 = straight down, + = out to the side sd), a ball hand (open = palm up) */
const stickArm = (p: Pen, S: P2, sd: number, an: number, L: number, open: number) => {
  const d: P2 = [sd * Math.sin(an), Math.cos(an)], E: P2 = [S[0] + d[0] * L * 0.55, S[1] + d[1] * L * 0.55];
  const an2 = lerp(an + 0.25 * (1 - Math.abs(Math.cos(an))), an + 1.25, cl01(open)), d2: P2 = [sd * Math.sin(an2), Math.cos(an2)], H: P2 = [E[0] + d2[0] * L * 0.5, E[1] + d2[1] * L * 0.5];
  p.stroke([S, E, H], 22, INK); p.stroke([S, E, H], 13, WOOD);
  p.dot(E[0], E[1], 9, BRASS);
  if (open > 0.5) { p.ell(H[0], H[1], 20, 13, WOOD_HI, 4.5); p.stroke([[H[0] - 14, H[1] - 6], [H[0] - 20, H[1] - 16]], 7, INK); p.stroke([[H[0] + 14, H[1] - 6], [H[0] + 20, H[1] - 16]], 7, INK); }
  else p.ell(H[0], H[1], 18, 18, WOOD_HI, 4.5);
};
export const drawPuppet = (p: Pen, s: PupS) => {
  const olS = p.ol; p.ol = 5;
  const B = BUILD[s.i], lt = s.light, W = 120 * B.w, ph = s.ph;
  const fold = cl01(s.fold), bow = cl01(s.bow), st = cl01(s.strain), lift = cl01(s.lift * 12);
  const trem = s.tremble * 4 * st;
  // the body column (units): bottom of the body + head top; tiptoe raises the body (feet stretch), fold lowers the head
  const bodyBot = 880 - 26 * st, headTop = 300 + 0 * st;
  const ringY = RING_Y + PUP_UH * 0.45 * fold;
  const front = s.part === "front";
  // ---- the whole puppet swings about its ring (a marionette hangs from its string) ----
  local(p, 300 + trem, ringY, s.tilt, () => local(p, -300, -ringY, 0, () => {
    // ---- legs + peg feet (dangling when lifted, on tiptoe when straining) ----
    if (!front) for (const sd of [-1, 1]) {
      const hip: P2 = [300 + sd * W * 0.42, bodyBot - 10], dang = lift * sd * 0.18 + (ph ? 0.05 : -0.05) * lift;
      const foot: P2 = [hip[0] + Math.sin(dang) * 90 + sd * 6, 940 - 20 * lift];
      p.stroke([hip, foot], 30, INK); p.stroke([hip, foot], 20, WOOD_DK);
      local(p, foot[0], foot[1] + 10, sd * 0.1 + dang * 0.6 - st * sd * 0.5, () => { p.poly(rrect(-30 + sd * 6, -16, 30 + sd * 10, 18, 15), lerpHex(WOOD_DK, "#000000", 0.15), 5); });
    }
    if (fold > 0.02 && !front) {
      // ---- the MIDDLE puppet FOLDED OVER: the base block upright, the top blocks bowed down in front (the nail cap faces us), asleep ----
      const bb = blockPts(300 - W, 680, 300 + W, bodyBot, 34, 50);
      woodBlock(p, bb, B.tint, lt, s.i * 5 + 1);
      knuckle(p, 680, W);
      const hc: P2 = [300, ringY + 120 * fold];
      local(p, hc[0], hc[1], 0, () => {
        const hb = blockPts(-W * 1.02, -110, W * 1.02, 150, 60, 70);
        woodBlock(p, hb, B.tint, lt, s.i * 5 + 3);
        // the nail cap seen from above-front (the crown faces us)
        nailCap(p, 0, -40, W * 0.8, 1.25);
        // the face, tipped down: closed sleepy eyes low on the block + a snoozy mouth
        for (const sd of [-1, 1]) p.arc(sd * W * 0.36, 86, 18, 9, 20, 160, 6);
        p.ell(0, 122, 12, 8, "#7a2a2a", 3.5);
      });
      // the screw-eye ring on the folded crown
      ringEye(p, 300, ringY, 0);
      arms(p, s, W, 760, front);
    } else {
      // ---- the body blocks (finger phalanges) ----
      const nb = B.blocks, top = headTop + 70 * bow, H0 = bodyBot - top;
      const cuts = nb === 3 ? [0.38, 0.68] : [0.5];
      const yAt = (u: number) => top + H0 * u;
      if (!front) {
        // waist + middle blocks
        for (let k = nb - 1; k >= 1; k--) {
          const ya = yAt(cuts[k - 1]) - 6, yb = k === nb - 1 ? bodyBot : yAt(cuts[k]) + 6;
          woodBlock(p, blockPts(300 - W * (1 + 0.04 * k), ya, 300 + W * (1 + 0.04 * k), yb, 26, k === nb - 1 ? 52 : 26), B.tint, lt, s.i * 5 + k);
          knuckle(p, ya + 4, W * (1 + 0.04 * k));
        }
        // THE RING's gold band round its waist
        if (s.i === 3) { const y = yAt(0.82); p.poly(rrect(300 - W * 1.12, y - 20, 300 + W * 1.12, y + 20, 12), RINGC, 5); p.poly(rrect(300 - W * 1.12, y - 20, 300 + W * 1.12, y - 8, 8), rgba(WHITE, 0.45), 0); p.ell(300, y, 22, 22, "#7ae0ff", 4.5); p.ell(294, y - 6, 7, 5, WHITE, 0); }
        // the overall-style little button
        if (s.i !== 3) p.dot(300, yAt(0.84), 9, BRASS);
      }
      // the head block (the top phalanx) + the face + the nail cap
      const ht = top, hb = yAt(cuts[0]);
      const hp = blockPts(300 - W * 1.02, ht, 300 + W * 1.02, hb, 96, 26);
      woodBlock(p, hp, B.tint, lt, s.i * 5 + 7);
      if (bow > 0.02) nailCap(p, 300, ht + 30 + 30 * bow, W * 0.8, 1 + 0.6 * bow);
      else nailCap(p, 300, ht + 30, W * 0.8, 1);
      face(p, s, W, ht + (hb - ht) * 0.62 + 26 * bow, B.eye, B.brow);
      // the string ring on the crown (+ a slack loop down to the bowing head)
      if (bow > 0.02) { p.stroke(thru([300, ringY], [300 + 26 * bow, (ringY + ht) / 2], [300, ht + 6], 8), 6, rgba(FG_PAL.stringDk, 0.95)); p.stroke(thru([300, ringY], [300 + 26 * bow, (ringY + ht) / 2], [300, ht + 6], 8), 3.5, FG_PAL.string); }
      ringEye(p, 300, bow > 0.02 ? ringY : ringY, bow);
      arms(p, s, W, yAt(cuts[0]) + 16, front);
    }
  }));
  p.ol = olS;
};
const knuckle = (p: Pen, y: number, W: number) => {
  p.stroke([[300 - W * 0.92, y], [300 + W * 0.92, y]], 5, rgba(INK, 0.6));
  for (const sd of [-1, 1]) { p.ell(300 + sd * W * 1.0, y, 11, 11, BRASS, 4); p.dot(300 + sd * W * 1.0 - 2, y - 3, 3, rgba(WHITE, 0.8)); }
};
const nailCap = (p: Pen, x: number, y: number, w: number, k: number) => {
  const pts = rrect(x - w, y - 34 * k, x + w, y + 46 * k, Math.min(w, 40 * k));
  p.poly(pts, NAIL, 5);
  p.clip(pts, () => { p.ell(x, y + 46 * k, w * 0.55, 26 * k, rgba(WHITE, 0.85), 0); p.ell(x - w * 0.45, y - 12 * k, w * 0.18, 9 * k, rgba(WHITE, 0.7), 0); });
  p.poly(pts, null, 5);
};
const ringEye = (p: Pen, x: number, y: number, _bow: number) => {
  p.stroke([[x, y + 22], [x, y + 92]], 16, INK); p.stroke([[x, y + 22], [x, y + 92]], 8, RING_DK);
  p.ell(x, y, 26, 26, null, 0);
  p.arc(x, y, 24, 24, 0, 360, 17, INK); p.arc(x, y, 24, 24, 0, 360, 9, RINGC);
  p.arc(x - 4, y - 4, 20, 20, 200, 280, 4, rgba(WHITE, 0.8));
};
const arms = (p: Pen, s: PupS, W: number, y: number, _front: boolean) => {
  const sh = cl01(s.shrug), st = cl01(s.strain);
  for (const sd of [-1, 1]) {
    // arms: -1 down .. 1 up (string flap), the strain = both up + flailing, the shrug = elbows out, palms up
    let an = lerp(0.35, 2.4, (s.arms + 1) / 2);
    an = lerp(an, 2.6 + (s.ph ? 0.15 : -0.15) * sd, st);
    an = lerp(an, 0.95, sh); // (QA-B fix B17) the SHRUG: elbows down + out, forearms up, palms up, shoulders raised
    stickArm(p, [300 + sd * W * 0.98, y - 14 * sh], sd, an, 150, sh);
  }
};
const face = (p: Pen, s: PupS, W: number, y: number, ek: number, brow: number) => {
  const ex = W * 0.42, er = 23 * ek, look = s.look, sq = cl01(s.squint), bl = cl01(s.blink);
  // rosy cheeks
  for (const sd of [-1, 1]) p.ell(300 + sd * W * 0.66, y + 34, 22, 14, rgba("#ff6a7a", 0.45 + 0.4 * s.blush), 0);
  for (const sd of [-1, 1]) {
    const cx = 300 + sd * ex, cy = y;
    if (bl > 0.5 || s.mouth === "sleep") { p.arc(cx, cy + 4, er * 0.9, er * 0.55, 20, 160, 6); continue; }
    const ry = er * 1.25 * (1 - 0.5 * sq);
    p.ell(cx, cy, er, ry, WHITE, 4.5);
    p.ell(cx + look[0] * er * 0.35, cy + look[1] * ry * 0.4, er * 0.55, Math.min(ry * 0.7, er * 0.68), INK, 0);
    p.dot(cx + look[0] * er * 0.35 - er * 0.2, cy + look[1] * ry * 0.4 - er * 0.25, er * 0.2, WHITE);
    if (sq > 0.05) p.poly([[cx - er * 1.2, cy - ry * 1.3], [cx + er * 1.2, cy - ry * 1.3], [cx + er * 1.2, cy - ry * (1 - sq)], [cx - er * 1.2, cy - ry * (1 - sq)]], lerpHex(WOOD, WOOD_DK, 0.2), 0);
    // brows (the ring's are expressive)
    const by = cy - ry - 16 - 6 * s.strain, bt = brow * 10 + (s.strain > 0.3 ? 14 : 0) + (s.shrug > 0.3 ? -12 : 0);
    p.stroke([[cx - sd * er * 0.9, by + (s.strain > 0.3 ? 8 : 0)], [cx + sd * er * 0.9, by - bt * 0.6]], 7, INK);
  }
  const my = y + 52;
  switch (s.mouth) {
    case "smile": p.stroke(thru([300 - 22, my], [300, my + 16], [300 + 22, my], 8), 6); break;
    case "grin": { const m: P2[] = [...thru([300 - 30, my - 4], [300, my + 30], [300 + 30, my - 4], 10)]; p.poly(m, "#7a1a2a", 4.5); p.clip(m, () => p.poly(rrect(270, my - 8, 330, my + 4, 3), WHITE, 0)); p.poly(m, null, 4.5); break; }
    case "ooh": p.ell(300, my + 6, 12, 15, "#7a1a2a", 4.5); break;
    case "flat": p.stroke([[300 - 16, my + 4], [300 + 16, my + 4]], 6); break;
    case "wobble": { const q: P2[] = []; for (let i = 0; i <= 10; i++) q.push([300 - 20 + i * 4, my + 4 + 4 * Math.sin(i * 1.7 + (s.ph ? 1 : 0))]); p.stroke(q, 5.5); break; }
    case "grit": { const m = rrect(300 - 30, my - 6, 300 + 30, my + 16, 6); p.poly(m, WHITE, 4.5); p.stroke([[270, my + 5], [330, my + 5]], 3); for (let k = -2; k <= 2; k++) p.stroke([[300 + k * 12, my - 6], [300 + k * 12, my + 16]], 2.4); break; }
    case "sleep": p.ell(300, my + 6, 10, 7, "#7a1a2a", 3.5); break;
  }
};
