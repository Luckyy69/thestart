// OWNER: cast. WHO IS WHO in "Waffle": BEAN, candidate of the show: a wide cobalt shirt-jacket, open over a white sweater with one straight hem, coral-red trousers almost as wide, broad turn-ups, dark flat shoes, hair combed for television.
import { Folk, Costume, WF_PAL } from "./story";
export type Hair = "tv";
export type Front = "show";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; turn: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; wide: number; out: number; cos: Cos; glove?: string; lash?: boolean };
const P = WF_PAL;
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "tv", brow: "#9a6a48", wide: 0.25, out: 0.268, cos: { top: P.white, dk: P.whiteDk, f: "show", c2: P.jacket, tr: P.red, trDk: P.redDk, col: "#ffffff", sh: "#2c2560", shDk: "#17123c", sl: P.jacket, slDk: P.jacketDk, cuff: "#ffffff", turn: P.turn } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
