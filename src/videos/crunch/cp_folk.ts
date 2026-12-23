// OWNER: cast. WHO IS WHO in "Crunch": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes per occasion. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// Every pair of trousers is strongly coloured; every front is plain (one stripe, one yoke or one waistcoat at most, never a line of buttons).
import { Folk, Costume } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
export type HatK = "none" | "wide" | "boater";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hat: HatK; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; wide: number; day: Cos; party: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, day: Cos, party: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hat: "none", hatC: "#ffd23c", hatB: "#e8246c", wide, day, party, ...o });
const P = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, day: Cos, o: Partial<Spec> = {}) => S(skin, ear, lid, hair, hi, style, wide, day, day, o);
export const SPEC: Record<Folk, Spec> = {
  // the opera guest: emerald velvet, a plain gold waistcoat, burgundy trousers, one square bow tie, hair combed flat (one tuft will not)
  bean: P("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#c07a48", "bean", 0.222, C("#12a06a", "#06583e", "jacket", "#ffbe3c", "#a01c4a", "#5c0c34", "#fff4dc", "#2a2440", "#14102a", "#fff0d0", undefined, undefined, "#e8243c"), { brow: "#9a6a48" }),
  // the food critic
  mini: P("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#c07a48", "bean", 0.222, C("#2b48c8", "#182880", "jacket", "#ff9a3c", "#0f8f8a", "#0a5a60", "#fff4dc", "#ffd23c", "#d88a24", "#fff0d0", undefined, undefined, "#ffd23c"), { brow: "#9a6a48", glass: "#ffc23a" }),
  pal: P("#ffd2ae", "#e8907a", "#efb79a", "#a4532a", "#c9773f", "curls", 0.236, C("#ffcf1a", "#e08a00", "square", "#ff7a2e", "#2a55ea", "#15318f", "#ff7a2e", "#ffffff", "#9fb4e8", "#ff7a2e")),
  ada: P("#c4825a", "#985440", "#a86848", "#33203a", "#6a4a78", "buns", 0.212, C("#ff5d86", "#b8306a", "yoke", "#ffd23c", "#3a48c8", "#1f2888", "#ffd23c"), { lash: true }),
  sca: P("#e6ab82", "#c0745c", "#cf8f6c", "#5a4a66", "#8a7a98", "bald", 0.25, C("#f4f8ff", "#9fb4dc", "yoke", "#d4e4fa", "#e8743a", "#a8431f", "#17b8b0"), { glass: "#17b8b0", mo: "#5a4a66" }),
  scb: P("#f6c8a4", "#dc8a72", "#e2a688", "#e8582a", "#ff9a5a", "bun", 0.236, C("#f4f8ff", "#9fb4dc", "yoke", "#d4e4fa", "#8a3fd0", "#542090", "#ff8a2e"), { glass: "#ff5d86", lash: true }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].day;
