// OWNER: cast. WHO IS WHO: BEAN the hungry archaeologist: a closed knit jumper with broad horizontal bands (brick red, turquoise, strong yellow), strong indigo trousers nearly as wide as the hem with a broad yellow turn-up, dark flat
// shoes, a broad flat square khaki-green explorer hat with a turquoise band.
import { Folk, Costume, HB_PAL } from "./story";
export type Hair = "bean" | "long";
export type Front = "coat";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type HatK = "explorer" | "box" | "flat" | "pill";
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos; dress?: boolean; /** the head's own scale */ hs?: number; hat: [HatK, string, string, string, string, string] };
const P = HB_PAL; type C2 = [string, string];
const R: C2 = ["#d8452f", "#9c2424"], T: C2 = ["#16aaa8", "#0b6f7c"], Y: C2 = ["#ffc62e", "#dd8f16"], I: C2 = ["#3a3cb4", "#22227c"];
const cos = (b: C2[], tr: C2, sl: C2, cuff: C2, up: string): Cos => ({ top: sl[0], dk: sl[1], f: "coat", bands: b, tr: tr[0], trDk: tr[1], col: cuff[0], sh: P.shoe, shDk: P.shoeDk, sl: sl[0], slDk: sl[1], cuff: cuff[0], up });
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", brow: "#9a6a48", style: "bean", glove: "#3a3cb4", wide: 0.25, out: 0.282, cos: cos([T, Y, R, T, Y], I, R, T, "#ffc62e"), hat: ["explorer", "#a8bc52", "#62802e", "#22b8b4", "#0d7c88", "#e4f09a"] },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
