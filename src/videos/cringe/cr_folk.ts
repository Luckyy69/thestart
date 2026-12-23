// OWNER: cast. WHO IS WHO in "Cringe": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes per occasion. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (one stripe, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
export type HatK = "none" | "wide" | "boater";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "hamster" | "square";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hat: HatK; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; wide: number; day: Cos; party: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, day: Cos, party: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hat: "none", hatC: "#ffd23c", hatB: "#e8246c", wide, day, party, ...o });
const BEAN_P = C("#e2256a", "#9c1160", "jacket", "#f5b32e", "#12a7a0", "#0a6076", "#fff0d0", "#ffd23c", "#d88a24", "#ffd98a", undefined, undefined, "#17c4c0");
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.222, BEAN_P, BEAN_P, { brow: "#9a6a48" }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.216, C("#7a3fd0", "#48209a", "stripe", "#ffd23c", "#12a7a0", "#0a6076", "#ffd23c", "#ff6d42", "#b83a3a"), C("#7a3fd0", "#48209a", "stripe", "#ffd23c", "#12a7a0", "#0a6076", "#ffd23c"), { brow: "#9a6a48" }),
  pal: S("#ffd2ae", "#e8907a", "#efb79a", "#a4532a", "#c9773f", "curls", 0.236, C("#ffe01a", "#eaa400", "hamster", "#ffe01a", "#2a55ea", "#15318f", "#ff7a2e", "#ffffff", "#9fb4e8", "#ff7a2e"), C("#ffe01a", "#eaa400", "plain", "#ffe01a", "#2a55ea", "#15318f", "#ff7a2e")),
  ada: S("#b9754e", "#8e4c3a", "#9c5c3e", "#33203a", "#6a4a78", "buns", 0.212, C("#ff6d8a", "#c23a6a", "yoke", "#ffd23c", "#3a48c8", "#1f2888", "#ffd23c"), C("#ff6d8a", "#c23a6a", "yoke", "#ffd23c", "#3a48c8", "#1f2888", "#ffd23c"), { lash: true }),
  // the lady with the hat
  g0: S("#f6c8a4", "#dc8a72", "#e2a688", "#8c2f4a", "#c4586e", "bob", 0.226, C("#8a4ad8", "#5526a0", "plain", "#ffd23c", "#e8446a", "#9c2050", "#ffd9f0"), C("#7e44d6", "#4c229a", "yoke", "#b98af4", "#1f9c94", "#0c5a68", "#ffd23c", "#ffd23c", "#d88a24"), { hat: "wide", hatC: "#ffd23c", hatB: "#e8246c", lash: true }),
  // the man with cream on his nose
  g1: S("#e6ab82", "#c0745c", "#cf8f6c", "#5a4a66", "#8a7a98", "bald", 0.244, C("#ff8a2e", "#c8501e", "plain", "#ffd23c", "#3a55d8", "#1f2f98", "#ffe9c8"), C("#ff8a2e", "#c44c22", "vest", "#3a48c8", "#2a3fb8", "#16227a", "#ffe9c8", "#ffffff", "#9fb4e8", "#ffe9c8", undefined, undefined, "#e8246c"), { mo: "#5a4a66" }),
  // she admires herself
  g2: S("#8f5636", "#6a3428", "#74422c", "#2c1c30", "#5c3f66", "afro", 0.214, C("#17c4c0", "#0a7c92", "stripe", "#ffd23c", "#d03a8a", "#8a1a62", "#ffd23c"), C("#19c8b8", "#0a7f90", "yoke", "#8af4dc", "#d03a8a", "#8a1a62", "#ffd23c", "#ffd23c", "#d88a24"), { lash: true }),
  // the boy who lost a shoe
  g3: S("#ffd0a4", "#e08a6a", "#eab08c", "#26304e", "#54648e", "side", 0.22, C("#3a9ae8", "#1f5cb0", "check", "#7fd0ff", "#e8743a", "#a8431f", "#ffffff"), C("#2f8fe4", "#1c55ac", "jacket", "#ffd23c", "#8a3fd0", "#542090", "#ffffff", "#ff5a4a", "#b02a3a", "#ffe9c8", undefined, undefined, "#ff5a4a"), {}),
  // the dancer
  g4: S("#ffd9bc", "#ec9478", "#eeb698", "#f0782a", "#ffac5a", "curls", 0.206, C("#2fb45a", "#167a48", "stripes", "#a8f08a", "#5a48d8", "#33268e", "#ffe9c8"), C("#36b85e", "#167a4a", "plain", "#a8f08a", "#e8246c", "#960f58", "#fff0a0"), { lash: true }),
  g5: S("#d99a6c", "#b0644c", "#c07f58", "#241f33", "#574c74", "flat", 0.232, C("#22b07a", "#0f6e5c", "square", "#ffd23c", "#d8405a", "#8e1f48", "#ffe9c8"), C("#22b07a", "#0f6e5c", "plain", "#ffd23c", "#d8405a", "#8e1f48", "#ffe9c8")),
  // the sleeper
  g6: S("#f3c4a8", "#d8886e", "#dfa48a", "#a8a4d0", "#d6d4f4", "bun", 0.23, C("#5a6ae0", "#33409c", "check", "#9fb0ff", "#c8407a", "#841f56", "#ffd9f0"), C("#e8648a", "#a83468", "plain", "#ffc0d4", "#4a5ae0", "#2a349a", "#ffe9c8"), { glass: "#3a48c8", lash: true }),
  g7: S("#7c4a32", "#592c24", "#653a28", "#201828", "#4a3a5c", "flat", 0.222, C("#ffb52e", "#d0781c", "stripes", "#ff6d42", "#1f86c8", "#125488", "#ffffff"), C("#ffb52e", "#d0781c", "plain", "#ff6d42", "#1f86c8", "#125488", "#ffffff")),
  g8: S("#ffd4b2", "#e58c74", "#ecb294", "#2a2440", "#5a5282", "long", 0.21, C("#e8446a", "#a01f56", "yoke", "#ffa0b4", "#168c8a", "#0a5664", "#ffe9c8"), C("#e8446a", "#a01f56", "plain", "#ffa0b4", "#168c8a", "#0a5664", "#ffe9c8"), { lash: true }),
  g9: S("#ffd6ba", "#e88e7a", "#efb49a", "#ff6fa4", "#ffb0cc", "buns", 0.206, C("#35c0e8", "#1a7ab8", "stripe", "#ffffff", "#7a3fd0", "#482090", "#ffffff"), C("#35c0e8", "#1a7ab8", "plain", "#ffffff", "#7a3fd0", "#482090", "#ffffff"), { lash: true }),
  g10: S("#e2a67c", "#bc705a", "#cb8c6a", "#5a2f22", "#8c5236", "cap", 0.236, C("#8a4ad8", "#5526a0", "square", "#17c4c0", "#e88a1e", "#aa5414", "#ffd23c"), C("#8a4ad8", "#5526a0", "plain", "#17c4c0", "#e88a1e", "#aa5414", "#ffd23c"), { hatC: "#17c4c0", hatB: "#0a7f90" }),
  g11: S("#c98a60", "#a05c48", "#b0744e", "#3a2230", "#6e4a5c", "band", 0.226, C("#ff7a4a", "#c03f3a", "plain", "#ffd23c", "#2f9a5a", "#186242", "#ffe9c8"), C("#ff7a4a", "#c03f3a", "plain", "#ffd23c", "#2f9a5a", "#186242", "#ffe9c8"), { mo: "#3a2230", hatC: "#ffd23c" }),
};
/** BEAN's pyjamas: petrol blue, ONE yellow stripe on the collar */
export const NIGHT: Cos = C("#1f7f9c", "#12506e", "plain", "#ffd23c", "#7a3fd0", "#482090", "#2a95b0", "#ffd23c", "#d88a24", "#ffd23c");
export const cosOf = (w: Folk, c: Costume): Cos => (c === "night" ? NIGHT : c === "party" ? SPEC[w].party : SPEC[w].day);
