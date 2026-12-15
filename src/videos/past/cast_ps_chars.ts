// OWNER: agent c (cast). The supporting characters of "Past" (window cards), BUILT agent c on the bones FINAL cast_bn_chars kit (round
// superellipse blobs with ink rims, the cute eyes of cast_ps_eye, SHORT stubby sleeved arms ending in round MITTEN hands: no fingers at all,
// so no mitten can ever read as a gesture) + BEAN's own figure kit for PAL (cast_ps_bean / cast_ps_plan). Every hand is OPEN, a WAVE (an
// open mitten at shoulder height), a PRESENT / TA-DA (open mittens at chest height), a GRIP (a jigsaw piece, a coffee mug, the editor's round
// stopwatch, the "LIVE" cover's edge: all at CHEST height or above), THE PRESS (the editor's flat mitten DOWN onto the PLAY dome) or a REST in
// front of the chest; mittens travel at chest height or above; arms are clamped SHORT (reach) and always bent. Nothing stick-shaped anywhere
// (the headset mic is a tiny round bud on a SHORT stub); nobody behind anyone's hips; faces never covered. Generic cartoon characters.
//   PAL "pal" (shot 4): see cast_ps_plan (palPlan) + cast_ps_bean (psPal).
//   THE CREW "c0" / "c1" / "c2" (shot 2 at crewSoles(2, who); "c0" also in shot 3 at crewSoles(3, "c0")): ROUND + WIDE lavender-blue blobs
//     (wider than tall), big cute eyes, rosy cheeks, a chunky HEADSET (a band over the top, a round ear cup with an orange pad, a tiny round
//     mic bud on a SHORT stub), a little yellow CAP (a dome + a short front brim), stubby nub arms with mittens, two little feet.
//     pop (springy squash pop-ups 201-212), hello (the OUTER mitten waves at shoulder height 206-216), hurry (busy little bounces 214-244; each
//     of its pieces is HELD in both mittens at CHEST height at body tossPt(k) for the 6 frames before its toss (scaling in as it is grabbed),
//     LEAVES the mittens ON its toss frame (pieceAt.fly > 0: body draws it from that frame at that spot) and the mittens follow through toward
//     the table), proud (246-262: the table-side open mitten presents the picture at chest height, a proud smile), mug (266-300: a COFFEE MUG in
//     the outer mitten at chest height, one SIP from below each, eyes shut happy). Eyes follow the work (the table / the picture).
//     Shot 3 "c0" by the belt: its eyes follow the cans 404-452 (look), CHEER 452-462 (both open mittens up at shoulder height, a hop).
//   THE EDITOR "ed" (shot 3, at editorSoles() BEHIND her desk (props'): the desk top hides everything below her chest; ED_K x the crew's size
//     so the desk top sits at her chest): the crew boss: a ROUND WIDE warm-orange blob, a BIG headset, a little cap, ROUND CLEAR GLASSES (her
//     cute eyes readable behind them, a glint). Seated on a rolling chair she can SCOOT along her desk (ED_SCOOT: a few cm toward the clock for
//     the cover slide: her soles move, never through the desk). swivel (303-312: from her monitor (eyes up + away) to the lens as the lamp
//     snaps on, a little spin-squash), sly (a sly closed grin + side-eyes to the lens 325-392), cover (357-368: her LEFT open mitten (screen-
//     right, the clock's side) pushes the "LIVE" cover's edge (body clockBodyAt.coverEdge) across the clock at chest height), present (372-386:
//     innocent open mittens at chest height), watch (404-456: THE STOPWATCH (round, PS_PAL.watch, a crown button) held up at CHEST height in her
//     RIGHT mitten, glancing at it), tap (the impatient foot tap: a little bob on the beat), relief (452-462: a relieved puff, eyes shut happy,
//     the watch clicked), press (476-484: her RIGHT flat mitten comes DOWN onto THE PLAY DOME's top (body playBodyAt.top) ON 479), tada (510-535:
//     a proud open-mitten ta-da at chest / shoulder height). Never in front of the monitor's picture, the clock's label or the cans' labels.
import { Pen, INK, mul } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, FPS, PS_PAL, CREW_SC, CrewWho, crewSoles, editorSoles, crewAt, editorAt, crewBlinkAt, editorBlinkAt, cycSin, lidEnv, PIECES, pieceWho,
  PIC_W, PIC_H, beatPh,
} from "./story";
import { CamB, Card, cardOf, worldU, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp } from "./cast_kit";
import { UM, BEAN_SC } from "./cast_rl_limb";
import { windowed, BB, fkey, sm, camOf, F } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_ps_eye";
import { tossPt, clockBodyAt, playBodyAt } from "./body";
import { palPlan } from "./cast_ps_plan";
import { psPal } from "./cast_ps_bean";
import { palmOf } from "./cast_rl_limb";

const LT = -2.3;
type E2 = Omit<EyeO, "sd" | "skin">;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** figure metres (x right, y UP from the soles) -> card units */
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const lerpP = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** a superellipse blob (flatter top / rounder bottom), card units */
const roundPts = (cx: number, cy: number, a: number, b: number, rot = 0, n = 72): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.5 : 2.2);
    const x = a * Math.sign(c) * Math.abs(c) ** e, y = b * Math.sign(s) * Math.abs(s) ** e;
    o.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return o;
};

// ======================================================================================================================
// THE SHARED BITS: mitten hands, stubby sleeve arms, held things
// ======================================================================================================================
/** a round MITTEN (no fingers): centre c, radius r, angle an (0 = the mitten points UP), the thumb bump on side ts (-1 screen-left / +1) */
const mitten = (p: Pen, c: P2, r: number, an: number, col: string, ts: number, open = 0) => {
  local(p, c[0], c[1], an, () => {
    if (open > 0.5) {
      // (QA fix A1 / A4) an OPEN PALM to the lens ("jazz hands"): a round palm + FOUR short stubby fingers fanned evenly (no thumb, never
      // one lone digit), all drawn as one ink-rimmed shape
      const fan = [-0.75, -0.25, 0.25, 0.75], L = 0.62 * r;
      for (const a of fan) { const x = Math.sin(a) * 0.72 * r, y = -Math.cos(a) * 0.72 * r - 0.05 * r; local(p, x, y, a, () => p.ell(0, -0.1 * L, 0.26 * r, L * 0.62, col, 4.2)); }
      p.ell(0, 0.05 * r, 0.9 * r, 0.86 * r, col, 4.6);
      for (const a of fan) { const x = Math.sin(a) * 0.72 * r, y = -Math.cos(a) * 0.72 * r - 0.05 * r; local(p, x, y, a, () => p.ell(0, -0.1 * L + 0.18 * r, 0.2 * r, L * 0.4, col, 0)); }
      p.ell(0, 0.12 * r, 0.42 * r, 0.36 * r, rgba(WHITE, 0.22), 0);
      return;
    }
    // (QA fix A1 / A4) never a thumb bump: a plain round mitten (no bump can read as a thumbs-up)
    void ts;
    p.ell(0, -0.05 * r, 0.86 * r, r, col, 4.6);
    p.ell(-0.3 * r, -0.4 * r, 0.22 * r, 0.16 * r, rgba(WHITE, 0.55), 0);
  });
};
/** a stubby SLEEVED arm: shoulder S -> wrist W (a soft bend, never straight), width w, cloth col */
const stubArm = (p: Pen, S: P2, W: P2, w: number, col: string, dk: string, bend: number) => {
  const m = lerpP(S, W, 0.5), d: P2 = [W[0] - S[0], W[1] - S[1]], L = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / L, d[0] / L];
  const k: P2 = [m[0] + n[0] * bend * L * 0.22, m[1] + n[1] * bend * L * 0.22], pts = thru(S, k, W, 10);
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, w + 9, INK); p.stroke(pts, w, col);
  p.stroke(pts.slice(2).map(([x, y]) => [x + 2, y + w * 0.28] as P2), w * 0.3, rgba(dk, 0.45));
};
/** clamp a hand target to within L of the shoulder (the arm never stretches) */
const reach = (S: P2, T: P2, L: number): P2 => { const d = dist(S, T); return d <= L ? T : lerpP(S, T, L / d); };
/** a COFFEE MUG: its handle at g (in the mitten), body to the side sd, height h (card units) */
const drawMug = (p: Pen, g: P2, sd: number, h: number, tilt = 0) => {
  local(p, g[0], g[1], tilt, () => {
    const w = h * 0.9, cx = sd * (w * 0.62);
    p.arc(cx - sd * w * 0.5, 0, h * 0.2, h * 0.24, sd > 0 ? 90 : 270, sd > 0 ? 270 : 450, h * 0.09 + 7, INK);
    p.arc(cx - sd * w * 0.5, 0, h * 0.2, h * 0.24, sd > 0 ? 90 : 270, sd > 0 ? 270 : 450, h * 0.09, PS_PAL.mug);
    p.poly(rrect(cx - w / 2, -h / 2, cx + w / 2, h / 2, h * 0.14), PS_PAL.mug, 4.2);
    p.poly(rrect(cx - w / 2, h * 0.05, cx + w / 2, h * 0.22, 1), rgba(PS_PAL.headsetPad, 0.85), 0);
    p.poly(rrect(cx - w / 2, -h / 2, cx + w / 2, h / 2, h * 0.14), null, 4.2);
    p.ell(cx, -h / 2, w / 2, h * 0.1, PS_PAL.coffee, 3.4);
    p.stroke([[cx - w * 0.3, -h * 0.3], [cx - w * 0.3, h * 0.3]], 3, rgba(WHITE, 0.7));
  });
};
/** a JIGSAW PIECE (a chunky ink-rimmed square with two round knobs, painted with a bit of the park picture): centre c, width w, k scale */
const PIECE_ART: [string, string][] = [["#9ad8ff", "#ffd890"], ["#9ad8ff", "#ffffff"], ["#ffb070", "#ffd23a"], ["#3e9a4a", "#7cc04a"], ["#ff6aa8", "#7cc04a"],
  ["#7cc04a", "#ffb23a"], ["#7cc04a", "#3e8a3a"], ["#2ab4a8", "#ffcfa6"], ["#7cc04a", "#ff8ac8"]];
/** the held piece is carried tilted back like a TRAY (its drawing squashed vertically): it never covers a face */
export const PIECE_TRAY = 0.45;
const drawPiece = (p: Pen, c: P2, w: number, k: number, kk: number, tilt = 0) => {
  if (k < 0.02) return;
  local(p, c[0], c[1], tilt, () => local(p, 0, 0, 0, () => {
    const h = w * (PIC_H / PIC_W), [a, b] = PIECE_ART[kk % 9];
    const sh: P2[] = [...rrect(-w / 2, -h / 2, w / 2, h / 2, w * 0.06)];
    const draw = (fill: string | null, ol: number) => { p.poly(sh, fill, ol); p.ell(w / 2 + w * 0.06, 0, w * 0.12, w * 0.12, fill, ol); p.ell(0, -h / 2 - w * 0.06, w * 0.12, w * 0.12, fill, ol); };
    draw(a, 4.4);
    p.clip(sh, () => { p.ell(w * 0.1, h * 0.3, w * 0.5, h * 0.35, b, 0); p.ell(-w * 0.2, -h * 0.2, w * 0.12, w * 0.12, rgba(WHITE, 0.5), 0); });
    p.ell(w / 2 + w * 0.06, 0, w * 0.12, w * 0.12, a, 0); p.ell(0, -h / 2 - w * 0.06, w * 0.12, w * 0.12, a, 0);
    p.poly(sh, null, 4.4);
    p.arc(w / 2 + w * 0.06, 0, w * 0.12, w * 0.12, -80, 80, 4.4); p.arc(0, -h / 2 - w * 0.06, w * 0.12, w * 0.12, 190, 350, 4.4);
  }, 1, PIECE_TRAY), k);
};
/** THE STOPWATCH: a round cream face in a silver case + a crown button on top, the hand angle hand (rad); centre c, radius r */
const drawWatch = (p: Pen, c: P2, r: number, hand: number, click: number) => {
  local(p, c[0], c[1], 0.15, () => {
    p.poly(rrect(-r * 0.16, -r * 1.32 + click * r * 0.08, r * 0.16, -r * 0.98, r * 0.06), PS_PAL.watch, 3.6);
    p.ell(0, -r * 1.36 + click * r * 0.08, r * 0.22, r * 0.1, PS_PAL.watch, 3.4);
    p.ell(0, 0, r, r, PS_PAL.watch, 4.6);
    p.ell(0, 0, r * 0.8, r * 0.8, "#fff8ec", 3);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.stroke([[Math.sin(a) * r * 0.62, -Math.cos(a) * r * 0.62], [Math.sin(a) * r * 0.72, -Math.cos(a) * r * 0.72]], i % 3 ? 2 : 3.4, INK); }
    p.stroke([[0, 0], [Math.sin(hand) * r * 0.62, -Math.cos(hand) * r * 0.62]], 4, "#e0242a");
    p.dot(0, 0, r * 0.08, INK);
    p.ell(-r * 0.35, -r * 0.4, r * 0.2, r * 0.12, rgba(WHITE, 0.7), 0, 0, 360, -0.6);
  });
};

// ======================================================================================================================
// THE CREW + THE EDITOR (figure metres: world = fig x CREW_SC (x ED_K for the editor))
// ======================================================================================================================
const W2F = 1 / CREW_SC;
const CB_Y = 0.34 * W2F, CB_RX = 0.34 * W2F, CB_RY = 0.32 * W2F, CB_SH_Y = 0.36 * W2F, CB_SH_X = 0.25 * W2F, CB_ARM = 0.19 * W2F, CB_MIT = 0.055 * W2F;
const CB_EYE_Y = 0.5 * W2F, CB_MOUTH_Y = 0.4 * W2F;
/** (QA fix A1 / A2) the EDITOR's shoulders sit OUT at her body's sides + low (below her mouth line): her short arms come from her sides, never
 *  from her cheeks across her face */
const ED_SH_X = 0.31 * W2F, ED_SH_Y = 0.31 * W2F, ED_ARM = 0.17 * W2F;
/** the editor's size vs the crew (the desk top at her chest) */
export const ED_K = 1.55;
/** the crew's size vs CREW_SC (story CREW_H ~0.85 head top: the jigsaw hand-over point tossPt sits at their chest) */
export const CR_K = 1.3;
type CrewS = {
  ed: boolean; /** the card's size factor vs CREW_SC */ wk: number; pop: number; sq: number; sx: number; hop: number; lean: number;
  R: P2; L: P2; anR: number; anL: number; /** open-palm mittens (0 / 1) */ oR?: number; oL?: number;
  eyes: E2; m: "smile" | "grin" | "o" | "proud" | "sly" | "puff"; blush: number; fdx: number;
  piece?: { c: P2; k: number; kk: number }; mug?: { tilt: number; h: "R" | "L" }; watch?: { hand: number; click: number };
};
const crewT = (s: CrewS) => (x: number, y: number): P2 => {
  const sx = (1 + 0.4 * s.sq) * s.sx, sy = 1 - s.sq, q = mU(x * sx, y * sy + s.hop);
  const c = mU(0, 0), an = s.lean, dx = q[0] - c[0], dy = q[1] - c[1];
  const P: P2 = [c[0] + dx * Math.cos(an) - dy * Math.sin(an), c[1] + dx * Math.sin(an) + dy * Math.cos(an)];
  return [300 + (P[0] - 300) * s.pop, 975 + (P[1] - 975) * s.pop];
};
const drawCrew = (p: Pen, s: CrewS) => {
  if (s.pop < 0.02) return;
  const olS = p.ol; p.ol = 5;
  const T = crewT(s), col = s.ed ? PS_PAL.editor : PS_PAL.crew, dk = s.ed ? PS_PAL.editorDk : PS_PAL.crewDk, u = UM * s.pop;
  // little feet
  for (const sd of [-1, 1]) { const c = T(sd * 0.12 * W2F, 0.03 * W2F); p.ell(c[0], c[1], 0.075 * W2F * u, 0.04 * W2F * u, dk, 4.2); }
  // THE BODY
  const c = T(0, CB_Y), body = roundPts(c[0], c[1], CB_RX * u * (1 + 0.4 * s.sq) * Math.abs(s.sx), CB_RY * u * (1 - s.sq), s.lean);
  p.shadedFill(body, col, dk, LT, CB_RX * u, 0.4);
  p.clip(body, () => {
    // a soft tummy patch + the warm top rim
    const b0 = T(0, 0.2 * W2F);
    p.ell(b0[0], b0[1], 0.17 * W2F * u, 0.12 * W2F * u, rgba(WHITE, 0.16), 0);
    p.stroke(thru(T(-0.26 * W2F, 0.3 * W2F), T(-0.2 * W2F, 0.52 * W2F), T(-0.05 * W2F, 0.6 * W2F), 8), 8, rgba(WHITE, 0.28));
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE (eyes, glasses, cheeks, mouth)
  const fc = T(s.fdx * W2F, CB_EYE_Y), a = 0.1 * W2F * u;
  local(p, fc[0], fc[1], s.lean, () => {
    const es = (0.55 * a) / 26;
    for (const sd of [-1, 1]) p.ell(sd * 1.15 * a, 1.0 * a, 0.42 * a, 0.34 * a, rgba(PS_PAL.cheek, 0.35 + 0.3 * s.blush), 0);
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.8 * a, 0, 0, () => cuteEye(p, 0, 0, { ...s.eyes, sd, skin: col, iris: "#2a1a3a" }), es);
    if (s.ed) {
      // ROUND CLEAR GLASSES (thin rims, a bridge, a glint: the eyes stay readable behind them)
      for (const sd of [-1, 1]) { p.ell(sd * 0.8 * a, 0.02 * a, 0.68 * a, 0.68 * a, rgba("#e8f6ff", 0.16), 4.2); p.arc(sd * 0.8 * a - 0.2 * a, -0.2 * a, 0.42 * a, 0.42 * a, 200, 250, 3, rgba(WHITE, 0.85)); }
      p.stroke(thru([-0.14 * a, -0.06 * a], [0, -0.16 * a], [0.14 * a, -0.06 * a], 5), 4, INK);
    }
    const myy = (CB_EYE_Y - CB_MOUTH_Y) * UM * s.pop, mw = 0.5 * a;
    switch (s.m) {
      case "smile": p.stroke(thru([-mw, myy - 0.1 * a], [0, myy + 0.22 * a], [mw, myy - 0.1 * a], 10), 4.6, INK); break;
      case "proud": p.stroke(thru([-mw * 1.1, myy - 0.14 * a], [0, myy + 0.3 * a], [mw * 1.1, myy - 0.14 * a], 10), 5, INK); for (const sd of [-1, 1]) p.arc(sd * mw * 1.2, myy - 0.14 * a, 0.08 * a, 0.1 * a, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
      case "sly": p.stroke(thru([-mw * 0.9, myy + 0.02 * a], [0.1 * a, myy + 0.16 * a], [mw * 1.1, myy - 0.2 * a], 10), 5, INK); p.arc(mw * 1.2, myy - 0.2 * a, 0.08 * a, 0.1 * a, 270, 450, 3); break;
      case "o": p.ell(0, myy + 0.05 * a, 0.13 * a, 0.16 * a, "#5a1e2a", 3.6); break;
      case "puff": p.ell(0, myy + 0.05 * a, 0.16 * a, 0.1 * a, "#5a1e2a", 3.6); break;
      case "grin": {
        const m = [...thru([-mw, myy - 0.1 * a], [0, myy - 0.04 * a], [mw, myy - 0.1 * a], 10), ...thru([mw, myy - 0.1 * a], [0, myy + 0.42 * a], [-mw, myy - 0.1 * a], 12)];
        p.poly(m, "#5a1e2a", 0); p.clip(m, () => p.poly(rrect(-mw, myy - 0.2 * a, mw, myy + 0.03 * a, 2), WHITE, 0)); p.poly(m, null, 4.2); break;
      }
    }
  }, 1);
  // THE CAP (a yellow dome + a short front brim) + THE HEADSET (a band over the cap, a round ear cup on the screen-right side, a tiny mic bud)
  const ht = T(0.0, CB_Y + CB_RY - 0.04 * W2F), hs = s.ed ? 1.25 : 1;
  local(p, ht[0], ht[1], s.lean, () => {
    const w = 0.15 * W2F * u, h = 0.09 * W2F * u;
    p.poly(thru([-w, 0], [0, -h * 1.9], [w, 0], 16), PS_PAL.cap, 4.4);
    p.clip(thru([-w, 0], [0, -h * 1.9], [w, 0], 16), () => { p.ell(-w * 0.4, -h * 0.7, w * 0.2, h * 0.3, rgba(WHITE, 0.55), 0); p.stroke([[0, -h * 1.5], [0, 0]], 2.4, rgba(PS_PAL.capDk, 0.8)); });
    p.dot(0, -h * 1.0 - 2, w * 0.08, PS_PAL.capDk);
    p.poly(thru([-w * 0.95, -h * 0.05], [0, h * 0.55], [w * 0.95, -h * 0.05], 12).concat(thru([w * 0.9, h * 0.05], [0, h * 0.25], [-w * 0.9, h * 0.05], 10)), PS_PAL.capDk, 4);
  });
  {
    // the headset band arcs over the top of the cap from ear cup to ear cup
    const eR = T(-(CB_RX - 0.02 * W2F), CB_EYE_Y + 0.02 * W2F), eL = T(CB_RX - 0.02 * W2F, CB_EYE_Y + 0.02 * W2F), top = T(0, CB_Y + CB_RY + 0.03 * W2F);
    const band = thru(eR, top, eL, 18);
    p.stroke(band, 0.03 * W2F * u * hs + 9, INK); p.stroke(band, 0.03 * W2F * u * hs, PS_PAL.headset);
    for (const [e, sd] of [[eR, -1], [eL, 1]] as [P2, number][]) {
      p.ell(e[0], e[1], 0.06 * W2F * u * hs, 0.075 * W2F * u * hs, PS_PAL.headset, 4.4);
      p.ell(e[0] - sd * 0.012 * W2F * u, e[1], 0.035 * W2F * u * hs, 0.05 * W2F * u * hs, PS_PAL.headsetPad, 3);
    }
    // the MIC: a SHORT stub from the screen-right ear cup toward the mouth + a round bud (never a wire)
    const m0: P2 = [eL[0] - 0.03 * W2F * u, eL[1] + 0.05 * W2F * u], m1 = T(CB_RX * 0.55, CB_MOUTH_Y - 0.01 * W2F);
    // (QA fix B10) a thin DARK boom + a dark round bud at the cheek (never an orange stub at the mouth)
    const m2 = lerpP(m0, m1, 0.6);
    p.stroke([m0, m2], 0.01 * W2F * u + 5, INK); p.stroke([m0, m2], 0.01 * W2F * u, PS_PAL.headset);
    p.ell(m2[0], m2[1], 0.026 * W2F * u * hs, 0.026 * W2F * u * hs, INK, 3.6);
    p.ell(m2[0] - 0.008 * W2F * u, m2[1] - 0.008 * W2F * u, 0.008 * W2F * u, 0.008 * W2F * u, rgba(WHITE, 0.5), 0);
  }
  // THE ARMS (short nub sleeves in the body colour) + the held things + MITTENS
  const shX = s.ed ? ED_SH_X : CB_SH_X, shY = s.ed ? ED_SH_Y : CB_SH_Y;
  const shR = T(-shX, shY), shL = T(shX, shY), w = 0.095 * W2F * u;
  stubArm(p, shR, s.R, w, col, dk, 0.5);
  stubArm(p, shL, s.L, w, col, dk, -0.5);
  if (s.mug) drawMug(p, s.mug.h === "L" ? s.L : s.R, s.mug.h === "L" ? 1 : -1, 0.1 * W2F * u, s.mug.tilt * (s.mug.h === "L" ? 1 : -1));
  if (s.watch) drawWatch(p, [s.R[0] + 0.01 * W2F * u, s.R[1] - 0.075 * W2F * u], 0.06 * W2F * u, s.watch.hand, s.watch.click);
  if (s.piece) drawPiece(p, s.piece.c, (PIC_W / 3.2) * W2F * UM / s.wk, s.piece.k, s.piece.kk, -0.05);
  mitten(p, s.R, CB_MIT * u, s.anR, col, 1, s.oR ?? 0);
  mitten(p, s.L, CB_MIT * u, s.anL, col, -1, s.oL ?? 0);
  p.ol = olS;
};
const blank = (ed: boolean, pop = 1): CrewS => ({ ed, wk: ed ? ED_K : CR_K, pop, sq: 0, sx: 1, hop: 0, lean: 0, R: [0, 0], L: [0, 0], anR: 0.4, anL: -0.4, eyes: { lid: 0, bot: 0.1, look: [0, 0] }, m: "smile", blush: 0.3, fdx: 0 });

// ---------------- THE CREW's PLANS ----------------
type CPlan = { s: CrewS; K: Card };
const CW: CrewWho[] = ["c0", "c1", "c2"];
/** which side the PICTURE TABLE is on for each worker (+1 screen-right) */
const TABLE_SIDE: Record<CrewWho, number> = { c0: 1, c1: -1, c2: 0 };
const crewPlan = (id: number, t: number, C: V3, who: CrewWho): CPlan => {
  const f = t * FPS, i = CW.indexOf(who), Cr = crewAt(id, t), K = cardOf(crewSoles(id, who), BEAN_SC * CREW_SC * CR_K, C);
  const br = cycSin(f, 2, 0.21 * i);
  const s = blank(false, id === 2 ? Cr.pop[i] : 1);
  s.sq = 0.03 * br; s.eyes = { lid: crewBlinkAt(t), bot: 0.1, look: [0, 0] };
  if (s.pop > 0 && s.pop < 1.1) s.sq += 0.12 * Math.max(0, s.pop - 1) * 8 - 0.1 * (1 - Math.min(1, s.pop));
  const T = () => crewT(s), Lr = CB_ARM * UM * s.pop;
  const side = TABLE_SIDE[who], outer: "R" | "L" = side > 0 ? "R" : "L", os = outer === "L" ? 1 : -1;
  const rest = (h: "R" | "L"): P2 => T()(h === "L" ? 0.33 * W2F : -0.33 * W2F, 0.26 * W2F);
  s.R = rest("R"); s.L = rest("L");
  const setH = (h: "R" | "L", P: P2, an?: number) => { if (h === "L") { s.L = P; if (an !== undefined) s.anL = an; } else { s.R = P; if (an !== undefined) s.anR = an; } };
  const getH = (h: "R" | "L") => (h === "L" ? s.L : s.R);
  if (id === 2) {
    // eyes on the work: toward the picture (screen-right for c0, left for c1, down for c2)
    const work = Math.max(Cr.hurry, Cr.proud);
    s.eyes = { ...s.eyes, look: [0.55 * side * work, 0.35 * work] };
    // ---- HURRY: the busy bounce + THE PIECES (held at chest height at tossPt(k), tossed ON pieceAt.fly > 0) ----
    if (Cr.hurry > 0.001) s.hop = 0.025 * W2F * Math.abs(Math.sin((f - 213) * 0.5)) * Cr.hurry;
    for (let k = 0; k < PIECES.length; k++) {
      if (pieceWho(k) !== who) continue;
      const Tf = PIECES[k] - 6, hold = k1(f, [[Tf - 7, 0], [Tf - 4, 1]]), thru2 = f >= Tf ? k1(f, [[Tf, 1], [Tf + 4, 0]]) : 0;
      if (f >= Tf - 7 && f < Tf) {
        const q = worldU(K, tossPt(k), C), hw = (PIC_W / 3.2) * 0.55 * UM * W2F / CR_K;
        s.piece = { c: q, k: hold, kk: k };
        const up = T()(0, 0.26 * W2F);
        setH("R", lerpP(rest("R"), [q[0] - hw, q[1] + 0.02 * UM], hold), lerp(0.4, 1.35, hold));
        setH("L", lerpP(rest("L"), [q[0] + hw, q[1] + 0.02 * UM], hold), lerp(-0.4, -1.35, hold));
        s.m = "o"; s.eyes = { ...s.eyes, look: [0.3 * side, 0.4] }; void up;
      } else if (thru2 > 0.001) {
        // the follow-through: both open mittens push toward the table (chest height), then back
        const q = worldU(K, tossPt(k), C), d = 0.07 * UM * (side || 0) ;
        setH("R", lerpP(getH("R"), [q[0] - 0.06 * UM + d, q[1] - 0.04 * UM], thru2), lerp(0.4, 0.2 + 0.5 * side, thru2));
        setH("L", lerpP(getH("L"), [q[0] + 0.06 * UM + d, q[1] - 0.04 * UM], thru2), lerp(-0.4, -0.2 + 0.5 * side, thru2));
        s.m = "grin";
      }
    }
    // ---- HELLO (the outer mitten up at shoulder height, rocking) ----
    if (Cr.hello > 0.001) {
      // (QA fix A4) a SHORT bent arm out to the side, an OPEN palm (four fanned fingers, no thumb) at shoulder height, splayed outward
      // (>= 0.9 rad from vertical), rocking gently: never an upright tube
      const wv = Math.sin(((f - 206) / 4) * Math.PI) * 0.2, up = T()(os * 0.46 * W2F, 0.42 * W2F);
      setH(outer, lerpP(getH(outer), up, Cr.hello), os * (1.05 + wv) * Cr.hello + (outer === "L" ? s.anL : s.anR) * (1 - Cr.hello));
      if (Cr.hello > 0.3) { if (outer === "L") s.oL = 1; else s.oR = 1; }
      s.m = "grin"; s.eyes = { ...s.eyes, bot: 0.3 * Cr.hello, look: [0, 0] };
    }
    // ---- PROUD: the table-side open mitten presents the picture at chest height ----
    if (Cr.proud > 0.001) {
      const inner: "R" | "L" = side >= 0 ? "L" : "R", is = inner === "L" ? 1 : -1;
      setH(inner, lerpP(getH(inner), T()(is * 0.42 * W2F, 0.36 * W2F), Cr.proud), lerp(inner === "L" ? s.anL : s.anR, is * 1.0, Cr.proud));
      s.m = "proud"; s.eyes = { ...s.eyes, bot: 0.35 * Cr.proud }; s.blush = 0.3 + 0.4 * Cr.proud;
    }
    // ---- THE MUG (266-300): in the outer mitten at chest height; ONE sip from below each (staggered), eyes shut happy ----
    if (Cr.mug > 0.001) {
      const sipF = 276 + 7 * i, sip = lidEnv(f, sipF, 4, 4, 4), mo = T()(0.02 * W2F, CB_MOUTH_Y - 0.02 * W2F), base = lerpP(rest(outer), T()(os * 0.3 * W2F, 0.3 * W2F), Cr.mug);
      setH(outer, lerpP(base, [mo[0] + os * 0.08 * W2F * UM, mo[1] + 0.07 * W2F * UM], sip), os * (-0.4 + 0.3 * sip));
      s.mug = { tilt: -0.35 * sip, h: outer };
      s.m = "smile"; s.eyes = { ...s.eyes, look: [0.3 * side, 0.2] };
      if (sip > 0.2) s.eyes = { ...s.eyes, lid: Math.max(s.eyes.lid, 0.9 * sip) };
      if (s.mug && Cr.mug < 0.3) { /* the mug scales in with the hand rising (drawn at full size: it comes up from below the frame of the body) */ }
    }
  } else {
    // ---- shot 3 "c0" by the belt: eyes follow the cans (toward the hatch, then the end stop), THE CHEER ----
    const lk = Cr.look, ph = k1(f, [[404, -0.8], [452, 0.7]]);
    s.eyes = { ...s.eyes, look: [ph * lk, 0.2 * lk] }; s.fdx = 0.04 * ph * lk;
    s.m = lk > 0.3 && f > 440 && f < 452 ? "o" : "smile";
    if (Cr.cheer > 0.001) {
      const wv = 0.03 * W2F * Math.sin(((f - 452) / 5) * Math.PI);
      s.hop = 0.05 * W2F * Cr.cheer * Math.abs(Math.sin(((f - 452) / 10) * Math.PI));
      // (QA fix A4) the cheer: short bent arms, OPEN palms splayed out to the sides at shoulder height (a jazz-hands V), never straight up
      s.R = lerpP(s.R, T()(-0.46 * W2F, 0.42 * W2F + wv), Cr.cheer); s.L = lerpP(s.L, T()(0.46 * W2F, 0.42 * W2F - wv), Cr.cheer);
      s.anR = lerp(s.anR, -1.05, Cr.cheer); s.anL = lerp(s.anL, 1.05, Cr.cheer); if (Cr.cheer > 0.3) { s.oR = 1; s.oL = 1; } s.m = "grin"; s.eyes = { ...s.eyes, bot: 0.4 * Cr.cheer }; s.blush = 0.7;
    }
  }
  // clamp both mittens (never a stretched arm)
  const TT = T();
  s.R = reach(TT(-CB_SH_X, CB_SH_Y), s.R, Lr); s.L = reach(TT(CB_SH_X, CB_SH_Y), s.L, Lr);
  return { s, K };
};

// ---------------- THE EDITOR's PLAN ----------------
/** her rolling-chair SCOOT toward the clock for the cover slide (world metres along -z = screen-right in C3desk) */
export const ED_SCOOT = 0.22;
/** (QA fix A2) she sits a little HIGHER on her rolling chair (world m): her shoulders clear the PLAY dome's top, so the press comes DOWN onto it
 *  below her chin (the desk still hides everything below her chest) */
export const ED_LIFT = 0.13;
const edSoles = (f: number): V3 => { const O = editorSoles(), sc = ED_SCOOT * k1(f, [[350, 0], [357, 1], [372, 1], [380, 0]]); return [O[0], O[1] + ED_LIFT, O[2] - sc]; };
const edPlan = (id: number, t: number, C: V3): CPlan => {
  const f = t * FPS, Ed = editorAt(id, t), K = cardOf(edSoles(f), BEAN_SC * CREW_SC * ED_K, C);
  const br = cycSin(f, 1, 0.4);
  const s = blank(true);
  s.eyes = { lid: editorBlinkAt(t), bot: 0.12, look: [0, 0] };
  // the swivel: before 303 turned to her monitor (eyes up + away, the body narrow), a little spin-squash to the lens
  const sw = Ed.swivel;
  s.sx = lerp(0.82, 1, sw) + 0.06 * Math.sin(sw * Math.PI); s.sq = 0.025 * br;
  s.eyes = { ...s.eyes, look: [lerp(-0.7, 0, sw), lerp(-0.6, 0, sw)] }; s.fdx = lerp(-0.08, 0, sw);
  const T = () => crewT(s), Lr = ED_ARM * UM;   // (QA fix A1) arms clamped SHORT (was CB_ARM x1.25)
  // the units here are the editor's card (ED_K bigger): mU() metres are figure metres x ED_K
  const restR = (): P2 => T()(-0.42 * W2F, 0.27 * W2F), restL = (): P2 => T()(0.42 * W2F, 0.27 * W2F);
  s.R = restR(); s.L = restL(); s.anR = 0.5; s.anL = -0.5;
  s.m = sw < 0.5 ? "o" : "smile";
  // SLY: a sly closed grin + side-eyes to the lens
  // (QA fix B9) a SIDE-GLANCE with ROUND eyes (never half-lidded: the lower lid capped at 0.1)
  if (Ed.sly > 0.01) { s.m = "sly"; s.eyes = { ...s.eyes, look: [lerp(0, 0.6, Ed.sly), lerp(0, -0.1, Ed.sly)], bot: 0.08 * Ed.sly }; s.blush = 0.5; }
  // COVER: her LEFT open mitten ON the cover's edge (screen-right), pushing it across at chest height
  if (Ed.cover > 0.001) {
    const q = worldU(K, clockBodyAt(t).coverEdge, C);
    s.L = lerpP(s.L, [q[0] + CB_MIT * UM * 0.7, q[1]], Ed.cover); s.anL = lerp(s.anL, -1.45, Ed.cover);
    s.lean = 0.1 * Ed.cover; s.eyes = { ...s.eyes, look: [lerp(s.eyes.look![0], 0.6, Ed.cover), 0.25 * Ed.cover] };
  }
  // PRESENT: innocent open mittens at chest height ("what delay?"), eyes to the lens, the sly grin kept
  if (Ed.present > 0.001) {
    const wv = 0.01 * W2F * Math.sin(((f - 371) / 6) * Math.PI);
    s.R = lerpP(s.R, T()(-0.42 * W2F, 0.4 * W2F + wv), Ed.present); s.L = lerpP(s.L, T()(0.42 * W2F, 0.4 * W2F - wv), Ed.present);
    s.anR = lerp(s.anR, -0.9, Ed.present); s.anL = lerp(s.anL, 0.9, Ed.present); if (Ed.present > 0.3) { s.oR = 1; s.oL = 1; } s.eyes = { ...s.eyes, look: [0.15, 0], bot: 0.12 };
    s.lean = -0.04 * Ed.present;
  }
  // WATCH + TAP: THE STOPWATCH up at chest height in her RIGHT mitten, glancing at it; the impatient tap bob on the beat
  if (Ed.watch > 0.001) {
    // (QA fix A2) the watch is held OUT at her side at CHEST height (below the chin, beside the body), never in front of her face
    const wt = T()(-0.41 * W2F, 0.34 * W2F);
    s.R = lerpP(s.R, wt, Ed.watch); s.anR = lerp(s.anR, -0.25, Ed.watch);
    s.L = lerpP(s.L, T()(0.42 * W2F, 0.3 * W2F), Ed.watch); s.anL = lerp(s.anL, 0.5, Ed.watch);
    const tick = Math.floor(Math.max(0, f - 404) / (FPS / 6));
    s.watch = { hand: tick * 0.35, click: k1(f, [[451, 0], [452, 1], [455, 0]]) };
    const glance = (Math.floor((f - 404) / 12) % 2 === 0 ? 1 : 0) * (f < 452 ? 1 : 0);
    s.eyes = { ...s.eyes, look: glance ? [-0.55, 0.45] : [0.5, 0.1], bot: 0.25 };
    s.m = "puff"; s.hop = 0.012 * W2F * Ed.tap * (f < 452 ? 1 : 0) * (1 - beatPh(f) * 0);
    s.lean = 0.03 * (Ed.tap ? 1 : -1) * Ed.watch * (f < 452 ? 1 : 0);
  }
  // RELIEF: a relieved puff, eyes shut happy, the watch clicked
  if (Ed.relief > 0.001) { s.sq -= 0.06 * Ed.relief; s.eyes = { ...s.eyes, lid: Math.max(s.eyes.lid, 0.92 * Ed.relief) }; s.m = "proud"; s.blush = 0.6; }
  // PRESS: her RIGHT mitten comes DOWN flat onto THE PLAY DOME's top ON 479 (from above, chest height)
  const pr = k1(f, [[470, 0], [476, 1], [484, 1], [490, 0]]);
  if (pr > 0.001) {
    const top = worldU(K, playBodyAt(id, t).top, C), lift = (1 - k1(f, [[476, 0], [479, 1], [482, 1], [486, 0.6]])) * 0.12 * UM;
    s.R = lerpP(s.R, [top[0], top[1] - CB_MIT * UM * 0.55 - lift], pr); s.anR = lerp(s.anR, -1.55, pr);
    s.eyes = { ...s.eyes, look: [-0.5, 0.5] }; s.m = f >= 479 ? "grin" : "o"; s.lean = -0.06 * pr;
  }
  // TA-DA: a proud open-mitten ta-da at chest / shoulder height
  if (Ed.tada > 0.001) {
    // (QA fix A1) THE TA-DA: SHORT bent arms out to the sides, OPEN palms (four fanned fingers, no thumb) at SHOULDER height, splayed outward
    // (a jazz-hands V, ~1.15 rad from vertical): never long upright tubes
    s.R = lerpP(s.R, T()(-0.42 * W2F, 0.43 * W2F), Ed.tada); s.L = lerpP(s.L, T()(0.42 * W2F, 0.43 * W2F), Ed.tada);
    s.anR = lerp(s.anR, -1.15, Ed.tada); s.anL = lerp(s.anL, 1.15, Ed.tada); if (Ed.tada > 0.3) { s.oR = 1; s.oL = 1; } s.m = "grin"; s.eyes = { ...s.eyes, look: [0, 0], bot: 0.4 * Ed.tada }; s.blush = 0.7;
    s.hop = 0.02 * W2F * Ed.tada * Math.abs(Math.sin(((f - 510) / 10) * Math.PI));
  }
  const TT = T();
  s.R = reach(TT(-ED_SH_X, ED_SH_Y), s.R, Lr); s.L = reach(TT(ED_SH_X, ED_SH_Y), s.L, Lr);
  return { s, K };
};

// ======================================================================================================================
// CONTRACTS + the cards
// ======================================================================================================================
export type PsWho = "pal" | CrewWho | "ed";
const camC = (id: number, t: number): V3 => camOf(id, F(t)).C;
/** the head (or face) centre (world) of a supporting character (PAL: his head; the crew + the editor: their eye line) */
export const psCharHead = (id: number, t: number, who: PsWho | string): V3 => {
  if (who === "pal") { const P = palPlan(4, t, camC(4, t)); return unitW(P.K, P.hc); }
  if (who === "ed") { const O = edSoles(t * FPS); return at(O, 0, CB_EYE_Y * CREW_SC * ED_K, 0.02); }
  return at(crewSoles(id, who as CrewWho), 0, CB_EYE_Y * CREW_SC * CR_K, 0.02);
};
/** a supporting character's hand (world, the palm / mitten centre; on its card). side R = its RIGHT (screen-left), L = its LEFT */
export const psHandAt = (id: number, t: number, who: PsWho | string, side: "R" | "L" = "R"): V3 => {
  const C = camC(id, t);
  if (who === "pal") { const P = palPlan(4, t, C); return unitW(P.K, palmOf(side === "R" ? P.s.armR : P.s.armL)); }
  const P = who === "ed" ? (id === 3 ? edPlan(id, t, C) : null) : (id === 2 || (id === 3 && who === "c0")) ? crewPlan(id, t, C, who as CrewWho) : null;
  if (!P) return psCharHead(id, t, who);
  return unitW(P.K, side === "R" ? P.s.R : P.s.L);
};
const CREW_BB: BB = [mU(-0.75 * W2F, 0)[0], mU(0, 1.25 * W2F)[1], mU(0.75 * W2F, 0)[0], mU(0, -0.02)[1]];

/** every supporting character's cards */
export const psChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  if (id === 4) {
    const Pl = palPlan(id, t, C);
    windowed(P, B, `pal|${fkey(Pl.s)}`, Pl.K, Pl.bb, (p) => psPal(p, Pl.s), { shadow: false, cap: 1400 });
  }
  if (id === 2) {
    for (const who of CW) {
      const Pl = crewPlan(id, t, C, who);
      if (Pl.s.pop < 0.02) continue;
      windowed(P, B, `${who}|${fkey(Pl.s)}`, Pl.K, CREW_BB, (p) => drawCrew(p, Pl.s), { shadow: true, cap: 1100 });
    }
  }
  if (id === 3) {
    const Pe = edPlan(id, t, C);
    windowed(P, B, `ed|${fkey(Pe.s)}`, Pe.K, CREW_BB, (p) => drawCrew(p, Pe.s), { shadow: false, cap: 1400 });
    const Pc = crewPlan(id, t, C, "c0");
    windowed(P, B, `c0b|${fkey(Pc.s)}`, Pc.K, CREW_BB, (p) => drawCrew(p, Pc.s), { shadow: true, cap: 1100 });
  }
};
void mul;
