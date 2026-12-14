// OWNER: cast (agent c). BEAN's NOSES for "Two Noses" (drawn in his head's local frame, head units: the head centre at 0,0, B_A = 114 =
// the head radius): his own red nose ball (cast_nb noseDraw: the same ball + nostrils in every shot), and THE SECOND NOSE:
//   clown  the clip-on CLOWN NOSE (hook + follow): a bigger, glossier foam ball on a thin black ELASTIC round his head; while it is on,
//          his own nose sits a little screen-left so the PAIR sits centred under his eyes (it springs back with a boing when it is off)
//   twin   THE MEME's second nose: an IDENTICAL red ball beside his own (the felt nose made real); the SIREN lights one or the other
// Both noses keep clear of the eyes (they sit just under the lower lids) and the mouth (above the lip line).
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, glow, local, thru, cl01 } from "./cast_kit";
import { NbHeadS, noseDraw, NOSE_Y, NOSE_RX, NOSE_RY, NZ } from "./cast_nb";
import { B_A } from "./cast_bean";
import { TN_PAL } from "./story";

/** the own nose's resting centre (head units) + its drawn radius */
export const NOSE0: P2 = [0, NOSE_Y];
export const NOSE_RU = NOSE_RX * NZ;
/** the clown nose radius (CLOWN_D / NOSE_D of his nose) */
export const CLOWN_RU = NOSE_RU * 1.3;
/** THE PAIR layouts (head units): the hook's own + clown, the meme's twins, the ghost nose's spot (fx) */
// (QA fix A4) the hook's pair: two BIG, clearly SEPARATE red balls side by side (a visible gap between them), below the eyes; the grin
// drops (NbHeadS.mouthDy) while the pair is on so neither ball touches it
export const PAIR_OWN: P2 = [-25, 36], PAIR_CLOWN: P2 = [30, 37];
export const TWIN_L: P2 = [-18.5, 28], TWIN_R: P2 = [18.5, 28];
// (QA fix B6) the ghost nose sits BESIDE the real one (screen-right, a touch lower: below the eye line, clear of the peeking eye)
export const GHOST_AT: P2 = [37, 37];

export type NoseSpec = {
  /** the own nose centre (head units) + its scale; sq = the rub squash (-1..1); boing = a jiggle (-1..1) */
  own: P2; sq?: number; boing?: number;
  /** the second nose (k 0 = off .. 1) */
  second?: { at: P2; kind: "clown" | "twin"; k: number; boing?: number };
  /** the clown nose's elastic round his head 0..1 */
  elastic?: number;
  /** THE SIREN: [own, second] glow 0..1 */
  glow?: [number, number];
};

/** the glossy CLOWN ball (centre 0,0, radius r) */
export const clownBall = (p: Pen, r: number, glowK = 0) => {
  const g = p.g;
  if (glowK > 0.01) glow(p, 0, 0, r * 2.4, "#ff4a4a", 0.55 * glowK);
  p.ell(0, 0, r, r, TN_PAL.clown, 4.5);
  p.clip([...Array(32)].map((_, i) => [Math.cos((i / 32) * Math.PI * 2) * r, Math.sin((i / 32) * Math.PI * 2) * r] as P2), () => {
    const gr = g.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.1);
    gr.addColorStop(0, "#ff7a7a"); gr.addColorStop(0.55, TN_PAL.clown); gr.addColorStop(1, TN_PAL.noseDk);
    g.fillStyle = gr; g.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);
    p.ell(r * 0.15, r * 0.6, r * 0.8, r * 0.35, rgba("#7a0a1a", 0.25), 0);
  });
  p.ell(0, 0, r, r, null, 4.5);
  p.ell(-r * 0.38, -r * 0.42, r * 0.3, r * 0.2, rgba("#ffffff", 0.92), 0, 0, 360, -0.5);
  p.dot(r * 0.28, -r * 0.5, r * 0.07, rgba("#ffffff", 0.8));
  p.stroke(thru([r * 0.55, r * 0.35], [r * 0.72, 0], [r * 0.6, -r * 0.3], 6), 2.2, rgba(TN_PAL.clownHi, 0.55));
};

/** the siren light on a nose: a hot core + rays (k 0..1) */
const sirenLit = (p: Pen, r: number, k: number) => {
  if (k <= 0.01) return;
  const g = p.g, gr = g.createRadialGradient(-r * 0.1, -r * 0.15, 0, 0, 0, r * 1.05);
  gr.addColorStop(0, rgba("#ffffff", 0.95 * k)); gr.addColorStop(0.35, rgba("#ffd0d0", 0.75 * k)); gr.addColorStop(1, rgba("#ff3a3a", 0));
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * 1.05, 0, Math.PI * 2); g.fill();
};

/** the noses (head-local; call AFTER nbHead with noseHide) */
export const tnNoses = (p: Pen, s: NbHeadS, N: NoseSpec) => {
  const sq = N.sq ?? 0, bo = N.boing ?? 0, gl = N.glow ?? [0, 0];
  const sec = N.second && N.second.k > 0.01 ? N.second : undefined;
  // the elastic (behind the balls): from the clown ball's sides round to his ears (the left strand passes under his own nose, over the lip)
  if (sec && sec.kind === "clown" && (N.elastic ?? 0) > 0.01) {
    const e = cl01(N.elastic ?? 0), c = sec.at, r = CLOWN_RU * sec.k, ow = N.own;
    // (QA fix A4) a THIN elastic: from the clown ball's sides straight back to the ears (the left strand runs BEHIND his own nose ball)
    const left = thru([c[0] - r * 0.8, c[1] + 2], [ow[0], ow[1] + 3], [-0.93 * B_A, 0.36 * B_A], 12);
    const right = thru([c[0] + r * 0.8, c[1] + 2], [c[0] + r + 0.1 * B_A, c[1] + 4], [0.93 * B_A, 0.36 * B_A], 10);
    p.g.save(); p.g.globalAlpha *= e;
    for (const L of [left, right]) { p.stroke(L, 3.2, TN_PAL.elastic); p.stroke(L.map(([x, y]) => [x, y - 0.8] as P2), 1, rgba("#6a5a7a", 0.7)); }
    p.g.restore();
  }
  // glow halos first (behind both balls)
  const own = N.own;
  if (gl[0] > 0.01) glow(p, own[0], own[1], NOSE_RU * 2.6, "#ff3030", 0.6 * gl[0]);
  if (sec && gl[1] > 0.01) glow(p, sec.at[0], sec.at[1], NOSE_RU * 2.6, "#ff3030", 0.6 * gl[1]);
  // the own nose (the same ball as every shot), squashing with the rub / the boing
  const kx = 1 + 0.07 * Math.abs(sq) + 0.1 * bo, ky = 1 - 0.07 * Math.abs(sq) - 0.1 * bo;
  local(p, own[0], own[1] + 2.2 * sq, 0, () => {
    noseDraw(p, s, 0, 0);
    if (gl[0] > 0.01) sirenLit(p, NOSE_RU, gl[0]);
    if (sec && sec.kind === "twin" && gl[1] > 0.3) alpha(p, 0.3 * gl[1], () => p.ell(0, 0, NOSE_RU, NOSE_RY * NZ, "#3a0a1a", 0));
  }, kx, ky);
  if (sec) {
    const b2 = sec.boing ?? 0;
    if (sec.kind === "clown") local(p, sec.at[0], sec.at[1] + 3 * b2, 0.15 * b2, () => clownBall(p, CLOWN_RU), sec.k * (1 - 0.08 * b2), sec.k * (1 + 0.08 * b2));
    else local(p, sec.at[0], sec.at[1], 0, () => {
      noseDraw(p, s, 0, 0);
      if (gl[1] > 0.01) sirenLit(p, NOSE_RU, gl[1]);
      if (gl[0] > 0.3) alpha(p, 0.3 * gl[0], () => p.ell(0, 0, NOSE_RU, NOSE_RY * NZ, "#3a0a1a", 0));
    }, sec.k);
  }
  void INK;
};
const alpha = (p: Pen, a: number, fn: () => void) => { const g = p.g; g.save(); g.globalAlpha *= cl01(a); fn(); g.restore(); };
