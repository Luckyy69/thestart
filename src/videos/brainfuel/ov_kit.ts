// OWNER: agent b (overlays). Shared helpers for the 2D overlays (ov_labels / ov_think / ov_stamp): ONE display face, sizing by CAP height,
// exact text widths measured on a canvas (the face is an installed system font, so measuring is synchronous + deterministic), a seeded hash.
export const OV_FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** Inter Display cap height / em */
export const OV_CAP_EM = 0.727;
/** the font size (px) whose cap height is `cap` px */
export const fsForCap = (cap: number) => cap / OV_CAP_EM;
let cv: HTMLCanvasElement | null = null;
const cache = new Map<string, number>();
/** the text's advance width (px) at font size `fs` (weight 900) */
export const textW = (text: string, fs: number, weight = 900) => {
  const k = `${weight}|${text}`;
  let w1 = cache.get(k);
  if (w1 === undefined) {
    if (!cv) cv = document.createElement("canvas");
    const g = cv.getContext("2d")!;
    g.font = `${weight} 100px ${OV_FONT}`;
    w1 = g.measureText(text).width / 100;
    cache.set(k, w1);
  }
  return w1 * fs;
};
/** a seeded 0..1 hash */
export const hs = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
