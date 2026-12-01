// OWNER: cast. BEAN'S DOG (shot 4, the room at dusk): a GENERIC floppy-eared mutt, tan with a white muzzle + a white chest
// blaze, a red collar with a bone tag, lying on its round bed facing the camera (design space 600 x 1000, the bed floor
// y 975; card DOG_SC). States: asleep (head down on its paws) -> awake (head up, dogAt.awake) -> looks at BEAN / at the
// window (dogAt.look) -> YAWNS (a huge cartoon dog yawn: the lower jaw drops, the tongue CURLS up, the ears flop back, eyes
// squeezed) -> DEADPAN at the stranger (dogAt.stare: one ear up, half-lidded, a flat mouth) -> tail wag (dogAt.wag).
import { Pen, INK, blobPts, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, TONGUE, rgba, local, thru, ellPts, glow, tapered, puffPts, cl01 } from "./cast_kit";
import { THROAT, THROAT_DK, tearDrop } from "./cast_yawn";

const TAN = "#d99a56", TAN_DK = "#a8682e", EAR = "#9a5a2a", EAR_DK = "#6e3c1a", MUZ = "#fff6ea", NOSE = "#2a1a1e", COLLAR = "#e8302a";
export type DogS = { awake: number; look: number; yawn: number; stare: number; wag: number; ph: number; lid: number; light: number; happy: number };
/** the head centre (design units) when awake / asleep */
export const DOG_HEAD_UP: P2 = [300, 690], DOG_HEAD_DOWN: P2 = [300, 806];
export const dogHead = (s: DogS): P2 => [300 + 0, DOG_HEAD_DOWN[1] + (DOG_HEAD_UP[1] - DOG_HEAD_DOWN[1]) * s.awake - 30 * s.yawn];

export const drawDog = (p: Pen, s: DogS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, ph = s.ph, y = cl01(s.yawn), aw = cl01(s.awake), H = dogHead(s), a = 108;
  // ---- the tail (behind, screen right): wags between two drawings ----
  const wa = s.wag > 0.05 ? (ph ? 0.55 : -0.25) * s.wag : 0;
  local(p, 420, 900, -0.5 + wa, () => {
    const tl: P2[] = [...thru([0, 0], [60, -60], [70, -150], 10), ...thru([70, -150], [96, -120], [92, -60], 6).slice(1), ...thru([92, -60], [70, 10], [20, 26], 8).slice(1)];
    p.poly(tl, TAN, 5); p.poly([[70, -150], [96, -124], [90, -100], [66, -128]], MUZ, 3.5);
  });
  // ---- the body (a loaf lying facing us) + the chest blaze ----
  const bp = blobPts(300, 900, { a: 190, b: 120, nTop: 2.0, nBot: 3.2, egg: 0.04, asym: 0, rot: 0, noise: 0.01, seed: 7 }, 60);
  p.shadedFill(bp, TAN, TAN_DK, lt, 190, 0.4);
  p.clip(bp, () => p.poly(puffPts(300, 860, 70, 90, 8, 3, 1.08), MUZ, 0));
  p.inkRing(bp, 5, thickAngle(lt), 0.4);
  // ---- the front paws on the bed rim (the chin rests on them when asleep) ----
  for (const sd of [-1, 1]) {
    const px = 300 + sd * 74;
    p.poly([[px - 40, 820], [px + 40, 820], [px + 46, 880], [px - 46, 880]], TAN, 5);
    p.ell(px, 884, 52, 30, MUZ, 5);
    for (let k = -1; k <= 1; k++) p.stroke([[px + k * 16, 870], [px + k * 16, 896]], 3, rgba(INK, 0.6));
  }
  // ---- the red collar + bone tag (under the chin) ----
  const cy = H[1] + 0.86 * a + 0.12 * y * a;
  if (aw > 0.3) {
    p.poly([...thru([300 - 0.72 * a, cy - 14], [300, cy + 14], [300 + 0.72 * a, cy - 14], 10), ...thru([300 + 0.72 * a, cy + 8], [300, cy + 36], [300 - 0.72 * a, cy + 8], 10)], COLLAR, 4.5);
    local(p, 300, cy + 44, ph && s.wag > 0.05 ? 0.12 : -0.05, () => { p.ell(-13, 0, 10, 10, "#ffd23a", 3); p.ell(13, 0, 10, 10, "#ffd23a", 3); p.ell(-13, 16, 10, 10, "#ffd23a", 3); p.ell(13, 16, 10, 10, "#ffd23a", 3); p.poly([[-13, 0], [13, 0], [13, 16], [-13, 16]], "#ffd23a", 0); });
  }
  // ---- the head ----
  const tilt = -0.18 * y + (s.stare > 0.5 ? 0.05 : 0) + (aw < 0.5 ? 0.08 : 0) + s.look * -0.04 * aw;
  local(p, H[0], H[1], tilt, () => {
    // ears: floppy, hanging; flopped BACK in a yawn; one ear UP in the deadpan stare
    for (const sd of [-1, 1]) {
      const up = sd < 0 ? s.stare : 0, back = y;
      // (qa) the pricked-up ear pivots about a root INSIDE the skull edge (the skull covers it): no gap, never a floating leaf
      local(p, sd * (0.86 - 0.3 * up) * a, (-0.55 - 0.18 * up) * a, sd * (0.18 + 0.55 * back) - sd * 2.2 * up * (1 - back), () => {
        const L = 1.25 * a * (1 - 0.25 * back) * (1 - 0.15 * up);
        const ep: P2[] = [[0, 0], ...thru([0, 0], [sd * 0.5 * a, 0.3 * L], [sd * 0.38 * a, L], 10).slice(1), ...thru([sd * 0.38 * a, L], [sd * 0.08 * a, L + 0.12 * a], [-sd * 0.1 * a, 0.9 * L], 8).slice(1), ...thru([-sd * 0.1 * a, 0.9 * L], [-sd * 0.12 * a, 0.4 * L], [-sd * 0.12 * a, 0.05 * L], 8).slice(1)];
        p.poly(ep, EAR, 5); p.clip(ep, () => p.ell(sd * 0.2 * a, 0.75 * L, 0.3 * a, 0.3 * L, rgba(EAR_DK, 0.5), 0));
      });
    }
    // the skull (wide, soft) + the white muzzle
    const hp = blobPts(0, 0, { a, b: 0.88 * a, nTop: 2.1, nBot: 2.4, egg: -0.06, asym: 0, rot: 0, noise: 0.008, seed: 19 }, 60);
    p.shadedFill(hp, TAN, mul(TAN, [0.86, 0.8, 0.82]), lt, a, 0.4);
    p.clip(hp, () => { p.poly(puffPts(0, -0.95 * a, 0.18 * a, 0.5 * a, 5, 9, 1.05), MUZ, 0); }); // the white stripe up the forehead
    p.inkRing(hp, 5, thickAngle(lt), 0.4);
    // eyes
    const ey = -0.18 * a, ex = 0.42 * a, lx = -s.look * 0.6 * aw, ly = s.look > 0 ? -0.35 : 0.1;
    for (const sd of [-1, 1]) {
      const x = sd * ex;
      if (aw < 0.35 || y > 0.25) {
        // asleep: a soft closed curve; yawning: squeezed arcs + crinkles (+ a tear)
        if (y > 0.25) { p.stroke(thru([x - 0.2 * a, ey + 0.04 * a], [x, ey - 0.12 * a], [x + 0.2 * a, ey + 0.04 * a], 8), 9); for (let i = 0; i < 2; i++) p.stroke([[x + sd * 0.24 * a, ey - 0.04 * a + i * 0.08 * a], [x + sd * 0.34 * a, ey - 0.08 * a + i * 0.12 * a]], 4); if (y > 0.7) tearDrop(p, x + sd * 0.26 * a, ey + 0.14 * a, 8, sd * 0.3); }
        else p.stroke(thru([x - 0.18 * a, ey], [x, ey + 0.08 * a], [x + 0.18 * a, ey], 8), 8);
      } else {
        const r = 0.17 * a;
        p.ell(x, ey, r, r * 1.08, INK, 0);
        p.ell(x - 0.05 * a + lx * 0.05 * a, ey - 0.06 * a + ly * 0.04 * a, 0.065 * a, 0.07 * a, WHITE, 0); p.dot(x + 0.06 * a, ey + 0.06 * a, 0.03 * a, WHITE);
        // lids: sleepy-ish when waking, HALF-lidded in the deadpan stare
        const lid = Math.max(s.lid >= 1 ? 1 : 0, 0.55 * s.stare, 0.6 * (1 - cl01((aw - 0.35) / 0.4)));
        if (lid > 0.02) { p.clip(ellPts(x, ey, r + 2, r * 1.08 + 2, 30), () => p.poly([[x - r - 4, ey - r * 1.2], [x + r + 4, ey - r * 1.2], [x + r + 4, ey - r * 1.1 + 2.1 * r * lid], [x - r - 4, ey - r * 1.1 + 2.1 * r * lid]], TAN, 0)); p.stroke([[x - r, ey - r * 1.1 + 2.1 * r * lid], [x + r, ey - r * 1.1 + 2.1 * r * lid]], 6); }
      }
      // brow bumps (sceptical in the stare: one up)
      const by = ey - 0.3 * a - (y > 0.25 ? 0.08 * a : 0) - (sd < 0 && s.stare > 0.5 ? 0.06 * a : 0);
      tapered(p, [x - sd * 0.12 * a, by + (y > 0.25 ? -0.04 * a : 0)], [x + sd * 0.14 * a, by + (s.stare > 0.5 && sd > 0 ? 0.04 * a : 0)], 9, 5, mul(TAN, [0.62, 0.5, 0.45]));
    }
    // ---- the muzzle + mouth ----
    const mz = 0.3 * a, drop = 0.95 * a * y;
    if (y > 0.06) {
      // THE DOG YAWN: the lower jaw drops; inside: the throat, canines, the tongue CURLED up at the tip
      const top = mz + 0.1 * a, bot = mz + 0.3 * a + drop, hw = 0.42 * a + 0.1 * a * y;
      const mp: P2[] = [...thru([-hw, top], [0, top - 0.08 * a], [hw, top], 10), ...thru([hw, top], [hw * 1.05, (top + bot) / 2], [hw * 0.6, bot], 8).slice(1), ...thru([hw * 0.6, bot], [0, bot + 0.1 * a], [-hw * 0.6, bot], 8).slice(1), ...thru([-hw * 0.6, bot], [-hw * 1.05, (top + bot) / 2], [-hw, top], 8).slice(1)];
      // the lower jaw (white chin round the open mouth)
      p.poly(puffPts(0, bot - 0.02 * a, hw * 0.85, 0.22 * a + 0.1 * y * a, 7, 4, 1.04), MUZ, 5);
      p.poly(mp, THROAT, 4.5);
      p.clip(mp, () => {
        glow(p, 0, (top + bot) / 2, hw, THROAT_DK, 0.9);
        for (const sd of [-1, 1]) { p.poly([[sd * hw * 0.62, top - 2], [sd * hw * 0.48, top - 2], [sd * hw * 0.56, top + 0.16 * a]], WHITE, 2.5); p.poly([[sd * hw * 0.5, bot + 4], [sd * hw * 0.36, bot + 4], [sd * hw * 0.44, bot - 0.14 * a]], WHITE, 2.5); }
        // the tongue: long, lolling down the lower jaw and CURLING UP at the tip (the classic dog-yawn curl)
        const tw = hw * 0.62, tb = bot - 0.02 * a, curl = 0.42 * a * y + 0.1 * a;
        const tg: P2[] = [...thru([-tw, tb], [-tw * 1.1, tb - 0.4 * curl], [-tw * 0.55, tb - curl], 8), ...thru([-tw * 0.55, tb - curl], [0, tb - curl * 1.3], [tw * 0.55, tb - curl], 8).slice(1), ...thru([tw * 0.55, tb - curl], [tw * 1.1, tb - 0.4 * curl], [tw, tb], 8).slice(1)];
        p.poly(tg, TONGUE, 3.5);
        p.ell(0, tb - curl * 1.02, tw * 0.5, 0.09 * a, mul(TONGUE, [1.06, 1.04, 1.04]), 3.5);
        p.stroke([[0, tb - curl * 0.9], [0, tb - 0.1 * a]], 3, "#c83a5a");
      });
      p.poly(mp, null, 5);
    }
    // the upper muzzle + the big black nose (stays put)
    p.poly(puffPts(0, mz - 0.02 * a, 0.44 * a, 0.26 * a, 7, 6, 1.04), MUZ, 4.5);
    p.ell(0, mz - 0.16 * a, 0.17 * a, 0.12 * a, NOSE, 4); p.ell(-0.05 * a, mz - 0.2 * a, 0.06 * a, 0.03 * a, rgba(WHITE, 0.6), 0);
    p.stroke([[0, mz - 0.05 * a], [0, mz + 0.08 * a]], 4);
    if (y <= 0.06) {
      if (s.stare > 0.5) p.stroke([[-0.22 * a, mz + 0.12 * a], [0.22 * a, mz + 0.12 * a]], 5); // the deadpan: a flat line
      else {
        p.stroke(thru([-0.3 * a, mz + 0.06 * a], [-0.14 * a, mz + 0.16 * a], [0, mz + 0.08 * a], 8), 5); p.stroke(thru([0, mz + 0.08 * a], [0.14 * a, mz + 0.16 * a], [0.3 * a, mz + 0.06 * a], 8), 5);
        if (s.happy > 0.5) p.poly([[-0.1 * a, mz + 0.13 * a], [0.1 * a, mz + 0.13 * a], [0.08 * a, mz + 0.34 * a], [0, mz + 0.38 * a], [-0.08 * a, mz + 0.34 * a]], TONGUE, 3.5);
      }
    }
    // whisker dots
    for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) p.dot(sd * (0.2 + 0.08 * k) * a, mz - 0.02 * a + (k % 2) * 0.05 * a, 2.6, rgba(INK, 0.5));
  });
  p.ol = olS;
};
