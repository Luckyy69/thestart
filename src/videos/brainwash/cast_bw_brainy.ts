// OWNER: agent c (cast). BRAINY (window cards; every shot): the "Brainfuel" design: a cute ROUND, WIDE, soft LILAC-GREY cartoon brain blob
// (brainy / brainyDk; NEVER pink, NEVER anatomical): a few lazy squiggle lines on its top half (brainySq), BIG cute eyes (cast_dm_eye), rosy
// cheeks, SHORT stubby SLEEVED arms ending in round MITTENS (no thumb bump, no fingers: nothing can ever protrude). Here: THE SHOWER CAP (a
// puffy cream cap with a scalloped frill + pastel dots: brainyAt.cap), THE SPONGE (a round yellow sponge with pores in its RIGHT mitten at
// HEAD height: brainyAt.sponge), THE BUCKET (a little round blue bucket held over its head in BOTH mittens: rinseAt), THE TRASH BAGS (round
// grey sacks with a yellow bow, hurled over its head out of the door: trashAt + brainyAt.throw; the pile on the quilt), THE TINY PILE (3 little
// bags beside the door: trashAt.tiny), THE DUCK FLOAT (a yellow rubber-duck ring round its middle: shot 3).
// Figure units = metres x UM (BEAN_SC card scale) from its soles, drawn x sc. The whole figure ROTATES about its soles (rot).
//   THE BEDROOM (shots 1, 4, 5): it stands IN THE HEAD DOOR (cast_bw_bean doorPtOf: the rim ellipse on BEAN's crown), scaled to fit the rim
//     (BRAINY_DOOR_SC), its axis along the door's normal; CLIPPED AT THE RIM: everything below the rim's front arc is inside his head (the clip
//     = the half-plane above the rim's major axis + the rim's front half-ellipse), the rim's FRONT LIP is drawn again over it. doorAt.peek
//     sinks it along the door normal (0 = all inside). Held things rise out of the door with it (they are clipped too).
//   THE BATH (shot 2): full size in its round tub, LIFTED by BATH_LIFT so its whole face sits above the foam, mittens always above the foam;
//     the scrub, the junk wave, THE PRESS (its LEFT open mitten: the button is screen-right of it, so its arm never crosses its face).
//   THE CELLS (shot 3): tiny on its DUCK FLOAT riding the stream, "wheee": both open mittens up at shoulder height.
// Arms are short + bent (reach clamped), never cross its face, never point; every move blends on the shortest path (plain lerps of mitten
// targets: no arm ever swings through its face). Mittens are round ellipses: no digit can ever show.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, FPS, BW_PAL, SHOTS, BEDROOM, TRASH_C, BAG_LANDS, brainySoles, brainyScale, brainyAt, blobBlinkAt, doorAt, splashAt, lampAt, rinseAt, trashAt,
  k1, cycSin, BATH_LIFT,
} from "./story";
import { CamB, Card, cardOf, unitW, worldU, nearer } from "./fx_cam";
import { P2, rgba, local, thru, WHITE, lerp, rrect, cl01 } from "./cast_kit";
import { UM, BEAN_SC } from "./cast_rl_limb";
import { windowed, BB, fkey, camOf, F, sm, lerpAng, projector } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { buttonTopAt } from "./body";
import { BED_K, doorPtOf, BeanBed, beanBedState, DoorG } from "./cast_bw_bean";

const LT = -2.3;
const P = BW_PAL;
/** the trash-bag greys (a friendly mid grey that reads in the night look; BW_PAL.bag is too dark at phone size) */
const BAG = "#8e96a8", BAG_DK = "#5e6478";
type E2 = Omit<EyeO, "sd" | "skin">;
const lerpP = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const add = (a: P2, b: P2, k = 1): P2 => [a[0] + b[0] * k, a[1] + b[1] * k];
const roundPts = (cx: number, cy: number, a: number, b: number, n = 72): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.5 : 2.2);
    o.push([cx + a * Math.sign(c) * Math.abs(c) ** e, cy + b * Math.sign(s) * Math.abs(s) ** e]);
  }
  return o;
};
// figure metres (x sc): the body, the face, the shoulders, the mittens
const BODY_Y = 0.5, BODY_RX = 0.56, BODY_RY = 0.45, EYE_Y = 0.62, MOUTH_Y = 0.47, SH_X = 0.47, SH_Y = 0.4, MIT_R = 0.115, ARM_MAX = 0.44;
/** (contract note) Brainy's figure scale IN THE HEAD DOOR: its body (0.56 x sc) fits inside the rim (cast_bw_bean DOOR_RX) */
export const BRAINY_DOOR_SC = 0.24;
/** the figure height of the rim line when fully peeking (doorAt.peek 1): head, shoulders + mittens out */
const RIM_FIG = 0.24;
/** a bag's radius (world m): held over its head, in flight, on the pile */
const BAG_M = 0.085;
type Mo = "smile" | "o" | "grin" | "flat" | "pout";
type Held = { kind: "sponge" | "bucket" | "bag"; at: P2; k: number; a: number } | null;
/** the door clip in CARD units (Brainy's card): the rim centre, its major half-axis vector, its "up" (outside) minor half-axis vector */
type Clip = { c: P2; ax: P2; up: P2; lip: number } | null;
export type BS = {
  sc: number; rot: number; sy: number; R: P2; L: P2; aR: number; aL: number; aRk?: number; aLk?: number; eyes: E2; closed: number; m: Mo; mk: number;
  blush: number; brow: number; held: Held; cap: number; capTilt: number; float: number; clip: Clip; tiny: number; drip: number;
  /** (QA A3 / B7) arms held up over its head run BEHIND its head (only the mittens show at the held thing's sides): never across its face */
  back?: boolean;
};

// ---------------- the props ----------------
/** THE SPONGE: a soft rounded yellow block, darker underside, round pores (u = figure units) */
const drawSponge = (p: Pen, u: number) => {
  const w = 0.2 * u, h = 0.14 * u, b = rrect(-w, -h, w, h, h * 0.75, 8);
  p.shadedFill(b, P.sponge, P.spongeDk, LT, w, 0.35);
  p.clip(b, () => {
    for (const [x, y, r] of [[-0.55, -0.3, 0.16], [0.1, -0.45, 0.12], [0.55, -0.1, 0.15], [-0.2, 0.25, 0.13], [0.35, 0.45, 0.1], [-0.65, 0.5, 0.09]] as [number, number, number][])
      p.ell(x * w, y * h, r * w, r * w * 0.8, rgba(P.spongeDk, 0.75), 0);
    p.ell(-0.35 * w, -0.62 * h, 0.4 * w, 0.18 * h, rgba(WHITE, 0.45), 0);
  });
  p.poly(b, null, 4.2);
};
/** THE BUCKET: a round blue pail, a cream rim, water + bubbles inside (no handle, no text); local: its rim centre at (0, -h/2) */
/** (QA B6) the bucket is BUCKET_K x its first size */
const BUCKET_K = 1.6;
const drawBucket = (p: Pen, u0: number, fill = 1) => {
  const u = u0 * BUCKET_K, w = 0.24 * u, h = 0.3 * u, rw = 0.27 * u, rh = 0.07 * u;
  const body: P2[] = [[-rw, -h / 2], ...thru([-rw, -h / 2], [-w * 0.95, h * 0.1], [-w * 0.78, h / 2], 8).slice(1), ...thru([-w * 0.78, h / 2], [0, h / 2 + rh * 0.9], [w * 0.78, h / 2], 10).slice(1), ...thru([w * 0.78, h / 2], [w * 0.95, h * 0.1], [rw, -h / 2], 8).slice(1)];
  p.shadedFill(body, P.bucket, P.bucketDk, LT, w, 0.4);
  p.clip(body, () => { p.stroke([[-rw, -h * 0.05], [rw, -h * 0.05]], 0.035 * u, rgba(WHITE, 0.35)); p.ell(-w * 0.45, 0, w * 0.12, h * 0.3, rgba(WHITE, 0.3), 0); });
  p.poly(body, null, 4.4);
  p.ell(0, -h / 2, rw, rh, P.bucketDk, 4.2);
  if (fill > 0.01) {
    p.ell(0, -h / 2 + rh * 0.15, rw * 0.84, rh * 0.68, P.water, 0);
    for (const [x, r] of [[-0.45, 0.2], [0.1, 0.26], [0.5, 0.17]] as [number, number][]) { p.ell(x * rw, -h / 2 - rh * 0.25, r * rh * 1.6, r * rh * 1.6, P.bubble, 2.4); }
  }
  const g = p.g; g.save(); g.lineWidth = 0.05 * u + 7; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, -h / 2, rw, rh, 0, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 0.05 * u; g.strokeStyle = P.bucketRim; g.stroke(); g.restore();
};
/** a TRASH BAG: a round grey sack, a gathered neck + a yellow bow on top, a soft shine (r = its radius in drawing units) */
export const drawBag = (p: Pen, r: number) => {
  const sack = roundPts(0, 0.05 * r, r, r * 0.92, 56);
  p.shadedFill(sack, BAG, BAG_DK, LT, r, 0.4);
  p.clip(sack, () => {
    p.stroke(thru([-0.25 * r, -0.85 * r], [-0.32 * r, -0.4 * r], [-0.12 * r, 0], 8), Math.max(2, 0.06 * r), rgba(BAG_DK, 0.8));
    p.stroke(thru([0.22 * r, -0.85 * r], [0.34 * r, -0.4 * r], [0.16 * r, 0.05 * r], 8), Math.max(2, 0.06 * r), rgba(BAG_DK, 0.8));
    p.ell(-0.42 * r, -0.3 * r, 0.22 * r, 0.12 * r, rgba(WHITE, 0.38), 0, 0, 360, -0.6);
  });
  p.inkRing(sack, Math.max(3, 0.08 * r), 6, 0.35);
  // the gathered neck (a short round puff, not a stick) + the bow (two round loops + a knot)
  p.ell(0, -0.93 * r, 0.24 * r, 0.16 * r, BAG, Math.max(2.5, 0.06 * r));
  for (const sd of [-1, 1]) p.ell(sd * 0.2 * r, -1.0 * r, 0.17 * r, 0.11 * r, P.bagTie, Math.max(2.5, 0.055 * r), 0, 360, sd * 0.5);
  p.ell(0, -1.0 * r, 0.08 * r, 0.08 * r, P.bagTie, Math.max(2.5, 0.05 * r));
};
/** THE DUCK FLOAT: back half (behind the body) or front half (over it) of a fat yellow ring + the duck's round head + beak at the front-left */
const drawFloat = (p: Pen, u: number, half: "back" | "front") => {
  const cy = -0.16 * u, rx = 0.72 * u, ry = 0.2 * u, t = 0.17 * u;
  if (half === "back") {
    p.ell(0, cy - 0.02 * u, rx, ry + t * 0.5, P.duck, 5);
    p.ell(0, cy - 0.04 * u, rx - t * 1.1, ry * 0.5, P.duckDk, 4);
    // the little tail tuft (round) at the back right
    p.ell(0.66 * u, cy - 0.18 * u, 0.1 * u, 0.07 * u, P.duck, 4, 0, 360, -0.6);
    return;
  }
  // the front half: a fat band below the ring's centre line
  const pts: P2[] = [];
  for (let i = 0; i <= 32; i++) { const a = (i / 32) * Math.PI; pts.push([Math.cos(a) * rx, cy + Math.sin(a) * (ry + t * 0.5)]); }
  for (let i = 32; i >= 0; i--) { const a = (i / 32) * Math.PI; pts.push([Math.cos(a) * (rx - t * 1.1), cy + Math.sin(a) * ry * 0.5 - t * 0.2]); }
  p.shadedFill(pts, P.duck, P.duckDk, LT, rx, 0.35);
  p.clip(pts, () => p.ell(-0.25 * u, cy + ry * 0.95, 0.28 * u, 0.05 * u, rgba(WHITE, 0.45), 0));
  p.poly(pts, null, 5);
  // the duck's head (round) + beak at the front-left of the ring, a cute dot eye
  const hx = -0.6 * u, hy = cy - 0.05 * u, hr = 0.17 * u;
  p.ell(hx, hy, hr, hr * 0.95, P.duck, 5);
  p.ell(hx - hr * 0.95, hy + hr * 0.2, hr * 0.5, hr * 0.26, P.duckBeak, 4);
  p.dot(hx - hr * 0.25, hy - hr * 0.2, hr * 0.17, INK); p.dot(hx - hr * 0.3, hy - hr * 0.27, hr * 0.06, WHITE);
  p.ell(hx + hr * 0.2, hy + hr * 0.3, hr * 0.25, hr * 0.12, rgba("#ff8a9a", 0.45), 0);
};
/** THE SHOWER CAP: a puffy cream cap over the TOP of its head only (the frill sits above its eyes), a scalloped frill along its lower edge,
 *  pastel dots (figure units u; T maps figure metres -> canvas) */
const drawCap = (p: Pen, u: number, sy: number, tilt: number) => {
  const by = -0.79 * u * sy, top = -1.03 * u * sy, rx = 0.53 * u;
  local(p, 0, by, tilt, () => {
    const h = top - by, dome: P2[] = [];
    for (let i = 0; i <= 40; i++) { const a = Math.PI + (i / 40) * Math.PI, c = Math.cos(a), sn = Math.sin(a); dome.push([c * rx, Math.abs(sn) ** 0.8 * h]); }
    const N = 8, fr: P2[] = [];
    for (let i = 0; i < N; i++) {
      const x0 = rx - (2 * rx * i) / N, x1 = rx - (2 * rx * (i + 1)) / N, xm = (x0 + x1) / 2, sag = 0.02 * u * (1 - (xm / rx) ** 2);
      fr.push(...thru([x0, sag], [xm, sag + 0.06 * u], [x1, sag], 6).slice(i ? 1 : 0));
    }
    const all = [...dome, ...fr];
    p.shadedFill(all, P.cap, P.capDk, LT, rx, 0.35);
    p.clip(all, () => {
      for (const [x, y, k, ci] of [[-0.55, 0.45, 1, 0], [-0.08, 0.78, 0.85, 1], [0.42, 0.55, 1, 2], [0.72, 0.18, 0.75, 0], [-0.8, 0.12, 0.7, 2], [0.15, 0.3, 0.8, 0]] as [number, number, number, number][])
        p.ell(x * rx, y * h, 0.045 * u * k, 0.045 * u * k, [P.capDot, "#ffb8d0", "#bfeaa0"][ci], 0);
      p.stroke(fr.map(([x, y]) => [x, y - 0.028 * u] as P2), 0.016 * u, rgba(P.capDk, 0.9));
      p.ell(-0.38 * rx, 0.72 * h, 0.26 * rx, 0.13 * -h, rgba(WHITE, 0.75), 0, 0, 360, -0.3);
    });
    p.inkRing(all, 5, 6, 0.35);
  });
};

// ---------------- the figure ----------------
const armPts = (S: P2, W: P2, sd: number, u: number): P2[] => {
  const E: P2 = [S[0] + sd * 0.15 * u, S[1] + 0.07 * u];
  const up = cl01((S[1] - W[1]) / (0.2 * u));
  const E2: P2 = [lerp(E[0], S[0] + sd * 0.2 * u, up), lerp(E[1], S[1] + 0.03 * u, up)];
  return thru(S, E2, W, 14);
};
const armStroke = (p: Pen, pts: P2[], w: number) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, w + 9, INK); p.stroke(pts, w, P.brainy);
  p.stroke(pts.slice(7).map(([x, y]) => [x + 2, y + 3] as P2), w * 0.3, rgba(P.brainyDk, 0.45));
};
const armFront = (p: Pen, pts: P2[], w: number, S: P2) => {
  const g = p.g; g.save(); g.beginPath(); g.rect(-1e5, -1e5, 2e5, 2e5); g.moveTo(S[0] + w * 1.15, S[1]); g.arc(S[0], S[1], w * 1.15, 0, Math.PI * 2, true); g.clip("evenodd");
  armStroke(p, pts, w); g.restore();
};
/** an OPEN-palm mitten (no thumb, no fingers) with a cream cuff at its wrist */
const mittenAt = (p: Pen, m: P2, r: number, a: number, w: number, dir: number) => {
  local(p, m[0], m[1], dir, () => p.poly(rrect(-r * 1.05, -w * 0.72, -r * 0.55, w * 0.72, w * 0.25), P.bib, 3.6));
  local(p, m[0], m[1], a, () => {
    p.ell(0, 0, r * 1.15, r * 0.92, P.brainy, 4.6);
    p.ell(-0.3 * r, -0.35 * r, 0.3 * r, 0.17 * r, rgba(WHITE, 0.55), 0);
  });
};
/** the door clip (card units): above the rim's major axis + inside its front half (the hole); everything else is inside his head */
const clipPath = (c: NonNullable<Clip>): P2[] => {
  const pts: P2[] = [add(c.c, c.ax, 60)];
  for (let i = 0; i <= 28; i++) { const a = (i / 28) * Math.PI; pts.push(add(add(c.c, c.ax, Math.cos(a)), c.up, -Math.sin(a))); }
  pts.push(add(c.c, c.ax, -60), add(add(c.c, c.ax, -60), c.up, 60), add(add(c.c, c.ax, 60), c.up, 60));
  return pts;
};
/** the rim's FRONT LIP (cream band + ink), redrawn over Brainy in its own card */
const frontLip = (p: Pen, c: NonNullable<Clip>) => {
  const arc: P2[] = [];
  for (let i = 0; i <= 28; i++) { const a = (i / 28) * Math.PI; arc.push(add(add(c.c, c.ax, Math.cos(a)), c.up, -Math.sin(a))); }
  const g = p.g; g.save(); g.lineCap = "round"; g.lineJoin = "round";
  p.stroke(arc, c.lip + 10, INK); p.stroke(arc, c.lip, P.doorRim);
  p.stroke(arc.slice(4, 25).map(([x, y]) => [x, y - c.lip * 0.22] as P2), c.lip * 0.3, rgba("#fff4dc", 0.75));
  g.restore();
};

const drawBrainy = (p: Pen, s: BS, part: "all" | "noL" | "armL") => {
  const olS = p.ol; p.ol = 5;
  const body = () => local(p, 300, 975, s.rot, () => {
    const u = UM * s.sc, T = (x: number, y: number): P2 => [x * u, -y * u];
    const shR = T(-SH_X, SH_Y), shL = T(SH_X, SH_Y), w = 0.12 * u, mr = MIT_R * u;
    const R = T(s.R[0], s.R[1]), L = T(s.L[0], s.L[1]);
    const pR = armPts(shR, R, -1, u), pL = armPts(shL, L, 1, u);
    const c = T(0, BODY_Y * s.sy), bd = roundPts(c[0], c[1], BODY_RX * u, BODY_RY * u * s.sy);
    if (part === "armL") {
      // the PRESS arm on its nearer card: only what lies OUTSIDE the body silhouette (the body covers the rest: no shoulder knob)
      const g = p.g; g.save(); g.beginPath(); g.rect(-1e5, -1e5, 2e5, 2e5); bd.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip("evenodd");
      armStroke(p, pL, w);
      const fa = (q: P2[]) => { const n = q.length, A = q[n - 4], B2 = q[n - 1]; return Math.atan2(B2[1] - A[1], B2[0] - A[0]); };
      g.restore();
      const dL = fa(pL); mittenAt(p, L, mr, lerpAng(dL, s.aL, s.aLk ?? 0), w, dL);
      return;
    }
    if (s.float > 0.01) drawFloat(p, u, "back");
    {
      armStroke(p, pR, w); if (part !== "noL") armStroke(p, pL, w);
      p.shadedFill(bd, P.brainy, P.brainyDk, LT, BODY_RX * u, 0.4);
      p.clip(bd, () => {
        for (const [x0, y0, k] of [[-0.3, 0.8, 1], [0.05, 0.88, -1], [0.33, 0.77, 1], [-0.08, 0.72, -1], [-0.43, 0.64, -1]] as [number, number, number][]) {
          const a = T(x0 - 0.11, y0 * s.sy), b = T(x0, (y0 + 0.06 * k) * s.sy), d = T(x0 + 0.11, y0 * s.sy);
          p.stroke(thru(a, b, d, 10), 0.024 * u, rgba(P.brainySq, 0.75));
        }
        const hl = T(-0.22, 0.84 * s.sy); p.ell(hl[0], hl[1], 0.16 * u, 0.06 * u, rgba(WHITE, 0.35), 0);
        // wet drips after the dunk
        if (s.drip > 0.01) for (const [x, y] of [[-0.34, 0.5], [0.38, 0.46], [0.1, 0.28]] as P2[]) { const q = T(x, y - 0.04 * s.drip); p.ell(q[0], q[1], 0.035 * u, 0.05 * u, rgba(P.bubble, 0.85 * s.drip), 2.5); }
      });
      p.inkRing(bd, 5.4, 7, 0.4);
      if (s.cap > 0.01) drawCap(p, u, s.sy, s.capTilt);
      // THE FACE
      const fc = T(0, EYE_Y * s.sy), a = 0.14 * u;
      local(p, fc[0], fc[1], 0, () => {
        const ck = 0.3 + 0.35 * s.blush;
        for (const sd of [-1, 1]) p.ell(sd * 1.22 * a, 0.72 * a, 0.36 * a, 0.24 * a, rgba("#ff8a9a", ck), 0);
        const es = (0.62 * a) / 26;
        for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.76 * a, 0, 0, () => {
          if (s.closed > 0.5) { p.stroke(thru([-22, 8], [0, -12], [22, 8], 10), 6.5); p.stroke([[sd * 21, 4], [sd * 31, -2]], 4.4); }
          else cuteEye(p, 0, 0, { ...s.eyes, sd, skin: P.brainy, iris: "#2a1a3a" });
        }, es);
        // brows: grumpy (inner ends down) / level (deadpan)
        if (Math.abs(s.brow) > 0.01) for (const sd of [-1, 1]) {
          const k = s.brow, y0 = -0.8 * a, xi = sd * 0.42 * a, xo = sd * 1.02 * a;
          p.g.lineCap = "round"; p.stroke([[xi, y0 + k * 0.16 * a], [xo, y0 - k * 0.08 * a]], Math.max(3.5, 0.075 * a));
        }
        const my = (EYE_Y - MOUTH_Y) * u, mw = 0.32 * a, mk = cl01(s.mk);
        switch (s.m) {
          case "o": p.ell(0, my + 0.04 * a, (0.1 + 0.06 * mk) * a, (0.13 + 0.08 * mk) * a, "#5a1e2a", 4); break;
          case "grin": {
            const w2 = 0.42 * a, m2 = thru([-w2, my - 0.04 * a], [0, my + 0.38 * a], [w2, my - 0.04 * a], 12);
            p.poly(m2, "#5a1e2a", 0); p.clip(m2, () => p.poly(rrect(-w2, my - 0.1 * a, w2, my + 0.05 * a, 3), WHITE, 0)); p.poly(m2, null, 4.6); break;
          }
          case "flat": p.stroke(thru([-mw * 0.75, my + 0.08 * a], [0, my + 0.1 * a], [mw * 0.75, my + 0.06 * a], 8), 5, INK); break;
          case "pout": p.stroke(thru([-mw * 0.7, my + 0.14 * a], [0, my + 0.02 * a], [mw * 0.7, my + 0.14 * a], 8), 5, INK); break;
          default: p.stroke(thru([-mw, my - 0.06 * a], [0, my + 0.16 * a], [mw, my - 0.06 * a], 10), 5, INK);
        }
      });
    }
    if (!s.back) { armFront(p, pR, w, shR); if (part !== "noL") armFront(p, pL, w, shL); }
    if (s.float > 0.01) drawFloat(p, u, "front");
    if (s.held && s.held.k > 0.01) {
      const H = s.held, hp = T(H.at[0], H.at[1]);
      local(p, hp[0], hp[1], H.a, () => {
        if (H.kind === "sponge") drawSponge(p, u);
        else if (H.kind === "bucket") drawBucket(p, u);
        else drawBag(p, (BAG_M / s.sc) * u);
      }, H.k);
    }
    const fa = (q: P2[]) => { const n = q.length, A = q[n - 4], B2 = q[n - 1]; return Math.atan2(B2[1] - A[1], B2[0] - A[0]); };
    const dR = fa(pR), dL = fa(pL);
    mittenAt(p, R, mr, lerpAng(dR, s.aR, s.aRk ?? 0), w, dR);
    if (part !== "noL") mittenAt(p, L, mr, lerpAng(dL, s.aL, s.aLk ?? 0), w, dL);
  });
  if (s.clip) {
    const cp = s.clip;
    p.clip(clipPath(cp), body);
    frontLip(p, cp);
    // THE TINY PILE (shot 5): 3 little bags sitting on his crown beside the rim (screen-right end), shrinking away in the poof
    if (s.tiny > 0.01) {
      const e = add(cp.c, cp.ax, 1.18), r = 0.05 * UM;
      for (const [dx, dy, k] of [[0.25, 0.1, 1], [1.15, 0.25, 0.9], [0.7, -0.75, 0.85]] as [number, number, number][])
        local(p, e[0] + dx * r * 1.15, e[1] - r * 0.55 + dy * r, 0.15 * dx, () => drawBag(p, r * k), s.tiny);
    }
  } else body();
  p.ol = olS;
};

// ---------------- the plan ----------------
type BPlan = { s: BS; K: Card; KL?: Card | null };
const L2C = (sc: number, rot: number, q: P2): P2 => { const u = UM * sc, X = q[0] * u, Y = -q[1] * u, c = Math.cos(rot), sn = Math.sin(rot); return [300 + X * c - Y * sn, 975 + X * sn + Y * c]; };
const C2L = (sc: number, rot: number, q: P2): P2 => { const u = UM * sc, X = q[0] - 300, Y = q[1] - 975, c = Math.cos(rot), sn = Math.sin(rot); const x = X * c + Y * sn, y = -X * sn + Y * c; return [x / u, -y / u]; };
/** clamp a mitten target to a short reach from its shoulder */
const reach = (sd: -1 | 1, q: P2, max = ARM_MAX): P2 => { const S: P2 = [sd * SH_X, SH_Y], d: P2 = [q[0] - S[0], q[1] - S[1]], l = Math.hypot(d[0], d[1]); return l <= max ? q : [S[0] + (d[0] / l) * max, S[1] + (d[1] / l) * max]; };
const memo = new Map<string, BPlan>();
const remember = (key: string, v: BPlan) => { memo.set(key, v); if (memo.size > 96) memo.delete(memo.keys().next().value as string); return v; };
/** (QA A1 / A2) a "ta-da" / wave mitten target: out to its side + a touch up AS SEEN ON SCREEN (the figure's lean rot is undone, so a
 *  leaning Brainy in the head door never raises an upright stalk), kept above the door rim (y >= 0.34) */
const outT = (sd: -1 | 1, rot: number, up = 0.08): P2 => {
  const dx = 0.42, c = Math.cos(rot), sn = Math.sin(rot);
  return [sd * SH_X + sd * dx * c - up * sn, Math.max(0.34, SH_Y + sd * dx * sn + up * c)];
};
/** the rest pose (mittens out at its sides, a touch up) */
const REST_R: P2 = [-0.6, 0.3], REST_L: P2 = [0.6, 0.3];
/** both mittens round a held thing over its head (the bag / the bucket): the mittens at the thing's sides */
const holdOver = (s: BS, at: P2, half: number, k: number) => {
  s.R = lerpP(s.R, reach(-1, [at[0] - half, at[1] - 0.12], 0.6), k); s.L = lerpP(s.L, reach(1, [at[0] + half, at[1] - 0.12], 0.6), k);
  s.aR = lerpAng(s.aR, -0.9, k); s.aL = lerpAng(s.aL, 0.9, k); if (k > 0.5) s.back = true; s.aRk = Math.max(s.aRk ?? 0, k); s.aLk = Math.max(s.aLk ?? 0, k);
};

/** the current throw (shot 4): which bag, its phase (wind-up 0..1 over l-12..l-6, flight 0..1 over l-6..l) */
const throwOf = (f: number): { i: number; up: number; fly: number } | null => {
  for (let i = 0; i < BAG_LANDS.length; i++) { const l = BAG_LANDS[i]; if (f >= l - 12 && f < l) return { i, up: cl01((f - (l - 12)) / 6), fly: f < l - 6 ? 0 : (f - (l - 6)) / 6 }; }
  return null;
};
/** the bag over its head through the wind-up (figure units): rises out of the door, swings back, then forward to the release point */
const bagHeld = (up: number): P2 => {
  const a: P2 = [0.0, 1.22], b: P2 = [-0.1, 1.28], c: P2 = [0.12, 1.22];
  return up < 0.6 ? lerpP(a, b, sm(up / 0.6)) : lerpP(b, c, sm((up - 0.6) / 0.4));
};

const plan = (id: number, t: number, C: V3, bean: BeanBed | null): BPlan => {
  const key = `${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const f = t * FPS, place = SHOTS[id - 1].place, sc = place === "bedroom" ? BRAINY_DOOR_SC : brainyScale(id);
  const Bz = brainyAt(t), sway = 0.04 * cycSin(f, 1);
  const s: BS = {
    sc, rot: 0, sy: 1 + 0.015 * cycSin(f, 1, 0.25), R: REST_R, L: REST_L, aR: 0.4, aL: -0.4, eyes: { lid: blobBlinkAt(t), bot: 0.1, look: [0, 0], wide: 0.25 },
    closed: 0, m: "smile", mk: 0, blush: 0.4, brow: 0, held: null, cap: Bz.cap, capTilt: 0, float: 0, clip: null, tiny: 0, drip: 0,
  };
  // THE SPONGE in its RIGHT mitten at head height + the scrub (little circles on its own cheek / top)
  if (Bz.sponge > 0.01) {
    const sc2 = Bz.scrub, ph = Math.asin(Math.max(-1, Math.min(1, sc2)));
    // (QA A1 / B3) the bedroom: at CHEEK height beside its face (inside the door clip); the bath: a short bent arm scrubbing its tummy just
    // above the foam (on screen: C2tub frames Brainy left of centre, a cheek-height sponge would leave the frame)
    const bath = place === "bath";
    const sp: P2 = bath ? [-0.46 + 0.07 * sc2, 0.24 + 0.03 * Math.cos(ph) * Math.abs(sc2)] : [-0.72 + 0.05 * sc2, 0.6 + 0.04 * Math.cos(ph) * Math.abs(sc2)];
    s.R = lerpP(s.R, sp, sm(Bz.sponge)); s.aR = lerpAng(s.aR, -0.5, Bz.sponge); s.aRk = sm(Bz.sponge);
    s.held = { kind: "sponge", at: bath ? [s.R[0] + 0.06, s.R[1] + 0.02] : [s.R[0] - 0.04, s.R[1] + 0.14], k: sm(Bz.sponge), a: -0.25 + 0.15 * sc2 };
    if (Math.abs(sc2) > 0.05) { s.closed = 1; s.m = "grin"; s.blush = 0.7; }
  }
  // THE WAVE: its LEFT open mitten at shoulder height, splayed out, a gentle wag
  if (Bz.wave > 0.01) { const w = sm(Bz.wave); s.L = lerpP(s.L, [0.9, 0.48 + 0.03 * Math.sin(f * 0.9)], w); s.aL = lerpAng(s.aL, 0.45 + 0.25 * Math.sin(f * 0.9), w); s.aLk = w; s.m = "grin"; }
  if (place === "bath") {
    // ======== THE BATH: in the tub, lifted so its face + mittens are above the foam; THE PRESS ========
    // THE PRESS: it slides + leans toward the button (screen-right) so a SHORT arm reaches it (never a long tube)
    const reachK = sm(k1(f, [[226, 0], [236, 1], [248, 1], [256, 0]]));
    const O0 = brainySoles(id, t)!, O: V3 = [O0[0] + 0.2 * reachK, O0[1] + BATH_LIFT, O0[2] + 0.06 * reachK];
    const K = cardOf(O, BEAN_SC, C);
    s.rot = sway * 0.4 + 0.2 * reachK;
    // the mittens rest on the foam (above it), a little paddle
    if (Bz.sponge < 0.01) s.R = [-0.66, 0.42 + 0.03 * cycSin(f, 2)];
    if (Bz.wave < 0.01) s.L = [0.66, 0.42 + 0.03 * cycSin(f, 2, 0.5)];
    const pr = lampAt(t).press;
    if (reachK > 0.001) {
      // THE PRESS: its LEFT open mitten (screen-right) reaches out at chest height and lands FLAT on the button top (palm down)
      const q = C2L(sc, s.rot, worldU(K, buttonTopAt(t), C)), tgt = reach(1, [q[0], q[1] + 0.06 + 0.06 * (1 - sm(pr))], 0.72);
      s.L = lerpP(s.L, tgt, reachK); s.aL = lerpAng(s.aL, 0, reachK); s.aLk = reachK;
      s.m = "o"; s.mk = 0.4 + 0.3 * pr; s.eyes = { ...s.eyes, look: [0.6 * reachK, 0.2 * reachK] };
    }
    if (f >= 244) { s.m = "grin"; s.eyes = { ...s.eyes, bot: 0.3, wide: 0.2, look: [0.3 * reachK, 0] }; s.blush = 0.8; }
    // the pressing arm passes IN FRONT of the button drum: it goes on a nearer card (a homothety: it looks identical; its shoulder end is
    // never drawn there)
    return remember(key, { s, K, KL: reachK > 0.001 ? nearer(K, C, 0.45) : null });
  }
  if (place === "cells") {
    // ======== THE CELLS: tiny on its duck float, "wheee" ========
    const O = brainySoles(id, t)!;
    const K = cardOf([O[0], O[1] + 0.05, O[2]], BEAN_SC, C);
    s.float = 1; s.rot = 0.07 * Math.sin(f * 0.45); s.R = [-0.62, 0.42]; s.L = [0.62, 0.42];
    const w = sm(Bz.wheee);
    s.R = lerpP(s.R, [-0.9, 0.48], w); s.L = lerpP(s.L, [0.9, 0.48], w); s.aR = lerpAng(s.aR, -0.45, w); s.aL = lerpAng(s.aL, 0.45, w); s.aRk = s.aLk = w;
    if (w > 0.3) { s.m = "grin"; s.blush = 0.85; s.eyes = { ...s.eyes, bot: 0.3 }; }
    return remember(key, { s, K });
  }
  // ======== THE BEDROOM: in THE HEAD DOOR on BEAN's crown, clipped at the rim ========
  const Dr = doorAt(t), Sp = splashAt(t), Ri = rinseAt(t), Tr = trashAt(t);
  if (!bean || Dr.open < 0.3 || Dr.peek < 0.01) { s.sc = 0; return remember(key, { s, K: BED_K }); }
  const d: DoorG = doorPtOf(bean);
  // the door normal (world, x / y): Brainy rises + sinks along it; its body leans a little less than the door
  const nx = Math.sin(d.ang), ny = Math.cos(d.ang), Wc = unitW(BED_K, d.c);
  const sink = (RIM_FIG + (1 - Dr.peek) * 1.08) * sc;
  const O: V3 = [Wc[0] - nx * sink, Wc[1] - ny * sink, Wc[2] + 0.05];
  // (QA B3) its card sits clearly IN FRONT of BEAN's card (same projection): the open lid never cuts it off
  const K = nearer(cardOf(O, BEAN_SC, C), C, 0.3);
  s.rot = d.ang + sway * 0.3;
  // the rim (BEAN's card) -> Brainy's card units
  const toK = (q: P2): P2 => worldU(K, unitW(BED_K, q), C);
  const c = toK(d.c), ax = toK(add(d.c, d.ax)), up = toK(add(d.c, d.up));
  s.clip = { c, ax: [ax[0] - c[0], ax[1] - c[1]], up: [up[0] - c[0], up[1] - c[1]], lip: d.lip };
  // shot 1: the splash drip (cap askew), "Seriously." (deadpan: flat mouth, level brows, a slow nod, the sponge held up)
  if (Sp.drip > 0.01) { s.drip = Sp.drip; s.capTilt = 0.22 * Sp.drip; s.rot += 0.06 * Sp.drip; s.eyes = { ...s.eyes, bot: 0.35 * Sp.drip }; }
  if (Sp.dunk > 0.01) { s.closed = Sp.dunk > 0.3 ? 1 : 0; s.m = "grin"; }
  // the shot-1 wave in the door: the same splayed-out mitten, on screen
  if (Bz.wave > 0.01) { const w = sm(Bz.wave); s.L = lerpP(REST_L, outT(1, s.rot, 0.08 + 0.03 * Math.sin(f * 0.9)), w); }
  if (Bz.deadpan > 0.01) {
    const k = sm(Bz.deadpan);
    s.closed = 0; s.m = "flat"; s.brow = 0.35 * k; s.blush = 0.25;
    s.eyes = { ...s.eyes, wide: 0.3, bot: 0.3 * k, heavy: 0.6 * k, look: [0, 0] };
    s.rot += 0.035 * Math.sin(Math.PI * k1(f, [[72, 0], [86, 1]]));
    s.sy *= 1 - 0.02 * Math.sin(Math.PI * k1(f, [[72, 0], [86, 1]]));
  }
  // shot 4: grumpy, no cap, hurls the bags over its head out of the door
  if (Bz.grumpy > 0.01) { s.m = "pout"; s.brow = Bz.grumpy; s.eyes = { ...s.eyes, bot: 0.3 * Bz.grumpy, look: [0.3, 0] }; s.blush = 0.55; }
  const th = f >= 515 && f < 598 ? throwOf(f) : null;
  if (th && th.fly <= 0) {
    const at = bagHeld(th.up), k = sm(Math.min(1, th.up * 3));
    holdOver(s, at, 0.3, k);
    s.held = { kind: "bag", at, k: k * (1 + 0.12 * Math.sin(Math.PI * cl01(th.up * 2))), a: 0.3 * (th.up - 0.6) };
    s.rot += -0.08 * Math.sin(Math.PI * cl01(th.up / 0.6)) + 0.1 * cl01((th.up - 0.6) / 0.4);
  } else if (th) {
    // just released: the mittens follow through (open, forward), then drop back
    // (QA A3) held -> splayed OUT to its sides at cheek height (never over its eyes) -> the next bag's hold (or rest after the last)
    const c = bagHeld(1), hR = reach(-1, [c[0] - 0.3, c[1] - 0.12], 0.6), hL = reach(1, [c[0] + 0.3, c[1] - 0.12], 0.6);
    const last = th.i === BAG_LANDS.length - 1, eR = last ? REST_R : hR, eL = last ? REST_L : hL;
    const a1 = sm(cl01(th.fly / 0.45)), a2 = sm(cl01((th.fly - 0.5) / 0.5));
    s.R = lerpP(lerpP(hR, [-0.84, 0.6], a1), eR, a2); s.L = lerpP(lerpP(hL, [0.86, 0.6], a1), eL, a2); s.back = a1 < 0.5 || (!last && a2 > 0.5);
    const ho = last ? 0 : 1;
    s.aR = lerpAng(lerpAng(-0.9, -0.45, a1), ho ? -0.9 : 0.4, a2); s.aL = lerpAng(lerpAng(0.9, 0.45, a1), ho ? 0.9 : -0.4, a2); s.aRk = s.aLk = 1;
  }
  // shot 5: drowsy (heavy round eyes, a slow sway), the BUCKET + the tip, the cheer, the duck-in + pop-up
  if (Bz.drowsy > 0.01 && f >= 598) {
    const k = Bz.drowsy;
    s.eyes = { ...s.eyes, wide: lerp(0.25, 0.1, k), bot: 0.25 * k, heavy: k, lid: Math.max(s.eyes.lid, 0.28 * k), look: [0.15 * k, 0.25 * k] };
    s.m = "flat"; s.blush = 0.3; s.rot += 0.06 * k * Math.sin((f - 598) * 0.07); s.sy *= 1 - 0.03 * k;
  }
  if (Ri.bucket > 0.01) {
    // the bucket pops up over its head (scaling in about its own centre, never passing its face), both mittens rise to its sides
    const k = sm(Ri.bucket), pop = k1(f, [[660, 0], [665, 1.12], [668, 1]]);
    const at: P2 = [0.12, 1.32];
    holdOver(s, at, 0.4, k);
    s.held = { kind: "bucket", at, k: f < 700 ? pop : 1 - sm((f - 700) / 6), a: 1.25 * sm(Ri.tip) };
    if (Ri.tip > 0.01) { s.R = lerpP(s.R, reach(-1, [at[0] - 0.2, at[1] + 0.02], 0.6), sm(Ri.tip)); s.L = lerpP(s.L, reach(1, [at[0] + 0.32, at[1] - 0.3], 0.6), sm(Ri.tip)); }
    if (f >= 664) { s.eyes = { ...s.eyes, heavy: 0, wide: 0.35, bot: 0.15, lid: blobBlinkAt(t), look: [0.3, 0.2] }; s.m = f >= 686 ? "grin" : "o"; s.mk = 0.4; }
  }
  if (f >= 694 && f < 776 && Bz.drowsy < 0.01) { s.m = "grin"; s.blush = 0.7; s.eyes = { ...s.eyes, bot: 0.3, wide: 0.3 }; }
  if (Bz.cheer > 0.01) {
    const k = sm(Bz.cheer);
    s.R = lerpP(s.R, outT(-1, s.rot, 0.1 + 0.03 * Math.sin(f * 0.8)), k); s.L = lerpP(s.L, outT(1, s.rot, 0.1 - 0.03 * Math.sin(f * 0.8)), k);
    s.aR = lerpAng(s.aR, -0.45, k); s.aL = lerpAng(s.aL, 0.45, k); s.aRk = Math.max(s.aRk ?? 0, k); s.aLk = Math.max(s.aLk ?? 0, k); s.m = "grin"; s.closed = k > 0.5 ? 1 : 0;
  }
  if (f >= 598) s.tiny = Tr.tiny;
  return remember(key, { s, K });
};

/** the plan for the story camera (the bedroom reads BEAN's card state for the door) */
const planAt = (id: number, t: number): BPlan => {
  const C = camOf(id, F(t)).C, bedroom = SHOTS[id - 1].place === "bedroom";
  return plan(id, t, C, bedroom ? beanBedState(id, t, projector(BED_K, C), -2.3) : null);
};
/** BRAINY's face centre (world) */
export const brainyHead = (id: number, t: number): V3 => { const Q = planAt(id, t); return unitW(Q.K, L2C(Math.max(Q.s.sc, 1e-3), Q.s.rot, [0, EYE_Y * Q.s.sy])); };
/** BRAINY's mouth (world) */
export const brainyMouth = (id: number, t: number): V3 => { const Q = planAt(id, t); return unitW(Q.K, L2C(Math.max(Q.s.sc, 1e-3), Q.s.rot, [0, MOUTH_Y * Q.s.sy])); };
/** a BRAINY mitten (world, on its card). side R = its RIGHT (screen-left), L = its LEFT (screen-right) */
export const brainyHand = (id: number, t: number, side: "R" | "L" = "R"): V3 => { const Q = planAt(id, t); return unitW(side === "L" && Q.KL ? Q.KL : Q.K, L2C(Math.max(Q.s.sc, 1e-3), Q.s.rot, side === "R" ? Q.s.R : Q.s.L)); };
/** (fx) the held BUCKET's pouring lip (world): the rinse pour starts here */
export const bucketLipAt = (id: number, t: number): V3 => {
  const Q = planAt(id, t), s = Q.s, H = s.held, sc = Math.max(s.sc, 1e-3);
  if (!H || H.kind !== "bucket") return brainyHead(id, t);
  // the rim's screen-right end (local (0.27, -0.15) figure units, rotated by the tip a: canvas y down -> figure y up)
  const lx = 0.27 * BUCKET_K, ly = -0.15 * BUCKET_K, ca = Math.cos(H.a), sa = Math.sin(H.a), X = lx * ca - ly * sa, Y = lx * sa + ly * ca;
  return unitW(Q.K, L2C(sc, s.rot, [H.at[0] + X, H.at[1] - Y]));
};

/** the card-unit bbox of a plan (rotation-safe: a circle round its body + what it holds overhead) */
const bbOfPlan = (s: BS): BB => {
  const r = 1.75 * UM * s.sc, c = L2C(s.sc, s.rot, [0, 0.62]);
  let bb: BB = [c[0] - r, c[1] - r, c[0] + r, c[1] + r];
  if (s.clip) { const e = 0.3 * UM; bb = [Math.min(bb[0], s.clip.c[0] - Math.abs(s.clip.ax[0]) - e), Math.min(bb[1], s.clip.c[1] - e), Math.max(bb[2], s.clip.c[0] + Math.abs(s.clip.ax[0]) + e), Math.max(bb[3], s.clip.c[1] + e)]; }
  return bb;
};

// ---------------- THE TRASH BAGS (shot 4): in flight + the pile on the quilt ----------------
/** the pile slots (world offsets from TRASH_C, metres): two at the bottom, one behind, one on top */
/** (QA B5) the pile bags are 1.5x the held bag (PILE_K): the slots spread to match */
const PILE_K = 1.5;
const SLOTS: V3[] = ([[-0.09, 0.075, 0.02], [0.09, 0.07, 0.03], [0.0, 0.09, -0.06], [0.0, 0.215, 0.0]] as V3[]).map(([x, y, z]) => [x * PILE_K, y * PILE_K, z * PILE_K] as V3);
const slotW = (i: number): V3 => [BEDROOM[0] + TRASH_C[0] + SLOTS[i][0], BEDROOM[1] + TRASH_C[1] + SLOTS[i][1], BEDROOM[2] + TRASH_C[2] + SLOTS[i][2]];
const bagCard = (Pl: Place[], B: CamB, key: string, Wp: V3, C: V3, r: number, rot: number, sq: number) => {
  const K = cardOf([Wp[0], Wp[1] - r, Wp[2]], BEAN_SC, C), R = r * UM;
  windowed(Pl, B, key, K, [300 - R * 1.6, 975 - R * 3.0, 300 + R * 1.6, 975 + R * 0.3], (p) => local(p, 300, 975 - R, rot, () => drawBag(p, R), 1 + 0.12 * sq, 1 - 0.12 * sq), { shadow: false, cap: 512 });
};
const trashCards = (Pl: Place[], B: CamB, id: number, t: number, C: V3, Q: BPlan) => {
  const f = t * FPS;
  if (id !== 4) return;
  for (let i = 0; i < BAG_LANDS.length; i++) {
    const l = BAG_LANDS[i];
    if (f >= l) {
      const sq = Math.exp(-(f - l) / 2.5) * Math.cos((f - l) * 0.9);
      bagCard(Pl, B, `bwBag|${i}|${Math.round(sq * 20)}`, slotW(i), C, BAG_M * 1.1 * PILE_K, (i - 1.5) * 0.12, sq);
    } else if (f > l - 6 && Q.s.sc > 0) {
      // in flight: from the release point over its head to its slot, a round arc, a little spin
      const u = (f - (l - 6)) / 6, rel = unitW(Q.K, L2C(Q.s.sc, Q.s.rot, [0.12, 1.2])), dst = slotW(i);
      const Wp: V3 = [lerp(rel[0], dst[0], u), lerp(rel[1], dst[1], u) + 0.32 * Math.sin(Math.PI * u), lerp(rel[2], dst[2], u)];
      bagCard(Pl, B, `bwBagF|${i}|${u.toFixed(2)}`, Wp, C, BAG_M * lerp(1, 1.1 * PILE_K, u), 0.3 + 2.2 * u, 0);
    }
  }
};

/** BRAINY's card (every shot) + the trash bags */
export const brainyCards = (Pl: Place[], B: CamB, id: number, t: number, C: V3, bean: BeanBed | null) => {
  const Q = plan(id, t, C, bean);
  trashCards(Pl, B, id, t, C, Q);
  if (Q.s.sc <= 0) return;
  const k = fkey(Q.s);
  if (Q.KL) {
    windowed(Pl, B, `bwBrainy|${id}|${k}|noL`, Q.K, bbOfPlan(Q.s), (p) => drawBrainy(p, Q.s, "noL"), { shadow: true, cap: 1600 });
    windowed(Pl, B, `bwBrainyL|${id}|${k}`, Q.KL, bbOfPlan(Q.s), (p) => drawBrainy(p, Q.s, "armL"), { shadow: false, cap: 1600 });
  } else windowed(Pl, B, `bwBrainy|${id}|${k}`, Q.K, bbOfPlan(Q.s), (p) => drawBrainy(p, Q.s, "all"), { shadow: !Q.s.clip, cap: 1600 });
};
