// OWNER: cast. THE MOTHER PEPPER (shots 6-8): a big glossy red chili pepper hanging on the bush front (she grows there: she never
// moves off her stem), a sly SMUG face (heavy-lidded eyes with long lashes, a knowing smile, rosy cheeks), two curly VINE ARMS
// ending in LEAF HANDS. The WINK on "wants" (the screen-right eye closes in a happy arc), the smug slow NOD, the HOIST (both leaf
// hands ON the sign's stake, heaving it up out of the bush), the NUDGE before the BONK (one leaf hand gives the stake a shove).
// Two layers: "body" (stem, calyx, pod, face) and "front" (the vine arms + leaf hands: cast.ts projects that layer onto a card
// at the sign stake's plane so the hands hold the stake in front of it). Design units: 600 x 1000 (soles y 975); her face
// centre M_FACE (cast.ts places the card so M_FACE == story MOTHER_L).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, WHITE, rgba, local, thru, glow, lerp, mixP } from "./cast_kit";
import { CHILI_PAL } from "./story";

export const M_FACE: P2 = [439, 400];
const LEAF = "#3aa83a", LEAF_DK = "#1e6a2a", VINE = "#4a9a32";
export type MotherS = {
  light: number; ph: number; wink: number; nod: number; hoist: number; tip: number; lid: number;
  /** the stake grip points (her card units: [lower hand, upper hand]) or null */ grip: [P2, P2] | null;
  arms: "fold" | "hoist" | "nudge"; armK?: number; f: number;
};
const C = M_FACE;
const nodY = (s: MotherS) => 26 * s.nod;   // (qa B16) a BIG smug nod
/** the pod outline (hangs from the calyx at the top, curls its tip to screen-left) */
const podPts = (): P2[] => {
  const pts: P2[] = [];
  const top = C[1] - 104, L = 300, W = 86;
  for (let i = 0; i <= 40; i++) { const u = i / 40, w = W * Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.08)) * (1 - 0.55 * u * u), y = top + u * L, x = C[0] + 10 - 60 * u * u * u; pts.push([x + w, y]); }
  for (let i = 40; i >= 0; i--) { const u = i / 40, w = W * Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.08)) * (1 - 0.55 * u * u), y = top + u * L, x = C[0] + 10 - 60 * u * u * u; pts.push([x - w, y]); }
  return pts;
};
export const drawMother = (p: Pen, s: MotherS, layer: "body" | "front") => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, ph = s.ph;
  if (layer === "body") {
    // the stem rising into the bush + the green calyx cap
    p.stroke(thru([C[0] + 6, C[1] - 120], [C[0] + 18, C[1] - 200], [C[0] - 10, C[1] - 290], 10), 26, INK);
    p.stroke(thru([C[0] + 6, C[1] - 120], [C[0] + 18, C[1] - 200], [C[0] - 10, C[1] - 290], 10), 15, CHILI_PAL.stem);
    local(p, C[0], C[1], 0, () => local(p, 0, nodY(s) * 0.3, 0.09 * s.nod, () => local(p, -C[0], -C[1], 0, () => {
      const pod = podPts();
      p.shadedFill(pod, CHILI_PAL.red, CHILI_PAL.dark, lt, 120, 0.4);
      p.clip(pod, () => {
        glow(p, C[0] - 30, C[1] - 40, 90, "#ff8a7a", 0.45);
        p.stroke(thru([C[0] - 50, C[1] - 70], [C[0] - 62, C[1] + 20], [C[0] - 40, C[1] + 110], 10), 15, rgba(CHILI_PAL.hi, 0.85));
        p.stroke(thru([C[0] + 40, C[1] - 60], [C[0] + 50, C[1] + 40], [C[0] + 26, C[1] + 130], 10), 9, rgba(CHILI_PAL.dark, 0.35));
      });
      p.poly(pod, null, 5.5);
      p.dot(C[0] - 44, C[1] - 82, 7, rgba(WHITE, 0.95));
      // the calyx: a star of green sepals hugging the shoulder
      const cy = C[1] - 106, cal: P2[] = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12, x = C[0] + 10 - 100 + u * 200; cal.push([x, cy + (i % 2 ? 34 : 6) - 20 * Math.sin(Math.PI * u) * 0.3]); }
      cal.push(...thru([C[0] + 110, cy + 6], [C[0] + 10, cy - 34], [C[0] - 90, cy + 6], 12));
      p.gradFill(cal, "#6ad04a", CHILI_PAL.stemDk, lt, 0.3); p.poly(cal, null, 4.5);
      // the face (nods down)
      local(p, C[0], C[1] + nodY(s), 0, () => {
        for (const sd of [-1, 1]) glow(p, sd * 52, 40, 34, "#ff9aa8", 0.75);
        for (const sd of [-1, 1]) {
          const ex = sd * 36, ey = -6, winking = sd > 0 && s.wink > 0.5;
          if (winking) { p.arc(ex, ey + 4, 18, 13, 200, 340, 6.5); for (let k = 0; k < 3; k++) p.stroke([[ex + (k - 1) * 9, ey - 8], [ex + (k - 1) * 12, ey - 20]], 4); }
          else {
            // a sly heavy-lidded eye (the lid covers the upper half: smug), long lashes
            const lid = Math.max(0.48, s.lid);
            p.ell(ex, ey, 19, 22, WHITE, 4);
            p.dot(ex + 3, ey + 6, 10, "#2a1a1a"); p.dot(ex, ey + 2, 3, WHITE);
            const ly = ey - 22 + 44 * lid;
            p.clip([[ex - 20, ey - 23], [ex + 20, ey - 23], [ex + 20, ly], [ex - 20, ly]], () => p.ell(ex, ey, 19, 22, mul(CHILI_PAL.red, [0.95, 0.9, 0.9]), 0));
            p.ell(ex, ey, 19, 22, null, 4);
            p.stroke(thru([ex - 21, ly], [ex, ly + 3], [ex + 21, ly], 6), 6);
            for (let k = 0; k < 3; k++) p.stroke([[ex + sd * (10 + 6 * k), ly - 1 + k], [ex + sd * (20 + 8 * k), ly - 9 + 2 * k]], 3.5);
          }
          // knowing brows (one arched)
          { const br = 12 * s.nod; p.stroke(thru([ex - 16, ey - 36 - (sd > 0 ? 6 + br : 0)], [ex, ey - 44 - (sd > 0 ? 8 + br : 0)], [ex + 16, ey - 38 - (sd > 0 ? 0.5 * br : 0)], 6), 6); }   // (qa B16) the brow arches on the nod
        }
        // the smug closed smile (deeper on the nod), a dimple
        const sm = 1 + 0.3 * s.nod;
        p.poly([...thru([-30, 46], [2, 60 + 6 * sm], [34, 40], 10), ...thru([34, 40], [2, 52 + 2 * sm], [-30, 46], 10).slice(1)], "#7a0a1a", 4);
        p.arc(38, 40, 6, 7, 270, 450, 3);
      });
    })));
  } else {
    // ---- the VINE ARMS + LEAF HANDS (front layer) ----
    const k = s.armK ?? 0;
    for (const sd of [-1, 1]) {
      const sh: P2 = [C[0] + sd * 70, C[1] + 34 + nodY(s) * 0.4];
      const fold: P2 = [C[0] - sd * 18, C[1] + 92];
      let hand = fold;
      if (s.grip && s.arms === "hoist") hand = mixP(fold, sd < 0 ? s.grip[0] : s.grip[1], k);
      if (s.grip && s.arms === "nudge" && sd < 0) hand = mixP(fold, [s.grip[0][0] + 8, s.grip[0][1]], k);
      const mid: P2 = [lerp(sh[0], hand[0], 0.5) + sd * 20, Math.max(sh[1], hand[1]) + 34];
      p.stroke(thru(sh, mid, hand, 12), 22, INK); p.stroke(thru(sh, mid, hand, 12), 12, VINE);
      // a little curl tendril on the forearm
      const tc = thru(sh, mid, hand, 12)[6];
      p.arc(tc[0] + sd * 12, tc[1] - 12, 9, 9, 0, 300, 4, VINE);
      // the leaf hand (a big leaf + a small "thumb" leaf), wrapped round the stake when gripping
      const gripping = k > 0.5 && s.grip !== null && (s.arms === "hoist" || sd < 0);
      local(p, hand[0], hand[1], gripping ? (sd < 0 ? -1.2 : 1.2) : sd * 0.6 + (ph ? 0.03 : -0.03), () => {
        const lf: P2[] = [[0, 0], ...thru([0, 0], [-22, -30], [0, -62], 10).slice(1), ...thru([0, -62], [22, -30], [0, 0], 10).slice(1)];
        p.gradFill(lf, LEAF, LEAF_DK, lt, 0.3); p.poly(lf, null, 4);
        p.stroke([[0, -4], [0, -54]], 3, rgba(WHITE, 0.45));
        local(p, 0, -6, -sd * 0.9, () => { const th: P2[] = [[0, 0], ...thru([0, 0], [-10, -16], [0, -32], 6).slice(1), ...thru([0, -32], [10, -16], [0, 0], 6).slice(1)]; p.poly(th, LEAF, 3.5); });
      });
    }
  }
  p.ol = olS;
};
void INK;
