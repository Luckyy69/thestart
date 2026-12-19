// OWNER: agent c (cast). THE BARISTA for "Eyetwitch": a camera-facing window card, a pure function of (id, t) keyed off story baristaPt /
// baristaAt / dialAt / baristaBlinkAt.
//   THE BARISTA   a ROUND WIDE friendly blob (barista / baristaDk) in a cream APRON (apron / apronDk: a soft bib + one flat pocket, no text)
//                 over a brick-red top (baristaTop), a little round CAP (cap) on top, DOT-ish cute round eyes, rosy cheeks, a happy closed smile.
//                 Card scale BARISTA_SC, standing at BARISTA_PT beside THE COUNTER at THE WALL DIAL (every shot; seen in C3cafe + the loop).
//                 THE DIAL TURN: its screen-LEFT (toward the dial) OPEN mitten flat on the dial's knob (dialAt.reach;
//                 the four equal lobes on the knob, turning it with a small wrist roll on dialAt.turn) ON "Now" 392 (and back 740-746 on the
//                 loop); the other mitten rests at its side. A tiny happy hop on the click. Loop-safe sway (baristaAt.sway).
// Short SLEEVED arms bent at the elbow (2-bone IK at fixed lengths), round cream MITTENS (no thumb, no fingers). No tongue, no open mouth,
// nothing hose- / tube- / stick-like. Never in front of a face; its hand never crosses its own face.
// LEAD PLACEHOLDER (the fearsmell scientist blob re-pointed). agent c BUILDS + tunes the pose, the apron, the dial reach.
import { Place } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, lerp, mixP } from "./cast_kit";
import { V3, ET_PAL, BARISTA_SC, baristaPt, dialPt, DIAL_R, baristaBlinkAt, baristaAt, dialAt } from "./story";
import { CamB, cardOf, unitW, worldU, ndc, Card } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { windowed, bbOf, fkey, sm } from "./cast_tn_kit";
import { drawMitt } from "./cast_et_bean";

const P = ET_PAL;
const LT = -2.3;
const u = UM;
const X0 = 300, Y0 = 975;
/** figure metres (y up from the soles) -> card units */
const T = (x: number, y: number): P2 => [X0 + x * u, Y0 - y * u];
const cl = (v: number) => Math.max(0, Math.min(1, v));

/** the blob (figure metres): a ROUND WIDE body (never a capsule), the face high on it, short arms from low shoulders */
const G = { rx: 0.33, ry: 0.4, cy: 0.42, eyeX: 0.115, eyeY: 0.585, erx: 0.05, ery: 0.06, mouthY: 0.465, sh: [0.25, 0.36] as P2, l1: 0.13, l2: 0.13, aw: 0.085 };
type Hand = { W: P2; fl: number; a: number };
type BarS = { lid: number; look: P2; brows: [number, number]; blush: number; R: Hand; L: Hand; rot: number; hop: number; shR: number };
const ik2 = (S: P2, W: P2, L1: number, L2: number, sd: number, down = 0.8): [P2, P2] => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d0 = Math.hypot(dx, dy) || 1e-6, d = Math.min(Math.max(d0, Math.abs(L1 - L2) + 1e-3), (L1 + L2) * 0.97);
  const ux = dx / d0, uy = dy / d0, Wc: P2 = [S[0] + ux * d, S[1] + uy * d];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), mx = S[0] + ux * a, my = S[1] + uy * a;
  const e1: P2 = [mx - uy * h, my + ux * h], e2: P2 = [mx + uy * h, my - ux * h];
  // the elbow bends OUTWARD + DOWN (away from the face)
  const score = (e: P2) => sd * (e[0] - S[0]) - down * (e[1] - S[1]);
  return [score(e1) >= score(e2) ? e1 : e2, Wc];
};
const mixH = (a: Hand, b: Hand, k: number): Hand => ({ W: mixP(a.W, b.W, k), fl: lerp(a.fl, b.fl, k), a: lerp(a.a, b.a, k) });

const barState = (id: number, t: number, C?: V3, vis = 1): BarS => {
  const Ba = baristaAt(t), D = dialAt(t);
  const s: BarS = { lid: baristaBlinkAt(t), look: [-0.3, 0.1], brows: [0, 0], blush: 0.45,
    // REST: short bent sleeves, the smooth round mittens resting at the body's SIDES (outside the silhouette; never in front of it)
    R: { W: [-0.45, 0.3], fl: 0, a: -2.0 }, L: { W: [0.45, 0.3], fl: 0, a: 2.0 }, rot: 0.03 * Ba.sway, hop: 0.03 * D.click, shR: 0 };
  // THE DIAL: the screen-LEFT OPEN mitten flat on the knob (the dial sits screen-left of the barista on the back wall)
  // (the dial as SEEN from the camera, on this card: the mitten lands on it on screen; always OUTSIDE the head, never beside an eye)
  if (Ba.reach * vis > 0.001) {
    let dx = -0.4, dy = 0.72;
    // (cam pass) the palm on the dial's lower-right RIM: the face + pointer stay readable
    if (C) { const dp = dialPt(), q = worldU(barCard(id, t, C), [dp[0] + 0.85 * DIAL_R, dp[1] - 0.7 * DIAL_R, dp[2]], C); dx = (q[0] - X0) / u; dy = (Y0 - q[1]) / u - 0.06 * sm(Ba.reach) * vis; }
    const k = sm(Ba.reach) * vis;
    const an = -1.0 - 0.3 * (D.turn - 0.5);
    // the PALM (not the wrist) lands on the dial face: the wrist sits just below-right of it
    const dialH: Hand = { W: [Math.min(-0.3, Math.max(-0.5, dx - 0.1 * Math.sin(an))), Math.max(0.5, Math.min(0.7, dy - 0.1 * Math.cos(an)))], fl: 1, a: an };
    // the path goes UP close beside its own body first (a fist at its side), then out onto the dial: never past a neighbour's head
    const mid: Hand = { W: [-0.27, 0.46], fl: 0.3, a: -1.2 };
    s.R = k < 0.5 ? mixH(s.R, mid, sm(k * 2)) : mixH(mid, dialH, sm((k - 0.5) * 2));
    s.shR = k;
    s.look = mixP(s.look, [-0.7, -0.2], k);
    s.rot += 0.06 * k;
    s.hop += 0.06 * k; // up on its toes for the high dial
  }
  return s;
};
const ellP = (x: number, y: number, rx: number, ry: number, n = 40): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o.push([x + rx * Math.cos(a), y + ry * Math.sin(a)]); } return o; };
/** a cute round eye: white, a big dark pupil + two shines, a skin upper lid */
const barEye = (p: Pen, x: number, y: number, s: BarS, skin: string) => {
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
const drawBar = (p: Pen, s: BarS) => {
  const olS = p.ol; p.ol = 5;
  const c0 = P.barista, c1 = P.baristaDk;
  const TF = (x: number, y: number) => T(x, y + s.hop);
  // little legs to the floor, round shoes
  for (const sd of [-1, 1]) {
    const top = TF(sd * 0.11, 0.12), bot = T(sd * 0.11, 0.04);
    p.g.lineCap = "round"; p.stroke([top, bot], 0.1 * u + 9, INK); p.stroke([top, bot], 0.1 * u, P.apronDk);
    p.ell(bot[0] + sd * 0.02 * u, bot[1], 0.07 * u, 0.045 * u, P.counterDk, 4.5);
  }
  const body: P2[] = [];
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; body.push(TF(G.rx * Math.cos(a), G.cy + G.ry * Math.sin(a))); }
  p.shadedFill(body, c0, c1, LT, G.rx * u, 0.42);
  // the brick-red top + THE APRON (a cream bib + one flat pocket, no text)
  p.clip(body, () => {
    p.poly([TF(-G.rx - 0.05, 0.36), TF(G.rx + 0.05, 0.36), TF(G.rx + 0.05, -0.05), TF(-G.rx - 0.05, -0.05)], P.baristaTop, 4);
    p.poly([TF(-0.16, 0.34), TF(0.16, 0.34), TF(0.22, -0.05), TF(-0.22, -0.05)], P.apron, 4);
    p.poly(rrect(TF(-0.08, 0)[0], TF(0, 0.2)[1], TF(0.08, 0)[0], TF(0, 0.12)[1], 0.015 * u), P.apronDk, 3);
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // the little round CAP
  { const q = TF(0, G.cy + G.ry * 0.92); p.ell(q[0], q[1], 0.17 * u, 0.07 * u, P.cap, 5); p.ell(q[0] + 0.12 * u, q[1] + 0.03 * u, 0.1 * u, 0.03 * u, P.cap, 4.5); }
  // the face
  const fc = TF(0, G.eyeY);
  local(p, fc[0], fc[1], s.rot, () => {
    const ex = G.eyeX * u;
    for (const sd of [-1, 1]) p.ell(sd * ex * 1.45, G.ery * u * 1.25, G.erx * u * 0.75, G.erx * u * 0.42, rgba("#ff7a9a", 0.2 + 0.5 * s.blush), 0);
    for (const sd of [-1, 1]) {
      barEye(p, sd * ex, 0, s, c0);
      const bw = sd < 0 ? s.brows[0] : s.brows[1], by = -G.ery * u - 16;
      p.g.lineCap = "round"; p.stroke(thru([sd * ex - sd * 18, by + bw], [sd * ex, by - 5 + bw * 0.6], [sd * ex + sd * 18, by - 2 + bw], 8), 6.5);
    }
    const my = (G.eyeY - G.mouthY) * u, mw = 0.06 * u;
    p.stroke(thru([-mw, my - 0.012 * u], [0, my + 0.028 * u], [mw, my - 0.012 * u], 10), 6);
  });
  // the ARMS: short, bent, red-sleeved
  const arm = (sd: number, H: Hand): P2[] => { const S: P2 = [sd * (G.sh[0] + (sd < 0 ? 0.06 * s.shR : 0)), G.sh[1] + (sd < 0 ? 0.12 * s.shR : 0)], [E, Wq] = ik2(S, H.W, G.l1, G.l2, sd, sd < 0 ? 0.8 * (1 - s.shR) : 0.8); return thru(TF(S[0], S[1]), TF(E[0], E[1]), TF(Wq[0], Wq[1]), 14); };
  for (const H of [s.R, s.L]) { const pts = arm(H === s.R ? -1 : 1, H); p.stroke(pts, G.aw * u + 9, INK); p.stroke(pts, G.aw * u, P.baristaTop); }
  for (const H of [s.R, s.L]) drawMitt(p, TF(H.W[0], H.W[1]), H.a, 1.25, H.fl);
  p.ol = olS;
};
/** the figure stands BAR_DX m to the right of BARISTA_PT (so THE WALL DIAL on the back wall is seen beside it, not hidden behind it) */
export const BAR_DX = 0.3;
const barCard = (id: number, t: number, C: V3): Card => { const p = baristaPt(id, t); return cardOf([p[0] + BAR_DX, p[1], p[2]], BARISTA_SC, C); };
/** (fx / overlays) THE BARISTA's head (eyes) centre (world) */
export const baristaHeadAt = (id: number, t: number, C: V3): V3 => unitW(barCard(id, t, C), T(0, G.eyeY + barState(id, t, C).hop));
export const baristaCards = (out: Place[], B: CamB, id: number, t: number, C: V3) => {
  const K = barCard(id, t, C), m = (G.rx + 0.5) * u;
  // the reach shows only while the barista's own face is well inside the frame (never a lone mitten poking in at someone's head)
  const [hx] = ndc(B, unitW(K, T(0, G.eyeY))), vis = cl((0.82 - Math.abs(hx)) / 0.12);
  const s = barState(id, t, C, vis);
  windowed(out, B, `etBar|${id}|${fkey(s)}`, K, bbOf([[X0 - m, Y0 - (G.cy + G.ry + 0.25) * u], [X0 + m, Y0 + 0.05 * u]], 20), (p) => drawBar(p, s), { shadow: false, cap: 1600 });
};
