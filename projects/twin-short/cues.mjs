// node out/twin/cues.mjs [out.json]: beats, events + per-frame tables of "Mirrors do NOT flip left and right" for the sound (read LIVE from the picture's story.ts). Copy: projects/twin-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/twin";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b;
const sh = (n, o) => ({ shown: cut(n), to: end(n), ...o }), pose = (w, k) => per((f) => { const o = S.poseAt(w, f / S.FPS); return o.on ? k(o) : 0; }), bd = (sd) => per((f) => S.boardsAt(f).find((b) => b.sd === sd)?.up);
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { beanPuffsUp: B.puff, hatPops: B.hatPop, hatLands: B.hatLands, boardsTurnOver1: [B.flipL, B.flipL + 6], CLACK1: B.flipL + 3, boardsTurnBack: [B.flipR, B.flipR + 6], CLACK2: B.flipR + 3, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT }),
  dont: sh(2, { eyesSide: B.eyesSide, eyesUp: B.eyesUp, boardsWobble: [74, B.fall], LEFTFALLS: B.fall + 5, RIGHTFALLS: B.fall + 8, DEADSTOP: B.stare }),
  lean: sh(3, { leanStarts: 112, LEAN: 121, coloursGlow: [119, end(3)], leanMore: B.leanMore }),
  same: sh(4, { allLean: [155, 165], SAME: B.same, ANTLERCLONK: B.clonk }),
  up: sh(5, { LOOKUP: B.up1, paintedMooseLooksDown: B.mooseLooks, paintedMooseBlinks: B.mooseBlinks, UPAGAIN: B.up2 }),
  what: sh(6, { shrug: B.shrug, whipsRound: B.whip, FLIP: B.catch }),
  swing: sh(7, { cameraSwings: [B.swing, B.swingEnd], wallFliesUp: [B.swing, B.swing + 9], pelmetDrops: [B.swing, B.swing + 8], FRONT: B.front, BACK: B.back, glassShines: [290, 303] }),
  inout: sh(8, { inSlidesIn: B.inArrow - 6, IN: B.inArrow, cameraGlidesToTheOtherSide: [330, 341], outSlidesIn: B.outArrow - 6, OUT: B.outArrow }),
  brain: sh(9, { brainHops: 361, cameraPullsBack: [376, 389], cardboardLeaves: B.walks, steps: B.steps.map((f) => f + 6) }),
  around: sh(10, { cardboardTurns: B.turns, FACESYOU: B.faces, xFalls: B.xDrops - 5, XDROPS: B.xDrops, brainSags: B.brainSags }),
  backwards: sh(11, { beanSquints: 472, wrongOneThrownOut: [B.thrown - 4, B.thrown + 7], THROWN: B.thrown, twinPopsUp: B.twinPops, twinLands: B.twinLands }),
  insideout: sh(12, { beanPuffs: 512, picturePushedIn: B.push, glassBulges: [B.push, B.out], POPOUT: B.out, jellyWobble: [B.out, end(12)], twinLandsInsideOut: B.lands, offended: B.offended }),
  laugh: sh(13, { mooseTwinInsideOut: cut(13), mooseSees: B.mooseSees }),
  loop: sh(14, { twinShimmies: B.shimmy, RIGHTAGAIN: B.right, boardsUp: B.boardsUp, bubbleGone: B.bubbleOff, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), cameraYaw: per(S.yawAt), width: per(S.widthAt), boardL: bd(-1), boardR: bd(1), boardSpin: per((f) => S.boardsAt(f)[0]?.spin), arrowIn: per((f) => S.arrowsAt(f)[0]), arrowOut: per((f) => S.arrowsAt(f)[1]), glassBulge: per((f) => S.sheetAt(f).b), glassShine: per((f) => S.sheetAt(f).shine), brainHop: per((f) => S.brainAt(f)?.hop), cardHop: per((f) => S.walkAt(f)?.hop), xDy: per((f) => S.xAt(f)?.dy), wrongY: per((f) => S.wrongAt(f)?.p[1]), beanLean: pose("bean", (q) => q.lean), beanHop: pose("bean", (q) => q.hop), beanSquash: pose("bean", (q) => q.sq), beanHat: pose("bean", (q) => q.hatY), twinHop: pose("twin", (q) => q.hop), twinHat: pose("twin", (q) => q.hatY) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
