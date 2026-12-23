// OWNER: cast. WHO IS WHO in "Built": one row per person: skin, hair, hat, glasses, moustache, the width of the body and the clothes. Everybody has the SAME proportions (the channel's bean head); colour, hair and hat tell them apart.
// BEAN = the patched turquoise shirt + the wide square mustard cap. The rivals = snooty velvet and gold. The strangers = cool black and square sunglasses. The makers = warm knitwear. MINI = the square-shouldered glitter jacket. Every front is plain (no line of buttons).
import { Folk } from "./story";
export type Hair = "bean" | "curls" | "buns" | "flat" | "side" | "bald" | "band" | "bob";
export type HatK = "none" | "cap" | "topper" | "slab" | "box";
/** what the front of the top shows */
export type Front = "plain" | "stripe" | "stripes" | "patched" | "square" | "jacket" | "vest" | "yoke";
/** top, its shade, the front's colour, the emblem, the collar, sleeves, their shade, cuff; pad = flat square shoulder pads; bow = a flat square bow tie; gl = glitter */
export type Cos = { top: string; dk: string; f: Front; c2: string; em: string; col: string; sl: string; slDk: string; cuff: string; pad?: string; bow?: string; gl?: boolean };
const C = (top: string, dk: string, f: Front, c2: string, em: string, col: string, cuff: string, o: Partial<Cos> = {}): Cos => ({ top, dk, f, c2, em, col, sl: top, slDk: dk, cuff, ...o });
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; hat: HatK; hatC: [string, string, string]; glass?: string; dark?: boolean; mo?: string; lash?: boolean; wide: number; a: Cos };
const S = (skin: string, ear: string, lid: string, hair: string, hi: string, style: Hair, wide: number, a: Cos, o: Partial<Spec> = {}): Spec => ({ skin, ear, lid, hair, hi, style, brow: hair, hat: "none", hatC: ["#ffb52e", "#d8761c", "#e8283c"], wide, a, ...o });
export const SPEC: Record<Folk, Spec> = {
  bean: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.238, C("#17b8c0", "#0b7a98", "patched", "#ffd23c", "#ff6a5a", "#ff8a3a", "#ff8a3a"), { brow: "#8a5838", hat: "cap", hatC: ["#ffb01e", "#d86a14", "#d8264e"] }),
  mini: S("#ffdcc0", "#e8907a", "#efb79a", "#7a4527", "#a8653c", "bean", 0.232, C("#e0268c", "#8a0f6a", "jacket", "#2a1450", "#ffd23c", "#fff4e0", "#ffd23c", { pad: "#ffd23c", bow: "#ffd23c", gl: true }), { brow: "#8a5838" }),
  // the rivals: velvet, gold, noses in the air
  r0: S("#ffd6ba", "#e88e7a", "#efb49a", "#c8b8ec", "#f4ecff", "flat", 0.226, C("#7a2ad0", "#40127e", "yoke", "#ffc83a", "#ffffff", "#ffe9a0", "#ffc83a"), { brow: "#8a78b8", lash: true, glass: "#ffc83a" }),
  r1: S("#a86a44", "#7e4434", "#8a5236", "#2c1c30", "#5c3f66", "side", 0.25, C("#c81e3c", "#780e34", "jacket", "#fff0d0", "#ffc83a", "#ffffff", "#ffc83a", { bow: "#2a3ac0" }), { hat: "topper", hatC: ["#2f3fc4", "#1a2280", "#ffc83a"], mo: "#2c1c30" }),
  r2: S("#f6c8a4", "#dc8a72", "#e2a688", "#d8602a", "#f89050", "bob", 0.224, C("#0f9a6a", "#07605a", "square", "#ffc83a", "#ffffff", "#ffe9a0", "#ffc83a"), { hat: "slab", hatC: ["#12b67c", "#0a7460", "#ffc83a"], lash: true }),
  // the crowd: one strong colour each
  c0: S("#d99a6c", "#b0644c", "#c07f58", "#241f33", "#574c74", "curls", 0.226, C("#ff7a3a", "#c8402a", "stripe", "#fff0c0", "#fff", "#fff0c0", "#fff0c0")), c1: S("#ffd9bc", "#ec9478", "#eeb698", "#5a3a2a", "#8a6048", "side", 0.236, C("#3a7af0", "#1f46b0", "stripes", "#fff4dc", "#fff", "#ffd23c", "#ffd23c"), { hat: "box", hatC: ["#ffd23c", "#e08a1e", "#e8283c"], mo: "#5a3a2a" }),
  c2: S("#8c5838", "#6a382c", "#744630", "#201828", "#4a3a5c", "buns", 0.222, C("#ffc42a", "#dd7f1c", "square", "#e8446a", "#fff", "#e8446a", "#e8446a"), { lash: true }), c3: S("#f0c09a", "#d08468", "#dba084", "#b8b4c8", "#eeeaf8", "bald", 0.24, C("#2aa86a", "#13685a", "yoke", "#fff0c8", "#fff", "#fff0c8", "#ffd23c"), { glass: "#e8446a" }),
  c4: S("#ffd0a4", "#e08a6a", "#eab08c", "#a4532a", "#c9773f", "bob", 0.216, C("#ff6a9a", "#c42e74", "stripe", "#fff2d0", "#fff", "#fff2d0", "#fff2d0"), { lash: true }), c5: S("#96603e", "#6e3a2e", "#7a4a32", "#201828", "#4a3a5c", "flat", 0.23, C("#1fb0c8", "#0f6a98", "stripes", "#ffe27a", "#fff", "#ffe27a", "#ffe27a")),
  c6: S("#e6ab82", "#c0745c", "#cf8f6c", "#3a2230", "#6e4a5c", "curls", 0.222, C("#ffb82a", "#d8761c", "square", "#3a5af0", "#fff", "#3a5af0", "#3a5af0")), c7: S("#ffe0c8", "#ec9478", "#eeb698", "#7a4527", "#a8653c", "band", 0.22, C("#8a5af0", "#4a2ab0", "stripe", "#8ff0d8", "#fff", "#8ff0d8", "#8ff0d8"), { lash: true }),
  // the paper world
  str0: S("#e2a67c", "#bc705a", "#cb8c6a", "#1c1a34", "#4c4a7c", "side", 0.238, C("#2a2f5c", "#14163a", "square", "#8a9cff", "#fff", "#454c8a", "#8a9cff"), { hat: "slab", hatC: ["#2a2f5c", "#14163a", "#8a9cff"], glass: "#14163a", dark: true }), str1: S("#ffd9bc", "#ec9478", "#eeb698", "#e8e4f4", "#ffffff", "bob", 0.216, C("#40306e", "#201440", "yoke", "#ff5f8f", "#fff", "#6a55a8", "#ff5f8f"), { brow: "#8a84a8", lash: true }),
  mk0: S("#ffd2ae", "#e8907a", "#efb79a", "#a4532a", "#c9773f", "curls", 0.236, C("#e8344e", "#9a1444", "stripes", "#ffd98a", "#fff", "#ffd98a", "#ffd98a")), mk1: S("#a0623e", "#7a3e30", "#8a4e34", "#33203a", "#6a4a78", "buns", 0.214, C("#2f8fe8", "#1a4fae", "patched", "#ffd23c", "#ff8fb0", "#ffd23c", "#ffd23c"), { lash: true, glass: "#ffd23c" }),
};
export const cosOf = (w: Folk): Cos => SPEC[w].a;
