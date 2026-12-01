// OWNER: cast. THE CHIMP for "Red Alert": a GENERIC cartoon chimp (no real animal-star likeness), a tiny red bow tie, a pair
// of brass CYMBALS in his lap (his act), sitting on the acts' bench (design units: the SEAT point y 975, centre x 300; card
// CHIMP_SC). DEADPAN throughout: PEELS a banana held in his hands (peel 0..1: three flaps fold down one after another), one slow
// SHRUG (shrug 0..1: shoulders up, palms up, brows up, the face does not move), and in shots 4-5 MUNCHES (munch 0/1 frame-pair
// chew), unbothered.
import { Pen, INK, blobPts, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, cl01, glow } from "./cast_kit";

const FUR = "#5e3c2a", FUR_DK = "#3a2218", MASK = "#eab894", MASK_DK = "#c98e6e", BANANA = "#ffd83a", BAN_DK = "#c8a020", FLESH = "#fff4c8";
export type ChimpS = { peel: number; shrug: number; munch: number; eat: number; ph: number; lid: number; light: number };
export const CHIMP_HEAD: P2 = [300, 520];
/** the banana: stem end at c, pointing up along rot; peel 0..1 (three flaps fold down), bite 0..1 (top eaten) */
const banana = (p: Pen, c: P2, rot: number, peel: number, bite: number) => local(p, c[0], c[1], rot, () => {
  const L = 150 * (1 - 0.45 * bite);
  // the flesh (visible once peeled), the eaten end bitten off in a curve
  if (peel > 0.05) { p.poly([...thru([-14, 0], [-20, -L * 0.6], [-6, -L], 8), ...thru([-6, -L], [4, -L - 10 + 8 * bite], [12, -L + 4], 4).slice(1), ...thru([12, -L + 4], [20, -L * 0.6], [14, 0], 8).slice(1)], FLESH, 4); }
  // the closed banana (before peeling) / the lower skin tube
  const skinTop = peel > 0.05 ? -40 : -L;
  p.poly([...thru([-18, 30], [-24, skinTop * 0.5], [-14, skinTop], 8), ...thru([-14, skinTop], [0, skinTop - 14], [14, skinTop], 4).slice(1), ...thru([14, skinTop], [24, skinTop * 0.5], [18, 30], 8).slice(1)], BANANA, 4.5);
  p.poly(rrect(-7, 26, 7, 46, 3), "#7a5a2a", 3.5);
  if (peel <= 0.05) { p.stroke(thru([-4, 20], [-8, skinTop * 0.5], [-4, skinTop + 10], 8), 3, rgba(BAN_DK, 0.8)); p.dot(0, skinTop - 8, 6, "#5a4020"); return; }
  // three flaps hanging down from y -40, each folds from up (0) to down (1) in turn
  for (let i = 0; i < 3; i++) {
    const u = cl01(peel * 3 - i), side = i === 0 ? -1 : i === 1 ? 1 : 0.2, an = side * (0.25 + 2.6 * u * u * (3 - 2 * u)) * (i === 2 ? 0.6 : 1);
    local(p, side * 10, -40, an, () => {
      const fl: P2[] = [...thru([-12, 0], [-14, -60], [-4, -110], 8), ...thru([-4, -110], [6, -104], [12, -60], 6).slice(1), [12, 0]];
      p.poly(fl, i === 2 ? mul(BANANA, [0.94, 0.92, 0.9]) : BANANA, 4.5);
      p.clip(fl, () => p.poly([[2, 0], [12, 0], [12, -110], [2, -110]], rgba(BAN_DK, 0.35), 0));
    });
  }
});
const cymbal = (p: Pen, c: P2, rx: number, k: number) => {
  p.ell(c[0], c[1], rx, rx * 0.32, mul("#e8b440", [k, k, k * 0.95]), 5);
  p.ell(c[0], c[1] - rx * 0.06, rx * 0.22, rx * 0.09, mul("#c8902a", [k, k, k]), 3.5);
  p.arc(c[0] - rx * 0.2, c[1] - rx * 0.08, rx * 0.5, rx * 0.12, 200, 300, 5, rgba(WHITE, 0.7));
};
const hand = (p: Pen, c: P2, rot: number, k = 1) => local(p, c[0], c[1], rot, () => {
  p.ell(0, 0, 30 * k, 26 * k, MASK, 4.5);
  for (let i = 0; i < 3; i++) p.stroke([[-14 * k + i * 14 * k, -16 * k], [-14 * k + i * 14 * k, -4 * k]], 3, rgba(INK, 0.5));
});
export const drawChimp = (p: Pen, s: ChimpS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, sh = cl01(s.shrug), ph = s.ph, up = -34 * sh;
  // legs folded on the bench: knees out, big peach feet
  for (const sd of [-1, 1]) {
    p.ell(300 + sd * 96, 930, 70, 46, FUR, 5);
    local(p, 300 + sd * 66, 958, sd * 0.1, () => { p.ell(0, 0, 46, 20, MASK, 4.5); for (let i = 0; i < 3; i++) p.stroke([[-sd * 30 + sd * i * 14, -12], [-sd * 30 + sd * i * 14, -2]], 3, rgba(INK, 0.5)); });
  }
  // the body: a round furry barrel
  const bp = blobPts(300, 790, { a: 132, b: 160, nTop: 2.2, nBot: 2.5, egg: 0.1, asym: 0, rot: 0, noise: 0.02, seed: 21 }, 60);
  p.shadedFill(bp, FUR, FUR_DK, lt, 140, 0.4);
  p.clip(bp, () => { p.ell(300, 820, 78, 104, mul(MASK, [0.92, 0.88, 0.86]), 0); for (let i = 0; i < 9; i++) p.stroke([[220 + i * 20, 700 + (i % 2) * 10], [226 + i * 20, 716 + (i % 2) * 10]], 3, rgba(FUR_DK, 0.6)); });
  p.inkRing(bp, 5, thickAngle(lt), 0.4);
  // the cymbals in his lap (two stacked)
  cymbal(p, [300, 912], 112, 1); cymbal(p, [300, 896], 104, 1.08);
  // arms: long, from the shoulders; the banana in both hands (peeling), or munching (one hand at the mouth), shrug: palms up
  const SRp: P2 = [200, 668 + up], SLp: P2 = [400, 668 + up];
  const H: P2 = [CHIMP_HEAD[0], CHIMP_HEAD[1] + up * 0.35];
  let bpnt: P2, brot: number, hR: P2, hL: P2;
  if (s.munch > 0.5) { bpnt = [326, H[1] + 80 + (ph ? 4 : 0)]; brot = -0.35; hR = [340, H[1] + 120]; hL = [402, 820]; }
  else { const shr = sh; bpnt = mixP([312, 790], [432, 650], shr); brot = 0.15 + 0.4 * shr; hR = mixP([300, 820], [180, 652], shr); hL = mixP([318, 826], [430, 700], shr); }
  // the upper arms (fur) + forearms
  const armTo = (S: P2, Hd: P2, sd: number) => { const el: P2 = [S[0] + sd * 70, (S[1] + Hd[1]) / 2 + 40 - 30 * sh]; limb(p, [S, el, Hd], mul(FUR, [0.8, 0.78, 0.78]), 46, 5); };   // (qa) a shade darker than the barrel: the arms read against the body (the hands looked detached)
  armTo(SRp, hR, -1);
  if (!(s.munch > 0.5)) banana(p, bpnt, brot, s.peel, 0);
  armTo(SLp, hL, 1);
  hand(p, hR, s.munch > 0.5 ? -0.6 : sh > 0.3 ? 2.6 : 0.3, 1.05);
  hand(p, hL, sh > 0.3 ? -2.6 : -0.3, 1.05);
  if (s.munch > 0.5) banana(p, [hR[0] + 6, hR[1] - 20], brot, 1, cl01(s.eat));
  // the tiny red bow tie
  local(p, 300, H[1] + 132, 0, () => { p.poly([[0, 0], [-34, -18], [-34, 18]], "#e8203a", 4); p.poly([[0, 0], [34, -18], [34, 18]], "#e8203a", 4); p.ell(0, 0, 10, 10, "#b8102a", 3.5); });
  // ---- the head ----
  local(p, H[0], H[1], sh * 0.0, () => {
    const a = 112;
    // ears: big round, peach inside
    for (const sd of [-1, 1]) { p.ell(sd * 1.02 * a, 0.02 * a, 0.32 * a, 0.34 * a, FUR, 5); p.ell(sd * 1.02 * a, 0.02 * a, 0.2 * a, 0.22 * a, MASK, 3.5); }
    const hp = blobPts(0, 0, { a, b: 0.95 * a, nTop: 2.1, nBot: 2.3, egg: -0.02, asym: 0, rot: 0, noise: 0.012, seed: 33 }, 60);
    p.shadedFill(hp, FUR, FUR_DK, lt, a, 0.4);
    // the face mask: a heart-shaped upper (eyes) + a big round muzzle
    const mask: P2[] = [...thru([-0.72 * a, -0.05 * a], [-0.42 * a, -0.62 * a], [0, -0.3 * a], 10), ...thru([0, -0.3 * a], [0.42 * a, -0.62 * a], [0.72 * a, -0.05 * a], 10).slice(1),
      ...thru([0.72 * a, -0.05 * a], [0.86 * a, 0.62 * a], [0, 0.9 * a], 12).slice(1), ...thru([0, 0.9 * a], [-0.86 * a, 0.62 * a], [-0.72 * a, -0.05 * a], 12).slice(1)];
    p.clip(hp, () => { p.poly(mask, MASK, 0); p.ell(0.18 * a, 0.5 * a, 0.5 * a, 0.3 * a, rgba(MASK_DK, 0.35), 0); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    p.poly(mask, null, 4);
    // brow ridge (rises in the shrug: brows up, face deadpan)
    p.stroke(thru([-0.62 * a, -0.26 * a - 0.08 * a * sh], [-0.3 * a, -0.4 * a - 0.12 * a * sh], [-0.04 * a, -0.24 * a], 8), 7, MASK_DK);
    p.stroke(thru([0.04 * a, -0.24 * a], [0.3 * a, -0.4 * a - 0.12 * a * sh], [0.62 * a, -0.26 * a - 0.08 * a * sh], 8), 7, MASK_DK);
    // DEADPAN eyes: small, half-lidded
    for (const sd of [-1, 1]) {
      const x = sd * 0.3 * a, y = -0.1 * a, shut = s.lid >= 1;
      if (shut) { p.stroke([[x - 0.12 * a, y + 0.02 * a], [x + 0.12 * a, y + 0.02 * a]], 6); continue; }
      p.ell(x, y, 0.13 * a, 0.11 * a, WHITE, 4); p.dot(x + 0.02 * a, y + 0.03 * a, 0.065 * a, INK); p.dot(x, y + 0.01 * a, 0.02 * a, WHITE);
      p.poly([[x - 0.16 * a, y - 0.14 * a], [x + 0.16 * a, y - 0.14 * a], [x + 0.16 * a, y - 0.005 * a], [x - 0.16 * a, y - 0.005 * a]], MASK, 0);
      p.stroke([[x - 0.14 * a, y], [x + 0.14 * a, y]], 6);
    }
    // nostrils + the long deadpan mouth (chewing on the munch)
    p.dot(-0.07 * a, 0.3 * a, 0.035 * a, INK); p.dot(0.07 * a, 0.3 * a, 0.035 * a, INK);
    if (s.munch > 0.5) { p.ell(0, 0.62 * a, (ph ? 0.3 : 0.22) * a, (ph ? 0.08 : 0.12) * a, "#5a1a20", 4.5); p.ell(0.26 * a, 0.56 * a, 0.12 * a, 0.1 * a, MASK, 3.5); }
    else p.stroke(thru([-0.38 * a, 0.6 * a], [0, 0.63 * a], [0.38 * a, 0.6 * a], 8), 6);
    // two hair tufts on top
    p.poly([[-0.1 * a, -0.9 * a], [-0.2 * a, -1.18 * a], [0.04 * a, -0.94 * a]], FUR, 4); p.poly([[0.06 * a, -0.92 * a], [0.18 * a, -1.12 * a], [0.2 * a, -0.88 * a]], FUR, 4);
  });
  void glow;
  p.ol = olS;
};
