// OWNER: cast. WHO IS WHO in "Papercut": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head).
// Every pair of trousers is strongly coloured; every front is plain, never a line of buttons, never a belt.
import { Folk, Costume, PC_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band" | "ring" | "west" | "doc";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "dinner" | "coat" | "ring" | "belt" | "pyjama" | "poncho";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
const P = PC_PAL;
export const SPEC: Record<Folk, Spec> = {
  // the toughest hero in town: a petrol poncho with a band of big squares, broad plum trousers with yellow turn-ups, flat red-brown shoes
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "west", 0.222, C(P.poncho, P.ponchoDk, "poncho", P.square, P.plum, P.plumDk, "#0a5a7e", "#9c3a2a", "#5e1c22", P.square), { brow: "#9a6a48", hatC: P.hat, hatB: P.hatDk, out: 0.275 }),
  // the armadillo doctor: lilac grey, a boxy shell of broad plates, a white coat
  doc: S("#d8cce4", "#8f78b8", "#a893c6", "#8a70b8", "#b8a4dc", "doc", 0.246, C("#ffffff", "#a8b8e4", "coat", "#3cc4a4", "#1f8a7a", "#0c4c56", "#3cc4a4", "#5a4a8e", "#33265e", "#3cc4a4"), { brow: "#6a5296", glove: "#c4b4d8" }),
  s1: S("#8a5638", "#6a3a30", "#724430", "#241a3a", "#54407a", "bun", 0.226, C("#ffffff", "#a8b8e8", "coat", "#2f5bf0", "#e8344e", "#8e1a4a", "#2f5bf0", "#2f5bf0", "#1a2f8e", "#2f5bf0"), { lash: true, glass: "#ffd23c" }),
  s2: S("#ffcfae", "#e88a74", "#eaa586", "#ff8a2a", "#ffc06a", "side", 0.24, C("#ffffff", "#a8b8e8", "coat", "#ffd02a", "#2f5bf0", "#1a2f8e", "#ffd02a", "#e8344e", "#8e1a4a", "#ffd02a"), { mo: "#ff9a3a", brow: "#c85a14" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
