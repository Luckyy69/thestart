// OWNER: cast. THE SLOTH WAITER (the café, shots 6 + 9): a generic cartoon sloth (NOT any existing mascot): shaggy warm-brown fur,
// a pale face with the dark eye-stripes, a sleepy content smile, long gentle three-clawed hands, short legs; dressed as a waiter:
// a white shirt front, a black BOW TIE, a deep-red WAISTCOAT with brass buttons, a white TOWEL over the screen-left forearm; ONE
// plate held HIGH on the screen-right claw (a silver cloche over the sandwich) in shot 6; plate-less in shot 9. Its stride is a
// SLOW-MOTION continuous cycle (step 0..1: smooth sines, never frame pairs). Card units 600 x 1000, x 300 centre, y 975 = the soles.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, thru, glow, limb, rnd, mixP } from "./cast_kit";
import { drawSandwich } from "./fx_port";

const FUR = "#a8784a", FUR_DK = "#7a5432", FUR_LT = "#c89a68", FACE = "#f2dcb8", MASK = "#4a3020", VEST = "#a8243a", VEST_DK = "#7a1a2a", BRASS = "#ffc83a";
export type SlothS = {
  light: number; /** the stride phase 0..1 */ step: number; /** 1 = the plate held high (shot 6) */ plate: number;
  /** heading: +1 walking toward screen-right, -1 toward screen-left (the face + eyes turn that way) */ dir: number;
  /** a slow blink 0..1 */ lid: number;
};
/** the plate's centre (units) when held high */
export const SL_PLATE: P2 = [452, 262];
const furEdge = (pts: P2[], seed: number, amp: number): P2[] => pts.map(([x, y], i) => { const k = i % 2 ? 1 : 0; return [x + (rnd(seed, i) - 0.5) * amp * 0.4, y + k * amp * 0.25] as P2; });
const blobPts2 = (cx: number, cy: number, rx: number, ry: number, n: number, tuft: number, seed: number): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, r = 1 + (i % 2 ? tuft : -tuft * 0.3) * (0.6 + 0.4 * rnd(seed, i)); pts.push([cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r]); }
  return pts;
};
const claws = (p: Pen, c: P2, rot: number, k = 1) => local(p, c[0], c[1], rot, () => {
  // a furry mitt with three long cream claws (pointing along local -y)
  p.ell(0, 0, 34, 30, FUR, 5);
  for (const [x, a] of [[-16, -0.25], [0, 0], [16, 0.25]] as const) local(p, x, -18, a, () => p.poly([[-6, 0], [6, 0], [3, -52], [0, -60], [-2, -50]], "#f4e4c8", 3.5));
}, k);
export const drawSloth = (p: Pen, s: SlothS) => {
  const olS = p.ol; p.ol = 5;
  const ph = s.step * Math.PI * 2, bob = 5 * Math.sin(2 * ph), sway = 0.025 * Math.sin(ph), d = s.dir;
  // ---- the short legs (a slow stride: the feet slide forward + back on sines, toes curled) ----
  for (const sd of [-1, 1]) {
    const sw = Math.sin(ph + (sd < 0 ? 0 : Math.PI)), lift = Math.max(0, Math.sin(ph + (sd < 0 ? 0 : Math.PI) + Math.PI / 2)) * 40;   // QA B16: an exaggerated slow-mo foot lift
    const hip: P2 = [300 + sd * 54, 790], foot: P2 = [300 + sd * 64 + d * 32 * sw, 950 - lift];
    limb(p, [hip, mixP(hip, foot, 0.5), foot], FUR, 64, 5);
    local(p, foot[0], foot[1] + 4, 0, () => { p.ell(0, 0, 46, 22, FUR_DK, 5); for (const x of [-26, -6, 14]) p.poly([[x + d * 14, 8], [x + d * 14 + 12, 8], [x + d * 30, 22], [x + d * 14 + 2, 20]], "#f4e4c8", 3); });
  }
  local(p, 300, 800, sway, () => local(p, -300, -800 + bob, 0, () => {
    // ---- the body: a shaggy pear of fur ----
    const body = blobPts2(300, 640, 150, 190, 56, 0.05, 7);
    p.gradFill(body, FUR, FUR_DK, s.light, 0.3); p.poly(body, null, 5);
    p.clip(body, () => { for (let i = 0; i < 18; i++) { const x = 170 + 260 * rnd(11, i), y = 480 + 330 * rnd(13, i); p.stroke(thru([x, y], [x + 6, y + 14], [x - 2, y + 28], 5), 4, rgba(FUR_DK, 0.6)); } });
    // the shirt front + the WAISTCOAT (two front panels, brass buttons) + the BOW TIE
    const shirt: P2[] = [[248, 470], [352, 470], [340, 640], [260, 640]];
    p.poly(shirt, "#fffaf4", 4);
    for (const sd of [-1, 1]) {
      const pan: P2[] = [[300 + sd * 30, 480], [300 + sd * 118, 520], [300 + sd * 132, 700], [300 + sd * 8, 744], [300 + sd * 6, 600]];
      p.gradFill(pan, VEST, VEST_DK, s.light, 0.35); p.poly(pan, null, 4.5);
      p.poly(rrect(300 + sd * 64 - 22, 640, 300 + sd * 64 + 22, 652, 3), VEST_DK, 3);   // the welt pockets
    }
    for (let i = 0; i < 3; i++) { p.dot(318, 610 + i * 40, 9, INK); p.dot(318, 610 + i * 40, 6.5, BRASS); }
    p.poly([[300, 488], [262, 468], [258, 512]], "#1a1418", 4); p.poly([[300, 488], [338, 468], [342, 512]], "#1a1418", 4); p.ell(300, 489, 12, 11, "#2a2228", 3.5);
    // ---- the head: shaggy fur round a pale face, the dark eye-stripes, sleepy eyes, a tiny nose, a content smile ----
    const hx = 300 + d * 8, hy = 372;
    const fur = blobPts2(hx, hy, 128, 112, 40, 0.08, 3);
    p.gradFill(fur, FUR_LT, FUR, s.light, 0.35); p.poly(fur, null, 5);
    const facePts = blobPts2(hx + d * 6, hy + 14, 98, 80, 36, 0.0, 5);
    p.poly(facePts, FACE, 4);
    for (const sd of [-1, 1]) {
      // the iconic dark stripe through each eye, sweeping down + out
      const ex = hx + d * 10 + sd * 44, ey = hy + 2;
      p.poly([...thru([ex - sd * 26, ey - 14], [ex + sd * 8, ey - 22], [ex + sd * 44, ey + 14], 10), ...thru([ex + sd * 44, ey + 14], [ex + sd * 30, ey + 30], [ex - sd * 6, ey + 18], 8).slice(1), ...thru([ex - sd * 6, ey + 18], [ex - sd * 26, ey + 8], [ex - sd * 26, ey - 14], 6).slice(1)], MASK, 0);
      // sleepy half-lidded eyes looking where it goes
      const lx = ex + d * 6, ly = ey - 1;
      p.ell(lx, ly, 13, 12, WHITE, 3.5);
      p.dot(lx + d * 4, ly + 2, 7.5, INK); p.dot(lx + d * 4 - 2.5, ly - 1, 2.5, WHITE);
      const lid = Math.max(0.55, s.lid);
      p.poly([[lx - 17, ly - 15], [lx + 17, ly - 15], [lx + 17, ly - 12 + 24 * lid], [lx - 17, ly - 12 + 24 * lid]], MASK, 0);
      p.stroke([[lx - 15, ly - 12 + 24 * lid], [lx + 15, ly - 12 + 24 * lid]], 4.5, INK);
    }
    p.ell(hx + d * 12, hy + 34, 15, 11, "#3a2418", 3.5); p.dot(hx + d * 12 - 4, hy + 30, 3, rgba(WHITE, 0.8));
    p.stroke(thru([hx + d * 12 - 30, hy + 56], [hx + d * 12, hy + 72], [hx + d * 12 + 30, hy + 56], 10), 6);
    glow(p, hx + d * 12 - 52, hy + 52, 18, "#ff8a8a", 0.4); glow(p, hx + d * 12 + 52, hy + 52, 18, "#ff8a8a", 0.4);
    // ---- the screen-left arm: folded across the tummy, the TOWEL draped over the forearm ----
    limb(p, [[176, 530], [150, 640], [270, 690]], FUR, 54, 5);
    p.poly([[184, 664], [262, 660], [268, 760], [238, 786], [210, 770], [190, 780]], "#fffaf4", 4);
    p.stroke([[200, 672], [204, 764]], 3, rgba("#c8c0d0", 0.8)); p.stroke([[230, 670], [236, 776]], 3, rgba("#c8c0d0", 0.8));
    claws(p, [290, 692], 1.6, 0.9);
    // ---- the screen-right arm: UP, the plate balanced on the claw tips (shot 6), or hanging (shot 9) ----
    if (s.plate > 0.5) {
      limb(p, [[424, 530], [486, 420], [SL_PLATE[0] + 4, SL_PLATE[1] + 56]], FUR, 54, 5);
      claws(p, [SL_PLATE[0] + 4, SL_PLATE[1] + 40], 0.05, 0.85);
      // the plate (a white rim, a soft shadow) with THE SANDWICH on it (the one BEAN gets in shot 9)
      local(p, SL_PLATE[0], SL_PLATE[1], -0.04, () => {
        p.ell(0, 10, 100, 20, "#f4f6fa", 4.5); p.ell(0, 8, 76, 12, rgba("#d8dce6", 0.9), 0);
        drawSandwich(p.g, -4, -26, 118, 0.03);
        glow(p, -30, -40, 40, "#ffffff", 0.25);
      });
    } else {
      limb(p, [[424, 530], [470, 640], [430, 730]], FUR, 54, 5);
      claws(p, [430, 740], Math.PI - 0.2, 0.9);
    }
  }));
  p.ol = olS;
};
void furEdge; void mul;
