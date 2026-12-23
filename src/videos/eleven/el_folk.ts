// OWNER: cast. WHO IS WHO in "Eleven": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "castaway";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** the castaway: a patched bright orange shirt with wide blue stripes, purple trousers */
const ISLE = C("#ff8a1e", "#d4541a", "castaway", "#2a6af0", "#8a35d8", "#541c9a", "#ffd23c", "#ffffff", "#9fb4e8", "#ffd23c");
/** the ordinary day: a sunny yellow sweater, one raspberry stripe, cobalt trousers */
const CITYC = C("#ffd02e", "#e89a1c", "stripe", "#ff4f7a", "#2f55e0", "#1a2f98", "#ff4f7a", "#ffffff", "#9fb4e8", "#ff4f7a");
/** the very serious curator: a royal blue jacket, a gold waistcoat, a raspberry square bow, white gloves */
const CURATOR = C("#3a3fd0", "#22208a", "jacket", "#ffc23a", "#c02a6a", "#7c1448", "#fff6e0", "#ffd23c", "#d88a24", "#ffffff", undefined, undefined, "#ff4f7a");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, ISLE, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, CURATOR, { brow: "#9a6a48", glove: "#ffffff" }),
  p0: S("#c98a60", "#a05c48", "#b0744e", "#3a2230", "#6e4a5c", "curls", 0.23, C("#ffcf2e", "#d8931c", "plain", "#ffcf2e", "#2f9a5a", "#186242", "#ffffff")),
  p1: S("#ffd9bc", "#ec9478", "#eeb698", "#a8a4d0", "#d6d4f4", "bun", 0.23, C("#e8446a", "#a01f56", "yoke", "#ffa0b4", "#3a48c8", "#1f2888", "#ffd23c"), { glass: "#3a48c8", lash: true }),
  p2: S("#96603e", "#6e3a2e", "#7a4a32", "#201828", "#4a3a5c", "flat", 0.224, C("#22c07a", "#0f7a5c", "stripe", "#ffffff", "#d8405a", "#8e1f48", "#ffffff")),
  p3: S("#f0bc92", "#d8886e", "#d89c78", "#d8622a", "#ffa05a", "cap", 0.244, C("#ffffff", "#b8c4f0", "stripe", "#ffc23a", "#2a3fb8", "#16227a", "#2a3fb8"), { mo: "#d8622a", hatC: "#ffffff", hatB: "#2a3fb8" }),
  p4: S("#a86a44", "#7e4434", "#8a5236", "#2c1c30", "#5c3f66", "afro", 0.214, C("#ff8a2e", "#c8501e", "yoke", "#ffd23c", "#7a3fd0", "#482090", "#ffe9c8"), { lash: true }),
  p5: S("#ffd6ba", "#e88e7a", "#efb49a", "#ff6fa4", "#ffb0cc", "buns", 0.21, C("#35c0e8", "#1a7ab8", "plain", "#ffffff", "#e8246c", "#960f58", "#ffd23c"), { lash: true }),
  p6: S("#e6ab82", "#c0745c", "#cf8f6c", "#5a4a66", "#8a7a98", "bald", 0.244, C("#8a5ae0", "#5526a0", "plain", "#ffd23c", "#e88a1e", "#aa5414", "#ffe9c8"), { mo: "#5a4a66" }),
};
export const cosOf = (w: Folk, c: Costume): Cos => (w === "bean" && c === "city" ? CITYC : SPEC[w].cos);
