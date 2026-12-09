// OWNER: cast. THE YAWN FACE for every bean in "Catch This Yawn" (head-local frame: head centre 0,0, y down, half-width a)
// and BEAN's MEME mega-yawn (the peak, 529-548). One drawing language for every yawn in the film (story YAWNS / yawnAt):
//   open 0..0.25 the INHALE (drowsy half-lids, the mouth a little "o", brows lifting) -> 0.25..1 the WIDE yawn (eyes
//   squeezed into crinkled arcs, brows UP, the jaw drops: the head's chin stretches, a tall dark oval mouth with the top
//   teeth, a dangling uvula, the tongue, a tear at the outer corner) -> the close.
// The MEME (BEAN only): the bean silhouette BREAKS: the jaw drops to his belly (the mouth is bigger than his head), a
// visible uvula + tonsils, the tongue CURLS up, eyes squeezed into happy crescents spurting tears, brows sky-high.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, TONGUE, rgba, rrect, thru, ellPts, glow, local, tapered, SH_SKIN, cl01, lerp } from "./cast_kit";

export const THROAT = "#3e0818", THROAT_DK = "#1a0208", LIP = "#c8405a", UVULA = "#ff5a78", TEAR = "#bfe8ff";

/** the head contour stretched by a yawn: the chin drops (points below the eyes stretch down by up to 34 %), the cheeks
 *  narrow a touch, the crown lifts a little */
export const yawnHeadPts = (seed: number, a: number, open: number): P2[] =>
  blobPts(0, 0, headBlob(seed, a, 0)).map(([x, y]) => (y > -0.05 * a ? [x * (1 - 0.05 * open), y * (1 + 0.34 * open)] : [x * (1 + 0.02 * open), y * (1 + 0.03 * open)]) as P2);

/** a single tear drop (tip up) */
export const tearDrop = (p: Pen, x: number, y: number, s: number, rot = 0) => local(p, x, y, rot, () => {
  p.poly([[0, -1.3 * s], [0.62 * s, 0.1 * s], [0.5 * s, 0.6 * s], [0, 0.85 * s], [-0.5 * s, 0.6 * s], [-0.62 * s, 0.1 * s]], TEAR, Math.max(1.5, 0.16 * s));
  p.dot(-0.18 * s, 0.1 * s, 0.17 * s, "rgba(255,255,255,0.9)");
});

export type YawnFaceO = {
  open: number; skin: string; ph?: number; shift?: number; tear?: number; nose?: string; brow?: string; noBrow?: boolean;
  /** draw the eyes (false when glasses / a cap brim cover them: the caller draws its own) */ eyes?: boolean;
};
/** the yawn face (eyes, brows, nose, mouth) on a head of half-width a (draw AFTER the head fill + ink ring) */
export const yawnFace = (p: Pen, a: number, o: YawnFaceO) => {
  const u = a / 50, op = cl01(o.open), sx = (o.shift ?? 0) * a * 0.4, ph = o.ph ?? 0;
  const ey = -0.1 * a - 0.04 * a * op, ex = 0.37 * a;
  // blush (rosy from the effort)
  for (const s of [-1, 1]) glow(p, sx + s * 0.62 * a, 0.26 * a, 0.3 * a, "#ff6a7a", 0.25 + 0.3 * op);
  for (const s of [-1, 1]) {
    const x = sx + s * ex;
    if (o.eyes !== false) {
      if (op < 0.3) {
        // drowsy: heavy lids sliding down over the pupils
        const k = op / 0.3, wpts = ellPts(x, ey, 10 * u, 9 * u, 30);
        p.poly(wpts, WHITE, 0);
        p.clip(wpts, () => {
          p.ell(x, ey + 2.5 * u, 4.8 * u, 5.4 * u, INK, 0); p.dot(x - 1.5 * u, ey + 0.6 * u, 1.3 * u, WHITE);
          p.poly([[x - 14 * u, ey - 14 * u], [x + 14 * u, ey - 14 * u], [x + 14 * u, ey - 1 * u + 6 * u * k], [x - 14 * u, ey - 1 * u + 6 * u * k]], mul(o.skin, [0.93, 0.85, 0.88]), 0);
        });
        p.poly(wpts, null, 2.4 * u);
        p.stroke(thru([x - 11 * u, ey - 1 * u + 6 * u * k], [x, ey + 0.4 * u + 6 * u * k], [x + 11 * u, ey - 1 * u + 6 * u * k], 8), 4 * u);
      } else {
        // squeezed shut: a fat arc bowed UP + crinkles at the outer corner + a lower lash crease
        const w = 10.5 * u, sq = 1 + 0.25 * op;
        p.stroke(thru([x - w, ey + 2.5 * u], [x, ey - 4.5 * u * sq], [x + w, ey + 2.5 * u], 10), 4.8 * u);
        p.stroke(thru([x - 0.6 * w, ey + 5 * u], [x, ey + 3.4 * u], [x + 0.6 * w, ey + 5 * u], 6), 1.8 * u, rgba(INK, 0.6));
        for (let i = 0; i < 3; i++) p.stroke([[x + s * (w + 1.5 * u), ey - 2 * u + i * 3.2 * u], [x + s * (w + 6.5 * u), ey - 4.5 * u + i * 4.8 * u]], 1.9 * u);
        const tk = cl01(o.tear ?? (op - 0.55) / 0.3);
        if (tk > 0.02) tearDrop(p, x + s * (w + 1 * u), ey + 6 * u + 3 * u * (ph ? 1 : 0) * tk, 4.4 * u * (0.5 + 0.5 * tk), s * 0.3);
      }
    }
    if (!o.noBrow) {
      const by = ey - 19 * u - 9 * u * op;
      tapered(p, [x - s * 9 * u, by - 3 * u * op], [x + s * 10 * u, by + 1.5 * u * op], 6 * u, 3.4 * u, o.brow ?? INK);
    }
  }
  // nose (pushed up by the stretch)
  const ny = 0.13 * a - 0.03 * a * op;
  p.ell(sx * 1.05, ny, 6.6 * u, 5.4 * u, o.nose ?? mul(o.skin, [0.97, 0.86, 0.85]), 2.2 * u);
  p.dot(sx * 1.05 - 2 * u, ny - 1.6 * u, 1.5 * u, "rgba(255,255,255,0.85)");
  yawnMouth(p, sx * 0.9, 0.3 * a, a, op, ph);
};
/** the yawn mouth: top centre (mx, top), head half-width a, open 0..1 */
export const yawnMouth = (p: Pen, mx: number, top: number, a: number, op: number, ph = 0) => {
  const u = a / 50, hw = a * (0.12 + 0.3 * op), h = a * (0.09 + 0.86 * op), cy = top + h / 2;
  if (op < 0.06) { p.ell(mx, top + 3 * u, 4 * u, 3 * u, THROAT, 2.4 * u); return; }
  // a tall rounded oval, flatter on top (the upper lip), fuller at the bottom
  const pts: P2[] = [];
  for (let i = 0; i < 44; i++) {
    const t = (i / 44) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const yy = s < 0 ? -(Math.abs(s) ** 1.6) : Math.abs(s) ** 0.9;
    pts.push([mx + hw * c * (1 + 0.06 * s), cy + (h / 2) * yy]);
  }
  p.poly(pts, THROAT, 0);
  p.clip(pts, () => {
    glow(p, mx, cy + 0.05 * h, Math.max(hw, h / 2) * 0.8, THROAT_DK, 0.9);
    if (op > 0.25) {
      // the top teeth (a soft white strip) + the uvula hanging from the soft palate
      p.poly(rrect(mx - hw * 0.75, top - 4 * u, mx + hw * 0.75, top + 0.1 * h + 2 * u, 3 * u), WHITE, 1.6 * u);
      const uy = top + 0.12 * h, ul = 0.24 * h * cl01((op - 0.25) / 0.5), sw = (ph ? 1 : -1) * 0.6 * u;
      p.poly([[mx - 3 * u, uy], [mx + 3 * u, uy], [mx + 3.4 * u + sw, uy + ul * 0.75], [mx + sw, uy + ul + 3 * u], [mx - 3.4 * u + sw, uy + ul * 0.75]], UVULA, 1.6 * u);
    }
    // the tongue lying in the bottom of the mouth (a centre groove)
    const ty = top + h * 0.95, tw = hw * 0.86, th = Math.max(3 * u, 0.3 * h);
    p.ell(mx, ty, tw, th, TONGUE, 2 * u);
    p.stroke([[mx, ty - th * 0.75], [mx, ty - th * 0.2]], 1.6 * u, rgba("#c83a5a", 0.8));
  });
  p.poly(pts, null, 3.2 * u);
  // stretch creases at the corners
  if (op > 0.45) for (const sd of [-1, 1]) p.stroke(thru([mx + sd * (hw + 2 * u), top + 0.1 * h], [mx + sd * (hw + 5 * u), cy - 0.05 * h], [mx + sd * (hw + 3 * u), cy + 0.2 * h], 6), 1.8 * u, rgba(INK, 0.65));
};

// ======================================================================================================================
// THE MEME: BEAN's ENORMOUS brain-cooling yawn (head-local frame; a = BEAN's head half-width). ph = two-drawing jitter.
// The skull stays a bean; below the eyes the jaw drops to his belly (to y ~3.3 a): a mouth bigger than his whole head.
// ======================================================================================================================
export const MEME_JAW = 3.25;
export const memeHeadPts = (a: number, k = 1): P2[] => {
  const n = 72, b = blobPts(0, 0, headBlob(23, a, 0), n), j = MEME_JAW * k;
  const crown = [...b.slice(n / 2), b[0]]; // the left cheek (t = pi) over the crown to the right cheek (t = 2 pi)
  const R = crown[crown.length - 1], L = crown[0];
  // the jaw: down the right cheek, round the huge chin, up the left cheek (clockwise on screen)
  // (qa) the jaw HANGS: pinched in under the cheekbones, narrower than the skull, so it reads as a dropped jaw (his shirt shows beside it)
  const jaw: P2[] = [...thru(R, [0.86 * a, 0.95 * a * k], [0.74 * a, 1.5 * a * k], 10).slice(1), ...thru([0.74 * a, 1.5 * a * k], [0.8 * a, j * a - 0.9 * a], [0.62 * a, j * a - 0.3 * a], 12).slice(1), ...thru([0.62 * a, j * a - 0.3 * a], [0, j * a + 0.22 * a], [-0.62 * a, j * a - 0.3 * a], 18).slice(1), ...thru([-0.62 * a, j * a - 0.3 * a], [-0.8 * a, j * a - 0.9 * a], [-0.74 * a, 1.5 * a * k], 12).slice(1), ...thru([-0.74 * a, 1.5 * a * k], [-0.86 * a, 0.95 * a * k], L, 10).slice(1, -1)];
  return [...jaw, ...crown];
};
/** the meme face + jaw (draw INSIDE the meme head after its fill) */
export const memeFace = (p: Pen, a: number, skin: string, ph: number, k = 1, lt = -2.3) => {
  const u = a / 50, j = MEME_JAW * k;
  void lt;
  // cheeks blazing
  for (const s of [-1, 1]) glow(p, s * 0.74 * a, 0.42 * a, 0.42 * a, "#ff4a6a", 0.6);
  // eyes: squeezed into happy crescents (bowed UP, lashes under: they read as EYES, not brows) + crinkles + TEARS spurting sideways
  const ey = -0.1 * a;
  for (const s of [-1, 1]) {
    const x = s * 0.4 * a, w = 14 * u;
    p.stroke(thru([x - w, ey + 5 * u], [x, ey - 9 * u], [x + w, ey + 5 * u], 12), 4.6 * u);
    for (const q of [-0.55, 0, 0.55]) p.stroke([[x + q * w, ey + 1.5 * u - 3 * u * (1 - Math.abs(q))], [x + q * 1.3 * w, ey + 7 * u - 3 * u * (1 - Math.abs(q))]], 2.2 * u);
    for (let i = 0; i < 3; i++) p.stroke([[x + s * (w + 2 * u), ey - 4 * u + i * 4 * u], [x + s * (w + 9 * u), ey - 8 * u + i * 6.5 * u]], 2.4 * u);
    // the tear fountain: three drops arcing outward (two drawings)
    for (let i = 0; i < 3; i++) {
      const tt = (i + (ph ? 0.5 : 0)) / 3, dx = s * (w + 6 * u + tt * 26 * u), dy = 5 * u - 26 * u * tt + 40 * u * tt * tt;
      tearDrop(p, x + dx, ey + dy, (6.2 - 1.4 * i) * u, s * (0.4 + tt));
    }
    // brows sky-high, arched
    const by = ey - 30 * u;
    tapered(p, [x - s * 11 * u, by - 3 * u], [x + s * 12 * u, by + 1 * u + (ph ? 1.5 * u : 0)], 7 * u, 4 * u);   // (qa) inner ends UP: bliss, not anger
  }
  // the red nose, pushed up
  p.ell(0, 0.06 * a, 8 * u, 6.6 * u, "#ff5a4a", 2.6 * u); p.dot(-2.6 * u, 0.06 * a - 2.4 * u, 2 * u, "rgba(255,255,255,0.85)");
  // THE MOUTH: from under the nose to the dropped chin
  const top = 0.22 * a, bot = (j - 0.2) * a, hw = 0.62 * a, cy = (top + bot) / 2, hh = (bot - top) / 2, sq = ph ? 1.012 : 0.992;
  const mp: P2[] = [];
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const yy = s < 0 ? -(Math.abs(s) ** 2.2) : Math.abs(s) ** 0.85;
    mp.push([hw * sq * c * (1 + 0.1 * s), cy + hh * yy]);
  }
  p.poly(mp, THROAT, 0);
  p.clip(mp, () => {
    // the deep throat (dark, a soft red rim of flesh)
    glow(p, 0, cy - 0.05 * hh, hw * 1.1, THROAT_DK, 1);
    p.ell(0, cy - 0.12 * hh, 0.34 * hw, 0.3 * hh, rgba("#0a0004", 0.85), 0);
    // throat rings (the wind rushing in)
    for (let r = 0; r < 3; r++) p.ell(0, cy - 0.12 * hh, (0.42 + 0.17 * r) * hw, (0.36 + 0.15 * r) * hh, null, 1.4 * u + 0 * r);
    // tonsils
    for (const s of [-1, 1]) p.ell(s * 0.86 * hw, cy - 0.3 * hh, 0.12 * hw, 0.16 * hh, "#d8405e", 1.6 * u);   // (qa) small fleshy bumps tucked into the walls (never a second pair of eyes)
    // the soft palate arch + the UVULA swinging
    p.stroke(thru([-0.8 * hw, top + 0.32 * hh], [0, top + 0.06 * hh], [0.8 * hw, top + 0.32 * hh], 12), 3 * u, "#ff8aa0");
    const sw = (ph ? 1 : -1) * 0.07 * hw, ul = 0.42 * hh, ux = 0, uy = top + 0.12 * hh;
    const uv: P2[] = [[ux - 0.07 * hw, uy], [ux + 0.07 * hw, uy], ...thru([ux + 0.07 * hw, uy], [ux + 0.06 * hw + sw * 0.5, uy + ul * 0.6], [ux + 0.1 * hw + sw, uy + ul], 8).slice(1), ...thru([ux + 0.1 * hw + sw, uy + ul], [ux + sw, uy + ul + 0.13 * hw], [ux - 0.1 * hw + sw, uy + ul], 8).slice(1), ...thru([ux - 0.1 * hw + sw, uy + ul], [ux - 0.06 * hw + sw * 0.5, uy + ul * 0.6], [ux - 0.07 * hw, uy], 8).slice(1)];
    p.poly(uv, UVULA, 3 * u); p.ell(ux - 0.03 * hw + sw, uy + ul * 0.85, 0.025 * hw, 0.05 * hh, rgba(WHITE, 0.5), 0);
    // the top teeth (six chunky incisors under the lip) + the bottom row
    for (let i = 0; i < 6; i++) {
      const x0 = (-0.66 + i * 0.22) * hw, yb = top + (0.05 + 0.04 * Math.abs(i - 2.5)) * hh * 0.5;
      p.poly(rrect(x0, top - 6 * u, x0 + 0.2 * hw, yb + 0.15 * hh, 5 * u), WHITE, 2.4 * u);
    }
    for (let i = 0; i < 6; i++) {
      const x0 = (-0.62 + i * 0.21) * hw;
      p.poly(rrect(x0, bot - 0.15 * hh - 0.02 * Math.abs(i - 2.5) * hh, x0 + 0.19 * hw, bot + 6 * u, 5 * u), WHITE, 2.4 * u);
    }
    // THE TONGUE: lying long down the bottom, its tip CURLING UP and back (a pink wave)
    const tb = bot - 0.06 * hh, tw = 0.62 * hw;
    const tg: P2[] = [...thru([-tw, tb], [-tw * 1.05, tb - 0.36 * hh], [-tw * 0.5, tb - 0.52 * hh], 10), ...thru([-tw * 0.5, tb - 0.52 * hh], [0, tb - 0.78 * hh], [tw * 0.5, tb - 0.52 * hh], 10).slice(1), ...thru([tw * 0.5, tb - 0.52 * hh], [tw * 1.05, tb - 0.36 * hh], [tw, tb], 10).slice(1)];
    p.poly(tg, TONGUE, 3 * u);
    p.stroke(thru([0, tb - 0.66 * hh], [ph ? 1.5 * u : -1.5 * u, tb - 0.4 * hh], [0, tb - 0.12 * hh], 8), 2.4 * u, "#c83a5a");
    // the curled tip (a rolled lip of tongue folding back toward the throat)
    p.ell(0, tb - 0.73 * hh, 0.36 * tw, 0.1 * hh, mul(TONGUE, [1.06, 1.06, 1.06]), 2.6 * u);
    p.ell(0, tb - 0.71 * hh, 0.2 * tw, 0.04 * hh, rgba(WHITE, 0.5), 0);
  });
  // thick lips ring + stretch creases
  p.poly(mp, null, 6.5 * u);
  p.stroke(mp.slice(0, 33), 2.4 * u, LIP);
  for (const sd of [-1, 1]) {
    p.stroke(thru([sd * (hw + 4 * u), top + 0.1 * hh], [sd * (hw + 8 * u), cy - 0.4 * hh], [sd * (hw + 6 * u), cy], 8), 2.6 * u, rgba(INK, 0.7));
    p.stroke(thru([sd * (hw + 3 * u), cy + 0.3 * hh], [sd * (hw + 6 * u), cy + 0.5 * hh], [sd * (hw + 2 * u), cy + 0.72 * hh], 8), 2.2 * u, rgba(INK, 0.6));
  }
  // the chin dimple
  p.arc(0, (j - 0.05) * a, 0.13 * a, 0.04 * a, 20, 160, 2.6 * u, rgba(INK, 0.6));
};
/** draw the whole MEME head (ears + skull + dropped jaw + face + hair), head centre (0,0) */
export const memeHead = (p: Pen, a: number, skin: string, lt: number, ph: number, hair: (p: Pen) => void, ear: (p: Pen, sd: number) => void, k = 1) => {
  for (const sd of [-1, 1]) ear(p, sd);
  const hp = memeHeadPts(a, k);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a * 1.6, 0.35);
  p.clip(hp, () => { glow(p, 0, -0.4 * a, 0.9 * a, "#fff4c0", 0.3); });
  p.inkRing(hp, 6.5, thickAngle(lt), 0.4);
  memeFace(p, a, skin, ph, k, lt);
  hair(p);
};
void lerp;
