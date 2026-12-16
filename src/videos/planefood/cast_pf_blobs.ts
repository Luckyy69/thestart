// OWNER: agent c (cast). THE FLAVOUR CLUB + THE CREW for "Planefood": camera-facing window cards (one per character), pure functions of
// (id, t) keyed off story flavourAt / cartAt / juiceAt / blobBlinkAt.
//   SALTY   a SALT-CRYSTAL CUBE blob (a soft rounded cube: pale ice-blue, a lighter top face, a cool side, crystal glints, cute eyes).
//   SWEET   a round CANDY-DROP blob (glossy pink, a soft white swirl, cute eyes; round, never a capsule).
//   SAVORY  a ROUND TOMATO blob (glossy red, a green leaf star on top, a top dimple). THE FLEX (shot 4): both short bent arms up at SHOULDER
//           height, elbows out, round mittens (a strongman pose, never a pointing digit); THE VICTORY DANCE on BEAN's tray in shot 5 (tiny).
//   CREW    a ROUND WIDE friendly sky-blue blob with a navy pillbox cap (gold band, no badge) + a little red scarf with a side bow. It walks in
//           FIRST carrying the tomato juice on its open palm at chest height, pulling THE CART behind it (a generic silver drinks cart, NO logos,
//           NO text) by the cart's WIDE FLAT handle bar at chest height; the OFFER (raises the glass to HANDOVER, BEAN's mittens take it); the
//           friendly open-palm WAVE at shoulder height as it leaves.
// Every blob: short SLEEVED arms bent at the elbow (2-bone IK at fixed lengths, the elbow out + down), the shoulder end tucked behind the body,
// round cream MITTENS (no thumb, no fingers: nothing can protrude); k (taste strength) scales + desaturates below 1; droop = sad lids, worried
// brows, a wobbly frown, arms hanging; party / hop = bounces with open mittens up at shoulder height; dizzy = circling eyes + a rocking body.
// No tongue (open mouths are plum with a white teeth band); no straws.
import { Place } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, lerp, mixP, cl01 } from "./cast_kit";
import { V3, PF_PAL, FPS, Who, flavourAt, blobSoles, blobScale, blobBlinkAt, cartAt, k1, beatPh, wob } from "./story";
import { CamB, cardOf, unitW, worldU, Card, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { windowed, bbOf, fkey, sm } from "./cast_tn_kit";
import { cuteEye } from "./cast_dm_eye";
import { drawSparkle } from "./glyph";
import { SEAT_SC, SEAT_K, HAND_DZ, GL_H, seatAt, crewSolesW, cartW } from "./cast_pf_bean";

const P = PF_PAL;
const LT = -2.3;
const u = UM;
const X0 = 300, Y0 = 975;
/** figure metres (y up from the soles) -> card units (before the lean) */
const T = (x: number, y: number): P2 => [X0 + x * u, Y0 - y * u];
const grey = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255, l = 0.3 * r + 0.59 * g + 0.11 * b; const m = (c: number) => Math.max(0, Math.min(255, Math.round(lerp(l, c, k)))).toString(16).padStart(2, "0"); return `#${m(r)}${m(g)}${m(b)}`; };
const rotAbout = (q: P2, a: number): P2 => { const dx = q[0] - X0, dy = q[1] - Y0, c = Math.cos(a), s = Math.sin(a); return [X0 + dx * c - dy * s, Y0 + dx * s + dy * c]; };

// ---------------- the figures (metres) ----------------
type Geo = { rx: number; ry: number; cy: number; eyeX: number; eyeY: number; eyeR: number; mouthY: number; sh: P2; l1: number; l2: number; aw: number; mr: number };
const GEO: Record<Who, Geo> = {
  salty: { rx: 0.37, ry: 0.36, cy: 0.37, eyeX: 0.145, eyeY: 0.45, eyeR: 0.085, mouthY: 0.3, sh: [0.31, 0.34], l1: 0.17, l2: 0.16, aw: 0.085, mr: 0.068 },
  sweet: { rx: 0.38, ry: 0.38, cy: 0.39, eyeX: 0.145, eyeY: 0.47, eyeR: 0.085, mouthY: 0.32, sh: [0.32, 0.35], l1: 0.17, l2: 0.16, aw: 0.085, mr: 0.068 },
  savory: { rx: 0.44, ry: 0.37, cy: 0.37, eyeX: 0.15, eyeY: 0.43, eyeR: 0.088, mouthY: 0.28, sh: [0.38, 0.33], l1: 0.18, l2: 0.17, aw: 0.09, mr: 0.072 },
  crew: { rx: 0.44, ry: 0.42, cy: 0.42, eyeX: 0.15, eyeY: 0.56, eyeR: 0.088, mouthY: 0.42, sh: [0.36, 0.5], l1: 0.22, l2: 0.22, aw: 0.095, mr: 0.075 },
};
const COL: Record<Who, [string, string]> = { salty: [P.salty, P.saltyDk], sweet: [P.sweet, P.sweetDk], savory: [P.savory, P.savoryDk], crew: [P.crew, P.crewDk] };
/** the body outline (figure metres, y up), squash sy */
const bodyFig = (who: Who, sy: number): P2[] => {
  const G = GEO[who], out: P2[] = [], n = 72;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    if (who === "salty") { const e = 2 / 5; out.push([G.rx * Math.sign(c) * Math.abs(c) ** e, G.cy * sy + G.ry * sy * Math.sign(s) * Math.abs(s) ** e]); continue; }
    if (who === "savory") {
      // a tomato: wide, a soft dimple on top, slightly flatter bottom
      const dTop = Math.exp(-(((a - Math.PI / 2) / 0.32) ** 2)), r = 1 - 0.07 * dTop - 0.03 * Math.max(0, -s) ** 2;
      out.push([G.rx * c * r, G.cy * sy + G.ry * sy * s * r]); continue;
    }
    const e = who === "crew" ? 2 / 2.3 : 1, eb = who === "crew" && s < 0 ? 2 / 2.6 : e;
    out.push([G.rx * Math.sign(c) * Math.abs(c) ** e, G.cy * sy + G.ry * sy * Math.sign(s) * Math.abs(s) ** eb]);
  }
  return out;
};

// ---------------- the arms: 2-bone IK (figure metres), the elbow out + down ----------------
const ik2 = (S: P2, W: P2, L1: number, L2: number, sd: number): [P2, P2] => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d0 = Math.hypot(dx, dy) || 1e-6, d = Math.min(Math.max(d0, Math.abs(L1 - L2) + 1e-3), (L1 + L2) * 0.995);
  const ux = dx / d0, uy = dy / d0, Wc: P2 = [S[0] + ux * d, S[1] + uy * d];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), mx = S[0] + ux * a, my = S[1] + uy * a;
  const e1: P2 = [mx - uy * h, my + ux * h], e2: P2 = [mx + uy * h, my - ux * h];
  const score = (e: P2) => sd * (e[0] - S[0]) - 0.7 * (e[1] - S[1]);
  return [score(e1) >= score(e2) ? e1 : e2, Wc];
};

type Mo = "smile" | "frown" | "wobble" | "grin" | "o" | "flat" | "proud";
export type BlobS = {
  who: Who; k: number; sy: number; rot: number; lid: number; bot: number; look: P2; wide: number; closed: number; brows: [number, number];
  m: Mo; mk: number; blush: number; R: P2; L: P2; aR: number | null; aL: number | null; ph: number;
};
/** a blob's mitten angle (canvas radians, the fingers' direction) for an OPEN palm at shoulder height splayed outward */
const SPLAY = (sd: number) => (sd < 0 ? Math.PI + 0.95 : -0.95);

const drawBlob = (p: Pen, s: BlobS) => {
  const olS = p.ol; p.ol = 5;
  const G = GEO[s.who], sat = Math.min(1, 0.32 + 0.68 * Math.min(1, s.k)), [c0r, c1r] = COL[s.who], c0 = grey(c0r, sat), c1 = grey(c1r, sat);
  const TF = (x: number, y: number) => rotAbout(T(x, y), s.rot);
  const body = bodyFig(s.who, s.sy).map(([x, y]) => TF(x, y));
  // arms (canvas): the shoulder rides the leaned body; the targets are figure metres in the card's upright frame
  const arm = (sd: number, W: P2): [P2[], P2, P2] => {
    const Sc = TF(sd * G.sh[0], G.sh[1] * s.sy), Sf: P2 = [(Sc[0] - X0) / u, (Y0 - Sc[1]) / u];
    const [E, Wq] = ik2(Sf, W, G.l1, G.l2, sd);
    return [thru(Sc, T(E[0], E[1]), T(Wq[0], Wq[1]), 14), Sc, T(Wq[0], Wq[1])];
  };
  const [pR, SR, WR] = arm(-1, s.R), [pL, SL, WL] = arm(1, s.L);
  const aw = G.aw * u, mr = G.mr * u, mit = grey(P.mitten, Math.max(0.6, sat));
  const armStroke = (pts: P2[]) => {
    p.g.lineCap = "round"; p.g.lineJoin = "round";
    p.stroke(pts, aw + 9, INK); p.stroke(pts, aw, c0);
    p.stroke(pts.slice(7).map(([x, y]) => [x + 2, y + 3] as P2), aw * 0.3, rgba(c1r, 0.4));
  };
  const armFront = (pts: P2[], S: P2) => {
    const g = p.g; g.save(); g.beginPath(); g.rect(-1e5, -1e5, 2e5, 2e5); g.moveTo(S[0] + aw * 1.15, S[1]); g.arc(S[0], S[1], aw * 1.15, 0, Math.PI * 2, true); g.clip("evenodd");
    armStroke(pts); g.restore();
  };
  const dirOf = (q: P2[]) => { const n = q.length, A = q[n - 4], B = q[n - 1]; return Math.atan2(B[1] - A[1], B[0] - A[0]); };
  /** the round cream mitten (a cuff band at the wrist, one round paddle: no thumb, no fingers) */
  const mitten = (W: P2, a: number, dir: number) => {
    local(p, W[0], W[1], dir, () => p.poly(rrect(-mr * 0.35, -aw * 0.62, mr * 0.12, aw * 0.62, aw * 0.25), mit, 3.6));
    local(p, W[0], W[1], a, () => {
      p.ell(mr * 0.55, 0, mr * 1.12, mr * 0.92, mit, 4.6);
      p.ell(mr * 0.35, -mr * 0.38, mr * 0.42, mr * 0.2, rgba(WHITE, 0.6), 0);
    });
  };
  armStroke(pR); armStroke(pL);
  // the body
  p.shadedFill(body, c0, c1, LT, G.rx * u, 0.42);
  p.clip(body, () => {
    const cy = G.cy * s.sy, ry = G.ry * s.sy;
    if (s.who === "salty") {
      // a lighter TOP FACE + a cooler right side: a soft cube
      p.poly([TF(-G.rx * 1.2, cy + ry * 0.6), TF(G.rx * 1.2, cy + ry * 0.6), TF(G.rx * 1.2, cy + ry * 1.3), TF(-G.rx * 1.2, cy + ry * 1.3)], rgba(grey(P.saltyHi, sat), 0.8), 0);
      p.stroke([TF(-G.rx * 1.2, cy + ry * 0.6), TF(G.rx * 1.2, cy + ry * 0.6)], 3.5, rgba(c1r, 0.5));
      p.poly([TF(G.rx * 0.74, cy - ry * 1.3), TF(G.rx * 1.3, cy - ry * 1.3), TF(G.rx * 1.3, cy + ry * 0.6), TF(G.rx * 0.74, cy + ry * 0.6)], rgba(c1r, 0.3), 0);
      p.stroke([TF(G.rx * 0.74, cy - ry * 1.2), TF(G.rx * 0.74, cy + ry * 0.6)], 3, rgba(c1r, 0.45));
    }
    if (s.who === "sweet") {
      // the candy swirl: a soft white spiral
      const sp: P2[] = [];
      for (let i = 0; i <= 60; i++) { const q = i / 60, a = q * Math.PI * 3.2 + 0.6, r = 0.05 + q * 0.34; sp.push(TF(Math.cos(a) * r, cy + Math.sin(a) * r * s.sy)); }
      p.g.lineCap = "round"; p.stroke(sp, 0.05 * u, rgba(P.sweetSwirl, 0.85));
      p.ell(TF(G.rx * 0.38, cy + ry * 0.5)[0], TF(G.rx * 0.38, cy + ry * 0.5)[1], 0.06 * u, 0.035 * u, rgba(WHITE, 0.9), 0);
    }
    if (s.who === "savory") for (const x of [-0.2, 0.2]) p.stroke(thru(TF(x * 0.25, cy + ry * 0.9), TF(x, cy + ry * 0.55), TF(x * 1.4, cy), 10), 3.2, rgba(c1r, 0.45));
    if (s.who === "crew") {
      // the little red SCARF: a band under the face
      const y = G.mouthY - 0.11;
      p.stroke(thru(TF(-G.rx * 1.1, y + 0.03), TF(0, y - 0.035), TF(G.rx * 1.1, y + 0.03), 14), 0.07 * u, P.crewScarf);
      p.stroke(thru(TF(-G.rx * 1.1, y + 0.06), TF(0, y - 0.005), TF(G.rx * 1.1, y + 0.06), 14), 3, rgba(INK, 0.3));
    }
    // a soft top-left gloss
    const hl = TF(-G.rx * 0.42, (G.cy + G.ry * 0.62) * s.sy);
    p.ell(hl[0], hl[1], G.rx * 0.3 * u, G.ry * 0.11 * u, rgba(WHITE, s.who === "salty" ? 0.75 : 0.5), 0);
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // tops: the salt crystal glints, the tomato's leaf star, the crew's cap; the crew's scarf bow
  if (s.who === "salty") for (const [x, y, r] of [[-0.27, 0.68, 22], [0.25, 0.62, 15], [0.29, 0.16, 12]] as [number, number, number][]) { const q = TF(x, y * s.sy); drawSparkle(p.g, q[0], q[1], r, 0.95, WHITE); }
  if (s.who === "sweet") {
    // THE CANDY WRAPPER TWIST on top: a little pinched knot + two pastel lilac fans (a wrapped bonbon)
    const q = TF(0, (G.cy + G.ry * 0.97) * s.sy);
    local(p, q[0], q[1], s.rot, () => {
      for (const sd of [-1, 1]) {
        const fan: P2[] = [[0, 0], [sd * 0.2 * u, -0.11 * u], [sd * 0.23 * u, -0.03 * u], [sd * 0.19 * u, 0.04 * u]];
        p.poly(fan, "#d8b4f4", 4.4);
        p.stroke([[sd * 0.04 * u, -0.01 * u], [sd * 0.19 * u, -0.07 * u]], 3, rgba(WHITE, 0.75));
      }
      p.ell(0, 0, 0.045 * u, 0.04 * u, "#c89ce8", 4.4);
    });
  }
  if (s.who === "savory") {
    const q = TF(0, (G.cy + G.ry * 0.93) * s.sy);
    local(p, q[0], q[1], s.rot, () => {
      const st: P2[] = [];
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = (i % 2 ? 0.045 : 0.13) * u; st.push([Math.cos(a) * r * 1.25, Math.sin(a) * r * 0.62 - 0.01 * u]); }
      p.poly(st, P.savoryLeaf, 4);
      p.ell(0, -0.035 * u, 0.03 * u, 0.026 * u, "#3a8a3a", 3.6);
    });
  }
  if (s.who === "crew") {
    const q = TF(0.04, (G.cy + G.ry * 0.94) * s.sy);
    local(p, q[0], q[1], s.rot - 0.12, () => {
      const cap = rrect(-0.17 * u, -0.15 * u, 0.17 * u, 0.02 * u, 0.06 * u);
      p.shadedFill(cap, P.crewCap, P.crewCapDk, LT, 0.17 * u, 0.4); p.poly(cap, null, 4.6);
      p.poly(rrect(-0.17 * u, -0.035 * u, 0.17 * u, 0, 0.012 * u), "#e8b84a", 3);
      p.ell(-0.08 * u, -0.11 * u, 0.06 * u, 0.018 * u, rgba(WHITE, 0.3), 0);
    });
    const b = TF(-0.22, G.mouthY - 0.12);
    local(p, b[0], b[1], s.rot, () => {
      for (const sd of [-1, 1]) p.ell(sd * 0.045 * u, 0.008 * u, 0.045 * u, 0.03 * u, P.crewScarf, 3.6);
      p.ell(0, 0, 0.022 * u, 0.022 * u, P.crewScarf, 3.6);
    });
  }
  // THE FACE
  const fc = TF(0, G.eyeY * s.sy);
  local(p, fc[0], fc[1], s.rot, () => {
    const ex = G.eyeX * u, er = G.eyeR * u, es = er / 28;
    const ck = 0.25 + 0.45 * s.blush;
    for (const sd of [-1, 1]) p.ell(sd * ex * 1.5, er * 1.15, er * 0.55, er * 0.32, rgba("#ff7a9a", ck), 0);
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * ex, 0, 0, () => {
      if (s.closed > 0.5) { p.stroke(thru([-22, 8], [0, -12], [22, 8], 10), 6.5); p.stroke([[sd * 21, 4], [sd * 31, -2]], 4.4); }
      else {
        const lk: P2 = s.ph ? [0.55 * Math.cos(s.ph + sd * 0.8), 0.55 * Math.sin(s.ph + sd * 0.8)] : s.look;
        cuteEye(p, 0, 0, { lid: s.lid, bot: s.bot, look: lk, wide: s.wide, sd, skin: c0, iris: "#2a1a3a" });
      }
      // the brow: a short arc above the eye (b > 0 = the inner end up: worried; < 0 = the inner end down: determined)
      const bw = sd < 0 ? s.brows[0] : s.brows[1], by = -40 - 8 * s.wide;
      p.g.lineCap = "round"; p.stroke(thru([-sd * 17, by - bw], [0, by - 5 - bw * 0.3], [sd * 17, by + bw * 0.3], 8), 6);
    }, es);
    const my = (G.eyeY - G.mouthY) * u, mw = 0.075 * u, mk = cl01(s.mk);
    p.g.lineCap = "round";
    switch (s.m) {
      case "frown": p.stroke(thru([-mw, my + 0.025 * u], [0, my - 0.02 * u], [mw, my + 0.025 * u], 10), 5.5); break;
      case "wobble": { const pts: P2[] = []; for (let i = 0; i <= 12; i++) { const q = i / 12; pts.push([-mw + 2 * mw * q, my + 0.012 * u * Math.sin(q * Math.PI * 4 + s.mk * 6)]); } p.stroke(pts, 5.5); break; }
      case "o": p.ell(0, my + 0.01 * u, (0.03 + 0.02 * mk) * u, (0.035 + 0.03 * mk) * u, "#5a1e2a", 4); break;
      case "flat": p.stroke([[-mw * 0.7, my], [mw * 0.7, my + 2]], 5.5); break;
      case "grin": case "proud": {
        // a CLOSED happy grin: a wide deep smile curve with little cheek tucks (never an open mouth)
        const w = mw * (s.m === "proud" ? 1.35 : 1.15), d = (0.035 + 0.03 * mk) * u;
        p.stroke(thru([-w, my - 0.012 * u], [0, my + d], [w, my - 0.012 * u], 12), 6.5);
        for (const sd of [-1, 1]) p.stroke(thru([sd * (w - 0.012 * u), my - 0.026 * u], [sd * (w + 0.004 * u), my - 0.012 * u], [sd * (w - 0.006 * u), my + 0.004 * u], 6), 4.4);
        break;
      }
      default: p.stroke(thru([-mw, my - 0.012 * u], [0, my + 0.035 * u], [mw, my - 0.012 * u], 10), 5.5);
    }
  });
  armFront(pR, SR); armFront(pL, SL);
  const dR = dirOf(pR), dL = dirOf(pL);
  mitten(WR, s.aR ?? dR, dR); mitten(WL, s.aL ?? dL, dL);
  p.ol = olS;
};

/** THE CART (card units, its floor centre at 300, 975; world metres): a generic silver drinks cart, a top tray with a lip, two door panels
 *  with flat latch plates, a soft navy stripe, a dark bumper, little wheels; THE HANDLE BAR: a WIDE FLAT bar on its LEFT end (toward the crew)
 *  at the crew's chest height, on a flat bracket plate; a stack of cups + a napkin pile on top. NO logos, NO text. */
const CART_HW = 0.21, CART_H = 0.9, BAR_Y = 0.6;
const drawCart = (p: Pen, jig: number) => {
  const olS = p.ol; p.ol = 5;
  const M = T, w = CART_HW;
  local(p, 0, -jig * 1.5, 0, () => {
    // the handle bar's bracket plate + the wide flat bar (toward the crew)
    p.poly(rrect(M(-w - 0.03, 0)[0], M(0, BAR_Y + 0.07)[1], M(-w + 0.02, 0)[0], M(0, BAR_Y - 0.07)[1], 0.02 * u), P.cartDk, 4);
    const bar = rrect(M(-w - 0.13, 0)[0], M(0, BAR_Y + 0.028)[1], M(-w - 0.01, 0)[0], M(0, BAR_Y - 0.028)[1], 0.026 * u);
    p.shadedFill(bar, P.cartBar, P.crewCapDk, LT, 0.06 * u, 0.4); p.poly(bar, null, 4.4);
    const body = rrect(M(-w, 0)[0], M(0, CART_H - 0.03)[1], M(w, 0)[0], M(0, 0.07)[1], 0.04 * u);
    p.shadedFill(body, P.cart, P.cartDk, LT, w * u, 0.42);
    p.clip(body, () => {
      for (const sd of [-1, 1]) {
        p.poly(rrect(M(sd < 0 ? -w + 0.025 : 0.012, 0)[0], M(0, 0.8)[1], M(sd < 0 ? -0.012 : w - 0.025, 0)[0], M(0, 0.16)[1], 0.02 * u), rgba(WHITE, 0.18), 3);
        const lx = sd * 0.1; p.poly(rrect(M(lx - 0.035, 0)[0], M(0, 0.745)[1], M(lx + 0.035, 0)[0], M(0, 0.715)[1], 0.012 * u), P.cartDk, 2.6);
      }
      p.poly(rrect(M(-w, 0)[0], M(0, 0.5)[1], M(w, 0)[0], M(0, 0.45)[1], 0), rgba(P.cartBar, 0.85), 0);
      p.ell(M(-w * 0.5, 0)[0], M(0, 0.84)[1], w * 0.3 * u, 0.02 * u, rgba(WHITE, 0.45), 0);
    });
    p.poly(body, null, 5);
    p.poly(rrect(M(-w - 0.01, 0)[0], M(0, 0.12)[1], M(w + 0.01, 0)[0], M(0, 0.06)[1], 0.025 * u), "#4a5068", 4);
    for (const sd of [-1, 1]) { const q = M(sd * 0.14, 0.035); p.ell(q[0], q[1], 0.035 * u, 0.033 * u, "#2a2c3a", 3); p.ell(q[0], q[1], 0.012 * u, 0.012 * u, "#8a90a0", 0); }
    p.poly(rrect(M(-w - 0.015, 0)[0], M(0, CART_H + 0.02)[1], M(w + 0.015, 0)[0], M(0, CART_H - 0.035)[1], 0.015 * u), P.cartDk, 4.4);
    for (let i = 0; i < 3; i++) { const y = CART_H + 0.02 + i * 0.022; p.poly([M(-0.13, y + 0.03), M(-0.07, y + 0.03), M(-0.078, y), M(-0.122, y)], WHITE, 3); }
    p.poly(rrect(M(0.02, 0)[0], M(0, CART_H + 0.05)[1], M(0.14, 0)[0], M(0, CART_H + 0.02)[1], 0.01 * u), "#f4ecd8", 3.4);
  });
  p.ol = olS;
};

const WHO: Who[] = ["salty", "sweet", "savory", "crew"];
/** a blob's card (soles O, scale); savory pops up out of the tomato (rises + scales with flavourAt.on) */
const cardAt = (id: number, t: number, who: Who, C: V3): Card | null => {
  // the crew's card faces straight down the cabin (yaw 0, like BEAN's): a yawed card would tip its offering mitten behind the tray table
  if (who === "crew") { if (id !== 5 || cartAt(t).x <= 0.001) return null; return { O: crewSolesW(t), S: SEAT_SC * blobScale(id, who), yaw: 0, roll: 0 }; }
  const O = blobSoles(id, t, who);
  if (!O) return null;
  const Fl = flavourAt(t, who), sc = blobScale(id, who), f = t * FPS, bp = beatPh(f);
  const hopY = 0.16 * Fl.hop + 0.05 * Fl.party * Math.abs(Math.sin(Math.PI * bp)) + 0.1 * Fl.dance * Math.abs(Math.sin(Math.PI * bp));
  const dx = 0.08 * Fl.dance * Math.sin(Math.PI * bp);
  const tray = sc === 1;
  const rise = who === "savory" && tray ? -0.45 * (1 - sm(Math.min(1, Fl.on))) : 0;
  const pop = who === "savory" && tray ? Math.max(0.001, Fl.on) : 1;
  return cardOf([O[0] + dx * sc, O[1] + (hopY + rise) * sc, O[2]], SEAT_SC * sc * Fl.k * pop, C);
};

/** a blob's state (figure metres) */
const blobState = (id: number, t: number, who: Who, C: V3, K: Card): BlobS => {
  const f = t * FPS, G = GEO[who], Fl = flavourAt(t, who), bl = blobBlinkAt(t, who), bp = beatPh(f), sh = G.sh;
  const s: BlobS = { who, k: who === "crew" ? 1 : Fl.k, sy: 1, rot: 0, lid: bl, bot: 0.08, look: [0, 0], wide: 0.35, closed: 0, brows: [0, 0], m: "smile", mk: 0, blush: 0.4,
    R: [-sh[0] - 0.16, sh[1] - 0.12], L: [sh[0] + 0.16, sh[1] - 0.12], aR: null, aL: null, ph: 0 };
  const up = (sd: number, dy = 0): P2 => [sd * (sh[0] + 0.26), sh[1] + 0.12 + dy];
  if (who !== "crew") {
    // party: the happy bounce, open mittens up at shoulder height, alternating with the beat
    if (Fl.party > 0.01) {
      const q = Math.sin(Math.PI * 2 * bp) * 0.05, k = sm(Fl.party);
      s.R = mixP(s.R, up(-1, q), k); s.L = mixP(s.L, up(1, -q), k); if (k > 0.5) { s.aR = SPLAY(-1); s.aL = SPLAY(1); }
      s.m = "grin"; s.mk = 0.5 * k; s.bot = 0.25 * k; s.blush = 0.6; s.sy = 1 + 0.03 * Math.sin(Math.PI * 2 * bp);
    }
    // the name-call hop
    if (Fl.hop > 0.02) { const k = Math.min(1, Fl.hop * 1.3); s.R = mixP(s.R, up(-1, 0.06), k); s.L = mixP(s.L, up(1, 0.06), k); s.aR = SPLAY(-1); s.aL = SPLAY(1); s.sy = 1 + 0.08 * k; s.m = "o"; s.mk = k; s.wide = 0.35 + 0.4 * k; }
    // droop: sad lids, worried brows, a wobbly frown, the arms hanging, squashed a little
    if (Fl.droop > 0.01) {
      const k = sm(Fl.droop);
      s.R = mixP(s.R, [-sh[0] - 0.12, sh[1] - 0.2], k); s.L = mixP(s.L, [sh[0] + 0.12, sh[1] - 0.2], k); if (k > 0.5) { s.aR = null; s.aL = null; }
      s.lid = Math.max(s.lid, 0.38 * k); s.look = [0, 0.4 * k]; s.brows = [10 * k, 10 * k]; s.sy *= 1 - 0.07 * k; s.blush = lerp(s.blush, 0.15, k);
      if (k > 0.35) { s.m = "frown"; s.mk = 0; }
    }
    // dizzy (sweet, shot 4): circling eyes, a wobble mouth, the body rocking, arms out
    if (Fl.dizzy > 0.01) {
      const k = sm(Fl.dizzy);
      s.ph = f * 0.55; s.lid = Math.max(bl, 0.1); s.wide = 0.55; s.rot = 0.12 * k * Math.sin(f * 0.32); s.m = "wobble"; s.mk = f * 0.1;
      s.R = mixP(s.R, [-sh[0] - 0.24, sh[1] + 0.06 + 0.04 * Math.sin(f * 0.4)], k); s.L = mixP(s.L, [sh[0] + 0.24, sh[1] + 0.06 - 0.04 * Math.sin(f * 0.4)], k);
      if (k > 0.5) { s.aR = SPLAY(-1); s.aL = SPLAY(1); }
    }
    // THE FLEX (savory, shot 4): both bent arms up at SHOULDER height, elbows out, round mittens; a proud grin, determined brows; a pulse ON 548
    if (Fl.flex > 0.01) {
      const k = sm(Math.min(1, Fl.flex)), pulse = wob(f, 548, 1, 5);
      s.R = mixP(s.R, [-sh[0] - 0.2, sh[1] + 0.2 + 0.03 * pulse], k); s.L = mixP(s.L, [sh[0] + 0.2, sh[1] + 0.2 + 0.03 * pulse], k);
      if (k > 0.5) { s.aR = -Math.PI / 2 + 0.55; s.aL = -Math.PI / 2 - 0.55; }
      s.m = "proud"; s.mk = 0.6 + 0.4 * pulse; s.brows = [-8 * k, -8 * k]; s.bot = 0.3 * k; s.blush = 0.7; s.sy = 1 + 0.04 * pulse;
    }
    // the tiny savory's VICTORY DANCE on BEAN's tray (shot 5): side-to-side, one mitten up + one out, swapping with the beat; happy closed eyes
    if (Fl.dance > 0.01) {
      const k = sm(Fl.dance), sw = 0.5 + 0.5 * Math.sin(Math.PI * bp);
      s.R = mixP(s.R, mixP([-sh[0] - 0.22, sh[1] + 0.02], up(-1, 0.04), sw), k); s.L = mixP(s.L, mixP(up(1, 0.04), [sh[0] + 0.22, sh[1] + 0.02], sw), k);
      if (k > 0.5) { s.aR = SPLAY(-1); s.aL = SPLAY(1); s.closed = 1; }
      s.m = "grin"; s.mk = 0.8; s.rot = 0.1 * k * Math.sin(Math.PI * bp); s.blush = 0.8;
    }
    return s;
  }
  // ---------------- THE CREW ----------------
  const Ca = cartAt(t), walk = f < 608 ? 1 - k1(f, [[600, 1], [606, 0]]) : k1(f, [[652, 0], [656, 1]]);
  s.m = "smile"; s.blush = 0.55; s.look = [-0.5, 0.05]; s.bot = 0.12;
  s.sy = 1 + 0.025 * walk * Math.sin(f * 0.9);
  const toFig = (X: V3): P2 => { const q = worldU(K, X, C); return [(q[0] - X0) / u, (Y0 - q[1]) / u]; };
  // its far mitten (its LEFT, screen-right) on THE CART's wide flat handle bar (chest height)
  const cw = cartW(t);
  // (the cart parks behind the crew: its bar would project onto the crew's face, so the far mitten stays BESIDE its body at chest height,
  // well below the eyes)
  void cw; s.L = [sh[0] + 0.18, sh[1] - 0.1];
  // its near mitten (its RIGHT, screen-left): the OPEN PALM under THE GLASS (BEAN's glass state) until BEAN has it (624), then down to its side
  const gl = seatAt(t, C).glass;
  const restR: P2 = [-sh[0] - 0.12, sh[1] - 0.18];
  const holdK = k1(f, [[584, 1], [624, 1], [630, 0]]);
  s.R = restR;
  if (gl && holdK > 0.001) {
    const bot = unitW(nearer(SEAT_K, C, HAND_DZ), [gl.c[0], gl.c[1] + GL_H * 0.5 * UM * gl.k]), q = toFig(bot);
    s.R = mixP(restR, [q[0] + G.mr * 0.3, q[1] - G.mr * 0.8], sm(holdK));
    if (holdK > 0.5) s.aR = Math.PI;
  }
  // the offer: a friendly bow toward BEAN, a happy squint
  const offer = k1(f, [[606, 0], [614, 1], [624, 1], [632, 0]]);
  s.rot = -0.1 * sm(offer);
  if (offer > 0.01) { s.bot = 0.12 + 0.2 * offer; s.m = "grin"; s.mk = 0.4 * offer; }
  // THE WAVE (648-662): its far mitten leaves the bar, an open palm at shoulder height splayed outward, a little side-to-side
  if (Ca.wave > 0.001) {
    const k = sm(Ca.wave), sw = 0.03 * Math.sin((f - 648) * 0.9);
    s.L = mixP(s.L, [sh[0] + 0.24 + sw, sh[1] + 0.24], k); if (k > 0.5) s.aL = SPLAY(1) + sw * 3;
    s.m = "grin"; s.mk = 0.6 * k; s.look = [-0.6, 0];
  }
  return s;
};

/** (fx / overlays) a blob's head centre (world) or null */
export const blobHeadAt = (id: number, t: number, who: Who, C: V3): V3 | null => {
  const K = cardAt(id, t, who, C);
  return K ? unitW(K, T(0, GEO[who].cy)) : null;
};
/** (fx) a blob's body radius (world m) at t */
export const blobRadAt = (id: number, t: number, who: Who): number => {
  const sc = blobScale(id, who), Fl = flavourAt(t, who);
  return GEO[who].rx * sc * (who === "crew" ? 1 : Fl.k * (sc === 1 && who === "savory" ? Math.max(0.001, Fl.on) : 1));
};
export const blobCards = (out: Place[], B: CamB, id: number, t: number, C: V3) => {
  const f = t * FPS;
  for (const who of WHO) {
    const K = cardAt(id, t, who, C);
    if (!K) continue;
    if (who !== "crew" && flavourAt(t, who).on <= 0.001) continue;
    const s = blobState(id, t, who, C, K);
    const G = GEO[who], m = (Math.max(G.rx, G.sh[0] + G.l1 + G.l2) + 0.14) * u;
    windowed(out, B, `pfBlob|${who}|${id}|${fkey(s)}`, K, bbOf([[X0 - m, Y0 - (G.cy + G.ry + 0.5) * u], [X0 + m, Y0 + 10]], 20), (p) => drawBlob(p, s), { shadow: true, cap: 1600 });
  }
  // THE CART (shot 5)
  if (id === 5 && cartAt(t).x > 0.001) {
    const Kc = cardOf(cartW(t), SEAT_SC, C), Ca = cartAt(t), r = Ca.rattle > 0.05 ? Math.sin(f * 2.1) * Ca.rattle : 0;
    windowed(out, B, `pfCart|${fkey({ r })}`, Kc, bbOf([T(-CART_HW - 0.2, CART_H + 0.2), T(CART_HW + 0.06, -0.02)], 20), (p) => drawCart(p, r), { shadow: true, cap: 1400 });
  }
};
