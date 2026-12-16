// OWNER: cast (agent c). BEAN's NOSES for "Two Noses" (drawn in his head's local frame, head units: the head centre at 0,0, B_A = 114 =
// the head radius): his own red nose ball (cast_nb noseDraw: the same ball + nostrils in every shot), and THE SECOND NOSE:
//   clown  the clip-on CLOWN NOSE (hook + follow): a bigger, glossier foam ball on a thin black ELASTIC round his head; while it is on,
//          his own nose sits a little screen-left so the PAIR sits centred under his eyes (it springs back with a boing when it is off)
//   twin   THE MEME's second nose: an IDENTICAL red ball beside his own (the felt nose made real); the SIREN lights one or the other
// Both noses keep clear of the eyes (they sit just under the lower lids) and the mouth (above the lip line).
import { Pen } from "../bridge/toon";
import { P2, rgba, glow, thru } from "./cast_kit";
import { TN_PAL } from "./story";

/** THE PAIR layouts (head units): the hook's own + clown, the meme's twins, the ghost nose's spot (fx) */
// (QA fix A4) the hook's pair: two BIG, clearly SEPARATE red balls side by side (a visible gap between them), below the eyes; the grin
// drops (NbHeadS.mouthDy) while the pair is on so neither ball touches it
// (QA fix B6) the ghost nose sits BESIDE the real one (screen-right, a touch lower: below the eye line, clear of the peeking eye)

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


