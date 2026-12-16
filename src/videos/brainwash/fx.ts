// OWNER: agent c (cast + fx). Every EFFECT card for "Brainwash" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed
// off story state + cast contracts (headDoorAt, headAt, signHomeAt, brainy via cast_bw_brainy) + body contracts (buttonTopAt, clockFaceAt):
//   THE DOOR BUBBLES (doorAt.bubbles; shots 1 + 5): round soap BUBBLES (bubble / bubbleRim + a shine dot) floating UP out of the head door,
//     wobbling, popping into tiny sparkles; loop-safe (cyc phases: frame 0 == 807).
//   THE SPLASH (splashAt.splash 39): a burst of round bubbles + round droplets (drop) + a soft foam puff out of the door (never a jet, never
//     a tube); the drips while Brainy bobs back up (splashAt.drip).
//   THE LAMP CLICK (lampAt.click 244): cool cyan ticks + a soft shimmer ring round the button (buttonTopAt).
//   THE CELLS: the "boop" pops (gapAt.boop: little round rings off each named cell), THE SPLASH CROWN at "through" 484 (throughAt.splash:
//     round droplets round the duck float).
//   THE CLOCK TICKS (awakeAt.tick; shot 4): little ink tick-marks + a tiny hop line round the alarm clock (clockFaceAt) on every beat.
//   THE THUDS (trashAt.thud 554 / 560 / 566 / 572): a soft dust puff (puff: round filled puffs) + 3 short ink impact ticks at the landing.
//   THE FOG CLOUD (fogAt.fog / puff; shot 5): a soft grey CARTOON CLOUD wrapped round BEAN's head (fog / fogDk / fogHi: 9-12 round puffs in a
//     ring BEHIND + round his head, a couple drifting in FRONT of his hair line but NEVER over his eyes, nose or mouth), swelling on "foggy"
//     610, drifting slowly; washed away 686-700 (rinseAt.clear: the puffs thin, shrink + float off with sparkles). Never smoke, never steam.
//   THE RINSE (rinseAt.pour 682-694): a sparkly bubbly pour from the tipped bucket down round the fog (round droplets + bubbles in a soft
//     falling curtain: NEVER a tube / stream rod), the sparkle ON 690 (rinseAt.sparkle).
//   THE FOLLOW SPARKLE (followAt.sparkle 706): sparkles round the board's rim (never over its letters); THE POOF (760-768): FILLED white
//     puffs; the bed table's poof (762-770) the same.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept): never hidden behind a prop.
// Rules: nothing pops on one frame; no words; nothing in the watermark corner; nothing over a face; no tube / worm / hose / cable shapes.
// Also: THE BATH BUBBLES (round soap bubbles drifting up off the foam: shot 2) and THE RIDE BUBBLES (a few round bubbles bobbing in the
// float's wake: shot 3). Every splash / pour is made of SEPARATE round drops + bubbles that never overlap into a ring or a coil.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BW_PAL, SHOTS, doorAt, lampAt, awakeAt, trashAt, fogAt, rinseAt, followAt, throughAt, cyc, pair, FOLLOW_W, trashPt, BEDTABLE_C, BEDROOM } from "./story";
import { signHomeAt, headDoorAt, headAt } from "./cast";
import { bucketLipAt } from "./cast_bw_brainy";
import { foamPt, BEAN_HEAD_R, brainySoles } from "./story";
import { drawSparkle } from "./glyph";
import { buttonTopAt, clockFaceAt } from "./body";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm2 = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = BW_PAL;
/** the meme's fog: a soft pale cartoon grey, a soft plum-grey rim (never a hard black ring of balls) */
const FOG = "#dcdce6", FOG_DK = "#a8a8bc", FOG_RIM = "#5a5470";
const ticks = (g: G, cx: number, cy: number, r0: number, len: number, k: number, a0: number, a1: number, n: number, d = 0, col = "#ffd23a") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.5); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + d * 0.05, q0 = r0 * (1 + 0.2 * (1 - k)), q1 = q0 + len * (0.75 + 0.25 * ((i * 7) % 3) / 2);
    for (const [w, c] of [[len * 0.3 + 8, INK], [len * 0.3, col]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke(); }
  }
  g.restore();
};
/** FILLED round puffs flying out (the poof) */
const burst = (g: G, cx: number, cy: number, r: number, k: number, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.045); g.strokeStyle = INK; g.fillStyle = "#ffffff";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.35, d = r * (0.2 + 0.6 * Math.sqrt(k)), q = r * 0.26 * (1 - k) * (0.85 + 0.3 * ((i * 37) % 10) / 10);
    g.globalAlpha = Math.min(1, 3 * (1 - k));
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, q, 0, TAU); g.fill(); g.stroke();
  }
  g.restore();
};
/** a soap bubble: a pale disc, a blue rim, a shine dot */
const bubble = (g: G, cx: number, cy: number, r: number, a = 1) => {
  g.save(); g.globalAlpha *= a; g.fillStyle = P.bubble; g.globalAlpha *= 0.55; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); g.globalAlpha /= 0.55;
  g.lineWidth = Math.max(3, r * 0.12); g.strokeStyle = P.bubbleRim; g.stroke(); g.fillStyle = P.bubbleShine; g.beginPath(); g.arc(cx - r * 0.35, cy - r * 0.35, r * 0.2, 0, TAU); g.fill(); g.restore();
};
/** a cartoon CLOUD from round puffs: every ink rim first (thick), then every fill (the union reads as ONE cloud), a soft shade low, a sheen */
const cloud = (g: G, puffs: [number, number, number][], fill: string, dark: string, hi: string, lw: number, a = 1, rim = INK) => {
  if (a < 0.02 || !puffs.length) return;
  if (a < 0.999) {
    // (QA A4) a fading cloud is drawn OPAQUE offscreen, then laid down with the alpha: the ink rims never show through the fill (no grey
    // "smoke" balls); the rim also eases toward the fill as it fades, so it thins to a light, clean puff
    const W = g.canvas.width, H = g.canvas.height, oc = document.createElement("canvas"); oc.width = W; oc.height = H;
    const o = oc.getContext("2d")!; o.setTransform(g.getTransform());
    cloud(o, puffs, fill, dark, hi, lw * (0.4 + 0.6 * cl(a)), 1, mixHex(rim, fill, 1 - cl(a)));
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= cl(a); g.drawImage(oc, 0, 0); g.restore();
    return;
  }
  g.save();
  g.fillStyle = rim; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.save(); g.beginPath(); for (const [x, y, r] of puffs) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.clip();
  g.fillStyle = dark; g.globalAlpha *= 0.35; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x + r * 0.1, y + r * 0.5, r * 0.62, 0, TAU); g.fill(); }
  g.restore();
  g.fillStyle = hi; g.globalAlpha *= 0.85; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.42, r * 0.34, r * 0.2, -0.4, 0, TAU); g.fill(); }
  g.restore();
};
const mixHex = (c0: string, c1: string, k: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  if (!/^#[0-9a-f]{6}$/i.test(c0) || !/^#[0-9a-f]{6}$/i.test(c1)) return c0;
  const A = h(c0), B = h(c1); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(",")})`;
};
/** a round water DROP (a plain round blob with a shine) */
const drop = (g: G, x: number, y: number, r: number, a = 1) => {
  if (r < 1 || a < 0.02) return;
  g.save(); g.globalAlpha *= cl(a); g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + Math.max(2, r * 0.18), 0, TAU); g.fill();
  g.fillStyle = P.drop; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.28, 0, TAU); g.fill(); g.restore();
};
/** THE SPLASH: separate round drops flung up + out on arcs (gravity), round bubbles floating up, a soft white foam puff at the source.
 *  u = 0..1 the splash's progress, a = its fade; (cx, cy) the source, R the reach (canvas px). Nothing overlaps into a ring or coil. */
const splash = (g: G, cx: number, cy: number, R: number, u: number, a: number, seed = 0) => {
  if (a < 0.02) return;
  const N = 9;
  for (let i = 0; i < N; i++) {
    const an = -Math.PI * (0.12 + (0.76 * i) / (N - 1)) + 0.08 * Math.sin(i * 3.7 + seed), sp = R * (0.75 + 0.35 * ((i * 7) % 4) / 3);
    const x = cx + Math.cos(an) * sp * u, y = cy + Math.sin(an) * sp * u + R * 1.1 * u * u, r = R * (0.07 + 0.035 * ((i * 5) % 3)) * (1 - 0.45 * u);
    drop(g, x, y, r, a);
  }
  for (let i = 0; i < 4; i++) bubble(g, cx + R * (-0.45 + 0.3 * i), cy - R * (0.25 + 0.55 * u) * (0.7 + 0.2 * (i % 2)), R * (0.08 + 0.02 * (i % 2)), a * 0.9);
  const k = Math.max(0, 1 - u * 1.4);
  if (k > 0.02) cloud(g, [[cx - R * 0.2, cy, R * 0.18 * k + 2], [cx + R * 0.2, cy, R * 0.16 * k + 2], [cx, cy - R * 0.12, R * 0.2 * k + 2]], "#ffffff", P.foamDk, "#ffffff", 5, a);
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C, place = SHOTS[id - 1].place;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  if (place === "bedroom") {
    // THE DOOR BUBBLES (loop-safe phases) + THE SPLASH
    const Dr = doorAt(t);
    if (Dr.bubbles > 0.01 && Dr.open > 0.5) {
      const D = headDoorAt(id, t);
      for (let i = 0; i < 4; i++) {
        const ph = cyc(f + i * 10, 1), k = Dr.bubbles * Math.sin(Math.PI * ph);
        if (k < 0.05) continue;
        card(`bwBub|${i}|${q8(k)}`, (p) => bubble(p.g, 256, 256, 200, k), at(D.p, 0.05 * Math.sin(i * 2.1 + ph * 4), 0.1 + 0.45 * ph, 0.02), 0.07 + 0.03 * (i % 2), 0.07 + 0.03 * (i % 2), 0.1);
      }
    }
    if (f >= 39 && f < 54) {
      // THE SPLASH ON "bath" 39: drops + bubbles + a foam puff out of the door (14 frames, never a ring)
      const D = headDoorAt(id, t), u = (f - 39) / 14, a = 1 - sm2((f - 47) / 7);
      card(`bwSplash|${Math.round(u * 28)}`, (p) => splash(p.g, 256, 330, 230, u, a, 1), at(D.p, 0, 0.12, 0.02), 0.62, 0.62, 0.15);
    }
    // THE CLOCK TICKS
    const Aw = awakeAt(t);
    if (Aw.tick > 0.05) card(`bwTick|${q8(Aw.tick)}|${pair(f)}`, (p) => ticks(p.g, 256, 256, 150, 60, Aw.tick, -Math.PI * 0.9, -Math.PI * 0.1, 5, pair(f)), clockFaceAt(), 0.4, 0.4, 0.2);
    // THE THUDS
    const Tr = trashAt(t);
    if (Tr.thud > 0.05) card(`bwThud|${q8(Tr.thud)}`, (p) => { burst(p.g, 256, 300, 220, 1 - Tr.thud, 7); ticks(p.g, 256, 300, 130, 50, Tr.thud, -Math.PI * 0.85, -Math.PI * 0.15, 3); }, at(trashPt(), 0, 0.1, 0.1), 0.6, 0.6, 0.2);
    // THE FOG CLOUD round his head: a ring of soft grey puffs BEHIND his head (a halo-cloud), 3 small puffs IN FRONT at his temples /
    // cheek-sides (never over his eyes, nose or mouth); swelling on "foggy" 610, drifting slowly; washed away 686-700 (thinning, shrinking,
    // drifting out + up)
    const Fg = fogAt(t);
    if (id === 5 && Fg.fog > 0.01) {
      const H = headAt(id, t, "bean"), k = Fg.fog, sw = 1 + 0.12 * Fg.puff, cl0 = 1 - k, R = BEAN_HEAD_R, S = 2.3 * R * 2, px = 512 / S;
      const back: [number, number, number][] = [], front: [number, number, number][] = [];
      for (let i = 0; i < 13; i++) {
        const an = (i / 13) * TAU - Math.PI / 2 + 0.2, dr = 1.22 + 0.08 * Math.sin(i * 2.3) + 0.5 * cl0, dx = 0.04 * Math.sin(f * 0.05 + i), dy = 0.04 * Math.cos(f * 0.043 + i * 1.7) - 0.6 * cl0;
        back.push([256 + (Math.cos(an) * dr + dx) * R * px * sw, 256 + (Math.sin(an) * dr * 0.95 + dy) * R * px * sw, (0.56 + 0.08 * ((i * 5) % 3)) * R * px * sw * (0.35 + 0.65 * k)]);
      }
      card(`bwFogB|${q8(k)}|${q8(sw)}|${Math.round(f / 3)}`, (p) => cloud(p.g, back, FOG, FOG_DK, P.fogHi, 6, Math.min(1, k * 1.6), FOG_RIM), H, S, S, -0.1);
      for (const [x, y, r] of [[-1.08, -0.68, 0.22], [1.12, -0.5, 0.2]] as [number, number, number][])
        front.push([256 + (x * (1 + 0.6 * cl0)) * R * px * sw, 256 + (y - 0.7 * cl0 + 0.03 * Math.sin(f * 0.06 + x)) * R * px * sw, r * R * px * sw * (0.3 + 0.7 * k)]);
      card(`bwFogF|${q8(k)}|${q8(sw)}|${Math.round(f / 3)}`, (p) => cloud(p.g, front, FOG, FOG_DK, P.fogHi, 5, Math.min(1, k * 1.6), FOG_RIM), H, S, S, 0.14);
    }
    // THE RINSE: a sparkly curtain of round bubbles + drops tipped from the bucket's lip, falling round the screen-right side of his head
    // (never over his face), 682-694; the sparkle ring on 690
    const Ri = rinseAt(t);
    if (id === 5 && Ri.pour > 0.02) {
      const Lp = bucketLipAt(id, t), H = headAt(id, t, "bean"), R = BEAN_HEAD_R;
      // (QA B6) a WIDE, broken curtain: 3 offset lanes of big round bubbles + drops (staggered phases: never a bead string), landing ON
      // the fog's upper screen-right puffs round his crown (where each lane ends: a little bubbly splash), never over his face
      const mid: V3 = [(Lp[0] + H[0] + 1.1 * R) / 2, (Lp[1] + H[1] + 0.2 * R) / 2, H[2] + 0.02], S = Math.max(1.0, (Lp[1] - (H[1] - 0.6 * R)) * 1.5), px = 512 / S;
      const lane = (o: number) => (v: number): [number, number] => {
        const a: [number, number] = [Lp[0] + o * 0.12 * R, Lp[1]], b: [number, number] = [H[0] + (0.95 + o * 0.32) * R, H[1] + (1.05 - o * 0.1) * R], c: [number, number] = [H[0] + (1.25 + o * 0.42) * R, H[1] + (0.35 - o * 0.25) * R];
        const w = v < 0.55 ? v / 0.55 : (v - 0.55) / 0.45, P0 = v < 0.55 ? a : b, P1 = v < 0.55 ? b : c, e = v < 0.55 ? w * w : w;
        return [256 + (P0[0] + (P1[0] - P0[0]) * e - mid[0]) * px, 256 - (P0[1] + (P1[1] - P0[1]) * e - mid[1]) * px];
      };
      card(`bwPour|${q8(Ri.pour)}|${Math.round(f)}`, (p) => {
        const g = p.g;
        [-1, 0, 1].forEach((o, j) => {
          const path = lane(o);
          for (let i = 0; i < 6; i++) {
            const v = ((f - 682) / 8 + i / 6 + j * 0.11 + 0.05 * Math.sin(i * 2.3 + j)) % 1, [x, y] = path(v), fade = Ri.pour * (v > 0.85 ? (1 - v) / 0.15 : 1) * Math.min(1, v * 6);
            const jx = Math.sin(i * 2.9 + j * 1.7) * 0.12 * R * px * Math.min(1, v * 3);
            if ((i + j) % 2) bubble(g, x + jx, y, (0.27 + 0.06 * ((i + j) % 3)) * R * px, fade);
            else drop(g, x - jx, y, (0.18 + 0.04 * ((i + j) % 3)) * R * px, fade);
          }
          // the landing: small round bubbles bouncing up off the fog where the lane ends
          const [ex, ey] = path(0.97), bk = Math.sin(Math.PI * cl((f - 683) / 11)) * Ri.pour;
          for (let q = 0; q < 2; q++) bubble(g, ex + (q ? 1 : -1) * 0.3 * R * px, ey - (0.15 + 0.12 * Math.sin(f * 0.7 + q + j)) * R * px, 0.13 * R * px, bk);
        });
      }, mid, S, S, 0.12);
    }
    if (id === 5 && Ri.sparkle > 0.03) { const H = headAt(id, t, "bean"); card(`bwRinse|${q8(Ri.sparkle)}`, (p) => { for (const [x, y, r] of [[90, 150, 70], [420, 120, 60], [460, 330, 45], [70, 360, 50]] as [number, number, number][]) drawSparkle(p.g, 256 + (x - 256) * 1.2, 256 + (y - 256) * 1.2, r * 0.85, Ri.sparkle, "#fff6c8"); }, at(H, 0, 0.05, 0), 0.9, 0.9, 0.16); }
    // the bed table's poof (762-770)
    if (id === 5 && f >= 762 && f < 771) {
      // ONE soft white cloud puffs up over the table + mug and shrinks away as they go (props / cast scale them out inside it)
      const q = f - 762, grow = q < 1.5 ? 0.8 + 0.2 * (q / 1.5) : 1, shrink = q < 3 ? 1 : 1 - sm2((q - 3) / 4.5);
      card(`bwTablePoof|${Math.round(q * 2)}`, (p) => {
        const k = grow * shrink, cy = 256 - 220 * (1 - shrink), puffs: [number, number, number][] = [[256, cy, 130 * k]];
        for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.3; puffs.push([256 + Math.cos(a) * 170 * k, cy + Math.sin(a) * 95 * k, (60 + 12 * (i % 3)) * k]); }
        cloud(p.g, puffs, "#ffffff", "#e4dcf0", "#ffffff", 8, Math.min(1, shrink * 1.4));
      }, at(BEDROOM, BEDTABLE_C[0], BEDTABLE_C[1] + 0.12, BEDTABLE_C[2] + 0.1), 0.52, 0.52, 0.4);
    }
    // THE FOLLOW SPARKLE: round the board's rim (an ellipse the board's size), never over its letters
    const Fo = followAt(t);
    if (Fo.sparkle > 0.03 || (f >= 760 && f < 769)) {
      const sh = signHomeAt(id, t);
      if (Fo.sparkle > 0.03) card(`bwSpark|${q8(Fo.sparkle)}`, (p) => {
        const g = p.g, k = Fo.sparkle; g.save(); g.lineCap = "round";
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * TAU + 0.3, ex = Math.cos(a), ey = Math.sin(a), l = 60 * (0.6 + 0.4 * k);
          if (ey > 0.55) continue; // (QA C) no tick pointing down at Brainy's cap / his head
          const x0 = 512 + ex * (370 + 20 * (1 - k)), y0 = 256 + ey * (150 + 20 * (1 - k));
          for (const [w, c] of [[26, INK], [16, "#fff4c8"]] as [number, string][]) { g.globalAlpha = cl(k * 1.5); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + ex * l, y0 + ey * l); g.stroke(); }
        }
        g.restore();
      }, sh, FOLLOW_W * 1.6, FOLLOW_W * 0.8, 0.05, { cw: 1024, ch: 512 });
      // THE POOF (760-768): ONE round fluffy white cloud at BOARD height (above his head) puffs up over the sign (cast: board + pole
      // vanish together ON 760 inside it), holds, then the SAME cloud shrinks away + fades upward with 3 little
      // sparkles. Nothing vertical, nothing below the cloud (his fist is simply left empty).
      if (f >= 760 && f < 769) {
        const hc = signHomeAt(id, 759 / FPS), S = 1.3, q = f - 760, px = 512 / S;
        const grow = q < 1.5 ? 0.85 + 0.15 * (q / 1.5) + 0.06 * Math.sin((q / 1.5) * Math.PI) : 1, shrink = q < 3 ? 1 : 1 - sm2((q - 3) / 5.5);
        card(`bwPoof|${Math.round(q * 2)}`, (p) => {
          // a wide, flat-ish round cloud the board's size: never taller than the board (its top stays at the board's top edge)
          const g = p.g, k = grow * shrink, cy = 256 + 0.04 * px - (1 - shrink) * 40, rx = 0.41 * px, ry = 0.09 * px;
          const puffs: [number, number, number][] = [[256, cy, 0.15 * px * k]];
          for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.15; puffs.push([256 + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, (0.095 + 0.02 * ((i * 5) % 3) / 2) * px * k]); }
          puffs.push([256 - rx * 0.5 * k, cy, 0.13 * px * k], [256 + rx * 0.5 * k, cy, 0.13 * px * k]);
          cloud(g, puffs, "#ffffff", "#e4dcf0", "#ffffff", 9, Math.min(1, shrink * 1.4));
          if (q >= 3) for (const [x, y, r] of [[-0.7, -0.6, 34], [0.75, -0.5, 28], [0.1, -1.0, 24]] as [number, number, number][]) drawSparkle(g, 256 + x * rx * (1.1 - 0.3 * shrink), cy + y * ry * 1.6, r, Math.sin(Math.PI * cl((q - 3) / 5.5)), "#fff6c8");
        }, hc, S, S, 0.08);
      }
    }
  }
  if (place === "bath") {
    // THE BATH BUBBLES: a few round soap bubbles drifting up off the foam (t-based: shot 2 sits between cuts)
    const Fm = foamPt();
    for (let i = 0; i < 5; i++) {
      const ph = ((f - 115) / 46 + i / 5) % 1, k = Math.sin(Math.PI * ph);
      if (k < 0.08) continue;
      card(`bwBathBub|${i % 2}|${q8(k)}`, (p) => bubble(p.g, 256, 256, 200, k), at(Fm, -0.55 + 0.28 * i + 0.05 * Math.sin(ph * 6 + i), 0.1 + 0.9 * ph, 0.35), 0.06 + 0.03 * (i % 2), 0.06 + 0.03 * (i % 2), 0.1);
    }
    // (QA B2) THE WASH WAVE: a fat bubbly blue cartoon wave crest rolls across the tub from the faucet side (134-150), foam caps + bubbles,
    // at foam height (its lower half hides behind the tub's front rim; below Brainy's face)
    if (f >= 132 && f < 154) {
      const u = (f - 132) / 20, a = Math.min(1, (f - 132) / 3) * (1 - sm2((f - 148) / 6)), Fm = foamPt();
      card(`bwWave|${Math.round(u * 40)}`, (p) => {
        const g = p.g, cx = 256, lift = 30 * Math.sin(Math.PI * u);
        const top = (x: number) => 300 - lift - 120 * Math.exp(-(((x - cx) / 120) ** 2)) - 40 * Math.exp(-(((x - cx - 80) / 60) ** 2));
        g.save(); g.globalAlpha *= a;
        const env = (x: number) => Math.sin(Math.PI * Math.min(1, Math.max(0, (x - 24) / 464))) ** 0.5;
        const tp = (x: number) => 400 - (400 - top(x)) * env(x);
        g.beginPath(); g.moveTo(24, 400); for (let x = 24; x <= 488; x += 8) g.lineTo(x, tp(x)); g.lineTo(488, 400);
        for (let x = 488; x >= 24; x -= 8) g.lineTo(x, 400 + 26 * env(x)); g.closePath();
        const gr = g.createLinearGradient(0, 120, 0, 420); gr.addColorStop(0, P.water); gr.addColorStop(1, P.waterDk);
        g.fillStyle = gr; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
        g.fillStyle = "#ffffff"; g.lineWidth = 4;
        for (let i = 0; i < 9; i++) { const x = 70 + i * 46, y = tp(x) + 4, r = 16 + 7 * ((i * 5) % 3); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); }
        g.restore();
      }, at(Fm, -0.85 + 1.5 * sm2(u), 0.1, 0.35), 0.95, 0.95, 0.05);
    }
    // THE LAMP CLICK
    const L = lampAt(t);
    if (L.click > 0.01) card(`bwClick|${q8(L.click)}|${pair(f)}`, (p) => ticks(p.g, 256, 256, 110, 70, L.click, -Math.PI * 0.95, -Math.PI * 0.05, 6, pair(f), "#8af0ff"), at(buttonTopAt(t), 0, 0.06, 0), 0.4, 0.4, 0.4);
  }
  if (place === "cells") {
    // THE SPLASH CROWN at "through"
    const Th = throughAt(t);
    if (f >= 484 && f < 498) {
      // (cam pass) the crown bursts at the float's WATER line (below Brainy's face + mittens), never over its face
      const S0 = brainySoles(id, t)!, c: V3 = [S0[0], S0[1] - 0.02, S0[2] + 0.04], u = (f - 484) / 14;
      card(`bwCrown|${Math.round(u * 28)}`, (p) => splash(p.g, 256, 330, 220, u, 1 - sm2((f - 491) / 7), 2), c, 0.42, 0.42, 0.1);
    }
    // THE RIDE BUBBLES: a few round bubbles bobbing in the float's wake
    if (Th.ride > 0.001 && Th.ride < 0.999) {
      // (cam pass) the wake trails BEHIND the float (screen-left of it) at the water line: never over Brainy
      const B = brainySoles(id, t)!;
      for (let i = 0; i < 3; i++) { const k = 0.6 + 0.4 * Math.sin(f * 0.3 + i * 2); card(`bwWake|${i}|${q8(k)}`, (p) => bubble(p.g, 256, 256, 200, k), at(B, -0.2 - 0.07 * i, 0.01 + 0.02 * Math.sin(f * 0.4 + i), 0.02), 0.035, 0.035, 0.05); }
    }
  }
  return out;
};
