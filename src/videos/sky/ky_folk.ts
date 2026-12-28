// OWNER: cast. WHO IS WHO in "The sky is full of violet": BEAN in a broad striped sweater (tangerine, deep teal, mustard; teal sleeves), plum trousers as wide as the hem, a broad mustard turn-up, flat dark shoes, a flat square straw-yellow cap.
import { Folk, Costume, KY_PAL } from "./story";
export type Hair = "bean";
export type Front = "coat";
/** the bands of the coat from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = KY_PAL, G: [string, string] = [P.tang, P.tangDk], Y: [string, string] = [P.must, P.mustDk], N: [string, string] = [P.teal, P.tealDk];
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.coral, wide: 0.25, out: 0.282, cos: { top: P.teal, dk: P.tealDk, f: "coat", bands: [G, N, Y, G, N], tr: P.plum, trDk: P.plumDk, col: P.must, sh: P.shoe, shDk: P.shoeDk, sl: P.teal, slDk: P.tealDk, cuff: P.must, up: P.must } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
