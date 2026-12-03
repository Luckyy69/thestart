// OWNER: agent c (cast + fx). Every EFFECT card for "Shower Star" (unlit Canvas2D cards: camera-facing, or flat). Drawings:
// fx_sh.ts (banner, pixel pop, waves, ripples, ribbon beads, bass rings, sparkles, bubbles, words, glory, shards, steam) +
// fx_port.ts drawNote. The list:
// (shot 1) "LA LA LAAA!" (0-23, the singing silhouette), THE ARCADE BANNER "CHEAT CODE ACTIVATED" (bathAt.cheat: pinned in the
//   upper middle of the FRAME, letters 6 % of the frame height, under the watermark band, over the curtain rail; pops with a
//   bounce), "+100 SINGING" (bathAt.plus: rises at chest height, screen-right of his mic: never over his face);
// (shots 2-3) THE VOICE WAVE along story echoAt (a glowing crescent + 3 fading trailing echo copies 3 frames apart, aimed along
//   its flight; faded out near his face), a RIPPLE + glint at every tile hit (hitK), "ECHO!" "Echo!" "echo..." shrinking on
//   bounce 1's three hits; THE ECHO RIBBON (bathAt.ribbon: three strands of glowing beads that smear together into one band
//   looping round BEAN in 3D: low in front of his chest, high BEHIND his head, so it never crosses his eyes / mouth); THE WOBBLY
//   NOTE (pops out beside his cheek, wobbling, worried; the ribbon swirls round it (swallow); it pops out SHINY + proud);
// (shot 4) THE BASS: "((  ))" side arcs from his chest + a ring on the suds plane on every BOOM, rattle marks by the duck + the
//   niche, fat blue LOW notes; THE GOLD NOTE (bathAt.gold: big, a warm halo, glints);
// (shot 5) the hallway: two sad dry notes, THE CRACK (a note splits: "CRACK!" on a jagged burst), the halves FALL + shatter on
//   the floor (shards + a dust puff), "!!" over the cat;
// (shot 6) THE PEAK: a hot stage GLORY behind the diva, big twinkling SPARKLES round him (never over his face / the mic / the raised
//   hand), shampoo BUBBLES floating up, gold notes blasting out of the mic;
// (shots 7-8) the knob hits MAX (a sparkle + a ring), THE ECHO RIBBON again (same beads: it pours out of the booth window, over the
//   desk, to the speaker WALL and splits into a strand per gadget (props gadgetAt, wallK)), sound rings at every lit gadget, the
//   reveal's steam puffs + sparkles round the wiped patch, the singer's happy notes, the duck's squeak star, the thumbs-up twinkle.
// SAFE PLACEMENT: every card goes through fit(): the card stays fully INSIDE the frame (story camAt), above the caption band, and
// out of the watermark corner (top-left). RULES: no pops (scale / fade in + out), pure functions of (id, t), two-drawing
// alternations on frame pairs only, every effect gone before its shot's hard cut / the curtain wipe.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, BATH, STUDIO, BOOMS, ECHO_KEYS, NOTE_PAL, ECHO_PAL, ECHO_L, NICHE_L, WIPE_C, camAt, smooth, clamp01, bathAt, hallAt, memeAt, studioAt, echoAt, wallK,
} from "./story";
import { headAt, mouthAt, beanAt, micTopAt, handAt } from "./cast";
import { gadgetAt, GADGET_N, duckY, DUCK_AT } from "./props";
import { drawNote, NoteKind } from "./fx_port";
import { fxBanner, fxPlus, fxWave, fxRipple, fxBead, fxSideRings, fxFloorRing, fxStar, fxSoapBubble, fxWord, fxGlory, fxShards, fxSteamPuff, fxShake } from "./fx_sh";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the wobbly note's spot (it is swallowed + comes out shiny here), the gold note's spot, the bathroom ribbon colour */
const WOB_AT: V3 = at(BATH, 0.4, 1.6, -0.52), GOLD_AT: V3 = at(BATH, 0.5, 1.8, -0.56), RIB_COL = "#5cd4ff";
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));
const q = (v: number, n = 20) => Math.round(v * n) / n;
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

// ---------------- the lens (story camAt): frame-safe placement ----------------
type Lens = { pos: V3; fwd: V3; right: V3; up: V3; tv: number; th: number };
const lensOf = (id: number, f: number): Lens => {
  const c = camAt(id, f), fwd = nrm(sub(c.look, c.pos)), right = nrm(cross(fwd, [0, 1, 0])), up = cross(right, fwd);
  const tv = Math.tan((c.fov * Math.PI) / 360);
  return { pos: c.pos, fwd, right, up, tv, th: tv * (1080 / 1920) };
};
const ndc = (L: Lens, P: V3) => { const v = sub(P, L.pos), d = Math.max(0.05, dot(v, L.fwd)); return { x: dot(v, L.right) / (d * L.th), y: dot(v, L.up) / (d * L.tv), d }; };
const fromNdc = (L: Lens, x: number, y: number, d: number): V3 => add(add(add(L.pos, L.fwd, d), L.right, x * d * L.th), L.up, y * d * L.tv);
/** the frame's height (world) at depth d */
const frameH = (L: Lens, d: number) => 2 * d * L.tv;
const CAP_TOP = -0.62, WM_X = -0.18, WM_Y = 0.72, EDGE = 0.95;
/** keep a w x h card at P fully inside the frame, above the caption band, out of the watermark corner */
const fit = (L: Lens, P: V3, w: number, h: number): V3 => {
  const n = ndc(L, P), rx = w / 2 / (n.d * L.th), ry = h / 2 / (n.d * L.tv);
  let x = rx < EDGE ? Math.max(-EDGE + rx, Math.min(EDGE - rx, n.x)) : 0, y = Math.max(CAP_TOP + ry, Math.min(EDGE - ry, n.y));
  if (x - rx < WM_X && y + ry > WM_Y) y = WM_Y - ry;
  return fromNdc(L, x, y, n.d);
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), L = lensOf(id, f);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean; free?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const ext = o.rot ? Math.max(w, h) : 0, Q = o.flat || o.free ? P : fit(L, P, ext || w, ext || h);
    out.push({ key, cw: o.cw ?? 256, ch: o.ch ?? 256, draw, x: Q[0], y: Q[1], z: Q[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft ?? true });
  };
  /** a camera-facing card pinned to the FRAME (NDC x, y) at depth d, width = fw of the frame width */
  const pinned = (key: string, draw: (p: Pen) => void, x: number, y: number, d: number, fw: number, aspect: number, o: { cw?: number; ch?: number; rot?: number } = {}) => {
    const w = fw * frameH(L, d) * (1080 / 1920);
    card(key, draw, fromNdc(L, x, y, d), w, w * aspect, { ...o, soft: true });
  };
  const note = (key: string, kind: NoteKind, P: V3, h: number, rot: number, o: Parameters<typeof drawNote>[6] = {}, a = 1) =>
    card(`n|${key}|${kind}|${q(rot, 30)}|${q(a, 10)}|${JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v, 20) : v))}`, (p) => { p.g.globalAlpha = a; drawNote(p.g, 256, 270, 380, kind, rot, o); }, P, h, h, { cw: 512, ch: 512 });
  const star = (key: string, P: V3, s: number, col: string, tw: number, a = 1) => card(`star|${col}|${tw}|${q(a, 10)}`, (p) => { p.g.globalAlpha = a; fxStar(p, col, tw); }, P, s, s);
  /** glowing beads along a list of world points (the ECHO RIBBON look) */
  const beads = (tag: string, pts: { P: V3; s: number; hot: number; a: number }[], col: string) => {
    // (QA-B A#4) a fine alpha step (a coarse one snapped ~300 overlapping beads to 0 in one frame); (QA-B A#6) beads fade out
    // 0.9 -> 0.6 m from the lens (they blew up huge at the lens in the glide)
    for (const b0 of pts) { const dl = dist(b0.P, L.pos), b = dl < 0.9 ? { ...b0, a: b0.a * smooth((dl - 0.6) / 0.3) } : b0; if (b.a < 0.02) continue; const hk = q(b.hot, 3), ak = q(b.a, 20); card(`bead|${col}|${hk}|${ak}`, (p) => { p.g.globalAlpha = ak; fxBead(p, col, hk); }, b.P, b.s, b.s, { cw: 64, ch: 64, free: true }); }
    void tag;
  };
  const pair = Math.floor(f / 2) % 2;

  // ======================= THE BATHROOM (shots 1-4: one timeline) =======================
  if (id <= 4) {
    const B = bathAt(id, t), H = headAt(id, t);
    // "LA LA LAAA!", THE ARCADE BANNER + "+100 SINGING": drawn by fx_vision HookSigns as a 2D overlay (QA A#2: the rail's ink
    // outlines cut through the cards when they were 3D)
    // ---- THE VOICE WAVE + its echo copies ----
    if (B.waves) for (let c = 5; c >= 0; c--) {
      const fc = f - 2 * c, E = echoAt(fc);
      if (E.on <= 0.02 || fc < 84) continue;
      const P = at(BATH, ...E.p), P0 = at(BATH, ...echoAt(fc - 1).p), v = sub(P, P0);
      const ang = Math.atan2(dot(v, L.up), dot(v, L.right));
      const face = smooth((dist(P, H) - 0.16) / 0.1), a = E.on * Math.pow(0.7, c) * face;
      if (a < 0.03) continue;
      const s = 0.95 * Math.pow(0.9, c);
      card(`wave|${c ? 1 : 0}|${q(a, 8)}`, (p) => fxWave(p, a, c === 0), P, s, s, { rot: ang, free: true });
    }
    // ---- the hits: ripples + glints on the tiles; "ECHO!" on bounce 1 ----
    ECHO_KEYS.forEach(([k0, p0, kind], i) => {
      if (kind === "M" || kind === "E") return;
      const age = f - k0; if (age < 0 || age >= 13) return;
      const side = Math.abs(p0[0]) > 0.7, nx: V3 = side ? [p0[0] < 0 ? 0.05 : -0.05, 0, 0] : [0, 0, 0.05];
      const P = add(at(BATH, ...p0), nx), v = age / 13;
      card(`rip|${q(v, 13)}`, (p) => fxRipple(p, v), P, 0.86, 0.86);
      if (i >= 1 && i <= 3) {
        const word = ["ECHO!", "Echo!", "echo..."][i - 1], sz = [0.5, 0.4, 0.32][i - 1], a = Math.min(1, age / 2) * (1 - rmp(age, 8, 5)), sc = 0.7 + 0.3 * Math.min(1, age / 3);
        const off: V3 = kind === "L" ? [0.12, 0.34, 0.25] : kind === "R" ? [-0.3, 0.32, 0.25] : [-0.25, 0.2, 0.25];
        const d = ndc(L, P).d, w = sz * frameH(L, d) * 0.5625 * sc;
        card(`echo|${i}|${q(a, 10)}`, (p) => { p.g.globalAlpha = a; fxWord(p, word, ["#ffffff", ECHO_PAL.wave], { tilt: kind === "L" ? -0.12 : 0.1, size: 200 }); }, add(P, off), w, w * 0.375, { cw: 1024, ch: 384 });
      }
    });
    // ---- THE ECHO RIBBON (beads; three strands smear into one band) ----
    if (B.ribbon > 0.01) {
      // (QA B#10) a tighter loop (inside the close framing), fat saturated beads over a soft continuous underglow band; the front
      // run dips low (under the mic hand, just over the suds), the back run rides high behind his head
      const form = rmp(f, 166, 34), len = 0.25 + 0.75 * form, C = at(BATH, 0, 0, -0.86), pts: { P: V3; s: number; hot: number; a: number }[] = [], glow: typeof pts = [];
      for (let sI = 0; sI < 3; sI++) {
        const N = 46, spread = (sI - 1) * (0.04 + 0.12 * (1 - form)), ph0 = -f * 0.045 + sI * 0.7;
        for (let j = 0; j < N; j++) {
          const u = j / N, th = ph0 + u * Math.PI * 2 * len, sn = Math.sin(th);
          const P: V3 = [C[0] + 0.4 * Math.cos(th), 1.32 - 0.3 * sn + 0.03 * Math.sin(3 * th + f * 0.2 + sI * 2) + spread, C[2] + 0.3 * sn];
          const tail = Math.min(1, u / 0.15) * Math.min(1, (1 - u) / 0.1);
          pts.push({ P, s: sI === 1 ? 0.15 : 0.12, hot: 0.5 + 0.5 * Math.sin(th * 2 - f * 0.3), a: B.ribbon * tail * (sI === 1 ? 1 : 0.85) });
          if (sI === 1 && j % 2 === 0) glow.push({ P: at(P, 0, 0, -0.01), s: 0.3, hot: 0, a: 0.4 * B.ribbon * tail * form });
        }
      }
      beads("bathG", glow, RIB_COL);
      beads("bath", pts, RIB_COL);
    }
    // ---- THE WOBBLY NOTE -> swallowed -> SHINY ----
    if (B.wob > 0.01 && f < 252) {
      // (QA B#9) big from the first frame (>= 0.2 m), it hops out beside his cheek to WOB_AT (inside the frame, clear of his hair)
      // and is swallowed + smoothed right there
      const M = mouthAt(id, t), A: V3 = at(M, 0.24, 0.02, 0.18), Bp: V3 = WOB_AT, Cp: V3 = at(WOB_AT, 0, -0.03, 0);
      let P = add(A, sub(Bp, A), B.wob); P = add(P, sub(Cp, P), B.swallow);
      const wob = (f % 10) / 10, s = 0.38 * (0.72 + 0.28 * B.wob) * (1 - 0.3 * B.swallow), a = 1 - 0.75 * smooth((B.swallow - 0.4) / 0.6);
      note("wob", "wobbly", at(P, 0.02 * Math.sin(f * 0.9), 0, 0), s, 0.18 * Math.sin(f * 0.7), { wob, face: 1 }, a);
      // the ribbon's swirl wraps round it while it is smoothed
      if (B.swallow > 0.01) {
        const sw = Math.sin(Math.PI * B.swallow), pts: { P: V3; s: number; hot: number; a: number }[] = [];
        for (let j = 0; j < 16; j++) { const th = (j / 16) * Math.PI * 2 + f * 0.5, r = 0.17 - 0.04 * B.swallow; pts.push({ P: at(P, r * Math.cos(th), r * Math.sin(th), 0.06), s: 0.1, hot: 1, a: sw }); }
        beads("swirlG", pts.map((b) => ({ ...b, s: 0.2, a: 0.5 * sw })), RIB_COL);
        beads("swirl", pts, ECHO_PAL.ribbonHi);
      }
    }
    if (B.shine > 0.01) {
      const P: V3 = at(WOB_AT, 0.02, 0.04 * B.shine - 0.03, 0.02), k = B.shine, s = 0.32 * (0.6 + 0.4 * k) * (1 + 0.1 * Math.sin(Math.PI * clamp01((f - 250) / 5)));
      note("shine", "shiny", P, s, -0.05, { glow: k, face: 1 }, Math.min(1, k * 1.5));
      // (QA C#20) the shine ripple rings the note itself (where fit() put it), not his cap edge
      if (f < 262) { const v = clamp01((f - 250) / 12), Pn = fit(L, P, s, s); card(`rips|${q(v, 12)}`, (p) => fxRipple(p, v), at(Pn, 0, 0, -0.03), 0.42, 0.42, { free: true }); }
      for (const [dx, dy, i] of [[-0.15, 0.17, 0], [0.16, 0.12, 1], [0.12, -0.16, 2]] as const) star(`sh${i}`, at(P, dx, dy, 0.02), 0.09 * k, "#fff2a0", (pair + i) % 2, k);
    }
    // ---- THE BASS: side arcs + a ring on the suds plane on every boom; rattle marks; LOW notes ----
    for (const b of BOOMS) {
      const age = f - b; if (age < 0 || age >= 16) continue;
      const v = age / 16, C = at(BATH, 0, 1.18, -0.6), dC = ndc(L, C).d, maxHalf = 0.93 * dC * L.th, half = Math.min(maxHalf, 0.62 + 0.42 * v);
      card(`bass|${q(v, 16)}`, (p) => fxSideRings(p, v, "#6a9aff"), C, 2 * half, 2 * half, { cw: 512, ch: 512, free: true });
      const fr = 0.35 + 0.95 * v;
      card(`floor|${q(v, 16)}`, (p) => fxFloorRing(p, v, "#7aa8ff"), at(BATH, 0, 1.04, -0.86), 2 * fr, 2 * fr, { cw: 512, ch: 512, flat: true });
    }
    if (B.shake > 0.15) {
      const ph = pair;
      card(`shk|${ph}|${q(B.shake, 5)}`, (p) => { p.g.globalAlpha = Math.min(1, B.shake * 1.4); fxShake(p, ph); }, [DUCK_AT[0], duckY(id, t) + 0.08, DUCK_AT[2] + 0.05], 0.34, 0.17, { cw: 256, ch: 128 });
      card(`shk2|${ph}|${q(B.shake, 5)}`, (p) => { p.g.globalAlpha = Math.min(1, B.shake * 1.4); fxShake(p, 1 - ph); }, at(BATH, NICHE_L[0], NICHE_L[1] + 0.02, NICHE_L[2] + 0.12), 0.36, 0.18, { cw: 256, ch: 128 });
    }
    if (B.low > 0.01) for (let i = 0; i < 3; i++) {
      const b0 = 312 + 9 * i, u = clamp01((f - b0) / 22); if (f < b0 || u >= 1) continue;
      // (QA B#14) fat (>= 6 % of the frame) + a squash-pop as each one lands on its boom
      const sd = i === 1 ? 1 : -1, P = at(BATH, sd * (0.42 + 0.22 * u), 1.74 - 0.08 * u + 0.03 * Math.abs(Math.sin(u * Math.PI * 3)), -0.62);
      const pop = 1 + 0.3 * Math.sin(Math.PI * clamp01((f - b0) / 5));
      note(`low${i}`, "low", P, 0.44 * pop, sd * 0.15, { face: 0 }, Math.sin(Math.PI * u) * 1.2 > 1 ? 1 : Math.sin(Math.PI * u) * 1.2);
    }
    // ---- THE GOLD NOTE ----
    const gold = B.gold * (1 - rmp(f, 396, 8));
    if (gold > 0.01) {
      // (QA A#6) clear of his head (it sat on his ear like an earring); the warm halo smaller + behind the note
      const P: V3 = GOLD_AT, s = 0.34 * (0.45 + 0.55 * B.gold) * (1 + 0.12 * Math.sin(Math.PI * clamp01((f - 358) / 10)));
      card(`gglow|${q(gold, 10)}`, (p) => { const g = p.g, gr = g.createRadialGradient(128, 128, 0, 128, 128, 126); gr.addColorStop(0, `rgba(255,214,110,${0.75 * gold})`); gr.addColorStop(1, "rgba(255,180,60,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }, at(P, 0, 0, -0.06), s * 1.4, s * 1.4);
      note("gold", "gold", P, s, -0.08 + 0.04 * Math.sin(f * 0.15), { glow: gold, face: 1 }, Math.min(1, gold * 1.5));
      if (f >= 364) for (const [dx, dy, i] of [[-0.17, 0.18, 0], [0.19, 0.1, 1], [0.15, -0.19, 2], [-0.2, -0.12, 3]] as const) star(`g${i}`, at(P, dx, dy, 0.03), 0.1 * gold * rmp(f, 364 + 3 * i, 5), "#ffd23a", (pair + i) % 2, gold);
    }
  }

  // ======================= THE HALLWAY (shot 5) =======================
  if (id === 5) {
    const Hh = hallAt(id, t), mo = mouthAt(id, t);
    // two sad little DRY notes (no echo out here)
    for (let i = 0; i < 2; i++) {
      const b0 = 408 + 4 * i, u = clamp01((f - b0) / 12); if (f >= b0 + 12 || f < b0) continue;
      // (QA-B B#14) out of his MOUTH, drifting up + right (they came out of his elbow)
      note(`dry${i}`, "plain", at(mo, 0.14 + 0.14 * u + 0.1 * i, 0.08 + 0.16 * u, 0.08), 0.26, 0.2, { face: 0 }, Math.sin(Math.PI * u));
    }
    // THE CRACK: a note blooms beside him (413-417), splits, falls + shatters on the floor
    const N0: V3 = at(beanAt(id, t), 0.5, 1.5, 0.12);
    if (f >= 413 && f < 436) {
      const grow = rmp(f, 413, 4), u = clamp01((f - 418) / 14), y = N0[1] - (N0[1] - 0.14) * u * u;
      const a = 1 - rmp(f, 432, 4);
      // (QA-B B#13) the broken note >= 6 % of the frame height
      note("crack", Hh.crack > 0.02 ? "broken" : "plain", [N0[0] + 0.05 * u, y, N0[2]], 0.44 * grow, 0.1 + 0.7 * u, { split: Hh.crack, face: 1 }, a);
    }
    if (f >= 417 && f < 432) {
      const age = f - 417, a = Math.min(1, age / 2) * (1 - rmp(age, 10, 5)), sc = 0.75 + 0.25 * Math.min(1, age / 3), ph = pair;
      const d = ndc(L, N0).d, w = 0.6 * frameH(L, d) * 0.5625 * sc;
      card(`crackw|${ph}|${q(a, 10)}`, (p) => { p.g.globalAlpha = a; fxWord(p, "CRACK!", ["#fff6a0", "#ff4a3a"], { burst: "#ffd23a", ph, tilt: -0.1, size: 200 }); }, at(N0, -0.08, 0.28, 0.05), w, w * 0.375, { cw: 1024, ch: 384 });   // (QA-B C#24) nudged down-left off the sailboat frame
    }
    if (f >= 432 && f < 446) { const v = (f - 432) / 14; card(`shards|${q(v, 14)}`, (p) => fxShards(p, v), [N0[0] + 0.05, 0.3, N0[2]], 0.85, 0.85); }
    if (Hh.cat > 0.01 && f < 440) {
      const a = Math.min(1, Hh.cat * 1.5) * (1 - rmp(f, 434, 6)), C = headAt(id, t, "cat");
      card(`bang|${pair}|${q(a, 10)}`, (p) => { p.g.globalAlpha = a; fxWord(p, "!!", ["#ffffff", "#ff7a5a"], { ph: pair, size: 260 }); }, at(C, 0.0, 0.36, 0.05), 0.7, 0.7 * 0.375, { cw: 1024, ch: 384 });   // (QA-B B#13) "!!" 0.46 -> 0.7
    }
  }

  // ======================= THE PEAK (shot 6) =======================
  if (id === 6) {
    const Mm = memeAt(id, t), H = headAt(id, t), sp = Mm.sparkle;
    card(`glory|${Mm.sway}`, (p) => fxGlory(p, Mm.sway), at(H, 0, 0.12, -0.34), 1.7, 1.7, { cw: 512, ch: 512, free: true });
    const spots: [number, number, number, string][] = [[-0.52, 0.36, 0.17, "#fff2a0"], [-0.6, -0.1, 0.13, "#ffffff"], [0.6, 0.5, 0.15, "#ffd8f8"], [0.62, -0.18, 0.13, "#fff2a0"], [-0.28, 0.72, 0.12, "#ffffff"], [0.2, 0.8, 0.14, "#fff2a0"]];
    spots.forEach(([dx, dy, s, col], i) => star(`d${i}`, at(H, dx, dy, 0.16), s * (1 + 0.15 * ((sp + i) % 2)), col, (sp + i) % 2));
    for (let i = 0; i < 9; i++) {
      const u = ((f - 448) / 40 + rnd(3, i)) % 1, sd = i % 2 ? 1 : -1, x = sd * (0.32 + 0.14 * rnd(5, i)) + 0.04 * Math.sin(f * 0.1 + i), y = -0.55 + 1.3 * u; // (QA-B B#11) |x| <= 0.5
      const a = Math.sin(Math.PI * u), s = 0.06 + 0.05 * rnd(7, i);
      card(`bub|${q(a, 6)}`, (p) => { p.g.globalAlpha = a; fxSoapBubble(p); }, at(H, x, y, 0.2), s, s, { cw: 128, ch: 128 });
    }
    const mt = micTopAt(id, t);
    for (let k = 0; k < 3; k++) {
      const u = ((f - 448) / 18 + k / 3) % 1, a = Math.sin(Math.PI * u);
      note(`dn${k}`, "gold", at(mt, -0.1 - 0.32 * u, 0.06 + 0.22 * u + 0.04 * Math.sin(u * 9), 0.12), 0.16, -0.3 - 0.4 * u, { glow: 0.6, face: 0 }, a);
    }
  }

  // ======================= THE STUDIO (shots 7-8: one timeline) =======================
  if (id >= 7) {
    const S = studioAt(id, t);
    // the knob hits MAX: a sparkle + a ring
    if (f >= 560 && f < 576) { const v = (f - 560) / 16, K = at(STUDIO, ECHO_L[0] + 0.09, ECHO_L[1] + 0.07, ECHO_L[2] + 0.06); card(`kr|${q(v, 16)}`, (p) => fxRipple(p, v), K, 0.22, 0.22); star("kmax", K, 0.12 * (1 - v), "#ffd23a", pair, 1 - v); }
    // THE ECHO RIBBON: out of the booth window, over the desk, to the wall, a strand per gadget
    // (QA-B A#4) the ribbon fades out 636-652, done well before the seamless join at 659
    const gone = 1 - rmp(f, 636, 16);
    if (S.ribbon > 0.01 && gone > 0.01) {
      // (QA-B B#17) the 2nd key dips low over the desk (just over the ECHO module): its head crosses the top of the C7knob frame from ~568;
      // then it rides HIGH over the engineer's head (never across his face in the 576-598 glide)
      const K: V3[] = [[-0.62, 1.48, -2.12], [-0.28, 1.14, -1.3], [0.4, 1.86, -0.95], [1.55, 1.88, -0.6], [2.5, 1.5, -0.7]].map((p) => at(STUDIO, p[0], p[1], p[2]));
      const cr = (u: number): V3 => {
        const n = K.length - 1, x = Math.min(n - 1e-6, u * n), i = Math.floor(x), s = x - i, p0 = K[Math.max(0, i - 1)], p1 = K[i], p2 = K[i + 1], p3 = K[Math.min(n, i + 2)];
        const c = (a: number, b: number, c2: number, d: number) => 0.5 * (2 * b + (-a + c2) * s + (2 * a - 5 * b + 4 * c2 - d) * s * s + (-a + 3 * b - 3 * c2 + d) * s * s * s);
        return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1]), c(p0[2], p1[2], p2[2], p3[2])];
      };
      const pts: { P: V3; s: number; hot: number; a: number }[] = [], N = 110, head = S.ribbon;
      for (let j = 0; j <= N; j++) {
        const u = j / N; if (u > head) break;
        const P = cr(u), w = 0.03 * Math.sin(u * 14 - f * 0.25);
        const tip = Math.min(1, (head - u) / 0.06);
        for (const sI of [-1, 0, 1]) pts.push({ P: [P[0], P[1] + sI * 0.05 + w * sI, P[2]], s: sI === 0 ? 0.13 : 0.09, hot: 0.5 + 0.5 * Math.sin(u * 20 - f * 0.35), a: gone * tip * (sI === 0 ? 1 : 0.75) });
      }
      // (QA-B C#21) strands only to the gadgets inside the C7wall frame (they ran off the right edge)
      const LW = lensOf(7, 620);
      for (let i = 0; i < GADGET_N; i++) {
        const k = wallK(id, t, i, GADGET_N); if (k <= 0.01) continue;
        const G = gadgetAt(i), A = K[K.length - 1], gn = ndc(LW, G);
        if (Math.abs(gn.x) > 0.84 || Math.abs(gn.y) > 0.9) continue;
        for (let j = 0; j <= 10; j++) { const u = j / 10; if (u > k) break; const P = add(A, sub(G, A), u); pts.push({ P: [P[0], P[1] + 0.06 * Math.sin(Math.PI * u), P[2]], s: 0.07, hot: 0.5 + 0.5 * Math.sin(u * 8 - f * 0.4 + i), a: gone * 0.9 }); }
        if (k > 0.6) { const v = ((f + 7 * i) % 20) / 20; card(`gr|${q(v, 10)}|${q(gone, 5)}`, (p) => { p.g.globalAlpha = gone; fxRipple(p, v); }, at(G, -0.05, 0, 0), 0.34, 0.34, { free: true }); }
      }
      beads("studio", pts, ECHO_PAL.ribbon);
    }
    // THE REVEAL: steam puffs out of the wiped patch's rim (never toward BEAN on its right), sparkles; the thumbs-up twinkle
    if (S.reveal > 0.01 && f < 762) {
      const v = clamp01((f - 734) / 26);
      for (let i = 0; i < 5; i++) {
        // (QA-B B#19) on the rim only (r >= 0.52, the patch is 0.42): never a milky veil over the singer
        const an = Math.PI * (0.55 + 0.22 * i), r = 0.54 + 0.12 * v, P = at(STUDIO, WIPE_C[0] + Math.cos(an) * r, WIPE_C[1] + Math.sin(an) * r * 0.8, WIPE_C[2] + 0.06);
        card(`puff|${i % 3}|${q((1 - v) * S.reveal, 8)}`, (p) => fxSteamPuff(p, (1 - v) * S.reveal, i % 3), P, 0.24 + 0.12 * v, 0.24 + 0.12 * v, { free: true });
      }
      for (const [dx, dy, i] of [[-0.42, 0.34, 0], [-0.1, 0.44, 1], [-0.48, -0.2, 2]] as const) star(`rv${i}`, at(STUDIO, WIPE_C[0] + dx, WIPE_C[1] + dy, WIPE_C[2] + 0.08), 0.13 * Math.sin(Math.PI * v), "#fff2a0", (pair + i) % 2);
    }
    if (S.thumbs > 0.3 && f < 780) {
      const v = clamp01((f - 750) / 24), P = handAt(id, t, "bean");
      star("thumb", at(P, 0.07, 0.14, 0.05), 0.16 * Math.sin(Math.PI * v), "#ffffff", pair);
    }
    if (S.reveal > 0.5) {
      const mS = mouthAt(id, t, "singer");
      for (let k = 0; k < 2; k++) { const u = ((f - 736) / 26 + k / 2) % 1, a = Math.sin(Math.PI * u) * S.reveal; note(`sn${k}`, k ? "shiny" : "plain", at(mS, 0.12 + 0.18 * u, 0.1 + 0.3 * u, 0.05), 0.16, 0.2, { face: 0, glow: 0.5 }, a); }
      const dk = handAt(id, t, "singer"), sq = ((f - 740) % 12) / 12;
      if (f >= 740) star("squeak", at(dk, -0.14, 0.1, 0.08), 0.1 * Math.sin(Math.PI * sq), "#ffd23a", 0);
    }
  }
  void cam; void NOTE_PAL;
  return out;
};
