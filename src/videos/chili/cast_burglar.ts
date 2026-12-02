// OWNER: cast. THE BURGLAR (shot 2): a generic CHILI-POD BEAN cat burglar (not any existing mascot): a glossy curved red pod body
// (CHILI_PAL), a green calyx cap + curly stem on his head, a black EYE MASK with big sneaky eyes, a black-and-white STRIPED
// JUMPER, black gloves, black tights + soft-soled sneakers. Faces screen-right (3/4). Poses: the TIPTOE (two drawings on frame
// pairs: high-knee sneak, paws up), KNEEL at the padlock with the LOCKPICK + tension wrench IN his gloves, the tips in the
// keyhole (jiggling on tongueAt.jig), the CLICK (eyes pop wide, then a big toothy grin), the tiptoe BACK (a moonwalk, grinning).
// Design units: the card is 600 x 1000, soles y 975; his soles sit at x B_X0 (the card is shifted so the reaching arms fit).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, thru, limb, glow, lerp, mixP } from "./cast_kit";
import { CHILI_PAL } from "./story";

/** where his soles sit on the card (design units) */
export const B_X0 = 170;
export type BurglarS = {
  light: number; ph: number;
  /** 0..1 tiptoe gait on; step 0/1 the two drawings */ walk: number; step: number;
  /** 0..1 kneeling at the lock */ kneel: number;
  /** the keyhole (design units, on the card); 0..1 the pick in; jig 0/1 */ key: P2; pick: number; jig: number;
  /** 0..1 eyes popped (the click); 0..1 the grin */ pop: number; grin: number;
  /** 0..1 walking backwards (the moonwalk out) */ back: number;
};
const JUMP = "#2a2630", JUMP_W = "#f4f0f4", GLOVE = "#1e1a24", TIGHT = "#2e2a36";

export const drawBurglar = (p: Pen, s: BurglarS) => {
  const olS = p.ol; p.ol = 4.5;
  const g = p.g, lt = s.light, k = s.kneel, X0 = B_X0, st = s.step, w = s.walk;
  const bob = w * (st ? -10 : 4);
  const drop = 128 * k, lean = 0.22 * k + 0.06 * w;
  const hipY = 790 + drop + bob, hip: P2 = [X0 + 8, hipY];
  // ---------------- legs ----------------
  const legs = () => {
    for (const sd of [-1, 1]) {
      // standing / tiptoe (two drawings: one knee HIGH, toes pointed)
      let knee: P2, foot: P2;
      const up = w * (st ? (sd > 0 ? 1 : 0) : (sd < 0 ? 1 : 0));
      knee = [hip[0] + sd * 22 + 34 * up, hipY + 92 - 70 * up];
      foot = [hip[0] + sd * 26 + 20 * up - 12 * s.back * sd, 958 - 80 * up];
      // kneeling: the back (screen-left) knee on the ground, the front foot planted forward
      if (k > 0.01) {
        const kk: P2 = sd < 0 ? [hip[0] - 34, 948] : [hip[0] + 80, hipY + 40];
        const kf: P2 = sd < 0 ? [hip[0] - 110, 960] : [hip[0] + 92, 960];
        knee = mixP(knee, kk, k); foot = mixP(foot, kf, k);
      }
      limb(p, [[hip[0] + sd * 18, hipY - 10], knee, foot], TIGHT, 34, 4.5);
      // a soft black sneaker on tiptoe (toes down while sneaking)
      local(p, foot[0], foot[1] + 6, (sd < 0 && k > 0.5 ? -0.5 : 0) + 0.35 * up, () => { p.poly([[-20, 8], [-18, -12], [16, -14], [38, -2], [40, 10]], "#3a3446", 4); p.stroke([[-16, 6], [36, 6]], 3, rgba(WHITE, 0.6)); });
    }
  };
  legs();
  // ---------------- the pod body (leaning forward on the kneel) ----------------
  local(p, hip[0], hipY, lean, () => {
    const C: P2 = [0, -190];
    // the pod: a plump curved chili, its tip curling back behind him (a little tail)
    const pod: P2[] = [];
    for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t); pod.push([C[0] + c * 108 * (1 - 0.18 * Math.max(0, sn)) - 10 * sn, C[1] + sn * 196]); }
    const tail: P2[] = [[-60, -40], [-110, 10], [-150, 4], [-170, -24], [-150, -10], [-110, -16], [-80, -70]];
    p.poly(tail, CHILI_PAL.red, 4.5);
    p.shadedFill(pod, CHILI_PAL.red, CHILI_PAL.dark, lt, 120, 0.4);
    p.clip(pod, () => {
      // (qa) a CROPPED striped jumper (chest band only): the red pod reads above it (the face) AND below it (the belly + tip)
      const jy = C[1] - 30;
      p.poly(rrect(-140, jy, 140, jy + 128, 4), JUMP, 0);
      for (let i = 0; i < 3; i++) p.poly(rrect(-140, jy + 22 + i * 36, 140, jy + 38 + i * 36, 2), JUMP_W, 0);
      p.poly(rrect(-140, jy + 116, 140, jy + 130, 5), "#4a4452", 0);  // the hem
      p.poly(rrect(-140, jy - 4, 140, jy + 14, 6), "#4a4452", 0);  // the rolled collar
      // gloss on the pod (upper-left)
      p.stroke(thru([-62, C[1] - 150], [-82, C[1] - 110], [-76, C[1] - 60], 8), 13, rgba(CHILI_PAL.hi, 0.85));
      p.dot(-52, C[1] - 168, 6, rgba(WHITE, 0.9));
    });
    p.poly(pod, null, 5);
    // the calyx CAP + the curly stem (his hat)
    const cy = C[1] - 188;
    const cap: P2[] = [];
    for (let i = 0; i <= 10; i++) { const u = i / 10, x = -96 + u * 190; cap.push([x, cy + (i % 2 ? 36 : 14) + 10 * Math.abs(u - 0.5)]); }
    cap.push(...thru([94, cy + 18], [0, cy - 34], [-96, cy + 18], 12));
    p.gradFill(cap, "#6ad04a", CHILI_PAL.stemDk, lt, 0.3); p.poly(cap, null, 4.5);
    p.stroke(thru([4, cy - 18], [10, cy - 70], [46, cy - 82], 10), 20, INK); p.stroke(thru([4, cy - 18], [10, cy - 70], [46, cy - 82], 10), 11, CHILI_PAL.stem);
    // the face (3/4 right): the black EYE MASK band + eye holes, big sneaky eyes, a nose bump, the mouth
    const fy = C[1] - 96;
    const mask: P2[] = [...thru([-104, fy - 18], [10, fy - 40], [112, fy - 26], 12), [124, fy - 12], ...thru([112, fy + 26], [10, fy + 16], [-104, fy + 22], 12), [-124, fy - 4]];
    p.poly(mask, "#16121c", 4);
    p.stroke([[-118, fy - 2], [-150, fy - 18 + (s.ph ? 4 : -4)]], 9, "#16121c"); p.stroke([[-118, fy + 4], [-146, fy + 18 + (s.ph ? -3 : 3)]], 9, "#16121c");  // the knot tails
    const pop = s.pop, ew = 20 + 10 * pop, eh = 16 + 12 * pop;
    for (const [ex, sc] of [[22, 0.85], [78, 1]] as const) {
      p.ell(ex, fy - 4, ew * sc, eh * sc, WHITE, 3.5);
      const px = ex + 6 + 3 * (1 - pop), py = fy - 2;
      p.dot(px, py, (pop > 0.5 ? 4 : 7) * sc, INK); p.dot(px - 2, py - 3, 2 * sc, WHITE);
      if (pop < 0.5) p.stroke(thru([ex - ew * sc, fy - 4 - 4], [ex, fy - eh * sc * 0.5], [ex + ew * sc, fy - 4 - 6], 6), 4);  // sly half-lids
    }
    p.ell(112, fy + 26, 16, 13, mul(CHILI_PAL.red, [1.08, 1.02, 1.02]), 4);   // the nose bump
    // the mouth: a sly closed smirk -> "o" on the click -> a big toothy grin
    const my = fy + 56, gk = s.grin;
    if (gk > 0.5) {
      const m: P2[] = [...thru([30, my - 8], [70, my + 24], [116, my - 14], 10), ...thru([116, my - 14], [72, my], [30, my - 8], 8).slice(1)];
      p.poly(m, "#5a1424", 4.5); p.clip(m, () => p.poly(rrect(30, my - 16, 118, my + 2, 2), WHITE, 0)); p.poly(m, null, 4.5);
    } else if (pop > 0.5) p.ell(78, my + 2, 9, 11, "#5a1424", 4);
    else p.stroke(thru([42, my], [72, my + 8], [104, my - 8], 8), 6);
    // ---------------- the arms (gloves), the LOCKPICK + tension wrench ----------------
    const shF: P2 = [70, C[1] - 40], shB: P2 = [-50, C[1] - 36];
    // targets in the leaning frame: the keyhole (from the card) unrotated by the lean
    const toLocal = (P: P2): P2 => { const dx = P[0] - hip[0], dy = P[1] - hipY, c = Math.cos(-lean), sn = Math.sin(-lean); return [dx * c - dy * sn, dx * sn + dy * c]; };
    const kh = toLocal(s.key), pk = s.pick, j = s.jig ? 12 : -12;   // (qa) a bigger jiggle (frame pairs)
    // sneaking paws (up by the chest) / reaching to the keyhole
    const pawF: P2 = [shF[0] + 62 + (st ? 6 : -6) * w, shF[1] + 34], pawB: P2 = [shB[0] + 70, shB[1] + 24 + (st ? -6 : 6) * w];   // (qa) paws at the chest, BELOW the chin (the grin reads)
    const hF: P2 = mixP(pawF, [kh[0] - 104, kh[1] + 30 + j], pk), hB: P2 = mixP(pawB, [kh[0] - 64, kh[1] + 34], pk);
    const elF: P2 = [lerp(shF[0] + 50, (shF[0] + hF[0]) / 2, pk), lerp(shF[1] + 60, (shF[1] + hF[1]) / 2 + 34, pk)];
    const elB: P2 = [lerp(shB[0] + 40, (shB[0] + hB[0]) / 2, pk), lerp(shB[1] + 66, (shB[1] + hB[1]) / 2 + 40, pk)];
    // the back arm (behind his body: drawn first under the near one)
    limb(p, [shB, elB, hB], JUMP, 26, 4.5);
    if (pk > 0.05) { // the TENSION WRENCH: an L of steel from the back glove into the keyhole's bottom
      p.stroke([[hB[0] + 10, hB[1] - 4], [kh[0] - 4, kh[1] + 6], [kh[0] + 2, kh[1] + 6]], 7, INK); p.stroke([[hB[0] + 10, hB[1] - 4], [kh[0] - 4, kh[1] + 6], [kh[0] + 2, kh[1] + 6]], 3.5, "#d8dde6");
    }
    glove(p, hB, 0.4);
    limb(p, [shF, elF, hF], JUMP, 28, 4.5);
    p.stroke([mixP(shF, elF, 0.4), mixP(shF, elF, 0.6)], 30, JUMP_W);
    if (pk > 0.05) { // the LOCKPICK: a thin steel pick with a hooked tip in the keyhole, jiggling
      // (qa) 2.5x thicker + longer (from a fist held low-left, off the 43°C digits), a hooked bright tip with a glint
      const tip: P2 = [kh[0] + 2, kh[1] + (s.jig ? -4 : 4)];
      p.stroke([[hF[0] + 8, hF[1] - 6], tip], 15, INK); p.stroke([[hF[0] + 8, hF[1] - 6], tip], 8, "#eef2fa");
      p.stroke([tip, [tip[0] + 9, tip[1] - 11]], 12, INK); p.stroke([tip, [tip[0] + 9, tip[1] - 11]], 6, "#ffffff");
      p.ell(tip[0] + 9, tip[1] - 12, 7, 7, "#fff6b0", 0);
      p.poly(rrect(hF[0] - 2, hF[1] - 14, hF[0] + 22, hF[1] + 2, 4), "#8a5a3a", 3);   // the pick's handle in the glove
    }
    glove(p, hF, 0.2);
    void g;
  });
  p.ol = olS;
};
/** a black glove (a mitten + a thumb) at c */
const glove = (p: Pen, c: P2, rot: number) => local(p, c[0], c[1], rot, () => {
  p.ell(0, 0, 21, 18, GLOVE, 4); p.ell(-12, -12, 9, 7, GLOVE, 3.5); p.ell(-5, -5, 7, 4, rgba(WHITE, 0.25), 0);
  p.poly(rrect(-24, 10, 4, 22, 5), "#3a3446", 3);
});
void glow;
