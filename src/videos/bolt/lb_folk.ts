// OWNER: cast. WHO IS WHO: BEAN in his closed knit jumper with broad horizontal bands (sky blue, brick red, yellow), strong bottle-green trousers as wide as the hem with a broad yellow turn-up, dark flat shoes, the broad square-brimmed brown weather hat.
import { Folk, Costume, LB_PAL } from "./story";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; brow: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = LB_PAL, S: [string, string] = [P.sky, P.skyDk], B: [string, string] = [P.brick, P.brickDk], Y: [string, string] = [P.yellow, P.yellowDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", glove: P.brick, wide: 0.25, out: 0.282, cos: { top: P.sky, dk: P.skyDk, bands: [B, S, Y, B, S], tr: P.green, trDk: P.greenDk, col: P.yellow, sh: P.shoe, shDk: P.shoeDk, sl: P.sky, slDk: P.skyDk, cuff: P.yellow, up: P.yellow } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
