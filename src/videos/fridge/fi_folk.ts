// OWNER: cast. WHO IS WHO in "Fridge again": BEAN in his pyjamas. The trousers are strongly coloured, the front is plain broad stripes, never a line of buttons, never a belt.
import { Folk, Costume, FI_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun";
export type Front = "pyjama";
/** top, its shade, the front's second colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff + turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const P = FI_PAL;
export const SPEC: Record<Folk, Spec> = {
  // a closed pyjama top with broad horizontal stripes in berry red and cream, a straight hem, berry trousers almost as wide as the hem, a broad cream turn-up, flat dark-blue slippers with square toes
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", wide: 0.236, out: 0.264, cos: { top: P.berry, dk: P.berryDk, f: "pyjama", c2: P.cream, tr: P.berry, trDk: P.berryDk, col: P.cream, sh: P.navy, shDk: "#172052", sl: P.berry, slDk: P.berryDk, cuff: P.cream } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
