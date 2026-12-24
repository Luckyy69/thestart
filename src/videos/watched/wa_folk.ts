// OWNER: cast. WHO IS WHO in "Watched": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band" | "ring";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "dinner" | "coat" | "ring";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** BEAN, the ringmaster: a turquoise tailcoat with a broad gold edge, plum trousers, yellow shoes, a square cap with a flat top */
const RING = C("#18c4bc", "#0b7f92", "ring", "#5c1f8e", "#8a2ab8", "#54157e", "#ffd23c", "#ffd02a", "#d88a1a", "#ffd23c");
/** MINI, the pilot: a wide striped sweater in the same turquoise, plum trousers */
const INSIDE = C("#19b8b4", "#0b7486", "stripes", "#ffd23c", "#8a2ab8", "#54157e", "#ffd23c", "#ffffff", "#9fb4e8", "#ffd23c");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "ring", 0.222, RING, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, INSIDE, { brow: "#9a6a48" }),
  p0: S("#a86a44", "#7e4434", "#8a5236", "#241830", "#54406a", "flat", 0.232, C("#ff3a4e", "#b8163e", "stripe", "#ffffff", "#2456e8", "#15308e", "#ffffff", "#ffd23c", "#d8862a", "#ffffff"), {}),
  p1: S("#ffd6ba", "#e88e7a", "#efb49a", "#e8622a", "#ffa058", "buns", 0.224, C("#ffc21e", "#e0801a", "stripe", "#7a35d8", "#7a35d8", "#451a8e", "#7a35d8", "#ffffff", "#9fb4e8", "#7a35d8"), { lash: true, brow: "#b84a1a" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
