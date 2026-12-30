// OWNER: cast. WHO IS WHO: BEAN in a closed knit jumper with broad horizontal bands (turquoise, tomato, sunflower), aubergine trousers as wide as the hem with a broad turquoise turn-up, flat dark shoes, a broad flat square paper crown;
// THE LADY: tiny, very broad, a raspberry dress with broad horizontal bands down to the floor, an enormous flat lilac hat with a square bow, square glasses; OTTO (moustache, bottle green) and nine kinds of guests with flat square hats.
import { Folk, Costume, BD_PAL } from "./story";
export type Hair = "bean" | "long";
export type Front = "coat";
/** the bands of the jumper from the hem up [colour, its lower edge], trousers, their shade, collar, shoes, their sole, sleeves, their shade, cuff, turn-up */
export type Cos = { top: string; dk: string; f: Front; bands: [string, string][]; tr: string; trDk: string; col: string; sh: string; shDk: string; sl: string; slDk: string; cuff: string; up: string };
export type HatK = "crown" | "wide" | "pill" | "cap" | "box" | "band" | "flat";
export type Spec = { skin: string; ear: string; lid: string; hair: string; hi: string; style: Hair; brow: string; lash?: boolean; mo?: string; glass?: string; glove?: string; wide: number; /** how far out the mittens rest (m) */ out?: number; cos: Cos; dress?: boolean; /** the head's own scale */ hs?: number; hat: [HatK, string, string, string, string, string] };
const P = BD_PAL; type C2 = [string, string];
const Q: C2 = [P.turq, P.turqDk], O: C2 = [P.tom, P.tomDk], S: C2 = [P.sun, P.sunDk], R: C2 = [P.rasp, P.raspDk], K: C2 = [P.pink, P.pinkDk], L: C2 = [P.lil, P.lilDk], G: C2 = ["#35b06a", "#156a48"], B: C2 = ["#3f7cf0", "#2140a4"], V: C2 = ["#8a48c0", "#4c2080"], A: C2 = ["#ff9a4a", "#d0582c"], M: C2 = ["#7ce0bc", "#2c9c84"], W: C2 = ["#fff0d0", "#e8b890"];
const cos = (b: C2[], tr: C2, sl: C2, cuff: C2): Cos => ({ top: sl[0], dk: sl[1], f: "coat", bands: b, tr: tr[0], trDk: tr[1], col: cuff[0], sh: P.shoe, shDk: P.shoeDk, sl: sl[0], slDk: sl[1], cuff: cuff[0], up: cuff[0] });
const SK: Record<string, [string, string, string]> = { a: ["#ffdcc0", "#e8907a", "#f0b295"], b: ["#e8ac80", "#c07858", "#cc8c66"], c: ["#ffd2b8", "#e88a7a", "#f0a890"], d: ["#b87850", "#8c5038", "#9c6040"], e: ["#8a5638", "#64382a", "#74462e"], f: ["#f4c49c", "#d08a6a", "#dca47c"] };
const HR: Record<string, [string, string, string]> = { brown: ["#7a4527", "#a8653c", "#9a6a48"], dark: ["#3c2438", "#6a4460", "#5a3444"], ginger: ["#d86a2c", "#ff9a4a", "#b8542c"], silver: ["#a89ac8", "#dcd2f0", "#8a7cb0"], blond: ["#e8a83a", "#ffd878", "#b87a2c"], black: ["#2a1c34", "#54406a", "#3c2a44"] };
const mk = (sk: string, hr: string, b: C2[], sl: C2, cuff: C2, hat: Spec["hat"], o: Partial<Spec> = {}): Spec => ({ skin: SK[sk][0], ear: SK[sk][1], lid: SK[sk][2], hair: HR[hr][0], hi: HR[hr][1], brow: HR[hr][2], style: "bean", glove: cuff[0], wide: 0.25, out: 0.282, cos: cos(b, V, sl, cuff), hat, ...o });
const hat = (k: HatK, a: C2, b: C2, hi: string): Spec["hat"] => [k, a[0], a[1], b[0], b[1], hi];
export const SPEC: Record<Folk, Spec> = {
  bean: mk("a", "brown", [S, O, Q, S, O], Q, O, hat("crown", S, O, "#fff0a8"), { glove: "#ffc83a", cos: { ...cos([S, O, Q, S, O], [P.aub, P.aubDk], Q, S), up: P.turq, col: P.tom } }),
  lady: mk("f", "silver", [K, R, R, K, R], R, L, hat("wide", L, R, "#ecdcff"), { glass: "#4a2468", wide: 0.335, out: 0.375, dress: true, hs: 1.13 }),
  otto: mk("d", "black", [G, W, G, G, W], G, S, hat("cap", G, S, "#b8f0c0"), { mo: "#2a1c34", wide: 0.29, out: 0.32 }),
  g0: mk("b", "dark", [V, S, V, V, S], V, S, hat("pill", S, O, "#fff2b0"), { style: "long", lash: true }),
  g1: mk("c", "ginger", [B, W, B, B, W], B, W, hat("cap", O, S, "#ffc0b0")),
  g2: mk("e", "black", [S, Q, S, S, Q], S, Q, hat("box", Q, S, "#c0fff0")),
  g3: mk("a", "blond", [O, M, O, O, M], O, M, hat("flat", B, S, "#c0d8ff"), { style: "long", lash: true }),
  g4: mk("d", "dark", [M, V, M, M, V], M, V, hat("box", V, S, "#e0c0ff")),
  g5: mk("f", "brown", [K, B, K, K, B], K, B, hat("pill", B, K, "#c0d8ff"), { style: "long", lash: true }),
  g6: mk("b", "black", [A, G, A, A, G], A, G, hat("cap", G, A, "#b8f0c0")),
  g7: mk("e", "dark", [Q, K, Q, Q, K], Q, K, hat("flat", K, V, "#ffd8e0"), { lash: true, style: "long" }),
  g8: mk("c", "silver", [G, S, G, G, S], G, S, hat("box", A, B, "#ffe0b0"), { mo: "#8a7cb0" }),
};
export const cosOf = (w: Folk, _c: Costume): Cos => SPEC[w].cos;
