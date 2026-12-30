// OWNER: cast. WHO IS WHO: BEAN in his closed knit jumper with broad horizontal bands (petrol, marigold, raspberry), strong green trousers as wide as the hem with a broad marigold turn-up, dark flat shoes, NO hat: a broad flat fringe (it has a scene of its own).
import { Folk, Costume, RI_PAL } from "./story";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; brow: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = RI_PAL, R: [string, string] = [P.rasp, P.raspDk], G: [string, string] = [P.gold, P.goldDk], T: [string, string] = [P.petrol, P.petrolDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", glove: P.rasp, wide: 0.25, out: 0.282, cos: { top: P.petrol, dk: P.petrolDk, bands: [R, G, T, R, G], tr: P.green, trDk: P.greenDk, col: P.petrol, sh: P.shoe, shDk: P.shoeDk, sl: P.petrol, slDk: P.petrolDk, cuff: P.gold, up: P.gold } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
