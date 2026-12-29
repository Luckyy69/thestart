// OWNER: cast. WHO IS WHO: BEAN in a closed knit jumper with broad horizontal bands (violet, turquoise, orange), emerald trousers as wide as the hem with a broad violet turn-up, flat dark shoes, a broad flat orange cap;
// the KNIGHT (steel blue and gold, a broad open flat helmet, no weapon) and the KING (crimson and gold, a low broad crown): the queue.
import { Folk, Costume, WR_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = WR_PAL, V: [string, string] = [P.vio, P.vioDk], O: [string, string] = [P.org, P.orgDk], T: [string, string] = [P.turq, P.turqDk], S: [string, string] = ["#5a86c8", "#34549a"], G: [string, string] = ["#ffc42e", "#d07a1c"], C: [string, string] = ["#d82a4a", "#8a1440"], N: [string, string] = ["#fff0d8", "#d8a8a0"];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.turq, wide: 0.25, out: 0.282, cos: { top: P.vio, dk: P.vioDk, f: "coat", bands: [O, V, T, O, V], tr: P.emer, trDk: P.emerDk, col: P.org, sh: P.shoe, shDk: P.shoeDk, sl: P.vio, slDk: P.vioDk, cuff: P.org, up: P.vio } },
  knight: { skin: "#f4c09a", ear: "#d88068", lid: "#e0a080", hair: "#4a2c3c", hi: "#7a4a58", style: "bean", brow: "#6a4048", glove: "#34549a", wide: 0.25, out: 0.282, cos: { top: S[0], dk: S[1], f: "coat", bands: [G, S, S, G, S], tr: "#c8304a", trDk: "#7a1840", col: G[0], sh: P.shoe, shDk: P.shoeDk, sl: S[0], slDk: S[1], cuff: G[0], up: G[0] } },
  king: { skin: "#ffd2b8", ear: "#e88a7a", lid: "#f0a890", hair: "#d86a2c", hi: "#ff9a4a", style: "bean", brow: "#b8542c", glove: "#ffc42e", wide: 0.26, out: 0.292, cos: { top: C[0], dk: C[1], f: "coat", bands: [N, C, G, C, C], tr: "#3a4ac8", trDk: "#22287a", col: N[0], sh: P.shoe, shDk: P.shoeDk, sl: C[0], slDk: C[1], cuff: N[0], up: G[0] } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
