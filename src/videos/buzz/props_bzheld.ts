// OWNER: agent b (interior / props). THE HELD PROPS' ART for cast (Canvas2D drawers, pure functions of their inputs; cast owns WHERE
// they go and the hands that grip them: call these at the contract points, then draw the gripping hand ON TOP). Sizes in metres x `um`
// (cast's px-per-metre, cast_rl_limb UM), so they match BEAN's drawing scale in every shot.
//   drawPhone2D       THE GENERIC PHONE: a rounded dark slab (plain bezel, NO logo, NO brand, NO real UI). toLens turns it about its long
//                     axis (squash through edge-on, never a flip): the BACK (plain, one round camera dot) <-> the SCREEN: "zero" = a big
//                     "0" + an EMPTY bubble outline (nothing came), "feed" = generic bubbles scrolling ("…" / heart / smiley), "dark" =
//                     black glass + a sheen. `glow` spills a soft cold-blue halo off the screen edge (dusk).
//   drawBurger2D      THE BURGER: clearly ROUND (as wide as tall-ish: a domed sesame bun, lettuce frill, a cheese corner, a patty, the
//                     bottom bun); optional bite scallops; `buzz` squishes it (the phantom rattle) without changing its round silhouette.
//   drawFollowSign2D  THE FOLLOW SIGN ON ITS POLE: the pink pill board ("FOLLOW", white, ink-edged: caps ~0.17 m = >= 6 % of C4follow),
//                     a wooden pole from the board down INTO the fist; k scales the WHOLE sign + pole about the fist (the POOF).
// Generic only. No text except "0" and "FOLLOW" (fx.ts's list).
import { BZ_PAL } from "./story";
import { drawBubble } from "./glyph";
import { word, rr } from "./body_bzart";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
const TAU = Math.PI * 2;
const INK = BZ_PAL.ink;

/** the phone's size (metres) */
export const PHONE_M = { w: 0.075, h: 0.15, r: 0.014 };
/** c = the phone's centre (px), um = px per metre; rot = its in-plane rotation (rad); toLens 0 = the back to the lens, 1 = the screen */
export const drawPhone2D = (g: G, c: P2, um: number, o: { screen: "dark" | "zero" | "feed"; toLens?: number; scroll?: number; glow?: number; rot?: number }) => {
  const w = PHONE_M.w * um, h = PHONE_M.h * um, rad = PHONE_M.r * um, lw = Math.max(3, 0.006 * um);
  const tl = Math.max(0, Math.min(1, o.toLens ?? 0)), sx = Math.max(0.06, Math.abs(Math.cos(Math.PI * tl))), front = tl > 0.5;
  g.save(); g.translate(c[0], c[1]); g.rotate(o.rot ?? 0);
  // the cold-blue screen glow spilling round the edges (dusk; drawn first, under the slab)
  const glow = Math.max(0, Math.min(1, o.glow ?? 0));
  if (glow > 0.01 && o.screen !== "dark") {
    const gr = g.createRadialGradient(0, 0, w * 0.3, 0, 0, h * 0.95); gr.addColorStop(0, `rgba(122,200,255,${0.55 * glow})`); gr.addColorStop(1, "rgba(122,200,255,0)");
    g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, h * 0.75, h * 0.95, 0, 0, TAU); g.fill();
  }
  g.scale(sx, 1);
  // the slab: ink edge, charcoal body, a lighter rim line
  g.fillStyle = INK; rr(g, -w / 2 - lw, -h / 2 - lw, w + 2 * lw, h + 2 * lw, rad + lw); g.fill();
  g.fillStyle = BZ_PAL.phone; rr(g, -w / 2, -h / 2, w, h, rad); g.fill();
  g.strokeStyle = BZ_PAL.phoneEdge; g.lineWidth = lw * 0.6; rr(g, -w / 2 + lw * 0.5, -h / 2 + lw * 0.5, w - lw, h - lw, rad * 0.8); g.stroke();
  if (!front) {
    // the BACK: plain, one round camera dot (no logo), a soft sheen
    g.fillStyle = "#1a1a22"; g.beginPath(); g.arc(-w * 0.22, -h * 0.36, w * 0.11, 0, TAU); g.fill();
    g.strokeStyle = BZ_PAL.phoneEdge; g.lineWidth = lw * 0.5; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.1)"; g.beginPath(); g.ellipse(-w * 0.1, -h * 0.1, w * 0.22, h * 0.36, 0.25, 0, TAU); g.fill();
  } else {
    // the SCREEN (inset under a plain bezel)
    const bx = w * 0.08, sw = w - 2 * bx, sh = h - 2 * bx * 1.4, sy = -sh / 2;
    g.save(); rr(g, -sw / 2, sy, sw, sh, rad * 0.6); g.clip();
    if (o.screen === "dark") {
      g.fillStyle = "#101018"; g.fillRect(-sw / 2, sy, sw, sh);
      g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(-sw / 2, sy + sh * 0.3); g.lineTo(sw / 2, sy); g.lineTo(sw / 2, sy + sh * 0.12); g.lineTo(-sw / 2, sy + sh * 0.45); g.fill();
    } else {
      const bg = g.createLinearGradient(0, sy, 0, sy + sh); bg.addColorStop(0, "#eaf8ff"); bg.addColorStop(1, BZ_PAL.phoneScreen); g.fillStyle = bg; g.fillRect(-sw / 2, sy, sw, sh);
      if (o.screen === "zero") {
        // THE BIG "0" + an EMPTY bubble outline: nothing came
        word(g, "0", 0, sy + sh * 0.34, sh * 0.5, "#4e586c", { maxW: sw * 0.9, stroke: Math.max(2, sh * 0.03), sc: "#eaf8ff" });
        const bw = sw * 0.66, bh = bw * 0.62, by = sy + sh * 0.76;
        g.strokeStyle = "#8a94a8"; g.lineWidth = Math.max(2, sw * 0.05); g.lineJoin = "round";
        rr(g, -bw / 2, by - bh / 2, bw, bh, bh * 0.4); g.stroke();
        g.beginPath(); g.moveTo(-bw * 0.18, by + bh / 2 - g.lineWidth * 0.2); g.lineTo(-bw * 0.32, by + bh / 2 + bh * 0.3); g.lineTo(-bw * 0.02, by + bh / 2 - g.lineWidth * 0.2); g.stroke();
      } else {
        // the FEED: generic bubbles drifting up (scroll 0..1 loops)
        // 6 rows on a 6-row period (taller than the screen: the wrap is never seen); scroll 0..1 = one period, moving UP
        const row = sh * 0.36, P = row * 6, off = (((o.scroll ?? 0) % 1) + 1) % 1 * P;
        const kinds = ["dots", "heart", "dots", "smile", "dots", "heart"] as const;
        for (let i = 0; i < 6; i++) {
          const yy = sy - row + ((((i * row - off) % P) + P) % P), left = i % 2 === 0;
          drawBubble(g, kinds[i], left ? -sw * 0.12 : sw * 0.12, yy, sw * 0.62, { tail: left ? -1 : 1, fill: left ? "#ffffff" : "#d8f4ff" });
        }
      }
      g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.moveTo(-sw / 2, sy); g.lineTo(sw * 0.1, sy); g.lineTo(-sw / 2, sy + sh * 0.4); g.fill();
    }
    g.restore();
  }
  g.restore();
};

/** the burger's radius (metres): ~0.13 m across */
export const BURGER_M = 0.065;
/** c = the burger's centre (px); bite = how many bite scallops (0 = whole; 2 = half-eaten, shot 3+); buzz = 0..1 the rattle squish; rot (rad) */
const BITES: P2[] = [[0.98, -0.5], [1.06, 0.06]];
export const drawBurger2D = (g: G, c: P2, um: number, o: { bite?: number; buzz?: number; rot?: number; jit?: number } = {}) => {
  const r = BURGER_M * um, lw = Math.max(3, 0.006 * um), bz = Math.max(0, Math.min(1, o.buzz ?? 0));
  g.save(); g.translate(c[0] + (o.jit ?? 0) * bz * r * 0.06, c[1]); g.rotate((o.rot ?? 0) + (o.jit ?? 0) * bz * 0.06);
  g.scale(1 + 0.05 * bz, 1 - 0.05 * bz);
  // the bite: an even-odd clip (the burger minus 1-2 round bites at its upper right)
  const nb = Math.round(o.bite ?? 0);
  if (nb > 0) {
    g.beginPath(); g.rect(-r * 2, -r * 2, r * 4, r * 4);
    for (let i = 0; i < Math.min(2, nb); i++) { const [bx, by] = BITES[i]; g.moveTo(bx * r + r * 0.34, by * r); g.arc(bx * r, by * r, r * 0.34, 0, TAU); }
    g.clip("evenodd");
  }
  const ink = (f: () => void, fill: string) => { f(); g.lineWidth = lw * 2; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); f(); g.fillStyle = fill; g.fill(); };
  // the bottom bun
  ink(() => { g.beginPath(); g.moveTo(-r * 0.95, r * 0.42); g.quadraticCurveTo(-r * 0.98, r * 0.78, -r * 0.6, r * 0.8); g.lineTo(r * 0.6, r * 0.8); g.quadraticCurveTo(r * 0.98, r * 0.78, r * 0.95, r * 0.42); g.closePath(); }, BZ_PAL.bun);
  // the patty (a rounded band)
  ink(() => { rr(g, -r * 1.02, r * 0.14, r * 2.04, r * 0.34, r * 0.17); }, BZ_PAL.patty);
  // the cheese corner (droops over the patty) + the lettuce frill (a zigzag band)
  ink(() => { g.beginPath(); g.moveTo(-r * 0.9, r * 0.06); g.lineTo(r * 0.92, r * 0.06); g.lineTo(r * 0.5, r * 0.36); g.lineTo(r * 0.2, r * 0.12); g.lineTo(-r * 0.4, r * 0.32); g.closePath(); }, BZ_PAL.cheese);
  ink(() => {
    g.beginPath(); g.moveTo(-r * 1.04, -r * 0.04);
    for (let i = 0; i <= 10; i++) { const x = -r * 1.04 + (i / 10) * r * 2.08; g.lineTo(x, i % 2 ? r * 0.16 : r * 0.06); }
    g.lineTo(r * 1.04, -r * 0.04); g.closePath();
  }, BZ_PAL.lettuce);
  // the top bun: a big dome, a highlight, sesame seeds
  ink(() => { g.beginPath(); g.moveTo(-r, 0); g.bezierCurveTo(-r, -r * 0.92, r, -r * 0.92, r, 0); g.quadraticCurveTo(0, r * 0.1, -r, 0); g.closePath(); }, BZ_PAL.bun);
  g.fillStyle = BZ_PAL.bunHi; g.beginPath(); g.ellipse(-r * 0.32, -r * 0.46, r * 0.36, r * 0.14, -0.35, 0, TAU); g.fill();
  g.fillStyle = BZ_PAL.sesame;
  for (const [sx, sy, a] of [[-0.5, -0.3, 0.4], [-0.1, -0.55, -0.3], [0.3, -0.45, 0.6], [0.55, -0.22, -0.5], [0.05, -0.25, 0.1], [-0.35, -0.08, -0.2]]) { g.beginPath(); g.ellipse(sx * r, sy * r, r * 0.07, r * 0.035, a, 0, TAU); g.fill(); }
  // the bite edges get their ink line too (clipped to the burger's silhouette: no stray arcs on the background)
  if (nb > 0) {
    g.save(); g.beginPath(); g.ellipse(0, r * 0.05, r * 1.04, r * 0.8, 0, 0, TAU); g.clip();
    g.strokeStyle = INK; g.lineWidth = lw * 2;
    for (let i = 0; i < Math.min(2, nb); i++) { const [bx, by] = BITES[i]; g.beginPath(); g.arc(bx * r, by * r, r * 0.34, 0, TAU); g.stroke(); }
    g.restore();
  }
  g.restore();
};

/** the FOLLOW sign's size (metres): board w x h, pole length (board bottom -> the fist), the pole's x offset under the board (toward BEAN) */
export const SIGN_M = { w: 0.8, h: 0.35, pole: 0.42, poleX: -0.22 };
/** grip = his fist on the pole (px); the board sits ABOVE the fist (+ the pole offset): k (0..1.06) scales the WHOLE sign + pole about the
 *  fist (the pop-in 606-614 and the POOF 656-662); rot = a swing about the fist (rad). Returns the board centre (px) for fx / signAt. */
export const drawFollowSign2D = (g: G, grip: P2, um: number, k = 1, rot = 0): P2 => {
  const w = SIGN_M.w * um, h = SIGN_M.h * um, L = SIGN_M.pole * um, lw = Math.max(4, 0.008 * um);
  const cx = -SIGN_M.poleX * um, cy = -L - h / 2;   // the board centre relative to the fist (board-right of the pole)
  const out: P2 = [grip[0] + (cx * Math.cos(rot) - cy * Math.sin(rot)) * k, grip[1] + (cx * Math.sin(rot) + cy * Math.cos(rot)) * k];
  if (k < 0.02) return out;
  g.save(); g.translate(grip[0], grip[1]); g.rotate(rot); g.scale(k, k);
  // the pole (into the fist: it ends square inside it, no stub below)
  const pw = 0.024 * um;
  g.fillStyle = INK; g.fillRect(-pw / 2 - lw, -L - h * 0.2, pw + 2 * lw, L + h * 0.2 + 0.02 * um);
  g.fillStyle = "#c8925a"; g.fillRect(-pw / 2, -L - h * 0.2, pw, L + h * 0.2 + 0.02 * um - lw);
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(-pw / 2 + pw * 0.15, -L - h * 0.2, pw * 0.22, L + h * 0.2);
  // the board: a drop shadow, the ink edge, the pink pill, a top sheen, "FOLLOW"
  g.translate(cx, cy);
  g.fillStyle = "rgba(36,23,38,0.25)"; rr(g, -w / 2 + lw, -h / 2 + lw * 1.4, w, h, h / 2); g.fill();
  g.fillStyle = INK; rr(g, -w / 2 - lw, -h / 2 - lw, w + 2 * lw, h + 2 * lw, h / 2 + lw); g.fill();
  g.fillStyle = BZ_PAL.follow; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill();
  g.save(); rr(g, -w / 2, -h / 2, w, h, h / 2); g.clip();
  g.fillStyle = "rgba(255,255,255,0.22)"; rr(g, -w / 2 + h * 0.3, -h / 2 + h * 0.08, w - h * 0.6, h * 0.3, h * 0.15); g.fill();
  g.restore();
  word(g, "FOLLOW", 0, h * 0.02, (0.17 * um) / 0.727, BZ_PAL.followText, { maxW: w - h * 0.55, stroke: lw * 2.2 });
  g.restore();
  return out;
};
