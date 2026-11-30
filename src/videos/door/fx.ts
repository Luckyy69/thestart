// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat). See the brief's fx list.
// (shot 1) BEAN's thought bubble "GET SPOON" (a spoon picture + the words) bobbing over him as he marches, the BONK on the
// door lintel (35: the bubble squashes against it) and the POP (37: a ring of bubble shards + "pop!" + the little spoon
// drops out and blinks away), a tiny "?" over him ("It's not you"), a "ting!" sparkle on the door's wink (112), the EMPTY
// bubble "..." over him (the portal 0 out face: centred EXACTLY at EMPTY_AT, EMPTY_D across, crisp as the camera pushes
// to ~0.07 m); (shot 2) the strip's speed lines on "forever", "SNIP!" (228), "CLAP!" (310, 356), "SAVED ✓" (411) + a
// floppy squish ring, the cursor CLICK on the X (444), the tab's POOF cloud (467), the little SPOON GHOST floating up
// out of the poof, waving bye-bye (489-535); (shot 3) the MEME: orbiting "?" marks round BEAN's head + a pop-art burst
// "WHAT WAS I DOING?!" ABOVE his head (never on the face) (637-672); (shot 4) the lab beans' "SPOON" thought bubbles, the
// tape-measure "3 m" labels, the big green ✓ (780), the door's landing dust + "THUNK" (823), lane B's bubble POP (840) +
// the big red ✗; (shot 5) BEAN's "GET SPOON" bubble (he has a cereal bowl but no spoon), its POP (1028), a "?" while he
// stares at the controller, the TV's "ting!" on the pixel door's wink (1056).
// RULES: no pops (every card scales or fades in/out), pure functions of (id, t) (seeded; two-drawing alternations on
// frame PAIRS, never a strobe), every effect is GONE before its shot's dissolve / portal push (except the portal faces),
// cards stay clear of faces and >= 0.6 m off the lens (except the empty-bubble portal face).
// LEAD PLACEHOLDER: text bursts at the contract points. KEEP the export signature. You may add fx_*.ts files (fx_draw.ts
// = asleep's drawing kit: bubbles, pops, stamps, rings, letters).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, BEAT, FPS, HOUSE, EDIT, LAB, EMPTY_L, EMPTY_D, W, hookAt, editAt, peakAt, labAt, turnAt, smooth, clamp01 } from "./story";
import { headAt, labBeanAt } from "./cast";
import { CUT_AT, CLAP_AT, SAVE_AT, TAB_AT, TAB_X_AT } from "./edit";
import { LAB_DOOR_AT, GDOOR_AT } from "./props";
import * as D from "./fx_door";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the EMPTY thought bubble over the stopped BEAN (centre == HOUSE + story EMPTY_L, EMPTY_D across, facing +z): portal 0
 *  out face */
export const EMPTY_AT: V3 = at(HOUSE, ...EMPTY_L);
/** the thought-bubble centre over a head (0.38 m above it): BEAN's "GET SPOON" bubble in shots 1 + 5, the lab beans' */
export const bubbleAt = (head: V3): V3 => at(head, 0.05, 0.38, 0.02);

/** in/out envelope on FRAMES: scales in over din (a little overshoot), holds to f1, scales out over dout (0 outside) */
const env = (f: number, f0: number, f1: number, din = 5, dout = 5) => {
  if (f < f0 || f > f1 + dout) return 0;
  const u = clamp01((f - f0) / din);
  return Math.max(0, smooth(u) * (1 + 0.2 * Math.sin(u * Math.PI)) * (1 - smooth((f - f1) / dout)));
};
const qn = (v: number, n: number) => Math.round(v * n);

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  /** the pop: glassy shards + a "pop!" burst + the little spoon falling out + blinking away (all from frame f0, centre C) */
  const popFx = (pre: string, C: V3, f0: number, k: number, floorY: number) => {
    const u = f - f0;
    if (u < 0 || u > 60) return;
    if (u <= 12) card(`${pre}sh${qn(u / 12, 12)}`, (p) => D.dShards(p, u / 12, 4), C, 0.62 * k);
    const e = env(f, f0, f0 + 5, 3, 5); if (e > 0) card(`${pre}pw${pair % 2}`, (p) => D.dBurst(p, "pop!", "#e0f4ff", "#ffffff", ["#ffffff", "#3a9aff"], { spikes: 12, ph: pair % 2 }), at(C, 0, 0.04, 0.05), 0.34 * k * e);
    const s = u / 30, y0 = C[1], drop = Math.max(0.01, y0 - floorY), tl = Math.sqrt(drop / 12);
    let y = y0 - 12 * s * s, rot = s * 10;
    if (s >= tl) { const q = s - tl; y = floorY + (q < 0.18 ? 0.07 * Math.sin((q / 0.18) * Math.PI) : 0); rot = tl * 10 + 1.3; }
    const lf = f0 + Math.round(tl * 30), bs = lf + 10, vis = f < bs || (f < bs + 10 && Math.floor((f - bs) / 2) % 2 === 0);
    if (vis && u >= 1) card(`${pre}sp`, (p) => D.dSpoonSprite(p, 0, 1), [C[0] + 0.05 * Math.min(1, s * 3), y, C[2] + 0.08], 0.2 * k, 0.2 * k, { cw: 256, ch: 256, rot });
  };
  if (id === 1) {
    const h = hookAt(id, t), hd = headAt(id, t);
    // BEAN's "GET SPOON" thought bubble: bobbing as he marches, it RISES + BONKS the lintel (35) and POPS (37)
    const rise = 0.14 * smooth((f - 24) / 11), bob = h.moving > 0.3 ? 0.014 * Math.sin(f * 0.5) : 0;
    const bp = (ff: number): V3 => { const h2 = headAt(id, ff / FPS); return at(bubbleAt(h2), 0.05, 0.14 * smooth((ff - 24) / 11), 0); };
    if (f < BEAT.pop) {
      const grow = f < 8 ? 0.7 + 0.3 * smooth(f / 8) : 1;
      const sw = smooth((f - (BEAT.pop - 3)) / 3), wx = 0.5 * grow * (1 + 0.2 * h.bonk + 0.15 * sw), wy = 0.5 * grow * (1 - 0.3 * h.bonk + 0.15 * sw);
      card("bub1", (p) => D.dBubble(p, "GET SPOON", true, 0), at(bubbleAt(hd), 0.05, rise + bob, 0), wx, wy);
    }
    if (f >= BEAT.bonk && f < BEAT.bonk + 7) { const e = env(f, BEAT.bonk, BEAT.bonk + 3, 2, 4); card(`bonk${pair % 2}`, (p) => D.dBonk(p, pair % 2), at(bubbleAt(headAt(id, BEAT.bonk / FPS)), 0.07, 0.3, 0.05), 0.34 * e, 0.34 * e, { cw: 256, ch: 256 }); }
    popFx("p1", bp(BEAT.pop), BEAT.pop, 1, 0.12);
    // "It's not you": a "?" while he pats his pockets
    if (h.huh > 0.02) {
      card(`q1|${Math.floor(f / 6) % 2}`, (p) => D.dQ(p, Math.floor(f / 6) % 2), at(hd, 0.24, 0.3 + 0.02 * Math.sin(f * 0.3), 0.05), 0.2 * h.huh, 0.3 * h.huh, { cw: 256, ch: 384 });
      const h2 = Math.max(0, h.huh - 0.15) / 0.85; card(`q2|${Math.floor((f + 3) / 6) % 2}`, (p) => D.dQ(p, Math.floor((f + 3) / 6) % 2, ["#ffffff", "#ffc0d0"]), at(hd, -0.22, 0.24, 0.05), 0.13 * h2, 0.2 * h2, { cw: 256, ch: 384 });
    }
    // the door's WINK: a glint + "ting!"
    const wk = env(f, BEAT.wink - 1, BEAT.wink + 7, 3, 5);
    if (wk > 0) {
      card(`tg${pair % 2}`, (p) => D.dTing(p, pair % 2), at(HOUSE, -0.33, 1.58, -0.78), 0.3 * wk, 0.3 * wk, { cw: 256, ch: 256 });
      card("tw", (p) => D.dTingWord(p), at(HOUSE, -0.12, 1.82, -0.76), 0.34 * wk, 0.17 * wk, { cw: 256, ch: 128 });
    }
    // the EMPTY thought bubble "..." over BEAN: the portal 0 out face (2048 px, EMPTY_D across) + two trailing puffs
    if (h.empty > 0.01) {
      const n = Math.min(3, Math.floor((f - BEAT.empty) / 7));
      card(`empty${Math.max(0, n)}`, (p) => D.dEmpty(p, Math.max(0, n)), EMPTY_AT, EMPTY_D * h.empty, EMPTY_D * h.empty, { cw: 2048, ch: 2048 });
      card("ep", (p) => D.dPuffs(p), at(HOUSE, 0.5, 1.62, -0.44), 0.09 * h.empty, 0.09 * h.empty, { cw: 256, ch: 256 });
    }
  } else if (id === 2) {
    const E = editAt(id, t);
    // "one long movie": speed streaks racing along the strip
    const sp = env(f, BEAT.movie - 13, BEAT.movie + 17, 8, 8);
    if (sp > 0) card(`spd${pair % 3}`, (p) => D.dSpeed(p, pair % 3), at(EDIT, -1.5, 0.95, -0.7), 3.8, 1.9, { cw: 1024, ch: 512, soft: true });
    const sn = env(f, BEAT.snip, BEAT.snip + 9, 4, 6);
    if (sn > 0) card(`snip${pair % 2}`, (p) => D.dBurst(p, "SNIP!", "#ffffff", "#dff3ff", ["#ffffff", "#2a8aff"], { ph: pair % 2, spikes: 13 }), at(CUT_AT, 0.2, 0.5, 0.4), 0.5 * sn);
    for (const c0 of [BEAT.clap, BEAT.clap2]) {
      const e = env(f, c0, c0 + 8, 3, 6);
      if (e > 0) card(`clap${pair % 2}`, (p) => D.dBurst(p, "CLAP!", "#ffe92e", "#fff6a0", ["#ffffff", "#ff3a3a"], { ph: pair % 2, spikes: 12 }), at(CLAP_AT, 0.5, 0.85, 0.3), 0.55 * e);
    }
    // SAVED + the floppy squish ring
    if (E.saved > 0.02) card(`saved${pair % 2}`, (p) => D.dSaved(p, pair % 2), at(SAVE_AT, 0, 0.6, 0.35), 0.55 * smooth(E.saved * 1.5));
    if (f >= BEAT.saved && f < BEAT.saved + 12) { const v = (f - BEAT.saved) / 12; card(`ring${qn(v, 8)}`, (p) => D.dClick(p, qn(v, 8) / 8), at(SAVE_AT, 0, 0.22, 0.2), 0.3 + 0.8 * v, 0.3 + 0.8 * v, { soft: true }); }
    // the cursor's CLICK ring on the tab's X
    if (f >= BEAT.closes && f < BEAT.closes + 12) { const v = (f - BEAT.closes) / 12; card(`clk${qn(v, 8)}`, (p) => D.dClick(p, qn(v, 8) / 8), TAB_X_AT, 0.12 + 0.34 * v, 0.12 + 0.34 * v, { soft: true }); }
    // the POOF
    if (f >= BEAT.tab - 1 && f < BEAT.tab + 20) { const v = (f - (BEAT.tab - 1)) / 21; card(`poof${qn(v, 10)}`, (p) => D.dPoof(p, qn(v, 10) / 10), at(TAB_AT, 0, 0, 0.15), 1.15); }
    // the spoon's GHOST floats up out of the poof, waves bye
    const ga = clamp01((f - 486) / 10) * (1 - clamp01((f - 526) / 14));
    if (ga > 0.02 && f < BEAT.cut) {
      const g = E.ghost, a = qn(ga, 8) / 8;
      card(`ghost${Math.floor(f / 5) % 2}|${a}`, (p) => { p.g.save(); p.g.globalAlpha = a; D.dGhost(p, Math.floor(f / 5) % 2); p.g.restore(); }, at(TAB_AT, 0.1 + 0.1 * Math.sin(g * 7), 0.1 + 0.9 * smooth(g), 0.3), 0.72, 0.72, { rot: 0.12 * Math.sin(f * 0.3) });
      const bw = env(f, 505, 524, 5, 6); if (bw > 0) card("bye", (p) => D.dWord(p, "bye!", ["#ffffff", "#bfe6ff"], -0.15), at(TAB_AT, 0.55, 0.95 + 0.4 * smooth(g), 0.32), 0.6 * bw, 0.3 * bw, { cw: 512, ch: 256 });
    }
  } else if (id === 3) {
    const k = peakAt(id, t), hd = headAt(id, t), ph = Math.floor(f / 4) % 2;
    const live = k.meme > 0.5 ? 1 - smooth(k.shut / 0.6) : 0;
    if (live > 0.01) {
      const sk = f - BEAT.peakFace, sp = sk < 0 ? 0 : 1 - Math.exp(-0.45 * sk) * Math.cos(0.7 * sk);
      // pop-art rays behind him, the burst above his head, "?" marks orbiting
      card(`rays${ph}`, (p) => D.dRays(p, ph), at(hd, -0.3, 0.02, 0), 2.3 * sp * live, 2.3 * sp * live, { cw: 1024, ch: 1024 });
      card(`meme${ph}`, (p) => D.dMeme(p, ph), at(hd, 0.02, 0.62, 0), 0.62 * sp * live);
      const dx = cam.pos.x - hd[0], dz = cam.pos.z - hd[2], dl = Math.hypot(dx, dz) || 1;
      for (let i = 0; i < 5; i++) {
        const a = f * 0.17 + (i * Math.PI * 2) / 5, r = 0.52, vv = i % 2;
        const P: V3 = [hd[0] + cam.right.x * Math.cos(a) * r + (dx / dl) * Math.sin(a) * 0.3, hd[1] + 0.1 + 0.1 * Math.sin(a * 2 + i), hd[2] + cam.right.z * Math.cos(a) * r + (dz / dl) * Math.sin(a) * 0.2];
        card(`orb${vv}`, (p) => D.dQ(p, vv, vv ? ["#ffffff", "#ffe08a"] : ["#ffffff", "#ffb0d0"]), P, 0.17 * sp * live, 0.25 * sp * live, { cw: 256, ch: 384, rot: 0.2 * Math.sin(a * 2) });
      }
    }
  } else if (id === 4) {
    const L = labAt(id, t), h0 = headAt(id, t, "lab0"), h1 = headAt(id, t, "lab1");
    // the lab beans' "SPOON" thought bubbles
    const eA = env(f, BEAT.walkA - 6, BEAT.gotA - 8, 6, 5); if (eA > 0) card("bubA", (p) => D.dBubble(p, "SPOON", true, 0), at(bubbleAt(h0), 0, 0.04 * Math.sin(f * 0.4), 0), 0.34 * eA);
    const eB = env(f, W.add * FPS | 0, BEAT.popB - 1, 6, 0); if (eB > 0 && f < BEAT.popB) card("bubB", (p) => D.dBubble(p, "SPOON", true, 0), at(bubbleAt(h1), 0, 0.04 * Math.sin(f * 0.4), 0), 0.34 * eB * (1 + 0.15 * smooth((f - (BEAT.popB - 3)) / 3)));
    popFx("p4", bubbleAt(headAt(id, BEAT.popB / FPS, "lab1")), BEAT.popB, 0.55, 0.05);
    // the tape measures zip out along both lanes: "3 m" = "3 m"
    const tp = L.tape * (1 - smooth((f - 798) / 12));
    if (tp > 0.003) {
      const fr = qn(smooth(tp), 24) / 24;
      for (const [i, sx] of [[0, -0.83], [1, 0.83]] as const) card(`tape${fr}`, (p) => D.dTape(p, fr), at(LAB, sx, 0.025, -0.595), 3.333 * 128 / 2048, 3.333, { cw: 128, ch: 2048, flat: true });
      const te = clamp01((smooth(tp) - 0.9) / 0.1);
      if (te > 0) {
        for (const sx of [-0.83, 0.83]) card("tag3m", (p) => D.dTag(p, "3 m"), at(LAB, sx, 0.32, 0.9 - 3.0 * smooth(tp)), 0.4 * te, 0.2 * te, { cw: 512, ch: 256 });
        card("eq", (p) => D.dWord(p, "=", ["#ffffff", "#fff27a"], 0), at(LAB, 0, 0.55, -1.95), 0.3 * te, 0.15 * te, { cw: 512, ch: 256 });
      }
    }
    // the big green TICK
    const tk = env(f, BEAT.gotA - 2, BEAT.gotA + 32, 6, 8); if (tk > 0) card(`tick${pair % 2}`, (p) => D.dTick(p, pair % 2), at(labBeanAt(id, t, 0), 0.38, 1.05, 0.05), 0.4 * tk);
    // the door lands: dust ring + THUNK
    if (f >= BEAT.drop && f < BEAT.drop + 16) {
      const v = (f - BEAT.drop) / 16, e = env(f, BEAT.drop, BEAT.drop + 7, 2, 6);
      card(`dust${qn(v, 8)}`, (p) => D.dDust(p, qn(v, 8) / 8), at(LAB_DOOR_AT, 0, 0.02, 0.05), 1.5, 1.5, { flat: true, soft: true });
      if (e > 0) card(`thunk${pair % 2}`, (p) => D.dBurst(p, "THUNK", "#f4ecd8", "#fffaf0", ["#ffffff", "#8a5a2a"], { ph: pair % 2, spikes: 11 }), at(LAB_DOOR_AT, 0.55, 0.45, 0.35), 0.5 * e);
    }
    // the red CROSS + a "?" over the blank lane B bean
    const cx = env(f, BEAT.popB + 6, BEAT.popB + 26, 6, 7); if (cx > 0) card(`cross${pair % 2}`, (p) => D.dCross(p, pair % 2), at(labBeanAt(id, t, 1), 0.2, 0.62, 0.3), 0.28 * cx);
    const qb = env(f, BEAT.popB + 10, BEAT.popB + 20, 5, 5); if (qb > 0) card(`qb${Math.floor(f / 6) % 2}`, (p) => D.dQ(p, Math.floor(f / 6) % 2), at(h1, 0.02, 0.4, 0.05), 0.15 * qb, 0.225 * qb, { cw: 256, ch: 384 });
  } else if (id === 5) {
    const T = turnAt(id, t), hd = headAt(id, t);
    if (T.bub > 0.01 && f < BEAT.bubPop) card("bub5", (p) => D.dBubble(p, "GET SPOON", true, 0), at(bubbleAt(hd), 0.02, 0.012 * Math.sin(f * 0.2), 0), 0.42 * T.bub * (1 + 0.15 * smooth((f - (BEAT.bubPop - 3)) / 3)));
    popFx("p5", bubbleAt(headAt(id, BEAT.bubPop / FPS)), BEAT.bubPop, 0.7, 0.05);
    const qe = env(f, BEAT.stare + 2, BEAT.side + 8, 6, 6); if (qe > 0) card(`q5${Math.floor(f / 6) % 2}`, (p) => D.dQ(p, Math.floor(f / 6) % 2), at(hd, 0.26, 0.3 + 0.015 * Math.sin(f * 0.3), 0.05), 0.15 * qe, 0.225 * qe, { cw: 256, ch: 384 });
    const gw = env(f, BEAT.gwink, BEAT.gwink + 12, 3, 6);
    if (gw > 0) {
      card(`tg5${pair % 2}`, (p) => D.dTing(p, pair % 2), at(GDOOR_AT, 0.055, 0.1, 0.03), 0.09 * gw, 0.09 * gw, { cw: 256, ch: 256 });
      card("tw5", (p) => D.dTingWord(p), at(GDOOR_AT, 0.1, 0.16, 0.03), 0.12 * gw, 0.06 * gw, { cw: 256, ch: 128 });
    }
  }
  return out;
};
