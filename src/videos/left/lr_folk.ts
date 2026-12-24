// OWNER: cast. WHO IS WHO in "Left": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (stripes, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "explorer" | "tabard" | "halves";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
/** the explorer: a bright yellow jacket, square pockets high on the chest, a red neckerchief lying flat, forest-green trousers */
const JUNGLE = C("#ffc81e", "#e07f12", "explorer", "#ff9a1e", "#1f8a4c", "#0e5236", "#ff3d4a", "#ff5a3a", "#a82a3a", "#ff3d4a");
/** the official: a mint shirt, a raspberry waistcoat, a square navy bow, navy trousers */
const OFFICIAL = C("#e8246c", "#960f58", "vest", "#e8246c", "#2a3fb8", "#16227a", "#ffffff", "#ffd23c", "#d88a24", "#ffd23c", "#d8fff0", "#7ac8c0", "#2a3fb8");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, JUNGLE, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, OFFICIAL, { brow: "#9a6a48", glass: "#ffc23a" }),
  p0: S("#a86a44", "#7e4434", "#8a5236", "#2c1c30", "#5c3f66", "buns", 0.215, C("#ff4f8a", "#b81f66", "tabard", "#ffd9e6", "#2a5ad8", "#17308e", "#ffffff"), { lash: true }),
  p1: S("#f0bc92", "#d8886e", "#d89c78", "#e8e4f4", "#ffffff", "flat", 0.24, C("#2fb8d8", "#14709a", "stripes", "#ffffff", "#d8405a", "#8e1f48", "#ffffff"), { mo: "#e8e4f4", brow: "#b8b0d0" }),
  p2: S("#ffd9bc", "#ec9478", "#eeb698", "#e8702a", "#ffa86a", "long", 0.215, C("#38b86a", "#17784e", "square", "#ffe04a", "#7a3fd0", "#482090", "#ffe04a"), { lash: true }),
  p3: S("#7a4a34", "#56302a", "#623a2c", "#201828", "#4a3a5c", "curls", 0.236, C("#ff9a1e", "#cc5a14", "halves", "#ffd23c", "#1f8a80", "#0e5452", "#ffffff"), { glass: "#ffffff" }),
  p4: S("#e6ab82", "#c0745c", "#cf8f6c", "#3a5ad0", "#7a9af4", "bob", 0.215, C("#fff0d0", "#d8b89a", "yoke", "#5a7af0", "#c8346a", "#801844", "#5a7af0"), { lash: true }),
  p5: S("#c98a60", "#a05c48", "#b0744e", "#4a2a2a", "#7a4c46", "afro", 0.226, C("#8a5ae0", "#5226a4", "check", "#c8a8ff", "#e87a1e", "#a84a10", "#ffd23c")),
  p6: S("#ffd6ba", "#e88e7a", "#efb49a", "#c8a03a", "#f0d06a", "side", 0.232, C("#ff5a3a", "#b42a2a", "square", "#ffe9c8", "#2a3fb8", "#16227a", "#ffe9c8"), { mo: "#c8a03a", brow: "#a07a28" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
