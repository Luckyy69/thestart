// OWNER: cast. WHO IS WHO: BEAN on holiday: a closed knit jumper with broad horizontal bands (coral, mint, midnight blue), strong petrol trousers nearly as wide as the hem with a broad coral turn-up, dark flat shoes, a broad flat square-brimmed
// white-and-coral sun hat with square sunglasses pushed up on its band. THE TOURISTS: two more guests with flat square hats.
import { Folk, Costume, VN_PAL } from "./story";
export type Hair = "bean" | "long";
export type Front = "coat";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type HatK = "crown" | "wide" | "pill" | "cap" | "box" | "band" | "flat" | "sun";
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos; dress?: boolean; /** the head's own scale */ hs?: number; hat: [HatK, string, string, string, string, string] };
const P = VN_PAL; type C2 = [string, string];
const O: C2 = [P.coral, P.coralDk], M: C2 = [P.mint, P.mintDk], N: C2 = [P.mid, P.midDk], Y: C2 = ["#ffc22a", "#e08a1c"], R: C2 = ["#d8366c", "#94205c"], G: C2 = ["#2f9c5a", "#136044"], B: C2 = ["#3f7cf0", "#2140a4"], V: C2 = ["#7a3cb0", "#46207c"], L: C2 = ["#b98cf0", "#7a50c4"];
const cos = (b: C2[], tr: C2, sl: C2, cuff: C2, up: string): Cos => ({ top: sl[0], dk: sl[1], f: "coat", bands: b, tr: tr[0], trDk: tr[1], col: cuff[0], sh: P.shoe, shDk: P.shoeDk, sl: sl[0], slDk: sl[1], cuff: cuff[0], up });
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", style: "bean", glove: P.mint, wide: 0.25, out: 0.282, cos: cos([O, N, M, O, N], [P.petrol, P.petrolDk], O, N, P.coral), hat: ["sun", "#fff8ec", "#f0c8b8", P.coral, P.coralDk, "#ffffff"] },
  g0: { skin: "#d8956a", ear: "#a8604a", lid: "#bc7a56", hair: "#3c2438", hi: "#6a4460", brow: "#5a3444", style: "long", lash: true, glove: "#ffc22a", wide: 0.25, out: 0.282, cos: cos([Y, G, Y, G, Y], R, G, Y, "#ffc22a"), hat: ["box", ...B, ...Y, "#c0d8ff"] },
  g1: { skin: "#8a5638", ear: "#64382a", lid: "#74462e", hair: "#a89ac8", hi: "#dcd2f0", brow: "#8a7cb0", style: "bean", mo: "#cfc4ec", glove: "#3f7cf0", wide: 0.25, out: 0.282, cos: cos([L, V, Y, V, L], B, V, B, "#ffc22a"), hat: ["flat", ...R, ...Y, "#ffc0d8"] },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
