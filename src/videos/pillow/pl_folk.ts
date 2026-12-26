// OWNER: cast. WHO IS WHO in "Pillow": BEAN in his pyjamas + two others in their beds. The trousers are strongly coloured, the front is plain broad stripes, never a line of buttons, never a belt.
import { Folk, Costume, PL_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun";
export type Front = "pyjama";
/** top, its shade, the front's second colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff + turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const P = PL_PAL;
const pj = (a: string, b: string, c: string): Cos => ({ top: a, dk: b, f: "pyjama", c2: c, tr: P.plum, trDk: P.plumDk, col: c, sh: P.navy, shDk: "#172052", sl: a, slDk: b, cuff: c });
export const SPEC: Record<Folk, Spec> = {
  // a closed pyjama top with broad horizontal stripes in turquoise and cream, a straight hem, plum trousers almost as wide as the hem, a broad cream turn-up, flat dark-blue slippers with square toes
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", wide: 0.236, out: 0.264, cos: pj(P.turq, P.turqDk, P.cream) },
  mia: { skin: "#c98a62", ear: "#a85a48", lid: "#b0704e", hair: "#2e1a2e", hi: "#5a3658", style: "curls", brow: "#4a2a34", lash: true, wide: 0.236, cos: pj("#f0a02c", "#b05a1c", P.cream) },
  otto: { skin: "#f6c8a6", ear: "#d88470", lid: "#dc9c80", hair: "#d8dcea", hi: "#ffffff", style: "bald", brow: "#a8aec4", mo: "#dfe4f2", wide: 0.236, cos: pj("#d84a7a", "#8e1f56", P.cream) },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
