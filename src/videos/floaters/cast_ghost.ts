// OWNER: agent c (cast + fx). THE JELLY GHOSTS (floaters as characters): cute, squiggly clumps of clear jelly fibres, pale
// glassy blue-white with a soft inner glow, a thick ink outline, two big shiny eyes + a tiny mouth (painted "translucent": a
// lighter core glow + a cyan rim + faint fibre strands inside; NOT actually transparent). One silhouette per kind (story
// GhostKind): "squig" (the hero: a curly noodle with a round head, the one from the hook), "knot" (a tangled hairball with
// frizzy loops), "chain" (a wiggly chain of beads), "wisp" (a classic cobweb ghost with trailing wavy tails), "loop" (a
// ring / doughnut). Poses: "drift" (arms = little fibre tendrils floating), "wave" (one arm up, waving: 2 drawings),
// "puppet" (each kind BECOMES its shadow puppet: squig a bunny, knot a heart, chain a monster, wisp a bird, loop a star; seen
// from behind: no face), "watch" (turned to the screen: the back view, no face), "dodge" (squashed, surprised), "smug"
// (the cheeky chase squiggle: half-lids + a smirk), "nyah" (tongue out, waggling), "dance" (arms up), "party" (a party hat,
// conga arms; prop "horn" / "disco"), "photo" (beaming at the lens, arms up).
// drawGhostSil(g, kind, pose, size): the SAME shape as a solid black silhouette in a size x size square that maps the design
// x -200..800, y 0..1000 (so the body centre GHOST_C sits at (0.5, 0.6) of the square). Drawn as seen from the PUPIL side
// (= the camera behind the ghosts): do not mirror it. Only "puppet" changes the shape (every other pose = the drift shape).
// Design units: 600 x 1000 card, body centre (300, 600), soles line 975 (unused: they float).
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, local, glow, ellPts, starPts, thru } from "./cast_kit";
import type { GhostKind } from "./story";

export type GhostPose = "drift" | "wave" | "puppet" | "watch" | "dodge" | "smug" | "nyah" | "dance" | "party" | "photo";
/** plain = 1: the hook's plain floater (no face, no arms, a faint thin outline) */
export type GhostS = { kind: GhostKind; pose: GhostPose; face: number; ph: number; light: number; hat?: number; prop?: "" | "horn" | "disco"; plain?: number; pk?: number };
// (fixA #1/#2) pk (0..1, "watch" pose): the ghost (seen from behind) raises its arms into its HAND-SHADOW pose; the arms
// morph continuously with pk (no snap); its SHADOW on the retina becomes the puppet (bunny / heart / monster / bird / star).
/** the body centre in design units (world: card origin + (975 - GHOST_C[1]) * SU * scale) */
export const GHOST_C: P2 = [300, 600];
export const GHOST_BODY = "#dcf3ff", GHOST_RIM = "#8fcdef", GHOST_FIB = "#6aa8d8";

type Prim = { t: "s"; pts: P2[]; w: number } | { t: "f"; pts: P2[] };
type Shape = { prims: Prim[]; face: P2; fs: number; arms: [P2, P2][]; fibres: P2[][] };

/** Catmull-Rom through the points (smooth noodles) */
const cr = (pts: P2[], n = 8): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const W = (ph: number, k: number, a = 1) => a * Math.sin(ph * Math.PI * 0.5 + k);   // a slow wobble from the quantised phase

/** the drift body of a kind (ph = wobble phase) */
const driftShape = (kind: GhostKind, ph: number): Shape => {
  const w = (k: number, a = 10) => W(ph, k, a);
  switch (kind) {
    case "squig": {
      // a round head on a curly noodle tail that ends in a little curl
      const tail = cr([[300, 520], [330 + w(1), 600], [262 + w(2), 668], [300 + w(3), 742], [372 + w(4), 742], [376, 690], [338 + w(5, 6), 682]], 8);
      return { prims: [{ t: "s", pts: tail, w: 64 }, { t: "f", pts: ellPts(300, 470, 92, 86, 40) }], face: [300, 470], fs: 1, arms: [[[226, 520], [168 + w(6), 566]], [[374, 520], [432 - w(7), 560]]], fibres: [cr([[300, 540], [318, 610], [276, 668], [306, 730]], 6)] };
    }
    case "knot": {
      // a fuzzy hairball: a round puff + frizzy loops sticking out round its edge
      const ball = ellPts(300, 600, 138, 128, 48).map(([x, y], i) => [x + 7 * Math.sin(i * 1.7 + ph), y + 7 * Math.cos(i * 1.3 + ph)] as P2);
      const loops: Prim[] = [];
      for (let i = 0; i < 7; i++) {
        const a = -2.6 + i * 0.86, cx = 300 + Math.cos(a) * 140, cy = 600 + Math.sin(a) * 130, r = 34 + 6 * (i % 3), lp = ellPts(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18, r, r * 0.8, 20, a + w(i, 0.2));
        loops.push({ t: "s", pts: [...lp, lp[0]], w: 22 });
      }
      const fib: P2[][] = [];
      for (let i = 0; i < 4; i++) fib.push(cr([[200 + i * 10, 560 + i * 24], [280, 520 + i * 30], [350, 640 - i * 20], [400 - i * 8, 600 + i * 16]], 6));
      return { prims: [...loops, { t: "f", pts: ball }], face: [300, 590], fs: 1.05, arms: [[[170, 640], [118 + w(3), 690]], [[430, 640], [482 - w(4), 690]]], fibres: fib };
    }
    case "chain": {
      // a wiggly chain of beads: the head bead on top, getting smaller down the chain
      const B: [number, number, number][] = [[300, 470, 84], [348 + w(1), 568, 58], [312 + w(2), 646, 52], [258 + w(3), 712, 46], [282 + w(4), 776, 40], [340 + w(5), 806, 34]];
      const string = cr(B.map(([x, y]) => [x, y] as P2), 6);
      return { prims: [{ t: "s", pts: string, w: 26 }, ...B.map(([x, y, r]) => ({ t: "f" as const, pts: ellPts(x, y, r, r * 0.94, 32) }))], face: [300, 470], fs: 0.95, arms: [[[222, 500], [170 + w(6), 548]], [[378, 500], [430 - w(7), 548]]], fibres: [] };
    }
    case "wisp": {
      // a classic cobweb ghost: a dome head, a body flaring into four wavy tails
      const body: P2[] = [];
      for (let i = 0; i <= 20; i++) { const a = Math.PI + (i / 20) * Math.PI; body.push([300 + Math.cos(a) * 130, 520 + Math.sin(a) * 120]); }
      body.push([440, 600], [452 + w(1, 14), 700]);
      for (let k = 0; k < 4; k++) {
        const x0 = 452 - (k + 0.5) * 76, x1 = 452 - (k + 1) * 76, dip = 790 + (k % 2 ? 30 : 0) + w(k + 2, 16);
        body.push([x0 + 10 + w(k, 8), dip], [x1 + w(k + 3, 10), 712 + w(k + 5, 10)]);
      }
      body.push([160, 600]);
      const sm = cr([...body, body[0]], 5);
      return { prims: [{ t: "f", pts: sm }], face: [300, 530], fs: 1.05, arms: [[[178, 600], [116 + w(3), 640]], [[422, 600], [484 - w(4), 640]]], fibres: [cr([[220, 560], [290, 620], [250, 700], [300, 760]], 6), cr([[360, 540], [330, 640], [380, 720]], 6)] };
    }
    case "loop": default: {
      // a ring: a fat jelly doughnut, the face on its top
      const ring = ellPts(300, 610, 128 + w(1, 6), 120 - w(1, 6), 48);
      return { prims: [{ t: "s", pts: [...ring, ring[0], ring[1]], w: 92 }], face: [300, 500], fs: 0.9, arms: [[[186, 640], [122 + w(2), 690]], [[414, 640], [478 - w(3), 690]]], fibres: [cr([[230, 560], [250, 520], [300, 506], [352, 520], [372, 560]], 6)] };
    }
  }
};

/** the SHADOW-PUPPET shape each kind turns into (filled; centred on GHOST_C; these read in silhouette on the retina) */
const puppetShape = (kind: GhostKind, ph: number): Shape => {
  const w = (k: number, a = 6) => W(ph, k, a);
  switch (kind) {
    case "squig": { // a BUNNY: a round head, two tall ears (one flopped), a muzzle + a paw
      const head = ellPts(300, 650, 130, 118, 40);
      const earL = ellPts(236, 430, 44, 140, 30, -0.2 + w(1, 0.04)), earR = ellPts(376, 446, 44, 136, 30, 0.42 + w(2, 0.06));
      return { prims: [{ t: "f", pts: earL }, { t: "f", pts: earR }, { t: "f", pts: head }, { t: "f", pts: ellPts(300, 790, 70, 40, 20) }, { t: "f", pts: ellPts(424, 672, 26, 22, 14) }], face: [300, 650], fs: 1, arms: [], fibres: [] };
    }
    case "knot": { // a HEART
      const pts: P2[] = [];
      for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); pts.push([300 + x * 12.5 * (1 + w(1, 0.02)), 590 - y * 12.5]); }
      return { prims: [{ t: "f", pts }], face: [300, 600], fs: 1, arms: [], fibres: [] };
    }
    case "chain": { // a MONSTER: a big body, two horns, raised claws (the silhouette adds a jagged open jaw)
      const body = ellPts(300, 640, 150, 150, 40);
      const horns: Prim[] = [-1, 1].map((s) => ({ t: "f" as const, pts: [[300 + s * 80, 520], [300 + s * 150, 380 + w(1, 4)], [300 + s * 120, 540]] as P2[] }));
      const claws: Prim[] = [-1, 1].map((s) => ({ t: "s" as const, pts: [[300 + s * 130, 600], [300 + s * 210, 520 + w(2, 8)], [300 + s * 232, 460]] as P2[], w: 44 }));
      const tips: Prim[] = [];
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) tips.push({ t: "f", pts: [[300 + s * (200 + k * 18), 470 - k * 4], [300 + s * (212 + k * 22), 412 - k * 8], [300 + s * (236 + k * 12), 470]] });
      return { prims: [...horns, ...claws, ...tips, { t: "f", pts: body }], face: [300, 610], fs: 1, arms: [], fibres: [] };
    }
    case "wisp": { // a BIRD in flight: a body, two big wings up in a V, a head + beak, a forked tail
      const flap = w(1, 18);
      const wingL: P2[] = cr([[290, 600], [220, 540], [140, 470 - flap], [70, 420 - flap], [130, 520], [200, 590], [280, 640]], 5);
      const wingR: P2[] = cr([[310, 600], [380, 540], [460, 470 - flap], [530, 420 - flap], [470, 520], [400, 590], [320, 640]], 5);
      return { prims: [{ t: "f", pts: wingL }, { t: "f", pts: wingR }, { t: "f", pts: ellPts(300, 630, 96, 62, 30) }, { t: "f", pts: ellPts(388, 594, 44, 40, 20) },
        { t: "f", pts: [[424, 584], [478, 600], [426, 612]] }, { t: "f", pts: [[212, 630], [150, 600], [176, 640], [146, 676], [214, 656]] }], face: [300, 630], fs: 1, arms: [], fibres: [] };
    }
    case "loop": default: // a STAR
      return { prims: [{ t: "f", pts: starPts(300, 610, 210, 5, 0.46, -Math.PI / 2 + w(1, 0.05)) }], face: [300, 620], fs: 1, arms: [], fibres: [] };
  }
};

const shapeOf = (kind: GhostKind, pose: GhostPose, ph: number) => (pose === "puppet" ? puppetShape(kind, ph) : driftShape(kind, ph));

/** the arm tendrils for a pose (shoulder -> elbow -> hand), two drawings where they move */
const armsFor = (sh: Shape, pose: GhostPose, ph: number): [P2, P2, P2][] => {
  const a = Math.floor(ph) % 2 ? 1 : -1;
  return sh.arms.map(([s, h], i) => {
    const sd = i === 0 ? -1 : 1, mid: P2 = [(s[0] + h[0]) / 2, (s[1] + h[1]) / 2 + 14];
    if (pose === "wave" && sd > 0) return [s, [s[0] + 70, s[1] - 60], [s[0] + 80 + 22 * a, s[1] - 170]];
    if (pose === "dance" || pose === "photo") return [s, [s[0] + sd * 70, s[1] - 70], [s[0] + sd * (84 + 14 * a * sd), s[1] - 170 + 10 * a]];
    if (pose === "party") return [s, [s[0] + sd * 60, s[1] + 10], [s[0] + sd * 96, s[1] - 50 + 16 * a * sd]];
    if (pose === "nyah") return [s, [s[0] + sd * 44, s[1] - 60], [s[0] + sd * 34, s[1] - 112 + 12 * a]];   // hands waggling by its head
    if (pose === "dodge") return [s, [s[0] + sd * 60, s[1] - 40], [s[0] + sd * 110, s[1] - 90]];
    return [s, mid, h];
  });
};
/** (fixA) the hand-shadow arm pose of each kind (elbow, hand) relative to the head centre F, side sd */
const puppetArm = (kind: GhostKind, F: P2, sd: number, ph: number): [P2, P2] => {
  const a = Math.floor(ph) % 2 ? 1 : -1;
  switch (kind) {
    case "squig": return [[F[0] + sd * 74, F[1] - 70], [F[0] + sd * 44, F[1] - 190 + 8 * a * sd]];        // two tall "ears"
    case "knot": return [[F[0] + sd * 160, F[1] - 120], [F[0] + sd * 14, F[1] - 168]];                    // arms arched over its head
    case "chain": return [[F[0] + sd * 150, F[1] - 30], [F[0] + sd * 178, F[1] - 150 + 10 * a]];           // claws up, "rawr"
    case "wisp": return [[F[0] + sd * 120, F[1] + 10 - 16 * a], [F[0] + sd * 226, F[1] - 40 - 34 * a]];    // wings flapping
    case "loop": default: return [[F[0] + sd * 110, F[1] - 80], [F[0] + sd * 196, F[1] - 176]];          // star-jump
  }
};
const lerp2 = (a: P2, b: P2, u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

const drawPrims = (p: Pen, prims: Prim[], col: string, grow: number) => {
  const g = p.g;
  for (const pr of prims) {
    if (pr.t === "s") p.stroke(pr.pts, pr.w + 2 * grow, col);
    else { p.path(pr.pts, true); g.fillStyle = col; g.fill(); if (grow > 0) { g.lineWidth = 2 * grow; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); } }
  }
};

/** a party hat (a striped cone + a pompom) on the head at (x, y), size s */
const partyHat = (p: Pen, x: number, y: number, s: number, ph: number) => local(p, x, y, -0.22 + 0.06 * (Math.floor(ph) % 2), () => {
  const cone: P2[] = [[-50 * s, 0], [0, -140 * s], [50 * s, 0]];
  p.poly(cone, "#ff4f8a", 6);
  p.clip(cone, () => { for (let i = 0; i < 4; i++) p.stroke([[-60 * s, -14 * s - i * 34 * s], [60 * s, -30 * s - i * 34 * s]], 13 * s, i % 2 ? "#ffe14a" : "#4ad8ff"); });
  p.poly(cone, null, 6);
  p.ell(0, -144 * s, 20 * s, 20 * s, "#ffe14a", 5);
});
/** a party horn (a striped blower unrolling from the mouth: 2 drawings) */
const horn = (p: Pen, x: number, y: number, ph: number) => {
  const out = Math.floor(ph) % 2 ? 1 : 0.55, L = 150 * out;
  const tube: P2[] = [[x, y - 12], [x + L, y - 18], [x + L, y + 18], [x, y + 12]];
  p.poly(tube, "#ffd23a", 5);
  p.clip(tube, () => { for (let i = 0; i < 6; i++) p.stroke([[x + 10 + i * 26, y - 20], [x + 22 + i * 26, y + 20]], 9, "#ff4f8a"); });
  p.poly(tube, null, 5);
  if (out < 1) p.ell(x + L, y + 2, 16, 18, "#ffd23a", 5, 270, 450);
  else { p.ell(x + L + 14, y, 16, 22, "#ffd23a", 5); for (let i = 0; i < 3; i++) p.stroke([[x + L + 40, y - 30 + i * 30], [x + L + 64, y - 42 + i * 42]], 6, INK); }
};
/** a little disco ball held up high (sparkle stars flicking between 2 drawings) */
const disco = (p: Pen, x: number, y: number, ph: number) => {
  p.stroke([[x, y + 70], [x, y + 30]], 6, INK);
  p.ell(x, y, 40, 40, "#cfd8ea", 5);
  p.clip(ellPts(x, y, 40, 40, 30), () => { for (let i = -3; i <= 3; i++) { p.stroke([[x - 50, y + i * 13], [x + 50, y + i * 13]], 3, "#7a88a8"); p.stroke([[x + i * 13, y - 50], [x + i * 13, y + 50]], 3, "#7a88a8"); } glow(p, x - 12, y - 14, 22, "#ffffff", 0.9); });
  p.ell(x, y, 40, 40, null, 5);
  const k = Math.floor(ph) % 2;
  p.poly(starPts(x + (k ? 40 : -36), y - (k ? 44 : 30), 26, 4, 0.25), "#fff27a", 4);
  p.poly(starPts(x + (k ? -44 : 46), y + (k ? 18 : 10), 16, 4, 0.25), WHITE, 3);
};

/** the face (eyes + mouth), centred on F, size s */
const ghostFace = (p: Pen, F: P2, s: number, pose: GhostPose, ph: number) => {
  const [x, y] = F, ex = 36 * s, ey = y - 6 * s, k = Math.floor(ph) % 2;
  for (const sd of [-1, 1]) glow(p, x + sd * 58 * s, y + 26 * s, 26 * s, "#ff8ab0", 0.55);
  for (const sd of [-1, 1]) {
    const cx = x + sd * ex;
    if (pose === "photo") { p.arc(cx, ey + 6 * s, 18 * s, 15 * s, 200, 340, 9 * s); continue; }   // happy squeezed eyes
    if (pose === "smug") {   // half-lidded, cheeky
      p.ell(cx, ey, 21 * s, 26 * s, INK, 0);
      p.dot(cx - 6 * s, ey + 6 * s, 7 * s, WHITE);
      p.poly([[cx - 26 * s, ey - 32 * s], [cx + 26 * s, ey - 32 * s], [cx + 26 * s, ey - 2 * s + sd * 6 * s], [cx - 26 * s, ey - 2 * s - sd * 6 * s]], GHOST_BODY, 0);
      p.stroke([[cx - 24 * s, ey - 2 * s - sd * 6 * s], [cx + 24 * s, ey - 2 * s + sd * 6 * s]], 7 * s);
      continue;
    }
    if (pose === "nyah") { p.stroke([[cx - 14 * s * sd, ey - 14 * s], [cx + 12 * s * sd, ey], [cx - 14 * s * sd, ey + 14 * s]], 8 * s); continue; }   // > < squeezed
    const big = pose === "dodge" ? 1.15 : 1;
    p.ell(cx, ey, 22 * s * big, 28 * s * big, INK, 0);
    p.ell(cx - 7 * s, ey - 10 * s, 9 * s, 10 * s, WHITE, 0);
    p.dot(cx + 8 * s, ey + 10 * s, 4.5 * s, WHITE);
  }
  const my = y + 40 * s;
  switch (pose) {
    case "wave": case "dance": case "photo": case "party":   // a happy open "D" mouth + a tongue
      p.ell(x, my - 4 * s, 22 * s, 18 * s, "#5a1424", 0, 0, 180);
      p.ell(x, my + 6 * s, 10 * s, 6 * s, "#ff6f86", 0);
      p.ell(x, my - 4 * s, 22 * s, 18 * s, null, 5 * s, 0, 180);
      break;
    case "dodge": p.ell(x, my, 11 * s, 14 * s, "#5a1424", 5 * s); break;
    case "smug": p.stroke(thru([x - 20 * s, my - 2 * s], [x + 4 * s, my + 6 * s], [x + 24 * s, my - 10 * s], 8), 6 * s); break;
    case "nyah":
      p.ell(x, my - 2 * s, 18 * s, 10 * s, "#5a1424", 5 * s, 0, 180);
      p.ell(x + 2 * s, my + 16 * s + (k ? 4 * s : 0), 13 * s, 18 * s, "#ff6f86", 5 * s);
      p.stroke([[x + 2 * s, my + 6 * s], [x + 2 * s, my + 24 * s]], 3 * s, "#c83a5a");
      break;
    default: p.arc(x, my - 8 * s, 16 * s, 12 * s, 20, 160, 6 * s); break;
  }
};

const allPrims = (sh: Shape, arms: [P2, P2, P2][]): Prim[] => [
  ...arms.map((a) => ({ t: "s" as const, pts: cr(a, 6), w: 20 })),
  ...arms.map((a) => ({ t: "f" as const, pts: ellPts(a[2][0], a[2][1], 16, 16, 16) })),
  ...sh.prims,
];

/** THE JELLY GHOST card drawing (design units, body centre GHOST_C) */
export const drawGhost = (p: Pen, s: GhostS) => {
  const plain = (s.plain ?? 0) > 0.5;   // the hook's plain floater: no face, no arms
  const sh = shapeOf(s.kind, s.pose, s.ph), g = p.g, pk = s.pose === "watch" ? Math.max(0, Math.min(1, s.pk ?? 0)) : 0;
  let arms = plain ? [] : armsFor(sh, s.pose, s.ph);
  if (pk > 0) { const u = pk * pk * (3 - 2 * pk); arms = arms.map((A, i) => { const [e, h] = puppetArm(s.kind, sh.face, i === 0 ? -1 : 1, s.ph); return [A[0], lerp2(A[1], e, u), lerp2(A[2], h, u)] as [P2, P2, P2]; }); }
  const all = allPrims(sh, arms);
  // 1) the rim colour, 2) the body inset, 3) the core glow + fibres + a glassy highlight (only over the body), 4) the ink
  // outline UNDER everything (destination-over: one merged outline round the whole silhouette)
  drawPrims(p, all, GHOST_RIM, 0);
  for (const pr of all) {
    if (pr.t === "s") p.stroke(pr.pts, Math.max(4, pr.w - 16), GHOST_BODY);
    else {
      let cx = 0, cy = 0; for (const [x, y] of pr.pts) { cx += x; cy += y; } cx /= pr.pts.length; cy /= pr.pts.length;
      p.path(pr.pts.map(([x, y]) => [cx + (x - cx) * 0.88, cy + (y - cy) * 0.88] as P2), true); g.fillStyle = GHOST_BODY; g.fill();
    }
  }
  g.save(); g.globalCompositeOperation = "source-atop";
  const [fx, fy] = s.pose === "puppet" ? GHOST_C : sh.face;
  const gr = g.createRadialGradient(fx, fy + 50, 10, fx, fy + 50, 240);
  gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.45, "rgba(244,253,255,0.55)"); gr.addColorStop(1, "rgba(150,210,245,0)");
  g.fillStyle = gr; g.fillRect(-200, 0, 1000, 1000);
  for (const fb of sh.fibres) p.stroke(fb, 5, rgba(GHOST_FIB, 0.22));
  p.stroke(thru([fx - 70 * sh.fs, fy - 6], [fx - 58 * sh.fs, fy - 54 * sh.fs], [fx - 20 * sh.fs, fy - 72 * sh.fs], 8), 11, rgba(WHITE, 0.95));
  g.globalCompositeOperation = "destination-over";
  drawPrims(p, all, plain ? rgba(INK, 0.62) : INK, plain ? 6 : 8);
  g.restore();
  if (plain) return;
  if (s.hat) partyHat(p, sh.face[0] + 22, sh.face[1] - 64 * sh.fs, 0.9, s.ph);
  if (s.pose === "watch") backCue(p, sh, s.kind, s.ph, pk);
  const show = s.face > 0.5 && s.pose !== "watch" && s.pose !== "puppet";
  if (show) ghostFace(p, sh.face, sh.fs, s.pose, s.ph);
  if (s.prop === "horn" && show) horn(p, sh.face[0] + 22, sh.face[1] + 40 * sh.fs, s.ph);
  if (s.prop === "disco" && arms[1]) disco(p, arms[1][2][0], arms[1][2][1] - 60, s.ph);
};

/** (fixA #14) the BACK of a ghost watching the screen: a little cowlick curl on its crown + a soft shade on the back of its
 *  head (no face); the hero squig hugs a striped popcorn tub until the puppets start */
const backCue = (p: Pen, sh: Shape, kind: GhostKind, ph: number, pk: number) => {
  const [x, y] = sh.face, top = y - 84 * sh.fs, k = Math.floor(ph) % 2;
  p.stroke(thru([x - 6, top + 6], [x + 10, top - 34], [x + 34, top - 22], 8), 9, INK);
  p.stroke(thru([x + 30, top - 22], [x + 22, top - 6], [x + 12, top - 16], 6), 8, INK);
  for (const sd of [-1, 1]) p.stroke(thru([x + sd * 40, y + 30], [x + sd * 58, y + 4], [x + sd * 52, y - 26], 6), 6, rgba(GHOST_FIB, 0.45));
  if (kind === "squig" && pk < 0.35) {
    const bx = x + 96, by = y + 130 + (k ? 4 : 0), tub: P2[] = [[bx - 44, by - 50], [bx + 44, by - 50], [bx + 32, by + 50], [bx - 32, by + 50]];
    for (let i = 0; i < 6; i++) p.ell(bx - 36 + i * 15, by - 56 - 10 * (i % 2), 17, 15, "#fff6d8", 5);
    p.poly(tub, "#ffffff", 6);
    p.clip(tub, () => { for (let i = 0; i < 3; i++) p.stroke([[bx - 30 + i * 30, by - 60], [bx - 22 + i * 24, by + 60]], 12, "#ff4f6a"); });
    p.poly(tub, null, 6);
  }
};

/** the ghost's solid black SILHOUETTE (sets' retina shadow atlas): see the header for the square mapping */
export const drawGhostSil = (g: CanvasRenderingContext2D, kind: GhostKind, pose: GhostPose, size: number) => {
  const k = size / 1000, puppet = pose === "puppet", sh = shapeOf(kind, puppet ? "puppet" : "drift", 0);
  g.save(); g.scale(k, k); g.translate(200, 0);
  const p = new Pen(g);
  drawPrims(p, allPrims(sh, puppet ? [] : armsFor(sh, "drift", 0)), "#000", 6);
  // holes the light shines through: the monster's jagged open jaw + eyes, the bunny's eye, the bird's eye
  g.globalCompositeOperation = "destination-out";
  if (puppet && kind === "chain") {
    p.poly([[200, 660], [230, 700], [255, 668], [280, 706], [305, 668], [330, 706], [355, 668], [380, 700], [405, 660], [380, 740], [220, 740]], "#000", 0);
    p.poly([[236, 580], [280, 600], [240, 614]], "#000", 0); p.poly([[364, 580], [320, 600], [360, 614]], "#000", 0);
  }
  if (puppet && kind === "squig") p.ell(352, 612, 15, 17, "#000", 0);
  if (puppet && kind === "wisp") p.ell(398, 586, 9, 9, "#000", 0);
  g.restore();
};
