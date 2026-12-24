// OWNER: cast. WHO IS WHO in "Clock": one row per person: skin, hair, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head).
// Every pair of trousers is strongly coloured; every front is plain, never a line of buttons, never a belt.
import { Folk, Costume, CK_PAL } from "./story";
export type Hair = "comb" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band" | "hat";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "yoke" | "square" | "travel" | "coat";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; tu: string };
const C = (top: string, dk: string, f: Front, c2: string, col: string, cuff = "#fff0d0", o: Partial<Cos> = {}): Cos => ({ top, dk, f, c2, tr: "#2f5bf0", trDk: "#1a2f8e", col, sh: "#3a2a5e", shDk: "#241a40", sl: top, slDk: dk, cuff, tu: cuff, ...o });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
const P = CK_PAL;
export const SPEC: Record<Folk, Spec> = {
  // the traveller: a sunflower jacket with a straight hem over a plum sweater, broad dark green trousers with a lemon turn-up, a small square plum hat
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#6a3420", "#b06a3c", "hat", 0.236, C(P.jacket, P.jacketDk, "travel", P.sweater, P.sweater, "#8a2f86", { tr: P.trousers, trDk: P.trousersDk, tu: "#ffe27a", sh: "#2a1c4a", shDk: "#1a1030" }), { brow: "#7a4427", hatC: "#8a2f86", hatB: "#ffc51f" }),
  // the passengers
  pa: S("#8a5638", "#6a3a30", "#724430", "#241a3a", "#54407a", "afro", 0.236, C("#ff5a4a", "#b8243e", "stripe", "#ffe0b8", "#ffe0b8", "#ffe0b8", { tr: "#2b49c8", trDk: "#1a2c84" }), { lash: true }),
  pb: S("#ffd2b0", "#e88a74", "#eaa586", "#e8e4f4", "#ffffff", "bald", 0.246, C("#2f8f6a", "#12604e", "plain", "#c8f4e0", "#e8d8a0", "#e8d8a0", { tr: "#7a2f3e", trDk: "#4e1a2a" }), { mo: "#f4f0ff", brow: "#c8c0dc" }),
  pc: S("#f0b88a", "#d07a5a", "#d89a70", "#3a2030", "#7a4a60", "long", 0.232, C("#4a7cf0", "#24409c", "yoke", "#cfe0ff", "#cfe0ff", "#cfe0ff", { tr: "#8a2f5e", trDk: "#5a1a40" }), { lash: true }),
  pd: S("#ffdcc0", "#e8907a", "#f0b295", "#e8882a", "#ffc05a", "side", 0.24, C("#12a08e", "#0a6a68", "square", "#fff0c0", "#fff0c0", "#fff0c0", { tr: "#5a3aa8", trDk: "#3a2478" }), { brow: "#a85a1a", glass: "#2b3a9a" }),
  pe: S("#6e4230", "#54302a", "#5a3628", "#1c1430", "#4a3a6e", "flat", 0.24, C("#f0648a", "#a82e5e", "stripes", "#ffd0dc", "#ffd0dc", "#ffd0dc", { tr: "#1f6a7a", trDk: "#124452" })),
  // the lab: the test person, the scientist
  t1: S("#ffcfae", "#e88a74", "#eaa586", "#d8432a", "#ff8a5a", "buns", 0.234, C("#ff7a3a", "#c8461e", "yoke", "#fff0c8", "#fff0c8", "#fff0c8", { tr: "#1f58c8", trDk: "#123a8a" }), { lash: true, brow: "#9a3414" }),
  sci: S("#c98a62", "#a06448", "#b0744e", "#3a3a5a", "#7a7aa8", "bun", 0.24, C("#ffffff", "#b8c4e8", "coat", "#2f9ad8", "#2f9ad8", "#d8e4ff", { tr: "#3a3f8a", trDk: "#262a62" }), { glass: "#ff5a6a", lash: true }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
