// OWNER: agent c (cast + fx). Every EFFECT card for "Deja Vu" (unlit Canvas2D cards: camera-facing; drawings in fx_dj.ts).
// (shot 1) THE HOOK: a soft "familiar" shimmer round BEAN's head + a small "?" as he stops (24-40: the iris rim passes over it).
// (shot 2) WRONG BUTTON: the DING ring + stars on the SEEN IT! button (57-66, >= 8 % of the frame width), a "BOOP!" sound word
//   (57-74, beside the button, off the officer's face), a little spark at the printer slot as the ticket starts (64-70).
// (shot 3) NEW MOMENT: twinkles on the new moment (128-165, frame pairs), the clerk's jump SPEED LINES (166-173) + his "!!" SHOUT
//   BURST (167-185, gone before the hard cut).
// (shot 4) THE PEAK: the "I KNOW THIS!" SHOUT BUBBLE (memeAt.bubble 186-191 scale-in, held to the hard cut: the words ~8 % of the
//   frame height, top-right, fully in frame, off the watermark + his face), the "100% SURE" STAMP slamming on (memeAt.stamp 196-201:
//   1.6x -> 1x, a dust ring 201-212), twinkle stars round the head (frame pairs).
// (shot 5) DEADPAN + FALSE ALARM: THE MOTH (story mothAt 234-272, wings on frame pairs), a dust puff from the empty drawer (232-248),
//   the alarm lamp's sad droopy "wee-oo..." (hqAt.lamp 272-300).
// (shot 6) THE LAB: a click flash on the clicker (338-345), a POP on each word card as it lands (CARD_F + 0..7), THE SLEEP? thought
//   bubble (labAt.sleep 412-433: the LURE card with its big red "?") + its thought puffs, "nope" shake lines on the scientist (418-
//   430), the blinds' PULL CORD (shots 6-7: from the ceiling to cast CORD_AT, pulled by cordPull, darkening with the blinds).
// (shot 7) THE TURN: the "zzz" from the scan's MEMORY area (labAt.zzz 516-568), hot sparks over the FRONTAL lobe (562-584).
// (shot 8) THE FACT-CHECKER: a "!" over his head on "catching" (628-642), THE STAMP SLAM (646: the red SPLAT + the THUNK ring +
//   impact lines, 646-658), the "ERROR!" sound word (645-668), a twinkle on the shown ticket (664-690), THE THUMBS UP: a green check
//   tick burst + sparkles beside the fist (708-743).
// (shot 9) THE BUTTON: grandpa's music notes as he hums (760-840), BEAN's double-take motion lines (796-814), a "?!" (816-885).
// RULES: pure functions of (id, t); two-drawing alternations on frame PAIRS; every show condition is a CLOSED frame range or a
// pulse that ends (no re-trigger ghosts); every card is fully inside the frame (screen-anchored cards are clamped to the safe box:
// out of the watermark corner + the caption band), off faces, >= 0.6 m off the lens.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, HQ, LAB, LAB_H, SCAN_MEM_UV, SCAN_FRONT_UV, WORDBOARD_L, CARD_Y, CARD_F, CARD_H, LURE, camAt, smooth, hqAt, memeAt, labAt, mothAt } from "./story";
import { headAt, handAt, CORD_AT, cordPull, cordUp } from "./cast";
import { BTN_AT, screenPt, ticketAt, ALARM_AT, drawerAt } from "./body";
import {
  dKnow, dSure, dStampDust, dShimmer, dQm, dStars, dDing, dSound, dShout, dJump, dMoth, dDust, dWeeOo, dSleep, dPuff, dCardPop, dClick,
  dNope, dCord, dZ, dHot, dBang, dSplat, dThunk, dTick, dNote, dTake, dQEx,
} from "./fx_dj";

const ASP = 1440 / 2560;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));
/** a pop-in scale: overshoots a little then settles (0 before f0) */
const popIn = (f: number, f0: number, d = 5) => { const u = (f - f0) / d; return u <= 0 ? 0 : u >= 1.6 ? 1 : u < 1 ? 1.12 * Math.sin((u * Math.PI) / 2) : 1.12 - 0.12 * smooth((u - 1) / 0.6); };

type Scr = { at: (sx: number, sy: number, d: number) => V3; of: (P: V3) => [number, number, number]; H: (d: number) => number };
/** screen-space helpers for this frame's lens: sx 0..1 left -> right, sy 0..1 top -> bottom, d = metres along the view axis */
const screenOf = (id: number, f: number, cam: CamInfo): Scr => {
  const c = camAt(id, f), P = cam.pos, th = Math.tan((c.fov * Math.PI) / 360);
  let fx = c.look[0] - P.x, fy = c.look[1] - P.y, fz = c.look[2] - P.z;
  const fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl;
  const R = cam.right, ux0 = R.y * fz - R.z * fy, uy0 = R.z * fx - R.x * fz, uz0 = R.x * fy - R.y * fx, ul = Math.hypot(ux0, uy0, uz0) || 1;
  const U = [ux0 / ul, uy0 / ul, uz0 / ul];
  return {
    at: (sx, sy, d) => { const x = (2 * sx - 1) * th * ASP * d, y = (1 - 2 * sy) * th * d; return [P.x + fx * d + R.x * x + U[0] * y, P.y + fy * d + R.y * x + U[1] * y, P.z + fz * d + R.z * x + U[2] * y]; },
    of: (Q) => {
      const dx = Q[0] - P.x, dy = Q[1] - P.y, dz = Q[2] - P.z, d = dx * fx + dy * fy + dz * fz;
      const x = (dx * R.x + dy * R.y + dz * R.z) / (d * th * ASP), y = (dx * U[0] + dy * U[1] + dz * U[2]) / (d * th);
      return [(x + 1) / 2, (1 - y) / 2, d];
    },
    H: (d) => 2 * d * th,
  };
};
/** the safe box for a card of screen size (w, h) (fractions of the frame) centred at (sx, sy): inside the frame (a 3 % pad), above
 *  the caption band (bottom <= 0.79), and out of the watermark corner (x < 0.40 and y < 0.125 is forbidden) */
const safe = (sx: number, sy: number, w: number, h: number): [number, number] => {
  let x = Math.min(0.97 - w / 2, Math.max(0.03 + w / 2, sx)), y = Math.min(0.79 - h / 2, Math.max(0.03 + h / 2, sy));
  if (x - w / 2 < 0.4 && y - h / 2 < 0.125) {
    const dy = 0.125 + h / 2 - y, dx = 0.4 + w / 2 - x;
    if (dy <= dx) y += dy; else x += dx;
  }
  return [x, y];
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), ph = Math.floor(f / 2) % 2, S = screenOf(id, f, cam);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
  };
  /** a screen-anchored card: wished centre (sx, sy), width wf (fraction of the frame WIDTH), canvas cw x ch, at depth d; clamped
   *  into the safe box at its FULL size (so a pop-in never moves it); k = the pop scale */
  const scard = (key: string, draw: (p: Pen) => void, sx: number, sy: number, wf: number, cw: number, ch: number, d: number, k = 1, o: { rot?: number; soft?: boolean; kmax?: number } = {}) => {
    const km = (o.kmax ?? 1) * (1 + 0.6 * Math.abs(o.rot ?? 0)), hf = (wf * ch * ASP) / cw, [x, y] = safe(sx, sy, wf * km, hf * km), Wm = wf * S.H(d) * ASP;
    card(key, draw, S.at(x, y, d), Wm * k, ((Wm * ch) / cw) * k, { cw, ch, ...o });
  };
  /** a world point pulled toward the lens by m metres (in front of the card it belongs to) */
  const toward = (P: V3, m: number): V3 => { const dx = cam.pos.x - P[0], dy = cam.pos.y - P[1], dz = cam.pos.z - P[2], l = Math.hypot(dx, dy, dz) || 1; return [P[0] + (dx / l) * m, P[1] + (dy / l) * m, P[2] + (dz / l) * m]; };
  /** a world point's screen position + an offset (frame fractions) and its depth */
  const near = (P: V3, ox: number, oy: number) => { const [x, y, d] = S.of(P); return { x: x + ox, y: y + oy, d }; };

  // ---------------- shot 1: THE HOOK ----------------
  if (id === 1) {
    const h = headAt(id, t);
    if (f >= 22 && f < 42) {
      const a = 0.85 * rmp(f, 22, 6) * (1 - rmp(f, 34, 8));
      if (a > 0.02) card(`shim|${Math.round(a * 10)}|${f % 24}`, (p) => dShimmer(p, a, ((f % 24) / 24) * Math.PI * 2), toward(h, 0.12), 0.62, 0.62, { soft: true });
    }
    if (f >= 25 && f < 42) {
      const k = popIn(f, 25, 4) * (1 - rmp(f, 37, 5)), n = near(h, 0.2, -0.13);
      if (k > 0.02) scard(`huh?|${ph}`, (p) => dQm(p, ph), n.x, n.y, 0.09, 256, 384, Math.max(0.8, n.d - 0.15), k);
    }
  }

  // ---------------- shots 2 + 3 (one HQ timeline) ----------------
  if (id === 2 || id === 3) {
    const B = BTN_AT.seen;
    if (f >= 57 && f < 68) {
      const v = (f - 57) / 10;
      card(`ding|${Math.round(v * 10)}`, (p) => dDing(p, v), toward(B, 0.08), 0.52, 0.52, { soft: true });
      card(`dstar|${ph}`, (p) => dStars(p, ph), toward(at(B, -0.18, 0.2, 0), 0.1), 0.22 * (1 - 0.4 * v));
    }
    if (f >= 57 && f < 76) {
      // QA fix: up + right of the button, over the monitor's lower-right corner: clear of the "SEEN IT!" + "NOW SHOWING" plates
      const k = popIn(f, 57, 3) * (1 - rmp(f, 71, 5)), n = near(B, 0.1, -0.245);
      if (k > 0.02) scard(`boop|${ph}`, (p) => dSound(p, "BOOP!", ph, ["#ffd84a", "#fff6c0"], ["#fff6a0", "#ff9a20", "#e8202a"], -0.1), n.x, n.y, 0.32, 1024, 512, Math.min(1.6, n.d - 0.3), k);
    }
    if (f >= 64 && f < 71) {
      const v = (f - 64) / 7, T = ticketAt(id, t);
      card(`pspark|${f - 64}`, (p) => dClick(p, v), toward(T, 0.08), 0.2, 0.2);
    }
    if (id === 3) {
      if (f >= 128 && f < 166) {
        const a = rmp(f, 128, 4) * (1 - rmp(f, 160, 6)), n = headAt(id, t, "newmo");
        if (a > 0.02) {
          card(`nmst1|${ph}`, (p) => dStars(p, ph, "#bff6ff"), toward(at(n, -0.36, -0.42, 0), 0.06), 0.2 * a);
          card(`nmst2|${1 - ph}`, (p) => dStars(p, 1 - ph), toward(at(n, 0.34, 0.12, 0), 0.06), 0.16 * a);
        }
      }
      if (f >= 166 && f < 174) {
        const c = headAt(id, t, "clerk"), v = Math.floor(f / 2) % 2;
        card(`jump|${v}`, (p) => dJump(p, v), toward(at(c, 0.05, -1.3, 0), 0.06), 0.46 * (1 - rmp(f, 170, 4)) + 0.01, 0.42);   // QA fix: under his feet (was over his torso)
      }
      if (f >= 167 && f < 185) {
        const k = popIn(f, 167, 3) * (1 - rmp(f, 182, 3)), n = near(headAt(id, t, "clerk"), 0.02, -0.17);
        if (k > 0.02) scard(`shout|${ph}`, (p) => dShout(p, ph), n.x, n.y, 0.3, 512, 512, Math.min(2.4, n.d - 0.3), k);
      }
    }
  }

  // ---------------- shot 4: THE PEAK ----------------
  if (id === 4) {
    const M = memeAt(id, t), sp = M.sparkle;
    const kb = f < 186 ? 0 : popIn(f, 186, 5);
    if (kb > 0.02) scard(`know|${ph}`, (p) => dKnow(p, ph), 0.62, 0.17, 0.56, 1024, 768, 1.0, kb);
    if (f >= 196) {
      const u = Math.min(1, (f - 196) / 5), k = 1.15 - 0.15 * u * u;
      // QA fix: smaller + lower-left on his shirt, fully below the grin (was over the mouth corner)
      scard(`sure`, (p) => dSure(p), 0.22, 0.735, 0.33, 800, 600, 1.05, k, { rot: 0.14, kmax: 1.15 });
      if (f >= 201 && f < 213) { const v = (f - 201) / 12; scard(`sdust|${f - 201}`, (p) => dStampDust(p, v), 0.26, 0.72, 0.44, 1024, 512, 1.1, 1, { soft: true }); }
    }
    const n = S.of(headAt(id, t));
    scard(`mst1|${sp}`, (p) => dStars(p, sp), n[0] - 0.34, n[1] - 0.1, 0.16, 256, 256, 1.2);
    scard(`mst2|${1 - sp}`, (p) => dStars(p, 1 - sp, "#ffffff"), n[0] + 0.38, n[1] + 0.12, 0.12, 256, 256, 1.2);
  }

  // ---------------- shot 5: DEADPAN + FALSE ALARM ----------------
  if (id === 5) {
    const H = hqAt(id, t), m = mothAt(f);
    if (f >= 234 && f < 272 && m.on > 0.02) card(`moth|${m.wing}`, (p) => dMoth(p, m.wing), at(HQ, ...m.p), 0.18 * m.on, 0.18 * m.on, { cw: 256, ch: 256 });
    if (f >= 232 && f < 248) { const v = (f - 232) / 16, D = drawerAt(id, t); card(`ddust|${f - 232}`, (p) => dDust(p, v), at(D, 0, 0.12, 0.08), 0.42, 0.315, { ch: 384, soft: true }); }
    if (f >= 272 && f < 302 && H.lamp > 0.02) {
      const n = near(ALARM_AT, 0.04, 0.12), v = Math.floor(f / 6) % 4;
      scard(`weeoo|${v}`, (p) => dWeeOo(p, v / 4), n.x, n.y, 0.46, 1024, 384, Math.min(3.5, n.d - 0.3), H.lamp);
    }
  }

  // ---------------- shots 6 + 7: THE LAB (one timeline) ----------------
  if (id === 6 || id === 7) {
    const L = labAt(id, t);
    if (f < 450) {   // QA-B: fully retracted by 450: not drawn after (the stub sat by the watermark 456-480)
      const pull = cordPull(f), top = LAB[1] + LAB_H - 0.02, bot = CORD_AT[1] - pull - 0.06 + cordUp(f), len = top - bot, k = 1 - 0.75 * L.blinds;
      card(`cord|${Math.round(k * 10)}|${Math.round(len * 50)}`, (p) => dCord(p, Math.round(k * 10) / 10), [CORD_AT[0], (top + bot) / 2, CORD_AT[2]], len / 16, len, { cw: 64, ch: 1024 });
    }
    if (f >= 338 && f < 346) { const v = (f - 338) / 8; card(`click|${f - 338}`, (p) => dClick(p, v), toward(handAt(id, t, "sci"), 0.1), 0.22, 0.22); }
    for (let i = 0; i < CARD_F.length; i++) {
      const c0 = CARD_F[i];
      if (f >= c0 && f < c0 + 8) {
        const v = (f - c0) / 8, P: V3 = at(LAB, WORDBOARD_L[0], CARD_Y[i], WORDBOARD_L[2] + 0.04), W = (CARD_H * 2.6) / 0.6;
        card(`cpop|${f - c0}`, (p) => dCardPop(p, v), P, W, W / 2);
      }
    }
    if (f >= 418 && f < 433 && L.sleep > 0.02) {
      const hv = headAt(id, t, "vol"), n = near(hv, -0.28, -0.2), d = Math.min(3.0, n.d - 0.4), k = L.sleep;
      scard(`sleepB`, (p) => dSleep(p, LURE), n.x, n.y, 0.5, 1024, 640, d, k);
      const [bx, by] = safe(n.x, n.y, 0.5, (0.5 * 640 * ASP) / 1024), [hx, hy] = S.of(hv);
      for (let j = 0; j < 2; j++) {
        const u = 0.55 + 0.2 * j, sx = bx + (hx - bx) * u, sy = by + 0.08 + (hy - 0.07 - by - 0.08) * u;
        scard(`spuff${j}`, (p) => dPuff(p), sx, sy, 0.05 - 0.015 * j, 256, 256, d, k);
      }
    }
    if (f >= 418 && f < 431) {
      const v = Math.floor(f / 3) % 2, h = headAt(id, t, "sci"), a = pls(f, 418, 2, 8, 3);
      if (a > 0.02) card(`nope|${v}`, (p) => dNope(p, v), toward(h, 0.12), 0.62 * a, 0.31 * a);
    }
    if (f >= 516 && f < 568) {
      const M = screenPt(...SCAN_MEM_UV);
      for (let j = 0; j < 3; j++) {
        // QA-B: spread out (a longer rise, 10-frame stagger, a little smaller): the Zs overlapped into a "ZZ" clump at 530-544
        const f0 = 516 + 10 * j;
        if (f < f0) continue;
        const u = ((f - f0) % 30) / 30, a = Math.min(1, u / 0.2, (1 - u) / 0.25) * (1 - rmp(f, 560, 8)), s = (0.19 + 0.04 * j) * (0.75 + 0.4 * u);
        if (a > 0.05) card(`z${j}|${ph}`, (p) => dZ(p, ph), at(M, 0.04 + 0.44 * u, 0.06 + 0.5 * u, 0.12), s * a, s * a, { cw: 256, ch: 256 });
      }
    }
    if (f >= 562 && f < 585) {
      const Fp = screenPt(...SCAN_FRONT_UV), a = rmp(f, 562, 6) * (1 - rmp(f, 580, 5));
      for (let j = 0; j < 4; j++) {
        const an = j * 1.7 + 0.3, r = 0.16 + 0.05 * Math.sin(f * 0.2 + j), v = (Math.floor(f / 2) + j) % 2;
        if (a > 0.05) card(`hot${j}|${v}`, (p) => dHot(p, v), at(Fp, Math.cos(an) * r, Math.sin(an) * r * 0.8, 0.06), 0.1 * a + 0.02 * v, 0.1 * a + 0.02 * v, { cw: 256, ch: 256, soft: true });
      }
    }
  }

  // ---------------- shot 8: THE FACT-CHECKER ----------------
  if (id === 8) {
    const h = headAt(id, t, "fc");
    if (f >= 628 && f < 642) {
      const k = popIn(f, 628, 3) * (1 - rmp(f, 638, 4)), n = near(h, -0.02, -0.13);   // QA-B: just above his visor (it sat on the top edge)
      if (k > 0.02) scard(`bang|${ph}`, (p) => dBang(p, ph), n.x, n.y, 0.12, 256, 384, Math.max(0.8, n.d - 0.4), k);
    }
    if (f >= 646 && f < 659) {
      const v = (f - 646) / 12, T = handAt(id, t, "fc");
      card(`splat|${f - 646}`, (p) => dSplat(p, v), toward(T, 0.12), 0.34, 0.34);
      card(`thunk|${f - 646}`, (p) => dThunk(p, v), toward(T, 0.14), 0.5, 0.5);
    }
    if (f >= 645 && f < 658) {   // QA-B: gone by 658, before the stamped ticket is lifted into its place (it covered the shown ticket)
      const k = popIn(f, 645, 3) * (1 - rmp(f, 653, 5)), n = near(handAt(id, 646 / FPS, "fc"), -0.16, -0.2);   // QA-B: bigger (>= 6 %), left of the drop (the stamp arm comes from the right)
      if (k > 0.02) scard(`error|${ph}`, (p) => dSound(p, "ERROR!", ph, ["#ff5a4a", "#ffd0c0"], ["#ffffff", "#ffd0d0", "#ff3a3a"], -0.12, 200), n.x, n.y, 0.62, 1024, 512, Math.max(0.8, n.d - 0.4), k);
    }
    if (f >= 664 && f < 691) {
      const a = rmp(f, 664, 4) * (1 - rmp(f, 685, 5)), T = handAt(id, t, "fc");
      if (a > 0.02) card(`tw|${ph}`, (p) => dStars(p, ph), toward(at(T, 0.17, 0.12, 0), 0.62), 0.16 * a);
    }
    if (f >= 708 && f < 743) {
      const k = popIn(f, 708, 4), n = near(handAt(id, t, "fc"), -0.11, -0.12);
      scard(`tick|${ph}`, (p) => dTick(p, ph), n.x, n.y, 0.16, 512, 512, Math.max(0.8, n.d - 0.5), k);
      scard(`tst|${1 - ph}`, (p) => dStars(p, 1 - ph), n.x + 0.05, n.y + 0.13, 0.1, 256, 256, Math.max(0.8, n.d - 0.5), k);
    }
  }

  // ---------------- shot 9: THE BUTTON ----------------
  if (id === 9) {
    if (f >= 760 && f < 842) {
      const g = headAt(id, t, "gpa");
      for (let j = 0; j < 2; j++) {
        const per = 40, f0 = 760 + 20 * j;
        if (f < f0) continue;
        const u = ((f - f0) % per) / per, a = Math.min(1, u / 0.2, (1 - u) / 0.3) * (1 - rmp(f, 836, 6)), n = near(at(g, 0.16 + 0.1 * u, 0.2 + 0.25 * u, 0), 0, 0);
        if (a > 0.05) scard(`note${j}`, (p) => dNote(p, j), n.x + 0.02 * Math.sin(u * 6 + j), n.y, 0.07, 256, 256, Math.max(0.8, n.d - 0.2), a);
      }
    }
    const hb = headAt(id, t);
    if (f >= 796 && f < 815) {
      const v = Math.floor(f / 2) % 2, a = Math.min(1, (f - 796) / 2, (815 - f) / 3);
      card(`take|${v}`, (p) => dTake(p, v), toward(hb, 0.1), 0.7 * a + 0.01, 0.35 * a + 0.01);
    }
    if (f >= 816) {
      const k = popIn(f, 816, 4), n = near(hb, 0.02, -0.15), v = Math.floor(f / 6) % 2;
      scard(`qex|${v}`, (p) => dQEx(p, v), n.x, n.y, 0.16, 384, 384, Math.max(0.8, n.d - 0.3), k);
    }
  }
  return out;
};
