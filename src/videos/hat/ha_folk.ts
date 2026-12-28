// OWNER: cast. WHO IS WHO in "The yellow hat": BEAN in his broad striped jersey (cobalt, coral, bottle green), rust-red trousers as wide as the hem with a broad cobalt turn-up, flat dark shoes; the people of the canal city, each in two strong colours of their own.
import { Folk, Costume, HA_PAL } from "./story";
export type Hair = "bean" | "bob" | "short";
export type Front = "coat";
/** the bands of the top from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; /** the hat's size */ hat: number; old?: number; cos: Cos };
const P = HA_PAL, c2 = (a: string, b: string): [string, string] => [a, b], B = c2(P.cobalt, P.cobaltDk), R = c2(P.coral, P.coralDk), G = c2(P.green, P.greenDk), T = c2(P.teal, P.tealDk), U = c2(P.plum, P.plumDk), K = c2(P.pink, P.pinkDk), Y = c2(P.sky, P.skyDk);
const cos = (bands: [string, string][], sl: [string, string], cuff: string, tr: [string, string], up: string, col: string): Cos => ({ top: bands[4][0], dk: bands[4][1], f: "coat", bands, tr: tr[0], trDk: tr[1], col, sh: P.shoe, shDk: P.shoeDk, sl: sl[0], slDk: sl[1], cuff, up });
const RU = c2(P.rust, P.rustDk);
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", glove: P.coral, wide: 0.25, out: 0.282, hat: 1, cos: cos([B, R, B, G, B], B, P.coral, RU, P.cobalt, P.coral) },
  baker: { skin: "#f4b78e", ear: "#d8786a", lid: "#e0946e", hair: "#3a2436", hi: "#6a4458", style: "short", brow: "#7a4c3c", mo: "#3a2436", glove: P.teal, wide: 0.27, out: 0.3, hat: 0.84, cos: cos([K, K, T, K, K], K, P.teal, T, P.pink, P.teal) },
  rosa: { skin: "#a86a4c", ear: "#8a4a3a", lid: "#8e5640", hair: "#2a1a34", hi: "#5a3a60", style: "bob", brow: "#4a2a24", lash: true, glove: P.pink, wide: 0.25, out: 0.28, hat: 0.84, cos: cos([T, T, R, T, T], T, P.coral, U, P.teal, P.coral) },
  opa: { skin: "#ffd2b4", ear: "#e88a78", lid: "#f0a88c", hair: "#dfe4f4", hi: "#ffffff", style: "short", brow: "#c4a89a", mo: "#eef0fa", glove: P.plum, wide: 0.25, out: 0.28, hat: 0.84, cos: cos([U, Y, U, Y, U], U, P.sky, RU, P.plum, P.sky) },
  nils: { skin: "#ffd8b8", ear: "#e8907a", lid: "#f0b08c", hair: "#d8622a", hi: "#f8985a", style: "bean", brow: "#b8582e", glove: P.cobalt, wide: 0.25, out: 0.28, hat: 0.84, cos: cos([G, G, K, G, G], G, P.pink, B, P.green, P.pink) },
  mimi: { skin: "#ffd0b0", ear: "#e8887a", lid: "#eea68a", hair: "#8a2f3a", hi: "#c4585a", style: "bob", brow: "#8a4a40", glass: "#e0506a", lash: true, glove: P.green, wide: 0.25, out: 0.28, hat: 0.84, cos: cos([Y, R, Y, R, Y], Y, P.coral, G, P.sky, P.coral) },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
