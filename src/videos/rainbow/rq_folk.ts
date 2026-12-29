// OWNER: cast. WHO IS WHO: BEAN in his closed knit jacket with broad horizontal bands (burgundy, petrol, ochre), plum trousers as wide as the hem with a broad ochre turn-up, flat dark boots, a flat square cap.
import { Folk, Costume, RQ_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the jacket from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = RQ_PAL, B: [string, string] = [P.burg, P.burgDk], Y: [string, string] = [P.ochre, P.ochreDk], T: [string, string] = [P.petrol, P.petrolDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: "#c0284e", wide: 0.25, out: 0.282, cos: { top: P.burg, dk: P.burgDk, f: "coat", bands: [T, Y, B, T, B], tr: P.plum, trDk: P.plumDk, col: P.ochre, sh: P.shoe, shDk: P.shoeDk, sl: P.burg, slDk: P.burgDk, cuff: P.ochre, up: P.ochre } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
