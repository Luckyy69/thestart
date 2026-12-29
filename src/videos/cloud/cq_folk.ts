// OWNER: cast. WHO IS WHO in "That cloud weighs as much as 300 cars": BEAN in a closed yellow raincoat with broad bands (yellow, teal, brick), cobalt trousers as wide as the hem, a broad brick turn-up, flat dark boots, a flat square sailor cap.
import { Folk, Costume, CQ_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the coat from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = CQ_PAL, Y: [string, string] = [P.yel, P.yelDk], N: [string, string] = [P.teal, P.tealDk], B: [string, string] = [P.brick, P.brickDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.teal, wide: 0.25, out: 0.282, cos: { top: P.yel, dk: P.yelDk, f: "coat", bands: [Y, B, Y, N, Y], tr: P.cobalt, trDk: P.cobaltDk, col: P.brick, sh: P.shoe, shDk: P.shoeDk, sl: P.yel, slDk: P.yelDk, cuff: P.brick, up: P.brick } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
