// OWNER: cast. WHO IS WHO: BEAN the overexcited commentator: closed knit jumper with broad horizontal bands (hot pink, navy, lemon), strong emerald trousers as wide as the hem with a broad navy turn-up, dark flat shoes, a broad flat square orange reporter's hat.
import { Folk, Costume, SD_PAL } from "./story";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; brow: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = SD_PAL, K: [string, string] = [P.pink, P.pinkDk], N: [string, string] = [P.navy, P.navyDk], L: [string, string] = [P.lemon, P.lemonDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", glove: P.glove, wide: 0.25, out: 0.282, cos: { top: P.pink, dk: P.pinkDk, bands: [K, L, N, K, L], tr: P.emerald, trDk: P.emeraldDk, col: P.navy, sh: P.shoe, shDk: P.shoeDk, sl: P.pink, slDk: P.pinkDk, cuff: P.lemon, up: P.navy } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
