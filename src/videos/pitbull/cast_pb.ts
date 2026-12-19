// OWNER: agent c (cast). THE DRAWINGS of every "Pitbull" character (NEW designs: no Bean head / face / outfit anywhere): PITBULL (bald round
// head, glossy dark shades, sharp dark suit, crisp white shirt, slim tie, pocket square, big closed grin), THE WRITER (teal hoodie, messy
// hair), THE MAYOR (burgundy coat, golden sash, green scarf, white hair + moustache), THE CROWD (navy jackets seen from behind, beanies),
// THE BEAR (a round plush Kodiak bear, round paw pads, no claws) + the held items (THE PHONE, THE MIC, THE KEY) + pbPortraitURL.
// Every drawing is in CARD UNITS (x 300 = the character's centre line, y 975 = the soles; 1 unit = SU m on a card of scale 1). Rig states
// (cast_pb_rig.ts) give every point; these functions only paint.
// HANDS: ONE mitten design (mittShape): fl 0 = a smooth round paddle (a fist / a grip: no bump, nothing protruding), fl 1 = an open palm
// whose flat top carries FOUR EQUAL finger lobes (never a thumb, never a lone digit). Every limb is a FILLED tube polygon (its width never
// shrinks with the close-up ink scale). No tongue, no open mouth: every mouth is a closed line.
import { SU } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { PB_PAL } from "./story";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, alpha } from "./cast_kit";

export const P = PB_PAL;
/** card units per metre (card scale 1) */
export const UPM = 1 / SU;
export const M = (m: number) => m * UPM;
/** a body point (metres: x right of the centre line, y up from the soles) -> card units */
export const U = (x: number, y: number): P2 => [300 + x * UPM, 975 - y * UPM];
export const uY = (m: number) => 975 - m * UPM;
const TAU = Math.PI * 2;
export const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
/** rotate a local point by angle a (0 = up; + = toward screen-right) */
export const rotH = (q: P2, a: number): P2 => [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)];
export const unwrapA = (a: number, b: number) => { let d = b - a; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return a + d; };
export const lerpAng = (a: number, b: number, u: number) => lerp(a, unwrapA(a, b), u);
export const mixP2 = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
export const ell = (cx: number, cy: number, rx: number, ry: number, n = 48, rot = 0): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, x = rx * Math.cos(a), y = ry * Math.sin(a); o.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); }
  return o;
};
/** ink outline width (units) of the cast */
export const OL = 5.5;

// ---------------- the TUBE (a filled limb polygon along a centre line, round caps) ----------------
export const tubePts = (c: P2[], w0: number, w1 = w0): P2[] => {
  const n = c.length, L: P2[] = [], R: P2[] = [];
  for (let i = 0; i < n; i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const w = lerp(w0, w1, n > 1 ? i / (n - 1) : 0) / 2;
    L.push([c[i][0] - dy * w, c[i][1] + dx * w]); R.push([c[i][0] + dy * w, c[i][1] - dx * w]);
  }
  const e = c[n - 1], e0 = c[Math.max(0, n - 2)], s = c[0], s1 = c[Math.min(1, n - 1)];
  const ae = Math.atan2(e[1] - e0[1], e[0] - e0[0]), as = Math.atan2(s1[1] - s[1], s1[0] - s[0]);
  const capE: P2[] = [], capS: P2[] = [];
  for (let k = 1; k < 8; k++) { const a = ae + Math.PI / 2 - (k / 8) * Math.PI; capE.push([e[0] + Math.cos(a) * w1 / 2, e[1] + Math.sin(a) * w1 / 2]); }
  for (let k = 1; k < 8; k++) { const a = as - Math.PI / 2 - (k / 8) * Math.PI; capS.push([s[0] + Math.cos(a) * w0 / 2, s[1] + Math.sin(a) * w0 / 2]); }
  return L.concat(capE, R.slice().reverse(), capS);
};
export const tube = (p: Pen, c: P2[], w0: number, fill: string, w1 = w0, ol = OL) => { const pts = tubePts(c, w0, w1); p.poly(pts, fill, ol); return pts; };

// ---------------- 2D IK (exact lengths) ----------------
export const ik2 = (S: P2, W: P2, l1: number, l2: number, pole: P2): [P2, P2] => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d0 = Math.hypot(dx, dy) || 1e-6, d = Math.max(Math.abs(l1 - l2) + 1, Math.min(d0, l1 + l2 - 0.5));
  const ux = dx / d0, uy = dy / d0, a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let nx = -uy, ny = ux; if (nx * pole[0] + ny * pole[1] < 0) { nx = -nx; ny = -ny; }
  return [[S[0] + ux * a + nx * h, S[1] + uy * a + ny * h], [S[0] + ux * d, S[1] + uy * d]];
};

// ---------------- THE MITTEN (one design: the lemon kit's four-lobe palm / smooth paddle, ported) ----------------
/** local: the wrist at the origin, the fingers toward -y. fl 0 = ONE smooth round paddle (a fist / a grip); fl 1 = an OPEN PALM whose flat
 *  top carries FOUR EQUAL finger lobes (all at the same height: no lobe can read as a thumb or a lone digit) */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number } => {
  const f = cl01(fl), w = w0 * (1 + 0.3 * f), l = l0 * (1 + 0.7 * f), cy = -c0 * (1 + 0.62 * f);
  const ex = 2 + 3.2 * f, lob = l * 0.15 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 3.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
    pts.push([ux * w, cy - l * prof + dip]);
  }
  for (let i = 1; i < n / 2; i++) { const a = Math.PI - (i / (n / 2)) * Math.PI; pts.push([Math.cos(a) * w, cy + Math.sin(a) * l * 0.9]); }
  return { pts, w, l, cy };
};
/** a mitten size (units) */
export type MSize = { w: number; l: number; c: number };
export const MS_PB: MSize = { w: M(0.047), l: M(0.056), c: M(0.054) };
export const MS_SM: MSize = { w: M(0.043), l: M(0.052), c: M(0.05) };
/** the palm centre offset (from the wrist) for angle a */
export const palmOff = (a: number, s: MSize): P2 => rotH([0, -s.c], a);
export const drawMitt = (p: Pen, W: P2, a: number, fl: number, s: MSize, skin: string, skinDk: string, lt: number) => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(s.w, s.l, s.c, fl);
    p.shadedFill(S.pts, skin, skinDk, lt - a, S.w, 0.35);
    if (fl > 0.35) alpha(p, cl01((fl - 0.35) / 0.4), () => p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffd8c0", 0.35), 0));
    p.poly(S.pts, null, OL * 0.85);
  });
};

// ---------------- THE ARM (sleeve tube + cuff along the mitten axis + mitten) ----------------
/** a solved arm (units): S shoulder, E elbow, W wrist, a mitten angle, fl open-ness */
export type ArmD = { S: P2; E: P2; W: P2; a: number; fl: number };
export type ArmLook = { cloth: string; clothDk: string; cuff: string; skin: string; skinDk: string; sw: number; ms: MSize };
export const sleeveOf = (A: ArmD, L: ArmLook) => {
  const mid = mixP2(A.S, A.W, 0.5), path = Math.hypot(A.E[0] - mid[0], A.E[1] - mid[1]) < 1 ? [A.S, A.E, A.W] : thru(A.S, A.E, A.W, 14);
  return { path, pts: tubePts(path, L.sw, L.sw * 0.86) };
};
export const drawArm = (p: Pen, A: ArmD, L: ArmLook, lt: number, o: { noHand?: boolean; under?: () => void } = {}) => {
  const { pts } = sleeveOf(A, L);
  p.gradFill(pts, L.cloth, L.clothDk, lt, 0.3); p.poly(pts, null, OL);
  // the cuff follows the MITTEN's own axis (never an upright bar beside the hand, never a side bump)
  const u: P2 = [-Math.sin(A.a), Math.cos(A.a)], n: P2 = [-u[1], u[0]], cw = Math.min(L.sw * 0.47, L.ms.w * 1.02), cl = M(0.026);
  const c: P2 = [A.W[0] + u[0] * cl, A.W[1] + u[1] * cl], W2: P2 = [A.W[0] - u[0] * M(0.004), A.W[1] - u[1] * M(0.004)];
  p.poly([[c[0] + n[0] * cw, c[1] + n[1] * cw], [W2[0] + n[0] * cw, W2[1] + n[1] * cw], [W2[0] - n[0] * cw, W2[1] - n[1] * cw], [c[0] - n[0] * cw, c[1] - n[1] * cw]], L.cuff, OL * 0.8);
  if (o.under) o.under();
  if (!o.noHand) drawMitt(p, A.W, A.a, A.fl, L.ms, L.skin, L.skinDk, lt);
};
/** the solved palm centre of an arm */
export const palmC = (A: ArmD, s: MSize): P2 => { const o = palmOff(A.a, s); return [A.W[0] + o[0], A.W[1] + o[1]]; };

// ---------------- EYES / FACE bits (head-local units, y down) ----------------
/** a cute dot eye: lid 0 open .. 1 shut (a happy closed arc), look shifts the pupil, wide 0..1 = big round white eye */
export const dotEye = (p: Pen, r0: number, lid: number, look: P2, wide = 0) => {
  const l = cl01(lid), cx = look[0] * r0 * 0.45, cy = look[1] * r0 * 0.35;
  if (wide > 0.05) {
    const rx = r0 * (1.25 + 0.35 * wide), ry = rx * 1.12;
    p.ell(0, 0, rx, ry, P.eyeWhite, OL * 0.8);
    const pr = r0 * 0.78, px = look[0] * rx * 0.35, py = look[1] * ry * 0.3;
    p.dot(px, py, pr, P.pupil); p.dot(px - pr * 0.38, py - pr * 0.42, pr * 0.4, WHITE); p.dot(px + pr * 0.35, py + pr * 0.38, pr * 0.18, rgba(WHITE, 0.85));
    return;
  }
  if (l > 0.86) { p.stroke(thru([cx - r0 * 1.2, cy + r0 * 0.2], [cx, cy - r0 * 0.5], [cx + r0 * 1.2, cy + r0 * 0.2], 10), r0 * 0.42); return; }
  const rx = r0, ry = r0 * 1.3, yl = cy - ry + 2 * ry * l * 0.92, pts: P2[] = [];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; pts.push([cx + rx * Math.cos(a), Math.max(yl, cy + ry * Math.sin(a))]); }
  p.poly(pts, P.pupil, 0);
  if (l < 0.6) p.clip(pts, () => { p.dot(cx - rx * 0.32, cy - ry * 0.42, rx * 0.4, rgba(WHITE, 0.95)); p.dot(cx + rx * 0.32, cy + ry * 0.4, rx * 0.17, rgba(WHITE, 0.8)); });
  if (l > 0.04) { const w = rx * Math.sqrt(Math.max(0, 1 - ((yl - cy) / ry) ** 2)) + r0 * 0.25; p.stroke([[cx - w, yl], [cx + w, yl]], r0 * 0.36); }
};
/** a CLOSED mouth line: k grin depth (-0.3 flat-ish .. 1 big grin), asym lifts the screen-right corner, w half-width */
export const mouthLine = (p: Pen, w: number, y: number, k: number, asym: number, lw: number, cheeks = 0) => {
  const d = w * (0.12 + 0.5 * k), a: P2 = [-w, y - k * w * 0.12 + asym * w * 0.05], b: P2 = [w, y - k * w * 0.12 - asym * w * 0.3];
  const pts = thru(a, [asym * w * 0.15, y + d - asym * w * 0.1], b, 16);
  p.stroke(pts, lw);
  if (cheeks > 0.05) for (const [q, sd] of [[a, -1], [b, 1]] as [P2, number][]) {
    const c: P2 = [q[0] + sd * w * 0.1, q[1]];
    alpha(p, cl01(cheeks * 1.5), () => p.stroke(thru([c[0] - sd * w * 0.04, c[1] - w * 0.17], [c[0] + sd * w * 0.06, c[1]], [c[0] - sd * w * 0.02, c[1] + w * 0.14], 8), lw * 0.7));
  }
};
/** a small closed WAVY mouth (mock surprise / startled): never open */
export const wavyMouth = (p: Pen, w: number, y: number, lw: number) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([-w + 2 * w * u, y + w * 0.16 * Math.sin(u * Math.PI * 2.5)]); }
  p.stroke(pts, lw);
};
const brow = (p: Pen, x0: number, y0: number, x1: number, y1: number, arch: number, w: number, col: string) => {
  const pts = thru([x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 - arch], [x1, y1], 10);
  p.stroke(pts, w + OL * 1.1, INK); p.stroke(pts, w, col);
};

// ======================================================================================================================
// PITBULL
// ======================================================================================================================
export const PB_HR = M(0.245);
export const PB_ARM: ArmLook = { cloth: P.suit, clothDk: P.suitDk, cuff: P.suitDk, skin: P.skin, skinDk: P.skinDk, sw: M(0.105), ms: MS_PB };
/** Pitbull's face state */
export type PbFace = { grin: number; cool: number; wow: number; down: number; glint: number; look: P2; blink: number; up: number; lookX: number };
/** Pitbull's body state (card units) */
export type PbBody = { hip: number; sh: number; sx: number; neck: number; hc: P2; tilt: number; hs: number; tie: number; lean: number; x0: number };
/** THE HEAD (head-local units; drawn at hc with tilt) */
export const drawPbHead = (p: Pen, B: PbBody, Fc: PbFace, lt: number) => {
  const R = PB_HR * B.hs;
  local(p, B.hc[0], B.hc[1], B.tilt, () => {
    const fx = Fc.lookX * R * 0.13, fy = -Fc.up * R * 0.1;
    // ears (behind)
    for (const sd of [-1, 1]) {
      const ex = sd * R * 0.96 + fx * 0.3;
      p.ell(ex, R * 0.06 + fy * 0.5, R * 0.17, R * 0.23, P.skin, OL);
      p.stroke(thru([ex - sd * R * 0.02, -R * 0.06 + fy * 0.5], [ex + sd * R * 0.05, R * 0.06 + fy * 0.5], [ex - sd * R * 0.01, R * 0.18 + fy * 0.5], 8), OL * 0.7, P.skinDk);
    }
    // the bald round head (a touch wider than tall), soft shading, a crisp bald SHINE
    const hp = ell(0, 0, R * 1.0, R * 0.985, 72);
    p.shadedFill(hp, P.skin, P.skinDk, lt, R, 0.42);
    // the trimmed beard shadow round the jaw (stylish stubble: soft, no outline)
    p.clip(hp, () => {
      const bp: P2[] = [];
      for (let i = 0; i <= 30; i++) { const a = Math.PI * (0.04 + 0.92 * (i / 30)); bp.push([Math.cos(a) * R * 1.02 + fx * 0.5, Math.sin(a) * R * 1.02]); }
      for (let i = 30; i >= 0; i--) { const a = Math.PI * (0.1 + 0.8 * (i / 30)); bp.push([Math.cos(a) * R * 0.74 + fx, Math.sin(a) * R * 0.42 + R * 0.3 + fy]); }
      p.poly(bp, rgba(P.skinDk, 0.32), 0);
    });
    p.ell(-R * 0.36, -R * 0.6, R * 0.3, R * 0.14, rgba(WHITE, 0.42), 0, 0, 360, -28);
    p.ell(-R * 0.55, -R * 0.42, R * 0.07, R * 0.05, rgba(WHITE, 0.6), 0, 0, 360, -40);
    p.poly(hp, null, OL * 1.15);
    // the face (shifted by the look / turn)
    local(p, fx, fy, 0, () => {
      const eyeY = -R * 0.13, lensY = -R * 0.07 + Fc.down * R * 0.27;
      // brows (above the shades; up for the mock surprise)
      const bu = Fc.wow * R * 0.14 + Fc.down * R * 0.06;
      for (const sd of [-1, 1]) brow(p, sd * R * 0.2, -R * 0.37 - bu * 0.7 + R * 0.02 * Fc.cool, sd * R * 0.62, -R * 0.41 - bu, R * 0.05, R * 0.075, "#2a1c18");
      // the eyes peek over the rim only while the shades slide down
      if (Fc.down > 0.02) for (const sd of [-1, 1]) local(p, sd * R * 0.36, eyeY, 0, () => dotEye(p, R * 0.085, Fc.blink, Fc.look, Fc.wow * 0.6));
      // the nose (a soft round nub)
      p.ell(0, R * 0.17, R * 0.14, R * 0.11, rgba(P.skinDk, 0.45), 0);
      p.ell(-R * 0.03, R * 0.13, R * 0.1, R * 0.08, P.skin, 0);
      p.stroke(thru([-R * 0.11, R * 0.22], [0, R * 0.27], [R * 0.11, R * 0.22], 8), OL * 0.8);
      p.dot(-R * 0.05, R * 0.1, R * 0.03, rgba(WHITE, 0.6));
      // THE SHADES: two glossy rounded lenses + a bridge + temples to the ears
      for (const sd of [-1, 1]) p.stroke([[sd * R * 0.66, lensY - R * 0.1], [sd * R * 0.93, -R * 0.02]], OL * 1.3, P.shadesRim);
      const lens = (sd: number): P2[] => {
        const cx = sd * R * 0.37, w = R * 0.33, top = lensY - R * 0.19, bot = lensY + R * 0.2, o: P2[] = [];
        const kin = 0.8, kout = 0.9, xr = sd > 0 ? kout : kin, xl = sd > 0 ? kin : kout;
        o.push(...thru([cx - w, top], [cx, top - R * 0.03], [cx + w, top], 8));
        o.push(...thru([cx + w, top], [cx + w * 1.04, lensY + R * 0.02], [cx + w * xr, bot - R * 0.06], 6).slice(1));
        o.push(...thru([cx + w * xr, bot - R * 0.06], [cx, bot + R * 0.04], [cx - w * xl, bot - R * 0.06], 10).slice(1));
        o.push(...thru([cx - w * xl, bot - R * 0.06], [cx - w * 1.04, lensY + R * 0.02], [cx - w, top], 6).slice(1));
        return o;
      };
      p.stroke(thru([-R * 0.06, lensY - R * 0.12], [0, lensY - R * 0.17], [R * 0.06, lensY - R * 0.12], 6), OL * 1.5, P.shadesRim);
      for (const sd of [-1, 1]) {
        const L = lens(sd), g = p.g, cx = sd * R * 0.37;
        const gr = g.createLinearGradient(cx, lensY - R * 0.2, cx, lensY + R * 0.2);
        gr.addColorStop(0, "#34406a"); gr.addColorStop(0.5, P.shades); gr.addColorStop(1, "#0c0d14");
        p.path(L, true); g.fillStyle = gr; g.fill();
        p.clip(L, () => {
          // a soft sky reflection band + a crisp diagonal streak (premium gloss)
          p.poly([[cx - R * 0.36, lensY - R * 0.2], [cx - R * 0.12, lensY - R * 0.2], [cx - R * 0.34, lensY + R * 0.22], [cx - R * 0.52, lensY + R * 0.22]], rgba(P.shadesHi, 0.45), 0);
          p.poly([[cx - R * 0.02, lensY - R * 0.2], [cx + R * 0.05, lensY - R * 0.2], [cx - R * 0.15, lensY + R * 0.22], [cx - R * 0.22, lensY + R * 0.22]], rgba(WHITE, 0.26), 0);
          if (Fc.glint > 0.02) {
            const x = -R * 0.9 + (1 - Fc.glint) * R * 1.8;
            alpha(p, Fc.glint, () => p.poly([[x, lensY - R * 0.3], [x + R * 0.16, lensY - R * 0.3], [x - R * 0.06, lensY + R * 0.3], [x - R * 0.22, lensY + R * 0.3]], rgba(WHITE, 0.9), 0));
          }
        });
        p.poly(L, null, OL * 1.25);
        p.dot(cx - R * 0.17, lensY - R * 0.08, R * 0.035, rgba(WHITE, 0.9));
      }
      // the mouth: cool half-smile (default) .. the BIG closed grin; the mock-surprise = a small closed wavy line
      const my = R * 0.48;
      if (Fc.wow > 0.5) wavyMouth(p, R * 0.17, my, OL * 1.2);
      else mouthLine(p, R * (0.3 + 0.12 * Fc.grin), my, -0.05 + 0.95 * Fc.grin, (1 - Fc.grin) * 0.6 * Fc.cool, OL * 1.25, Fc.grin);
      for (const sd of [-1, 1]) p.ell(sd * R * 0.58, R * 0.33, R * 0.14, R * 0.08, rgba("#e07a5a", 0.15 + 0.15 * Fc.grin), 0);
    });
  });
};
/** THE TORSO (suit jacket + shirt V + tie + lapels + pocket square), card units */
export const drawPbTorso = (p: Pen, B: PbBody, lt: number) => {
  const x0 = B.x0, X = (m: number) => x0 + M(m), sh = B.sh, hip = B.hip, nk = B.neck, sx = M(B.sx), lean = B.lean;
  const hem = hip + M(0.08);
  // the neck
  p.poly(rrect(x0 - M(0.065), nk - M(0.08), x0 + M(0.065), nk + M(0.04), M(0.03)), P.skin, OL);
  const jk: P2[] = [];
  jk.push(...thru([x0 - sx - M(0.035), sh + M(0.03)], [x0 - sx, sh - M(0.045)], [x0 - M(0.08), nk + M(0.01)], 10));
  jk.push(...thru([x0 + M(0.08), nk + M(0.01)], [x0 + sx, sh - M(0.045)], [x0 + sx + M(0.035), sh + M(0.03)], 10));
  jk.push(...thru([x0 + sx + M(0.035), sh + M(0.03)], [x0 + M(0.2) + lean, (sh + hem) / 2 + M(0.02)], [x0 + M(0.215) + lean, hem], 10).slice(1));
  jk.push(...thru([x0 + M(0.215) + lean, hem], [x0 + lean, hem + M(0.035)], [x0 - M(0.215) + lean, hem], 10).slice(1));
  jk.push(...thru([x0 - M(0.215) + lean, hem], [x0 - M(0.2) + lean, (sh + hem) / 2 + M(0.02)], [x0 - sx - M(0.035), sh + M(0.03)], 10).slice(1));
  p.gradFill(jk, P.suit, P.suitDk, lt, 0.25);
  const vb = sh + M(0.3);
  p.clip(jk, () => {
    // the shirt V + tie
    const v: P2[] = [[x0 - M(0.09), nk - M(0.02)], [x0 + M(0.09), nk - M(0.02)], [x0 + M(0.012) + lean * 0.5, vb], [x0 - M(0.012) + lean * 0.5, vb]];
    p.poly(v, P.shirt, OL * 0.8);
    p.ell(x0 + M(0.03), sh + M(0.12), M(0.03), M(0.09), rgba(P.shirtDk, 0.5), 0);
    // the slim tie (its tip flaps in the wind: B.tie)
    const tx = x0 + lean * 0.4, tw = M(0.028), tb = sh + M(0.29), sway = M(0.035) * B.tie;
    p.poly([[tx - M(0.022), nk + M(0.02)], [tx + M(0.022), nk + M(0.02)], [tx + M(0.012), nk + M(0.05)], [tx - M(0.012), nk + M(0.05)]], P.tie, OL * 0.7);
    p.poly([[tx - M(0.012), nk + M(0.05)], [tx + M(0.012), nk + M(0.05)], [tx + tw + sway * 0.6, tb - M(0.04)], [tx + sway, tb], [tx - tw + sway * 0.6, tb - M(0.04)]], P.tie, OL * 0.7);
    p.stroke([[tx + M(0.004), nk + M(0.06)], [tx + M(0.008) + sway * 0.5, tb - M(0.06)]], M(0.006), rgba(WHITE, 0.2));
    // the lapels (a lighter satin band along the V)
    for (const sd of [-1, 1]) {
      const lp: P2[] = [[x0 + sd * M(0.09), nk - M(0.03)], [x0 + sd * M(0.16), nk + M(0.03)], [x0 + sd * M(0.13), nk + M(0.1)], [x0 + sd * M(0.16), nk + M(0.13)], [x0 + sd * M(0.03) + lean * 0.5, vb + M(0.01)], [x0 + sd * M(0.012) + lean * 0.5, vb]];
      p.poly(lp, P.suitHi, OL * 0.8);
    }
    // the pocket square (white) on his left chest (screen-right)
    p.poly([[X(0.095), sh + M(0.15)], [X(0.175), sh + M(0.15)], [X(0.16), sh + M(0.12)], [X(0.145), sh + M(0.135)], [X(0.125), sh + M(0.115)], [X(0.11), sh + M(0.135)]], P.shirt, OL * 0.6);
    p.stroke([[X(0.09), sh + M(0.155)], [X(0.18), sh + M(0.155)]], OL * 0.9, P.suitDk);
    for (const by of [vb + M(0.035), vb + M(0.115)]) { p.dot(x0 + lean * 0.6, by, M(0.014), INK); p.dot(x0 + lean * 0.6, by, M(0.009), "#4a5068"); }
    for (const sd of [-1, 1]) p.stroke([[x0 + sd * M(0.17), sh + M(0.18)], [x0 + sd * M(0.19) + lean, hem - M(0.02)]], M(0.03), rgba(P.suitDk, 0.35));
  });
  p.poly(jk, null, OL);
  // the crisp shirt collar points at the neck
  for (const sd of [-1, 1]) p.poly([[x0 + sd * M(0.012), nk + M(0.035)], [x0 + sd * M(0.085), nk - M(0.035)], [x0 + sd * M(0.1), nk + M(0.015)], [x0 + sd * M(0.04), nk + M(0.06)]], P.shirt, OL * 0.75);
};
/** a leg: hip -> knee -> ankle (units), trouser tube + a glossy shoe */
export const drawLeg = (p: Pen, hp: P2, kn: P2, an: P2, sd: number, w: number, col: string, colDk: string, shoe: string, lt: number, toe = 1) => {
  const path = thru(hp, kn, an, 10), pts = tubePts(path, w, w * 0.82);
  p.gradFill(pts, col, colDk, lt, 0.3); p.poly(pts, null, OL);
  const sp = ell(an[0] + sd * w * 0.18 * toe, an[1] + w * 0.22, w * 0.62, w * 0.34, 32);
  p.shadedFill(sp, shoe, "#000000", lt, w * 0.6, 0.4); p.poly(sp, null, OL);
  p.ell(an[0] + sd * w * 0.28 * toe - w * 0.15, an[1] + w * 0.1, w * 0.18, w * 0.07, rgba(WHITE, 0.5), 0, 0, 360, -10);
};

// ---------------- held items ----------------
export const lerpCol = (a: string, b: string, u: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), k = cl01(u);
  const c = (s: number) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, k));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};
/** a round heart (centre, half-width r) */
export const heartPts = (x: number, y: number, r: number): P2[] => {
  const o: P2[] = [];
  for (let i = 0; i < 40; i++) { const t = (i / 40) * TAU, hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); o.push([x + (hx / 16) * r, y + (hy / 16) * r + r * 0.1]); }
  return o;
};
export const heart = (p: Pen, x: number, y: number, r: number, col: string, ol = 0) => p.poly(heartPts(x, y, r), col, ol);
/** THE PHONE (units; centre c, k pop scale, glow): a dark rounded phone, its glowing screen to the lens with a HEART notification bubble
 *  (no app logo, no text) */
export const drawPhone = (p: Pen, c: P2, k: number, glow: number, tilt: number) => {
  if (k < 0.02) return;
  local(p, c[0], c[1], tilt, () => {
    const w = M(0.05), h = M(0.088);
    if (glow > 0.02) { const g = p.g, gr = g.createRadialGradient(0, 0, 0, 0, 0, h * 1.6); gr.addColorStop(0, rgba(P.phoneGlow, 0.35 * glow)); gr.addColorStop(1, rgba(P.phoneGlow, 0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, h * 1.6, 0, TAU); g.fill(); }
    p.poly(rrect(-w, -h, w, h, M(0.016)), P.phone, OL);
    const sc = rrect(-w + M(0.008), -h + M(0.01), w - M(0.008), h - M(0.01), M(0.01));
    p.poly(sc, lerpCol("#202838", P.phoneGlow, glow), 0);
    if (glow > 0.05) alpha(p, glow, () => {
      p.poly(rrect(-w + M(0.016), -h + M(0.03), w - M(0.016), -h + M(0.075), M(0.012)), "#ffffff", 0);
      heart(p, -w + M(0.033), -h + M(0.052), M(0.013), P.heart);
      p.stroke([[-w + M(0.052), -h + M(0.045)], [w - M(0.026), -h + M(0.045)]], M(0.007), "#c8d0e0");
      p.stroke([[-w + M(0.052), -h + M(0.061)], [w - M(0.04), -h + M(0.061)]], M(0.007), "#c8d0e0");
      for (let i = 0; i < 3; i++) heart(p, -w + M(0.022) + i * M(0.028), M(0.03) + (i % 2) * M(0.02), M(0.01), rgba(P.heart, 0.75));
    });
    p.ell(-w * 0.45, -h * 0.55, w * 0.2, h * 0.08, rgba(WHITE, 0.35), 0, 0, 360, -30);
  }, k);
};
/** THE MIC (units): a SHORT FAT round mic (a grille ball + a short fat handle), c = the grip centre; drawn under the fist */
export const drawMic = (p: Pen, c: P2, a: number) => {
  local(p, c[0], c[1], a, () => {
    p.poly(rrect(-M(0.026), -M(0.06), M(0.026), M(0.05), M(0.02)), "#2a2c36", OL);
    p.ell(0, -M(0.055), M(0.03), M(0.009), "#c8a040", OL * 0.6);
    const r = M(0.048), gy = -M(0.1), gp = ell(0, gy, r, r, 40);
    p.shadedFill(gp, "#c8ccd8", "#5a5e6a", -2.3, r, 0.4);
    p.clip(gp, () => { for (let i = -3; i <= 3; i++) { p.stroke([[i * r * 0.28, gy - r], [i * r * 0.28, gy + r]], M(0.004), rgba("#3a3e4a", 0.5)); p.stroke([[-r, gy + i * r * 0.28], [r, gy + i * r * 0.28]], M(0.004), rgba("#3a3e4a", 0.5)); } });
    p.poly(gp, null, OL);
    p.ell(-r * 0.35, gy - r * 0.4, r * 0.25, r * 0.15, rgba(WHITE, 0.75), 0, 0, 360, -30);
  });
};
/** THE GIANT GOLDEN KEY (units): centre c, axis angle th (0 = the bow on the RIGHT, the bit on the LEFT), length L, k scale, alpha a, shine
 *  0..1 (a white band sweeping along it). A big round bow ring, a SHORT FAT shaft, a chunky toothed bit. */
export const drawKey = (p: Pen, c: P2, th: number, L: number, k: number, a: number, shine: number) => {
  if (k < 0.02 || a < 0.02) return;
  alpha(p, a, () => local(p, c[0], c[1], th, () => {
    const R = M(0.12), bx = L * 0.5 - R, sw = M(0.064), x0 = -L * 0.5;
    const g = p.g, gr = g.createLinearGradient(0, -R, 0, R);
    gr.addColorStop(0, P.goldHi); gr.addColorStop(0.45, P.gold); gr.addColorStop(1, P.goldDk);
    const fillG = (pts: P2[], ol = OL) => { p.path(pts, true); g.fillStyle = gr; g.fill(); p.poly(pts, null, ol); };
    // the chunky bit (two square teeth hanging below the tip)
    const bit: P2[] = [[x0, -sw * 0.45], [x0 + M(0.13), -sw * 0.45], [x0 + M(0.13), sw / 2 + M(0.07)], [x0 + M(0.09), sw / 2 + M(0.07)], [x0 + M(0.09), sw / 2 + M(0.035)], [x0 + M(0.055), sw / 2 + M(0.035)], [x0 + M(0.055), sw / 2 + M(0.07)], [x0, sw / 2 + M(0.07)]];
    fillG(rrectPoly(bit));
    const shaft = rrect(x0 + M(0.02), -sw / 2, bx - R * 0.7, sw / 2, sw * 0.45);
    fillG(shaft);
    fillG(rrect(bx - R * 1.08, -sw * 0.78, bx - R * 0.74, sw * 0.78, M(0.012)));
    // the bow: a fat round ring
    const outer = ell(bx, 0, R, R, 48), inner = ell(bx, 0, R * 0.44, R * 0.44, 32);
    g.beginPath(); outer.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    inner.slice().reverse().forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = gr; g.fill("evenodd");
    p.poly(outer, null, OL); p.poly(inner, null, OL * 0.9);
    for (let i = 0; i < 6; i++) { const an = (i / 6) * TAU + 0.3; p.dot(bx + Math.cos(an) * R * 0.72, Math.sin(an) * R * 0.72, M(0.01), P.goldDk); }
    p.ell(bx - R * 0.35, -R * 0.62, R * 0.25, R * 0.09, rgba(WHITE, 0.8), 0, 0, 360, -25);
    p.stroke([[x0 + M(0.05), -sw * 0.22], [bx - R * 1.12, -sw * 0.22]], M(0.011), rgba(WHITE, 0.6));
    if (shine > 0.02 && shine < 0.98) {
      const x = -L * 0.6 + shine * L * 1.2;
      p.clip(rrect(x0, -R, L * 0.5, R, 4), () => alpha(p, 1, () => { p.clip(shaft, () => p.poly([[x - M(0.03), -R], [x + M(0.025), -R], [x - M(0.02), R], [x - M(0.075), R]], rgba(WHITE, 0.85), 0)); p.clip(outer, () => p.poly([[x - M(0.03), -R], [x + M(0.025), -R], [x - M(0.02), R], [x - M(0.075), R]], rgba(WHITE, 0.85), 0)); }));
    }
  }, k));
};
const rrectPoly = (pts: P2[]) => pts;

// ======================================================================================================================
// THE WRITER (seated behind his desk; a teal hoodie, messy brown hair, a friendly generic face)
// ======================================================================================================================
export const WR_HR = M(0.205);
export const WR_ARM: ArmLook = { cloth: P.hoodie, clothDk: P.hoodieDk, cuff: P.hoodieDk, skin: P.wSkin, skinDk: P.wSkinDk, sw: M(0.1), ms: MS_SM };
export type WrFace = { lidL: number; lidR: number; look: P2; wide: number; browL: number; browR: number; mouth: "smile" | "smirk" | "grin" | "wavy"; mk: number; blush: number };
export const drawWriterTorso = (p: Pen, sh: number, lt: number, x0 = 300) => {
  const sx = M(0.2), bot = sh + M(0.55);
  p.poly(rrect(x0 - M(0.06), sh - M(0.12), x0 + M(0.06), sh, M(0.03)), P.wSkin, OL);
  const t: P2[] = [];
  t.push(...thru([x0 - sx - M(0.03), sh + M(0.04)], [x0 - sx + M(0.01), sh - M(0.04)], [x0 - M(0.07), sh - M(0.06)], 8));
  t.push(...thru([x0 + M(0.07), sh - M(0.06)], [x0 + sx - M(0.01), sh - M(0.04)], [x0 + sx + M(0.03), sh + M(0.04)], 8));
  t.push([x0 + sx + M(0.06), bot], [x0 - sx - M(0.06), bot]);
  p.gradFill(t, P.hoodie, P.hoodieDk, lt, 0.3); p.poly(t, null, OL);
  // the hood bunched behind the neck (a fat soft roll), two SHORT fat drawstrings with round tips
  const hy = sh - M(0.045);
  p.poly(thru([x0 - M(0.16), hy + M(0.03)], [x0, hy - M(0.07)], [x0 + M(0.16), hy + M(0.03)], 14).concat(thru([x0 + M(0.1), hy + M(0.065)], [x0, hy + M(0.025)], [x0 - M(0.1), hy + M(0.065)], 10)), P.hoodieDk, OL);
  for (const sd of [-1, 1]) {
    const a: P2 = [x0 + sd * M(0.045), hy + M(0.06)], b: P2 = [x0 + sd * M(0.05), hy + M(0.13)];
    tube(p, [a, b], M(0.017), P.hoodieStr, M(0.017), OL * 0.7);
    p.ell(b[0], b[1] + M(0.01), M(0.018), M(0.018), P.hoodieStr, OL * 0.7);
  }
};
export const drawWriterHead = (p: Pen, hc: P2, tilt: number, hs: number, Fc: WrFace, lt: number) => {
  const R = WR_HR * hs;
  local(p, hc[0], hc[1], tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * R * 0.95, R * 0.1, R * 0.16, R * 0.21, P.wSkin, OL);
    const hp = ell(0, 0, R * 0.98, R, 64);
    p.shadedFill(hp, P.wSkin, P.wSkinDk, lt, R, 0.42); p.poly(hp, null, OL * 1.1);
    // messy hair: round clumps over the top + a front swoop
    const clumps: [number, number, number][] = [[-0.72, -0.5, 0.36], [-0.38, -0.78, 0.4], [0.05, -0.88, 0.42], [0.45, -0.75, 0.4], [0.76, -0.45, 0.32], [-0.15, -0.6, 0.38], [0.3, -0.55, 0.36]];
    const hairPts: P2[][] = clumps.map(([x, y, r]) => ell(x * R, y * R, r * R, r * R * 0.9, 28));
    for (const h of hairPts) p.poly(h, P.wHair, OL);
    for (const h of hairPts) p.poly(h, P.wHair, 0);
    p.poly(thru([-R * 0.75, -R * 0.42], [-R * 0.2, -R * 0.22], [R * 0.3, -R * 0.5], 12).concat(thru([R * 0.3, -R * 0.5], [-R * 0.2, -R * 0.7], [-R * 0.75, -R * 0.42], 10)), P.wHair, 0);
    p.stroke(thru([-R * 0.72, -R * 0.4], [-R * 0.2, -R * 0.22], [R * 0.32, -R * 0.48], 12), OL);
    p.stroke(thru([-R * 0.2, -R * 0.75], [R * 0.05, -R * 0.62], [R * 0.3, -R * 0.78], 8), OL * 0.7, P.wHairDk);
    p.ell(-R * 0.35, -R * 0.82, R * 0.16, R * 0.06, rgba(WHITE, 0.3), 0, 0, 360, -20);
    for (const [sd, b] of [[-1, Fc.browL], [1, Fc.browR]] as [number, number][]) brow(p, sd * R * 0.18, -R * 0.2 - b * R * 0.16, sd * R * 0.55, -R * 0.24 - b * R * 0.2, R * 0.04, R * 0.06, P.wHairDk);
    for (const [sd, lid] of [[-1, Fc.lidL], [1, Fc.lidR]] as [number, number][]) local(p, sd * R * 0.36, R * 0.02, 0, () => dotEye(p, R * 0.1, lid, Fc.look, Fc.wide));
    p.ell(0, R * 0.25, R * 0.09, R * 0.075, rgba(P.wSkinDk, 0.6), 0);
    p.ell(-R * 0.02, R * 0.22, R * 0.06, R * 0.045, rgba(WHITE, 0.35), 0);
    for (const sd of [-1, 1]) { p.ell(sd * R * 0.58, R * 0.33, R * 0.15, R * 0.085, rgba("#ff8a8a", 0.25 + 0.4 * Fc.blush), 0); for (let i = 0; i < 3; i++) p.dot(sd * R * (0.5 + 0.09 * i), R * (0.25 + 0.05 * (i % 2)), R * 0.018, rgba(P.wSkinDk, 0.8)); }
    const my = R * 0.52;
    if (Fc.mouth === "wavy") wavyMouth(p, R * 0.16, my, OL * 1.15);
    else if (Fc.mouth === "smirk") mouthLine(p, R * 0.3, my, 0.3 * Fc.mk + 0.15, 0.9 * Fc.mk, OL * 1.2, 0.5 * Fc.mk);
    else if (Fc.mouth === "grin") mouthLine(p, R * 0.36, my, 0.4 + 0.6 * Fc.mk, 0, OL * 1.2, Fc.mk);
    else mouthLine(p, R * 0.27, my, 0.3, 0.1, OL * 1.15, 0);
  });
};

// ======================================================================================================================
// THE MAYOR (standing; burgundy coat, golden SASH (no text), green scarf, white hair + a big friendly white moustache)
// ======================================================================================================================
export const MY_HR = M(0.215);
export const MY_ARM: ArmLook = { cloth: P.coat, clothDk: P.coatDk, cuff: P.coatDk, skin: P.mSkin, skinDk: "#d8a888", sw: M(0.1), ms: MS_SM };
export const drawMayorBody = (p: Pen, sh: number, hip: number, lt: number, x0 = 300) => {
  for (const sd of [-1, 1]) drawLeg(p, [x0 + sd * M(0.09), hip], [x0 + sd * M(0.1), (hip + uY(0.08)) / 2], [x0 + sd * M(0.105), uY(0.07)], sd, M(0.14), "#3a3448", "#24202e", "#5a3a2a", lt, 0.6);
  const sx = M(0.22), hem = hip + M(0.2), c: P2[] = [];
  c.push(...thru([x0 - sx - M(0.03), sh + M(0.04)], [x0 - sx, sh - M(0.04)], [x0 - M(0.08), sh - M(0.06)], 8));
  c.push(...thru([x0 + M(0.08), sh - M(0.06)], [x0 + sx, sh - M(0.04)], [x0 + sx + M(0.03), sh + M(0.04)], 8));
  c.push(...thru([x0 + sx + M(0.03), sh + M(0.04)], [x0 + M(0.25), (sh + hem) / 2], [x0 + M(0.27), hem], 8).slice(1));
  c.push(...thru([x0 + M(0.27), hem], [x0, hem + M(0.03)], [x0 - M(0.27), hem], 8).slice(1));
  c.push(...thru([x0 - M(0.27), hem], [x0 - M(0.25), (sh + hem) / 2], [x0 - sx - M(0.03), sh + M(0.04)], 8).slice(1));
  p.gradFill(c, P.coat, P.coatDk, lt, 0.25); p.poly(c, null, OL);
  p.clip(c, () => {
    p.stroke([[x0, sh], [x0, hem]], OL * 0.8, rgba(P.coatDk, 0.9));
    for (let i = 0; i < 3; i++) p.dot(x0 + M(0.035), sh + M(0.12) + i * M(0.11), M(0.014), P.sash);
    // THE SASH: a broad golden band from his right shoulder (screen-left) across to his left side
    const s: P2[] = [[x0 - sx - M(0.02), sh - M(0.02)], [x0 - sx + M(0.1), sh - M(0.04)], [x0 + M(0.3), hip - M(0.12)], [x0 + M(0.3), hip + M(0.0)]];
    p.poly(s, P.sash, OL * 0.8);
    p.stroke([[x0 - sx + M(0.04), sh + M(0.0)], [x0 + M(0.3), hip - M(0.05)]], M(0.008), rgba(P.sashDk, 0.8));
    const mc: P2 = [x0 - M(0.02), sh + M(0.17)];
    for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; p.ell(mc[0] + Math.cos(a) * M(0.032), mc[1] + Math.sin(a) * M(0.032), M(0.022), M(0.022), "#e8303a", 0); }
    p.ell(mc[0], mc[1], M(0.035), M(0.035), P.gold, OL * 0.7); p.dot(mc[0] - M(0.01), mc[1] - M(0.012), M(0.009), rgba(WHITE, 0.8));
  });
  // the green scarf round the neck (a fat soft roll + a short knot)
  p.poly(thru([x0 - M(0.15), sh - M(0.05)], [x0, sh + M(0.04)], [x0 + M(0.15), sh - M(0.05)], 12).concat(thru([x0 + M(0.13), sh - M(0.11)], [x0, sh - M(0.04)], [x0 - M(0.13), sh - M(0.11)], 12)), P.scarf, OL);
  p.poly(rrect(x0 + M(0.04), sh - M(0.04), x0 + M(0.1), sh + M(0.08), M(0.02)), P.scarf, OL * 0.9);
  for (let i = 0; i < 2; i++) p.stroke([[x0 + M(0.045), sh + M(0.01) + i * M(0.035)], [x0 + M(0.095), sh + M(0.01) + i * M(0.035)]], M(0.008), rgba("#ffffff", 0.35));
};
export const drawMayorHead = (p: Pen, hc: P2, tilt: number, lookX: number, lid: number, smile: number, lt: number) => {
  const R = MY_HR;
  local(p, hc[0], hc[1], tilt, () => {
    const fx = lookX * R * 0.12;
    for (const sd of [-1, 1]) p.ell(sd * R * 0.95, R * 0.1, R * 0.16, R * 0.21, P.mSkin, OL);
    const hp = ell(0, 0, R * 0.98, R, 64);
    p.shadedFill(hp, P.mSkin, "#d8a888", lt, R, 0.42); p.poly(hp, null, OL * 1.1);
    for (const sd of [-1, 1]) for (const [x, y, r] of [[0.9, -0.25, 0.24], [0.98, 0.02, 0.2], [0.72, -0.5, 0.22]] as [number, number, number][]) p.ell(sd * x * R, y * R, r * R, r * R, P.mHair, OL * 0.8);
    p.poly(thru([-R * 0.8, -R * 0.5], [-R * 0.1, -R * 1.25], [R * 0.8, -R * 0.5], 16).concat(thru([R * 0.75, -R * 0.55], [R * 0.1, -R * 0.82], [-R * 0.75, -R * 0.55], 12)), P.mHair, OL);
    p.ell(-R * 0.25, -R * 0.9, R * 0.2, R * 0.06, rgba(WHITE, 0.7), 0, 0, 360, -15);
    local(p, fx, 0, 0, () => {
      for (const sd of [-1, 1]) brow(p, sd * R * 0.16, -R * 0.3, sd * R * 0.52, -R * 0.33, R * 0.06, R * 0.07, P.mHair);
      for (const sd of [-1, 1]) local(p, sd * R * 0.34, -R * 0.06, 0, () => dotEye(p, R * 0.09, lid, [lookX * 0.6, 0], 0));
      for (const sd of [-1, 1]) p.ell(sd * R * 0.55, R * 0.22, R * 0.15, R * 0.09, rgba("#ff7a7a", 0.4), 0);
      p.ell(0, R * 0.16, R * 0.12, R * 0.1, "#f0b090", OL * 0.8);
      p.dot(-R * 0.04, R * 0.12, R * 0.03, rgba(WHITE, 0.7));
      // the big friendly MOUSTACHE (round puffs) + a happy closed smile under it
      mouthLine(p, R * 0.22, R * 0.49, 0.5 * smile + 0.2, 0, OL, 0);
      for (const sd of [-1, 1]) p.ell(sd * R * 0.15, R * 0.33, R * 0.19, R * 0.1, P.mHair, OL * 0.9, 0, 360, sd * 12);
      p.ell(0, R * 0.31, R * 0.08, R * 0.07, P.mHair, 0);
    });
  });
};

// ======================================================================================================================
// THE CROWD (Coast Guard folks in generic NAVY JACKETS, seen from BEHIND facing the stage; both open palms up at shoulder height)
// ======================================================================================================================
export type CrowdLook = { skin: string; hair: string; hat: string | null; h: number; wide: number };
export const crowdLook = (i: number): CrowdLook => {
  const hs = [0.9, 0.23, 0.61, 0.07, 0.42, 0.77, 0.33, 0.55, 0.12, 0.68, 0.96, 0.28, 0.5, 0.84, 0.19, 0.71, 0.03, 0.46];
  const r = hs[i % hs.length];
  return {
    skin: [P.skinA, P.skinB, P.skinC, P.skinD][i % 4], hair: ["#3a2418", "#c89a4a", "#1c1414", "#8a4a2a", "#5a4a40"][(i * 3) % 5],
    hat: i % 3 === 0 ? P.crowdHatA : i % 3 === 1 ? null : [P.crowdHatB, P.crowdHatC][i % 2], h: 1.46 + 0.14 * r, wide: 0.9 + (0.2 * ((i * 7) % 5)) / 4,
  };
};
/** one crowd member (units, ground y 975 at x 300), from behind: a CHUNKY round heads-and-shoulders figure (a wide rounded jacket blob, no
 *  legs: the frame + the rows in front crop them), both open palms up at shoulder height; up = 0..1 the cheer, ph = the beat phase */
export const drawCrowd = (p: Pen, L: CrowdLook, up: number, lt: number, ph: number) => {
  const hy = uY(L.h), R = M(0.2), sh = uY(L.h - 0.26), wk = L.wide;
  const pump = Math.max(0, Math.cos(ph * TAU));
  const arms: ArmD[] = [-1, 1].map((sd) => {
    const S: P2 = [300 + sd * M(0.2) * wk, sh + M(0.06)];
    const Wt: P2 = [300 + sd * M(0.37) * wk, lerp(sh + M(0.14), sh - M(0.02) - M(0.04) * pump, up)];
    const a = lerp(sd * 0.9, sd * 0.3, up), off = palmOff(a, MS_SM), W0: P2 = [Wt[0] - off[0], Wt[1] - off[1]];
    const [E, W] = ik2(S, W0, M(0.17), M(0.15), [sd, 1]);
    return { S, E, W, a, fl: 1 };
  });
  const look: ArmLook = { cloth: P.navy, clothDk: P.navyDk, cuff: P.navyDk, skin: L.skin, skinDk: "#a8785a", sw: M(0.1), ms: MS_SM };
  const sx = M(0.24) * wk, bot = uY(0.32), j: P2[] = [];
  j.push(...thru([300 - sx - M(0.02), sh + M(0.07)], [300 - sx + M(0.02), sh - M(0.03)], [300 - M(0.08), sh - M(0.05)], 8));
  j.push(...thru([300 + M(0.08), sh - M(0.05)], [300 + sx - M(0.02), sh - M(0.03)], [300 + sx + M(0.02), sh + M(0.07)], 8));
  j.push(...thru([300 + sx + M(0.02), sh + M(0.07)], [300 + sx + M(0.06), (sh + bot) / 2], [300 + sx * 0.7, bot], 10).slice(1));
  j.push(...thru([300 + sx * 0.7, bot], [300, bot + M(0.05)], [300 - sx * 0.7, bot], 10).slice(1));
  j.push(...thru([300 - sx * 0.7, bot], [300 - sx - M(0.06), (sh + bot) / 2], [300 - sx - M(0.02), sh + M(0.07)], 10).slice(1, -1));
  p.gradFill(j, P.navy, P.navyDk, lt, 0.3); p.poly(j, null, OL);
  p.clip(j, () => p.stroke([[300, sh], [300, bot]], OL * 0.6, rgba("#0a1024", 0.8)));
  for (const A of arms) drawArm(p, A, look, lt);
  p.poly(thru([300 - M(0.11), sh - M(0.04)], [300, sh - M(0.09)], [300 + M(0.11), sh - M(0.04)], 10).concat([[300 + M(0.1), sh + M(0.02)], [300 - M(0.1), sh + M(0.02)]]), P.navyDk, OL * 0.8);
  for (const sd of [-1, 1]) p.ell(300 + sd * R * 0.95, hy + R * 0.12, R * 0.15, R * 0.2, L.skin, OL);
  const hp = ell(300, hy, R * 0.96, R, 48);
  p.shadedFill(hp, L.hair, "#1a1014", lt, R, 0.42);
  // from BEHIND: the back of the head is HAIR (never a blank face); a little skin at the nape
  p.clip(hp, () => p.ell(300, hy + R * 1.02, R * 0.5, R * 0.22, L.skin, 0));
  p.poly(hp, null, OL);
  if (L.hat) {
    const hat = thru([300 - R * 1.0, hy - R * 0.05], [300, hy - R * 1.35], [300 + R * 1.0, hy - R * 0.05], 18);
    p.poly(hat, L.hat, OL); p.poly(rrect(300 - R * 1.02, hy - R * 0.22, 300 + R * 1.02, hy + R * 0.12, R * 0.14), lerpCol(L.hat, "#000000", 0.18), OL);
    for (let i = -3; i <= 3; i++) p.stroke([[300 + i * R * 0.26, hy - R * 0.18], [300 + i * R * 0.26, hy + R * 0.08]], M(0.006), rgba("#000000", 0.18));
    p.ell(300, hy - R * 1.12, R * 0.26, R * 0.24, "#ffffff", OL);
  } else {
    for (let i = -2; i <= 2; i++) p.stroke(thru([300 + i * R * 0.28, hy - R * 0.7], [300 + i * R * 0.34, hy], [300 + i * R * 0.3, hy + R * 0.6], 8), M(0.005), rgba("#000000", 0.18));
    p.ell(300 - R * 0.3, hy - R * 0.55, R * 0.22, R * 0.08, rgba(WHITE, 0.25), 0, 0, 360, -20);
  }
};

// ======================================================================================================================
// THE BEAR (a round plush Kodiak bear mascot sitting: round ears, a cream muzzle, round paw pads, NO claws)
// ======================================================================================================================
export const drawBear = (p: Pen, wig: number, happy: number, lt: number) => {
  local(p, 300, 975, wig, () => {
    const b = (m: number) => M(m);
    for (const sd of [-1, 1]) { p.ell(sd * b(0.075), -b(0.035), b(0.055), b(0.042), P.bear, OL); p.ell(sd * b(0.075), -b(0.03), b(0.03), b(0.024), P.bearMuzzle, 0); }
    const bp = ell(0, -b(0.135), b(0.135), b(0.13), 48);
    p.shadedFill(bp, P.bear, P.bearDk, lt, b(0.13), 0.4); p.poly(bp, null, OL);
    p.ell(0, -b(0.12), b(0.08), b(0.075), P.bearMuzzle, 0);
    for (const sd of [-1, 1]) {
      const ax = sd * b(0.13), ay = -b(0.17) - happy * b(0.03);
      p.ell(ax, ay, b(0.05), b(0.042), P.bear, OL, 0, 360, sd * (20 + 25 * happy));
      p.ell(ax + sd * b(0.012), ay, b(0.022), b(0.02), P.bearMuzzle, 0);
    }
    for (const sd of [-1, 1]) p.ell(sd * b(0.03), -b(0.245), b(0.03), b(0.02), P.ribbon, OL * 0.7, 0, 360, sd * 15);
    p.ell(0, -b(0.245), b(0.014), b(0.014), P.ribbon, OL * 0.7);
    const hy = -b(0.33);
    for (const sd of [-1, 1]) { p.ell(sd * b(0.095), hy - b(0.095), b(0.045), b(0.045), P.bear, OL); p.ell(sd * b(0.095), hy - b(0.093), b(0.024), b(0.024), "#f0a8a0", 0); }
    const hp = ell(0, hy, b(0.125), b(0.112), 48);
    p.shadedFill(hp, P.bear, P.bearDk, lt, b(0.12), 0.4); p.poly(hp, null, OL);
    p.ell(0, hy + b(0.035), b(0.058), b(0.044), P.bearMuzzle, OL * 0.8);
    p.ell(0, hy + b(0.017), b(0.02), b(0.015), P.bearNose, 0); p.dot(-b(0.006), hy + b(0.012), b(0.005), rgba(WHITE, 0.8));
    p.stroke(thru([-b(0.022), hy + b(0.045)], [-b(0.011), hy + b(0.055)], [0, hy + b(0.043)], 6), OL * 0.75);
    p.stroke(thru([0, hy + b(0.043)], [b(0.011), hy + b(0.055)], [b(0.022), hy + b(0.045)], 6), OL * 0.75);
    for (const sd of [-1, 1]) local(p, sd * b(0.05), hy - b(0.02), 0, () => dotEye(p, b(0.013), happy > 0.6 ? 0.92 : 0, [0, 0], 0));
    for (const sd of [-1, 1]) p.ell(sd * b(0.078), hy + b(0.025), b(0.022), b(0.013), rgba("#ff8a8a", 0.5), 0);
    p.ell(-b(0.05), hy - b(0.07), b(0.03), b(0.012), rgba(WHITE, 0.35), 0, 0, 360, -20);
  });
};

// ---------------- THE PRIZE CARD's portrait (overlays: ov_cards) ----------------
/** Pitbull's cartoon PORTRAIT (head + shades + big grin + suit collar) as a PNG data URL (size px square; cached) */
const PORTRAIT = new Map<number, string>();
export const pbPortraitURL = (size = 512): string => {
  const hit = PORTRAIT.get(size);
  if (hit) return hit;
  if (typeof document === "undefined") return "";
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d")!, s = size / 1000;
  g.scale(s, s);
  const p = new Pen(g);
  // the head centre at (500, 430), the shoulders below (the frame crops at the chest)
  const hc: P2 = [500, 430], sh = hc[1] + M(0.29), k = 1.9;
  g.translate(500, 430); g.scale(k / (M(1) / 463), k / (M(1) / 463)); g.translate(-500, -430);
  const B: PbBody = { hip: sh + M(0.41), sh, sx: 0.205, neck: hc[1] + M(0.225), hc, tilt: -0.05, hs: 1, tie: 0, lean: 0, x0: 500 };
  drawPbTorso(p, B, -2.3);
  drawPbHead(p, B, { grin: 1, cool: 1, wow: 0, down: 0, glint: 0.55, look: [0, 0], blink: 0, up: 0.1, lookX: 0 }, -2.3);
  const url = c.toDataURL("image/png");
  PORTRAIT.set(size, url);
  return url;
};
