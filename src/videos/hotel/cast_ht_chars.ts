// OWNER: agent c (cast). THE BRAIN HOUSE's two blobs (window cards; shot 2 only). LEAD PLACEHOLDER adapted from the dreams crew kit
// (cast_dm_chars, kept in the dreams folder: round superellipse blobs with ink rims, the cute eyes of cast_dm_eye, SHORT stubby sleeved arms
// ending in round MITTENS: no fingers and NO thumb bump, so no mitten can ever read as a gesture). Card units = world metres x UM (BEAN_SC
// card scale), figure metres from the soles. Rebuild / polish freely (your file).
//   LEFTY (leftySoles: sitting in his chair BEHIND THE DESK, the desk top at his chest): a ROUND WIDE periwinkle blob (lefty / leftyDk), big
//     cute eyes, rosy cheeks, a navy SECURITY CAP (guardCap / guardCapDk, a stiff peak, a gold star badge capStar) with a little round
//     HEADLAMP on its front (headlamp, its lens glowing headlampLens when leftLampAt.head: never a flashlight, never a baton). Plan
//     (story leftLampAt / watchAt / buttonAt / saluteAt): dozy 244-252 (droopy happy-closed eyes), PRESS (246-259: his RIGHT flat mitten
//     (screen-left) DOWN on the desk lamp's base button (body lampBtnAt) ON 252, eyes pop open as it clicks), DUTY (256-270: sits up straight,
//     all business, a determined little smile), WAVE ("left" 334-346: ONE open mitten waving at shoulder height, proud), SWEEP (370-440: his
//     eyes + head turn slowly left / right, the headlamp glow following: lightfx reads headAt), SIP (398-422: both mittens round the cocoa MUG
//     at chest height, lifted to his mouth: the MUG is YOURS (cast), resting at MUG_C on the desk otherwise; no straw), ALERT (446-472: eyes
//     snap WIDE, the cap hops, an "o" mouth), SLAM (458-470: his LEFT flat mitten (screen-right) SLAMS DOWN on the WAKE UP dome (body
//     wakeTopAt) ON 463: a determined grin, the arm short + bent; the mitten drawn on a NEARER card so it sits ON the dome).
//   RIGHTY (rightyAt: lying in its bed in the RIGHT room, under its quilt to the chest): a ROUND WIDE peach blob (righty / rightyDk) with a
//     striped NIGHT-CAP (rcap / rcapB) + a pompom, happy-closed sleeping eyes the whole shot, a tiny content smile, the body gently swelling on
//     the snore (snoreAt.ph); a little stir ON 463-470 (snoreAt.stir) and straight back to sleep. Both mittens on top of its quilt.
// THE MEME's saluting Lefty is drawn by agent b in ov_insert.tsx (an overlay), NOT here.
// BUILT (agent c): both blobs WIDE (BODY_RX > BODY_RY); Lefty's mittens + THE COCOA MUG live on ONE nearer card at the desk-front depth (so
// they sit ON the desk top in front of the desk's back edge, the mug rests at MUG_C, the press / slam mittens land ON the lamp button / the
// dome); RIGHTY lies tucked in its bed (head on its pillow at the headboard end, +x), its quilt's near part to its chest, both mittens ON TOP.
import { Pen, INK, mul } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { V3, FPS, HT_PAL, Who2, leftySoles, rightyAt, blobBlinkAt, watchAt, leftLampAt, buttonAt, snoreAt, beatPh, k1, mugRestPt, DESK_TOP } from "./story";
import { CamB, Card, cardOf, worldU, unitW, nearer, cardDist } from "./fx_cam";
import { P2, rgba, local, thru, WHITE, lerp } from "./cast_kit";
import { UM, BEAN_SC } from "./cast_rl_limb";
import { windowed, BB, fkey, sm, camOf, F } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { lampBtnAt, wakeTopAt } from "./body";

const LT = -2.3;
const P = HT_PAL;
type E2 = Omit<EyeO, "sd" | "skin">;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const lerpP = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const roundPts = (cx: number, cy: number, a: number, b: number, rot = 0, n = 72): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? 2.5 : 2.2);
    const x = a * Math.sign(c) * Math.abs(c) ** e, y = b * Math.sign(s) * Math.abs(s) ** e;
    o.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return o;
};
const BODY_Y = 0.5, BODY_RX = 0.56, BODY_RY = 0.43, EYE_Y = 0.67, MOUTH_Y = 0.555, SH_X = 0.42, SH_Y = 0.5, ARM_L = 0.27, MIT_R = 0.068;
const mitten = (p: Pen, c: P2, r: number, an: number, col: string, flat = 0, big = 1) => {
  local(p, c[0], c[1], an, () => {
    r *= big;
    p.ell(0, 0, r * (1 + 0.15 * flat), r * (1.05 - 0.4 * flat), col, 4.6);
    p.ell(-0.3 * r, -0.38 * r, 0.24 * r, 0.15 * r, rgba(WHITE, 0.55), 0);
  });
};
const stubArm = (p: Pen, S: P2, W: P2, w: number, col: string, dk: string, bend: number) => {
  const m = lerpP(S, W, 0.5), d: P2 = [W[0] - S[0], W[1] - S[1]], L = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / L, d[0] / L];
  const k: P2 = [m[0] + n[0] * bend * L * 0.22, m[1] + n[1] * bend * L * 0.22], pts = thru(S, k, W, 10);
  p.g.lineCap = "round"; p.g.lineJoin = "round";
  p.stroke(pts, w + 9, INK); p.stroke(pts, w, col);
  p.stroke(pts.slice(2).map(([x, y]) => [x + 2, y + w * 0.28] as P2), w * 0.3, rgba(dk, 0.45));
};
const reach = (S: P2, T: P2, L: number): P2 => { const d = dist(S, T); return d <= L ? T : lerpP(S, T, L / d); };

type Mo = "smile" | "grin" | "o" | "sleepy" | "firm";
type BlobS = {
  who: Who2; sq: number; hop: number; lean: number; fdx: number;
  R: P2; L: P2; anR: number; anL: number; flatR: number; flatL: number;
  eyes: E2; m: Mo; blush: number; lamp: number; mug: P2 | null;
  near: { h: "R" | "L" } | null; sc: number; off: P2; mugR: number; qbr: number;
  /** (cam pass) the shoulders' x (figure metres): slide IN toward the chest for the two-mitten mug hold, so the sip arms stay short + bent */ shx: number;
  /** (fix pass) the L arm's bend override (the wave: the elbow droops below the line), NaN = default */ bdL: number;
  /** (fix pass) the arm drawn on the NEARER desk card (so the slamming / pressing arm shows in front of the desk, joined to its mitten) */ nearArm: "R" | "L" | null;
  /** (fix pass) the sip's steam curl 0..1 */ steam: number;
  /** (fix pass) the L mitten's size (the wave's open palm) */ bigL: number;
};
const blobT = (s: BlobS) => (x: number, y: number): P2 => {
  const sx = 1 + 0.35 * s.sq, sy = 1 - s.sq, q = mU(x * sx * s.sc, (y * sy + s.hop) * s.sc);
  const c = mU(0, 0), an = s.lean, dx = q[0] - c[0], dy = q[1] - c[1];
  return [c[0] + dx * Math.cos(an) - dy * Math.sin(an) + s.off[0] * UM, c[1] + dx * Math.sin(an) + dy * Math.cos(an) - s.off[1] * UM];
};
const COL: Record<Who2, [string, string]> = { lefty: [P.lefty, P.leftyDk], righty: [P.righty, P.rightyDk] };
const drawBody = (p: Pen, s: BlobS) => {
  const olS = p.ol; p.ol = 5;
  const T = blobT(s), [col, dk] = COL[s.who], u = UM * s.sc;
  const c = T(0, BODY_Y), body = roundPts(c[0], c[1], BODY_RX * u * (1 + 0.35 * s.sq), BODY_RY * u * (1 - s.sq), s.lean);
  p.shadedFill(body, col, dk, LT, BODY_RX * u, 0.4);
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE
  const fc = T(s.fdx, EYE_Y), a = 0.14 * u;
  local(p, fc[0], fc[1], s.lean, () => {
    for (const sd of [-1, 1]) p.ell(sd * 1.15 * a, 0.62 * a, 0.36 * a, 0.24 * a, rgba("#ff8a9a", 0.3 + 0.35 * s.blush), 0);
    const es = (0.52 * a) / 26;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.72 * a, 0, 0, () => {
      if (s.eyes.lid >= 0.95) {
        // (fix) SHUT: a clean happy-closed ink arc + two little lashes (no flat lid patch over the shaded body, no ghost outline)
        p.g.lineCap = "round"; p.stroke(thru([-21, 2], [0, 15], [21, 2], 12), 5.4, INK);
        for (let k = 0; k < 2; k++) { const x0 = sd * (20 - 4 * k), y0 = 2 + 3 * k; p.stroke([[x0, y0], [x0 + sd * 8, y0 - 6 + 5 * k]], 3.6, INK); }
      } else cuteEye(p, 0, 0, { ...s.eyes, sd, skin: col, iris: "#2a1a3a" });
    }, es);
    const my = (EYE_Y - MOUTH_Y) * u, mw = 0.32 * a;
    switch (s.m) {
      case "smile": p.stroke(thru([-mw, my - 0.06 * a], [0, my + 0.16 * a], [mw, my - 0.06 * a], 10), 5, INK); break;
      case "sleepy": p.stroke(thru([-mw * 0.7, my], [0, my + 0.1 * a], [mw * 0.7, my], 10), 4.6, INK); break;
      case "firm": p.stroke([[-mw * 0.8, my + 0.03 * a], [mw * 0.8, my + 0.03 * a]], 5, INK); break;
      case "o": p.ell(0, my + 0.04 * a, 0.1 * a, 0.13 * a, "#5a1e2a", 4); break;
      case "grin": p.stroke(thru([-mw * 1.15, my - 0.1 * a], [0, my + 0.22 * a], [mw * 1.15, my - 0.1 * a], 10), 5.2, INK); break;
    }
  });
  const ht = T(0, BODY_Y + BODY_RY - 0.05);
  if (s.who === "lefty") {
    // THE SECURITY CAP: a navy crown, a stiff peak, a gold star badge, the round HEADLAMP on the front
    local(p, ht[0], ht[1], s.lean, () => {
      const w = 0.32 * u, h = 0.16 * u;
      p.poly(thru([-w, 0], [0, -h * 1.6], [w, 0], 16), P.guardCap, 4.4);
      p.poly([[-w * 1.15, 0.02 * u], [w * 1.15, 0.02 * u], [w * 1.05, 0.07 * u], [-w * 1.05, 0.07 * u]], P.guardCapDk, 4.2);
      const sr = 0.045 * u, sp: P2[] = [];
      for (let j = 0; j < 10; j++) { const an = (j / 10) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? sr * 0.45 : sr; sp.push([-0.12 * u + Math.cos(an) * q, -h * 0.75 + Math.sin(an) * q]); }
      p.poly(sp, P.capStar, 3);
      const lr = 0.05 * u;
      p.ell(0.08 * u, -h * 0.55, lr * 1.2, lr * 1.2, P.headlamp, 4);
      p.ell(0.08 * u, -h * 0.55, lr * 0.8, lr * 0.8, s.lamp > 0.05 ? P.headlampLens : mul(P.headlampLens, [0.45, 0.45, 0.5]), 2.6);
    });
  } else {
    // THE STRIPED NIGHT-CAP flopping to one side + a pompom
    local(p, ht[0], ht[1], s.lean, () => {
      const w = 0.3 * u, tip: P2 = [0.42 * u, -0.02 * u];
      const cone: P2[] = [[-w, 0.02 * u], ...thru([-w * 0.8, -0.1 * u], [0.02 * u, -0.26 * u], tip, 14), ...thru(tip, [0.12 * u, -0.08 * u], [w, 0.02 * u], 12)];
      p.poly(cone, P.rcap, 4.6);
      p.clip(cone, () => { for (let j = -2; j <= 2; j++) p.stroke([[j * 0.12 * u - 0.1 * u, 0.05 * u], [j * 0.12 * u + 0.12 * u, -0.3 * u]], 0.04 * u, rgba(P.rcapB, 0.9)); });
      p.poly(cone, null, 4.6);
      p.ell(tip[0], tip[1] + 0.02 * u, 0.065 * u, 0.065 * u, P.rcapB, 4.4);
    });
  }
  if (s.nearArm !== "R") drawArm(p, s, "R");
  if (s.nearArm !== "L") drawArm(p, s, "L");
  p.ol = olS;
};
const drawArm = (p: Pen, s: BlobS, side: "R" | "L") => {
  const T = blobT(s), [col, dk] = COL[s.who], u = UM * s.sc, w = 0.11 * u, bd = 0.5 + 0.5 * (SH_X - s.shx) / (SH_X - 0.2);
  if (side === "R") stubArm(p, T(-s.shx, SH_Y), s.R, w, col, dk, bd);
  else stubArm(p, T(s.shx, SH_Y), s.L, w, col, dk, Number.isNaN(s.bdL) ? -bd : s.bdL);
};
/** THE COCOA MUG (a round cream mug, a cocoa top, a little handle loop; no straw, no text), centre c, size k (card units per metre) */
const drawMug = (p: Pen, c: P2, k: number) => {
  const [mx, my] = c, w = 0.055 * k, h = 0.065 * k;
  p.ell(mx + w * 1.05, my, w * 0.42, h * 0.45, null, 0);
  p.g.lineCap = "round"; p.stroke(thru([mx + w * 0.85, my - h * 0.5], [mx + w * 1.6, my - h * 0.05], [mx + w * 0.85, my + h * 0.5], 10), 0.022 * k + 8, INK);
  p.stroke(thru([mx + w * 0.85, my - h * 0.5], [mx + w * 1.6, my - h * 0.05], [mx + w * 0.85, my + h * 0.5], 10), 0.022 * k, "#fff4ec");
  p.poly([[mx - w, my - h], [mx + w, my - h], [mx + w * 0.88, my + h], [mx - w * 0.88, my + h]], "#fff4ec", 4.4);
  p.stroke([[mx - w * 0.95, my - h * 0.25], [mx + w * 0.95, my - h * 0.25]], 0.012 * k, "#8ab0e8");
  p.ell(mx, my - h, w, w * 0.32, P.cocoa, 3.6);
  p.ell(mx - w * 0.3, my - h * 1.05, w * 0.3, w * 0.09, rgba(WHITE, 0.5), 0);
};
const olS2 = (p: Pen, fn: () => void) => { const o = p.ol; p.ol = 5; fn(); p.ol = o; };
const drawMittens = (p: Pen, s: BlobS, which: "R" | "L" | "all") => {
  const olS = p.ol; p.ol = 5;
  const [col] = COL[s.who], r = MIT_R * UM * s.sc;
  if (s.mug) drawMug(p, s.mug, UM * s.mugR);
  if (s.mug && s.steam > 0.02) {
    // the sip's little steam curl (a soft white wiggle rising off the cocoa)
    const k = UM * s.mugR, [mx, my] = s.mug, top = my - 0.075 * k, a = Math.min(1, s.steam);
    p.g.lineCap = "round";
    p.stroke(thru([mx - 0.01 * k, top], [mx + 0.025 * k, top - 0.05 * k], [mx - 0.01 * k, top - 0.1 * k], 12), 0.016 * k, rgba(WHITE, 0.85 * a));
  }
  if (s.nearArm) { olS2(p, () => drawArm(p, s, s.nearArm!)); }
  if (which === "all" || which === "R") mitten(p, s.R, r, s.anR, col, s.flatR);
  if (which === "all" || which === "L") mitten(p, s.L, r, s.anL, col, s.flatL, s.bigL);
  p.ol = olS;
};
/** RIGHTY's bed dressing drawn IN its card: the pillow (behind its head, at the headboard end) and the quilt's near part (over its body to
 *  the chest; its top edge rises + falls with the snore) */
const R_PILLOW: P2 = [0.42, 0.4], R_QUILT_X0 = -0.63, R_QUILT_X1 = 0.58;
const rightyPillow = (p: Pen) => {
  const c = mU(R_PILLOW[0], R_PILLOW[1]), rx = 0.2 * UM, ry = 0.13 * UM;
  p.poly(roundPts(c[0], c[1], rx, ry, -0.25), "#fffaf2", 5);
  p.ell(c[0] - rx * 0.35, c[1] - ry * 0.4, rx * 0.35, ry * 0.18, rgba(WHITE, 0.8), 0);
  p.stroke(thru([c[0] - rx * 0.7, c[1] + ry * 0.3], [c[0], c[1] + ry * 0.55], [c[0] + rx * 0.7, c[1] + ry * 0.2], 10), 3, rgba("#d8d0e4", 0.9));
};
const rightyQuiltTop = (x: number, br: number) => 0.27 + 0.05 * Math.exp(-(((x - 0.12) / 0.32) ** 2)) - 0.04 * Math.max(0, -x - 0.2) + br;
const rightyQuilt = (p: Pen, br: number) => {
  const top: P2[] = [];
  for (let i = 0; i <= 30; i++) { const x = R_QUILT_X0 + 0.06 + ((R_QUILT_X1 - R_QUILT_X0 - 0.06) * i) / 30; top.push(mU(x, rightyQuiltTop(x, br))); }
  const y0 = top[0][1], rr = 0.06 * UM, pts: P2[] = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * (Math.PI / 2); pts.push([mU(R_QUILT_X0, 0)[0] + rr + Math.cos(a) * rr, y0 + rr + Math.sin(a) * rr]); }
  pts.push(...top.slice(1), mU(R_QUILT_X1, -0.12), mU(R_QUILT_X0, -0.12));
  p.poly(pts, P.bedPink, 0);
  p.clip(pts, () => {
    for (let j = 1; j <= 3; j++) p.stroke(top.map(([x, y]) => [x, y + 0.07 * UM + j * 0.07 * UM + 5 * Math.sin(x / 40)] as P2), 3, rgba("#e07a98", 0.5));
    for (let i = 0; i < 7; i++) { const c = mU(R_QUILT_X0 + 0.12 + i * 0.17, 0.08 + 0.05 * (i % 2)); p.ell(c[0], c[1], 9, 9, rgba(WHITE, 0.6), 0); }
    p.stroke(top.map(([x, y]) => [x, y + 0.045 * UM] as P2), 0.05 * UM, "#fff4ec");
    p.stroke(top.map(([x, y]) => [x, y + 0.075 * UM] as P2), 5, rgba("#e07a98", 0.7));
  });
  p.poly(pts, null, 5);
};
const blank = (who: Who2): BlobS => ({ who, sq: 0, hop: 0, lean: 0, fdx: 0, R: [0, 0], L: [0, 0], anR: 0.35, anL: -0.35, flatR: 0, flatL: 0,
  eyes: { lid: 0, bot: 0.1, look: [0, 0] }, m: "smile", blush: 0.35, lamp: 0, mug: null, near: null, sc: 1, off: [0, 0], mugR: 1, qbr: 0, shx: SH_X, bdL: NaN, nearArm: null, steam: 0, bigL: 1 });

type BPlan = { s: BlobS; K: Card; dzNear: number };
const blobPlan = (t: number, C: V3, who: Who2): BPlan => {
  const f = t * FPS, O = who === "lefty" ? leftySoles(t) : rightyAt(t), K = cardOf(O, BEAN_SC, C);
  const s = blank(who), T = () => blobT(s);
  s.R = T()(-0.3, 0.5); s.L = T()(0.3, 0.5);
  let dzNear = 0;
  const onCard = (X: V3): P2 => worldU(K, X, C);
  const nearDz = (X: V3) => Math.max(0.05, cardDist(K, C) - Math.hypot(X[0] - C[0], X[2] - C[2]) * 0.98 + 0.02);
  // Lefty's mittens + mug: ONE nearer card at the desk's middle depth (the desk top hides what dips below it: they rest ON the desk)
  if (who === "lefty") dzNear = nearDz([O[0], O[1] + DESK_TOP, O[2] + 0.6]);
  if (who === "righty") {
    // asleep, tucked in: tilted with its head on the pillow (screen-right, the headboard end), the quilt to its chest, happy-closed eyes,
    // swelling on the snore; both mittens ON TOP of the quilt; a little sleepy stir as the button slams (463), straight back to sleep
    const Sn = snoreAt(t), sw = Math.sin(Sn.ph * Math.PI * 2), st = Sn.stir;
    s.sc = 0.8; s.lean = 0.42 + 0.07 * st * Math.sin(((f - 464) / 3) * Math.PI); s.off = [0.0, 0.0];
    s.sq = 0.035 * sw; s.eyes = { lid: 1, bot: 0.1, look: [0, 0] }; s.m = st > 0.35 ? "o" : "sleepy"; s.blush = 0.6;
    const br = 0.008 * sw; s.qbr = br;
    s.R = mU(-0.16, rightyQuiltTop(-0.16, br) + 0.01); s.L = mU(0.08, rightyQuiltTop(0.08, br) + 0.01); s.anR = 0.3; s.anL = -0.2;
    s.mug = null;
  } else {
    const Wt = watchAt(t), Lp = leftLampAt(t), Bt = buttonAt(t), bt = beatPh(f);
    s.off = [0, 0.17];
    s.lamp = Lp.head;
    const awake = k1(f, [[248, 0], [252, 1]]);
    s.eyes = { lid: Math.max(blobBlinkAt(t), awake < 0.5 ? 1 : 0), bot: 0.1, look: [0.5 * Wt.sweep, 0] };
    s.m = awake < 0.5 ? "sleepy" : Wt.duty > 0.5 ? "smile" : "o";
    s.lean = 0.03 * Math.sin(bt * Math.PI * 2) * (1 - Wt.duty) + 0.06 * Wt.sweep; s.fdx = 0.08 * Wt.sweep;
    s.R = T()(-0.3, 0.46); s.L = T()(0.3, 0.46); s.anR = 0.5; s.anL = -0.5;
    // PRESS: his RIGHT flat mitten (screen-left) DOWN on the desk lamp's base button
    if (Lp.press > 0.001) {
      const q = onCard(lampBtnAt(t));
      s.R = lerpP(s.R, [q[0], q[1] - MIT_R * UM * 0.55], sm(Lp.press)); s.flatR = sm(Lp.press); s.anR = lerp(s.anR, -0.2, sm(Lp.press));
    }
    // WAVE ON "left": ONE open mitten at shoulder height
    // (fix A1) a SHORT BENT arm splayed OUT at shoulder height (>= 1.1 rad from vertical), the open flat mitten wiggling side to side
    if (Wt.wave > 0.001) {
      const wk = sm(Wt.wave), wig = Math.sin(((f - 334) / 3) * Math.PI) * wk, th = 1.22 + 0.13 * wig, L = 0.24;
      s.L = lerpP(s.L, T()(s.shx + L * Math.sin(th), SH_Y + L * Math.cos(th)), wk);
      s.anL = lerp(s.anL, 0.35 + 0.35 * wig, wk); s.flatL = 0.55 * wk; s.bdL = lerp(-0.5, 0.75, wk); s.bigL = 1 + 0.35 * wk; s.m = "grin";
    }
    // THE MUG rests on the desk at MUG_C (drawn on the nearer desk card; its size is its true size at the mug's depth)
    const mugRest = onCard(mugRestPt()), mugUp = T()(-0.24, MOUTH_Y - 0.15);
    s.mugR = cardDist(K, C) / Math.max(0.3, Math.hypot(mugRestPt()[0] - C[0], mugRestPt()[1] - C[1], mugRestPt()[2] - C[2]));
    s.mug = [mugRest[0], mugRest[1] - 0.065 * UM * s.mugR];
    // SIP: both mittens round the mug at chest height, lifted toward his mouth
    // (fix A2) the mug comes up only to his CHEST, beside his body (screen-left), in ONE short mitten: the face stays clear; a cosy
    // happy-closed sip face (eyes snap shut, no half-lids) + a little steam curl
    if (Wt.sip > 0.001) {
      const mg = lerpP(s.mug, mugUp, sm(Wt.sip)); s.mug = mg;
      const mw = 0.075 * UM * s.mugR; s.R = lerpP(s.R, [mg[0] - mw, mg[1] + 0.012 * UM], sm(Math.min(1, Wt.sip * 2))); s.anR = lerp(s.anR, 0.2, Wt.sip);
      if (Wt.sip > 0.55) s.eyes = { ...s.eyes, lid: 1, bot: 0, look: [0, 0] };
      s.m = "smile"; s.blush = 0.35 + 0.4 * Wt.sip; s.steam = Wt.sip;
    }
    // ALERT: eyes wide, the cap hops
    if (Wt.alert > 0.001) { s.eyes = { ...s.eyes, lid: 0, look: [0, 0], wide: 0.5 * Wt.alert }; s.hop = 0.03 * Math.max(0, Wt.alert - 1) * 6; s.m = "o"; }
    // SLAM: his LEFT flat mitten (screen-right) DOWN on the WAKE UP dome ON 463
    if (Bt.press > 0.001) {
      const q = onCard(wakeTopAt(t));
      s.L = lerpP(s.L, [q[0], q[1] - MIT_R * UM * 0.5], sm(Math.min(1, Bt.press * 1.5))); s.flatL = sm(Bt.press); s.anL = lerp(s.anL, 0.2, sm(Bt.press));
      if (Bt.press > 0.05) s.nearArm = "L";
      s.m = f >= 462 ? "grin" : "o"; s.lean = lerp(s.lean, 0.06, Bt.press);
    }
  }
  const TT = T();
  s.R = reach(TT(-s.shx, SH_Y), s.R, ARM_L * UM);
  s.L = reach(TT(s.shx, SH_Y), s.L, ARM_L * UM);
  return { s, K, dzNear };
};

/** the head (face) centre (world) of a blob */
export const htCharHead = (id: number, t: number, who: Who2): V3 => {
  if (id !== 2) return who === "righty" ? at(rightyAt(t), 0.3, 0.42, 0.02) : at(leftySoles(t), 0, EYE_Y, 0.02);
  const Pl = blobPlan(t, camOf(id, F(t)).C, who);
  return unitW(Pl.K, blobT(Pl.s)(Pl.s.fdx, EYE_Y));
};
/** a blob's mitten (world, on its card). side R = its RIGHT (screen-left), L = its LEFT (screen-right) */
export const htHandAt = (id: number, t: number, who: Who2, side: "R" | "L" = "R"): V3 => {
  if (id !== 2) return htCharHead(id, t, who);
  const Pl = blobPlan(t, camOf(id, F(t)).C, who);
  return unitW(Pl.K, side === "R" ? Pl.s.R : Pl.s.L);
};
const BLOB_BB: BB = [mU(-0.9, 0)[0], mU(0, 1.3)[1], mU(0.9, 0)[0], mU(0, -0.6)[1]];

/** the blobs' cards (shot 2 only) */
export const htChars = (Pl: Place[], B: CamB, id: number, t: number, C: V3) => {
  if (id !== 2) return;
  for (const who of ["lefty", "righty"] as Who2[]) {
    const Q = blobPlan(t, C, who), s = Q.s, key = fkey(s);
    if (who === "righty") {
      windowed(Pl, B, `ht${who}|${key}`, Q.K, BLOB_BB, (p) => { rightyPillow(p); drawBody(p, s); rightyQuilt(p, s.qbr); drawMittens(p, s, "all"); }, { shadow: false, cap: 1100 });
      continue;
    }
    windowed(Pl, B, `ht${who}|${key}`, Q.K, BLOB_BB, (p) => drawBody(p, s), { shadow: true, cap: 1100 });
    const Kn = nearer(Q.K, C, Q.dzNear), m = MIT_R * UM * 1.6, pts: P2[] = [s.R, s.L];
    if (s.nearArm) pts.push(blobT(s)(s.nearArm === "R" ? -s.shx : s.shx, SH_Y));
    if (s.mug && s.steam > 0.02) pts.push([s.mug[0], s.mug[1] - 0.2 * UM * s.mugR]);
    if (s.mug) pts.push([s.mug[0] - 0.12 * UM * s.mugR, s.mug[1] - 0.1 * UM * s.mugR], [s.mug[0] + 0.14 * UM * s.mugR, s.mug[1] + 0.1 * UM * s.mugR]);
    const bb: BB = [Math.min(...pts.map((q) => q[0])) - m, Math.min(...pts.map((q) => q[1])) - m, Math.max(...pts.map((q) => q[0])) + m, Math.max(...pts.map((q) => q[1])) + m];
    windowed(Pl, B, `ht${who}n|${key}|${s.nearArm ?? ""}|${Math.round(Q.dzNear * 100)}`, Kn, bb, (p) => drawMittens(p, s, "all"), { shadow: false, cap: 700 });
  }
};
