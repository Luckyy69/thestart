// OWNER: agent c (cast + fx). Every EFFECT card for "Rainsmell" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (headAt, nosePt, headScr):
//   THE SCENT SWIRLS (scentAt / sniffAt): soft ROUND gold-green swirl puffs (a round puff with a soft inner curl drawn as a round spiral blob,
//     never lines, never streaks, never tubes) rising from the soil + drifting through the air and flowing INTO BEAN's nose while he sniffs:
//     each one shrinks as it reaches his nostrils (nosePt); THE BIG SNIFF (scentAt.rush 160-186) = a quick stream of them; frame 0 (the hook,
//     loop-wrapped) = a gentle flow from the screen-right. Never over his eyes (guard), never in the watermark corner.
//   THE "I KNOW" SPARKLE (knowAt.spark ON 205): one round twinkle popping beside his screen-right eye (round only: no star points).
//   THE HEAD DROPS (headDropsAt, shot 4): round raindrops landing on BEAN's head / PAL's hat brim and bouncing off as tiny round splashes (a
//     round drop + 3-4 tiny round droplets + a soft round ring), never over a face.
// (The falling rain, the first drops + their dust puffs, the breeze dust are sets'.) Every fx card sits a little IN FRONT of what it decorates
// (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one frame; no words; nothing in the watermark corner; nothing
// over a face (the swirls may touch the nose tip only); nothing tube- or stick-shaped.
//   THE DUST PUFFS at PAL's boots (agent c): round dust puffs kicked up by his ZIP-IN skid (62-80) and left behind by his ZIP-OFF (764-780).
// Every fading fx card is a SOFT (see-through) card, so nothing pops when it fades. Sizes + paths are in screen-relative units (visH), so the
// swirls read the same in the hook close-up and the wide shots.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, RN_PAL, scentAt, knowAt, headDropsAt, palSniffAt, cyc } from "./story";
import { headScr, nosePt, headLocalW, castOn } from "./cast";
import { baseAt, PAL_IN, PAL_GO } from "./cast_rn_bean";
import { EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { camB, ndc, visH } from "./fx_cam";
import { camOf, F } from "./cast_tn_kit";

const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = RN_PAL;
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

/** THE "I KNOW" TWINKLE (canvas 256): a soft round glow, a round gold core with a white shine + four tiny round satellite dots (round only:
 *  no star points, no rays) */
const twinkleDot = (g: G, a: number, spin: number) => withAlpha(g, a, (h) => {
  // (QA fix B8) a FILLED round twinkle: a gold halo disc, a white core, a shine + three tiny round gold satellites; NO soft glow (nothing paints
  // over the hair: the card sits fully OUTSIDE the head outline)
  for (let i = 0; i < 3; i++) { const an = spin + (i * TAU) / 3; disc(h, 128 + Math.cos(an) * 100, 128 + Math.sin(an) * 100, 10, "#ffe25a", 5); }
  disc(h, 128, 128, 72, "#ffb820", 10);
  disc(h, 128, 128, 44, "#ffffff");
  disc(h, 114, 112, 12, "#fff6c8");
});
/** a round SCENT SWIRL (canvas 256; QA fix A3): an AIRY golden-cream puff: a soft warm glow, a pale cream round puff with a thin golden rim
 *  and a visible round SPIRAL inside (a chain of shrinking round gold dots winding in; round shapes only, no lines) + a white shine */
const swirl = (g: G, a: number, turn: number) => withAlpha(g, a * 0.9, (h) => {
  const gl = h.createRadialGradient(128, 128, 30, 128, 128, 126); gl.addColorStop(0, "rgba(255,236,170,0.55)"); gl.addColorStop(1, "rgba(255,236,170,0)");
  h.fillStyle = gl; h.beginPath(); h.arc(128, 128, 126, 0, TAU); h.fill();
  disc(h, 128, 128, 76, "#8a5a14", 0); disc(h, 128, 128, 66, "#fff3d2");
  // the curl: one soft round-capped spiral winding in to the centre (a smell curl, not a streak)
  h.beginPath();
  for (let j = 0; j <= 40; j++) { const u = j / 40, an = turn + u * TAU * 1.5, rr = 46 * (1 - 0.85 * u), x = 128 + Math.cos(an) * rr, y = 128 + Math.sin(an) * rr; if (j) h.lineTo(x, y); else h.moveTo(x, y); }
  h.lineWidth = 13; h.lineCap = "round"; h.lineJoin = "round"; h.strokeStyle = "#e0a032"; h.stroke();
  disc(h, 100, 96, 11, "#ffffff");
});
/** a ROUND RAINDROP landing + bouncing off (canvas 256, the impact point at the centre): age < 0 = falling (a round teardrop), then u 0..1
 *  the splash: the drop squashes into a flat round blob, a smaller round drop BOUNCES up + away, 4 tiny round droplets arc out */
const DROP_R = 26;
const teardrop = (h: G, x: number, y: number, r: number) => {
  h.beginPath(); h.moveTo(x, y - r * 2.0); h.bezierCurveTo(x + r * 0.35, y - r * 1.3, x + r, y - r * 0.6, x + r, y);
  h.arc(x, y, r, 0, Math.PI); h.bezierCurveTo(x - r, y - r * 0.6, x - r * 0.35, y - r * 1.3, x, y - r * 2.0); h.closePath();
};
const drop = (g: G, a: number, age: number, side: number) => withAlpha(g, a, (h) => {
  h.lineWidth = 7; h.strokeStyle = INK; h.lineJoin = "round";
  if (age < 0) {
    const y = 128 - DROP_R - 0;
    teardrop(h, 128, y, DROP_R); h.fillStyle = P.drop; h.fill(); h.stroke();
    h.fillStyle = P.dropHi; h.beginPath(); h.ellipse(120, y - 6, 6, 9, -0.3, 0, TAU); h.fill();
    return;
  }
  const u = cl(age / 12);
  if (u < 0.3) { const k = 1 - u / 0.3; h.beginPath(); h.ellipse(128, 128 - 6, DROP_R * (1.1 + 0.5 * (1 - k)), DROP_R * 0.45 * k + 4, 0, 0, TAU); h.fillStyle = P.drop; h.fill(); h.stroke(); }
  const an = [-2.6, -2.05, -1.1, -0.55];
  for (let i = 0; i < 4; i++) {
    const r = 11 * (1 - 0.45 * u), x = 128 + Math.cos(an[i]) * 92 * u, y = 122 + Math.sin(an[i]) * 92 * u + 70 * u * u;
    h.beginPath(); h.arc(x, y, r, 0, TAU); h.fillStyle = P.drop; h.fill(); h.stroke();
  }
  // the bounce: a smaller round drop hops up + to the side
  const bx = 128 + side * 46 * u, by = 128 - 14 - 78 * Math.sin(Math.PI * Math.min(1, u * 1.15)), br = DROP_R * 0.62 * (1 - 0.3 * u);
  h.beginPath(); h.arc(bx, by, br, 0, TAU); h.fillStyle = P.drop; h.fill(); h.stroke();
  h.fillStyle = P.dropHi; h.beginPath(); h.arc(bx - br * 0.35, by - br * 0.35, br * 0.28, 0, TAU); h.fill();
});
/** a round DUST PUFF cluster (canvas 256): three warm sandy round puffs */
const dust = (g: G, a: number, seed: number) => withAlpha(g, a * 0.85, (h) => {
  const pf: [number, number, number][] = [[86 + 10 * hsh(seed, 1), 150, 50], [146, 118 + 10 * hsh(seed, 2), 64], [196 - 8 * hsh(seed, 3), 146, 46]];
  cloud(h, pf, "#f6e4bc", "#fffaf0", 7, 1, "#dcc098");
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
  const eyes: [number, number, number][] = [];
  if (on("bean")) for (const sd of [-1, 1]) { const E = headLocalW(id, t, "bean", [sd * EYE_X, EYE_Y]), [x, y] = scrOf(E); eyes.push([x, y, headScr(id, t, "bean")[2] * 0.2]); }
  /** faceOK: false = keep off every face; "bean-nose" = may reach BEAN's nose (keeps off his eyes + PAL's face); "pal-nose" likewise */
  const guard = (Pt: V3, size: number, mode: false | "bean-nose" | "pal-nose" = false) => {
    const [x, y, d] = scrOf(Pt), h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    for (const { w, c: [hx, hy, hr] } of heads) {
      if (mode === "bean-nose" && w === "bean") continue;
      if (mode === "pal-nose" && w === "pal") continue;
      const gap = Math.hypot(x - hx, y - hy) - (hr * 1.05 + h * 0.8); k *= cl(gap / 40);
    }
    if (mode === "bean-nose") for (const [ex, ey, er] of eyes) k *= cl((Math.hypot(x - ex, y - ey) - (er * 0.8 + h * 0.4)) / 18);
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  // ---- THE SCENT SWIRLS (BEAN): a curving stream of round swirl puffs rising from the soil on his screen-right, arcing up and flowing INTO
  //      his nostrils, shrinking + melting away right at the nose. Two loop-safe sets cross-faded: the calm flow (6, one trip per cycle) and
  //      THE BIG SNIFF's RUSH (11, twice as fast) ----
  const Sc = scentAt(t);
  if (Sc.k > 0.02 && on("bean")) {
    const N = headLocalW(id, t, "bean", [0, NOSE_Y + 5]), V = Math.min(vh(N), 2.6), turn = cyc(f, 2) * TAU;
    const sets: [number, number, number, number][] = [[7, cyc(f, 1), 1 - Sc.rush, 0], [12, cyc(f, 2), Sc.rush, 7]];
    for (const [n, ph0, w, sd0] of sets) {
      if (w < 0.02) continue;
      for (let i = 0; i < n; i++) {
        const ph = (ph0 + i / n) % 1, hs = hsh(i + sd0, 1);
        // (QA fix A3) from the screen-right air at / above the nose line, curving gently DOWN-IN to the nose tip, shrinking to nothing AT the
        // nostril; never below the nose line (the puff's lower edge clamps to it), so nothing ever sits on the cheek, chin or under the nose
        const S: V3 = [N[0] + (0.34 + 0.06 * hs) * V, N[1] + (0.02 + 0.05 * hsh(i + sd0, 2)) * V, N[2] + 0.1];
        const Cc: V3 = [N[0] + 0.18 * V, N[1] + 0.005 * V, N[2] + 0.08];
        const u = sm(ph * 1.05), a0 = (1 - u) * (1 - u), a1 = 2 * (1 - u) * u, a2 = u * u, wob = 0.01 * V * Math.sin(ph * TAU * 1.5 + i * 2.1) * (1 - u);
        const sz = 0.1 * V * (1 - 0.9 * u) * (0.85 + 0.3 * hsh(i + sd0, 4));
        const Pt: V3 = [a0 * S[0] + a1 * Cc[0] + a2 * N[0], Math.max(N[1] + 0.3 * sz, a0 * S[1] + a1 * Cc[1] + a2 * N[1] + wob), a0 * S[2] + a1 * Cc[2] + a2 * N[2]];
        const k = Sc.k * w * cl(ph * 7) * (1 - sm((u - 0.72) / 0.2)) * guard(Pt, sz, "bean-nose");
        if (k > 0.03) { const tq = Math.round(((turn + i * 1.3) % TAU) * 4) / 4; card(`rnSwirl|${q8(k)}|${tq}`, (p) => swirl(p.g, k, tq), Pt, sz, sz, 0.05, { cw: 256, ch: 256 }); }
      }
    }
  }
  // ---- PAL SNIFFS TOO (228-252): a smaller stream of round swirls rising from the soil between them into HIS nose ----
  const Ps = palSniffAt(t);
  if (Ps.k > 0.02 && on("pal")) {
    const N = nosePt(id, t, "pal"), V = Math.min(vh(N), 2.6);
    for (let i = 0; i < 5; i++) {
      const ph = (cyc(f, 1) + i / 5) % 1, u = sm(ph * 1.05);
      const S: V3 = [N[0] - (0.3 + 0.05 * hsh(i, 6)) * V, N[1] + 0.06 * V, N[2] + 0.1], Cc: V3 = [N[0] - 0.16 * V, N[1] + 0.05 * V, N[2] + 0.08];
      const a0 = (1 - u) * (1 - u), a1 = 2 * (1 - u) * u, a2 = u * u;
      const sz = 0.075 * V * (1 - 0.9 * u);
      const Pt: V3 = [a0 * S[0] + a1 * Cc[0] + a2 * N[0], Math.max(N[1] + 0.3 * sz, a0 * S[1] + a1 * Cc[1] + a2 * N[1]), a0 * S[2] + a1 * Cc[2] + a2 * N[2]];
      const k = Ps.k * cl(ph * 7) * (1 - sm((u - 0.8) / 0.16)) * guard(Pt, sz, "pal-nose");
      const tq = Math.round(((cyc(f, 2) * TAU + i) % TAU) * 4) / 4;
      if (k > 0.03) card(`rnSwirl|${q8(k)}|${tq}`, (p) => swirl(p.g, k, tq), Pt, sz, sz, 0.05, { cw: 256, ch: 256 });
    }
  }
  // ---- THE "I KNOW" TWINKLE (one round twinkle popping out beside his screen-right eye ON "know" 205, a little overshoot, gently spinning) ----
  const Kn = knowAt(t);
  if (Kn.spark > 0.02 && on("bean")) {
    // (QA fix B8) beside the screen-right eye, the whole card OUTSIDE the head outline (its centre one card-radius past the head's rim)
    const H0 = headLocalW(id, t, "bean", [0, 0]), pop = f < 205 ? 1 + 0.25 * Math.sin(Math.PI * cl((f - 201) / 4)) : 1;
    const sz = 0.075 * vh(H0) * Math.min(1, Kn.spark * 1.6) * pop, szMax = 0.075 * vh(H0) * 1.25;
    const Pt = headLocalW(id, t, "bean", [B_A * (1.08 + (szMax * 0.5) / 0.22), EYE_Y]);
    const k = Math.min(1, Kn.spark * 1.5);
    const spin = Math.round((f - 201) * 0.12 * 8) / 8;
    if (k > 0.03) card(`rnSpark|${q8(k)}|${spin}`, (p) => twinkleDot(p.g, k, spin), Pt, sz, sz, 0.4, { cw: 256, ch: 256 });
  }
  // ---- THE HEAD DROPS (shot 4): round drops landing ON BEAN's hair / the crown of PAL's hat and bouncing off as tiny round splashes ----
  for (const d of headDropsAt(t)) {
    if (!on(d.who)) continue;
    const xl = (d.dx / 0.22) * B_A;
    const yl = d.who === "bean" ? -B_A * Math.sqrt(Math.max(0, 1 - (xl / B_A) ** 2)) - 6 : -0.66 * B_A - 0.62 * B_A * Math.sqrt(Math.max(0, 1 - (xl / (0.76 * B_A)) ** 2));
    const L = headLocalW(id, t, d.who, [xl, yl]), V = vh(L), Pt: V3 = d.age < 0 ? [L[0], L[1] - 0.05 * d.age, L[2]] : L;
    const k = d.age < 0 ? cl((d.age + 6) / 2) : 1 - sm((d.age - 6) / 6);
    const sz = 0.14 * V, age = d.age < 0 ? -1 : Math.round(d.age), side = d.dx >= 0 ? 1 : -1;
    if (k > 0.03) card(`rnHeadDrop|${q8(k)}|${age}|${side}`, (p) => drop(p.g, k, age, side), Pt, sz, sz, 0.05, { cw: 256, ch: 256 });
  }
  // ---- THE DUST PUFFS at PAL's boots: kicked up by the ZIP-IN skid + left behind by the ZIP-OFF ----
  if (on("pal") || (id === 4 && f >= PAL_GO && f < PAL_GO + 18)) {
    const spawns: [number, number][] = id === 1 ? [[PAL_IN, 0.18], [PAL_IN + 2, 0.06], [PAL_IN + 4, 0], [PAL_IN + 7, -0.04]] : [];
    for (const [sf, ox] of spawns) {
      const age = f - sf;
      if (age < 0 || age > 16) continue;
      const b = baseAt("pal", id, Math.min(sf, PAL_GO - 1) / FPS), V = vh(b);
      const Pt: V3 = [b[0] + ox + 0.01 * age, b[1] + 0.1 + 0.012 * age, b[2] + 0.12];
      const sz = 0.11 * V * (0.55 + 0.6 * sm(age / 9)), k = (1 - sm((age - 5) / 11)) * cl((age + 1) / 2) * guard(Pt, sz);
      if (k > 0.03) card(`rnDust|${q8(k)}|${sf % 7}`, (p) => dust(p.g, k, sf % 7), Pt, sz * 1.3, sz, 0.02, { cw: 256, ch: 256 });
    }
  }
  return out;
};
