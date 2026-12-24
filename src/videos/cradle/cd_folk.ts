// OWNER: cast. WHO IS WHO in "Cradle": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band" | "ring";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "dinner" | "coat" | "ring" | "belt" | "pyjama";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** BEAN's travel sweater: strong green, the broad seat belt band painted on it */
const TRAVEL = C("#1fbf4a", "#0b7a3c", "belt", "#ffd23c", "#5a34d8", "#321a8e", "#0f8f45", "#ffd02a", "#d88a1a", "#0f8f45");
/** MINI: the same green, broad stripes, violet trousers */
const INSIDE = C("#1fbf4a", "#0b7a3c", "stripes", "#ffd23c", "#6a34d8", "#3c1a9e", "#ffd23c", "#ff5a4a", "#b82a4a", "#ffd23c");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "bean", 0.222, TRAVEL, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "bean", 0.222, INSIDE, { brow: "#9a6a48" }),
  gran: S("#ffcfae", "#e88a74", "#eaa586", "#e4e8f6", "#ffffff", "side", 0.24, C("#ff6f5e", "#c23a56", "pyjama", "#ffd9c2", "#e0384e", "#8e1a48", "#ffe9d8", "#2f6ad8", "#1c3a90", "#ffe9d8"), { brow: "#c4cbe4", mo: "#f2f4ff" }),
  biz: S("#c98a5e", "#a2583e", "#a86a48", "#2c1c3c", "#5e4680", "bun", 0.222, C("#2f7fe0", "#1a48a0", "pyjama", "#9ad0ff", "#22409e", "#152460", "#d8ecff", "#ff7d6a", "#b8405a", "#d8ecff"), { lash: true }),
  res: S("#8a5638", "#6a3a30", "#724430", "#3a1a2e", "#7a4058", "bob", 0.226, C("#ffffff", "#a8c8e0", "coat", "#ff7d6a", "#8a2ad0", "#4c1690", "#ff7d6a", "#ffffff", "#9fb4e8", "#ff7d6a"), { lash: true, glass: "#ffd23c" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
