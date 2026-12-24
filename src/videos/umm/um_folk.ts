// OWNER: cast. WHO IS WHO in "Umm": one row per person: skin, hair, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head).
// Every pair of trousers is strongly coloured; every front is plain, never a line of buttons, never a belt.
import { Folk, Costume, UM_PAL } from "./story";
export type Hair = "comb" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "yoke" | "square" | "open" | "coat";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; tu: string };
const C = (top: string, dk: string, f: Front, c2: string, col: string, cuff = "#fff0d0", o: Partial<Cos> = {}): Cos => ({ top, dk, f, c2, tr: "#2f5bf0", trDk: "#1a2f8e", col, sh: "#3a2a5e", shDk: "#241a40", sl: top, slDk: dk, cuff, tu: cuff, ...o });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
const P = UM_PAL;
export const SPEC: Record<Folk, Spec> = {
  // the speaker: a short raspberry jacket open over a mustard sweater, broad petrol trousers with a yellow turn-up, hair combed with a ruler
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#6a3420", "#b06a3c", "comb", 0.236, C(P.jacket, P.jacketDk, "open", P.sweater, P.sweater, "#ffd24a", { tr: P.trousers, trDk: P.trousersDk, tu: "#5fd4c8", sh: "#2a1c4a", shDk: "#1a1030" }), { brow: "#7a4427" }),
  // the village
  v1: S("#8a5638", "#6a3a30", "#724430", "#241a3a", "#54407a", "buns", 0.232, C("#ff9a2a", "#c8541e", "yoke", "#ffd86a", "#ffd86a"), { lash: true }),
  v2: S("#ffd2b0", "#e88a74", "#eaa586", "#e8e4f4", "#ffffff", "bald", 0.246, C("#1f9a8a", "#0c5a5e", "stripe", "#c8f4e0", "#c8f4e0"), { mo: "#f4f0ff", brow: "#c8c0dc" }),
  v3: S("#f0b88a", "#d07a5a", "#d89a70", "#d8432a", "#ff8a5a", "curls", 0.23, C("#3a62e8", "#22349a", "plain", "#a8c4ff", "#a8c4ff")),
  v4: S("#ffdcc0", "#e8907a", "#f0b295", "#f4b83a", "#ffe08a", "bob", 0.232, C("#e8447a", "#96225a", "square", "#ffd0dc", "#ffd0dc"), { lash: true, brow: "#b87a1e" }),
  v5: S("#6e4230", "#54302a", "#5a3628", "#1c1430", "#4a3a6e", "flat", 0.24, C("#8a5af0", "#4e2ea8", "stripes", "#c8b0ff", "#e4d8ff"), { glass: "#ffd23c" }),
  v6: S("#e8b48c", "#c87a5e", "#cc9470", "#3a2a5a", "#6a5490", "band", 0.236, C("#f4d43a", "#c8901e", "plain", "#fff4b0", "#ffffff"), { hatC: "#ff5a5a" }),
  // the two test people
  t1: S("#ffcfae", "#e88a74", "#eaa586", "#c84a1e", "#ff9a5a", "side", 0.236, C("#3f6af0", "#22389c", "stripe", "#ffffff", "#ffffff"), { brow: "#9a3414" }),
  t2: S("#7e4c34", "#5e342a", "#683e2c", "#5a1e4a", "#a04a8a", "afro", 0.236, C("#1fae92", "#0c6a66", "square", "#b8f4dc", "#d8fff0"), { lash: true }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
