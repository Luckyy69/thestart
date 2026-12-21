// OWNER: agent c (cast + fx). Every EFFECT card for "Facesee" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (headAt, headLocalW, headScr):
//   THE FACE-DETECT RINGS (faceRingAt(t, which), RINGS): a soft glowing round RING popping round an object's face the moment BEAN notices it
//     (scale 0.6 -> 1.15 -> exactly 1, SETTLED on the key word; a bright BEEP pulse ON the key): the outlet (the hook: mid-pop on frame 0,
//     loop-wrapped; again 46-70 ON "outlet" 52), the car through the window (84-110 ON "smiling" 90), the toast on its plate (136-170 ON
//     "shocked" 142), the washer (255-282 ON "these" 261). Centred on faceAt(which, t), radius FACE_R[which]; a mint-green glow ring with a
//     white inner rim + four tiny round corner dots (round only: never brackets, never lines); feathered; never over BEAN's / PAL's face.
//   THE "!" POPS (noticeAt.bang): a round white bubble with a chunky rounded "!" (a rounded bar + a round dot, drawn: no font) popping above
//     BEAN's head on each double-take SNAP (27, 93, 137), out after snap + 14.
//   THE SLIPPER PUFFS (agent c): round dust puffs left behind by PAL's exit slide (PAL_GO 640-656).
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face; nothing tube- or stick-shaped. Every fading fx card is a SOFT (see-
// through) card, so nothing pops when it fades. Sizes are in world / screen-relative units (visH).
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, FC_PAL, FACE_R, Obj, faceRingAt, faceAt, noticeAt, NOTICES, shotAt, HOOK_OUT, HOOK_CLEAR_Y } from "./story";
import { headScr, headLocalW, castOn } from "./cast";
import { baseAt, PAL_GO } from "./cast_fc_bean";
import { B_A } from "./cast_bean";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = FC_PAL;
let OFF: HTMLCanvasElement | null = null;
/** draw fn at full opacity on an offscreen copy, then composite it with alpha a (a fading cloud never shows its inner ink rims) */
const withAlpha = (g: G, a: number, fn: (h: G) => void) => {
  if (a >= 0.99) { fn(g); return; }
  const W = g.canvas.width, H = g.canvas.height;
  if (!OFF) OFF = document.createElement("canvas");
  if (OFF.width !== W || OFF.height !== H) { OFF.width = W; OFF.height = H; }
  const h = OFF.getContext("2d") as G;
  h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, W, H); h.setTransform(g.getTransform());
  fn(h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = cl(a); g.drawImage(OFF, 0, 0); g.restore();
};
const cloud = (g0: G, puffs: [number, number, number][], fill: string, hi: string, lw: number, a = 1, shade = "#e2d8ef") => {
  if (a < 0.02 || !puffs.length) return;
  if (a < 0.99) { withAlpha(g0, a, (h) => cloud(h, puffs, fill, hi, lw, 1, shade)); return; }
  const g = g0;
  g.save();
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = shade; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.06, y - r * 0.12, r * 0.92, r * 0.84, 0, 0, TAU); g.fill(); }
  g.fillStyle = hi; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.42, r * 0.34, r * 0.2, -0.4, 0, TAU); g.fill(); }
  g.restore();
};
const disc = (h: G, x: number, y: number, r: number, fill: string, lw = 0) => {
  if (lw > 0) { h.beginPath(); h.arc(x, y, r + lw, 0, TAU); h.fillStyle = INK; h.fill(); }
  h.beginPath(); h.arc(x, y, r, 0, TAU); h.fillStyle = fill; h.fill();
};
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const hsh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

/** a FACE-DETECT RING (canvas 256): a soft mint glow halo, a mint ring with an ink rim + a white inner rim, four tiny round dots at the
 *  diagonals (round only); pulse brightens it */
const ring = (g: G, a: number, pulse: number) => withAlpha(g, a, (h) => {
  const gl = h.createRadialGradient(128, 128, 84, 128, 128, 126); gl.addColorStop(0, "rgba(200,255,208,0)"); gl.addColorStop(0.5, `rgba(200,255,208,${0.35 + 0.4 * pulse})`); gl.addColorStop(1, "rgba(200,255,208,0)");
  h.fillStyle = gl; h.beginPath(); h.arc(128, 128, 126, 0, TAU); h.fill();
  h.lineWidth = 22; h.strokeStyle = INK; h.beginPath(); h.arc(128, 128, 100, 0, TAU); h.stroke();
  h.lineWidth = 14; h.strokeStyle = P.ring; h.beginPath(); h.arc(128, 128, 100, 0, TAU); h.stroke();
  h.lineWidth = 4; h.strokeStyle = pulse > 0.3 ? P.ringHi : P.ringGlow; h.beginPath(); h.arc(128, 128, 94, 0, TAU); h.stroke();
  for (let i = 0; i < 4; i++) { const an = Math.PI / 4 + (i * TAU) / 4; disc(h, 128 + Math.cos(an) * 116, 128 + Math.sin(an) * 116, 7, P.ring, 4); }
});
/** THE "!" POP (canvas 256): a round white bubble (ink rim), a chunky rounded "!" (a round-capped bar + a round dot) in warm yellow */
const bang = (g: G, a: number) => withAlpha(g, a, (h) => {
  disc(h, 128, 128, 104, P.thought, 9);
  h.lineCap = "round"; h.lineWidth = 46; h.strokeStyle = INK; h.beginPath(); h.moveTo(128, 62); h.lineTo(128, 140); h.stroke();
  h.lineWidth = 32; h.strokeStyle = P.bang; h.beginPath(); h.moveTo(128, 62); h.lineTo(128, 140); h.stroke();
  disc(h, 128, 186, 19, P.bang, 7);
});
/** a round SLIPPER PUFF cluster (canvas 256): three soft cream round puffs */
const dust = (g: G, a: number, seed: number) => withAlpha(g, a * 0.85, (h) => {
  const pf: [number, number, number][] = [[86 + 10 * hsh(seed, 1), 150, 50], [146, 118 + 10 * hsh(seed, 2), 64], [196 - 8 * hsh(seed, 3), 146, 46]];
  cloud(h, pf, P.puff, "#ffffff", 7, 1, P.puffDk);
});

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept); soft = a see-through card (fades never pop) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft ?? true });
  };
  const B = camB(id, Math.max(0, f));
  const scrOf = (Pt: V3): [number, number, number] => { const [nx, ny, d] = ndc(B, Pt); return [(nx + 1) * 720, (1 - ny) * 1280, d]; };
  /** the visible frame height (m) at a world point: sizes + paths in screen-relative units */
  const vh = (Pt: V3) => visH(B, Math.max(0.3, scrOf(Pt)[2]));
  // ---- THE SCREEN GUARD: an fx item fades (never pops) as it nears a FACE, an EYE or the watermark corner ----
  const on = (w: "bean" | "pal") => castOn(id, t, w);
  const heads = (["bean", "pal"] as const).filter(on).map((w) => ({ w, c: headScr(id, t, w) }));
  /** keep off every face + the watermark corner */
  const guard = (Pt: V3, size: number) => {
    const [x, y, d] = scrOf(Pt), h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    for (const { c: [hx, hy, hr] } of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * 1.05 + h * 0.8); k *= cl(gap / 40); }
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  // ---- THE FACE-DETECT RINGS: round an object's face (its centre), radius FACE_R, popping + settling on the key word ----
  for (const w of ["outlet", "car", "toast", "washer"] as Obj[]) {
    const R = faceRingAt(t, w);
    if (R.k < 0.02) continue;
    const Pt = faceAt(w, t), sz = 2 * FACE_R[w] * R.s * (1 + 0.06 * R.pulse), k = R.k * guard(Pt, sz * 0.3), pq = Math.round(R.pulse * 8) / 8;
    if (k > 0.03) card(`fcRing|${w}|${q8(k)}|${pq}`, (p) => ring(p.g, k, pq), Pt, sz, sz, 0.04, { cw: 256, ch: 256 });
  }
  // ---- THE "!" POP above BEAN's head (screen-right of the crown, fully OUTSIDE the head outline) on each double-take snap ----
  // (agent c) its SPOT is chosen ONCE per notice (at the settle, snap + 4: it never jumps mid-pop): above the crown on the object's side,
  // else the other side, else BESIDE the head at eye level: the first spot whose whole pop (at its 1.1 overshoot) sits inside the frame,
  // below the hook band while the hook shows, out of the watermark corner
  const Nt = noticeAt(t);
  if (Nt.bang > 0.02 && on("bean")) {
    const N = NOTICES.find(([w, , , sn, h]) => w === Nt.which && f >= sn - 1 && f < h + 8), sn = N ? N[3] : f, ts = (sn + 4) / FPS;
    // the object's side read from the live camera (as the cast's head turn): the "!" pops on the side BEAN snapped toward
    const dir = Nt.which ? (scrOf(faceAt(Nt.which, ts))[0] >= headScr(id, ts, "bean")[0] ? 1 : -1) : 1;
    const H0 = headLocalW(id, t, "bean", [0, 0]), sz = 0.07 * Math.min(vh(H0), 2.6) * Nt.bang;
    const spots: [number, number][] = [[dir * 0.95, -1.55], [-dir * 0.95, -1.55], [dir * 1.55, -0.35], [-dir * 1.55, -0.35]];
    const fits = ([sx, sy]: [number, number]) => {
      const Q = headLocalW(id, ts, "bean", [B_A * sx, B_A * sy]), [x, y, d] = scrOf(Q), hp = ((0.07 * Math.min(vh(Q), 2.6) * 1.1) / 2 / visH(B, d)) * 2560 + 24;
      const top = (sn + 4 < HOOK_OUT ? HOOK_CLEAR_Y * 2560 : 0) + 24;
      return x - hp > 0 && x + hp < 1440 && y - hp > top && y + hp < 2560 && !(x - hp < 600 && y - hp < 350);
    };
    const sp = spots.find(fits) ?? spots[0];
    const Pt = headLocalW(id, t, "bean", [B_A * sp[0], B_A * sp[1]]);
    const k = Math.min(1, Nt.bang * 1.5);
    if (k > 0.03) card(`fcBang|${q8(k)}`, (p) => bang(p.g, k), Pt, sz, sz, 0.3, { cw: 256, ch: 256 });
  }
  // ---- THE SNAP WHOOSH (agent c): on each double-take SNAP a few small round puffs trail off the side of BEAN's head the face snapped AWAY
  //      from (round only; out beside the head outline, never over a face: the guard fades them) ----
  if (on("bean")) for (const [w, , , sn] of NOTICES) {
    const age = f - (sn - 1);
    if (age < 0 || age > 7 || shotAt(f).id !== shotAt(sn).id) continue;
    const dir = scrOf(faceAt(w, t))[0] >= headScr(id, t, "bean")[0] ? 1 : -1;
    const H0 = headLocalW(id, t, "bean", [0, 0]), V = Math.min(vh(H0), 2.6);
    for (let i = 0; i < 3; i++) {
      const ai = age - i * 0.6;
      if (ai < 0) continue;
      const Pt = headLocalW(id, t, "bean", [-dir * B_A * (1.42 + 0.1 * ai + 0.06 * i), B_A * (-0.45 + 0.48 * i)]);
      const sz = V * (0.028 - 0.005 * i) * (0.6 + 0.5 * sm(ai / 3)), k = (1 - sm((ai - 2) / 5)) * cl((ai + 1) / 2) * guard(Pt, sz);
      if (k > 0.03) card(`fcWhoosh|${q8(k)}|${i}`, (p) => dust(p.g, k, 3 + i), Pt, sz * 1.2, sz, 0.25, { cw: 256, ch: 256 });
    }
  }
  // ---- THE SLIPPER PUFFS left behind by PAL's exit slide (shot 4) ----
  if (id === 4 && f >= PAL_GO && f < PAL_GO + 18) {
    for (const [sf, ox] of [[PAL_GO, 0], [PAL_GO + 2, 0.08]] as [number, number][]) {
      const age = f - sf;
      if (age < 0 || age > 16) continue;
      const b = baseAt("pal", id, (PAL_GO - 1) / FPS), V = vh(b);
      const Pt: V3 = [b[0] + ox + 0.01 * age, b[1] + 0.1 + 0.012 * age, b[2] + 0.12];
      const sz = 0.11 * V * (0.55 + 0.6 * sm(age / 9)), k = (1 - sm((age - 5) / 11)) * cl((age + 1) / 2) * guard(Pt, sz);
      if (k > 0.03) card(`fcPuff|${q8(k)}|${sf % 7}`, (p) => dust(p.g, k, sf % 7), Pt, sz * 1.3, sz, 0.02, { cw: 256, ch: 256 });
    }
  }
  return out;
};
