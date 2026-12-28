// OWNER: cast. WHO IS WHO in "Say TOAST too many times": BEAN in his closed knitted jacket, the PIG in the breakfast waistcoat. The trousers are strongly coloured, the front is plain broad bands, never a line of buttons, never a belt.
import { Folk, Costume, WO_PAL } from "./story";
export type Hair = "bean" | "pig";
/** top, its shade, the horizontal bands from the hem upwards [colour, shade], trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const P = WO_PAL, R: [string, string] = [P.red, P.redDk], N: [string, string] = [P.navy, P.navyDk], K: [string, string] = [P.cream, P.creamDk], V: [string, string] = [P.plum, P.plumDk], M: [string, string] = [P.mustard, P.mustardDk];
export const SPEC: Record<Folk, Spec> = {
  // a closed knitted jacket with broad horizontal bands in tomato, cream and navy, tomato sleeves; petrol trousers almost as wide as the hem, a broad mustard turn-up, dark flat shoes, a flat square cap
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#a8653c", style: "bean", brow: "#9a6a48", wide: 0.25, out: 0.278, cos: { top: P.red, dk: P.redDk, bands: [N, R, N, K, R], tr: P.petrol, trDk: P.petrolDk, col: P.navy, sh: P.shoe, shDk: P.shoeDk, sl: P.red, slDk: P.redDk, cuff: P.navy, up: P.mustard } },
  // the pig: broad and square, a closed plum waistcoat with two mustard bands, green trousers
  pig: { skin: P.pig, ear: "#e0607a", lid: "#e47888", hair: P.pigDk, hi: "#ffc4c4", style: "pig", brow: "#7a2444", glove: "#ff8e9c", wide: 0.32, out: 0.35, cos: { top: P.plum, dk: P.plumDk, bands: [M, V, V, M, V], tr: P.green, trDk: P.greenDk, col: P.mustard, sh: "#2c1a3e", shDk: "#180e26", sl: "#8a4ac0", slDk: "#4a2080", cuff: P.mustard, up: P.mustard } },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
