// OWNER: agent c (cast + fx). Every EFFECT card for "Callname" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, earAt, mouthPt, headScr):
//   THE CROWD PUFFS (every shot, crowdPuffsAt): blank GREY round speech puffs (a soft round bubble + a little round tail nub; NO text, NO
//     squiggles) born over the crowd's heads (crowdHeadPt), rising + fading (loop-safe); "100 VOICES" (136+) doubles them; THE HUSH at "your
//     name" (250-262) shrinks them; THE HOOK SWIRL (loop-wrapped) sends a few zooming past BEAN's head.
//   THE SHIELD (shot 2, shieldAt 166-225): a faint shimmering ROUND bubble outline round BEAN's head; grey puffs BONK off it (SHIELD_HITS: a
//     round flash where it hits + the puff bouncing away).
//   THE GOLD CROWNED PUFF (goldPuffAt): ONE bright gold round puff with a small round-pointed crown (round tips: no spikes), sparkle trail; the
//     hook's approach INTO BEAN's screen-right ear ON 12; shot 3 launched from PAL's mouth ON 250, weaving over the crowd, INTO the ear ON 324;
//     THE POP (a round gold ring + twinkles) as it lands.
//   THE SOUND RINGS (soundRingsAt): ROUND rings rippling out from BEAN's ears (white -> GOLD with earGlowAt.gold); never bars or lines.
//   THE WHOOSH (shot 3, headSnapAt.whoosh 329-344): round whoosh puffs swept off the back of his head as it snaps round.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words; nothing in the watermark corner; nothing over a face (the gold puff may touch the ear, never cover the eyes); nothing
// tube- or stick-shaped. THE GOLD PUFF in shot 4 (the meme) is ov_thought's (2D), not this.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { cyc } from "./story";
import { V3, FPS, CN_PAL, PUFF_DY, PUFF_RISE, PUFF_R, CROWD, crowdHeadPt, crowdPuffsAt, lanternOn, lanternPt, LANTERN_N, shieldAt, goldPuffAt, soundRingsAt, headSnapAt, inShot } from "./story";
import { headScr, headAt, earAt } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = CN_PAL;
/** the crowd puffs' size over the contract PUFF_R (0.085 m reads as a dot in the wides) */
const PUFF_SC = 2.3;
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

/** a 4-point round TWINKLE (canvas units) */
const twinkle = (g: G, x: number, y: number, r: number) => {
  g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, rr = i % 2 ? r * 0.32 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath();
  g.fillStyle = P.sparkle; g.fill(); g.strokeStyle = INK; g.lineWidth = r * 0.2; g.lineJoin = "round"; g.stroke();
};
/** a blank round SPEECH PUFF (canvas 256): a round bubble + a little round tail nub (no text) */
const speechPuff = (g: G, a: number, fill: string, shade: string, hi: string) => {
  withAlpha(g, a, (h) => {
    h.save(); h.lineWidth = 12; h.strokeStyle = INK;
    h.beginPath(); h.arc(128, 116, 86, 0, TAU); h.moveTo(98, 206); h.arc(84, 214, 22, 0, TAU); h.fillStyle = shade; h.fill(); h.stroke();
    h.fillStyle = fill; h.beginPath(); h.ellipse(122, 106, 76, 70, 0, 0, TAU); h.fill();
    h.fillStyle = hi; h.beginPath(); h.ellipse(96, 76, 26, 14, -0.5, 0, TAU); h.fill(); h.restore();
  });
};
/** THE GOLD CROWNED PUFF (canvas 512): a bright gold round puff + a small crown with ROUND tips on top + a shine */
const goldPuff = (g: G, a: number, spin: number) => {
  withAlpha(g, a, (h) => {
    h.save(); h.translate(256, 280); h.rotate(spin); h.lineWidth = 16; h.strokeStyle = INK; h.lineJoin = "round";
    // the crown (three round-tipped points on a band)
    h.beginPath(); h.moveTo(-90, -110); h.lineTo(-100, -200); h.lineTo(-45, -150); h.lineTo(0, -215); h.lineTo(45, -150); h.lineTo(100, -200); h.lineTo(90, -110); h.closePath();
    h.fillStyle = P.crown; h.fill(); h.stroke();
    for (const [x, y] of [[-100, -205], [0, -222], [100, -205]]) { h.beginPath(); h.arc(x, y, 18, 0, TAU); h.fillStyle = P.goldHi; h.fill(); h.stroke(); }
    h.beginPath(); h.arc(0, 0, 150, 0, TAU); h.fillStyle = P.goldDk; h.fill(); h.stroke();
    h.fillStyle = P.gold; h.beginPath(); h.ellipse(-8, -12, 136, 128, 0, 0, TAU); h.fill();
    h.fillStyle = P.goldHi; h.beginPath(); h.ellipse(-55, -70, 44, 24, -0.5, 0, TAU); h.fill();
    h.restore();
  });
};
/** a round RING (canvas 512) in a colour, u = its growth */
const ringC = (g: G, k: number, u: number, col: string, w = 16) => { g.save(); g.globalAlpha = cl(k); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(256, 256, 60 + 180 * u, 0, TAU); g.stroke(); g.restore(); };

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft });
  };
  // ---- THE SCREEN GUARD: an fx item fades (never pops) as it nears a FACE or the watermark corner ----
  const B = camB(id, Math.max(0, f));
  const heads = inShot(id).map((w) => headScr(id, t, w));
  // (QA) THE CROWD's faces too: a speech puff never covers a crowd face (its own speaker's head excepted)
  const crowdHeads = CROWD.map((_, i): [number, number, number] => { const [nx, ny, d] = ndc(B, crowdHeadPt(i)); return d < 0.3 ? [-1e5, -1e5, 0] : [(nx + 1) * 720, (1 - ny) * 1280, (0.2 / visH(B, d)) * 2560]; });
  const guard = (Pt: V3, size: number, faceK = 1.05, faces = true, own = -1) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    if (faces) for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); }
    if (faces) crowdHeads.forEach(([hx, hy, hr], i) => { if (i !== own) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); } });
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  // (QA) a crowd puff never sits in front of BEAN's / PAL's body either (it fades as it nears their silhouette)
  const bodyGuard = (Pt: V3, size: number) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    for (const [hx, hy, hr] of heads) { const dx = Math.abs(x - hx) - (hr * 1.6 + h), dy = Math.max(hy - hr - (y + h), y - h - (hy + hr * 5.5)); k *= cl(Math.max(dx, dy) / 30); }
    return k;
  };
  // ---- (QA round 2) THE LANTERN HALOS: a soft warm ROUND glow round each globe as it pops on (a bright flash -> a steady warm halo) ----
  for (let i = 0; i < LANTERN_N; i++) {
    const on = lanternOn(t, i);
    if (on < 0.02) continue;
    const Lp = lanternPt(i), k = Math.min(1, on), w = 0.62 + 0.3 * Math.max(0, on - 1) / 0.7, q = q8(k * (0.85 + 0.15 * Math.max(0, on - 1)));
    card(`cnLanternHalo|${q}`, (p) => { const g = p.g, gr = g.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, `rgba(255,240,190,${0.8 * k})`); gr.addColorStop(0.25, `rgba(255,200,110,${0.55 * k})`); gr.addColorStop(0.6, `rgba(255,170,80,${0.18 * k})`); gr.addColorStop(1, "rgba(255,160,70,0)"); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 256, 0, TAU); g.fill(); }, Lp, w, w, 0.12, { soft: true });
  }
  // ---- THE CROWD PUFFS (every shot) ----
  const Cp = crowdPuffsAt(t);
  for (const pf of Cp.puffs) {
    // (agent c) the puffs read as SPEECH at phone size: PUFF_SC x the contract radius, born just clear of the speaker's head
    const Hh = crowdHeadPt(pf.i), w = 2 * PUFF_R * PUFF_SC * pf.s * (0.7 + 0.3 * Math.min(1, pf.u * 4)), Pt: V3 = [Hh[0] + 0.06, Hh[1] + PUFF_DY + w * 0.35 + PUFF_RISE * pf.u, Hh[2]];
    const k = guard(Pt, w, 1.05, true, pf.i) * bodyGuard(Pt, w) * Math.min(1, pf.u * 6, (1 - pf.u) * 4);
    if (k > 0.03) card(`cnPuff|${q8(k)}`, (p) => speechPuff(p.g, k, P.puff, P.puffDk, P.puffHi), Pt, w, w, 0.05, { cw: 256, ch: 256 });
  }
  // ---- THE HOOK SWIRL: a few blank grey puffs circling past BEAN's head (loop-safe: cyc phase), fading near his face ----
  if (Cp.swirl > 0.02 && (id === 1 || id === 5)) {
    const H = headAt(id, t, "bean");
    for (let i = 0; i < 5; i++) {
      const a = TAU * (cyc(f, 1) + i / 5), rx = 0.5 + 0.06 * (i % 2), Pt: V3 = [H[0] + rx * Math.cos(a), H[1] + 0.08 + 0.3 * Math.sin(a), H[2] + 0.05 + 0.12 * Math.sin(a + 1)];
      // (the hook band: nothing above HOOK_CLEAR_Y while the 3-line hook is up)
      const w = 0.17 + 0.03 * (i % 3), [, ny, dd] = ndc(B, Pt), sy = (1 - ny) * 1280 - (w / 2 / visH(B, dd)) * 2560;
      const k = Cp.swirl * guard(Pt, w, 1.0) * cl((sy - 0.37 * 2560) / 60);
      if (k > 0.03) card(`cnSwirl|${q8(k)}`, (p) => speechPuff(p.g, k, P.puff, P.puffDk, P.puffHi), Pt, w, w, 0.06, { cw: 256, ch: 256 });
    }
  }
  // ---- THE SHIELD (shot 2) ----
  const Sh = shieldAt(t);
  if (id === 2 && Sh.k > 0.02) {
    const H = headAt(id, t, "bean");
    card(`cnShield|${q8(Sh.k)}|${q8(Sh.hit)}`, (p) => ringC(p.g, 0.35 * Sh.k + 0.5 * Sh.hit, 0.85, P.shield, 10 + 10 * Sh.hit), H, 0.75, 0.75, 0.05, { soft: true });
  }
  // ---- THE GOLD CROWNED PUFF + its POP ----
  const Gp = goldPuffAt(t);
  const gS = id === 3 ? 4.6 : 2.6;
  if (Gp.on > 0.02) card(`cnGold|${q8(Gp.on)}|${q8(Gp.spin)}`, (p) => goldPuff(p.g, Gp.on, Gp.spin), Gp.p, gS * Gp.s, gS * Gp.s, 0.08);
  if (Gp.pop > 0.02) { const E = earAt(id, t, 1), u = 1 - Gp.pop; card(`cnGoldPop|${q8(Gp.pop)}`, (p) => { ringC(p.g, Gp.pop, u, P.gold, 20); twinkle(p.g, 120, 140, 40 * Gp.pop); twinkle(p.g, 400, 120, 30 * Gp.pop); }, E, 0.4, 0.4, 0.1); }
  // ---- THE SOUND RINGS (BEAN's ears) ----
  const Sr = soundRingsAt(t);
  if (Sr.k > 0.02) for (const sd of [-1, 1] as (1 | -1)[]) {
    const E = earAt(id, t, sd);
    for (let j = 0; j < 2; j++) { const u = (Sr.u + j * 0.5) % 1, k = Sr.k * (1 - u); if (k > 0.03) card(`cnRing|${q8(k)}|${q8(u)}|${q8(Sr.gold)}`, (p) => ringC(p.g, k, u, Sr.gold > 0.5 ? P.ringGold : P.ring, 14), [E[0] + sd * (0.05 + 0.06 * u), E[1], E[2]], 0.3, 0.3, 0.06); }
  }
  // ---- THE WHOOSH (shot 3) ----
  const Hs = headSnapAt(t);
  if (id === 3 && Hs.whoosh > 0.02) {
    const H = headAt(id, t, "bean"), u = 1 - Hs.whoosh;
    for (let i = 0; i < 3; i++) { const sz = 0.19 - 0.03 * i, Pt = at(H, -0.2 - 0.1 * u - 0.13 * i, 0.27 + 0.05 * i - 0.04 * u, 0.06), k = Math.max(0.8, guard(Pt, sz, 0.6)) * Hs.whoosh; if (k > 0.03) card(`cnWhoosh|${i}|${q8(k)}`, (p) => cloud(p.g, [[256, 256, 150], [180, 300, 90], [330, 300, 80]], P.whoosh, "#ffffff", 12, k), Pt, sz, sz, 0.03); }
  }
  return out;
};
