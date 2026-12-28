// OWNER: cast. WHO IS WHO in "You shocked the door": BEAN in his closed winter coat with broad horizontal bands (emerald, saffron, navy), brick-red trousers as wide as the hem, a broad cream turn-up, flat dark shoes with thick flat soles, a flat square hat.
import { Folk, Costume, ZP_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the coat from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = ZP_PAL, G: [string, string] = [P.emer, P.emerDk], Y: [string, string] = [P.saff, P.saffDk], N: [string, string] = [P.navy, P.navyDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.coral, wide: 0.25, out: 0.282, cos: { top: P.emer, dk: P.emerDk, f: "coat", bands: [N, G, Y, N, G], tr: P.brick, trDk: P.brickDk, col: P.saff, sh: P.shoe, shDk: P.shoeDk, sl: P.emer, slDk: P.emerDk, cuff: P.saff, up: P.cream } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
