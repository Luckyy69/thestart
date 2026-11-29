// OWNER: cast. The ONIONS of "Tiny Bomb" (NEW drawings): a round onion bulb with papery golden-brown skin, meridian
// veins, a little sprout, a scruffy root tuft and a tiny face. Local frame: bulb centre (0,0), radius R (the cards in
// cast.ts place + scale it).
//   heroOnion: the kitchen onion (calm | tick (sweat) | fuse: its sprout curled into a FUSE, "uh-oh") and the fresh shot-6
//   onion (scared | a tiny WHITE FLAG on a toothpick); halfOnion: one of the two cut HALVES (rings up, half a dazed X-eyed
//   face); littleOnion: the basket onions (peek | scream | faint); fieldOnion: the garden bulbs underground (asleep,
//   nightcaps) + the HERO (innocent root-hands "who, ME?" | acorn helmet + bottle-cap shield | bitten + puffed | smug |
//   eyes wide at us | squeezed shut).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, glow, local, alpha, FaceS, face, letter, ellPts, puffPts, qbez } from "./cast_kit";
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export type Skin = { base: string; dark: string; vein: string; flesh: string };
export const GOLD: Skin = { base: "#e8a24e", dark: "#a8582a", vein: "#9a5226", flesh: "#fff6e8" };
export const RED: Skin = { base: "#b04a8a", dark: "#6a2458", vein: "#5a1a4a", flesh: "#fbe8f4" };
export const PALE: Skin = { base: "#f2e4c4", dark: "#c8a878", vein: "#b0905a", flesh: "#fffaf0" };
const SPROUT = "#6cc04a", SPROUT_DK = "#3e8a2e";

/** the bulb outline: a round bottom rising to a pointed neck */
export const bulbPts = (R: number, squash = 0): P2[] => {
  const k = 1 - squash;
  return [[0, -1.3 * R * k], ...thru([0.1 * R, -1.18 * R * k], [0.72 * R, -0.82 * R * k], [R, -0.05 * R], 12).slice(0, -1), ...thru([R, -0.05 * R], [0.84 * R, 0.76 * R], [0, 0.92 * R], 10).slice(0, -1),
    ...thru([0, 0.92 * R], [-0.84 * R, 0.76 * R], [-R, -0.05 * R], 10).slice(0, -1), ...thru([-R, -0.05 * R], [-0.72 * R, -0.82 * R * k], [-0.1 * R, -1.18 * R * k], 12)];
};
const roots = (p: Pen, R: number, col: string, n = 7, long = 0.35) => {
  for (let i = 0; i < n; i++) { const u = (i / (n - 1) - 0.5), x0 = u * 0.5 * R, L = R * long * (0.7 + 0.5 * rnd(2, i)); p.stroke(thru([x0, 0.86 * R], [x0 + u * 0.3 * R + 6, 0.86 * R + L * 0.6], [x0 + u * 0.55 * R, 0.86 * R + L], 5), Math.max(3, R * 0.035), col); }
};
/** the papery bulb (skin + veins + a gloss) */
export const bulb = (p: Pen, R: number, S: Skin, light: number, squash = 0) => {
  const pts = bulbPts(R, squash);
  p.shadedFill(pts, S.base, S.dark, light, R, 0.42);
  p.clip(pts, () => {
    for (let i = -3; i <= 3; i++) { const x = i * 0.27 * R; p.stroke(thru([x * 0.15, -1.35 * R], [x * 1.12, -0.1 * R], [x * 0.4, 0.9 * R], 14), Math.max(2, R * 0.022), rgba(S.vein, 0.55)); }
    p.stroke(thru([-0.62 * R, -0.42 * R], [-0.5 * R, -0.68 * R], [-0.22 * R, -0.85 * R], 8), R * 0.09, rgba(WHITE, 0.45));
    p.dot(-0.62 * R, -0.25 * R, R * 0.05, rgba(WHITE, 0.55));
    // papery flakes peeling at the neck
    p.poly([[0.1 * R, -1.1 * R], [0.36 * R, -0.96 * R], [0.22 * R, -0.82 * R]], rgba("#f8d8a0", 0.8), 0);
  });
  p.poly(pts, null, Math.max(3, R * 0.045));
};
const sprout = (p: Pen, R: number, fuse: number, ph: number) => {
  const top: P2 = [0, -1.28 * R];
  if (fuse < 0.5) { // two little green leaves
    for (const sd of [-1, 1]) { const tip: P2 = [sd * 0.32 * R, -2.05 * R], lf = [...thru(top, [sd * 0.3 * R, -1.6 * R], tip, 8), ...thru(tip, [sd * 0.05 * R, -1.75 * R], top, 8).slice(1)]; p.poly(lf, sd < 0 ? SPROUT : SPROUT_DK, R * 0.04); }
    return;
  }
  // the FUSE: a curled cord with a scorched tip (fx adds the sparks)
  const c: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 24, a = u * Math.PI * 1.4 + (ph ? 0.05 : 0); c.push([0.28 * R * Math.sin(a) * (1 - 0.3 * u), -1.28 * R - u * 0.6 * R - 0.12 * R * (1 - Math.cos(a))]); }
  p.stroke(c, R * 0.12, INK); p.stroke(c, R * 0.07, "#d8c08a");
  for (let i = 2; i < 24; i += 3) p.stroke([c[i], c[i + 1]], R * 0.07, "#a8885a");
  const e = c[c.length - 1]; p.dot(e[0], e[1], R * 0.07, "#3a2a2a"); glow(p, e[0], e[1], R * 0.25, "#ffb040", 0.8);
};
const sweat = (p: Pen, x: number, y: number, s: number) => p.poly([[x, y - 1.6 * s], [x + 0.8 * s, y + 0.1 * s], [x, y + 0.9 * s], [x - 0.8 * s, y + 0.1 * s]], "#bfe8ff", s * 0.28);

export type OnionMode = "calm" | "tick" | "fuse" | "scared" | "flag";
/** the hero kitchen onion (and the fresh shot-6 one). flag 0..1 raises the toothpick flag, ph = 2-drawing phase */
export const heroOnion = (p: Pen, R: number, mode: OnionMode, light: number, lid: number, ph = 0, flag = 0) => {
  roots(p, R, "#c8a070");
  bulb(p, R, GOLD, light);
  sprout(p, R, mode === "fuse" ? 1 : 0, ph);
  if (mode === "flag") alpha(p, smooth(flag / 0.15), () => { // (qa2) the stick arm raises the toothpick flag HIGH, the cloth flying RIGHT beside
    // BEAN's face (it hid low behind the cookbook; flying left it covered his mouth); fades in on the first frames of the rise (no pop), drawn on top
    const up = smooth(flag), hand: P2 = [0.95 * R - 0.2 * R * up, 0.2 * R - 1.2 * R * up];
    p.stroke(thru([0.88 * R, 0.12 * R], [1.12 * R, 0.1 * R - 0.35 * up * R], hand, 6), R * 0.07, INK);
    const stick: P2 = [hand[0], hand[1] - 1.75 * R]; // the cloth (to x 1.77 R) stays inside the 600-unit card
    p.stroke([[hand[0], hand[1] + 0.2 * R], stick], R * 0.065, INK); p.stroke([[hand[0], hand[1] + 0.2 * R], stick], R * 0.038, "#f0d8a0");
    const w = ph ? 1 : -1, cw = 1.0 * R * (0.35 + 0.65 * up), ch = 0.8 * R, x0 = stick[0], y0 = stick[1] + 0.04 * R;
    const fl: P2[] = [[x0, y0], ...thru([x0, y0], [x0 + 0.5 * cw, y0 + 0.1 * R * w], [x0 + cw, y0 - 0.04 * R], 8).slice(1),
      ...thru([x0 + cw, y0 - 0.04 * R], [x0 + cw - 0.06 * R * w, y0 + 0.45 * ch], [x0 + cw + 0.02 * R, y0 + ch], 6).slice(1),
      ...thru([x0 + cw + 0.02 * R, y0 + ch], [x0 + 0.5 * cw, y0 + ch - 0.1 * R * w], [x0, y0 + ch - 0.02 * R], 8).slice(1)];
    p.poly(fl, WHITE, R * 0.075); // heavy ink: the white flag must hold against the white apron / toque
    p.stroke(thru([x0 + 0.3 * cw, y0 + 0.22 * ch], [x0 + 0.55 * cw, y0 + 0.4 * ch + 0.06 * R * w], [x0 + 0.75 * cw, y0 + 0.3 * ch], 6), R * 0.025, rgba("#9aa8c0", 0.6)); // a fold
    p.dot(stick[0], stick[1] - 0.02 * R, R * 0.055, "#f0d8a0");
    p.dot(hand[0], hand[1], R * 0.09, "#e8a24e"); p.ell(hand[0], hand[1], R * 0.11, R * 0.1, null, R * 0.03);
  });
  const fe: FaceS = mode === "calm" ? { e: "calm" } : mode === "tick" ? { e: "worry", shake: ph } : mode === "fuse" ? { e: "uhoh", look: [0.2, -1], shake: ph } : mode === "scared" ? { e: "brr", shake: ph } : { e: "uhoh", look: [-0.6, -0.5], shake: ph };
  local(p, 0, 0.05 * R, 0, () => face(p, fe, 0.72 * R, "#f0b060", mode === "calm" ? lid : 0, { noNose: true }));
  if (mode === "tick" || mode === "fuse" || mode === "scared") sweat(p, 0.72 * R, -0.45 * R, 0.13 * R);
  if (mode === "scared" || mode === "flag") sweat(p, -0.75 * R, -0.3 * R, 0.1 * R);
};
/** one cut HALF (side -1 = screen-left half): lies cut-face up, tilted outward, rings showing; half a dazed face */
export const halfOnion = (p: Pen, R: number, side: number, light: number, ph = 0) => {
  local(p, 0, 0, side * 0.22, () => {
    const dome: P2[] = [...thru([-R, -0.05 * R], [-0.9 * R, 0.75 * R], [0, 0.85 * R], 10), ...thru([0, 0.85 * R], [0.9 * R, 0.75 * R], [R, -0.05 * R], 10).slice(1), ...thru([R, -0.05 * R], [0, 0.4 * R], [-R, -0.05 * R], 14).slice(1)];
    p.shadedFill(dome, GOLD.base, GOLD.dark, light, R, 0.4);
    p.clip(dome, () => { for (let i = -3; i <= 3; i++) p.stroke(thru([i * 0.27 * R, 0.1 * R], [i * 0.32 * R, 0.5 * R], [i * 0.12 * R, 0.9 * R], 8), R * 0.022, rgba(GOLD.vein, 0.55)); });
    p.poly(dome, null, R * 0.045);
    // the cut face: concentric rings
    const cy = -0.12 * R;
    p.ell(0, cy, R, 0.42 * R, GOLD.flesh, R * 0.045);
    for (let i = 1; i <= 4; i++) p.ell(0, cy + 0.02 * R * i, R * (1 - i * 0.2), 0.42 * R * (1 - i * 0.2), i === 4 ? "#f4f8d0" : null, R * 0.02);
    p.ell(0, cy, 0.93 * R, 0.37 * R, null, R * 0.03);
    // half a face on the skin, X eye, a dizzy half-tongue
    const ex = side * 0.36 * R, ey = 0.38 * R, s = 0.1 * R;
    p.stroke([[ex - s, ey - s], [ex + s, ey + s]], R * 0.05); p.stroke([[ex + s, ey - s], [ex - s, ey + s]], R * 0.05);
    const mx = side * 0.12 * R, my = 0.62 * R;
    p.stroke(thru([mx - side * 0.1 * R, my], [mx + side * 0.06 * R, my + 0.05 * R], [mx + side * 0.2 * R, my - 0.02 * R], 6), R * 0.035);
    p.ell(mx + side * 0.06 * R, my + 0.08 * R, 0.07 * R, 0.09 * R, "#ff7a8a", R * 0.025);
    for (let i = 0; i < 3; i++) { const a = rad(i * 120 + (ph ? 30 : 0)), sx = side * 0.4 * R + Math.cos(a) * 0.45 * R, sy = -0.55 * R + Math.sin(a) * 0.12 * R; star(p, sx, sy, 0.09 * R); }
  });
};
const star = (p: Pen, x: number, y: number, r: number) => { const pts: P2[] = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, rr = i % 2 ? r * 0.45 : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } p.poly(pts, "#ffe24a", r * 0.25); };

export type LittleMode = "peek" | "scream" | "faint";
/** a little basket onion (variant v 0..2: red / gold / pale) */
export const littleOnion = (p: Pen, R: number, v: number, mode: LittleMode, light: number, ph = 0, lid = 0) => {
  const S = [RED, GOLD, PALE][v % 3];
  if (mode === "scream") for (const sd of [-1, 1]) p.stroke(thru([sd * 0.8 * R, 0.1 * R], [sd * 1.2 * R, -0.4 * R], [sd * 1.05 * R + (ph ? 4 : -4), -0.95 * R], 6), R * 0.07, INK);
  bulb(p, R, S, light);
  for (const sd of [-1, 1]) { const tip: P2 = [sd * 0.22 * R, -1.85 * R], lf = [...thru([0, -1.4 * R], [sd * 0.25 * R, -1.55 * R], tip, 6), ...thru(tip, [sd * 0.02 * R, -1.65 * R], [0, -1.4 * R], 6).slice(1)]; p.poly(lf, sd < 0 ? SPROUT : SPROUT_DK, R * 0.04); }
  const skin = mul(S.base, [1.08, 1.05, 1.05]);
  if (mode === "peek") local(p, 0, -0.1 * R, 0, () => face(p, { e: "worry", look: [v === 2 ? -1 : -0.8, 0.3] }, 0.75 * R, skin, lid, { noNose: true }));
  else if (mode === "scream") local(p, 0, -0.05 * R, 0, () => face(p, { e: "scream", k: 1, shake: ph }, 0.7 * R, skin, 0, { noNose: true }));
  else { // fainted: X eyes, tongue out, a little ghost of a sigh
    for (const sd of [-1, 1]) { const x = sd * 0.3 * R, y = -0.12 * R, s = 0.11 * R; p.stroke([[x - s, y - s], [x + s, y + s]], R * 0.05); p.stroke([[x + s, y - s], [x - s, y + s]], R * 0.05); }
    p.stroke(thru([-0.2 * R, 0.3 * R], [0, 0.36 * R], [0.2 * R, 0.3 * R], 6), R * 0.04);
    p.ell(0.06 * R, 0.42 * R, 0.08 * R, 0.12 * R, "#ff7a8a", R * 0.03);
  }
};

// ---------------- the garden onions (underground) ----------------
export type FieldMode = "sleep" | "innocent" | "defend" | "bitten" | "smug" | "wide" | "shut";
const nightcap = (p: Pen, R: number, col: string) => {
  const cap: P2[] = [[-0.62 * R, -0.9 * R], ...thru([-0.62 * R, -0.9 * R], [-0.1 * R, -1.9 * R], [0.85 * R, -1.55 * R], 10).slice(1), ...thru([0.85 * R, -1.55 * R], [0.35 * R, -1.25 * R], [0.62 * R, -0.85 * R], 8).slice(1)];
  p.poly(cap, col, R * 0.04);
  p.poly(rrect(-0.7 * R, -0.98 * R, 0.7 * R, -0.78 * R, 0.08 * R), WHITE, R * 0.035);
  p.ell(0.9 * R, -1.5 * R, 0.14 * R, 0.14 * R, WHITE, R * 0.035);
};
/** a sleepy underground onion (the neck stem runs up toward the soil top at `stemTop`) */
export const fieldOnion = (p: Pen, R: number, mode: FieldMode, light: number, opts: { cap?: string; lid?: number; ph?: number; stemTop: number; bite?: number; root?: boolean }) => {
  const ph = opts.ph ?? 0;
  // the neck stem up to the soil top + the root beard
  p.stroke([[0, -1.3 * R], [0.03 * R, opts.stemTop]], R * 0.22, INK); p.stroke([[0, -1.3 * R], [0.03 * R, opts.stemTop]], R * 0.13, "#bfe08a");
  roots(p, R, "#e8d8b0", 9, 0.6);
  // root-hands (the hero): up "who, me?" / holding the shield
  const arm = (sd: number, hand: P2) => {
    const sh: P2 = [sd * 0.85 * R, 0.2 * R];
    p.stroke(thru(sh, [sd * 1.15 * R, mixY(sh[1], hand[1])], hand, 8), R * 0.1, INK); p.stroke(thru(sh, [sd * 1.15 * R, mixY(sh[1], hand[1])], hand, 8), R * 0.05, "#efe2c0");
    for (let i = -1; i <= 1; i++) { const a = -Math.PI / 2 + sd * 0.1 + i * 0.45; p.stroke([hand, [hand[0] + Math.cos(a) * 0.22 * R, hand[1] + Math.sin(a) * 0.22 * R]], R * 0.07, INK); p.stroke([hand, [hand[0] + Math.cos(a) * 0.22 * R, hand[1] + Math.sin(a) * 0.22 * R]], R * 0.035, "#efe2c0"); }
  };
  if (mode === "innocent") { arm(-1, [-1.35 * R + (ph ? 3 : -3), -0.7 * R]); arm(1, [1.35 * R - (ph ? 3 : -3), -0.7 * R]); }
  else if (mode === "defend" || mode === "bitten" || mode === "smug") arm(-1, [-1.15 * R, 0.55 * R]);
  bulb(p, R, mode === "sleep" ? PALE : GOLD, light);
  if ((opts.bite ?? 0) > 0.5) bite(p, R);
  // the face
  const fe: FaceS = mode === "sleep" ? { e: "sleep" } : mode === "innocent" ? { e: "innocent", shake: ph } : mode === "defend" ? { e: "brave", look: [-0.7, 0] } : mode === "bitten" ? { e: "puff", shake: ph } : mode === "smug" ? { e: "smug" } : mode === "wide" ? { e: "gasp", k: 1, shake: ph } : { e: "pinch" };
  local(p, 0, 0.08 * R, 0, () => face(p, fe, 0.72 * R, mode === "sleep" ? "#f8eccc" : "#f0b060", mode === "defend" || mode === "smug" ? opts.lid ?? 0 : 0, { noNose: true }));
  if (opts.cap) nightcap(p, R, opts.cap);
  if (mode === "sleep") for (let i = 0; i < 3; i++) letter(p, "z", 0.7 * R + i * 0.22 * R, -0.9 * R - i * 0.32 * R + (ph ? 4 : 0), R * (0.22 + 0.08 * i), "#dfe8ff", R * 0.04);
  if (mode === "defend" || mode === "bitten" || mode === "smug") { // the acorn-cap helmet + the bottle-cap shield
    local(p, 0.02 * R, -1.02 * R, -0.12, () => {
      const cap = [...thru([-0.78 * R, 0.15 * R], [-0.7 * R, -0.55 * R], [0, -0.62 * R], 10), ...thru([0, -0.62 * R], [0.7 * R, -0.55 * R], [0.78 * R, 0.15 * R], 10).slice(1), ...thru([0.78 * R, 0.15 * R], [0, 0.28 * R], [-0.78 * R, 0.15 * R], 10).slice(1)];
      p.poly(cap, "#9a6a3a", 0);
      p.clip(cap, () => { for (let y = -0.6; y < 0.3; y += 0.14) for (let x = -0.9; x < 0.9; x += 0.16) p.arc((x + ((y * 7) % 2 ? 0.08 : 0)) * R, y * R, 0.08 * R, 0.06 * R, 20, 160, R * 0.025, rgba("#5a3a1a", 0.7)); });
      p.poly(cap, null, R * 0.045);
      p.stroke([[0.05 * R, -0.6 * R], [0.12 * R, -0.85 * R]], R * 0.12, INK); p.stroke([[0.05 * R, -0.6 * R], [0.12 * R, -0.85 * R]], R * 0.07, "#7a4a24");
    });
    local(p, -1.05 * R, 0.42 * R, -0.15, () => {
      const rim: P2[] = []; for (let i = 0; i < 42; i++) { const a = (i / 42) * Math.PI * 2, r = (i % 2 ? 0.5 : 0.56) * R; rim.push([Math.cos(a) * r, Math.sin(a) * r]); }
      p.poly(rim, "#e83a3a", R * 0.04);
      p.ell(0, 0, 0.42 * R, 0.42 * R, "#f05050", R * 0.025);
      p.stroke(thru([-0.3 * R, -0.1 * R], [-0.05 * R, -0.32 * R], [0.25 * R, -0.25 * R], 6), R * 0.05, rgba(WHITE, 0.7));
      letter(p, "COLA", 0, 0.06 * R, 0.22 * R, WHITE, R * 0.035);
    });
  }
  void opts.root;
};
const mixY = (a: number, b: number) => (a + b) / 2;
/** a cartoon bite mark out of the top-left of the bulb (scalloped, white flesh inside) */
const bite = (p: Pen, R: number) => {
  const g = p.g, cx = -0.55 * R, cy = -0.72 * R, r = 0.42 * R;
  const sc: P2[] = []; for (let i = 0; i <= 5; i++) { const a0 = rad(-30 + i * 40), a1 = rad(-30 + (i + 0.5) * 40), a2 = rad(-30 + (i + 1) * 40); sc.push(...qbez([cx + Math.cos(a0) * r, cy + Math.sin(a0) * r], [cx + Math.cos(a1) * r * 0.78, cy + Math.sin(a1) * r * 0.78], [cx + Math.cos(a2) * r, cy + Math.sin(a2) * r], 4)); }
  const hole: P2[] = [...ellPts(cx, cy, r * 1.0, r * 1.0, 30)];
  g.save(); g.globalCompositeOperation = "destination-out"; p.poly(hole, "#000", 0); g.restore();
  // re-ink the scalloped bite edge + a white flesh rim inside it
  p.clip(bulbPts(R), () => { p.stroke(sc.map(([x, y]) => [cx + (x - cx) * 1.08, cy + (y - cy) * 1.08] as P2), R * 0.12, GOLD.flesh); });
  p.stroke(sc.map(([x, y]) => [cx + (x - cx) * 1.0, cy + (y - cy) * 1.0] as P2).filter(([x, y]) => Math.hypot(x, y * 0.95) < R * 1.02), R * 0.04);
  void puffPts;
};
