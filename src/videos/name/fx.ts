// OWNER: agent c (cast + fx). Every EFFECT card of "Name Gone" (flat Canvas2D cards in the world), pure functions of (id, t).
//   THE NAME BUBBLES (story nameBubbleAt: glyph drawNameBubble). THE NEAR MISS: the "SAM" tag (16-44) and the "HI, I'M SAM!" drift into his
//     ear (152-172) slide BEHIND his head along the camera ray (the same size + place on screen: only the depth changes), so his head hides
//     them and they never cover his face; 2-3 short blunt whoosh ticks trail the tag.
//   THE "?" (shot 1 0-14 + shot 5 686-695 = frame 0): glyph drawAsk with a loop-safe bob.
//   GAGS: bonk stars + impact ticks (197), the mail-slot plop puff (206-212), jitter ticks round the worker (302-469), sproing arcs (480) +
//     ping sparkles (500) beside his head, the gust (541), dust puffs (450 / 543), tape bits (548), the stamp burst (556), the clasp sparkle
//     (590), the POOF (652-660), the round grill smoke. GUARDS: every card stays out of the hook band (C1hook 0-75), the watermark corner
//     (x < 560, y 170-320 @1440 x 2560) and the frame edges; the soft smoke fades off any face.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, NM_PAL, nameBubbleAt, hookAt, endAt, memeAt, brainAt, doorAt, trayAt, cyc, cycSin, wob, keys, shotAt } from "./story";
import { askAt, signAt, claspAt, headAt, eyesAt } from "./cast";
import { grillAt, earDoorAt, trayFaceAt, cabinetAt } from "./body";
import { glow, starPts, puffPts, rgba, rrect, thru, P2 } from "./cast_kit";
import { camB, CamB, ndc } from "./fx_cam";
import { workerPts } from "./cast_nm_chars";
import { drawNameBubble, drawAsk } from "./glyph";

const INK = NM_PAL.ink;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const x = cl(v); return x * x * (3 - 2 * x); };
const hsh = (i: number) => { const v = Math.sin(i * 91.7 + 7.3) * 43758.5453; return v - Math.floor(v); };

/** screen rect (1440 x 2560 px) of a camera-facing card of width w (m) centred on P */
const scr = (B: CamB, P: V3, w: number, h = w) => {
  const [x, y, d] = ndc(B, P), k = 2560 / (2 * d * B.th);
  return { x: (x + 1) * 720, y: (1 - y) * 1280, hw: (w / 2) * k, hh: (h / 2) * k, d };
};
/** 1 = clear; 0 = inside a forbidden zone (the hook band in C1hook 0-75, the watermark, off-frame); fades over `soft` px */
const clearK = (id: number, f: number, B: CamB, P: V3, w: number, h = w, soft = 60) => {
  const r = scr(B, P, w, h), x0 = r.x - r.hw, x1 = r.x + r.hw, y0 = r.y - r.hh, y1 = r.y + r.hh;
  let k = cl(Math.min(x0, 1440 - x1, y0, 2560 - y1) / soft + 1);
  if (id === 1 && f < 75) k = Math.min(k, cl((y0 - 0.29 * 2560) / soft));
  if (x0 < 560 && y1 > 170 && y0 < 320) k = 0;
  return k;
};
/** a head's screen circle overlap with a card: 0 = clear .. 1 = covering it */
const faceHit = (B: CamB, P: V3, w: number, H: V3, R = 0.27) => {
  const a = scr(B, P, w), b = scr(B, H, 2 * R), dd = Math.hypot(a.x - b.x, a.y - b.y);
  return cl((a.hw + b.hw - dd) / Math.max(1, a.hw));
};
/** move P along the camera ray to depth (depth of H + back): the same screen place + size (scale w by the returned s) */
const behindOf = (B: CamB, P: V3, H: V3, back: number): { P: V3; s: number } => {
  const dP = ndc(B, P)[2], dH = ndc(B, H)[2], s = Math.max(1, (dH + back) / dP);
  return { P: [B.C[0] + (P[0] - B.C[0]) * s, B.C[1] + (P[1] - B.C[1]) * s, B.C[2] + (P[2] - B.C[2]) * s], s };
};

// ---------------- the small drawings (512 x 512 canvas, centre 256) ----------------
const star4 = (p: Pen, r: number, col = "#ffe45a") => { p.poly(starPts(256, 256, r, 4, 0.34), col, 7); p.poly(starPts(256, 256, r * 0.45, 4, 0.34), rgba("#ffffff", 0.9), 0); };
const star5 = (p: Pen, r: number) => { p.poly(starPts(256, 256, r, 5, 0.48), "#ffd23a", 8); p.ell(256 - r * 0.15, 256 - r * 0.2, r * 0.16, r * 0.12, rgba("#ffffff", 0.85), 0); };
const ticks = (p: Pen, n: number, r0: number, r1: number, a0: number, a1: number, w = 14, col = INK) => {
  p.g.lineCap = "round";
  for (let i = 0; i < n; i++) { const a = n === 1 ? a0 : a0 + ((a1 - a0) * i) / (n - 1), c = Math.cos(a), s = Math.sin(a); p.stroke([[256 + c * r0, 256 + s * r0], [256 + c * r1, 256 + s * r1]], w, col); }
};
const puff = (p: Pen, r: number, seed: number, col: string, a: number) => {
  if (a < 0.02) return;
  p.g.globalAlpha = a; p.poly(puffPts(256, 256, r, r * 0.9, 7, seed), col, 6); p.ell(256 - r * 0.3, 256 - r * 0.3, r * 0.3, r * 0.2, rgba("#ffffff", 0.6), 0); p.g.globalAlpha = 1;
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, fi = Math.round(f), B = camB(id, Math.max(0, fi));
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { rot?: number; soft?: boolean; noGuard?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    if (!o.noGuard && clearK(id, f, B, P, w, h) < 0.5) return;
    out.push({ key, cw: 512, ch: 512, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
  };
  const party = id === 1 || id === 3 || id === 5;

  // ---- THE NAME BUBBLES ----
  for (const N of nameBubbleAt(t)) {
    if (N.k < 0.01) continue;
    let P = N.P, w = N.w * N.k * (512 / 400);
    if (id === 1 && (N.key === "tag" || N.key === "hi")) {
      // THE NEAR MISS: slide behind his head (same screen place + size), ramped in before it reaches his face
      const H = headAt(1, t), u = N.key === "tag" ? sm((f - 19) / 5) : sm((f - 154) / 6);
      if (u > 0) { const b = behindOf(B, P, H, 0.28 * u); P = b.P; w *= b.s; }
      if (N.key === "tag" && f >= 18 && f < 40) {
        // 2-3 short blunt whoosh ticks trailing it (screen-left of it: it flies screen-right)
        const k = cl((f - 18) / 3) * cl((40 - f) / 4), Pt = at(P, -0.62 * w, -0.02 * w, 0);
        card(`whoosh|${q8(k)}`, (p) => { p.g.lineCap = "round"; for (let i = 0; i < 3; i++) { const y = 196 + i * 60, L = 150 - Math.abs(i - 1) * 40; p.stroke(thru([440 - L, y + 10], [440 - L / 2, y], [440, y + 6], 8), 18, rgba(INK, 0.85)); } }, Pt, 0.55 * w * k + 0.001, 0.55 * w * k + 0.001);
      }
    }
    const words = Math.round(N.typed * 3);
    card(`nb|${N.key}|${N.text}|${words}|${N.tail}|${q8(N.seal)}|${q8(N.squash)}|${q8(N.dust)}`, (p) => drawNameBubble(p.g, N.text, 256, 236, 400, { tail: N.tail, typed: N.typed, seal: N.seal, squash: N.squash, dust: N.dust }), P, w, w, { rot: N.rot, noGuard: true });
  }
  // ---- THE "?" over his crown (frame 0 + THE LOOP) ----
  const ask = id === 1 ? hookAt(id, t).ask : id === 5 ? endAt(id, t).ask : 0;
  if (ask > 0.01) card(`ask|${q8(Math.min(1, ask))}`, (p) => drawAsk(p.g, 256, 256, 330, Math.min(1, ask)), at(askAt(id, t), 0, 0.01 * cycSin(f, 4), 0), 0.26 * Math.min(1.12, ask), undefined, { noGuard: true });

  // ---- SHOT 2: the bonk, the plop, the worker's jitter, the tray dust ----
  if (id === 2) {
    const D = earDoorAt(id, t), bk = doorAt(id, t).bonk;
    if (f >= 197 && f < 206) {
      // 2 cartoon stars circling just inside the porthole + 3 short impact ticks over it (room side)
      const u = (f - 197) / 9, k = Math.min(1, (f - 197) / 2) * (1 - sm((f - 202) / 4));
      for (let j = 0; j < 2; j++) {
        const a = u * 2.2 + j * Math.PI;
        card(`bonkS|${j}|${q8(k)}`, (p) => star5(p, 200), at(D.porthole, -0.1, 0.26 + 0.06 * Math.sin(a), 0.22 * Math.cos(a)), 0.13 * k, 0.13 * k);
      }
      if (bk > 0.05) card(`bonkT|${q8(bk)}`, (p) => ticks(p, 3, 150, 230, -Math.PI * 0.8, -Math.PI * 0.2, 18), at(D.porthole, -0.12, 0.06, 0), 0.7 * Math.min(1, bk + 0.3));
    }
    if (f >= 206 && f < 214) {
      const u = (f - 206) / 8;
      for (let j = 0; j < 3; j++) card(`plop|${j}|${q8(u)}`, (p) => puff(p, 200, j + 1, "#d8d2cc", 1 - u), at(D.slot, -0.1, 0.04 + 0.06 * u, (j - 1) * 0.07 * (1 + u)), 0.07 + 0.06 * u, undefined, { soft: true });
    }
    if (f >= 302 && f < 469) {
      // the JITTER: two short curved ticks each side of his head, alternating drawings every 2 frames
      const W = workerPts(id, t, B.C), ph = Math.floor(f / 2) % 2, gw = 1.25 * W.r * 2;
      const j = brainAt(id, t).jitter;
      card(`jit|${ph}|${j > 0 ? 1 : 0}`, (p) => {
        p.g.lineCap = "round";
        for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
          const x = 256 + sd * (205 + 22 * i + 6 * ph), y = 210 + i * 90;
          p.stroke(thru([x, y - 34], [x + sd * 12, y], [x, y + 34], 8), 13, INK);
        }
      }, at(W.head, 0, -0.2 * W.r, 0.02), gw, gw);
    }
    const tp = trayAt(id, t).puff;
    if (tp > 0.03) { const R = trayFaceAt(id, t).rest; for (let j = 0; j < 3; j++) card(`dust2|${j}|${q8(tp)}`, (p) => puff(p, 200, j + 3, NM_PAL.dust, tp), at(R, -0.06, 0.12 + 0.05 * j, (j - 1) * 0.16), 0.09 + 0.05 * (1 - tp), undefined, { soft: true }); }
  }

  // ---- SHOT 3: the meme extras (beside his head, never on the face) ----
  if (id === 3) {
    const Me = memeAt(id, t), H = headAt(id, t);
    if (f >= 480 && f < 491) {
      // "sproing": 2 short arcs either side of the antenna curl's tip
      const k = Math.min(1, (f - 480) / 2) * (1 - sm((f - 487) / 4)), tip = at(H, 0.04, 0.33, 0.02);
      card(`spr|${q8(k)}|${Math.floor(f / 2) % 2}`, (p) => { p.g.lineCap = "round"; for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.arc(256 + sd * (120 + 50 * i), 256, 40 + 20 * i, 70 + 25 * i, sd < 0 ? 140 : -40, sd < 0 ? 220 : 40, 13); }, tip, 0.16 * k, 0.16 * k);
    }
    if (Me.ping > 0.05 && f >= 500 && f < 507) {
      // the PING: a 4-point sparkle at each side of his head, level with the eyes
      const E = eyesAt(id, t), k = Math.min(1, Me.ping * 1.3);
      for (const sd of [-1, 1]) card(`ping|${sd}|${q8(k)}`, (p) => star4(p, 230, "#bff6ff"), at(E, sd * 0.2, 0.24, 0.03), 0.12 * k, 0.12 * k);
    }
  }

  // ---- SHOT 4: the gust, the dust, the tape bits, the stamp burst ----
  if (id === 4) {
    const D = earDoorAt(id, t), gu = doorAt(id, t).gust;
    if (gu > 0.04) {
      // 4 short straight speed lines from the door into the room (drawn toward the room's side of the screen)
      const dir = -B.R[0] >= 0 ? 1 : -1;
      card(`gust|${q8(gu)}|${dir}`, (p) => { p.g.lineCap = "round"; for (let i = 0; i < 4; i++) { const y = 150 + i * 70, x0 = 256 - dir * 210, L = 230 - (i % 2) * 70; p.stroke([[x0, y], [x0 + dir * L, y]], 14, rgba("#ffffff", 0.95)); p.stroke([[x0, y], [x0 + dir * L, y]], 5, rgba(INK, 0.35)); } }, at(D.C, -0.55, 0.45, 0.1), 0.9 * Math.min(1, gu + 0.4), undefined, { soft: true });
    }
    const tp = trayAt(id, t).puff;
    if (tp > 0.03) { const R = trayFaceAt(id, t).rest; for (let j = 0; j < 3; j++) card(`dust4|${j}|${q8(tp)}`, (p) => puff(p, 200, j + 5, NM_PAL.dust, tp), at(R, -0.06, 0.12 + 0.05 * j, (j - 1) * 0.16), 0.09 + 0.05 * (1 - tp), undefined, { soft: true }); }
    if (f >= 548 && f < 558) {
      // the tape strip pops off: 2 tiny paper bits tumbling away from the bubble
      const N0 = nameBubbleAt(548 / FPS).find((n) => n.key === "hi");
      if (N0) {
        const u = (f - 548) / 10;
        for (const sd of [-1, 1]) {
          const P = at(N0.P, sd * (0.1 + 0.25 * u), 0.08 + 0.18 * u - 0.5 * u * u, 0.05), rot = sd * (u * 7 + 0.4);
          card(`tape|${sd}|${Math.round(u * 20)}`, (p) => p.poly(rrect(176, 226, 336, 286, 6), NM_PAL.tape, 7), P, 0.07, 0.07, { rot });
        }
      }
    }
    const Cb = cabinetAt(id, t);
    if (f >= 556 && f < 565) {
      const u = (f - 556) / 9, k = (1 - sm((u - 0.5) / 0.5)) * Math.min(1, (f - 556) / 1.5);
      card(`stampB|${q8(u)}|${q8(k)}`, (p) => ticks(p, 6, 150 + 50 * u, 215 + 30 * u, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * 5) / 6, 16), at(Cb.stamp, -0.06, 0, 0), 0.62 * Math.max(0.3, k), undefined);
    }
  }

  // ---- SHOT 5: the clasp sparkle, the poof ----
  if (id === 5) {
    const E = endAt(id, t);
    if (E.sparkle > 0.05) {
      const P = at(claspAt(id, t), 0.05, 0.12, 0.1), k = E.sparkle;
      card(`sparkG|${q8(k)}`, (p) => glow(p, 256, 256, 230, "#fffbe0", 0.8 * k), P, 0.22, 0.22, { soft: true });
      card(`spark|${q8(k)}`, (p) => star4(p, 240), P, 0.13 * Math.min(1, k * 1.3), 0.13 * Math.min(1, k * 1.3), { rot: 0.3 * (1 - k) });
    }
    if (f >= 652 && f < 664) {
      // a cloud cluster ON the shrinking sign (it hides the shrink), then it thins out; (cam pass) lifted + kept from spreading DOWN onto his hair
      const Sg = signAt(id, Math.min(f, 658.5) / FPS) ?? signAt(id, 652 / FPS);
      if (Sg) {
        const u = (f - 652) / 12;
        for (let j = 0; j < 6; j++) {
          const a = (j / 6) * Math.PI * 2 + 0.4, r = j === 5 ? 0 : 0.05 + 0.1 * sm(u);
          card(`poof|${j}|${q8(u)}`, (p) => puff(p, 210, j + 9, "#ffffff", 1 - sm((u - 0.5) / 0.5)), at(Sg, 0.07 + Math.cos(a) * r * 1.2, 0.1 + Math.max(-0.2, Math.sin(a)) * r, 0.06 + 0.01 * j), 0.14 + 0.08 * sm(u), undefined, { soft: true });
        }
      }
    }
  }

  // ---- THE GRILL SMOKE (round pale puffs rising + fading, loop-safe; faded off any face + the hook band) ----
  if (party) {
    const G = grillAt(id, t), Hb = headAt(id, t), Hs = headAt(id, t, "sam");
    for (let j = 0; j < 4; j++) {
      const ph = (cyc(f, 2) + j / 4) % 1, P = at(G.C, 0.04 * Math.sin(ph * 5 + j), 0.12 + 0.75 * ph, 0.03 * j), w = 0.14 + 0.2 * ph;
      let a = 0.55 * Math.sin(Math.PI * ph);
      a *= 1 - Math.max(faceHit(B, P, w, Hb), faceHit(B, P, w, Hs));
      a *= clearK(id, f, B, P, w, w, 120);
      if (a < 0.03) continue;
      card(`smoke|${j}|${Math.round(a * 20)}`, (p) => puff(p, 210, j + 13, NM_PAL.smoke, a), P, w, w, { soft: true, noGuard: true });
    }
  }
  void cam; void wob; void keys; void shotAt; void hsh; void (null as unknown as P2);
  return out;
};
