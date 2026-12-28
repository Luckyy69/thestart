// OWNER: cast. WHO IS WHO in "Mirrors do NOT flip left and right": BEAN in his closed travel coat, the BEAR in his conductor's coat. The trousers are strongly coloured, the front is plain broad bands, never a line of buttons, never a belt.
import { Folk, MX_PAL } from "./story";
export type Hair = "bean" | "moose";
export type Front = "parade" | "coat";
/** top (his right half), its shade, the left half + its shade, the front's bands, trousers, their shade, collar, shoes, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; topL: string; dkL: string; f: Front; c2: string; tr: string; trDk: string; c2Dk: string; col: string; sh: string; shDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const P = MX_PAL;
export const SPEC: Record<Folk, Spec> = {
  // a closed parade coat, one half turquoise, one half orange, broad navy bands right across, square gold shoulder boards, plum trousers as wide as the hem, a broad yellow turn-up, flat dark shoes
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", wide: 0.25, out: 0.278, cos: { top: P.turq, dk: P.turqDk, topL: P.orange, dkL: P.orangeDk, f: "parade", c2: P.navy, c2Dk: P.navyDk, tr: P.plum, trDk: P.plumDk, col: P.gold, sh: P.shoe, shDk: P.shoeDk, cuff: P.gold, up: P.gold } },
  // the moose: broad and square, a raspberry coat with two gold bands, a flat silk scarf, teal trousers as wide as he is
  moose: { skin: P.fur, ear: "#6e3a26", lid: "#7e4628", hair: P.furDk, hi: "#c08450", style: "moose", brow: "#33161a", glove: "#7a4628", wide: 0.34, out: 0.37, cos: { top: P.rasp, dk: P.raspDk, topL: P.rasp, dkL: P.raspDk, f: "coat", c2: P.gold, c2Dk: P.goldDk, tr: "#12707e", trDk: "#0a4458", col: P.silk, sh: "#2c1a3e", shDk: "#180e26", cuff: P.gold, up: P.gold } },
};
/** the same clothes turned inside out: pale checked linings, red seams */
const INV = (c: Cos, bean: boolean): Cos => ({ ...c, top: bean ? P.linT : "#7cd0f4", dk: bean ? P.linTDk : "#3c84cc", topL: bean ? P.linO : "#7cd0f4", dkL: bean ? P.linODk : "#3c84cc", c2: "#8d94cc", c2Dk: "#6a70ac", tr: bean ? P.linTr : "#5cb8b8", trDk: bean ? P.linTrDk : "#348490", up: "#ffe9a0", cuff: "#ffe9a0", col: bean ? "#ffe9a0" : "#ffe08a" });
const IN: Record<Folk, Cos> = { bean: INV(SPEC.bean.cos, true), moose: INV(SPEC.moose.cos, false) };
export const cosOf = (w: Folk, inv: number): Cos => (inv > 0.5 ? IN[w] : SPEC[w].cos);
