// OWNER: cast. WHO IS WHO: BEAN in his closed knit jumper with broad horizontal bands (teal, coral, marigold), cobalt trousers as wide as the hem with a broad coral turn-up, dark flat shoes, a flat broad straw hat with a teal band.
import { Folk, Costume, CB_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the jacket from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = CB_PAL, C: [string, string] = [P.coral, P.coralDk], G: [string, string] = [P.gold, P.goldDk], T: [string, string] = [P.teal, P.tealDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.teal, wide: 0.25, out: 0.282, cos: { top: P.coral, dk: P.coralDk, f: "coat", bands: [T, C, G, T, C], tr: P.cobalt, trDk: P.cobaltDk, col: P.gold, sh: P.shoe, shDk: P.shoeDk, sl: P.coral, slDk: P.coralDk, cuff: P.gold, up: P.coral } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
