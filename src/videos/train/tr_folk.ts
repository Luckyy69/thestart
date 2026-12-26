// OWNER: cast. WHO IS WHO in "Your train isn't moving": BEAN in his closed travel coat, the BEAR in his conductor's coat. The trousers are strongly coloured, the front is plain broad bands, never a line of buttons, never a belt.
import { Folk, Costume, TR_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "bear";
export type Front = "coat" | "uniform";
/** top, its shade, the front's second colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; c2Dk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const P = TR_PAL;
export const SPEC: Record<Folk, Spec> = {
  // a closed travel coat with broad horizontal bands in forest green and cream, rust-red trousers as wide as the hem, a broad cream turn-up, flat dark shoes, a flat square travel hat
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", wide: 0.25, out: 0.278, cos: { top: P.green, dk: P.greenDk, f: "coat", c2: P.cream, c2Dk: P.creamDk, tr: P.rust, trDk: P.rustDk, col: P.ochre, sh: P.shoe, shDk: P.shoeDk, sl: P.green, slDk: P.greenDk, cuff: P.ochre, up: P.cream } },
  // the bear: broad and square, a closed plum coat with two mustard bands, teal trousers as wide as he is
  bear: { skin: P.fur, ear: "#7a3e2a", lid: "#8e4e30", hair: P.furDk, hi: "#c88450", style: "bear", brow: "#3a1a18", glove: "#8a4c2e", wide: 0.33, out: 0.36, cos: { top: "#7a3aa8", dk: "#43206e", f: "uniform", c2: P.mustard, c2Dk: P.mustardDk, tr: P.teal, trDk: P.tealDk, col: P.mustard, sh: "#2c1a3e", shDk: "#180e26", sl: "#7a3aa8", slDk: "#43206e", cuff: P.mustard, up: P.mustard } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
