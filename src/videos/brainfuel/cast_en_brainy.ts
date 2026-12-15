// OWNER: agent c (cast). BRAINY (window cards; every shot): a cute ROUND, WIDE, soft LILAC-GREY cartoon brain blob (brainy / brainyDk; NEVER
// pink, NEVER anatomical): a few lazy squiggle lines on its top half (brainySq), BIG cute eyes (cast_dm_eye), rosy cheeks, a cream BIB, SHORT
// stubby SLEEVED arms (lilac sleeves, cream cuffs) ending in round MITTENS (no thumb bump, no fingers: nothing can ever protrude).
// Figure units = metres x UM (BEAN_SC card scale) from its soles, drawn x sc (brainyScale: BRAINY_LIV_SC hat-sized in the living room, 1 in
// the control room). The whole figure ROTATES about its soles (rot, + = its top toward screen-right) so it can lean off BEAN's head.
//   THE LIVING ROOM (shots 1 + 3): it RIDES BEAN's head (its soles follow his actual drawn head: the recoil, the side-table lean, the nod),
//     sliding round his crown (th) + leaning. THE BITE (biteAt.lean: it slides down the screen-right side of his head and CHOMPS the top of
//     the sandwich; cheeks full while it chews), THE SLICE GRABS (pieAt.grab: it leans out, its LEFT mitten (screen-right) lands ON the slice
//     (body pieSliceAt) and carries it to its mouth; gulp), THE PRICE TAG (tagAt: a cream "$$$$" tag on a red ribbon hung from its crown,
//     dangling screen-right, swinging; its LEFT mitten presents it, open palm at shoulder height, proud grin), THE GLAZE, THE HOP to the sofa
//     back (580-596) and back (760-776), THE MEME (the JUICE BOX in both mittens at mouth height, the SIPS, SMUG closed happy eyes), THE CHEER.
//   THE CONTROL ROOM (shot 2): full size on its chair (soles CHAIR_DY above BRAINY_SEAT: its chest level with the console top), THE PALM (its
//     RIGHT flat mitten ON the THINK dial face (body dialFaceAt), turning with the pointer: that arm is drawn on a NEARER card so the mitten
//     sits in front of the dial), a glance at the meter, THE SHRUG (both short bent arms out at shoulder height, mittens up), THE YAWN (leans
//     back, a tall plum O, eyes squeezed shut, mittens resting on the console).
// Arms are short + bent (reach clamped), never cross its face, never point; every move blends on the shortest path.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, FPS, EN_PAL, SHOTS, brainySoles, brainyScale, brainyAt, blobBlinkAt, freezeAt, followAt, biteAt, pieAt, tagAt, thinkDialAt, monitorsAt,
  k1, cycSin, BRAINY_BACK_PERCH, PIE_R, CTRL, LIVING, DIAL_C,
  CHAIR_SEAT_Y,
} from "./story";
import { CamB, Card, cardOf, unitW, worldU, nearer } from "./fx_cam";
import { P2, rgba, local, thru, WHITE, lerp, rrect, cl01 } from "./cast_kit";
import { UM, BEAN_SC } from "./cast_rl_limb";
import { windowed, BB, fkey, camOf, F, sm, lerpAng } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { pieSliceAt, dialFaceAt } from "./body";
import { seatAt } from "./cast_en_bean";

const LT = -2.3;
const P = EN_PAL;
type E2 = Omit<EyeO, "sd" | "skin">;
const lerpP = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const roundPts = (cx: number, cy: number, a: number, b: number, n = 72): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.5 : 2.2);
    o.push([cx + a * Math.sign(c) * Math.abs(c) ** e, cy + b * Math.sign(s) * Math.abs(s) ** e]);
  }
  return o;
};
// figure metres (x sc): the body, the face, the shoulders, the mittens
const BODY_Y = 0.5, BODY_RX = 0.56, BODY_RY = 0.45, EYE_Y = 0.62, MOUTH_Y = 0.47, SH_X = 0.47, SH_Y = 0.4, MIT_R = 0.1, ARM_MAX = 0.44;
/** the control room: its soles sit on its chair, CHAIR_DY above BRAINY_SEAT (its chest level with the console top) */
export const CHAIR_DY = CHAIR_SEAT_Y;
/** BEAN's crown radius (m) it rides on */
const CROWN_R = 0.205;
/** the tag (figure metres: its ribbon knot on the crown, the tag size) */
const TAG_KNOT: P2 = [0.32, BODY_Y + BODY_RY * 0.86], TAG_W = 1.05, TAG_H = 0.64;

type Mo = "smile" | "o" | "smug" | "chomp" | "chew" | "yawn" | "grin" | "flat";
type Held = { kind: "slice"; at: P2; k: number; a: number } | { kind: "juice"; at: P2; k: number } | null;
export type BS = {
  sc: number; rot: number; sy: number; R: P2; L: P2; aR: number; aL: number; aRk?: number; aLk?: number; eyes: E2; closed: number; m: Mo; mk: number; blush: number; cheeks: number;
  held: Held; tag: { swing: number; k: number; dy: number } | null;
};

// ---------------- drawing (figure-local metres x u; canvas y down) ----------------
/** a short BENT sleeved arm: shoulder S (tucked in at the body's side edge) -> elbow (always out at the side, a little low) -> wrist W.
 *  The elbow bend keeps the arm reading as an ARM (never an upright tube); the shoulder end is hidden BEHIND the body (see drawBrainy). */
const armPts = (S: P2, W: P2, sd: number, u: number): P2[] => {
  const E: P2 = [S[0] + sd * 0.15 * u, S[1] + 0.07 * u];
  // pull the elbow toward the wrist if the wrist is above the shoulder (the shrug / the presenting palm): out, then up
  const up = cl01((S[1] - W[1]) / (0.2 * u));
  const E2: P2 = [lerp(E[0], S[0] + sd * 0.2 * u, up), lerp(E[1], S[1] + 0.03 * u, up)];
  return thru(S, E2, W, 14);
};
const armStroke = (p: Pen, pts: P2[], w: number) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, w + 9, INK); p.stroke(pts, w, P.brainy);
  p.stroke(pts.slice(7).map(([x, y]) => [x + 2, y + 3] as P2), w * 0.3, rgba(P.brainyDk, 0.45));
};
/** the arm drawn IN FRONT of the body, minus a disc round the shoulder (there the body covers it: the shoulder never shows as a knob) */
const armFront = (p: Pen, pts: P2[], w: number, S: P2) => {
  const g = p.g; g.save(); g.beginPath(); g.rect(-1e5, -1e5, 2e5, 2e5); g.moveTo(S[0] + w * 1.15, S[1]); g.arc(S[0], S[1], w * 1.15, 0, Math.PI * 2, true); g.clip("evenodd");
  armStroke(p, pts, w); g.restore();
};
/** an OPEN-palm mitten (no thumb, no fingers) with a cream cuff at its wrist; a = its long axis (along the forearm by default) */
const mittenAt = (p: Pen, m: P2, r: number, a: number, w: number, dir: number) => {
  local(p, m[0], m[1], dir, () => p.poly(rrect(-r * 1.05, -w * 0.72, -r * 0.55, w * 0.72, w * 0.25), P.bib, 3.6));
  local(p, m[0], m[1], a, () => {
    p.ell(0, 0, r * 1.15, r * 0.92, P.brainy, 4.6);
    p.ell(-0.3 * r, -0.35 * r, 0.3 * r, 0.17 * r, rgba(WHITE, 0.55), 0);
  });
};
/** THE PIE SLICE (world size: one fifth of the pie), local frame: the tip at 0,0, the crust toward -y */
const drawSlice = (p: Pen, r: number) => {
  const a0 = -Math.PI / 2 - Math.PI / 5, a1 = -Math.PI / 2 + Math.PI / 5, pts: P2[] = [[0, 0]];
  for (let i = 0; i <= 12; i++) { const a = a0 + ((a1 - a0) * i) / 12; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  p.poly(pts, P.pieSauce, 0);
  const ch: P2[] = [[0, -r * 0.06]];
  for (let i = 0; i <= 12; i++) { const a = a0 + 0.06 + ((a1 - a0 - 0.12) * i) / 12, q = 0.8 + 0.06 * Math.sin(i * 1.7); ch.push([Math.cos(a) * r * q, Math.sin(a) * r * q]); }
  p.poly(ch, P.pieCheese, 0);
  const cr: P2[] = [];
  for (let i = 0; i <= 12; i++) { const a = a0 + ((a1 - a0) * i) / 12; cr.push([Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9]); }
  p.g.lineCap = "round"; p.stroke(cr, r * 0.2 + 8, INK); p.stroke(cr, r * 0.2, P.pieCrust);
  p.stroke(cr.slice(3, 9), 3, rgba(P.pieBolt, 0.9));
  p.poly(pts, null, 4.5);
};
/** THE JUICE BOX: an orange carton (a cream panel with a little orange + leaf, no text), a short cyan straw out of its top */
const drawJuice = (p: Pen, w: number, h: number) => {
  const st: P2[] = [[w * 0.2, -h * 0.5], [w * 0.24, -h * 0.74], [w * 0.08, -h * 0.84]];
  p.g.lineCap = "round"; p.stroke(st, w * 0.13 + 8, INK); p.stroke(st, w * 0.13, P.juiceStraw);
  const bx = rrect(-w / 2, -h / 2, w / 2, h / 2, w * 0.1);
  p.shadedFill(bx, P.juice, P.juiceDk, LT, w / 2, 0.3); p.poly(bx, null, 4.6);
  p.poly(rrect(-w * 0.32, -h * 0.16, w * 0.32, h * 0.3, w * 0.12), rgba("#fff4dc", 0.95), 3);
  p.ell(0, h * 0.08, w * 0.15, w * 0.15, P.juice, 2.5);
  p.ell(w * 0.1, -h * 0.04, w * 0.08, w * 0.05, "#7ac04a", 0);
};
/** THE PRICE TAG: a red ribbon from the knot down to a cream tag "$$$$" (green ink) with a hole */
const drawTag = (p: Pen, knot: P2, w: number, h: number, swing: number) => {
  local(p, knot[0], knot[1], swing, () => {
    p.g.lineCap = "round";
    const rb = thru([0, 0], [w * 0.14, h * 0.36], [w * 0.1, h * 0.78], 8);
    p.stroke(rb, 13, INK); p.stroke(rb, 6, P.tagRibbon);
    local(p, w * 0.04 + w * 0.56, h * 0.78, 0, () => {
      const tg: P2[] = [[-w * 0.3, -h / 2], [w * 0.5, -h / 2], [w * 0.5, h / 2], [-w * 0.3, h / 2], [-w * 0.5, h * 0.16], [-w * 0.5, -h * 0.16]];
      p.poly(tg.map(([x, y]) => [x + 6, y + 8] as P2), rgba(INK, 0.22), 0);
      p.poly(tg, P.tag, 5);
      p.ell(-w * 0.38, 0, h * 0.07, h * 0.07, "#d8c8a0", 3);
      const g = p.g; g.save(); g.fillStyle = P.tagInk; g.font = `900 ${h * 0.6}px "Arial Black", Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
      g.lineJoin = "round"; g.fillText("$$$$", w * 0.08, h * 0.05); g.restore();
    });
    p.ell(0, 0, 10, 8, P.tagRibbon, 3.6);
  });
};

const drawBrainy = (p: Pen, s: BS, part: "all" | "body" | "armR") => {
  const olS = p.ol; p.ol = 5;
  const u = UM * s.sc, T = (x: number, y: number): P2 => [x * u, -y * u];
  local(p, 300, 975, s.rot, () => {
    const shR = T(-SH_X, SH_Y), shL = T(SH_X, SH_Y), w = 0.12 * u, mr = MIT_R * u;
    const R = T(s.R[0], s.R[1]), L = T(s.L[0], s.L[1]);
    const pR = armPts(shR, R, -1, u), pL = armPts(shL, L, 1, u);
    if (part !== "armR") {
      // both arms first BEHIND the body (their shoulder ends tuck under it)
      armStroke(p, pR, w); armStroke(p, pL, w);
      const c = T(0, BODY_Y * s.sy), body = roundPts(c[0], c[1], BODY_RX * u, BODY_RY * u * s.sy);
      // the price tag hangs from its crown (its ribbon behind the body)
      if (s.tag) local(p, 0, M2(s.tag.dy), 0, () => drawTag(p, T(TAG_KNOT[0], TAG_KNOT[1] * s.sy), TAG_W * u, TAG_H * u, s.tag!.swing - 0.25), s.tag.k);
      p.shadedFill(body, P.brainy, P.brainyDk, LT, BODY_RX * u, 0.4);
      p.clip(body, () => {
        for (const [x0, y0, k] of [[-0.3, 0.8, 1], [0.05, 0.88, -1], [0.33, 0.77, 1], [-0.08, 0.72, -1], [-0.43, 0.64, -1]] as [number, number, number][]) {
          const a = T(x0 - 0.11, y0 * s.sy), b = T(x0, (y0 + 0.06 * k) * s.sy), d = T(x0 + 0.11, y0 * s.sy);
          p.stroke(thru(a, b, d, 10), 0.024 * u, rgba(P.brainySq, 0.75));
        }
        const hl = T(-0.22, 0.84 * s.sy); p.ell(hl[0], hl[1], 0.16 * u, 0.06 * u, rgba(WHITE, 0.35), 0);
      });
      p.inkRing(body, 5.4, 7, 0.4);
      // THE FACE
      const fc = T(0, EYE_Y * s.sy), a = 0.14 * u;
      local(p, fc[0], fc[1], 0, () => {
        const ck = 0.3 + 0.35 * s.blush;
        for (const sd of [-1, 1]) p.ell(sd * 1.22 * a, 0.72 * a, (0.36 + 0.14 * s.cheeks) * a, (0.24 + 0.12 * s.cheeks) * a, rgba("#ff8a9a", ck), 0);
        const es = (0.62 * a) / 26;
        for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.76 * a, 0, 0, () => {
          if (s.closed > 0.5) {
            // happy closed eyes (smug / yawn): a clean upward arc + a lash
            p.stroke(thru([-22, 8], [0, -12], [22, 8], 10), 6.5);
            p.stroke([[sd * 21, 4], [sd * 31, -2]], 4.4);
          } else cuteEye(p, 0, 0, { ...s.eyes, sd, skin: P.brainy, iris: "#2a1a3a" });
        }, es);
        const my = (EYE_Y - MOUTH_Y) * u, mw = 0.32 * a, mk = cl01(s.mk);
        switch (s.m) {
          case "o": p.ell(0, my + 0.04 * a, (0.1 + 0.06 * mk) * a, (0.13 + 0.08 * mk) * a, "#5a1e2a", 4); break;
          case "yawn": p.ell(0, my + 0.12 * a, (0.16 + 0.1 * mk) * a, (0.18 + 0.24 * mk) * a, "#5a1e2a", 4); break;
          case "chomp": {
            // a BIG open chomp: plum with a white top-teeth band (never a tongue)
            const w = (0.36 + 0.12 * mk) * a, h = (0.12 + 0.3 * mk) * a, m2 = thru([-w, my - 0.04 * a], [0, my + h * 1.6], [w, my - 0.04 * a], 14);
            p.poly(m2, "#5a1e2a", 0); p.clip(m2, () => p.poly(rrect(-w, my - 0.1 * a, w, my + 0.04 * a, 3), WHITE, 0)); p.poly(m2, null, 4.6); break;
          }
          case "chew": { const q = 0.08 + 0.05 * Math.sin(s.mk); p.stroke(thru([-mw * 0.8, my + 0.02 * a], [0, my + q * a * 1.6], [mw * 0.8, my + 0.02 * a], 10), 5, INK); break; }
          case "smug": p.stroke(thru([-mw * 1.2, my - 0.02 * a], [0.15 * mw, my + 0.16 * a], [mw * 1.1, my - 0.16 * a], 10), 5, INK); break;
          case "grin": {
            const w = 0.42 * a, m2 = thru([-w, my - 0.04 * a], [0, my + 0.38 * a], [w, my - 0.04 * a], 12);
            p.poly(m2, "#5a1e2a", 0); p.clip(m2, () => p.poly(rrect(-w, my - 0.1 * a, w, my + 0.05 * a, 3), WHITE, 0)); p.poly(m2, null, 4.6); break;
          }
          case "flat": p.stroke(thru([-mw * 0.75, my + 0.08 * a], [0, my + 0.1 * a], [mw * 0.75, my + 0.02 * a], 8), 5, INK); break;
          default: p.stroke(thru([-mw, my - 0.06 * a], [0, my + 0.16 * a], [mw, my - 0.06 * a], 10), 5, INK);
        }
        if (s.closed > 0.5 || s.m === "smug") for (const sd of [-1, 1]) p.stroke(thru([sd * 0.52 * a, -0.62 * a], [sd * 0.76 * a, -0.76 * a], [sd * 1.0 * a, -0.68 * a], 8), 4.4);
      });
    }
    if (part !== "body") armFront(p, pR, w, shR);
    if (part !== "armR") armFront(p, pL, w, shL);
    if (part !== "armR" && s.held && s.held.k > 0.01) {
      const H = s.held, hp = T(H.at[0], H.at[1]);
      if (H.kind === "slice") local(p, hp[0], hp[1], H.a, () => drawSlice(p, PIE_R * 0.95 * UM), H.k);
      else local(p, hp[0], hp[1], -s.rot, () => drawJuice(p, 0.075 * UM, 0.105 * UM), H.k);
    }
    const fa = (q: P2[]) => { const n = q.length, A = q[n - 4], B2 = q[n - 1]; return Math.atan2(B2[1] - A[1], B2[0] - A[0]); };
    const dR = fa(pR), dL = fa(pL);
    if (part !== "body") mittenAt(p, R, mr, lerpAng(dR, s.aR, s.aRk ?? 0), w, dR);
    if (part !== "armR") mittenAt(p, L, mr, lerpAng(dL, s.aL, s.aLk ?? 0), w, dL);
  });
  p.ol = olS;
};
const M2 = (m: number) => -m * UM;

// ---------------- the plan ----------------
type BPlan = { s: BS; K: Card; KR: Card | null };
/** figure-local (x, y up, figure metres) -> card units for a plan's rot + sc */
const L2C = (sc: number, rot: number, q: P2): P2 => { const u = UM * sc, X = q[0] * u, Y = -q[1] * u, c = Math.cos(rot), sn = Math.sin(rot); return [300 + X * c - Y * sn, 975 + X * sn + Y * c]; };
const C2L = (sc: number, rot: number, q: P2): P2 => { const u = UM * sc, X = q[0] - 300, Y = q[1] - 975, c = Math.cos(rot), sn = Math.sin(rot); const x = X * c + Y * sn, y = -X * sn + Y * c; return [x / u, -y / u]; };
/** clamp a mitten target to a short reach from its shoulder */
const reach = (sd: -1 | 1, q: P2, max = ARM_MAX): P2 => { const S: P2 = [sd * SH_X, SH_Y], d: P2 = [q[0] - S[0], q[1] - S[1]], l = Math.hypot(d[0], d[1]); return l <= max ? q : [S[0] + (d[0] / l) * max, S[1] + (d[1] / l) * max]; };
const memo = new Map<string, BPlan>();
const remember = (key: string, v: BPlan) => { memo.set(key, v); if (memo.size > 96) memo.delete(memo.keys().next().value as string); return v; };

const plan = (id: number, t: number, C: V3): BPlan => {
  const key = `${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const f = t * FPS, sc = brainyScale(id), ctrl = SHOTS[id - 1].place === "ctrl";
  const Bz = brainyAt(t), Fz = freezeAt(t), Fo = followAt(t), Bt = biteAt(t), Pi = pieAt(t), Tg = tagAt(t), Td = thinkDialAt(t), Mn = monitorsAt(t);
  const sway = 0.04 * cycSin(f, 1);
  const s: BS = { sc, rot: 0, sy: 1, R: [-0.56, 0.2], L: [0.56, 0.2], aR: 0.4, aL: -0.4, eyes: { lid: blobBlinkAt(t), bot: 0.1, look: [0, 0], wide: 0.25 }, closed: 0, m: "smile", mk: 0, blush: 0.4, cheeks: 0, held: null, tag: null };
  if (ctrl) {
    // ======== THE CONTROL ROOM ========
    const O: V3 = [...brainySoles(id, t)] as V3; O[1] += CHAIR_DY;
    const K = cardOf(O, BEAN_SC, C);
    s.rot = sway * 0.5 * (1 - Mn.yawn) - 0.12 * sm(Mn.yawn);
    // rest: both mittens on the console top in front of its chest
    s.R = [-0.62, 0.12]; s.L = [0.62, 0.12]; s.aR = 1.25; s.aL = -1.25;
    // THE PALM: its RIGHT flat mitten ON the dial face, turning with the pointer (358-392); it watches the dial, then us at MAX
    const pa = sm(Td.palm);
    if (pa > 0.001) {
      const q = C2L(sc, s.rot, worldU(K, dialFaceAt(t), C));
      s.R = lerpP(s.R, reach(-1, q, 0.7), pa); s.aR = -0.2 + 1.3 * Td.turn; s.aRk = pa;
      const mx = k1(f, [[378, 0], [383, 1]]);
      s.eyes = { ...s.eyes, look: lerpP(lerpP([0, 0], [-0.6, 0.55], pa), [0, 0], mx), wide: lerp(0.25, 0.75, Td.turn) };
      s.m = Td.turn > 0.85 ? "grin" : "o"; s.mk = 0.5 + 0.5 * Td.max;
    }
    // a glance at the meter (393-405), then at us
    const gl = k1(f, [[392, 0], [396, 1], [402, 1], [406, 0]]);
    if (gl > 0.001) { s.eyes = { ...s.eyes, look: lerpP(s.eyes.look ?? [0, 0], [0.85, 0.15], gl) }; s.m = "o"; s.mk = 0.2; }
    // THE SHRUG: both short bent arms out at shoulder height, mittens up (open)
    const shr = sm(Bz.shrug);
    if (shr > 0.001) {
      s.R = lerpP(s.R, [-0.64, 0.6], shr); s.L = lerpP(s.L, [0.64, 0.6], shr); s.aR = lerpAng(s.aR, -0.45, shr); s.aL = lerpAng(s.aL, 0.45, shr);
      s.m = "flat"; s.eyes = { ...s.eyes, look: [0, 0], wide: 0.35, bot: 0.15 }; s.blush = 0.55; s.rot += 0.04 * Math.sin(Math.PI * Bz.shrug);
    }
    // THE YAWN: it leans back, a tall plum O, eyes squeezed shut (every monitor stays lit)
    const yw = Mn.yawn;
    if (yw > 0.001) { s.m = yw > 0.25 ? "yawn" : "smile"; s.mk = yw; s.closed = yw > 0.25 ? 1 : 0; s.sy = 1 + 0.06 * yw; }
    // its RIGHT arm on a nearer card: in front of the dial
    const KR = pa > 0.001 ? nearer(K, C, (CTRL[2] + DIAL_C[2]) - K.O[2] + 0.25) : null;
    return remember(key, { s, K, KR });
  }
  // ======== THE LIVING ROOM ========
  const bean = seatAt(t, C);
  const onH = sm(Bz.onHead), hop = Bz.hop;
  // its slide round BEAN's crown (th, + = screen-right) + its lean
  let th = 0, lean = sway * 0.5;
  // THE BITE: down the screen-right side of his head onto the sandwich's top
  const bl = sm(Math.min(1, Bt.lean * 1.34));
  th += 1.12 * bl; lean += -0.3 * bl;
  if (bl > 0.02) { s.m = "chomp"; s.mk = Math.min(1, bl * 1.4); s.eyes = { ...s.eyes, look: [-0.3, 0.7], wide: 0.7, bot: 0 }; s.blush = 0.6; }
  if (Bt.chew > 0.01 && bl < 0.3) { s.m = "chew"; s.mk = f * 0.9; s.cheeks = Bt.chew; s.eyes = { ...s.eyes, bot: 0.4, wide: 0.05, look: [0, 0] }; s.blush = 0.8; }
  // THE SLICE GRABS: it leans out toward the pie, its LEFT mitten ON the slice, the slice to its mouth, gulp
  const pre = f < 342 ? Math.max(k1(f, [[93, 0], [99, 1], [104, 1], [110, 0]]), ...[160, 170, 180].map((g) => k1(f, [[g - 3, 0], [g, 1], [g + 2, 1], [g + 5, 0]]))) : 0;
  const gp = sm(pre);
  th += 0.75 * gp; lean += 0.5 * gp;
  // the pivot on his crown, following his drawn head
  const hc = bean.hcW, ht = bean.tiltW, a = th + ht;
  const crown: V3 = [hc[0] + CROWN_R * Math.sin(a), hc[1] + CROWN_R * Math.cos(a), hc[2] + 0.04];
  const back: V3 = [LIVING[0] + BRAINY_BACK_PERCH[0], LIVING[1] + BRAINY_BACK_PERCH[1], LIVING[2] + BRAINY_BACK_PERCH[2]];
  const O: V3 = [lerp(back[0], crown[0], onH), lerp(back[1], crown[1], onH) + 0.12 * hop, lerp(back[2], crown[2], onH)];
  s.rot = a * onH + lean;
  const K = cardOf(O, BEAN_SC, C);
  // the slice in its LEFT mitten
  if (gp > 0.001 || Pi.grab > 0.001) {
    const rest = C2L(sc, s.rot, worldU(K, pieSliceAt(0), C));
    const mouth: P2 = [0.18, MOUTH_Y - 0.02];
    const carry = sm(Pi.grab), gulp = Pi.gulp, holding = Pi.grab > 0.001 && gulp < 0.999;
    const at = lerpP(rest, mouth, carry);
    const want = Math.max(gp, holding ? 1 : 0);
    s.L = lerpP(s.L, reach(1, [at[0] + 0.02, at[1] - 0.05], 0.56), want); s.aL = lerpAng(s.aL, 0.4, want);
    if (holding) s.held = { kind: "slice", at: [s.L[0] + 0.04, s.L[1] + 0.06], k: 1 - 0.85 * gulp, a: lerp(2.2, 0.5, carry) };
    if (carry > 0.3) { s.m = gulp > 0.04 ? "chew" : "chomp"; s.mk = gulp > 0.04 ? f * 0.9 : 1; s.cheeks = Math.max(s.cheeks, gulp > 0.04 ? 1 : 0); s.blush = 0.8; }
    else { s.m = "o"; s.mk = 0.7; s.eyes = { ...s.eyes, look: [0.8, 0.25], wide: 0.65 }; }
  }
  // THE PRICE TAG (proud): it drops in on its ribbon (210-216), swings, the LEFT mitten presents it at shoulder height; pops away 266-274
  if (Tg.on > 0.001) {
    const drop = 1 - k1(f, [[210, 0], [216, 1]]);
    s.tag = { swing: Tg.swing, k: f < 266 ? 1 : Tg.on, dy: 0.45 * drop * drop };
    const pr = sm(Bz.proud);
    s.L = lerpP(s.L, [0.66, 0.6], pr); s.aL = lerpAng(s.aL, 0.6, pr);
    if (pr > 0.01) { s.m = "grin"; s.eyes = { ...s.eyes, bot: 0.3, wide: 0.2, look: [0, 0] }; s.blush = 0.85; }
  }
  // THE GLAZE (scroll daze): round eyes on the phone, a soft o
  if (Bz.glaze > 0.001) { s.eyes = { ...s.eyes, wide: 0.45 * Bz.glaze, look: [0, 0.55 * Bz.glaze], glassy: 0.4 * Bz.glaze }; s.m = "o"; s.mk = 0.2; }
  // THE MEME: the JUICE BOX in both mittens at mouth height, the SIPS (the straw at its mouth), SMUG; the CHEER (the box up at shoulder height)
  const jk = Fz.juice;
  if (jk > 0.001) {
    const sip = sm(Fz.sip), ch = sm(Fo.cheer), grab = sm(Math.min(1, jk * 1.6));
    const bx: P2 = lerpP(lerpP([0.02, 0.3], [0.06, 0.38], sip), [0.66, 0.68], ch);
    const pop = jk < 1 ? Math.min(1.08, jk * 1.25) : 1;
    s.held = { kind: "juice", at: bx, k: pop * (1 - Fo.poof) };
    s.R = lerpP(s.R, lerpP([bx[0] - 0.23, bx[1] - 0.04], [-0.66, 0.62], ch), grab);
    s.L = lerpP(s.L, [bx[0] + 0.23, bx[1] - 0.04], grab);
    s.aR = lerpAng(s.aR, lerpAng(1.0, -0.5, ch), grab); s.aL = lerpAng(s.aL, -1.0, grab);
    const sg = sm(Fz.smug);
    if (sg > 0.4) { s.closed = 1; s.m = "smug"; s.blush = 0.8; }
    if (sip > 0.3) { s.m = "o"; s.mk = 0; }
    if (ch > 0.3) { s.m = "grin"; s.closed = 0; s.eyes = { ...s.eyes, bot: 0.3, look: [0, 0] }; }
  }
  // ON his head it draws in FRONT of his hands layer + the pie: the bite lands ON the sandwich's top crust (both eyes clear above it), the
  // slice grab reaches over the pie (same screen position: a nearer card keeps the projection)
  return remember(key, { s, K: onH > 0.99 ? nearer(K, C, 0.5) : K, KR: null });
};

/** BRAINY's face centre (world) */
export const brainyHead = (id: number, t: number): V3 => { const Q = plan(id, t, camOf(id, F(t)).C); return unitW(Q.K, L2C(Q.s.sc, Q.s.rot, [0, EYE_Y * Q.s.sy])); };
/** BRAINY's mouth (world) */
export const brainyMouth = (id: number, t: number): V3 => { const Q = plan(id, t, camOf(id, F(t)).C); return unitW(Q.K, L2C(Q.s.sc, Q.s.rot, [0, MOUTH_Y * Q.s.sy])); };
/** a BRAINY mitten (world, on its card). side R = its RIGHT (screen-left), L = its LEFT (screen-right) */
export const brainyHand = (id: number, t: number, side: "R" | "L" = "R"): V3 => { const Q = plan(id, t, camOf(id, F(t)).C); return unitW(side === "R" && Q.KR ? Q.KR : Q.K, L2C(Q.s.sc, Q.s.rot, side === "R" ? Q.s.R : Q.s.L)); };
/** the price tag's centre (world): fx's ka-ching */
export const tagCenterAt = (id: number, t: number): V3 => {
  const Q = plan(id, t, camOf(id, F(t)).C), sw = (Q.s.tag?.swing ?? 0) - 0.25, d: P2 = [0.6 * TAG_W, -0.78 * TAG_H];
  const r: P2 = [d[0] * Math.cos(sw) - d[1] * Math.sin(sw), d[0] * Math.sin(sw) + d[1] * Math.cos(sw)];
  return unitW(Q.K, L2C(Q.s.sc, Q.s.rot, [TAG_KNOT[0] + r[0], TAG_KNOT[1] + r[1]]));
};

/** the card-unit bbox of a plan (rotation-safe: a circle round its body) */
const bbOfPlan = (s: BS): BB => {
  const r = (s.tag ? 2.0 : 1.4) * UM * s.sc, c = L2C(s.sc, s.rot, [s.tag ? 0.4 : 0, 0.5]);
  return [c[0] - r, c[1] - r, c[0] + r, c[1] + r];
};
/** BRAINY's card(s) (every shot) */
export const brainyCards = (Pl: Place[], B: CamB, id: number, t: number, C: V3) => {
  const Q = plan(id, t, C), k = fkey(Q.s);
  if (Q.KR) {
    windowed(Pl, B, `enBrainy|${id}|${k}`, Q.K, bbOfPlan(Q.s), (p) => drawBrainy(p, Q.s, "body"), { shadow: true, cap: 1600 });
    windowed(Pl, B, `enBrainyR|${id}|${k}`, Q.KR, bbOfPlan(Q.s), (p) => drawBrainy(p, Q.s, "armR"), { shadow: false, cap: 1600 });
  } else windowed(Pl, B, `enBrainy|${id}|${k}`, Q.K, bbOfPlan(Q.s), (p) => drawBrainy(p, Q.s, "all"), { shadow: true, cap: 1600 });
};
