// OWNER: cast. WHO IS WHO in "42 FOLDS to the MOON": BEAN, the young inventor: a closed lab-style jumper-coat with broad horizontal bands (tomato, mint, navy), mustard trousers as wide as the hem with a broad navy turn-up, flat dark shoes, a flat square cap folded from squared paper.
import { Folk, Costume, FQ_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the coat from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = FQ_PAL, A: [string, string] = [P.tom, P.tomDk], G: [string, string] = [P.mint, P.mintDk], N: [string, string] = [P.navy, P.navyDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: "#1fb096", wide: 0.25, out: 0.282, cos: { top: P.tom, dk: P.tomDk, f: "coat", bands: [A, G, N, A, G], tr: P.must, trDk: P.mustDk, col: P.navy, sh: P.shoe, shDk: P.shoeDk, sl: P.tom, slDk: P.tomDk, cuff: P.navy, up: P.navy } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
