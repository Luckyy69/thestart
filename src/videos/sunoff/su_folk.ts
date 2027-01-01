// OWNER: cast. WHO IS WHO: BEAN at lunch: a closed knit jumper with broad horizontal bands (tangerine, teal, plum), strong cherry-red trousers nearly as wide as the hem with a broad plum turn-up, dark flat shoes, a broad flat square
// sky-blue sun visor cap. THE NEIGHBOURS: two more lunch guests with flat square hats.
import { Folk, Costume, SU_PAL } from "./story";
export type Hair = "bean" | "long";
export type Front = "coat";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type HatK = "visor" | "box" | "flat" | "pill";
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos; dress?: boolean; /** the head's own scale */ hs?: number; hat: [HatK, string, string, string, string, string] };
const P = SU_PAL; type C2 = [string, string];
const O: C2 = ["#ff8a1f", "#d85a14"], T: C2 = ["#12a8a0", "#0a6f78"], V: C2 = ["#8a2c78", "#561650"], Y: C2 = ["#ffc93a", "#e0921c"], R: C2 = ["#d8284c", "#941238"], G: C2 = ["#2f9c5a", "#136044"], B: C2 = ["#3f7cf0", "#2140a4"], K: C2 = ["#ff6f9c", "#cc3a72"];
const cos = (b: C2[], tr: C2, sl: C2, cuff: C2, up: string): Cos => ({ top: sl[0], dk: sl[1], f: "coat", bands: b, tr: tr[0], trDk: tr[1], col: cuff[0], sh: P.shoe, shDk: P.shoeDk, sl: sl[0], slDk: sl[1], cuff: cuff[0], up });
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", style: "bean", glove: "#ffc93a", wide: 0.25, out: 0.282, cos: cos([O, V, T, O, V], R, O, T, "#8a2c78"), hat: ["visor", "#6cc4ff", "#2f86e0", "#1f4fb0", "#163a86", "#d8f2ff"] },
  g0: { skin: "#d8956a", ear: "#a8604a", lid: "#bc7a56", hair: "#3c2438", hi: "#6a4460", brow: "#5a3444", style: "long", lash: true, glove: "#3f7cf0", wide: 0.25, out: 0.282, cos: cos([K, Y, K, Y, K], B, K, B, "#ffc93a"), hat: ["box", ...G, ...Y, "#c8ffd0"] },
  g1: { skin: "#8a5638", ear: "#64382a", lid: "#74462e", hair: "#a89ac8", hi: "#dcd2f0", brow: "#8a7cb0", style: "bean", mo: "#cfc4ec", glove: "#ff8a1f", wide: 0.25, out: 0.282, cos: cos([B, Y, G, B, Y], V, B, Y, "#ff8a1f"), hat: ["flat", ...R, ...Y, "#ffc0d8"] },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
