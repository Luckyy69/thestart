// OWNER: cast (agent c). BEAN for "Human Ruler": ONE figure drawing (rlBean) in BEAN card units at the BODY CONTRACT sizes, built on the
// ONE limb renderer (cast_rl_limb). The same striped tee, joggers, blue sneakers, red nose, messy hair and face (cast_nb nbHead / cast_bsb
// yawHead, drawn at HEAD_K so the head radius is BEAN_HEAD_R) in every shot. Extras drawn ON his card (they can never drift off him):
//   the RULER BANDS (yellow tape strips with ink cm ticks + numbers every 10, hugging the raised arm shoulder -> fingertip and the kicked leg
//   hip -> toe, a travelling glint), the red TAPE CASE in his fist, the CHEST GLOW under the tee (pulsing on the heartbeat), THE PEEK
//   WINDOW (a brass porthole irising open in the tee: the warm room + the small beating heart inside), the meme's glistening eyes + flush,
//   the FOLLOW sign (its own card: cast.ts).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { P2, rgba, local, thru, mixP, rrect, WHITE, cl01, lerp, glow, letter, alpha } from "./cast_kit";
import { SKIN_B, TEE, JOG, JOG_DK, B_A, torso, STRIPE } from "./cast_bean";
import { nbHead, NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { yawHead } from "./cast_bsb";
import { RL_PAL, SPAN_M, TIPTOE_DY, HIP_Y, CHEST_WIN_D, HEART_D } from "./story";
import { UM, mU, ArmS, LegS, rlArm, rlLeg, rlSock, INK_W, ARM_W, handPt, LEG_W, rlShoe, SHOE_DY } from "./cast_rl_limb";
import { heartChar } from "./cast_rl_heart";
import { NoseSpec, tnNoses } from "./cast_tn_head";
import { oneNoseSign, placard } from "./cast_tn_props";

// ---------------- the body contract in units ----------------
/** the hair top (the cowlick tips) standing = SPAN_M - TIPTOE_DY: the "almost exactly" 1 cm gap under the square's top, closed on tiptoe */
export const HAIR_TOP_M = SPAN_M - TIPTOE_DY;
/** the head: radius BEAN_HEAD_R (0.22 m) = B_A * HEAD_K units; the cowlick tips sit 1.32 radii above the head centre */
export const HEAD_R_U = 0.22 * UM, HEAD_K = HEAD_R_U / B_A;
export const HEAD_Y_M = HAIR_TOP_M - 1.32 * 0.22;
/** standing landmarks (units) */
export const PELVIS0 = mU(0, HIP_Y), HEAD0 = mU(0, HEAD_Y_M), TORSO0 = mU(0, 0.8);
export const TORSO_RX = 0.19 * UM, TORSO_RY = 0.255 * UM;
export const WIN_R = (CHEST_WIN_D / 2) * UM, HEART_U = HEART_D * UM;
/** THE PEEK WINDOW ring spec (shared with sets' porthole: same proportions + rivet count): inner radius / outer, rivet ring, rivets */
/** the drawn peek window = sets_chest PORT_STYLE (inner 0.36 / 0.5, rivet radius 0.43 / 0.5, 12 rivets): one ring across THE PORTAL */
export const WIN_RING = { inner: 0.72, rivetR: 0.86, rivets: 12, bevel: 0.79 };

export const rotP = (q: P2, c: P2, a: number): P2 => { const x = q[0] - c[0], y = q[1] - c[1], co = Math.cos(a), si = Math.sin(a); return [c[0] + x * co - y * si, c[1] + x * si + y * co]; };

export type Layer = "back" | "front" | "top";
export type Bands = { arm: number; leg: number; shine: number };
export type RlBeanS = {
  light: number; ph: number;
  /** the pelvis (units) + the upper body's lean about it (rad, + = clockwise on screen: the top goes screen-right) */
  pelvis: P2; lean: number;
  legR: LegS; legL: LegS;
  armR: ArmS; armL: ArmS; layerR: Layer; layerL: Layer;
  head: NbHeadS; headYaw: number; headTilt: number; headDy?: number;
  /** (Mirror Eyes) the head's draw scale (1; the hook's lean toward the lens draws it a touch bigger) */
  headS?: number;
  /** (Earworm) the head's VERTICAL squash / stretch (1 = none: the chew's bouncy jaw stretches it, THE CHOMP squashes it) */
  headSY?: number;
  /** the chest: glow 0..1 (+ beat 0..1 its pulse), window 0..1 (irising open) + the small heart's beat, winC its centre (units) */
  glow: number; beat: number; window: number; winC: P2;
  /** the small heart's opacity inside the peek window (1; fades for THE PORTAL) */
  winHeart?: number;
  bands?: Bands;
  /** the meme's glistening eyes 0..1 + the soap-opera flush 0..1; strain 0..1 (cheeks puffed, pink) */
  glisten?: number; flush?: number; strain?: number;
  /** the tape case clipped on his left hip (0..1 visible) when it is not in his hand */
  beltCase?: number;
  /** (QA fix A3) the workbench SOCK drawn ON his card right after the legs: its cuff sits OVER the jogger hem, the whole profile reads */
  sock?: { heel: P2; toe: P2; wiggle: number; squash: number };
  /** (Two Noses) the noses (drawn by cast_tn_head in the head frame), a prop between the torso and the arms (the placard), a sign held in
   *  the LEFT fist (drawn right before that arm, in its layer) */
  noses?: NoseSpec; mid?: Prop; preL?: Prop;
  /** (Mirror Eyes) drawn right after the head, under the "top" arm layer (the toothpaste foam at his mouth) */
  overHead?: Prop;
  /** (Floating Arm) SEATED: the thighs come toward the lens (short, sloping down to round knee caps), the shins down to the soles */
  seat?: boolean;
  /** (Foot Six) the legs are drawn by the caller (cast_sx_legs: the 3D-solved seated legs + socks, in the `mid` layer over the tee hem) */
  legsOff?: boolean;
};
export type Prop =
  | { kind: "placard"; c: P2; w: number; h: number }
  | { kind: "one"; c: P2; grip: P2; k: number }
  | { kind: "follow"; c: P2; grip: P2; k: number; rot?: number }
  /** (channel-safety) a prop drawn by the caller (the meme's electric guitar); its state must be in the card's extraKey */
  | { kind: "draw"; draw: (p: Pen) => void };
export const drawProp = (p: Pen, P?: Prop) => {
  if (!P) return;
  if (P.kind === "placard") placard(p, P.c, P.w, P.h);
  else if (P.kind === "one") oneNoseSign(p, P.c, P.grip, UM, P.k);
  else if (P.kind === "draw") P.draw(p);
  else followSignRl(p, P.c, P.grip, P.k, P.rot ?? 0);
};
/** the body anchor points for a pose (units): shoulders, head centre, torso centre (after the lean) */
export const bodyPts = (pelvis: P2, lean: number) => {
  const d: P2 = [pelvis[0] - PELVIS0[0], pelvis[1] - PELVIS0[1]], mv = (q: P2): P2 => rotP([q[0] + d[0], q[1] + d[1]], pelvis, lean);
  return { shR: mv(mU(-0.155, 1.02)), shL: mv(mU(0.155, 1.02)), head: mv(HEAD0), torso: mv(TORSO0), neck: mv(mU(0, 1.07)) };
};

// ---------------- THE RULER BANDS ----------------
/** (QA fix B8/B11) a yellow tape strip lying on polyline pts between path lengths a (its FREE end: the brass hook tab, the tape's zero)
 *  and b (toward the case); ink ticks every cm + numbers every 10 cm counted FROM THE HOOK END (they slide with the tape as it reels
 *  in / out); a glint at `shine` (0..1 along the visible strip, -1 none). W = the strip width (units). */
export const rulerTape = (p: Pen, pts: P2[], a: number, b: number, shine: number, W = 0.05 * UM) => {
  if (pts.length < 2) return;
  const seg: number[] = [0];
  for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const Ltot = seg[seg.length - 1], A = Math.max(0, Math.min(Ltot, a)), Bn = Math.max(A, Math.min(Ltot, b));
  if (Bn - A < 2) return;
  const at = (s: number): { P: P2; d: P2 } => {
    let i = 1;
    while (i < pts.length - 1 && s > seg[i]) i++;
    const p0 = pts[i - 1], p1 = pts[i], u = (s - seg[i - 1]) / Math.max(1e-6, seg[i] - seg[i - 1]), dl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1;
    return { P: [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u], d: [(p1[0] - p0[0]) / dl, (p1[1] - p0[1]) / dl] };
  };
  const vis: P2[] = [at(A).P];
  for (let i = 0; i < pts.length; i++) if (seg[i] > A && seg[i] < Bn) vis.push(pts[i]);
  vis.push(at(Bn).P);
  const g = p.g;
  g.lineCap = "butt"; g.lineJoin = "round";
  p.stroke(vis, W + 2 * INK_W, INK); p.stroke(vis, W, RL_PAL.tape);
  p.stroke(vis, W * 0.22, rgba(RL_PAL.tapeHi, 0.7));
  // the ticks: 1 cm short, 5 cm mid, 10 cm long + the number (counted from the hook end)
  const cm = 0.01 * UM;
  for (let n = 1; A + n * cm < Bn - 1; n++) {
    const { P, d } = at(A + n * cm), nn: P2 = [-d[1], d[0]], len = n % 10 === 0 ? 0.62 : n % 5 === 0 ? 0.42 : 0.26;
    p.stroke([[P[0] + nn[0] * W * 0.5, P[1] + nn[1] * W * 0.5], [P[0] + nn[0] * W * (0.5 - len), P[1] + nn[1] * W * (0.5 - len)]], n % 10 === 0 ? 2.2 : 1.5, RL_PAL.tick);
    if (n % 10 === 0 && A + n * cm < Bn - 6) {
      let an = Math.atan2(d[1], d[0]);
      if (Math.cos(an) < -0.01) an += Math.PI; // numbers always read left-to-right / upright
      local(p, P[0] - nn[0] * W * 0.18, P[1] - nn[1] * W * 0.18, an, () => {
        g.font = `900 ${Math.round(W * 0.56)}px 'DejaVu Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = RL_PAL.tick;
        g.fillText(String(n), 0, 0);
      });
    }
  }
  // the hook tab at the free end
  const E = at(A);
  local(p, E.P[0], E.P[1], Math.atan2(E.d[1], E.d[0]) + Math.PI, () => p.poly(rrect(-2, -W * 0.62, 5, W * 0.62, 2), RL_PAL.brass, 3));
  // the travelling glint (a soft white diagonal sheen)
  if (shine >= 0 && shine <= 1) {
    const { P, d } = at(A + shine * (Bn - A)), nn: P2 = [-d[1], d[0]];
    for (const [o, w, al] of [[0, 10, 0.95], [-9, 5, 0.6]] as [number, number, number][]) p.stroke([[P[0] + d[0] * o + nn[0] * W * 0.5 + d[0] * 6, P[1] + d[1] * o + nn[1] * W * 0.5 + d[1] * 6], [P[0] + d[0] * o - nn[0] * W * 0.5 - d[0] * 6, P[1] + d[1] * o - nn[1] * W * 0.5 - d[1] * 6]], w, rgba(WHITE, al));
  }
};
/** a band that reels into the case: `body` = the limb part (free end first), then the run to the case mouth; k 1 = the whole limb part
 *  covered, 0 = all inside the case. The free end slides along the path; the case end reaches the case mouth in the first third. */
const reelBand = (p: Pen, body: P2[], mouth: P2, k: number, shine: number, W: number) => {
  if (k <= 0.002) return;
  const pts = [...body, mouth];
  let Lb = 0, Lt = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); Lt += l; if (i < body.length) Lb += l; }
  const u = 1 - cl01(k);
  rulerTape(p, pts, u * Lt, Lb + (Lt - Lb) * cl01(u * 3), shine, W);
};
/** the case mouth (hand-local -> card units) for a fist holding tapeCase(p, ts = +1) */
const caseMouth = (A: ArmS): P2 => handPt(A, [-12 - 0.085 * UM * 0.5 - 6, -20 + 0.08 * UM * 0.3]);

// ---------------- THE TAPE CASE (held in a fist: hand-local, wrist at 0,0, fingers toward -y) ----------------
export const tapeCase = (p: Pen, ts: number, tab = 1) => {
  local(p, -ts * 12, -20, 0, () => {
    const w = 0.085 * UM, h = 0.08 * UM;
    p.poly(rrect(-w / 2 + 4, -h / 2 + 5, w / 2 + 4, h / 2 + 5, 14, 6), RL_PAL.tapeCaseDk, INK_W);
    p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, 14, 6), RL_PAL.tapeCase, INK_W);
    p.clip(rrect(-w / 2, -h / 2, w / 2, h / 2, 14, 6), () => { glow(p, -w * 0.2, -h * 0.25, w * 0.45, "#ff8a7a", 0.6); p.ell(w * 0.1, h * 0.1, w * 0.26, w * 0.26, rgba(RL_PAL.tapeCaseDk, 0.6), 0); });
    p.ell(w * 0.1, h * 0.1, w * 0.17, w * 0.17, "#e8e8f0", 3);
    // the tape mouth + its brass hook tab
    if (tab > 0.01) local(p, -ts * w * 0.5, h * 0.3, 0, () => { p.poly(rrect(-ts * 9 - 4, -6, 4, 6, 2), RL_PAL.tape, 3); p.poly(rrect(-ts * 12 - 3, -8, -ts * 9 + 2, 8, 2), RL_PAL.brass, 3); }, tab);
  });
};

// ---------------- THE PEEK WINDOW (centre c, radius R units; open 0..1) ----------------
export const peekWindow = (p: Pen, c: P2, R: number, open: number, beat: number, ph: number, heartA = 1) => {
  const o = cl01(open);
  if (o <= 0.001) return;
  const g = p.g, ring = R * WIN_RING.inner;
  local(p, c[0], c[1], 0, () => {
    const k = 0.25 + 0.75 * Math.min(1, o * 1.6); // the ring grows in first, then the iris opens
    local(p, 0, 0, (1 - o) * 1.2, () => {
      // the interior: the warm room, a soft rib-arch hint, the small heart beating
      const inn = [...Array(48)].map((_, i) => [Math.cos((i / 48) * Math.PI * 2) * ring, Math.sin((i / 48) * Math.PI * 2) * ring] as P2);
      p.clip(inn, () => {
        const gr = g.createRadialGradient(0, -ring * 0.1, ring * 0.1, 0, 0, ring * 1.05);
        gr.addColorStop(0, "#ffb08a"); gr.addColorStop(0.55, RL_PAL.room); gr.addColorStop(1, RL_PAL.roomDk);
        g.fillStyle = gr; g.fillRect(-ring * 1.1, -ring * 1.1, ring * 2.2, ring * 2.2);
        for (const sd of [-1, 1]) p.stroke(thru([sd * ring * 0.95, ring], [sd * ring * 0.8, -ring * 0.5], [0, -ring * 0.92], 10), 5, rgba(RL_PAL.rib, 0.55));
        p.ell(0, ring * 0.86, ring * 0.7, ring * 0.22, rgba(RL_PAL.roomDk, 0.7), 0);
        // (QA-B B5) the small heart fades out as the portal push closes in (726-735): ONE heart across the dissolve (the room's)
        if (heartA > 0.01) alpha(p, heartA, () => local(p, 0, ring * 0.06, 0, () => heartChar(p, { beat, kind: 1, ph, glowK: 0.8 }), HEART_U / 100));
        // the glass: a soft sheen arc
        p.stroke(thru([-ring * 0.7, -ring * 0.2], [-ring * 0.5, -ring * 0.62], [-ring * 0.1, -ring * 0.8], 10), 5, rgba(WHITE, 0.55));
        p.stroke(thru([-ring * 0.55, -ring * 0.05], [-ring * 0.42, -ring * 0.32], [-ring * 0.2, -ring * 0.5], 8), 3, rgba(WHITE, 0.35));
        // the IRIS blades (tee fabric) sliding back as it opens
        if (o < 0.999) {
          const n = 7, cl = 1 - o;
          for (let i = 0; i < n; i++) local(p, 0, 0, (i / n) * Math.PI * 2 + cl * 0.9, () => {
            const bl: P2[] = [[0, -ring * 1.2], [ring * 1.25, -ring * 0.9], [ring * 0.5 * (1 - cl) + ring * 0.08, ring * (1.15 - 1.15 * cl)], [0, ring * 1.1 * (1 - cl)]];
            p.poly(bl, i % 2 ? TEE : mul(TEE, [0.92, 0.9, 0.92]), 3);
          });
        }
      });
    });
    local(p, 0, 0, 0, () => {
      // the BRASS RING: an annulus (inner WIN_RING.inner R .. R), bevel highlight, ink rims, rivets
      const outer = [...Array(64)].map((_, i) => [Math.cos((i / 64) * Math.PI * 2) * R, Math.sin((i / 64) * Math.PI * 2) * R] as P2);
      g.beginPath(); outer.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
      for (let i = 64; i >= 0; i--) { const a = (i / 64) * Math.PI * 2; if (i === 64) g.moveTo(Math.cos(a) * ring, Math.sin(a) * ring); else g.lineTo(Math.cos(a) * ring, Math.sin(a) * ring); }
      g.closePath();
      const gr = g.createLinearGradient(-R, -R, R, R);
      gr.addColorStop(0, "#ffe7a0"); gr.addColorStop(0.45, RL_PAL.brass); gr.addColorStop(1, RL_PAL.brassDk);
      g.fillStyle = gr; g.fill("evenodd");
      p.arc(0, 0, R * WIN_RING.bevel, R * WIN_RING.bevel, 200, 290, 3, rgba(WHITE, 0.7));
      p.arc(0, 0, R * WIN_RING.bevel, R * WIN_RING.bevel, 20, 110, 3, rgba(RL_PAL.brassDk, 0.8));
      p.ell(0, 0, R, R, null, 5); p.ell(0, 0, ring, ring, null, 4);
      for (let i = 0; i < WIN_RING.rivets; i++) {
        const a = (i / WIN_RING.rivets) * Math.PI * 2 + Math.PI / WIN_RING.rivets, rr = R * WIN_RING.rivetR;
        p.ell(Math.cos(a) * rr, Math.sin(a) * rr, R * 0.055, R * 0.055, RL_PAL.brassDk, 2);
        p.dot(Math.cos(a) * rr - R * 0.018, Math.sin(a) * rr - R * 0.018, R * 0.02, rgba(WHITE, 0.8));
      }
    }, 1, 1);
    void k;
  }, 1);
};

// ---------------- the head (nbHead / yawHead at HEAD_K about its centre) ----------------
export const rlHead = (p: Pen, s: NbHeadS, c: P2, yaw: number, tilt: number, glisten = 0, flush = 0, hk = HEAD_K, sy = 1) => {
  local(p, c[0], c[1], tilt, () => {
    if (Math.abs(yaw) > 0.01) yawHead(p, s, yaw, [0, 0]); else nbHead(p, s, [0, 0]);
    // the soap-opera FLUSH (cheeks + a pink wash over the lower face)
    if (flush > 0.01) {
      const hp = blobPts(0, 0, headBlob(23, B_A, 0));
      p.clip(hp, () => { glow(p, 0, 0.45 * B_A, 0.9 * B_A, "#ff4a6a", 0.28 * flush); for (const sd of [-1, 1]) glow(p, sd * 0.58 * B_A, 0.36 * B_A, 0.26 * B_A, "#ff3a5a", 0.5 * flush); });
    }
    // the GLISTENING eyes: big wet highlights + a welling lower-lid line (never a tear fountain)
    if (glisten > 0.01 && Math.abs(yaw) < 0.01) alpha(p, glisten, () => {
      for (const sd of [-1, 1]) {
        const x = sd * EYE_X, y = EYE_Y;
        p.dot(x - 6, y - 8, 6.2, rgba(WHITE, 0.95)); p.dot(x + 6, y + 6, 3, rgba(WHITE, 0.9)); p.dot(x + 9, y - 3, 1.8, rgba(WHITE, 0.85));
        p.stroke(thru([x - 18, y + 20], [x, y + 26], [x + 18, y + 20], 8), 4, rgba("#8ad8ff", 0.85));
      }
    });
  }, hk, hk * sy);
};

// ---------------- (Floating Arm) THE SEATED LEGS ----------------
/** seated, seen from the front: both shins (knee -> ankle, the sneakers on the floor) first, then the THIGHS coming toward the lens (hip ->
 *  knee: short + fat, foreshortened) with round KNEE CAPS on top, so the lap reads */
const seatLegs = (p: Pen, L: LegS, R: LegS) => {
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  for (const Lg of [L, R]) {
    p.stroke([Lg.K, Lg.A], LEG_W + 10, INK); p.stroke([Lg.K, Lg.A], LEG_W, JOG);
    p.stroke([[Lg.K[0] + 9, Lg.K[1] + 10], [Lg.A[0] + 9, Lg.A[1] - 12]], 3, rgba(JOG_DK, 0.5));
    const c = mixP(Lg.K, Lg.A, 0.9);
    p.stroke([[c[0] - LEG_W * 0.52, c[1]], [c[0] + LEG_W * 0.52, c[1]]], 9, JOG_DK);
    if (Lg.foot.kind === "shoe") rlShoe(p, [Lg.A[0], Lg.A[1] + SHOE_DY], Lg.foot.sd, Lg.foot.rot ?? 0, 0);
  }
  for (const Lg of [L, R]) {
    const W = LEG_W * 1.22;
    p.stroke([Lg.H, Lg.K], W + 10, INK); p.stroke([Lg.H, Lg.K], W, JOG);
    p.ell(Lg.K[0], Lg.K[1], W * 0.56, W * 0.5, JOG, 5);
    p.ell(Lg.K[0] - W * 0.12, Lg.K[1] - W * 0.14, W * 0.22, W * 0.14, rgba(WHITE, 0.22), 0);
    p.stroke([[Lg.H[0], Lg.H[1] + W * 0.3], [Lg.K[0], Lg.K[1] + W * 0.35]], 4, rgba(JOG_DK, 0.45));
  }
};

// ---------------- THE FIGURE ----------------
const BELT_CASE = (p: Pen, at: P2, k: number) => alpha(p, k, () => local(p, at[0], at[1], 0.15, () => tapeCase(p, -1, 0), 0.92));
export const rlBean = (p: Pen, s: RlBeanS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), lt = s.light;
  const armPass = (L: Layer) => {
    if (s.layerR === L) {
      rlArm(p, s.armR);
      if (s.bands && s.bands.arm > 0.002) {
        // (QA fix B8) the arm band: a NARROWER strip along the arm's OUTER edge (skin + ink still show on the inner side), from the
        // wrist up to the shoulder, then (B11) on to the case mouth in his left fist; the hand is drawn again ON TOP of it
        const A = s.armR, S2: P2 = [A.S[0], A.S[1]], E2: P2 = [A.E[0], A.E[1]], W2: P2 = [A.W[0], A.W[1]], Wb = 0.044 * UM;
        const dx = W2[0] - S2[0], dy = W2[1] - S2[1], dl = Math.hypot(dx, dy) || 1;
        let nx = -dy / dl, ny = dx / dl;
        const mx = (S2[0] + W2[0]) / 2 - B.torso[0], my = (S2[1] + W2[1]) / 2 - B.torso[1];
        if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
        const o = ARM_W / 2 - Wb / 2 + 1.5, off = (q: P2): P2 => [q[0] + nx * o, q[1] + ny * o];
        reelBand(p, [off(W2), off(E2), off(S2)], caseMouth(s.armL), s.bands.arm, s.bands.shine, Wb);
        rlArm(p, A, "hand");
      }
    }
    if (s.layerL === L) { drawProp(p, s.preL); rlArm(p, s.armL); }
  };
  armPass("back");
  // legs (the far one first), the leg band along the kicked leg (hip -> knee -> ankle -> toe)
  if (s.legsOff) { /* drawn by the caller */ } else if (s.seat) seatLegs(p, s.legL, s.legR); else { rlLeg(p, s.legL); rlLeg(p, s.legR); }
  if (s.sock) rlSock(p, s.sock.heel, s.sock.toe, s.sock.wiggle, s.sock.squash);
  if (s.bands && s.bands.leg > 0 && s.legR.foot.kind === "shoe") {
    const sd = s.legR.foot.sd, rot = s.legR.foot.rot ?? 0, toe = rotP([s.legR.A[0] + sd * 0.15 * UM, s.legR.A[1] + 0.03 * UM], [s.legR.A[0], s.legR.A[1] + 0.055 * UM], rot);
    reelBand(p, [toe, s.legR.A, s.legR.K, s.legR.H], caseMouth(s.armL), s.bands.leg, s.bands.shine, 0.05 * UM);
  }
  // the jogger waist (under the tee hem)
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => {
    p.ell(0, 0.02 * UM, 0.205 * UM, 0.1 * UM, JOG, 5);
    p.stroke([[0, 0.05 * UM], [0, 0.11 * UM]], 3, rgba(JOG_DK, 0.5));
  });
  if ((s.beltCase ?? 0) > 0.01) BELT_CASE(p, rotP([s.pelvis[0] + 0.2 * UM, s.pelvis[1] + 0.02 * UM], s.pelvis, s.lean * 0.5), s.beltCase ?? 0);
  // the neck + the striped tee (+ the chest glow under it + the peek window in it)
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  torso(p, B.torso, TORSO_RX, TORSO_RY, lt, s.lean);
  // the collar
  local(p, B.neck[0], B.neck[1], s.lean, () => p.stroke(thru([-0.07 * UM, 0.02 * UM], [0, 0.065 * UM], [0.07 * UM, 0.02 * UM], 10), 7, mul(TEE, [0.8, 0.75, 0.78])));
  if (s.glow > 0.01) {
    const tp = blobPts(0, 0, { a: TORSO_RX, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60).map((q) => rotP([q[0] + B.torso[0], q[1] + B.torso[1]], B.torso, s.lean));
    p.clip(tp, () => {
      // (QA-B fix B9) about twice the reach + strength, pulsing harder on the ba-dum
      const a = s.glow * (0.5 + 0.5 * s.beat);
      glow(p, s.winC[0], s.winC[1], WIN_R * (3.6 + 0.7 * s.beat), RL_PAL.chestGlow, Math.min(1, 1.25 * a));
      glow(p, s.winC[0], s.winC[1], WIN_R * (1.9 + 0.45 * s.beat), "#ffd0a0", Math.min(1, 1.1 * a));
      // light through the fabric: the stripes glow warmer
      p.g.save(); p.g.globalAlpha = 0.45 * a; p.ell(s.winC[0], s.winC[1], WIN_R * 2.4, WIN_R * 2.1, "#ffe0c0", 0); p.g.restore();
    });
  }
  if (s.window > 0.001) peekWindow(p, s.winC, WIN_R, s.window, s.beat, s.ph, s.winHeart ?? 1);
  drawProp(p, s.mid);
  armPass("front");
  // the head
  const hc: P2 = [B.head[0], B.head[1] + (s.headDy ?? 0)];
  const h = { ...s.head };
  if ((s.strain ?? 0) > 0.01) { h.cheeks = Math.max(h.cheeks, s.strain ?? 0); h.blush = Math.max(h.blush, s.strain ?? 0); }
  if (s.noses) h.noseHide = true;
  rlHead(p, h, hc, s.headYaw, s.headTilt, s.glisten ?? 0, Math.max(s.flush ?? 0, 0.55 * (s.strain ?? 0)), HEAD_K * (s.headS ?? 1), s.headSY ?? 1);
  if (s.noses) local(p, hc[0], hc[1], s.headTilt, () => tnNoses(p, h, s.noses!), HEAD_K, HEAD_K * (s.headSY ?? 1));
  drawProp(p, s.overHead);
  armPass("top");
  p.ol = olS;
};

// ---------------- THE FOLLOW SIGN (a generic pink pill, a drawn "+", "FOLLOW"; centred on c, w x h units) ----------------
// (QA-B fix A2) a BIG board: 0.8 x 0.35 m at his depth; "FOLLOW" caps ~0.17 m (>= 6 % of the C7follow frame height), the drawn "+"
// a white sticker disc on the board's top-left corner (so the word gets the whole width)
export const SIGN_WU = 0.8 * UM, SIGN_HU = 0.35 * UM;
/** the pole's x offset from the board centre (units): the pole + his fist sit under the board's LEFT part (near him) */
export const SIGN_POLE_X = -0.25 * UM;
/** c = the board centre, grip = his fist on the pole (units); k = the board's scale (1; -> 0 as it reels into his fist at THE LOOP) */
export const followSignRl = (p: Pen, c: P2, grip: P2, k = 1, rot = 0) => {
  // (QA-B 3) rot: the whole sign (pole + board) swings about his fist (THE LOOP's lowering swing)
  if (Math.abs(rot) > 1e-4) { const g0 = p.g; g0.save(); g0.translate(grip[0], grip[1]); g0.rotate(rot); g0.translate(-grip[0], -grip[1]); followSignRl(p, c, grip, k, 0); g0.restore(); return; }
  const w = SIGN_WU, h = SIGN_HU, g = p.g, px = c[0] + SIGN_POLE_X * k;
  // the pole: from the board's bottom down INTO his fist (QA-B fix 7: it ends inside the fist, square: no finger-like stub below it)
  const pl: P2[] = [[px, c[1]], [grip[0], grip[1] + 0.02 * UM]];
  g.lineCap = "butt"; p.stroke(pl, 0.024 * UM + 2 * 4.5, INK); p.stroke(pl, 0.024 * UM, "#c8925a"); g.lineCap = "round";
  if (k < 0.02) return;
  local(p, c[0], c[1], 0, () => {
    const pill = rrect(-w / 2, -h / 2, w / 2, h / 2, h / 2, 10);
    p.poly(rrect(-w / 2 + 6, -h / 2 + 8, w / 2 + 6, h / 2 + 8, h / 2, 10), rgba(INK, 0.25), 0);
    p.poly(pill, RL_PAL.follow, 7);
    p.clip(pill, () => p.poly(rrect(-w / 2 + 14, -h / 2 + 7, w / 2 - 14, -h * 0.12, 26), rgba(WHITE, 0.22), 0));
    // (QA-B 22) a PLAIN "FOLLOW" sign: no "+" badge (it read as platform UI)
    letter(p, "FOLLOW", 0.012 * UM, 0.014 * UM, h * 0.8, RL_PAL.followText, h * 0.055, 0, w - 0.08 * UM);
  }, k);
};
export { SKIN_B, STRIPE, lerp, mixP };
