// OWNER: cast. The supporting cast for "Bubble Pop" (NEW drawings, 600 x 1000 design space, soles at y 975 unless noted):
//   drawReader    two library kids (0: PIGTAILS + round specs, green cardigan; 1: CURLY mop, orange hoodie): reading
//                 (head down over an open book) -> heads SNAP up "!" -> mid-JUMP at the peak (book flung up, arms up)
//   drawLibrarian cardigan, glasses on a chain, a tight bun with a pencil through it: stamping -> the GLARE with a
//                 finger to her lips -> peak: mid-jump, glasses flying off the chain, the pencil shooting out of her bun
//   drawLifeguard a plump cream-yellow SYNOVIAL CELL: red tank top "SPA STAFF", sunglasses, zinc-white nose, whistle on a
//                 cord, juice box; chill -> GASP (jaw drops, sunglasses slide down, whistle gone) -> CLAP -> POINT at the
//                 sign -> shush (finger to lips: the baby sleeps). Card origin = 0.3 m below his seat (legs dangle).
//   drawBubble    the BABY BUBBLE: a glossy cyan-white round baby (soap-film rim, window glints), frilly pink bonnet,
//                 pacifier, a tiny curl; new (eyes shut, shimmer) -> HI! (sparkly eyes, waves a bubble-hand) -> PROUD
//                 (beaming) -> YAWN -> SLEEP (nightcap). Drawn round the design centre (300, 500), radius 280.
//   drawMom       a 1940s mom: victory-roll hair, polka-dot dress, apron, pearls: hands on hips -> leans in and WAGS her
//                 finger right into the lens (foreshortened, 3 wag drawings) -> huffs out (nose up, eyes shut).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, thru, ellPts, rgba, rrect, limb, glow, local, puffPts, starPts, SH_SKIN, SH_HAIR, SH_CLOTH, HandK, HAND_WRIST, drawHand, FaceS, face, mixP, letter, tapered } from "./cast_kit";

const armTo = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, skin: string, sleeve: string | null, w: number, mirror: boolean, hk = 0.3, extra = 0) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sleeve) limb(p, [sh, el, mixP(el, wr, 0.25)], sleeve, w + 18, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};
const headShape = (p: Pen, seed: number, a: number, skin: string, light: number, ears = true) => {
  if (ears) for (const sd of [-1, 1]) p.ell(sd * 0.98 * a, 0.08 * a, 0.15 * a, 0.2 * a, skin, 4.5);
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, a, 0.4); p.inkRing(hp, 5.5, thickAngle(light), 0.4);
  return hp;
};
const bodyBlob = (p: Pen, c: P2, rx: number, ry: number, col: string, light: number, seed = 31) => {
  const pts = blobPts(c[0], c[1], { a: rx, b: ry, nTop: 2.1, nBot: 2.6, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed }, 56);
  p.shadedFill(pts, col, mul(col, SH_CLOTH), light, rx, 0.4); p.inkRing(pts, 5, thickAngle(light), 0.4);
  return pts;
};
const roundSpecs = (p: Pen, a: number, col = "#3a2a1a", bif = false) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.37 * a, -0.06 * a, 0.25 * a, 0.25 * a, rgba(WHITE, 0.16), 0); p.arc(sd * 0.37 * a, -0.06 * a, 0.25 * a, 0.25 * a, 0, 360, 0.05 * a, col); p.arc(sd * 0.37 * a - 0.08 * a, -0.14 * a, 0.12 * a, 0.12 * a, 200, 260, 0.03 * a, rgba(WHITE, 0.8)); if (bif) p.stroke([[sd * 0.37 * a - 0.22 * a, 0.04 * a], [sd * 0.37 * a + 0.22 * a, 0.04 * a]], 0.025 * a, col); }
  p.stroke(thru([-0.13 * a, -0.08 * a], [0, -0.14 * a], [0.13 * a, -0.08 * a], 5), 0.04 * a, col);
};
const book = (p: Pen, c: P2, w: number, ang: number, col: string) => local(p, c[0], c[1], ang, () => {
  p.poly([[-w, -0.1 * w], [0, 0.05 * w], [w, -0.1 * w], [w, 0.55 * w], [0, 0.7 * w], [-w, 0.55 * w]], col, 5);
  p.poly([[-0.92 * w, -0.16 * w], [0, -0.02 * w], [0.92 * w, -0.16 * w], [0.92 * w, 0.48 * w], [0, 0.62 * w], [-0.92 * w, 0.48 * w]], "#fffaf0", 4);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.stroke([[s * 0.15 * w, 0.06 * w + i * 0.11 * w], [s * 0.78 * w, -0.04 * w + i * 0.11 * w]], 3, rgba(INK, 0.3));
  p.stroke([[0, -0.02 * w], [0, 0.62 * w]], 4);
});

// ======================================================================================================================
// READERS (seated behind the back table; head centre ~ design (300, 150))
// ======================================================================================================================
export type ReaderS = { i: 0 | 1; mode: "read" | "look" | "jump"; lid: number; light: number; buzz: number };
export const READER_HEAD: P2 = [300, 150];
export const drawReader = (p: Pen, s: ReaderS) => {
  const olS = p.ol; p.ol = 5;
  const a = 104, skin = s.i ? "#c98e62" : "#ffd8bc", top = s.i ? "#ff8a2a" : "#3fae6a", lt = s.light;
  const up = s.mode !== "read", jump = s.mode === "jump", b = s.buzz;
  const H: P2 = [300, READER_HEAD[1] + (up ? -8 : 16)];
  // torso + arms
  bodyBlob(p, [300, 420], 112, 150, top, lt, 40 + s.i);
  if (s.i) p.clip(ellPts(300, 420, 112, 150, 40), () => { p.ell(300, 470, 50, 30, mul(top, [0.85, 0.8, 0.8]), 3); for (const sd of [-1, 1]) p.stroke([[300 + sd * 20, 290], [300 + sd * 26, 360]], 5, "#ffe0b0"); });
  else p.clip(ellPts(300, 420, 112, 150, 40), () => { p.stroke([[300, 280], [300, 570]], 4, rgba(INK, 0.5)); for (let k = 0; k < 4; k++) p.dot(312, 320 + k * 50, 7, "#f4e6c0"); });
  p.poly(rrect(300 - 26, H[1] + 70, 300 + 26, 290, 10), skin, 0);
  if (jump) { // arms flung up, the book flying out of the hands
    armTo(p, [210, 310], [130, 220 + b * 6], [150, 60 + b * 8], "splay", skin, top, 36, false);
    armTo(p, [390, 310], [470, 220 - b * 6], [450, 60 - b * 8], "splay", skin, top, 36, true);
    book(p, [s.i ? 430 : 170, -10 + b * 10], 70, s.i ? 0.5 + b * 0.1 : -0.6 - b * 0.1, s.i ? "#3a6ad8" : "#d83a4a");
  } else {
    // forearms on the table, the open book held up in front of the chest
    armTo(p, [210, 320], [170, 430], [250, 340], "grip", skin, top, 36, false);
    armTo(p, [390, 320], [430, 430], [350, 340], "grip", skin, top, 36, true);
    book(p, [300, up ? 360 : 330], 110, 0, s.i ? "#3a6ad8" : "#d83a4a");
  }
  // head
  local(p, H[0], H[1] + (jump ? -6 * b : 0), up ? -0.04 : 0.06, () => {
    if (s.i === 0) for (const sd of [-1, 1]) { const pt = puffPts(sd * 1.15 * a, 0.25 * a + (up ? -0.25 * a : 0), 0.28 * a, 0.36 * a, 7, 3 + sd); p.poly(pt, "#c8742a", 4.5); p.ell(sd * 0.98 * a, 0.0 * a, 0.12 * a, 0.1 * a, "#ff5a8a", 3); }
    headShape(p, 41 + s.i * 6, a, skin, lt);
    const fe: FaceS = s.mode === "read" ? { e: "read", look: [0, 1] } : jump ? { e: "gasp", shake: b } : { e: "startle", look: [0.4, 0] };
    face(p, fe, a, skin, s.mode === "read" ? 0 : s.lid, { nose: mul(skin, [0.95, 0.8, 0.8]) });
    if (s.i === 0) {
      const hf: P2[] = [...thru([-1.0 * a, 0], [-0.85 * a, -0.95 * a], [0, -1.02 * a], 10), ...thru([0, -1.02 * a], [0.85 * a, -0.95 * a], [1.0 * a, 0], 10).slice(1), ...thru([1.0 * a, 0], [0.75 * a, -0.55 * a], [0.06 * a, -0.62 * a], 8).slice(1), ...thru([0.06 * a, -0.62 * a], [-0.6 * a, -0.6 * a], [-1.0 * a, 0], 8).slice(1)];
      p.gradFill(hf, "#c8742a", mul("#c8742a", SH_HAIR), lt, 0.3); p.poly(hf, null, 5); p.stroke([[0.06 * a, -1.0 * a], [0.06 * a, -0.62 * a]], 4, rgba(INK, 0.5));
      roundSpecs(p, a, "#7a2a4a");
    } else {
      const curls = puffPts(0, -0.62 * a, 1.08 * a, 0.55 * a, 11, 9, 1.22);
      p.gradFill(curls, "#2a1a12", "#120a06", lt, 0.3); p.poly(curls, null, 5);
      for (let k = 0; k < 6; k++) p.arc((-0.7 + k * 0.28) * a, -0.7 * a, 0.1 * a, 0.08 * a, 200, 340, 4, rgba(WHITE, 0.3));
    }
  });
  p.ol = olS;
};

// ======================================================================================================================
// LIBRARIAN (standing behind her desk; head centre design (300, 185) at card scale 0.85)
// ======================================================================================================================
export type LibS = { mode: "stamp" | "glare" | "jump"; lid: number; light: number; buzz: number; stamp: number };
export const LIB_HEAD: P2 = [300, 185];
export const drawLibrarian = (p: Pen, s: LibS) => {
  const olS = p.ol; p.ol = 5;
  const a = 96, skin = "#f0c8a8", CARD = "#8a5aa8", lt = s.light, b = s.buzz, jump = s.mode === "jump";
  const H: P2 = [LIB_HEAD[0], LIB_HEAD[1] + (s.mode === "stamp" ? 10 : 0)];
  // long skirt + cardigan over a cream blouse
  p.poly([[205, 560], [395, 560], [430, 975], [170, 975]], "#4a5a7a", 5);
  const bd = bodyBlob(p, [300, 430], 118, 165, CARD, lt, 52);
  p.clip(bd, () => { p.poly([[262, 260], [338, 260], [318, 620], [282, 620]], "#fff4e0", 4); for (let k = 0; k < 4; k++) p.dot(300, 320 + k * 60, 7, "#e8c87a"); for (const sd of [-1, 1]) p.poly(rrect(300 + sd * 60 - 26, 470, 300 + sd * 60 + 26, 520, 6), mul(CARD, [0.85, 0.85, 0.9]), 3); });
  p.poly(rrect(300 - 22, H[1] + 60, 300 + 22, 290, 10), skin, 0);
  // the glasses chain draped round her neck (the specs ride on it in the jump)
  if (s.mode === "glare") { // left hand on hip, right forefinger to her lips
    armTo(p, [196, 310], [120, 420], [196, 520], "fist", skin, CARD, 38, false);
    armTo(p, [404, 310], [440, 400], [326, H[1] + 70], "point", skin, CARD, 38, true, 0.32, -0.15);
  } else if (jump) {
    armTo(p, [196, 310], [110, 220 + b * 8], [140, 60 + b * 10], "splay", skin, CARD, 38, false);
    armTo(p, [404, 310], [490, 220 - b * 8], [460, 60 - b * 10], "splay", skin, CARD, 38, true);
  } else { // stamping a card on the desk (the stamp bobs)
    armTo(p, [196, 310], [150, 430], [230, 520], "rest", skin, CARD, 38, false);
    armTo(p, [404, 310], [450, 420], [380, 500 - 40 * s.stamp], "fist", skin, CARD, 38, true);
    local(p, 380, 540 - 40 * s.stamp, 0, () => { p.poly(rrect(-22, -30, 22, 10, 6), "#7a3a2a", 4); p.poly(rrect(-34, 10, 34, 26, 4), "#3a3a4a", 4); });
  }
  local(p, H[0], H[1] + (jump ? -8 * b : 0), s.mode === "glare" ? 0.05 : 0, () => {
    // the BUN on top with a pencil through it (shoots out in the jump)
    const bunY = -0.98 * a;
    p.ell(0, bunY, 0.42 * a, 0.36 * a, "#8a8a9a", 5); p.arc(0, bunY, 0.24 * a, 0.2 * a, 0, 300, 4, rgba(INK, 0.4));
    local(p, jump ? 0.5 * a : 0, bunY - (jump ? 0.7 * a + b * 10 : 0), -0.5 + (jump ? 0.6 : 0), () => { p.poly(rrect(-0.75 * a, -0.06 * a, 0.62 * a, 0.06 * a, 4), "#ffd23a", 3.5); p.poly([[0.62 * a, -0.06 * a], [0.8 * a, 0], [0.62 * a, 0.06 * a]], "#f4d0a0", 3); p.poly(rrect(-0.85 * a, -0.06 * a, -0.75 * a, 0.06 * a, 2), "#ff8aa0", 3); });
    headShape(p, 61, a, skin, lt);
    const fe: FaceS = s.mode === "glare" ? { e: "shush", look: [0.3, 0.1] } : jump ? { e: "gasp", shake: b } : { e: "read", look: [0.3, 1] };
    face(p, fe, a, skin, s.mode === "stamp" ? 0 : s.lid, { nose: mul(skin, [0.95, 0.8, 0.8]), skipMouth: s.mode === "glare" && false });
    const hf: P2[] = [...thru([-1.0 * a, 0.05 * a], [-0.9 * a, -0.9 * a], [0, -1.0 * a], 10), ...thru([0, -1.0 * a], [0.9 * a, -0.9 * a], [1.0 * a, 0.05 * a], 10).slice(1), ...thru([1.0 * a, 0.05 * a], [0.7 * a, -0.6 * a], [0, -0.66 * a], 8).slice(1), ...thru([0, -0.66 * a], [-0.7 * a, -0.6 * a], [-1.0 * a, 0.05 * a], 8).slice(1)];
    p.gradFill(hf, "#9a9aaa", mul("#9a9aaa", SH_HAIR), lt, 0.3); p.poly(hf, null, 5);
    if (s.mode === "glare") { // cat-eye specs perched on her nose: she glares OVER them
      for (const sd of [-1, 1]) { const g2 = [[sd * 0.12 * a, 0.08 * a], [sd * 0.62 * a, 0.02 * a], [sd * 0.68 * a, 0.18 * a], [sd * 0.18 * a, 0.26 * a]] as P2[]; p.poly(g2, rgba(WHITE, 0.25), 4); }
      p.stroke(thru([-0.68 * a, 0.12 * a], [-0.9 * a, 0.9 * a], [0, 1.25 * a], 10), 2.5, "#d8b84a"); p.stroke(thru([0.68 * a, 0.12 * a], [0.9 * a, 0.9 * a], [0, 1.25 * a], 10), 2.5, "#d8b84a");
    } else if (jump) { // the specs fly off, the chain whipping
      local(p, -0.7 * a - b * 8, -0.7 * a, -0.5, () => { for (const sd of [-1, 1]) p.poly([[sd * 0.12 * a, 0], [sd * 0.55 * a, -0.06 * a], [sd * 0.6 * a, 0.12 * a], [sd * 0.16 * a, 0.18 * a]], rgba(WHITE, 0.4), 4); });
      p.stroke(thru([-0.9 * a, 0.2 * a], [-1.3 * a, -0.4 * a], [-0.95 * a, -0.62 * a], 8), 2.5, "#d8b84a");
    } else { p.stroke(thru([-0.8 * a, 0.3 * a], [0, 1.2 * a], [0.8 * a, 0.3 * a], 10), 2.5, "#d8b84a"); for (const sd of [-1, 1]) p.poly([[sd * 0.12 * a, 0.95 * a], [sd * 0.5 * a, 0.9 * a], [sd * 0.52 * a, 1.04 * a], [sd * 0.14 * a, 1.08 * a]], rgba(WHITE, 0.3), 3.5); }
  });
  p.ol = olS;
};

// ======================================================================================================================
// LIFEGUARD (a plump synovial cell; design: seat line y 700, legs dangle to 960)
// ======================================================================================================================
export type GuardS = { mode: "chill" | "gasp" | "clap" | "point" | "shush"; lid: number; light: number; ph: number; glasses: number; sip: number };
export const GUARD_HEAD: P2 = [300, 360];
export const GUARD_SEAT = 700;
export const drawLifeguard = (p: Pen, s: GuardS) => {
  const olS = p.ol; p.ol = 5;
  const C = "#ffe9a8", CD = "#e0b860", lt = s.light, a = 150, H = GUARD_HEAD;
  // stubby legs dangling over the seat edge, flip-flops
  for (const sd of [-1, 1]) { const sw = Math.sin(s.ph * Math.PI * 2 + (sd > 0 ? 1.4 : 0)) * 12; limb(p, [[300 + sd * 60, 680], [300 + sd * 70 + sw, 920]], C, 52, 5); p.ell(300 + sd * 78 + sw, 945, 50, 18, "#3ac8d8", 4.5); p.stroke([[300 + sd * 70 + sw, 920], [300 + sd * 82 + sw, 942]], 4); }
  // the plump cell body (the head IS the body: a big round blob) with the red tank top
  const bp = blobPts(300, 520, { a: 200, b: 230, nTop: 2.0, nBot: 2.4, egg: -0.1, asym: 0, rot: 0, noise: 0.012, seed: 71 }, 64);
  p.shadedFill(bp, C, CD, lt, 200, 0.4);
  p.clip(bp, () => {
    p.poly([[60, 560], [540, 560], [540, 900], [60, 900]], "#e8303a", 5);
    for (const sd of [-1, 1]) p.poly([[300 + sd * 70, 560], [300 + sd * 110, 470], [300 + sd * 135, 470], [300 + sd * 120, 560]], "#e8303a", 4);
    letter(p, "SPA STAFF", 300, 640, 44, "#ffffff", 7, 0, 260);
    p.poly(rrect(270, 660, 330, 720, 6), "#ffffff", 3); p.poly(rrect(292, 670, 308, 712, 2), "#e8303a", 0); p.poly(rrect(280, 682, 320, 698, 2), "#e8303a", 0);
    for (let k = 0; k < 7; k++) p.dot(140 + k * 52, 420 - (k % 2) * 40, 10, rgba(CD, 0.5)); // cell speckles (organelles)
  });
  p.inkRing(bp, 6, thickAngle(lt), 0.4);
  // the whistle cord (the whistle on it after it falls out of his mouth)
  const inMouth = s.mode === "chill";
  p.stroke(thru([210, 470], [300, 580], [390, 470], 10), 3, "#ff4a5a");
  if (!inMouth) local(p, 300, 585, 0.3, () => { p.poly(rrect(-26, -12, 22, 12, 7), "#c8ccd8", 4); p.ell(26, 0, 14, 14, "#c8ccd8", 4); });
  // face
  const fe: FaceS = s.mode === "gasp" ? { e: "gasp", k: 1 } : s.mode === "clap" ? { e: "happy" } : s.mode === "point" ? { e: "grin", look: [0.8, -0.2] } : s.mode === "shush" ? { e: "calm" } : { e: "calm" };
  local(p, H[0], H[1], 0, () => {
    face(p, fe, a * 0.8, C, s.lid, { nose: "#ffffff", skipMouth: false, noBrow: s.glasses < 0.3 });
    // zinc nose (white smear)
    p.ell(0, 0.17 * a * 0.8, 0.1 * a, 0.08 * a, "#ffffff", 3); p.dot(-0.03 * a, 0.1 * a, 0.025 * a, "#e8f4ff");
    if (inMouth) { local(p, 0.18 * a, 0.42 * a * 0.8, 0.2, () => { p.poly(rrect(-0.2 * a, -0.08 * a, 0.12 * a, 0.08 * a, 6), "#c8ccd8", 4); p.ell(0.16 * a, 0, 0.09 * a, 0.09 * a, "#c8ccd8", 4); p.dot(-0.2 * a, 0, 0.03 * a); }); }
    // the SUNGLASSES: on (1) -> slid down the nose (0)
    const gy = -0.06 * a + (1 - s.glasses) * 0.22 * a;
    for (const sd of [-1, 1]) { const lp = rrect(sd * 0.3 * a - 0.26 * a, gy - 0.15 * a, sd * 0.3 * a + 0.26 * a, gy + 0.15 * a, 0.12 * a); p.poly(lp, "#1a1a2a", 4.5); p.clip(lp, () => p.stroke([[sd * 0.3 * a - 0.18 * a, gy + 0.1 * a], [sd * 0.3 * a + 0.05 * a, gy - 0.16 * a]], 0.07 * a, rgba("#9ae0ff", 0.55))); }
    p.stroke([[-0.04 * a, gy - 0.05 * a], [0.04 * a, gy - 0.05 * a]], 5);
  });
  // arms
  const shL: P2 = [130, 520], shR: P2 = [470, 520];
  switch (s.mode) {
    case "chill": // lounging: one arm behind his head, the other holding a juice box
      armTo(p, shL, [90, 380], [190, 300], "rest", C, null, 40, false, 0.3, 2.6);
      armTo(p, shR, [500, 640], [430, 600 - 30 * s.sip], "grip", C, null, 40, true);
      local(p, 445, 560 - 30 * s.sip, 0.1, () => { p.poly(rrect(-30, -50, 30, 40, 5), "#7ad04a", 4); p.poly(rrect(-30, -10, 30, 20, 2), "#ff8a3a", 0); p.poly(rrect(-30, -50, 30, 40, 5), null, 4); p.stroke([[10, -50], [24, -90], [6, -100]], 5, "#ff5a8a"); });
      break;
    case "gasp": // hands flying up to his cheeks
      armTo(p, shL, [70, 430], [170, 360], "splay", C, null, 40, false); armTo(p, shR, [530, 430], [430, 360], "splay", C, null, 40, true); break;
    case "clap": { const o = s.ph < 0.5 ? 26 : 70; armTo(p, shL, [110, 600], [300 - o, 560], "open", C, null, 40, false, 0.3, 0.9); armTo(p, shR, [490, 600], [300 + o, 560], "open", C, null, 40, true, 0.3, -0.9); break; }
    case "point": // pointing at the timer sign (screen-right, toward the gap)
      armTo(p, shL, [90, 640], [160, 720], "rest", C, null, 40, false); armTo(p, shR, [560, 440], [600, 330], "point", C, null, 40, true, 0.3, 0.3); break;
    case "shush":
      armTo(p, shL, [90, 640], [160, 720], "rest", C, null, 40, false); armTo(p, shR, [500, 520], [330, 440], "point", C, null, 40, true, 0.28, -0.2); break;
  }
  p.ol = olS;
};

// ======================================================================================================================
// THE BABY BUBBLE (centre (300, 500), radius 280)
// ======================================================================================================================
export type BubbleS = { mood: "new" | "hi" | "proud" | "yawn" | "sleep"; lid: number; wave: number; shimmer: number; cap?: number }; // (qa1) cap 0..1: bonnet -> nightcap crossfade (default: by mood)
export const drawBubble = (p: Pen, s: BubbleS) => {
  const olS = p.ol; p.ol = 5;
  const c: P2 = [300, 500], R = 270;
  glow(p, c[0], c[1], R * 1.08, "#bff6ff", 0.7);
  const rim = ellPts(c[0], c[1], R, R, 72);
  // glossy cyan-white body with a soap-film rainbow rim (opaque card: the 3D shell behind gives the real gloss)
  const g = p.g, gr = g.createRadialGradient(c[0] - 80, c[1] - 90, 20, c[0], c[1], R);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.55, "#e6fbff"); gr.addColorStop(0.86, "#bdeefc"); gr.addColorStop(1, "#9adff4");
  p.path(rim, true); g.fillStyle = gr; g.fill();
  p.clip(rim, () => {
    p.arc(c[0], c[1], R * 0.94, R * 0.94, 10, 120, 16, rgba("#ff9ad8", 0.45));
    p.arc(c[0], c[1], R * 0.9, R * 0.9, 30, 110, 10, rgba("#ffe46a", 0.45));
    p.arc(c[0], c[1], R * 0.93, R * 0.93, 190, 260, 14, rgba("#8ad0ff", 0.55));
    p.arc(c[0], c[1], R * 0.88, R * 0.88, 280, 340, 10, rgba("#b89aff", 0.4));
    for (const sd of [-1, 1]) glow(p, c[0] + sd * 140, c[1] + 70, 60, "#ff8ab0", 0.5); // baby cheeks
  });
  p.poly(rim, null, 6);
  // the window glint (a curved bright pane) + small dots
  p.stroke(thru([c[0] - 205, c[1] - 40], [c[0] - 180, c[1] - 160], [c[0] - 80, c[1] - 220], 10), 18, rgba(WHITE, 0.95));
  p.dot(c[0] + 170, c[1] - 150, 14, WHITE); p.dot(c[0] + 200, c[1] - 110, 7, WHITE);
  if (s.shimmer > 0.01) for (let i = 0; i < 6; i++) { const an = rad(i * 60 + 20 * s.shimmer); p.poly(starPts(c[0] + Math.cos(an) * R * 1.0, c[1] + Math.sin(an) * R * 1.0, 26, 4, 0.25, 0.3 * s.shimmer), "#ffffff", 3); }
  // the face
  const fe: FaceS = s.mood === "new" ? { e: "newborn" } : s.mood === "hi" ? { e: "hi" } : s.mood === "proud" ? { e: "beam" } : s.mood === "yawn" ? { e: "yawn" } : { e: "sleep" };
  local(p, c[0], c[1] + 40, 0, () => face(p, fe, 150, "#e6fbff", s.mood === "hi" || s.mood === "proud" ? s.lid : 0, { noNose: true, noBrow: true, skipMouth: s.mood === "new" || s.mood === "sleep" }));
  if (s.mood === "new" || s.mood === "sleep") { // the PACIFIER
    local(p, c[0], c[1] + 130, 0, () => { p.ell(0, 0, 44, 22, "#ff8ac0", 4.5); p.ell(0, 0, 14, 12, "#ffd0e4", 3); p.arc(0, 26, 22, 20, 20, 160, 7, "#ff8ac0"); p.arc(0, 26, 22, 20, 20, 160, 2, INK); });
  }
  // the tiny curl on top
  p.stroke(thru([c[0] - 10, c[1] - R + 10], [c[0] + 30, c[1] - R - 50], [c[0] + 6, c[1] - R - 36], 8), 12, INK);
  p.stroke(thru([c[0] - 10, c[1] - R + 10], [c[0] + 30, c[1] - R - 50], [c[0] + 6, c[1] - R - 36], 8), 6, "#8ad8ff");
  // (qa1) the bonnet fades out while the nightcap drops on (was a one-frame swap at sleep 0.5)
  const capK = s.cap ?? (s.mood === "sleep" ? 1 : 0);
  if (capK > 0.001) { // the NIGHTCAP (blue, stars, a pom-pom flopping over)
    p.g.save(); p.g.globalAlpha = Math.min(1, capK * 1.6); p.g.translate(0, -(1 - capK) * 170);
    const cap: P2[] = [[c[0] - 200, c[1] - 170], ...thru([c[0] - 200, c[1] - 170], [c[0] - 40, c[1] - 360], [c[0] + 230, c[1] - 330], 12).slice(1), ...thru([c[0] + 230, c[1] - 330], [c[0] + 120, c[1] - 260], [c[0] + 190, c[1] - 160], 8).slice(1)];
    p.poly(cap, "#5a6ae8", 5); p.clip(cap, () => { for (let i = 0; i < 4; i++) p.poly(starPts(c[0] - 120 + i * 70, c[1] - 230 - (i % 2) * 40, 14, 5, 0.45), "#ffe46a", 0); });
    p.poly(cap, null, 5);
    p.poly(puffPts(c[0], c[1] - 175, 210, 34, 12, 5, 1.1), "#ffffff", 4.5);
    p.ell(c[0] + 250, c[1] - 320, 34, 34, "#ffffff", 4.5);
    p.g.restore();
  }
  if (capK < 0.999) { // the frilly pink BONNET: a hood over the crown, down both sides to the cheeks, the face peeking out
    const g2 = p.g, hp: P2[] = [];
    g2.save(); g2.globalAlpha = 1 - capK;
    for (let i = 0; i <= 40; i++) { const an = rad(150 + i * 6); hp.push([c[0] + Math.cos(an) * 292, c[1] + 10 + Math.sin(an) * 300]); }
    for (let i = 0; i <= 40; i++) { const an = rad(390 - i * 6); hp.push([c[0] + Math.cos(an) * 212, c[1] + 40 + Math.sin(an) * 200]); }
    const hood = () => p.path(hp, true);
    hood(); g2.fillStyle = "#ffb0d0"; g2.fill();
    g2.save(); hood(); g2.clip(); for (let i = 0; i < 6; i++) p.arc(c[0], c[1] + 40, 230 + i * 26, 220 + i * 26, 190, 350, 5, rgba("#ff7ab0", 0.5)); g2.restore();
    hood(); g2.lineWidth = 5; g2.strokeStyle = INK; g2.lineJoin = "round"; g2.stroke();
    // the frill round the face opening
    for (let i = 0; i <= 12; i++) { const an = rad(185 + i * 14.2); p.ell(c[0] + Math.cos(an) * 208, c[1] + 40 + Math.sin(an) * 194, 26, 22, "#ffffff", 3.5); }
    for (const sd of [-1, 1]) { p.ell(c[0] + sd * 228, c[1] + 90, 30, 26, "#ff8ac0", 4); p.stroke([[c[0] + sd * 220, c[1] + 114], [c[0] + sd * 190, c[1] + 180]], 12, "#ffb0d0"); }
    g2.restore();
  }
  // a tiny bubble-hand: waving (hi) / under the cheek (sleep) / fists up (proud)
  if (s.mood === "hi") { const an = -0.4 + 0.5 * s.wave; local(p, c[0] + 245, c[1] - 10, an, () => { p.ell(0, -40, 46, 46, "#e6fbff", 5); for (let i = 0; i < 4; i++) { const fa = rad(-60 + i * 30); p.ell(Math.sin(fa) * 52, -40 - Math.cos(fa) * 52, 15, 15, "#e6fbff", 4); } p.dot(-14, -54, 8, WHITE); }); }
  if (s.mood === "proud") for (const sd of [-1, 1]) { p.ell(c[0] + sd * 250, c[1] - 60, 42, 42, "#e6fbff", 5); p.dot(c[0] + sd * 250 - 12, c[1] - 72, 8, WHITE); }
  p.ol = olS;
};

// ======================================================================================================================
// MOM (1940s, standing; head centre design (300, 178) at card scale 0.85)
// ======================================================================================================================
export type MomS = { mode: "hips" | "wag" | "huff"; wag: number; lid: number; light: number; lean: number; walk: number };
export const MOM_HEAD: P2 = [300, 178];
export const drawMom = (p: Pen, s: MomS) => {
  const olS = p.ol; p.ol = 5;
  const a = 98, skin = "#ffd6bc", DRESS = "#2f8a8a", lt = s.light, ln = s.lean;
  const H: P2 = [300 + 40 * ln, MOM_HEAD[1] + 26 * ln];
  // legs + heels (a walk swing when she huffs out)
  for (const sd of [-1, 1]) { const sw = Math.sin(s.walk * Math.PI * 2 + (sd > 0 ? Math.PI : 0)) * 26; limb(p, [[300 + sd * 40, 700], [300 + sd * 44 + sw, 945]], skin, 34, 5); p.poly([[300 + sd * 44 + sw - 30, 935], [300 + sd * 44 + sw + 26, 935], [300 + sd * 44 + sw + 30, 962], [300 + sd * 44 + sw - 30, 962]], "#c8283a", 4); }
  // the polka-dot dress (flared skirt) + the apron
  const sk: P2[] = [[220, 470], [380, 470], [470, 790], [130, 790]];
  p.gradFill(sk, DRESS, mul(DRESS, SH_CLOTH), lt, 0.3); p.clip(sk, () => { for (let i = 0; i < 24; i++) p.dot(150 + (i % 6) * 62 + (Math.floor(i / 6) % 2) * 30, 500 + Math.floor(i / 6) * 74, 11, "#fff4e8"); }); p.poly(sk, null, 5);
  const ap: P2[] = [[240, 480], [360, 480], [400, 760], [200, 760]]; p.poly(ap, "#fffaf0", 4.5); p.poly(puffPts(300, 762, 102, 14, 10, 4, 1.15), "#fffaf0", 4);
  local(p, 40 * ln, 26 * ln * 0.6, 0.12 * ln, () => {
    const bd = bodyBlob(p, [300, 400], 98, 120, DRESS, lt, 77);
    p.clip(bd, () => { for (let i = 0; i < 9; i++) p.dot(225 + (i % 3) * 70, 330 + Math.floor(i / 3) * 60, 10, "#fff4e8"); p.poly([[250, 290], [350, 290], [330, 470], [270, 470]], "#fffaf0", 4); });
    p.poly(rrect(220, 455, 380, 485, 10), "#c8283a", 4); p.ell(300, 470, 30, 24, "#c8283a", 4); // the apron bow / belt
    for (let i = 0; i < 9; i++) p.dot(270 + i * 7.5, 292 + Math.sin((i / 8) * Math.PI) * 16, 7, "#fffaf0"); // pearls
  });
  p.poly(rrect(H[0] - 20, H[1] + 60, H[0] + 20, 300, 10), skin, 0);
  // arms
  if (s.mode === "wag") {
    armTo(p, [210, 330], [128, 450], [210, 500], "fist", skin, DRESS, 34, false); // hand on hip
    // the WAG: the forearm swings toward the lens, the hand drawn BIG (foreshortened), forefinger up, 3 drawings
    const wx = [-40, 0, 40][s.wag], wr: P2 = [505 + wx * 0.4, 470];
    limb(p, [[392, 330], [490, 430], wr], skin, 34, 5); limb(p, [[392, 330], [490, 430]], DRESS, 52, 5);
    local(p, wr[0], wr[1], wx * 0.009, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "point", skin, true)), 0.78);
    for (let i = 0; i < 2; i++) p.arc(wr[0], wr[1] - 290, 60 + i * 22, 26 + i * 8, 200 + wx * 0.3, 340 + wx * 0.3, 5, rgba(WHITE, 0.9));
  } else if (s.mode === "huff") {
    armTo(p, [210, 330], [150, 430], [230, 470], "fist", skin, DRESS, 34, false, 0.3, 1.2);
    armTo(p, [390, 330], [450, 430], [370, 470], "fist", skin, DRESS, 34, true, 0.3, -1.2);
  } else { // hands on hips
    armTo(p, [210, 330], [128, 440], [210, 490], "fist", skin, DRESS, 34, false);
    armTo(p, [390, 330], [472, 440], [390, 490], "fist", skin, DRESS, 34, true);
  }
  // head: victory-roll hair, earrings
  local(p, H[0], H[1], s.mode === "huff" ? -0.18 : 0.06 * ln, () => {
    for (const sd of [-1, 1]) p.dot(sd * 0.98 * a, 0.3 * a, 0.08 * a, "#ffffff");
    headShape(p, 88, a, skin, lt);
    const fe: FaceS = s.mode === "huff" ? { e: "proud" } : { e: "tsk", look: [0, 0] };
    face(p, fe, a, skin, s.mode === "huff" ? 1 : s.lid, { nose: mul(skin, [0.95, 0.8, 0.8]) });
    p.ell(0, 0.47 * a, 0.12 * a, 0.05 * a, "#d8283a", 0); // lipstick
    const hf: P2[] = [...thru([-1.0 * a, 0.25 * a], [-1.02 * a, -0.6 * a], [-0.3 * a, -0.95 * a], 10), ...thru([-0.3 * a, -0.95 * a], [0.6 * a, -1.02 * a], [1.0 * a, 0.25 * a], 10).slice(1), ...thru([1.0 * a, 0.25 * a], [0.8 * a, -0.4 * a], [0.1 * a, -0.55 * a], 8).slice(1), ...thru([0.1 * a, -0.55 * a], [-0.6 * a, -0.5 * a], [-1.0 * a, 0.25 * a], 8).slice(1)];
    p.gradFill(hf, "#8a3a1a", mul("#8a3a1a", SH_HAIR), lt, 0.3); p.poly(hf, null, 5);
    for (const sd of [-1, 1]) { const rx = sd * 0.5 * a; p.ell(rx, -0.95 * a, 0.36 * a, 0.28 * a, "#8a3a1a", 5); p.arc(rx, -0.95 * a, 0.18 * a, 0.14 * a, 0, 320, 4, rgba(INK, 0.45)); }
    p.stroke(thru([-0.6 * a, -0.6 * a], [-0.1 * a, -0.78 * a], [0.4 * a, -0.62 * a], 6), 0.05 * a, rgba(WHITE, 0.4));
  });
  if (s.mode === "huff") p.poly(puffPts(H[0] - 150, H[1] + 40, 40, 26, 6, 9), "#ffffff", 4); // "hmph" puff
  p.ol = olS;
};
void tapered;
