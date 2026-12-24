// OWNER: cast. WHO IS WHO in "Pigeon": one row per person: skin, hair, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head).
// Every pair of trousers is strongly coloured; every front is plain, never a line of buttons, never a belt.
import { Folk, Costume, PI_PAL } from "./story";
export type Hair = "comb" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band" | "det";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "yoke" | "square" | "coat" | "detect";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; tu: string };
const C = (top: string, dk: string, f: Front, c2: string, col: string, cuff = "#fff0d0", o: Partial<Cos> = {}): Cos => ({ top, dk, f, c2, tr: "#2f5bf0", trDk: "#1a2f8e", col, sh: "#3a2a5e", shDk: "#241a40", sl: top, slDk: dk, cuff, tu: cuff, ...o });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
const P = PI_PAL;
export const SPEC: Record<Folk, Spec> = {
  // the detective: a closed camel-orange coat with a straight hem, broad navy belt line, broad shoulder flaps; broad blue trousers with a lemon turn-up; a low broad hat
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#6a3420", "#b06a3c", "det", 0.236, C(P.coat, P.coatDk, "detect", P.navy, "#ffb85a", "#ffd27a", { tr: P.trousers, trDk: P.trousersDk, tu: "#ffd27a", sh: "#2a1c4a", shDk: "#1a1030" }), { brow: "#7a4427", hatC: P.hat, hatB: P.navy }),
  // the neighbours at their windows
  pa: S("#8a5638", "#6a3a30", "#724430", "#241a3a", "#54407a", "afro", 0.236, C("#ff5a7a", "#b8245e", "stripe", "#ffe0b8", "#ffe0b8", "#ffe0b8", { tr: "#2b49c8", trDk: "#1a2c84" }), { lash: true }),
  pb: S("#ffd2b0", "#e88a74", "#eaa586", "#e8e4f4", "#ffffff", "bald", 0.246, C("#2f8f6a", "#12604e", "plain", "#c8f4e0", "#e8d8a0", "#e8d8a0", { tr: "#7a2f3e", trDk: "#4e1a2a" }), { mo: "#f4f0ff", brow: "#c8c0dc" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
