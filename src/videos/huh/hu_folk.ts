// OWNER: cast. WHO IS WHO in "What?!": BEAN in his striped jumper, the LION in his waistcoat. The trousers are strongly coloured, the front is plain broad stripes, never a line of buttons, never a belt.
import { Folk, Costume, HU_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "lion";
export type Front = "jumper" | "vest";
/** top, its shade, the front's second colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff + turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; c2Dk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const P = HU_PAL;
export const SPEC: Record<Folk, Spec> = {
  // a closed knitted jumper with broad horizontal stripes in petrol and mustard, brick-red trousers as wide as the hem, a broad cream turn-up, flat brown shoes, a flat square knitted cap
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", wide: 0.24, out: 0.268, cos: { top: P.petrol, dk: P.petrolDk, f: "jumper", c2: P.mustard, c2Dk: P.mustardDk, tr: P.brick, trDk: P.brickDk, col: P.mustard, sh: P.shoe, shDk: P.shoeDk, sl: P.petrol, slDk: P.petrolDk, cuff: P.mustard } },
  // the lion: broad and boxy, a closed violet waistcoat with lilac bands, violet sleeves, bottle-green trousers as wide as he is, a small flat hat
  lion: { skin: "#ffc862", ear: "#e08a3a", lid: "#e8a548", hair: "#c8501e", hi: "#f08a3c", style: "lion", brow: "#7a2c14", glove: "#ffc862", wide: 0.3, out: 0.335, cos: { top: P.violet, dk: P.violetDk, f: "vest", c2: P.lilac, c2Dk: P.lilacDk, tr: P.bottle, trDk: P.bottleDk, col: P.cream, sh: "#3a2458", shDk: "#22143a", sl: P.violet, slDk: P.violetDk, cuff: P.lilac } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
