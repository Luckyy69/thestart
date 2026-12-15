// OWNER: cast. THE BUS FOLK + THE COURIER for "Catch This Yawn": one parametric bean-person drawing (design space 600 x 1000,
// centre x 300, soles y 975; SEATED: the seat line y FOLK_SEAT_Y, shins hanging to the floor) with a hair style, an outfit,
// accessories and a held prop per character, the kit faces + the shared YAWN face (cast_yawn.ts).
//   MOM (curly bun, round glasses, mustard cardigan, a tote, a paperback) | THE FRIEND (a kid: backwards cap, freckles, a
//   handheld game) | A (student: long hair, headphones round her neck) | B (sleepy office worker: side parting, a tie) |
//   C (a big guy in a hi-vis vest: his ear PERKS) | D (an old gentleman: bald + white tufts, a moustache, specs, the "YAWN"
//   newspaper) | extras: GRANNY (asleep, knitting), a SUIT, a KID (toy dinosaur), a PLANT LADY | THE COURIER (standing: brown
//   cap + uniform, no logo, a plain parcel "THIS WAY UP").
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, SH_SKIN, SH_HAIR, SH_CLOTH, HAND_WRIST, drawHand, HandK, FaceS, face, puffPts, ellPts, letter, rnd, glow, cl01 } from "./cast_kit";
import { yawnFace, yawnHeadPts } from "./cast_yawn";

export const FOLK_SEAT_Y = 760;
export type HairK = "bun" | "cap" | "part" | "long" | "buzz" | "bald" | "granny" | "courier" | "kid" | "bob";
export type FolkDef = {
  seed: number; skin: string; hair: HairK; hairCol: string; top: string; bottom: string; shoe: string;
  /** head half-width (units) */ a: number; /** torso width */ build: number; /** seated head centre y (units) */ hy: number;
  glasses?: "round" | "specs"; tie?: string; /** a long white LAB COAT over the top */ coat?: string; /** a gold wedding ring on both hands */ ring?: boolean; vest?: boolean; headphones?: string; freckles?: boolean; moustache?: string; cardigan?: string; capCol?: string; collar?: string;
};
export type FolkProp = "" | "book" | "game" | "paper" | "knit" | "dino" | "plant" | "parcel" | "tote";
export type FolkArms = "hold" | "lap" | "stretch" | "stretch1" | "stretch1r" | "shrug" | "fold" | "lower";
export type FolkS = {
  d: FolkDef; seated: boolean; prop: FolkProp; arms: FolkArms; face: FaceS; yawn: number; ph: number; lid: number; light: number;
  /** 3/4 head turn (-1..1 toward screen +-x) */ shift: number; tilt: number; /** 0..1 the peak's suction: hair blown toward +x */ suck: number;
  /** 0..1 the ear nearest the sound perks up */ perk: number; capOff?: boolean;
  /** (deja) standing WALK: the stride phase 0..1 (one full cycle = two steps) + its amount 0..1 (0 = standing still) */ stride?: number; strideK?: number;
  /** (hangry) custom arms + held things: replaces the arm/prop block (drawn after the torso, before the head) */ armsFn?: (p: Pen, k: FolkArmK) => void;
  /** (hangry) drawn after the head (things held IN FRONT of the chin: never over the eyes) */ frontFn?: (p: Pen, k: FolkArmK) => void;
  /** (hangry) an angry red flush over the face 0..1 */ flush?: number; /** (hangry) puffed chewing cheeks 0..1 */ cheeks?: number; /** 0..1 how high the newspaper is held */ paperUp?: number; /** 0..1 the headline glows (reading) */ glow?: number;
};

/** (hangry) what a custom arms hook gets: the shoulders, the head centre, the head half-width, the torso centre, the lap line,
 *  the skin + sleeve colours, the 2-drawing phase, and `arm` (shoulder, elbow, wrist, hand, mirror, extra twist) */
export type FolkArmK = { SR: P2; SL: P2; H: P2; a: number; tc: P2; lapY: number; sk: string; sl: string; ph: number; ring: boolean;
  arm: (sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra?: number) => void };
// ---------------- the cast's designs ----------------
export const MOM_D: FolkDef = { seed: 41, skin: "#ffd6bc", hair: "bun", hairCol: "#8a4a2a", top: "#f2b632", bottom: "#5a5f8a", shoe: "#7a3a2a", a: 98, build: 1.0, hy: 330, glasses: "round", cardigan: "#f2b632", collar: "#fff4e6" };
export const FRIEND_D: FolkDef = { seed: 57, skin: "#f3c9a4", hair: "cap", hairCol: "#d8843a", top: "#3aa8e8", bottom: "#3a4a6a", shoe: "#ff5a4a", a: 104, build: 0.82, hy: 385, freckles: true, capCol: "#e8402a" };
export const COMM_D: Record<"A" | "B" | "C" | "D", FolkDef> = {
  A: { seed: 63, skin: "#e9b48c", hair: "long", hairCol: "#2a1c2a", top: "#9a6ad8", bottom: "#3a3a4a", shoe: WHITE, a: 96, build: 0.92, hy: 335, headphones: "#ff6aa0" },
  B: { seed: 71, skin: "#ffdcc4", hair: "part", hairCol: "#3a2a1a", top: "#e8eef8", bottom: "#3a3e52", shoe: INK, a: 100, build: 1.0, hy: 330, tie: "#3a6ae8", collar: "#ffffff" },
  C: { seed: 77, skin: "#c98a5e", hair: "buzz", hairCol: "#2a1a12", top: "#4a5a6a", bottom: "#4a4a3a", shoe: "#6a4a2a", a: 106, build: 1.3, hy: 325, vest: true },
  D: { seed: 83, skin: "#ffe0cc", hair: "bald", hairCol: "#f4f4f8", top: "#7a5a3a", bottom: "#4a4038", shoe: "#3a2a1a", a: 98, build: 1.0, hy: 335, glasses: "specs", moustache: "#f4f4f8", cardigan: "#8a6a4a", collar: "#f4f0e0" },
};
export const EXTRA_D: FolkDef[] = [
  { seed: 91, skin: "#f6d0b6", hair: "part", hairCol: "#1a1a22", top: "#3a3e5a", bottom: "#2a2e42", shoe: INK, a: 98, build: 1.0, hy: 330, tie: "#e8402a", collar: "#ffffff" }, // the suit
  { seed: 95, skin: "#ffe0c8", hair: "kid", hairCol: "#f2c84a", top: "#5ad08a", bottom: "#3a5a9a", shoe: "#ff8a2a", a: 100, build: 0.8, hy: 400 }, // the kid (dino)
  { seed: 99, skin: "#b8784e", hair: "bob", hairCol: "#3a1a2a", top: "#ff7a8a", bottom: "#5a3a6a", shoe: "#3a2a1a", a: 96, build: 0.95, hy: 335 }, // the plant lady
  { seed: 103, skin: "#ffe4d4", hair: "granny", hairCol: "#e4e4ee", top: "#b46ad0", bottom: "#5a4a6a", shoe: "#5a3a3a", a: 96, build: 1.0, hy: 345, glasses: "round", cardigan: "#b46ad0", collar: "#f4f0f4" }, // granny (knitting)
];
export const EXTRA_PROP: FolkProp[] = ["", "dino", "plant", "knit"];
export const COURIER_D: FolkDef = { seed: 111, skin: "#e6b08a", hair: "courier", hairCol: "#3a2414", top: "#8a5a2e", bottom: "#6a4422", shoe: "#2a1a10", a: 100, build: 1.05, hy: 300, capCol: "#7a4a22", collar: "#a06a38" };

// ---------------- pieces ----------------
/** the elbow of a 2-segment arm reaching shoulder -> wrist (bend side sd = +-1); also returns the (clamped) wrist */
const ik = (sh: P2, wr: P2, l1: number, l2: number, sd: number): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
const SH = (c: string) => mul(c, SH_CLOTH);
export const farm = (p: Pen, skin: string, sl: string, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.38, w = 30, ring = false) => {
  limb(p, [sh, el, wr], skin, w, 5);
  limb(p, [sh, el, mixP(el, wr, 0.55)], sl, w + 12, 5);
  const an = hand === "thumb" ? Math.PI / 2 + extra : Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => {
    drawHand(p, hand, skin, mirror);
    // (hangry) the wedding ring: a gold band + a glint on the ring finger's base
    if (ring) { const x = (mirror ? -1 : 1) * 16; p.poly(rrect(x - 19, -58, x + 19, -40, 8), "#ffc83a", 4.5); p.stroke([[x - 10, -53], [x + 2, -53]], 4, "rgba(255,255,255,0.9)"); }
  }), hk);
};
const fear = (p: Pen, sd: number, a: number, skin: string, perk = 0) => local(p, sd * 0.98 * a, 0.06 * a - 0.18 * a * perk, sd * 0.5 * perk, () => {
  const k = 1 + 0.45 * perk;
  p.ell(0, 0, 0.17 * a * k, 0.24 * a * k, skin, 4.5);
  p.arc(0, 0, 0.08 * a * k, 0.13 * a * k, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
});

/** the hair BEHIND the head (bun / long hair / the granny bun) */
const hairBack = (p: Pen, d: FolkDef, a: number, s: FolkS) => {
  const col = d.hairCol, sk = s.suck;
  if (d.hair === "bun") {
    // the curly bun on top: sucked toward +x (stretched sideways) at the peak
    local(p, 0.05 * a + 0.75 * a * sk, -1.02 * a + 0.25 * a * sk, 0.9 * sk, () => { p.poly(puffPts(0, 0, 0.5 * a * (1 + 0.5 * sk), 0.44 * a, 9, d.seed), col, 5); p.arc(0, 0, 0.24 * a, 0.2 * a, 200, 470, 3.5, rgba(INK, 0.4)); });
  } else if (d.hair === "long") {
    const pts: P2[] = [[-1.05 * a, -0.2 * a], [-1.12 * a + 0.3 * a * sk, 0.9 * a], [-0.7 * a, 1.25 * a], [0.7 * a + 0.4 * a * sk, 1.25 * a], [1.12 * a + 0.5 * a * sk, 0.9 * a], [1.05 * a, -0.2 * a], [0, -1.05 * a]];
    p.poly(pts, mul(col, [0.85, 0.85, 0.9]), 5);
  } else if (d.hair === "granny") {
    local(p, 0, -1.0 * a, 0, () => { p.poly(puffPts(0, 0, 0.36 * a, 0.3 * a, 8, d.seed), col, 4.5); p.stroke([[-0.4 * a, -0.2 * a], [0.3 * a, 0.1 * a]], 5, "#ffcf3a"); });
  } else if (d.hair === "bob") {
    p.poly([[-1.1 * a, -0.2 * a], [-1.12 * a, 0.62 * a], [-0.7 * a, 0.7 * a], [0.7 * a, 0.7 * a], [1.12 * a + 0.3 * a * sk, 0.62 * a], [1.1 * a, -0.2 * a], [0, -1.05 * a]], mul(col, [0.85, 0.85, 0.9]), 5);
  }
};
/** the hair ON the head (fringe / cap / parting) */
const hairFront = (p: Pen, d: FolkDef, a: number, s: FolkS) => {
  const col = d.hairCol, hd = mul(col, SH_HAIR), sk = s.suck, lt = s.light;
  const capPts = (k: number): P2[] => [...thru([-1.02 * a, 0.02 * a], [-0.86 * a, -0.95 * a], [0.05 * a, -1.06 * a], 10), ...thru([0.05 * a, -1.06 * a], [0.88 * a + 0.3 * a * sk, -0.9 * a], [1.03 * a + 0.2 * a * sk, 0.0], 10).slice(1),
    ...thru([1.03 * a, 0], [0.7 * a, -0.5 * a * k], [0.1 * a, -0.56 * a * k], 8).slice(1), ...thru([0.1 * a, -0.56 * a * k], [-0.6 * a, -0.5 * a * k], [-1.02 * a, 0.02 * a], 8).slice(1)];
  switch (d.hair) {
    case "bun": case "long": case "bob": {
      const pts = capPts(1.05);
      p.gradFill(pts, col, hd, lt, 0.3); p.poly(pts, null, 5);
      if (d.hair === "bun") for (let i = 0; i < 6; i++) p.arc((-0.75 + i * 0.3) * a + 0.1 * a * sk, -0.62 * a - 0.18 * a * Math.sin((i / 5) * Math.PI), 0.12 * a, 0.1 * a, 190, 380, 3.4, rgba(INK, 0.45));
      if (sk > 0.2) for (let i = 0; i < 3; i++) p.stroke([[(0.9 + 0.12 * i) * a, (-0.7 + 0.25 * i) * a], [(1.25 + 0.12 * i) * a, (-0.74 + 0.25 * i) * a]], 4, INK);
      break;
    }
    case "part": {
      const pts: P2[] = [...thru([-1.02 * a, 0], [-0.9 * a, -0.95 * a], [0, -1.06 * a], 10), ...thru([0, -1.06 * a], [0.9 * a, -0.95 * a], [1.02 * a, 0], 10).slice(1), [0.9 * a, -0.42 * a], [0.4 * a, -0.62 * a], [-0.3 * a, -0.7 * a], [-0.32 * a, -0.5 * a], [-0.9 * a, -0.4 * a]];
      p.gradFill(pts, col, hd, lt, 0.3); p.poly(pts, null, 5); p.stroke([[-0.3 * a, -0.68 * a], [-0.24 * a, -0.98 * a]], 3.5, rgba(INK, 0.5));
      break;
    }
    case "buzz": {
      const pts: P2[] = [...thru([-1.0 * a, -0.25 * a], [-0.85 * a, -0.92 * a], [0, -1.02 * a], 10), ...thru([0, -1.02 * a], [0.85 * a, -0.92 * a], [1.0 * a, -0.25 * a], 10).slice(1), ...thru([1.0 * a, -0.25 * a], [0, -0.62 * a], [-1.0 * a, -0.25 * a], 10).slice(1)];
      p.poly(pts, rgba(col, 0.85), 0); p.clip(pts, () => { for (let k = 0; k < 40; k++) p.dot((-0.9 + 1.8 * rnd(d.seed, k)) * a, (-0.95 + 0.6 * rnd(d.seed, k + 50)) * a, 2.2, rgba(INK, 0.4)); }); p.poly(pts, null, 4);
      break;
    }
    case "bald": {
      for (const sd of [-1, 1]) p.poly(puffPts(sd * 0.92 * a, -0.25 * a, 0.2 * a, 0.3 * a, 6, d.seed + sd), col, 4);
      p.ell(-0.3 * a, -0.72 * a, 0.22 * a, 0.08 * a, rgba(WHITE, 0.5), 0, 0, 360, -20);
      break;
    }
    case "granny": {
      const pts = capPts(0.9); p.gradFill(pts, col, mul(col, [0.85, 0.85, 0.92]), lt, 0.3); p.poly(pts, null, 5);
      for (let i = 0; i < 7; i++) p.arc((-0.8 + i * 0.27) * a, -0.58 * a - 0.2 * a * Math.sin((i / 6) * Math.PI), 0.12 * a, 0.1 * a, 190, 380, 3, rgba(INK, 0.35));
      break;
    }
    case "kid": {
      const pts = capPts(0.95); p.gradFill(pts, col, hd, lt, 0.3); p.poly(pts, null, 5);
      p.poly([[-0.1 * a, -1.02 * a], [-0.2 * a, -1.35 * a], [0.1 * a, -1.05 * a]], col, 4); p.poly([[0.1 * a, -1.04 * a], [0.3 * a, -1.3 * a], [0.3 * a, -1.0 * a]], col, 4);
      break;
    }
    case "cap": {
      // tufts of ginger hair under a BACKWARDS cap (the strap + button at the front, the bill sticking out the back-left)
      for (const sd of [-1, 1]) p.poly([[sd * 1.0 * a, -0.1 * a], [sd * 1.12 * a + 0.2 * a * sk, -0.32 * a], [sd * 0.96 * a, -0.42 * a], [sd * 1.1 * a + 0.2 * a * sk, -0.56 * a], [sd * 0.86 * a, -0.62 * a]], col, 4);
      if (s.capOff) {
        const pts = capPts(0.9); p.gradFill(pts, col, hd, lt, 0.3); p.poly(pts, null, 5);
        for (let i = 0; i < 5; i++) p.poly([[(-0.6 + 0.3 * i) * a, -0.98 * a], [(-0.6 + 0.3 * i) * a + 0.5 * a * sk + 0.08 * a, -1.38 * a], [(-0.45 + 0.3 * i) * a, -0.96 * a]], col, 4);
        break;
      }
      const cc = d.capCol ?? "#e8402a";
      p.poly([[-1.0 * a, -0.58 * a], [-1.62 * a, -0.62 * a], [-1.6 * a, -0.46 * a], [-0.98 * a, -0.4 * a]], mul(cc, [0.8, 0.8, 0.85]), 4.5); // the bill (backwards: sticking out behind the left ear)
      const cap: P2[] = [...thru([-1.04 * a, -0.38 * a], [-0.9 * a, -1.08 * a], [0, -1.16 * a], 10), ...thru([0, -1.16 * a], [0.9 * a, -1.08 * a], [1.04 * a, -0.38 * a], 10).slice(1), ...thru([1.04 * a, -0.38 * a], [0, -0.5 * a], [-1.04 * a, -0.38 * a], 10).slice(1)];
      p.gradFill(cap, cc, mul(cc, [0.75, 0.72, 0.8]), lt, 0.3); p.poly(cap, null, 5);
      p.poly(rrect(-0.28 * a, -0.62 * a, 0.28 * a, -0.42 * a, 0.08 * a), rgba(INK, 0.5), 3); // the strap gap at the front
      p.dot(0, -1.14 * a, 0.06 * a, mul(cc, [0.7, 0.7, 0.7]));
      break;
    }
    case "courier": {
      // short brown hair + a plain brown peaked cap (no logo)
      for (const sd of [-1, 1]) p.poly([[sd * 1.0 * a, -0.05 * a], [sd * 1.06 * a, -0.4 * a], [sd * 0.86 * a, -0.5 * a]], col, 4);
      const cc = d.capCol ?? "#7a4a22";
      const cap: P2[] = [...thru([-1.04 * a, -0.42 * a], [-0.9 * a, -1.1 * a], [0, -1.16 * a], 10), ...thru([0, -1.16 * a], [0.9 * a, -1.1 * a], [1.04 * a, -0.42 * a], 10).slice(1), ...thru([1.04 * a, -0.42 * a], [0, -0.52 * a], [-1.04 * a, -0.42 * a], 10).slice(1)];
      p.gradFill(cap, cc, mul(cc, [0.72, 0.7, 0.78]), lt, 0.3); p.poly(cap, null, 5);
      p.poly([...thru([-1.05 * a, -0.44 * a], [0, -0.3 * a], [1.05 * a, -0.44 * a], 10), ...thru([1.05 * a, -0.44 * a], [0, -0.1 * a], [-1.05 * a, -0.44 * a], 10).slice(1)], mul(cc, [0.82, 0.8, 0.84]), 4.5);
      p.dot(0, -1.14 * a, 0.06 * a, mul(cc, [0.7, 0.7, 0.7]));
      break;
    }
  }
};

// ---------------- props ----------------
const book = (p: Pen, c: P2, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly([[-96, -60], [0, -48], [0, 62], [-96, 50]], "#3a8a6a", 4.5); p.poly([[96, -60], [0, -48], [0, 62], [96, 50]], "#3a8a6a", 4.5);
  p.poly([[-88, -54], [0, -44], [0, 54], [-88, 44]], "#fffaf0", 3.5); p.poly([[88, -54], [0, -44], [0, 54], [88, 44]], "#fffaf0", 3.5);
  for (let i = 0; i < 5; i++) { p.stroke([[-76, -34 + i * 18], [-14, -26 + i * 18]], 3, rgba(INK, 0.35)); p.stroke([[14, -26 + i * 18], [76, -34 + i * 18]], 3, rgba(INK, 0.35)); }
});
const game = (p: Pen, c: P2, ph: number) => local(p, c[0], c[1], 0, () => {
  p.poly(rrect(-92, -50, 92, 50, 26), "#e8e8f0", 5);
  p.poly(rrect(-48, -34, 48, 30, 6), "#2a3a4a", 4); p.clip(rrect(-48, -34, 48, 30, 6), () => { p.poly(rrect(-40, -26, 40, 22, 4), ph ? "#5ad0ff" : "#7ae08a", 0); p.dot(-12 + (ph ? 8 : 0), 0, 9, "#ffd23a"); });
  p.poly([[-76, -6], [-66, -6], [-66, -16], [-58, -16], [-58, -6], [-48, -6], [-48 + 0, 2], [-58, 2], [-58, 12], [-66, 12], [-66, 2], [-76, 2]], "#3a3a4a", 2);
  p.dot(68, -8, 8, "#ff4a5a"); p.dot(64, 14, 8, "#3a8aff");
});
export const PAPER_W = 240, PAPER_H = 300;
/** D's newspaper (generic, no masthead): "YAWN" headline + "SCIENTISTS BAFFLED" */
export const newspaper = (p: Pen, c: P2, rot = 0, glowK = 0) => local(p, c[0], c[1], rot, () => {
  const w = PAPER_W / 2, h = PAPER_H / 2;
  if (glowK > 0.01) glow(p, 0, -0.3 * h, 1.2 * w, "#fff27a", 0.7 * glowK);
  p.poly([[-w, -h], [w, -h + 6], [w - 4, h], [-w + 4, h - 6]], "#f4f0e2", 5);
  p.stroke([[-w + 16, -h + 26], [w - 16, -h + 30]], 3, rgba(INK, 0.6));
  letter(p, "YAWN", 0, -h + 92, 108, glowK > 0.5 ? "#e8302a" : INK, glowK > 0.5 ? 10 : 0, 0, 2 * w - 26);
  letter(p, "SCIENTISTS BAFFLED", 0, -h + 160, 26, INK, 0, 0, 2 * w - 34);
  p.poly(rrect(-w + 16, -h + 182, -6, h - 22, 4), "#c8d0d8", 2.5);
  for (let i = 0; i < 7; i++) p.stroke([[8, -h + 186 + i * 18], [w - 18, -h + 186 + i * 18]], 3, rgba(INK, 0.3));
  p.stroke([[0, -h + 6], [0, h - 4]], 2, rgba(INK, 0.25));
});
const knit = (p: Pen, c: P2) => local(p, c[0], c[1], 0, () => {
  p.poly(puffPts(0, 10, 70, 40, 8, 5), "#ff8ab8", 4.5); p.arc(0, 10, 40, 20, 180, 360, 3, rgba(INK, 0.4));
  p.stroke([[-90, -50], [30, 30]], 8, INK); p.stroke([[-90, -50], [30, 30]], 4, "#d8d8e0"); p.stroke([[90, -54], [-30, 30]], 8, INK); p.stroke([[90, -54], [-30, 30]], 4, "#d8d8e0");
  p.ell(110, 40, 30, 28, "#ff8ab8", 4.5); p.stroke(thru([84, 40], [40, 60], [10, 40], 8), 3, "#ff8ab8");
});
const dino = (p: Pen, c: P2, rot: number) => local(p, c[0], c[1], rot, () => {
  const body: P2[] = [[-70, 20], [-40, -20], [10, -30], [40, -80], [80, -84], [92, -60], [60, -50], [50, -10], [40, 30], [20, 40], [-20, 34], [-60, 40], [-100, 30]];
  p.poly(body, "#5ad06a", 5); p.dot(76, -68, 6, INK);
  for (let i = 0; i < 4; i++) p.poly([[-40 + i * 22, -20 - i * 3], [-30 + i * 22, -42 - i * 3], [-20 + i * 22, -24 - i * 3]], "#ffd23a", 3);
  p.stroke([[78, -56], [88, -56]], 3);
});
const plant = (p: Pen, c: P2, sk: number) => local(p, c[0], c[1], 0, () => {
  for (let i = 0; i < 5; i++) { const an = -1.0 + i * 0.5 + 0.3 * sk; local(p, 0, -60, an, () => p.poly([[0, 0], [24, -60], [0, -150], [-24, -60]], i % 2 ? "#4ac06a" : "#3aa858", 4)); }
  p.poly([[-70, -60], [70, -60], [54, 60], [-54, 60]], "#d8703a", 5); p.poly(rrect(-78, -72, 78, -50, 6), "#e8884a", 4.5);
});
const parcel = (p: Pen, c: P2, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly([[-120, -70], [120, -70], [120, 76], [-120, 76]], "#c8945a", 5);
  p.poly([[-120, -70], [-96, -92], [140, -92], [120, -70]], "#d8a86a", 5); p.poly([[120, -70], [140, -92], [140, 54], [120, 76]], "#a87440", 5);
  p.poly(rrect(-14, -70, 14, 76, 2), "#e8d098", 2.5);
  for (const x of [-72, 70]) { p.stroke([[x, 40], [x, -24]], 7, INK); p.stroke([[x - 16, -6], [x, -26], [x + 16, -6]], 7, INK); }
  letter(p, "THIS WAY UP", 0, 58, 20, INK, 0, 0, 200);
});
const tote = (p: Pen, c: P2) => local(p, c[0], c[1], 0, () => {
  p.stroke(thru([-40, -60], [0, -130], [40, -60], 8), 9, INK); p.stroke(thru([-40, -60], [0, -130], [40, -60], 8), 5, "#e8d8b8");
  p.poly([[-62, -60], [62, -60], [70, 80], [-70, 80]], "#e8d8b8", 5); p.ell(0, 10, 24, 22, "#ff8a6a", 3); p.ell(0, 10, 10, 9, "#ffd23a", 0);
});

// ---------------- the drawing ----------------
export const drawFolk = (p: Pen, s: FolkS) => {
  const olS = p.ol; p.ol = 5;
  const d = s.d, a = d.a, lt = s.light, ph = s.ph, bw = d.build, y = s.yawn;
  const seated = s.seated, SY = FOLK_SEAT_Y;
  const HY = seated ? d.hy : 300, H: P2 = [300 + (seated ? 0 : 0), HY - 0.06 * a * y];
  const neckY = HY + 0.9 * a, shY = neckY + 52, hipY = seated ? SY - 10 : 640;
  const tilt = s.tilt - 0.08 * y;
  // ---- legs ----
  if (seated) {
    for (const sd of [-1, 1]) {
      const kx = 300 + sd * 70 * bw;
      limb(p, [[kx, SY], [kx + sd * 4, 940]], d.bottom, 56, 5);
      local(p, kx + sd * 8, 958, 0, () => { p.poly([[-40 * sd, 14], [-38 * sd, -16], [10 * sd, -20], [48 * sd, -8], [50 * sd, 14]], d.shoe, 5); });
    }
    p.ell(300, SY - 6, 118 * bw, 42, d.bottom, 5);
    for (const sd of [-1, 1]) p.ell(300 + sd * 70 * bw, SY + 8, 44, 38, d.bottom, 5);
  } else {
    for (const sd of [-1, 1]) {
      // (deja) the walk: the lifted leg bends (knee up + out, foot raised); the other stays planted
      const lift = (s.strideK ?? 0) * Math.max(0, Math.sin((s.stride ?? 0) * Math.PI * 2 + (sd < 0 ? 0 : Math.PI)));
      const fx = 300 + sd * 50 * bw, fy = -46 * lift;
      if (lift > 0.01) limb(p, [[300 + sd * 44 * bw, 640], [300 + sd * (50 * bw + 10 * lift), 800 - 34 * lift], [fx, 940 + fy]], d.bottom, 64, 5);
      else limb(p, [[300 + sd * 44 * bw, 640], [fx, 940]], d.bottom, 64, 5);
      // QA fix: a real sneaker ON the leg's end (heel under the ankle, toe out), mirrored per side (the screen-left one was a sliver)
      p.poly([[fx - sd * 44, 975 + fy], [fx - sd * 42, 932 + fy], [fx + sd * 20, 930 + fy], [fx + sd * 58, 948 + fy], [fx + sd * 64, 975 + fy]], d.shoe, 5);
      p.stroke([[fx - sd * 40, 964 + fy], [fx + sd * 60, 964 + fy]], 3, rgba(INK, 0.35));
    }
    p.ell(300, 640, 106 * bw, 40, d.bottom, 5);
  }
  // ---- torso ----
  const tc: P2 = [300, (shY - 30 + hipY) / 2], RX = 110 * bw, RY = (hipY - shY + 50) / 2;
  const tp = blobPts(tc[0], tc[1], { a: RX, b: RY, nTop: 2.2, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: d.seed }, 60);
  p.gradFill(tp, d.top, SH(d.top), lt, 0.3);
  p.clip(tp, () => {
    if (d.cardigan) { p.poly([[300 - 40, shY - 60], [300 + 40, shY - 60], [300 + 22, hipY], [300 - 22, hipY]], d.collar ?? "#fff4e6", 3.5); for (let k = 0; k < 4; k++) p.dot(300 + 30, shY + k * ((hipY - shY) / 4), 7, "#ffffff"); }
    if (d.vest) {
      p.poly([[300 - RX, shY - 60], [300 - 30, shY - 60], [300 - 30, hipY + 30], [300 - RX, hipY + 30]], "#d8ff3a", 4); p.poly([[300 + 30, shY - 60], [300 + RX, shY - 60], [300 + RX, hipY + 30], [300 + 30, hipY + 30]], "#d8ff3a", 4);
      for (const yy of [tc[1] - 10, tc[1] + 50]) { p.poly(rrect(300 - RX, yy, 300 - 34, yy + 20, 2), "#e8eef4", 2.5); p.poly(rrect(300 + 34, yy, 300 + RX, yy + 20, 2), "#e8eef4", 2.5); }
    }
    if (d.hair === "courier") { p.poly(rrect(300 + 30, tc[1] - 50, 300 + 86, tc[1] + 4, 6), mul(d.top, [0.88, 0.86, 0.86]), 3.5); p.stroke([[300, shY - 30], [300, hipY]], 3, rgba(INK, 0.4)); p.poly(rrect(300 - RX, hipY - 40, 300 + RX, hipY - 18, 2), "#5a3a1a", 3); }
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  if (d.coat) {
    // (hangry) the LAB COAT: two long white front panels over the top (open over the shirt), lapels, a breast pocket with pens
    const cb = seated ? SY + 10 : 830;
    for (const sd of [-1, 1]) {
      const pan: P2[] = [[300 + sd * 22, shY - 34], [300 + sd * (RX + 6), shY - 8], [300 + sd * (RX + 16), cb], [300 + sd * 30, cb + 10], [300 + sd * 26, shY + 90]];
      p.gradFill(pan, d.coat, mul(d.coat, SH_CLOTH), lt, 0.35); p.poly(pan, null, 4.5);
      p.poly([[300 + sd * 22, shY - 34], [300 + sd * 74, shY - 30], [300 + sd * 40, shY + 50]], mul(d.coat, [0.94, 0.95, 0.98]), 4);
    }
    p.poly(rrect(300 + 44, shY + 40, 300 + 92, shY + 96, 5), mul(d.coat, [0.96, 0.96, 0.99]), 3.5);
    for (const [x, c] of [[56, "#3a6ae8"], [68, "#e8302a"], [80, "#2a2a2a"]] as const) p.poly(rrect(300 + x - 3, shY + 22, 300 + x + 3, shY + 50, 2), c, 2);
    for (let k = 0; k < 3; k++) p.dot(300 - 34, shY + 60 + k * 70, 6, "#d8dce6");
  }
  if (d.collar) for (const sd of [-1, 1]) p.poly([[300, neckY + 34], [300 + sd * 44, neckY + 12], [300 + sd * 54, neckY + 46]], d.collar, 3.5);
  if (d.tie) { p.poly([[290, neckY + 36], [310, neckY + 36], [318, neckY + 150], [300, neckY + 176], [282, neckY + 150]], d.tie, 4); p.poly([[288, neckY + 30], [312, neckY + 30], [308, neckY + 48], [292, neckY + 48]], mul(d.tie, [0.8, 0.8, 0.8]), 3.5); }
  // neck
  p.poly(rrect(300 - 0.26 * a, H[1] + 0.6 * a, 300 + 0.26 * a, neckY + 36, 12), d.skin, 4.5);
  if (d.headphones) {
    const hc = d.headphones; p.stroke(thru([300 - 0.7 * a, neckY + 10], [300, neckY + 60], [300 + 0.7 * a, neckY + 10], 10), 16, INK); p.stroke(thru([300 - 0.7 * a, neckY + 10], [300, neckY + 60], [300 + 0.7 * a, neckY + 10], 10), 8, "#3a3a46");
    for (const sd of [-1, 1]) local(p, 300 + sd * 0.72 * a, neckY + 14, sd * 0.4, () => p.poly(rrect(-0.24 * a, -0.28 * a, 0.24 * a, 0.28 * a, 0.14 * a), hc, 5));
  }
  if (s.prop === "tote" || (d.hair === "bun" && seated)) tote(p, [300 - RX - 10, hipY - 40]);
  // ---- arms + props ----
  const SR: P2 = [300 - (RX - 16), shY], SL: P2 = [300 + (RX - 16), shY], sk = d.skin, sl = d.cardigan ?? d.top;
  const lapY = seated ? SY - 40 : 600, j = ph ? 6 : -6;
  const stretchArm = (sd: number) => { const sh = sd < 0 ? SR : SL; farm(p, sk, sl, sh, [sh[0] + sd * 70, H[1] - 0.2 * a], [300 + sd * 0.55 * a, H[1] - 1.55 * a + (sd < 0 ? j : -j) * 0.6], "fist", sd > 0, sd * 0.3); };
  const lapArm = (sd: number) => { const sh = sd < 0 ? SR : SL; farm(p, sk, sl, sh, [sh[0] + sd * 34, (sh[1] + lapY) / 2 + 20], [300 + sd * 60, lapY], "rest", sd > 0, -sd * 1.2); };
  const holdAt = (sd: number, w: P2, hand: HandK = "grip", extra = 0, tuck = true) => { const sh = sd < 0 ? SR : SL; const [el, wr] = tuck && w[1] > sh[1] + 60 ? [[sh[0] + sd * 14, Math.min(w[1] - 20, sh[1] + 140)] as P2, w] : ik(sh, w, 150, 150, -sd); farm(p, sk, sl, sh, el, wr, hand, sd > 0, extra); };
  const arms = s.arms, yawnUp = arms === "stretch", one = arms === "stretch1", oneR = arms === "stretch1r";   // (qa) stretch1r: the screen-RIGHT arm up
  const K: FolkArmK = { SR, SL, H, a, tc, lapY, sk, sl, ph, ring: !!d.ring, arm: (sh, el, wr, hand, mirror, extra = 0) => farm(p, sk, sl, sh, el, wr, hand, mirror, extra, 0.38, 30, !!d.ring) };
  if (s.armsFn) s.armsFn(p, K);
  else {
  switch (s.prop) {
    case "book": { const B: P2 = [300, lapY - 70 + (one ? 20 : 0)]; book(p, B, one ? 0.25 : 0); if (!yawnUp) holdAt(1, [B[0] + 86, B[1] + 20], "grip", -0.6); if (!yawnUp && !one) holdAt(-1, [B[0] - 86, B[1] + 20], "grip", 0.6); break; }
    case "game": { const G: P2 = [300, lapY - 80]; if (!yawnUp) { game(p, G, ph); holdAt(-1, [G[0] - 84, G[1] + 16], "pad", 0.9); if (!one) holdAt(1, [G[0] + 84, G[1] + 16], "pad", -0.9); } else game(p, [300 + 30, lapY + 24], 0); break; }   // (qa) set down flat on his lap during the yawn (it floated at chest height)
    case "knit": knit(p, [300, lapY - 30]); if (!yawnUp && !one) { holdAt(-1, [220, lapY - 50], "grip", 0.6); holdAt(1, [380, lapY - 50], "grip", -0.6); } break;
    case "dino": { const Dp: P2 = one || yawnUp ? [300 + 0.55 * a + 20, H[1] - 1.55 * a] : [380, lapY - 120]; if (!yawnUp) { dino(p, Dp, 0.2); holdAt(1, [Dp[0] - 10, Dp[1] + 30], "grip", -0.4); } break; }
    case "plant": plant(p, [300, lapY - 30], s.suck); break;
    default: break;
  }
  if (s.prop === "paper") {
    const up = s.paperUp ?? 1, rot = 0.05 + (one ? 0.1 : 0), P0: P2 = [306, H[1] + 0.98 * a + PAPER_H / 2 + 6 + (1 - up) * 160];   // (qa) held open in front of his chest, under his chin: the "YAWN" headline reads in full
    const cnr = (x: number, y0: number): P2 => [P0[0] + x * Math.cos(rot) - y0 * Math.sin(rot), P0[1] + x * Math.sin(rot) + y0 * Math.cos(rot)];
    // (qa) the arms first, the paper over them: his hands grip its SIDE edges from behind (no sleeve across the headline)
    holdAt(1, cnr(PAPER_W / 2 + 22, PAPER_H / 2 - 60), "grip", -1.2);
    if (!one && !yawnUp) holdAt(-1, cnr(-PAPER_W / 2 - 22, PAPER_H / 2 - 60), "grip", 1.2);
    newspaper(p, P0, rot, s.glow ?? 0);
  }
  if (s.prop === "parcel" && !s.seated) {
    // the parcel tucked under his left arm (screen right)
    parcel(p, [300 + RX + 6, tc[1] + 10], -0.08);
    farm(p, sk, sl, SL, [SL[0] + 40, tc[1] - 30], [SL[0] + 20, tc[1] + 70], "grip", true, -0.4);
  }
  // the free arms
  const used = (sd: number) => (s.prop === "book" && !yawnUp && (sd > 0 || !one)) || (s.prop === "game" && !yawnUp && (sd < 0 || !one)) || (s.prop === "knit" && !yawnUp && !one)
    || (s.prop === "dino" && !yawnUp && sd > 0) || (s.prop === "paper" && (sd > 0 || (!one && !yawnUp))) || (s.prop === "parcel" && sd > 0);
  for (const sd of [-1, 1]) {
    if (used(sd)) continue;
    if (yawnUp || (one && sd < 0) || (oneR && sd > 0)) stretchArm(sd);
    else if (arms === "shrug") { const sh = sd < 0 ? SR : SL; farm(p, sk, sl, sh, [sh[0] + sd * 70, sh[1] + 70], [sh[0] + sd * 130, sh[1] - 20], "open", sd > 0, sd * 0.4); }
    else if (arms === "fold") holdAt(sd, [300 - sd * 50, tc[1] - 10], "rest", sd * 1.4);
    else lapArm(sd);
  }
  }
  // ---- the head ----
  local(p, H[0], H[1], tilt, () => {
    hairBack(p, d, a, s);
    for (const sd of [-1, 1]) fear(p, sd, a, d.skin, sd < 0 ? s.perk : 0);
    const hp = y > 0.02 ? yawnHeadPts(d.seed, a, y) : blobPts(0, 0, headBlob(d.seed, a, 0));
    if ((s.cheeks ?? 0) > 0.02) for (const sd of [-1, 1]) p.ell(sd * 0.66 * a, 0.42 * a, 0.26 * a * (s.cheeks ?? 0), 0.24 * a * (s.cheeks ?? 0), d.skin, 5);
    p.shadedFill(hp, d.skin, mul(d.skin, SH_SKIN), lt, a, 0.4);
    if ((s.flush ?? 0) > 0.01) p.clip(hp, () => { glow(p, 0, 0.15 * a, 1.25 * a, "#ff2a3a", 0.55 * (s.flush ?? 0)); glow(p, 0, 0.45 * a, 0.8 * a, "#ff1a2a", 0.3 * (s.flush ?? 0)); });
    if ((s.cheeks ?? 0) > 0.02) p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.56 * a, 0.42 * a, 0.3 * a, "#ff7a8a", 0.5 * (s.cheeks ?? 0)); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (d.freckles) for (let k = 0; k < 10; k++) p.dot((k < 5 ? -1 : 1) * (0.42 + 0.22 * rnd(d.seed, k)) * a, (0.12 + 0.16 * rnd(d.seed, k + 9)) * a, 3.2, "#d87a4a");
    if (d.hair === "bald" || d.hair === "buzz") hairFront(p, d, a, s);
    if (y > 0.02) yawnFace(p, a, { open: y, skin: d.skin, ph, shift: s.shift, brow: d.moustache ? "#d8d8e0" : undefined });
    else face(p, { ...s.face, look: s.face.look ?? [s.shift * 0.6, 0] }, a, d.skin, s.lid, { shift: s.shift, browCol: d.moustache ? "#c8c8d4" : undefined });
    if (d.moustache) { const my = 0.3 * a + (y > 0.02 ? -0.05 * a : 0); for (const sd of [-1, 1]) p.poly([[sd * 0.04 * a, my - 0.06 * a], [sd * 0.4 * a, my - 0.02 * a], [sd * 0.46 * a, my + 0.1 * a], [sd * 0.08 * a, my + 0.06 * a]], d.moustache, 3.5); }
    if (d.glasses) {
      const gy = -0.08 * a - 0.04 * a * y, r = d.glasses === "round" ? 0.27 * a : 0.24 * a;
      for (const e of [-1, 1]) p.ell(e * 0.37 * a + s.shift * a * 0.4, gy, r, d.glasses === "round" ? r : r * 0.78, rgba("#ffffff", 0.18), 4.5);
      p.stroke([[-0.37 * a + r + s.shift * a * 0.4, gy], [0.37 * a - r + s.shift * a * 0.4, gy]], 4.5);
    }
    if (d.hair !== "bald" && d.hair !== "buzz") hairFront(p, d, a, s);
    if (s.frontFn) s.frontFn(p, { SR, SL, H: [0, 0], a, tc: [tc[0] - H[0], tc[1] - H[1]], lapY: lapY - H[1], sk, sl, ph, ring: !!d.ring, arm: () => undefined });
    if (s.perk > 0.05) for (let i = 0; i < 3; i++) p.stroke([[-1.25 * a - 0.12 * a * i, (-0.3 + 0.18 * i) * a - 0.1 * a * s.perk], [-1.42 * a - 0.12 * a * i, (-0.36 + 0.22 * i) * a - 0.1 * a * s.perk]], 4.5, INK);
  });
  p.ol = olS;
};
/** the head centre in the folk drawing (design units) */
export const folkHead = (d: FolkDef, seated: boolean): P2 => [300, seated ? d.hy : 300];
void cl01; void ellPts;
