// OWNER: agent c (cast). THE TWO SCIENTISTS for "Fearsmell": camera-facing window cards, pure functions of (id, t) keyed off story sciPt /
// sniffAt / scaredAt / sweatAt / buttonAt / trayAt / sciBlinkAt.
//   SCI A + SCI B   two ROUND WIDE friendly blobs (sci / sciDk = A, sciB / sciBDk = B) in white LAB COATS (a soft coat band with two flat
//                   pockets, no text) and round LAB GOGGLES pushed up on their foreheads. Card scale SCI_SC.
//   SCI A           (shots 1, 3, 4, 5: at THE BUTTON CONSOLE; shot 2: beside BEAN at the sniff station, the sideways hop to the button 258-272)
//                   the strangers' sniff WITH BEAN (a lean toward the jar, eyes half shut; never a hand at the nose); THE BUTTON: one OPEN
//                   mitten flat on the big red button (buttonAt.reach / press) ON "Now" 283 (and 699 for the loop).
//   SCI B           (THE MINI CINEMA: shots 1, 2, 3, 5; THE DOMINO ROW: shot 4) holds THE TRAY: a FLAT round tray in BOTH mittens at CHEST
//                   height (never lower), the four cotton pads on it once they hop (trayAt.pads), tipping toward THE FEAR JAR 154-178.
//                   Shot 4: the first domino: a sniff lean toward the row jar, then THE CUTE SCARED FACE pop ON 558 (wide round eyes, raised
//                   brows, a tiny closed "o" mouth, a forehead sweat drop).
// Every blob: short SLEEVED arms bent at the elbow (2-bone IK at fixed lengths), round cream MITTENS (no thumb, no fingers). No tongue, no open
// mouth, nothing hose- / tube- / stick-like.
// LEAD PLACEHOLDER. agent c BUILDS + tunes the poses, the tray, the hop, the button press, the domino pop.
import { Place } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, lerp, mixP } from "./cast_kit";
import { V3, FS_PAL, FPS, k1, SciWho, SCI_SC, sciPt, buttonPt, sciBlinkAt, sniffAt, scaredAt, sweatAt, buttonAt, trayAt } from "./story";
import { CamB, cardOf, unitW, Card } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { windowed, bbOf, fkey, sm } from "./cast_tn_kit";
import { drawMitt } from "./cast_fs_bean";

const P = FS_PAL;
const LT = -2.3;
const u = UM;
const X0 = 300, Y0 = 975;
/** figure metres (y up from the soles) -> card units */
const T = (x: number, y: number): P2 => [X0 + x * u, Y0 - y * u];
const cl = (v: number) => Math.max(0, Math.min(1, v));

/** the blob (figure metres): a ROUND WIDE body (never a capsule), the face high on it, short arms from low shoulders */
const G = { rx: 0.33, ry: 0.4, cy: 0.42, eyeX: 0.115, eyeY: 0.585, erx: 0.05, ery: 0.06, mouthY: 0.465, sh: [0.25, 0.36] as P2, l1: 0.13, l2: 0.13, aw: 0.085 };
/** THE TRAY (figure metres): a flat round tray held level at chest height in front of the body */
const TRAY_C: P2 = [0, 0.28], TRAY_W = 0.44, TRAY_H = 0.1;
type Hand = { W: P2; fl: number; a: number; bk?: boolean };
type Tray = { c: P2; rot: number; pads: number };
type SciS = { who: SciWho; lean: number; lid: number; look: P2; brows: [number, number]; m: "smile" | "flat" | "o"; blush: number; wide: number; sweat: number; R: Hand; L: Hand; rot: number; tray: Tray | null };
const ik2 = (S: P2, W: P2, L1: number, L2: number, sd: number): [P2, P2] => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d0 = Math.hypot(dx, dy) || 1e-6, d = Math.min(Math.max(d0, Math.abs(L1 - L2) + 1e-3), (L1 + L2) * 0.97);
  const ux = dx / d0, uy = dy / d0, Wc: P2 = [S[0] + ux * d, S[1] + uy * d];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), mx = S[0] + ux * a, my = S[1] + uy * a;
  const e1: P2 = [mx - uy * h, my + ux * h], e2: P2 = [mx + uy * h, my - ux * h];
  // the elbow bends OUTWARD + DOWN (away from the face)
  const score = (e: P2) => sd * (e[0] - S[0]) - 0.8 * (e[1] - S[1]);
  return [score(e1) >= score(e2) ? e1 : e2, Wc];
};
const mixH = (a: Hand, b: Hand, k: number): Hand => ({ W: mixP(a.W, b.W, k), fl: lerp(a.fl, b.fl, k), a: lerp(a.a, b.a, k), bk: k < 0.001 ? a.bk : k > 0.999 ? b.bk : false });

const sciState = (id: number, t: number, who: SciWho): SciS => {
  const A = who === "sciA", bl = sciBlinkAt(t, who), sn = sm(sniffAt(t, who)), sc = scaredAt(t, who);
  const s: SciS = { who, lean: 0, lid: sc > 0.5 ? 0 : bl, look: A ? [-0.5, 0.1] : [-0.4, 0.05], brows: [0, 0], m: "smile", blush: 0.35, wide: 0, sweat: sweatAt(t, who),
    // REST: HANDS BEHIND THE BACK (only the short coat sleeves show at the sides, drawn BEHIND the body: no dangling hand, nothing low)
    R: { W: [-0.3, 0.2], fl: 0, a: -2.6, bk: true }, L: { W: [0.3, 0.2], fl: 0, a: 2.6, bk: true }, rot: 0, tray: null };
  // THE SNIFF: a lean toward the jar (SCI A: screen-left toward BEAN's stand; SCI B on the row: screen-right toward the row stand)
  if (sn > 0.001) { const dir = A ? -1 : 1; s.lean = dir * sn; s.rot = -dir * 0.08 * sn; s.lid = Math.max(s.lid, 0.8 * sn); s.look = mixP(s.look, [dir * 0.6, 0.3], sn); s.m = "flat"; }
  // THE CUTE SCARED FACE (SCI B's domino pop)
  // (after the sniff: a scared-wide eye is always fully OPEN, never half-lidded)
  if (sc > 0.001) { const k = sm(sc); s.wide = k; s.brows = [-10 * k, -10 * k]; if (k > 0.3) s.m = "o"; s.look = mixP(s.look, [0, 0], k); s.lid *= 1 - k; }
  // THE BUTTON (SCI A): the screen-LEFT OPEN mitten flat on the big red button
  if (A) {
    const Bt = buttonAt(t), p = sciDrawPt("sciA", id, t);
    // at THE BUTTON spot its screen-left mitten RESTS on the console's top rim beside the button (a smooth round mitten: never dangling
    // into the console's body), eased in over the hop
    const uS = id === 2 ? k1(t * FPS, [[262, 0], [274, 1]]) : 1;
    if (p && uS > 0.001) {
      const b = buttonPt();
      s.R = mixH(s.R, { W: [Math.max(-0.4, (b[0] + 0.15 - p[0]) / SCI_SC), Math.max(0.3, (b[1] + 0.045 - p[1]) / SCI_SC)], fl: 1, a: -1.85 }, sm(uS));
    }
    if (p && Bt.reach > 0.001) {
      // the OPEN palm lies flat ON the button top, the four equal lobes pointing screen-left + down (a slap, never a raised hand)
      const b = buttonPt(), bx = (b[0] - p[0]) / SCI_SC, by = (b[1] - p[1] + 0.035 - 0.025 * Bt.press) / SCI_SC;
      s.R = mixH(s.R, { W: [Math.max(-0.4, bx + 0.05), Math.max(by, 0.3)], fl: 1, a: -2.5 }, sm(Bt.reach));
      s.look = mixP(s.look, [-0.6, 0.4], sm(Bt.reach));
    }
  }
  // THE TRAY (SCI B): both mittens on its rim at chest height; tipping toward THE FEAR JAR (screen-left)
  if (!A) {
    const Tr = trayAt(t);
    if (Tr.held > 0) {
      // (tips toward THE FEAR JAR, screen-right + back; the raised rim stays well under the mouth)
      const tl = sm(Tr.tilt), c: P2 = [TRAY_C[0] + 0.05 * tl, TRAY_C[1]], rot = 0.22 * tl;
      s.tray = { c, rot, pads: Tr.pads };
      const hw = TRAY_W / 2 + 0.01;
      s.R = { W: [c[0] - hw * Math.cos(rot), c[1] + hw * Math.sin(rot)], fl: 0, a: 0.7 };
      s.L = { W: [c[0] + hw * Math.cos(rot), c[1] - hw * Math.sin(rot)], fl: 0, a: -0.7 };
      if (tl > 0.1) s.look = mixP(s.look, [0.6, 0.3], tl);
    }
  }
  return s;
};
const ellP = (x: number, y: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o.push([x + rx * Math.cos(a), y + ry * Math.sin(a)]); } return o; };
/** a cute round eye: white, a big dark pupil + two shines, a skin upper lid; wide grows it (THE SCARED FACE) */
const sciEye = (p: Pen, x: number, y: number, s: SciS, skin: string) => {
  const g = 1 + 0.35 * s.wide, rx = G.erx * u * g, ry = G.ery * u * g, E = ellP(x, y, rx, ry), lid = cl(s.lid);
  const R = rx * (0.6 - 0.12 * s.wide), ix = x + s.look[0] * rx * 0.3, iy = y + 3 + s.look[1] * ry * 0.25;
  p.poly(E, "#ffffff", 0);
  p.clip(E, () => {
    p.ell(ix, iy, R, R * 1.06, "#2a1a3a", 0);
    p.ell(ix - R * 0.36, iy - R * 0.4, R * 0.33, R * 0.33, "#ffffff", 0);
    p.ell(ix + R * 0.32, iy + R * 0.32, R * 0.15, R * 0.15, "#ffffff", 0);
    if (lid > 0.01) { const yl = y - ry + 2 * ry * lid; p.poly([[x - rx - 4, y - ry - 4], [x + rx + 4, y - ry - 4], [x + rx + 4, yl], [x - rx - 4, yl]], skin, 0); }
  });
  p.poly(E, null, 4.6);
  if (lid > 0.01) { const yl = y - ry + 2 * ry * lid, wl = rx * Math.sqrt(Math.max(0, 1 - ((yl - y) / ry) ** 2)); p.stroke([[x - wl - 1, yl], [x + wl + 1, yl]], 5.5); }
};
/** THE TRAY: a flat round tray seen nearly edge-on (a soft rim), the cotton pads on it */
const drawTray = (p: Pen, tr: Tray, TF: (x: number, y: number) => P2) => {
  const c = TF(tr.c[0], tr.c[1]), w = TRAY_W * u, h = TRAY_H * u;
  local(p, c[0], c[1], tr.rot, () => {
    if (tr.pads > 0.001) for (let i = 0; i < 4; i++) p.ell((-0.3 + 0.2 * i) * w, -h * 0.5, 0.062 * u, 0.042 * u, P.pad, 4);
    p.ell(0, 0, w / 2, h / 2, P.trayDk, 4.5);
    p.ell(0, -h * 0.12, w / 2 - 6, h / 2 - 6, P.tray, 0);
    p.ell(-w * 0.15, -h * 0.2, w * 0.15, h * 0.12, rgba("#ffffff", 0.4), 0);
  });
};
const drawSci = (p: Pen, s: SciS) => {
  const olS = p.ol; p.ol = 5;
  const [c0, c1] = s.who === "sciA" ? [P.sci, P.sciDk] : [P.sciB, P.sciBDk];
  const lx = 0.04 * s.lean;
  const TF = (x: number, y: number) => T(x + lx * Math.max(0, y - 0.2) * 2, y);
  // little legs to the floor, pale trousers, round shoes
  for (const sd of [-1, 1]) {
    const top = TF(sd * 0.11, 0.12), bot = T(sd * 0.11, 0.04);
    p.g.lineCap = "round"; p.stroke([top, bot], 0.1 * u + 9, INK); p.stroke([top, bot], 0.1 * u, P.coatDk);
    p.ell(bot[0] + sd * 0.02 * u, bot[1], 0.07 * u, 0.045 * u, P.trayDk, 4.5);
  }
  const arm = (sd: number, H: Hand): P2[] => { const S: P2 = [sd * G.sh[0], G.sh[1]], [E, Wq] = ik2(S, H.W, G.l1, G.l2, sd); return thru(TF(S[0], S[1]), TF(E[0], E[1]), TF(Wq[0], Wq[1]), 14); };
  // hands BEHIND THE BACK: the sleeves first (the body covers the hands)
  for (const H of [s.R, s.L]) if (H.bk) { const pts = arm(H === s.R ? -1 : 1, H); p.g.lineCap = "round"; p.stroke(pts, G.aw * u + 9, INK); p.stroke(pts, G.aw * u, P.coat); }
  const body: P2[] = [];
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; body.push(TF(G.rx * Math.cos(a), G.cy + G.ry * Math.sin(a))); }
  p.shadedFill(body, c0, c1, LT, G.rx * u, 0.42);
  // THE LAB COAT: the lower body in white with a V collar + two flat pockets (no text, no badge)
  p.clip(body, () => {
    p.poly([TF(-G.rx - 0.05, 0.3), TF(-0.07, 0.3), TF(0, 0.2), TF(0.07, 0.3), TF(G.rx + 0.05, 0.3), TF(G.rx + 0.05, -0.05), TF(-G.rx - 0.05, -0.05)], P.coat, 4);
    for (const sd of [-1, 1]) p.poly(rrect(TF(sd * 0.17 - 0.06, 0)[0], TF(0, 0.15)[1], TF(sd * 0.17 + 0.06, 0)[0], TF(0, 0.07)[1], 0.015 * u), P.coatDk, 3);
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // the round LAB GOGGLES pushed up on the forehead (a strap + two tinted lenses: clearly above the eyes)
  { const gy = G.cy + G.ry * 0.82; p.g.lineCap = "round"; p.stroke([TF(-G.rx * 0.62, gy - 0.02), TF(0, gy + 0.005), TF(G.rx * 0.62, gy - 0.02)], 0.03 * u, P.goggleRim);
    for (const sd of [-1, 1]) { const q = TF(sd * 0.085, gy); p.ell(q[0], q[1], 0.06 * u, 0.042 * u, rgba(P.goggle, 0.95), 5); p.ell(q[0] - 0.018 * u, q[1] - 0.012 * u, 0.018 * u, 0.01 * u, rgba("#ffffff", 0.8), 0); } }
  // the face
  const fc = TF(0, G.eyeY);
  local(p, fc[0], fc[1], s.rot, () => {
    const ex = G.eyeX * u;
    for (const sd of [-1, 1]) p.ell(sd * ex * 1.45, G.ery * u * 1.25, G.erx * u * 0.75, G.erx * u * 0.42, rgba("#ff7a9a", 0.2 + 0.5 * s.blush), 0);
    for (const sd of [-1, 1]) {
      sciEye(p, sd * ex, 0, s, c0);
      const bw = sd < 0 ? s.brows[0] : s.brows[1], by = -G.ery * u * (1 + 0.35 * s.wide) - 16;
      p.g.lineCap = "round"; p.stroke(thru([sd * ex - sd * 18, by + bw], [sd * ex, by - 5 + bw * 0.6], [sd * ex + sd * 18, by - 2 + bw], 8), 6.5);
    }
    const my = (G.eyeY - G.mouthY) * u, mw = 0.06 * u;
    if (s.m === "flat") p.stroke([[-mw * 0.65, my], [mw * 0.65, my]], 6.5);
    else if (s.m === "o") p.ell(0, my + 4, 7, 9, P.oMouth, 4.5);
    else p.stroke(thru([-mw, my - 0.012 * u], [0, my + 0.028 * u], [mw, my - 0.012 * u], 10), 6);
    // forehead SWEAT teardrops (1-2)
    const n = s.sweat > 0.6 ? 2 : s.sweat > 0.05 ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const x = (i ? -0.13 : 0.14) * u, y = -0.12 * u, r = 9, pts: P2[] = [];
      for (let j = 0; j <= 24; j++) { const a = (j / 24) * Math.PI * 2, pull = Math.max(0, -Math.sin(a)); pts.push([x + r * Math.cos(a) * (1 - 0.75 * pull), y + r * Math.sin(a) - pull * r * 0.9]); }
      p.poly(pts, P.sweat, 3.5); p.dot(x - 3, y - 1, 2.6, P.sweatHi);
    }
  });
  // the ARMS: short, bent, coat-sleeved; the tray between the body and the mittens
  if (s.tray) drawTray(p, s.tray, TF);
  for (const H of [s.R, s.L]) { if (H.bk) continue; const pts = arm(H === s.R ? -1 : 1, H); p.stroke(pts, G.aw * u + 9, INK); p.stroke(pts, G.aw * u, P.coat); }
  for (const H of [s.R, s.L]) if (!H.bk) drawMitt(p, TF(H.W[0], H.W[1]), H.a, 1.25, H.fl);
  p.ol = olS;
};
/** a scientist's card (soles on the floor) or null when not in the shot */
/** where a scientist is DRAWN: story sciPt (SCI_A_BUTTON stands BESIDE + in front of THE BUTTON CONSOLE); SCI A's hop (shot 2, 258-272)
 *  passes in FRONT of the console, bulging toward the lens. */
const sciDrawPt = (who: SciWho, id: number, t: number): V3 | null => {
  const p = sciPt(who, id, t);
  if (!p || who !== "sciA") return p;
  const u = id === 2 ? k1(t * FPS, [[258, 0], [272, 1]]) : 1;
  return [p[0], p[1], p[2] + 0.22 * Math.sin(Math.PI * u)];
};
const sciCard = (id: number, t: number, who: SciWho, C: V3): Card | null => { const p = sciDrawPt(who, id, t); return p ? cardOf(p, SCI_SC, C) : null; };
/** (fx / overlays) a scientist's head (eyes) centre (world) or null */
export const sciHeadAt = (id: number, t: number, who: SciWho, C: V3): V3 | null => {
  const K = sciCard(id, t, who, C);
  return K ? unitW(K, T(0.032 * sciState(id, t, who).lean, G.eyeY)) : null;
};
/** (fx) THE TRAY's top centre (world) or null (SCI B, while held) */
export const trayPt = (id: number, t: number, C: V3): V3 | null => {
  const K = sciCard(id, t, "sciB", C), s = sciState(id, t, "sciB");
  return K && s.tray ? unitW(K, T(s.tray.c[0], s.tray.c[1] + TRAY_H / 2)) : null;
};
export const sciCards = (out: Place[], B: CamB, id: number, t: number, C: V3) => {
  for (const who of ["sciA", "sciB"] as SciWho[]) {
    const K = sciCard(id, t, who, C);
    if (!K) continue;
    const s = sciState(id, t, who), m = (G.rx + 0.5) * u;
    windowed(out, B, `fsSci|${who}|${id}|${fkey(s)}`, K, bbOf([[X0 - m, Y0 - (G.cy + G.ry + 0.2) * u], [X0 + m, Y0 + 0.05 * u]], 20), (p) => drawSci(p, s), { shadow: false, cap: 1600 });
  }
};
