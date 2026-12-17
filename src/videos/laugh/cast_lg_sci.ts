// OWNER: agent c (cast). THE TWO SCIENTISTS for "Laugh" (shots 2 + 3): camera-facing window cards, pure functions of (id, t) keyed off story
// spyAt / clipboardAt / memeAt / sciBlinkAt.
//   SCI A + SCI B   two ROUND WIDE friendly blobs (sci / sciDk = A, sciB / sciBDk = B) in white LAB COATS (coat: a soft coat band with two
//                   flat pockets, no text), round LAB GOGGLES on their foreheads (goggle / goggleRim) and BIG OVER-EAR HEADPHONES (a soft
//                   band over the top + two fat round cups on the sides: phones / phonesDk / phonesPad; NO cable, NO wire, nothing hanging).
//                   They stand on a hidden low step (SCI_STEP) BEHIND THE ROUND BUSH (sets) and PEEK over its top (spyAt.peekA / peekB:
//                   ducked fully behind it at 0), a little sneaky tiptoe bob while rising, LISTEN (one OPEN mitten pressed to a headphone
//                   cup at head height, eyes narrowed), a small listening nod.
//   THE CLIPBOARD   (SCI B) a FLAT board held at CHEST height (never pointing up), its back to the lens while writing; its sheet = a few
//                   scribble lines (NO text: "NOT FUNNY" is ov_labels' tag). SCI B scribbles with a FAT SHORT CRAYON held FLAT in its mitten
//                   (spyAt.scribble). THE MEME: the board slowly turns round to face the lens (clipboardAt.flip 568-576), then SCI B's ONE
//                   slow DEADPAN look into the lens (clipboardAt.deadpan 578-600: flat lids, a flat closed mouth).
// Every blob: short SLEEVED arms bent at the elbow (2-bone IK at fixed lengths), round cream MITTENS (no thumb, no fingers). No tongue, no open
// mouth. Never behind anyone's hips (they stand screen-right of the friends, behind the bush).
// BUILT (agent c): risen they stand TALL on tiptoe (RISE) so the eyes, the mouth and the board's top clear the bush; ducked (DUCK) they are
// fully hidden. SCI B holds the board TRAY-LIKE (tipped, its back to the lens) in its LEFT mitten below its mouth and scribbles with the
// crayon in its RIGHT; the listening mitten reaches the cup round the OUTSIDE of the face. THE FLIP: the board swings out to SCI B's
// screen-RIGHT side (beside the face, never across it), turning edge-on at the half-way point and showing its scribbled sheet to the lens.
import { Place } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, lerp, mixP } from "./cast_kit";
import { V3, LG_PAL, FPS, SciWho, spyAt, clipboardAt, sciBlinkAt, sciPt, k1 } from "./story";
import { CamB, cardOf, unitW, Card } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { windowed, bbOf, fkey, sm } from "./cast_tn_kit";
import { drawMitt } from "./cast_lg_bean";

const P = LG_PAL;
const LT = -2.3;
const u = UM;
const X0 = 300, Y0 = 975;
/** figure metres (y up from the soles) -> card units */
const T = (x: number, y: number): P2 => [X0 + x * u, Y0 - y * u];

/** the blob (figure metres): a ROUND WIDE body (never a capsule), the face high on it, short arms from low shoulders */
const G = { rx: 0.33, ry: 0.4, cy: 0.42, eyeX: 0.115, eyeY: 0.585, erx: 0.05, ery: 0.06, mouthY: 0.465, sh: [0.25, 0.36] as P2, l1: 0.13, l2: 0.13, aw: 0.085 };
/** risen (tiptoe, the face + the board's top clear the bush top) / ducked (fully hidden behind it) */
const RISE = 0.3, DUCK = 0.7;
/** THE CLIPBOARD (figure metres): the tray pose (tipped, its back to the lens, below the mouth) + the flipped pose (beside the face, screen-right) */
const CB_W = 0.34, CB_H = 0.42, TRAY: P2 = [0.03, 0.27], SIDE: P2 = [0.52, 0.56], TRAY_SY = 0.42;
type Clip = { c: P2; sx: number; sy: number; front: boolean; write: number; crayon: P2 | null };
type Hand = { W: P2; fl: number; a: number };
type SciS = { who: SciWho; up: number; lid: number; look: P2; brows: [number, number]; m: "smile" | "flat" | "focus"; blush: number; R: Hand; L: Hand; rot: number; clip: Clip | null };
const ik2 = (S: P2, W: P2, L1: number, L2: number, sd: number): [P2, P2] => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d0 = Math.hypot(dx, dy) || 1e-6, d = Math.min(Math.max(d0, Math.abs(L1 - L2) + 1e-3), (L1 + L2) * 0.97);
  const ux = dx / d0, uy = dy / d0, Wc: P2 = [S[0] + ux * d, S[1] + uy * d];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), mx = S[0] + ux * a, my = S[1] + uy * a;
  const e1: P2 = [mx - uy * h, my + ux * h], e2: P2 = [mx + uy * h, my - ux * h];
  // the elbow bends OUTWARD + DOWN (away from the face)
  const score = (e: P2) => sd * (e[0] - S[0]) - 0.8 * (e[1] - S[1]);
  return [score(e1) >= score(e2) ? e1 : e2, Wc];
};
/** a 2-stage move a -> m -> b (u 0..1): routes a hand round the OUTSIDE of the face */
const via = (a: P2, m: P2, b: P2, k: number): P2 => (k <= 0 ? a : k >= 1 ? b : k < 0.5 ? mixP(a, m, sm(k * 2)) : mixP(m, b, sm(k * 2 - 1)));
const mixH = (a: Hand, b: Hand, k: number, W?: P2): Hand => ({ W: W ?? mixP(a.W, b.W, k), fl: lerp(a.fl, b.fl, k), a: lerp(a.a, b.a, k) });

const sciState = (t: number, who: SciWho): SciS => {
  const f = t * FPS, S = spyAt(t), Cb = clipboardAt(t), bl = sciBlinkAt(t, who);
  const peek = who === "sciA" ? S.peekA : S.peekB, pk = sm(peek);
  // the sneaky rise: a little tiptoe bob only while rising (0 when settled)
  const up = lerp(-DUCK, RISE, pk) + 0.02 * S.tiptoe * Math.sin(Math.PI * pk);
  const A = who === "sciA";
  // looking toward the friends (screen-left); a small loop-safe listening nod
  const s: SciS = { who, up, lid: bl, look: [-0.55, 0.1], brows: [0, 0], m: "smile", blush: 0.35, R: { W: [-0.17, 0.25], fl: 0, a: 0.5 }, L: { W: [0.17, 0.25], fl: 0, a: -0.5 }, rot: 0.025 * S.nod * pk, clip: null };
  // LISTEN: the screen-LEFT OPEN mitten pressed flat to its headphone cup (reached round the outside of the face), eyes narrowed
  const CUP: Hand = { W: [-(G.rx + 0.05), G.eyeY - 0.06], fl: 1, a: 0.3 };
  const WP: P2 = [-(G.rx + 0.06), 0.3];
  if (S.listen > 0.001) {
    const k = Math.min(1, S.listen / 0.6);
    s.R = mixH(s.R, CUP, sm(k), via(s.R.W, WP, CUP.W, k));
    s.lid = Math.max(s.lid, 0.34 * sm(k)); s.brows = [8 * sm(k), 3 * sm(k)]; s.m = k > 0.5 ? "focus" : s.m;
  }
  if (!A && Cb.held > 0) {
    // THE BOARD: tray-like in the LEFT mitten (its right edge) below the mouth; the RIGHT mitten scribbles with the crayon
    const fk = Cb.flip, sw = sm(cl((fk - 0.05) / 0.6)), lift = sm(cl((fk - 0.35) / 0.6));
    const c: P2 = [lerp(TRAY[0], SIDE[0], sw), lerp(TRAY[1], SIDE[1], lift)];
    const sx = Math.max(0.06, Math.abs(Math.cos(Math.PI * fk))), sy = lerp(TRAY_SY, 1, sm(fk));
    const wr = Cb.write, cr: P2 = [0.0 + 0.07 * Math.sin(f * 0.9) * wr, TRAY[1] + 0.02 + 0.025 * Math.cos(f * 1.3) * wr];
    s.clip = { c, sx, sy, front: fk > 0.5, write: wr, crayon: wr > 0.02 ? cr : null };
    // the LEFT mitten grips the board's outer edge (tray) -> its lower-left corner (beside the face)
    const gT: P2 = [TRAY[0] + CB_W * 0.5, TRAY[1]], gS: P2 = [SIDE[0] - CB_W * 0.32, SIDE[1] - CB_H * 0.4];
    s.L = { W: mixP(gT, gS, sm(fk)), fl: 0, a: lerp(-0.9, -0.4, sm(fk)) };
    if (wr > 0.001) {
      const K: Hand = { W: cr, fl: 0, a: 0.9 };
      const from = s.R, high = from.W[1] > 0.45;
      s.R = mixH(from, K, sm(wr), high ? via(from.W, WP, cr, wr) : mixP(from.W, cr, sm(wr)));
      s.lid = Math.max(s.lid, 0.3 * wr); s.look = mixP(s.look, [0.1, 0.8], sm(wr)); s.m = "focus";
    }
    if (Cb.deadpan > 0.001) {
      // THE SLOW DEADPAN LOOK into the lens: flat heavy lids, pupils dead centre, a flat closed mouth, a tiny slow head turn
      const k = sm(Cb.deadpan);
      s.lid = Math.max(s.lid, 0.5 * k); s.look = mixP(s.look, [0, 0.05], k); s.brows = [lerp(s.brows[0], 2, k), lerp(s.brows[1], 2, k)];
      s.m = k > 0.35 ? "flat" : s.m; s.blush = lerp(s.blush, 0.08, k); s.rot += 0.035 * k;
    }
  }
  if (A && f >= 502) s.look = [-0.6, 0.05];
  void k1;
  return s;
};
const cl = (v: number) => Math.max(0, Math.min(1, v));
const drawClip = (p: Pen, c: Clip, TF: (x: number, y: number) => P2) => {
  const ctr = TF(c.c[0], c.c[1]), w = CB_W * u * c.sx, h = CB_H * u * c.sy;
  local(p, ctr[0], ctr[1], 0, () => {
    p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, Math.min(10, w * 0.2)), c.front ? P.clip : P.clipDk, 5);
    if (c.front) {
      // the sheet: a few scribble LINES (no text: "NOT FUNNY" is ov_labels' tag)
      p.poly(rrect(-w * 0.42, -h * 0.38, w * 0.42, h * 0.44, 4), P.clipPaper, 3);
      p.g.lineCap = "round";
      for (let i = 0; i < 4; i++) { const y = -h * 0.2 + i * h * 0.15, pts: P2[] = []; for (let j = 0; j <= 10; j++) pts.push([-w * 0.32 + j * w * 0.064, y + 4 * Math.sin(j * 1.7 + i)]); p.stroke(pts, 4, P.clipLine); }
      p.poly(rrect(-w * 0.16, -h / 2 - 8, w * 0.16, -h / 2 + 12, 5), P.clipDk, 3.5);
    } else {
      // its back: a plain board with a soft sheen (tipped toward SCI B)
      p.ell(-w * 0.18, -h * 0.12, w * 0.22, h * 0.14, rgba("#ffffff", 0.18), 0);
    }
  });
};
/** THE CRAYON: FAT + SHORT, lying FLAT (sideways) across the mitten, its tip toward the board */
const drawCrayon = (p: Pen, W: P2) => local(p, W[0], W[1] - 0.035 * u, 0.12, () => {
  p.poly(rrect(-0.06 * u, -0.022 * u, 0.045 * u, 0.022 * u, 8), P.crayon, 4);
  p.stroke([[-0.03 * u, -0.022 * u], [-0.03 * u, 0.022 * u]], 3, P.crayonDk);
  p.poly([[0.045 * u, -0.02 * u], [0.075 * u, 0], [0.045 * u, 0.02 * u]], P.crayonDk, 3.5);
});
const ellP = (x: number, y: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o.push([x + rx * Math.cos(a), y + ry * Math.sin(a)]); } return o; };
/** a cute round eye (Pen-space only: clip + fills go through the pen's transform): white, a big dark pupil + two shines, a skin upper lid */
const sciEye = (p: Pen, x: number, y: number, s: SciS, skin: string) => {
  const rx = G.erx * u, ry = G.ery * u, E = ellP(x, y, rx, ry), lid = cl(s.lid);
  const R = rx * 0.6, ix = x + s.look[0] * rx * 0.3, iy = y + 3 + s.look[1] * ry * 0.25;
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
const drawSci = (p: Pen, s: SciS) => {
  const olS = p.ol; p.ol = 5;
  const [c0, c1] = s.who === "sciA" ? [P.sci, P.sciDk] : [P.sciB, P.sciBDk], up = s.up;
  const TF = (x: number, y: number) => T(x, y + up);
  // little legs down to the hidden step (never a floating blob), pale trousers, round shoes
  for (const sd of [-1, 1]) {
    const top = TF(sd * 0.11, 0.12), bot = T(sd * 0.11, 0.06);
    if (bot[1] > top[1]) { p.g.lineCap = "round"; p.stroke([top, bot], 0.1 * u + 9, INK); p.stroke([top, bot], 0.1 * u, P.coatDk); }
    p.ell(bot[0] + sd * 0.02 * u, bot[1] + 0.01 * u, 0.07 * u, 0.045 * u, P.phonesPad, 4.5);
  }
  const body: P2[] = [];
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; body.push(TF(G.rx * Math.cos(a), G.cy + G.ry * Math.sin(a))); }
  p.shadedFill(body, c0, c1, LT, G.rx * u, 0.42);
  // THE LAB COAT: the lower body in white with a V collar + two flat pockets (no text, no badge)
  p.clip(body, () => {
    const cy = TF(0, 0.3)[1];
    p.poly([TF(-G.rx - 0.05, 0.3), TF(-0.07, 0.3), TF(0, 0.2), TF(0.07, 0.3), TF(G.rx + 0.05, 0.3), TF(G.rx + 0.05, -0.05), TF(-G.rx - 0.05, -0.05)], P.coat, 4);
    for (const sd of [-1, 1]) p.poly(rrect(TF(sd * 0.17 - 0.06, 0)[0], TF(0, 0.15)[1], TF(sd * 0.17 + 0.06, 0)[0], TF(0, 0.07)[1], 0.015 * u), P.coatDk, 3);
    void cy;
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // the round LAB GOGGLES pushed up on the forehead (a strap + two tinted lenses: clearly above the eyes)
  { const gy = G.cy + G.ry * 0.82; p.g.lineCap = "round"; p.stroke([TF(-G.rx * 0.62, gy - 0.02), TF(0, gy + 0.005), TF(G.rx * 0.62, gy - 0.02)], 0.03 * u, P.goggleRim);
    for (const sd of [-1, 1]) { const q = TF(sd * 0.085, gy); p.ell(q[0], q[1], 0.06 * u, 0.042 * u, rgba(P.goggle, 0.95), 5); p.ell(q[0] - 0.018 * u, q[1] - 0.012 * u, 0.018 * u, 0.01 * u, rgba("#ffffff", 0.8), 0); } }
  // THE HEADPHONES: a soft padded band over the top + two fat round cups at the sides (NO cable, nothing hanging)
  p.g.lineCap = "round";
  const band = thru(TF(-G.rx - 0.01, G.eyeY + 0.02), TF(0, G.cy + G.ry + 0.065), TF(G.rx + 0.01, G.eyeY + 0.02), 18);
  p.stroke(band, 0.05 * u + 9, INK); p.stroke(band, 0.05 * u, P.phones);
  for (const sd of [-1, 1]) { const q = TF(sd * (G.rx + 0.01), G.eyeY - 0.02); p.ell(q[0], q[1], 0.065 * u, 0.09 * u, P.phones, 5); p.ell(q[0] - sd * 0.03 * u, q[1], 0.025 * u, 0.065 * u, P.phonesPad, 0); p.ell(q[0] + sd * 0.012 * u, q[1] - 0.04 * u, 0.022 * u, 0.015 * u, rgba("#ffffff", 0.5), 0); }
  // the face
  const fc = TF(0, G.eyeY);
  local(p, fc[0], fc[1], s.rot, () => {
    const ex = G.eyeX * u;
    for (const sd of [-1, 1]) p.ell(sd * ex * 1.45, G.ery * u * 1.25, G.erx * u * 0.75, G.erx * u * 0.42, rgba("#ff7a9a", 0.2 + 0.5 * s.blush), 0);
    for (const sd of [-1, 1]) {
      sciEye(p, sd * ex, 0, s, c0);
      const bw = sd < 0 ? s.brows[0] : s.brows[1], by = -G.ery * u - 16;
      // brows: inner end lowered by bw (concentration), never a scowl past 8
      p.g.lineCap = "round"; p.stroke(thru([sd * ex - sd * 18, by + bw], [sd * ex, by - 5 + bw * 0.3], [sd * ex + sd * 18, by - 2], 8), 6.5);
    }
    const my = (G.eyeY - G.mouthY) * u, mw = 0.06 * u;
    if (s.m === "flat") p.stroke([[-mw * 0.65, my], [mw * 0.65, my]], 6.5);
    else if (s.m === "focus") p.stroke(thru([-mw * 0.55, my], [0, my + 0.012 * u], [mw * 0.55, my - 0.006 * u], 10), 6);
    else p.stroke(thru([-mw, my - 0.012 * u], [0, my + 0.028 * u], [mw, my - 0.012 * u], 10), 6);
  });
  // the ARMS: short, bent, coat-sleeved; the board between the body and the holding mitten
  const arm = (sd: number, H: Hand): P2[] => { const S: P2 = [sd * G.sh[0], G.sh[1]], [E, Wq] = ik2(S, H.W, G.l1, G.l2, sd); return thru(TF(S[0], S[1]), TF(E[0], E[1]), TF(Wq[0], Wq[1]), 14); };
  if (s.clip) drawClip(p, s.clip, TF);
  for (const H of [s.R, s.L]) { const pts = arm(H === s.R ? -1 : 1, H); p.stroke(pts, G.aw * u + 9, INK); p.stroke(pts, G.aw * u, P.coat); }
  if (s.clip && s.clip.crayon) drawCrayon(p, TF(s.R.W[0], s.R.W[1]));
  for (const H of [s.R, s.L]) drawMitt(p, TF(H.W[0], H.W[1]), H.a, 1.25, H.fl);
  p.ol = olS;
};
/** a scientist's card (soles on the hidden step) or null when not in the shot */
const sciCard = (id: number, t: number, who: SciWho, C: V3): Card | null => (spyAt(t).sci > 0 && (id === 2 || id === 3) ? cardOf(sciPt(who), 1, C) : null);
/** (fx / overlays) a scientist's head (eyes) centre (world) or null */
export const sciHeadAt = (id: number, t: number, who: SciWho, C: V3): V3 | null => {
  const K = sciCard(id, t, who, C);
  return K ? unitW(K, T(0, G.eyeY + sciState(t, who).up)) : null;
};
/** (fx / overlays) THE CLIPBOARD's centre (world) or null */
export const clipAt = (id: number, t: number, C: V3): V3 | null => {
  const K = sciCard(id, t, "sciB", C);
  { if (!K) return null; const c = sciState(t, "sciB"); const q = c.clip ? c.clip.c : TRAY; return unitW(K, T(q[0], q[1] + c.up)); }
};
export const sciCards = (out: Place[], B: CamB, id: number, t: number, C: V3) => {
  for (const who of ["sciA", "sciB"] as SciWho[]) {
    const K = sciCard(id, t, who, C);
    if (!K) continue;
    const s = sciState(t, who), m = (G.rx + 0.62) * u;
    windowed(out, B, `lgSci|${who}|${id}|${fkey(s)}`, K, bbOf([[X0 - m, Y0 - (G.cy + G.ry + Math.max(s.up, 0) + 0.25) * u], [X0 + m, Y0 + 0.05 * u]], 20), (p) => drawSci(p, s), { shadow: false, cap: 1600 });
  }
};
