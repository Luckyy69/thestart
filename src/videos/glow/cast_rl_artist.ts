// OWNER: cast (agent c). THE ARTIST for "Human Ruler" (shot 3): a GENERIC old artist bean: a floppy plum BERET, round spectacles, a small
// curled grey moustache (NO long beard), grey side tufts, a soft pink nose, a paint-smeared cream SMOCK with rolled-up sleeves, a red
// neckerchief, brown trousers + boots, a pencil behind his ear. NOT Leonardo, not any real person. BEAN units (soles y 975, centre x 300,
// the same card scale as BEAN), facing screen-right in a 3/4 view; his arms use the SAME limb renderer (cast_rl_limb) with his own skin +
// smock sleeves (rolled up).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, lerp, glow } from "./cast_kit";
import { RL_PAL } from "./story";
import { UM, mU, ArmS, rlArm, INK_W } from "./cast_rl_limb";

export const ART_SKIN = "#f6caa8", ART_HAIR = "#d4d4dc", ART_TROUSER = "#6a4a3a", ART_BOOT = "#4a2e22", PENCIL = "#ffc83a";
/** his landmarks (units, standing): shoulders, head centre, hips */
export const ART_SH_R = mU(-0.15, 0.98), ART_SH_L = mU(0.15, 0.98), ART_HEAD = mU(0.02, 1.24), ART_HIP = mU(0, 0.52);
export const ART_HEAD_A = 0.2 * UM;
export type ArtistS = {
  light: number; ph: number;
  /** walk cycle phase 0..1 + how much he is walking 0..1 (the bustle) */ step: number; walk: number;
  /** his body's lean (rad) + a bob (units) */ lean: number; bob: number;
  armR: ArmS; armL: ArmS;
  /** eye look (x -1..1, y), a squint 0..1 (one eye, measuring), the mouth */ look: P2; squint: number; mouth: "hmm" | "o" | "smile" | "grin";
  /** a pencil in his L hand (screen-right) 0/1; the pencil behind his ear 0/1; the brows (- = up) */ pencil: number; ear: number; brow: number;
};
/** a pencil in a fist (hand-local: wrist at 0,0, fingers toward -y): sticking out of the thumb side, tip `tip` units long */
export const pencilIn = (p: Pen, ts: number, up = false) => local(p, 0, -24, up ? 0 : ts * 1.35, () => {
  p.poly([[-3.6, 0], [3.6, 0], [3.6, -46], [0, -58], [-3.6, -46]], PENCIL, 3);
  p.poly([[-3.6, -46], [3.6, -46], [0, -58]], "#f4d8b0", 2.5);
  p.poly([[-1.4, -54], [1.4, -54], [0, -58]], INK, 0);
  p.poly(rrect(-3.8, 2, 3.8, 10, 2), "#ff8aa0", 2.5);
});
const smock = (p: Pen, c: P2, lean: number, lt: number) => local(p, c[0], c[1], lean, () => {
  const w0 = 0.15 * UM, w1 = 0.26 * UM, h = 0.62 * UM;
  const pts: P2[] = [[-w0, -h * 0.55], ...thru([-w0, -h * 0.55], [-w1 * 0.95, 0], [-w1, h * 0.45], 10).slice(1), ...thru([-w1, h * 0.45], [0, h * 0.52], [w1, h * 0.45], 10).slice(1), ...thru([w1, h * 0.45], [w1 * 0.95, 0], [w0, -h * 0.55], 10).slice(1), ...thru([w0, -h * 0.55], [0, -h * 0.6], [-w0, -h * 0.55], 6).slice(1)];
  p.gradFill(pts, RL_PAL.smock, mul(RL_PAL.smock, [0.78, 0.76, 0.84]), lt, 0.25);
  p.clip(pts, () => {
    // paint smears (generic dabs)
    for (const [x, y, r, col] of [[-0.6, -0.1, 0.11, "#4a7ad8"], [0.45, 0.2, 0.09, "#e0403a"], [-0.3, 0.32, 0.08, "#ffd23a"], [0.2, -0.28, 0.06, "#2aa84a"], [0.62, -0.05, 0.05, "#b88aff"]] as [number, number, number, string][])
      p.ell(x * w1, y * h, r * UM, r * UM * 0.6, rgba(col, 0.85), 0, 0, 360, x * 2);
    p.stroke(thru([0, -h * 0.5], [0.02 * UM, 0], [0, h * 0.45], 8), 3, rgba(INK, 0.25));
    p.poly(rrect(0.05 * UM, -0.02 * UM, 0.15 * UM, 0.1 * UM, 6), mul(RL_PAL.smock, [0.9, 0.88, 0.9]), 3);
  });
  p.poly(pts, null, 5);
  // the red neckerchief
  p.poly([[-0.07 * UM, -h * 0.56], [0.07 * UM, -h * 0.56], [0.02 * UM, -h * 0.38], [-0.01 * UM, -h * 0.4]], "#e0403a", 4);
});
const artistHead = (p: Pen, s: ArtistS, c: P2) => local(p, c[0], c[1], s.lean * 0.6, () => {
  const a = ART_HEAD_A, lt = s.light, fx = 0.22 * a; // the face turned a little to screen-right (3/4)
  const hp = blobPts(0, 0, headBlob(41, a, 1));
  // grey side tufts behind the head
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) local(p, sd * 0.93 * a, (0.0 + i * 0.16) * a, sd * (0.4 + i * 0.25), () => p.poly([[-0.1 * a, 0], [0, -0.2 * a], [0.1 * a, 0], [0, 0.1 * a]], ART_HAIR, 3.5));
  // the ear (screen-left: we see it on the 3/4 turned head)
  p.ell(-0.95 * a, 0.08 * a, 0.16 * a, 0.22 * a, ART_SKIN, 4);
  p.shadedFill(hp, ART_SKIN, mul(ART_SKIN, [0.9, 0.78, 0.82]), lt, a, 0.4);
  p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, fx + sd * 0.55 * a, 0.35 * a, 0.2 * a, "#ff8a8a", 0.45); });
  p.poly(hp, null, 5.5);
  // the pencil behind his ear
  if (s.ear > 0.5) local(p, -0.9 * a, -0.08 * a, -0.5, () => { p.poly([[-3, 0], [3, 0], [3, -0.34 * a], [0, -0.42 * a], [-3, -0.34 * a]], PENCIL, 3); });
  // eyes behind ROUND SPECTACLES
  const ex = 0.36 * a, ey = -0.08 * a;
  for (const sd of [-1, 1]) {
    const x = fx + sd * ex, sq = sd < 0 ? s.squint : 0;
    p.ell(x, ey, 0.25 * a, 0.25 * a, rgba("#e8f6ff", 0.35), 0);
    if (sq > 0.5) p.stroke([[x - 9, ey + 1], [x + 9, ey - 1]], 5);
    else { p.ell(x + 5 * s.look[0], ey + 3 * s.look[1], 7, 8.5, INK, 0); p.dot(x + 5 * s.look[0] - 2.5, ey + 3 * s.look[1] - 3, 2.4, WHITE); }
    p.ell(x, ey, 0.25 * a, 0.25 * a, null, 4.5);
    p.arc(x, ey, 0.19 * a, 0.19 * a, 200, 250, 3, rgba(WHITE, 0.8));
    // bushy grey brows above the rims
    p.stroke([[x - 16, ey - 0.33 * a + s.brow], [x + 14, ey - 0.36 * a + s.brow - (sd > 0 ? 3 : 0)]], 8, "#b8b8c4"); p.stroke([[x - 16, ey - 0.33 * a + s.brow], [x + 14, ey - 0.36 * a + s.brow - (sd > 0 ? 3 : 0)]], 2.2, rgba(INK, 0.5));
  }
  p.stroke([[fx - ex + 0.25 * a, ey], [fx + ex - 0.25 * a, ey]], 4);
  p.stroke([[fx - ex - 0.25 * a, ey], [-0.95 * a, ey - 6]], 3.5);
  // the soft pink nose + the small curled grey MOUSTACHE (no beard)
  const ny = 0.2 * a;
  p.ell(fx + 0.06 * a, ny, 0.17 * a, 0.14 * a, "#ff9a8a", 4.5);
  p.dot(fx + 0.02 * a, ny - 0.05 * a, 3, rgba(WHITE, 0.8));
  for (const sd of [-1, 1]) {
    const m: P2[] = [...thru([fx + 0.06 * a, ny + 0.14 * a], [fx + 0.06 * a + sd * 0.22 * a, ny + 0.2 * a], [fx + 0.06 * a + sd * 0.36 * a, ny + 0.08 * a], 8), ...thru([fx + 0.06 * a + sd * 0.36 * a, ny + 0.08 * a], [fx + 0.06 * a + sd * 0.25 * a, ny + 0.28 * a], [fx + 0.06 * a, ny + 0.24 * a], 8).slice(1)];
    p.poly(m, "#c4c4cc", 3.5);
    p.arc(fx + 0.06 * a + sd * 0.38 * a, ny + 0.03 * a, 0.05 * a, 0.05 * a, sd > 0 ? 90 : -90, sd > 0 ? 330 : 150, 3.2);
  }
  // the mouth (under the moustache)
  const my = ny + 0.38 * a, mx = fx + 0.06 * a;
  if (s.mouth === "o") p.ell(mx, my, 6, 7, "#5a1424", 3.5);
  else if (s.mouth === "hmm") p.stroke([[mx - 10, my], [mx + 8, my - 2]], 5);
  else if (s.mouth === "smile") p.stroke(thru([mx - 14, my - 3], [mx, my + 5], [mx + 14, my - 3], 8), 5);
  else { const m: P2[] = [...thru([mx - 16, my - 4], [mx, my + 12], [mx + 16, my - 4], 10), ...thru([mx + 16, my - 4], [mx, my + 1], [mx - 16, my - 4], 8).slice(1)]; p.poly(m, "#5a1424", 4); }
  // THE BERET: a floppy plum disc tipped over to screen-left, a little stalk
  local(p, -0.05 * a, -0.78 * a, -0.18, () => {
    const b: P2[] = [...thru([-1.15 * a, 0.1 * a], [-0.5 * a, -0.62 * a], [0.8 * a, -0.4 * a], 12), ...thru([0.8 * a, -0.4 * a], [1.08 * a, 0.0], [0.78 * a, 0.22 * a], 8).slice(1), ...thru([0.78 * a, 0.22 * a], [-0.1 * a, 0.32 * a], [-1.15 * a, 0.1 * a], 10).slice(1)];
    p.gradFill(b, "#7a3a6a", "#4a2048", lt, 0.3); p.poly(b, null, 5);
    p.stroke(thru([-0.9 * a, 0.16 * a], [-0.1 * a, 0.27 * a], [0.72 * a, 0.16 * a], 10), 4, rgba(INK, 0.45));
    p.poly([[-0.06 * a, -0.5 * a], [0.02 * a, -0.68 * a], [0.08 * a, -0.48 * a]], "#7a3a6a", 3.5);
  });
});
/** THE ARTIST (BEAN units) */
export const artistDraw = (p: Pen, s: ArtistS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, by = s.bob;
  // legs + boots (a little bustling walk: two drawings per step on frame pairs come from the step phase)
  for (const sd of [-1, 1]) {
    const sw = s.walk * Math.sin((s.step + (sd > 0 ? 0.5 : 0)) * Math.PI * 2);
    const hip: P2 = [300 + sd * 0.07 * UM, ART_HIP[1] + by], foot: P2 = [300 + sd * 0.09 * UM + sw * 0.11 * UM, 975 - 0.06 * UM - Math.max(0, sw) * 0.05 * UM];
    const knee: P2 = [(hip[0] + foot[0]) / 2 + 0.03 * UM, (hip[1] + foot[1]) / 2];
    p.g.lineCap = "round"; p.stroke(thru(hip, knee, foot, 8), 0.1 * UM + 10, INK); p.stroke(thru(hip, knee, foot, 8), 0.1 * UM, ART_TROUSER);
    local(p, foot[0], foot[1] + 0.04 * UM, 0, () => { p.poly([[-0.05 * UM, 0.03 * UM], [-0.05 * UM, -0.04 * UM], [0.04 * UM, -0.04 * UM], [0.11 * UM, 0], [0.11 * UM, 0.03 * UM]], ART_BOOT, 4.5); p.stroke([[-0.05 * UM, 0.02 * UM], [0.11 * UM, 0.02 * UM]], 3, rgba(WHITE, 0.3)); });
  }
  rlArm(p, s.armR);
  smock(p, [300, mU(0, 0.78)[1] + by], s.lean, lt);
  // the head on a little neck
  const hc: P2 = [ART_HEAD[0] + Math.sin(s.lean) * 0.4 * UM, ART_HEAD[1] + by];
  p.poly(rrect(hc[0] - 0.05 * UM, hc[1] + 0.1 * UM, hc[0] + 0.05 * UM, hc[1] + 0.26 * UM, 10), ART_SKIN, 4.5);
  artistHead(p, s, hc);
  rlArm(p, s.armL);
  p.ol = olS;
};
void lerp; void INK_W;
