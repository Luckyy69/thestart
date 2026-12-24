// OWNER: cast. WHO IS WHO in "Button": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band" | "ring";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "dinner" | "coat" | "ring" | "belt" | "pyjama" | "long";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** BEAN: a long marine blue coat, a sun-yellow scarf, wine red trousers, green shoes */
const COAT = C("#2450c8", "#142a7c", "long", "#17348f", "#c01848", "#6e0c38", "#ffc61e", "#22c45a", "#0d7a42", "#17348f");
/** MINI: the same boy without the coat: a marine sweater, the same scarf */
const INSIDE = C("#2450c8", "#142a7c", "long", "#17348f", "#c01848", "#6e0c38", "#ffc61e", "#22c45a", "#0d7a42", "#17348f");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "bean", 0.222, COAT, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "bean", 0.222, INSIDE, { brow: "#9a6a48" }),
  gran: S("#ffcfae", "#e88a74", "#eaa586", "#e4e8f6", "#ffffff", "bun", 0.24, C("#e8408c", "#9c1c66", "stripe", "#ffd2e4", "#1f8f8a", "#0e5260", "#ffe9d8", "#7a3ad8", "#481c90", "#ffd2e4"), { brow: "#c4cbe4", glass: "#ffc61e" }),
  sport: S("#8a5638", "#6a3a30", "#724430", "#2c1836", "#5e4070", "band", 0.226, C("#ff7a1e", "#c4441a", "stripe", "#fff0d0", "#2454d8", "#142c8c", "#fff0d0", "#ff3a6a", "#a81448", "#fff0d0"), { hatC: "#22d0a0" }),
  biz: S("#ffd8b8", "#e88f78", "#eeb092", "#e07a2c", "#ffb060", "side", 0.222, C("#5a34c0", "#341a80", "vest", "#8ad0ff", "#d8501e", "#8c2a18", "#8ad0ff", "#ffc61e", "#c47a1a", "#8ad0ff"), { mo: "#c8641e" }),
  boy: S("#c98a5e", "#a2583e", "#a86a48", "#3a2030", "#6a4458", "cap", 0.22, C("#ffc61e", "#d8841a", "stripes", "#ffe88a", "#1e9e52", "#0c5c3a", "#fff0d0", "#e8285a", "#96143c", "#ffe88a"), { hatC: "#ff4a4a", hatB: "#c01848" }),
  doc: S("#f2b890", "#cc7a60", "#d89a78", "#4a2a70", "#7c54a8", "bob", 0.226, C("#1fb0a8", "#0e6a78", "yoke", "#8af0dc", "#a02894", "#5c1460", "#e8fff8", "#ff8a2a", "#b84c1a", "#e8fff8"), { lash: true }),
  girl: S("#ffdcc0", "#e8907a", "#f0b295", "#c82a3a", "#ff6a5a", "buns", 0.22, C("#3a9ae8", "#1c58a8", "check", "#c8ecff", "#e0a010", "#96600c", "#e8f8ff", "#e8285a", "#96143c", "#c8ecff"), { lash: true }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
