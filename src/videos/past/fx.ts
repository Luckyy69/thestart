// OWNER: agent c (cast + fx). Every EFFECT card for "Past" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state (puffAt, butterflyAt, beamAt, crewAt, pieceAt, cansAt, bufferAt, endAt) + cast contracts (headAt, eyeRAt, handAt, signAt) +
// body contracts (canBodyAt, playBodyAt). BUILT (agent c). The spec:
//   THE "?" PUFF (shots 1 + 4; puffAt + story puffPt / PUFF_R; glyph drawPuff): a small white thought puff (ink rim) with a bold ink "?",
//     beside BEAN's head SCREEN-RIGHT, never over a face, below the hook text; bobs gently (puffAt.bob); pops away 53-59 (round FILLED puffs,
//     glyph drawPoof), returns 672-680 in shot 4 = frame 0 (THE LOOP).
//   THE BUTTERFLY (shot 1; butterflyAt + story flyPt(u) / FLY_PTS): a CUTE round-winged cartoon butterfly (bflyA / bflyB wings with big round
//     spots, a small round body bflyBody, two tiny antennae as SHORT curls with round tips), ~0.14 m wide, a camera-facing card: flutters in
//     86-104 (the wings fold on the flap: two drawings per beat), PERCHES on the flower ON 104 (wings slowly open / close), THE REWIND 112-118
//     (it flies BACKWARD up along its path, wings held still, 3 short REVERSE speed lines (glyph drawSpeedLines) on its LEADING side + a little
//     rewind "<<" wobble tilt), THE REPLAY 118-122 (forward again, perched from 122). It faces its travel (flipped, never mid-turn on a hold).
//   THE EYE GLINT (shot 1, 176-184; beamAt.hit): ONE small white 4-point sparkle (drawSparkle) just off the upper OUTER corner of BEAN's
//     screen-left eye (cast eyeRAt), never covering the eye's drawing (cast draws the big round eye shine itself).
//   THE POP TICKS (shot 2, 201-212; crewAt.pop): little ink pop ticks (drawTicks) over each worker as it pops up.
//   THE SNAP SPARKS (shot 2; pieceAt.snap): a tiny sparkle at each piece's slot as it snaps (4 frames); THE PICTURE's finish sparkles 244-252.
//   THE ARRIVAL DINGS (shot 3; cansAt[i].arrived): a little pop-tick burst (drawTicks) over each can as it arrives (418, 426, 452).
//   THE PRESS TICKS (shot 3, 479-486; playAt.press): pop ticks round THE PLAY DOME (body playBodyAt.top).
//   THE SPINNER (shot 4; bufferAt.spin / ph; story spinPt / SPIN_R; glyph drawSpinner): the loading spinner over BEAN's head: settles in
//     (settleAt 547), turns (ph), pings away 578-583 (shrinks + a small filled poof). Never over a face, below the frame top.
//   THE "-0.1 s" WATCH BADGE (shot 4; bufferAt.watch; story watchPt / WATCH_R; glyph drawWatchBadge "-0.1 s"): beside BEAN's head screen-
//     left, SETTLED ON "tenth" 548, a tiny tick-tock wobble while held (never on 548-569: the label stays still while it is read), popping away
//     590-596 (before the FOLLOW board takes that side).
//   THE HIGH-FIVE STAR (shot 4, 583-591; bufferAt.star; story hifivePt): a bright cartoon star pop (a big sparkle + a ring of ticks + little
//     stars) at the meeting palms: never over a face.
//   THE POOF (shot 4, 652-660; endAt.poof: drawPoof, FILLED puffs at the FOLLOW board).
// Rules: nothing pops on one frame (scale / ease); no words except "?" + "-0.1 s"; nothing in the watermark corner (top-left); nothing over a
// face; no tube / worm / ribbon shapes.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, PUFF_R, SPIN_R, WATCH_R, PS_PAL, puffAt, puffPt, butterflyAt, flyPt, beamAt, bufferAt, endAt, spinPt, watchPt, hifivePt, crewAt,
  crewSoles, CrewWho, PIECES, piecePt, picPt, cansAt, CANS, CAN_R, CREW_SC,
} from "./story";
import { signAt, eyeRAt } from "./cast";
import { drawPuff, drawPoof, drawSparkle, drawSpinner, drawWatchBadge, drawStars, drawTicks, drawSpeedLines } from "./glyph";
import { canBodyAt, playBodyAt } from "./body";
import { CR_K } from "./cast_ps_chars";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (x: number) => Math.max(0, Math.min(1, x));

/** THE BUTTERFLY (canvas 512, centre 256): flap 0..1 (1 = wings fully open), dir +1 faces screen-right */
const drawButterfly = (g: CanvasRenderingContext2D, flap: number, dir: number) => {
  g.save(); g.translate(256, 256); g.scale(dir, 1); g.lineJoin = "round"; g.lineCap = "round";
  const open = 0.22 + 0.78 * cl(flap);
  const wing = (sx: number, cx: number, cy: number, rx: number, ry: number, col: string, spot: string, rot: number) => {
    g.save(); g.scale(sx * open, 1); g.translate(cx, cy); g.rotate(rot);
    g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.lineWidth = 9 / Math.max(0.3, open); g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(rx * 0.2, -ry * 0.05, rx * 0.36, ry * 0.36, 0, 0, Math.PI * 2); g.fillStyle = spot; g.fill(); g.lineWidth = 5 / Math.max(0.3, open); g.stroke();
    g.beginPath(); g.ellipse(-rx * 0.25, -ry * 0.4, rx * 0.22, ry * 0.12, -0.5, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill();
    g.restore();
  };
  for (const sx of [-1, 1]) {
    wing(sx, 70, 52, 58, 52, PS_PAL.bflyB, "#ffffff", 0.5);          // the lower wing
    wing(sx, 78, -34, 78, 70, PS_PAL.bflyA, PS_PAL.flowerPink, -0.35); // the upper wing
  }
  // the body: three soft round beads (head + thorax + a short round tail), never a long stick
  g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = PS_PAL.bflyBody;
  for (const [y, r] of [[-62, 19], [-24, 23], [22, 25], [62, 19]] as [number, number][]) { g.beginPath(); g.ellipse(0, y, r * 0.85, r, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
  // two tiny antennae: SHORT curls with round tips
  for (const sx of [-1, 1]) {
    g.beginPath(); g.moveTo(sx * 6, -76); g.quadraticCurveTo(sx * 14, -112, sx * 34, -116); g.lineWidth = 6; g.stroke();
    g.beginPath(); g.arc(sx * 36, -116, 8, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  }
  // a cute face dot pair (tiny white eye glints)
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-7, -66, 4.5, 0, Math.PI * 2); g.arc(7, -66, 4.5, 0, Math.PI * 2); g.fill();
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 4: THE "?" PUFF ----
  if (id === 1 || id === 4) {
    const Pu = puffAt(id, t);
    if (Pu.on > 0.01) card(`puff|${q8(Pu.on)}`, (p) => drawPuff(p.g, 256, 256, 200, 1), at(puffPt(), 0, 0.02 * Pu.bob, 0), PUFF_R * 2.4 * Pu.on);
    if (id === 1 && f >= 53 && f < 61) { const k = (f - 53) / 8; card(`puffpoof|${q8(k)}`, (p) => drawPoof(p.g, 256, 256, 200, k), puffPt(), PUFF_R * 2.6); }
  }
  // ---- shot 1: THE BUTTERFLY + THE EYE GLINT ----
  if (id === 1) {
    const Bf = butterflyAt(id, t);
    if (Bf.on && f >= 84) {
      const P = flyPt(Bf.u), dir = Bf.rewind ? -1 : 1;   // it travels screen-right (toward the flower) forward, backward in the rewind
      const flap = Bf.rewind ? 0.85 : Bf.perched ? 0.55 + 0.45 * Math.sin(f * 0.25) : (Math.floor(f / 2) % 2 ? 1 : 0.15);
      const tilt = Bf.rewind ? 0.12 * Math.sin(f * 1.3) : Bf.perched ? 0 : -0.1;
      const fl = Math.round(flap * 6) / 6;
      card(`bfly|${fl}|${dir}|${Math.round(tilt * 50)}`, (p) => drawButterfly(p.g, fl, dir), at(P, 0, 0.07, 0.02), 0.33, 0.33, { rot: tilt });   // (QA fix B8) 2.2x: it reads at phone size (perched above the flower head)
      if (Bf.rewind) {
        // REVERSE speed lines on its LEADING side (the way it is flying: back up the path)
        const P2 = flyPt(Math.max(0, Bf.u - 0.06)), d = Math.atan2(-(P2[1] - P[1]), P2[0] - P[0]);
        const lead = Math.atan2(-(P[1] - P2[1]), P[0] - P2[0]);
        card(`bflyrew|${Math.round(f)}`, (p) => drawSpeedLines(p.g, 256, 256, lead, 150, 130, 1, 3), at(P, 0.16 * Math.cos(d), 0.16 * Math.sin(d) + 0.07, 0.03), 0.45);   // (QA fix B8) bigger with the butterfly
      }
    }
    const Bm = beamAt(id, t);
    if (Bm.hit > 0.02) card(`eyeglint|${q8(Bm.hit)}`, (p) => drawSparkle(p.g, 256, 256, 200, Bm.hit), at(eyeRAt(id, t), -0.045, 0.045, 0.06), 0.05 * (0.6 + 0.4 * Bm.hit));
  }
  // ---- shot 2: THE POP TICKS, THE SNAP SPARKS, THE FINISH SPARKLES ----
  if (id === 2) {
    const Cr = crewAt(id, t);
    (["c0", "c1", "c2"] as CrewWho[]).forEach((w, i) => {
      const f0 = 203 + 3 * i, k = f >= f0 && f < f0 + 8 ? 1 - (f - f0) / 8 : 0;
      if (k > 0.02 && Cr.pop[i] > 0.3) card(`crewpop|${i}|${q8(k)}|${Math.floor(f / 2) % 2}`, (p) => drawTicks(p.g, 256, 300, 150, 90, k, Math.floor(f / 2) % 2, -Math.PI * 0.9, -Math.PI * 0.1, 5), at(crewSoles(id, w), 0, 0.72 * CR_K, 0.15), 0.5);
    });
    for (let k = 0; k < PIECES.length; k++) {
      const d = f - PIECES[k];
      if (d >= 0 && d < 4) { const s = 1 - d / 4; card(`snap|${k}|${d}`, (p) => drawSparkle(p.g, 256, 256, 200, s), at(piecePt(k), 0.12, 0.08, 0.06), 0.11); }
    }
    if (f >= 244 && f < 253) {
      const k = (f - 244) / 9, s = Math.sin(k * Math.PI);
      card(`picfin|${Math.round(f)}`, (p) => { drawSparkle(p.g, 110, 150, 70, s); drawSparkle(p.g, 400, 110, 56, s * 0.9); drawSparkle(p.g, 360, 380, 64, s); drawSparkle(p.g, 140, 400, 46, s * 0.8); }, at(picPt(), 0, 0.05, 0.2), 1.1, 0.75);
    }
  }
  // ---- shot 3: THE ARRIVAL DINGS + THE PRESS TICKS ----
  if (id === 3) {
    const Cs = cansAt(t);
    CANS.forEach((c, i) => {
      const d = f - c.f1;
      if (d >= 0 && d < 8 && Cs[i]) { const k = 1 - d / 8; card(`ding|${i}|${d}`, (p) => drawTicks(p.g, 256, 330, 140, 90, k, Math.floor(f / 2) % 2, -Math.PI * 0.95, -Math.PI * 0.05, 6), at(canBodyAt(t, i), 0, CAN_R * 0.6, 0.05), 0.55); }
    });
    const d = f - 479;
    if (d >= 0 && d < 7) { const k = 1 - d / 7, P = playBodyAt(id, t).top; card(`press|${d}`, (p) => drawTicks(p.g, 256, 300, 130, 90, k, d % 2, -Math.PI * 0.95, -Math.PI * 0.05, 6), at(P, 0.04, 0.02, 0), 0.5); }
  }
  // ---- shot 4: THE SPINNER, THE "-0.1 s" BADGE, THE HIGH-FIVE STAR, THE POOF ----
  if (id === 4) {
    const Bu = bufferAt(id, t), E = endAt(id, t);
    if (Bu.spin > 0.01) card(`spin|${q8(Bu.spin)}|${Math.floor(Bu.ph * 8) % 8}`, (p) => drawSpinner(p.g, 256, 256, 150, Bu.ph, 1), spinPt(), SPIN_R * 2.8 * Bu.spin);
    if (f >= 578 && f < 586) { const k = (f - 578) / 8; card(`spinpoof|${q8(k)}`, (p) => drawPoof(p.g, 256, 256, 200, k), spinPt(), SPIN_R * 3.2); }
    if (Bu.watch > 0.01) {
      const wob = f >= 570 && f < 590 ? 0.06 * Math.sin((f - 570) * 0.9) : 0;
      card(`watch|${q8(Bu.watch)}|${Math.round(wob * 100)}`, (p) => drawWatchBadge(p.g, "-0.1 s", 256, 270, 200, 1), watchPt(), WATCH_R * 2.6 * Bu.watch, WATCH_R * 2.6 * Bu.watch, { rot: wob });
    }
    if (Bu.star > 0) {
      const s = Bu.star, big = Math.sin(Math.min(1, s * 2.2) * Math.PI * 0.5) * (1 - s * s);
      card(`hi5|${q8(s)}`, (p) => {
        drawTicks(p.g, 256, 256, 120 + 60 * s, 70, 1 - s, 0, -Math.PI, Math.PI, 9);
        drawStars(p.g, 256, 256, 150 + 60 * s, s * 3, 1 - s, 5);
        drawSparkle(p.g, 256, 256, 150 * big + 20, cl(1.4 - s * 1.4), PS_PAL.star);
      }, at(hifivePt(), 0, 0.02, 0.12), 0.42);
    }
    if (E.poof > 0.01 && E.poof < 0.999) {
      const P = signAt(id, 652 / FPS);
      if (P) card(`poofsign|${q8(E.poof)}`, (p) => drawPoof(p.g, 256, 256, 220, E.poof), at(P, 0, 0, 0.05), 0.5);
    }
  }
  void cam;
  return out;
};
