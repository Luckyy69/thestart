// OWNER: cast. WHO IS WHO in "Dessert": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "dinner" | "coat";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** BEAN: a smart violet dinner jacket (broad satin lapels), a big square yellow napkin at the neck, bright teal trousers */
const DINE = C("#7a35d8", "#4a1a9c", "dinner", "#c23ad8", "#12c0b0", "#0a7f86", "#ffffff", "#ffffff", "#9fb4e8", "#ffffff");
/** MINI in his own cinema: a wide striped red and orange sweater, blue trousers */
const INSIDE = C("#ff5a3a", "#c02a3c", "stripes", "#ffb52e", "#2a6af0", "#1a3fa8", "#ffd23c", "#ffffff", "#9fb4e8", "#ffd23c");
const COAT = (yoke: string, tr: string, trDk: string) => C("#ffffff", "#b4c4f0", "coat", yoke, tr, trDk, yoke, "#ffd23c", "#d8862a", "#ffffff");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, DINE, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, INSIDE, { brow: "#9a6a48" }),
  lady: S("#ffd9bc", "#ec9478", "#eeb698", "#b4a8e0", "#e4dcfa", "bun", 0.23, C("#ff4f9a", "#b01a6a", "yoke", "#ffc4dc", "#3a48c8", "#1f2888", "#ffd23c", "#ffffff", "#9fb4e8", "#ffd23c"), { lash: true }),
  gent: S("#a86a44", "#7e4434", "#8a5236", "#f0ecff", "#ffffff", "side", 0.244, C("#2a6af0", "#173c9c", "jacket", "#fff0d0", "#e0245e", "#8e1450", "#ffffff", "#ffffff", "#9fb4e8", "#ffffff", "#2a6af0", "#173c9c", "#ffc23a"), { mo: "#f0ecff", brow: "#d8d0f4" }),
  r0: S("#c98a60", "#a05c48", "#b0744e", "#2c1c30", "#5c3f66", "buns", 0.224, COAT("#ff4f86", "#e0245e", "#8e1450"), { lash: true }),
  r1: S("#ffd6ba", "#e88e7a", "#efb49a", "#f0762a", "#ffb060", "curls", 0.236, COAT("#2a9cf0", "#2a6af0", "#173c9c"), { glass: "#e0245e", brow: "#c0561a" }),
  t0: S("#f0bc92", "#d8886e", "#d89c78", "#3a2230", "#6e4a5c", "side", 0.236, C("#2fb8e0", "#176a9c", "plain", "#ffffff", "#7a3fd0", "#482090", "#ffffff"), {}),
  t1: S("#96603e", "#6e3a2e", "#7a4a32", "#201828", "#4a3a5c", "afro", 0.226, C("#ffb52e", "#d87a1a", "yoke", "#ff5a86", "#2f9a5a", "#186242", "#ffffff"), { lash: true }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
