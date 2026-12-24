// OWNER: cast. WHO IS WHO in "Bass": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair, hat and THE DANCE (story danceAt) tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "guard" | "coat" | "tabard" | "halves";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** the guard: a strong orange-red jacket, a yellow band, a big square badge on the side of the chest, strong blue trousers, red shoes */
const GUARD = C("#ff5426", "#b8231e", "guard", "#ffd23a", "#2f58f0", "#182c98", "#ffd23a", "#ff3348", "#a01238", "#ffd23a");
/** the keeper of the balance: a turquoise overall top, a yellow front square, violet trousers */
const KEEPER = C("#19c8b4", "#0a7a84", "square", "#ffd23a", "#7a3fe0", "#43208e", "#ffd23a", "#ff8a1e", "#b84a10", "#ffd23a");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, GUARD, { brow: "#8a5232" }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, KEEPER, { brow: "#9a6a48" }),
  lady: S("#f6cfae", "#dc9478", "#dfae90", "#f4f0ff", "#ffffff", "bun", 0.226, C("#b05af0", "#6a2aa8", "yoke", "#ffc8f0", "#ff3f8e", "#a01862", "#ffffff", "#ffd23a", "#c87a1e", "#ffc8f0"), { glass: "#ff5a9a", brow: "#c4bcd8", lash: true }),
  biz: S("#e6ab82", "#c0745c", "#cf8f6c", "#2c2438", "#5c5078", "side", 0.226, C("#3a4a8e", "#1e2858", "vest", "#8ea6e8", "#d8344e", "#8a1838", "#ffffff", "#2c2438", "#120c20", "#ffffff", "#3a4a8e", "#1e2858", "#ffd23a"), { mo: "#2c2438" }),
  teen: S("#a86a44", "#7e4434", "#8a5236", "#2a1c3c", "#6a4a8c", "long", 0.226, C("#28c06a", "#127a4c", "stripe", "#d8ff5a", "#5a48e8", "#30229a", "#127a4c", "#ffffff", "#9fb4e8", "#127a4c"), {}),
  giant: S("#ffd6ba", "#ee9c84", "#f0b49a", "#f0a83a", "#ffd880", "bald", 0.25, C("#ffd84a", "#e0962a", "stripes", "#ffffff", "#12b0c8", "#0a6a90", "#ffffff", "#ff6a9a", "#b02a62", "#ffffff"), { brow: "#c8822a" }),
  curl: S("#7a4a34", "#56302a", "#623a2c", "#2a1a2c", "#5c3a5c", "afro", 0.216, C("#ff8a1e", "#c8501a", "halves", "#ffe04a", "#18a878", "#0b6050", "#ffffff", "#ff3f7a", "#a81a50", "#ffffff"), { lash: true }),
  res1: S("#c98a60", "#a05c48", "#b0744e", "#3a2a2a", "#6a5050", "bald", 0.226, C("#ffffff", "#b4c4ec", "coat", "#ff7a3a", "#1f9a8a", "#0e5a5c", "#ffffff", "#ffd23a", "#c87a1e", "#d8e4ff"), { glass: "#ffd23a", mo: "#3a2a2a" }),
  res2: S("#ffdcc4", "#ec9882", "#efb8a0", "#e8542a", "#ff9a5a", "buns", 0.216, C("#ffffff", "#b4c4ec", "coat", "#38b0ff", "#e8387a", "#981a58", "#ffffff", "#7a5af0", "#42289a", "#d8e4ff"), { glass: "#38d0b8", lash: true }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
