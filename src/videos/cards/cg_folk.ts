// OWNER: cast. WHO IS WHO: BEAN in a closed knit jumper with broad horizontal bands (plum, mint, apricot), royal-blue trousers as wide as the hem with a broad apricot turn-up, flat dark shoes, a broad flat square green captain's hat (no emblem);
// MIA (crimson and gold, a low square pillbox hat) and TOM (teal and rose, a broad flat cap) beside him at the long table.
import { Folk, Costume, CG_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = CG_PAL, V: [string, string] = [P.plum, P.plumDk], M: [string, string] = [P.mint, P.mintDk], A: [string, string] = [P.apr, P.aprDk], C: [string, string] = ["#e0385a", "#8c1a48"], G: [string, string] = ["#ffc63a", "#d07a1c"], T: [string, string] = ["#1fa6b4", "#0c5a78"], R: [string, string] = ["#ff8aa0", "#c04470"];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.mint, wide: 0.25, out: 0.282, cos: { top: P.plum, dk: P.plumDk, f: "coat", bands: [A, V, M, A, V], tr: P.royal, trDk: P.royalDk, col: P.apr, sh: P.shoe, shDk: P.shoeDk, sl: P.plum, slDk: P.plumDk, cuff: P.mint, up: P.apr } },
  mia: { skin: "#e8ac80", ear: "#c07858", lid: "#cc8c66", hair: "#3c2438", hi: "#6a4460", style: "bean", brow: "#5a3444", lash: true, glove: G[0], wide: 0.25, out: 0.282, cos: { top: C[0], dk: C[1], f: "coat", bands: [G, C, C, G, C], tr: "#4a48c8", trDk: "#2a2478", col: G[0], sh: P.shoe, shDk: P.shoeDk, sl: C[0], slDk: C[1], cuff: G[0], up: G[0] } },
  tom: { skin: "#ffd2b8", ear: "#e88a7a", lid: "#f0a890", hair: "#d86a2c", hi: "#ff9a4a", style: "bean", brow: "#b8542c", glove: T[0], wide: 0.25, out: 0.282, cos: { top: T[0], dk: T[1], f: "coat", bands: [R, T, G, R, T], tr: "#8a3ab0", trDk: "#4a1c70", col: R[0], sh: P.shoe, shDk: P.shoeDk, sl: T[0], slDk: T[1], cuff: R[0], up: R[0] } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
