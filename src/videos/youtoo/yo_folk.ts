// OWNER: cast. WHO IS WHO in "You too": one row per person: skin, hair, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head).
// Every pair of trousers is strongly coloured; every front is plain, never a line of buttons, never a belt.
import { Folk, Costume, YO_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun";
/** what the front of the top shows: jacket = BEAN's closed dinner jacket with broad shoulder panels, wide = an ordinary wide jacket with a straight hem */
export type Front = "jacket" | "wide";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, wide, cos, ...o });
const P = YO_PAL;
const HERO: Cos = C(P.turq, P.turqDk, "jacket", P.mustard, P.plum, P.plumDk, P.mustard, "#2a2150", "#17112f", P.mustard);
export const SPEC: Record<Folk, Spec> = {
  // BEAN: a closed turquoise dinner jacket, a straight hem, broad mustard shoulder panels, plum trousers almost as wide as the hem, a broad mustard turn-up, dark flat shoes
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "bean", 0.236, HERO, { brow: "#9a6a48", out: 0.262 }),
  // the other guests: ordinary wide jackets, dressed for a good dinner
  v1: S("#8a5638", "#6a3a30", "#724430", "#2c1c4a", "#5a4488", "bob", 0.236, C("#ffd23c", "#d8841c", "jacket", "#fff0b0", "#2a4fd8", "#1a2f8e", "#ffe88a", "#2a2150", "#17112f", "#fff0b0"), { lash: true, out: 0.262 }),
  v2: S("#ffcfae", "#e88a74", "#eaa586", "#e8622a", "#ffa05a", "curls", 0.24, C("#e8446c", "#a01e5a", "jacket", "#ffc0cc", "#0f7a8a", "#0a4a66", "#ff8aa4", "#2a2150", "#17112f", "#ffc0cc"), { brow: "#b8461a", out: 0.266 }),
  v3: S("#ffdcc0", "#e8907a", "#f0b295", "#4a2a6a", "#7a52a8", "long", 0.232, C("#2f7af0", "#1c3fa8", "jacket", "#b8dcff", "#8a2f9a", "#52186a", "#7ab4ff", "#2a2150", "#17112f", "#b8dcff"), { lash: true, out: 0.258 }),
  v4: S("#b87a50", "#8a4a38", "#9a6040", "#2a1c3a", "#5a4470", "flat", 0.24, C("#ffffff", "#a4b4e8", "jacket", "#ff8a5a", "#e8446c", "#961e54", "#ffd0a0", "#2a2150", "#17112f", "#ff8a5a"), { glass: "#ffd23c", out: 0.266 }),
  v5: S("#ffd8b8", "#e88a74", "#eaa586", "#c8a058", "#ffe09a", "side", 0.238, C("#8a4ad8", "#4e2394", "jacket", "#dcc0ff", "#e8a01c", "#a85c14", "#b48aec", "#2a2150", "#17112f", "#dcc0ff"), { mo: "#d8b068", brow: "#a07a38", out: 0.264 }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
