// OWNER: cast. WHO IS WHO: BEAN in his closed knit jumper with broad horizontal bands (lime, lilac, orange), strong cobalt trousers as wide as the hem with a broad orange turn-up, dark flat shoes, the flat square raspberry cap of a museum guide.
import { Folk, Costume, SK_PAL } from "./story";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; brow: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = SK_PAL, L: [string, string] = [P.lime, P.limeDk], V: [string, string] = [P.lilac, P.lilacDk], O: [string, string] = [P.orange, P.orangeDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", glove: P.glove, wide: 0.25, out: 0.282, cos: { top: P.lilac, dk: P.lilacDk, bands: [V, L, O, V, L], tr: P.cobalt, trDk: P.cobaltDk, col: P.orange, sh: P.shoe, shDk: P.shoeDk, sl: P.lilac, slDk: P.lilacDk, cuff: P.orange, up: P.orange } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
