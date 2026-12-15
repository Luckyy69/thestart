// OWNER: cast (agent c). BEAN for "Puppet Fingers": SEATED behind the kitchen table (cast_hb hSeat: the striped tee, the green headset
// round his neck, his legs dangling under the table), his head (cast_hb hHead on a sharper zoomed card nearer the lens), his two ARMS
// as REAL 3D limbs (cast_p3: the shoulders are his card's shoulder points; elbow, wrist + the hand frame in world metres, so the hand is
// perspective-correct raised, flat on the table, folded, pointing). THE MEME head (shot 7) = fgStrain: the head outline INTACT (the
// same bean blob, no cheek puffs, no wedges), TOMATO RED from the cheeks up (a gradient in the drawing), a throbbing forehead VEIN,
// BULGING eyes with pin pupils glaring down at his stuck finger, brows crashing into a V, TEETH GRITTED in a wide clenched bar, sweat.
import { Pen, INK, blobPts, headBlob, thickAngle, mul as mulC } from "../bridge/toon";
import { P2, WHITE, rgba, local, thru, zig, tapered, glow, cl01, lerp, SH_SKIN } from "./cast_kit";
import { SKIN_B, B_A, SIT_HEAD, ear, hairCap, TEE, TEE_DK, STRIPE } from "./cast_bean";
import { NOSE_Y } from "./cast_nb";

export { SIT_HEAD };
export const SKIN_SH = mulC(SKIN_B, SH_SKIN);
export const TEE_C = TEE, TEE_SH = TEE_DK, STRIPE_C = STRIPE;

const TOMATO = "#ff3a2a", TOMATO_DK = "#c81a1a", VEIN = "#9a0c1c";
export type StrainS = { light: number; quake: number; red: number; vein: number; sweat: number; bulge: number; look: P2 };
const ellP = (cx: number, cy: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; o.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return o; };
/** THE MEME: BEAN straining with ALL his might (head-local, drawn at H; a = B_A). Two drawings alternate small parts only (the vein
 *  throb, the sweat flick) on 4-frame steps; the head shudder is the card's offset (cast.ts). */
export const fgStrain = (p: Pen, s: StrainS, H: P2 = SIT_HEAD) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, lt = s.light, g = p.g, R = cl01(s.red), vn = s.vein ? 1 : 0, bu = cl01(s.bulge);
  local(p, H[0], H[1], 0, () => {
    // ---- the ears (flushed) ----
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.08 * a, 0, () => {
      p.ell(0, 0, 0.17 * a, 0.23 * a, lerpC(SKIN_B, TOMATO, 0.85 * R), 4.5);
      p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
    });
    // ---- the head: the SAME bean outline (intact), skin + the red flush rising from the cheeks to the crown ----
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, SKIN_B, mulC(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      const gr = g.createLinearGradient(0, 0.95 * a, 0, -0.9 * a);
      gr.addColorStop(0, rgba(TOMATO, 0.0)); gr.addColorStop(0.28, rgba(TOMATO, 0.55 * R)); gr.addColorStop(0.55, rgba(TOMATO, 0.95 * R)); gr.addColorStop(1, rgba(TOMATO_DK, 1 * R));
      g.fillStyle = gr; g.fillRect(-1.4 * a, -1.4 * a, 2.8 * a, 2.8 * a);
      glow(p, 0, -0.55 * a, 0.7 * a, "#ff7a5a", 0.28 * R);
      // the cheeks: two hot discs + strain dimples
      for (const sd of [-1, 1]) { glow(p, sd * 0.6 * a, 0.36 * a, 0.3 * a, "#e8102a", 0.5 * R); p.stroke(thru([sd * 0.72 * a, 0.22 * a], [sd * 0.8 * a, 0.36 * a], [sd * 0.74 * a, 0.5 * a], 6), 4.5, rgba(INK, 0.45)); }
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // ---- the hair cap (intact, a little lifted with effort) ----
    hairCap(p, a, lt);
    // ---- the forehead VEIN: a fat forked vein, throbbing (vn: thicker + brighter) ----
    {
      const k = 1 + 0.22 * vn;
      const main = zig([-0.05 * a, -0.68 * a], [0.12 * a, -0.4 * a], 4, 0.04 * a, 5), fork1 = zig([0.04 * a, -0.55 * a], [-0.16 * a, -0.42 * a], 3, 0.03 * a, 9), fork2 = zig([0.07 * a, -0.5 * a], [0.3 * a, -0.47 * a], 3, 0.03 * a, 11);
      for (const [pts, w] of [[main, 1], [fork1, 0.75], [fork2, 0.75]] as [P2[], number][]) { p.stroke(pts, (15 * k + 5) * w, INK); p.stroke(pts, 15 * k * w, VEIN); p.stroke(pts, 5 * k * w, "#ff6a6a"); }
      // a temple vein (screen-left)
      const tv = zig([-0.84 * a, -0.3 * a], [-0.7 * a, -0.06 * a], 3, 0.03 * a, 13);
      p.stroke(tv, 12 * k, INK); p.stroke(tv, 8 * k, VEIN); p.stroke(tv, 3 * k, "#ff6a6a");
    }
    // ---- BULGING eyes: big white globes, bloodshot, pin pupils glaring DOWN at the stuck finger ----
    for (const sd of [-1, 1]) {
      const cx = sd * 0.4 * a, cy = -0.12 * a, rx = (0.25 + 0.06 * bu) * a, ry = (0.27 + 0.07 * bu) * a;
      p.ell(cx, cy + 0.05 * a, rx * 1.02, ry * 0.7, mulC(TOMATO, [0.7, 0.55, 0.55]), 0);
      p.ell(cx, cy, rx, ry, WHITE, 6);
      for (let i = 0; i < 4; i++) { const an = (sd < 0 ? 0.1 : 2.4) + i * 0.55; p.stroke(thru([cx + Math.cos(an) * rx * 0.96, cy + Math.sin(an) * ry * 0.96], [cx + Math.cos(an + 0.12) * rx * 0.72, cy + Math.sin(an + 0.12) * ry * 0.72], [cx + Math.cos(an) * rx * 0.55, cy + Math.sin(an) * ry * 0.55], 5), 2.4, rgba("#e8303a", 0.8)); }
      const px = cx + s.look[0] * rx * 0.45, py = cy + s.look[1] * ry * 0.5;
      p.ell(px, py, 0.068 * a, 0.075 * a, INK, 0);
      p.dot(px - 0.022 * a, py - 0.026 * a, 0.022 * a, WHITE);
      p.ell(cx, cy, rx, ry, null, 6);
      // the brow: a thick slab crashing DOWN toward the nose (a furious-effort V)
      tapered(p, [cx - sd * 0.24 * a, cy - ry - 0.02 * a], [cx + sd * 0.34 * a, cy - ry - 0.2 * a], 24, 13, INK);
    }
    // ---- the nose (BEAN's red nose, squashed up a touch) ----
    p.ell(0, NOSE_Y + 0.04 * a, 16.5, 13, "#ff2a1a", 4.5); p.ell(-4.5, NOSE_Y, 5, 3.2, rgba(WHITE, 0.85), 0);
    // ---- TEETH GRITTED: a wide clenched bar, both rows, lips pulled back + down at the corners ----
    {
      const my = 0.5 * a, w = 0.5 * a, h = 0.17 * a;
      const m: P2[] = [...thru([-w, my - 0.02 * a], [0, my - h - 0.03 * a], [w, my - 0.02 * a], 12), ...thru([w, my - 0.02 * a], [w * 1.04, my + 0.1 * a], [w * 0.92, my + h * 0.95], 6).slice(1),
        ...thru([w * 0.92, my + h * 0.95], [0, my + h + 0.06 * a], [-w * 0.92, my + h * 0.95], 12).slice(1), ...thru([-w * 0.92, my + h * 0.95], [-w * 1.04, my + 0.1 * a], [-w, my - 0.02 * a], 6).slice(1)];
      p.poly(m, "#ffe8ec", 6);
      p.clip(m, () => {
        p.poly([[-w * 1.2, my - h * 1.6], [w * 1.2, my - h * 1.6], [w * 1.2, my - h * 0.55], [-w * 1.2, my - h * 0.55]], "#ff8a9a", 0); // the gums
        const n = 7;
        for (let i = 0; i <= n; i++) { const x = -w + (i * 2 * w) / n; p.stroke([[x, my - h * 0.62], [x, my + h * 1.2]], 3.2, rgba(INK, 0.75)); }
        p.stroke(thru([-w, my + 0.05 * a], [0, my + 0.03 * a], [w, my + 0.05 * a], 10), 4.5, INK);
      });
      p.poly(m, null, 6);
      // lip corners strained down + the chin crease
      for (const sd of [-1, 1]) p.stroke(thru([sd * w * 1.02, my + 0.02 * a], [sd * w * 1.14, my + 0.12 * a], [sd * w * 1.1, my + 0.22 * a], 6), 5, INK);
      p.stroke(thru([-0.16 * a, my + h + 0.18 * a], [0, my + h + 0.13 * a], [0.16 * a, my + h + 0.18 * a], 8), 4.5, rgba(INK, 0.6));
    }
    // ---- sweat beads on the temples (two drawings: they flick) ----
    if (s.sweat >= 0) for (const sd of [-1, 1]) {
      const fl = s.sweat ? 1 : 0;
      local(p, sd * (0.78 + 0.05 * fl) * a, (-0.56 - 0.04 * fl) * a, sd * 0.3, () => { p.poly([[0, -0.15 * a], [0.08 * a, 0.02 * a], [0, 0.1 * a], [-0.08 * a, 0.02 * a]], "#bfe8ff", 3.5); p.ell(-0.02 * a, 0, 0.02 * a, 0.03 * a, rgba(WHITE, 0.9), 0); });
    }
  });
  p.ol = olS;
};
export const lerpC = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), u = cl01(t);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - u) + ((pb >> s) & 255) * u).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};
void lerp; void ellP;
