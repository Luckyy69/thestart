// OWNER: cast. WHO IS WHO in "Cliffhanger": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head).
// Every pair of trousers is strongly coloured; every front is plain, never a line of buttons, never a belt.
import { Folk, Costume, CL_PAL } from "./story";
export type Hair = "bean" | "curls" | "buns" | "bob" | "long" | "afro" | "flat" | "side" | "bald" | "bun" | "cap" | "band";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "vest" | "jacket" | "yoke" | "check" | "square" | "dinner" | "coat" | "ring" | "belt" | "pyjama" | "hoodie";
/** top, its shade, the front's colour, trousers, their shade, collar, shoes, their shade, sleeves, their shade, cuff */
export type Cos = { top: string; dk: string; f: Front; c2: string; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; bow?: string };
const C = (top: string, dk: string, f: Front, c2: string, tr: string, trDk: string, col: string, sh = "#ffffff", shDk = "#9fb4e8", cuff = "#ffe9c8", sl = top, slDk = dk, bow?: string): Cos => ({ top, dk, f, c2, tr, trDk, col, sh, shDk, sl, slDk, cuff, bow });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hatC: string; hatB: string; glass?: string; mo?: string; lash?: boolean; glove?: string; wide: number; /** how far out the mittens rest (m; default: the body's own edge) */ out?: number; cos: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, cos: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hatC: "#ffd23c", hatB: "#e8246c", wide, cos, ...o });
const P = CL_PAL;
export const SPEC: Record<Folk, Spec> = {
  // BEAN: a loose mint-green hoodie with one clean broad hem, coral trousers almost as wide, yellow turn-ups, dark flat shoes
  bean: S("#ffdcc0", "#e8907a", "#f0b295", "#7a4527", "#a8653c", "bean", 0.25, C(P.hoodie, P.hoodieDk, "hoodie", P.hood, P.coral, P.coralDk, P.hood, "#2c2560", "#17123c", P.turn), { brow: "#9a6a48", out: 0.268 }),
  t1: S("#8a5638", "#6a3a30", "#724430", "#2c1c40", "#5a3f7c", "curls", 0.24, C("#ff5a6a", "#b0205a", "stripe", "#ffd84a", "#2f5bf0", "#1a2f8e", "#ffd84a", "#2c2560", "#17123c", "#ffd84a"), { lash: true }),
  t2: S("#ffcfae", "#e88a74", "#eaa586", "#ff7a2a", "#ffb45a", "buns", 0.24, C("#8a4ae8", "#4a1fa0", "square", "#7cf0d0", "#ffb020", "#c8601a", "#7cf0d0", "#2c2560", "#17123c", "#7cf0d0"), { lash: true, brow: "#c85a14" }),
  t3: S("#e8b088", "#c87a60", "#cf9470", "#3a2430", "#6a4658", "band", 0.24, C("#12a87a", "#0a5f5c", "check", "#c8ff8a", "#e8344e", "#8e1a4a", "#ffffff", "#2c2560", "#17123c", "#ffffff"), { hatC: "#ffd23c", hatB: "#e8246c" }),
  // the scientist: a white coat, square glasses, a face that has never done anything
  sci: S("#f4c49c", "#dd8a68", "#dfa27c", "#e8ecff", "#ffffff", "side", 0.246, C("#ffffff", "#a8b8e8", "coat", "#e8246c", "#7a3ae0", "#43189a", "#e8246c", "#2c2560", "#17123c", "#e8246c"), { glass: "#e8246c", brow: "#9aa4d8", mo: "#e8ecff" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
