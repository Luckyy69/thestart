// OWNER: cast. WHO IS WHO: BEAN the harmless picnic guest: closed knit jumper with broad horizontal bands (mustard, forest green, sky blue), strong violet trousers with a broad mustard turn-up, dark flat shoes, a broad flat square green picnic hat.
// THREE SCIENTISTS in flat coloured coats: sa (raspberry, goggles in the hair), sb (the one with the paper mask, cobalt), sc (teal, white hair, square glasses).
import { Folk, Costume, KR_PAL } from "./story";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string; plain?: string };
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; brow: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos };
const P = KR_PAL, K: [string, string] = [P.must, P.mustDk], N: [string, string] = [P.forest, P.forestDk], L: [string, string] = [P.sky, P.skyDk];
const coat = (c: string, d: string, b: string, tr: string, trDk: string, up: string): Cos => ({ top: c, dk: d, bands: [], plain: b, tr, trDk, col: b, sh: P.shoe, shDk: P.shoeDk, sl: c, slDk: d, cuff: b, up });
export const SPEC: Record<Folk, Spec> = {
  bean: { skin: "#ffdcc0", ear: "#e8907a", lid: "#f0b295", hair: "#7a4527", hi: "#c98850", brow: "#9a6a48", glove: P.glove, wide: 0.25, out: 0.282, cos: { top: P.must, dk: P.mustDk, bands: [N, K, L, N, K], tr: P.violet, trDk: P.violetDk, col: P.forest, sh: P.shoe, shDk: P.shoeDk, sl: P.sky, slDk: P.skyDk, cuff: P.forest, up: P.must } },
  sa: { skin: "#a8683f", ear: "#7c4430", lid: "#8c5234", hair: "#2c2438", hi: "#5c5080", brow: "#4a3050", glove: "#ffb52e", wide: 0.24, out: 0.25, cos: coat("#f0407c", "#b01e5c", "#ffb52e", "#1f8f9c", "#11606c", "#ffb52e") },
  sb: { skin: "#ffd0a8", ear: "#e0866a", lid: "#eba888", hair: "#e0602c", hi: "#ffa060", brow: "#c86838", glove: "#ff8a3c", wide: 0.24, out: 0.25, cos: coat("#3f74f0", "#2346b0", "#ff8a3c", "#d8305c", "#981a44", "#ff8a3c") },
  sc: { skin: "#f6c8a4", ear: "#d88468", lid: "#e0a484", hair: "#b8bcdc", hi: "#eef0ff", brow: "#9094bc", glove: "#7c4ad0", wide: 0.24, out: 0.25, cos: coat("#1fae94", "#0f7470", "#7c4ad0", "#f0882c", "#b8541c", "#7c4ad0") },
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
