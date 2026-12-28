// node out/shock/cues.mjs [out.json]: beats, events + per-frame tables of "You shocked the door" for the sound (read LIVE from the picture's story.ts). Copy: projects/shock-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/shock";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b;
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  // boardings of the charges: the frame each one LANDS on hat / shoulder (it hops 11 frames before)
  boards: S.BOARD.map((f, i) => ({ f, i, on: S.SLOTS[i].on })), boardsVisible: S.BOARD.filter((f) => [5, 8, 9].includes(S.shotAt(f).id)),
  hook: sh(1, { beanBeams: 0, catLooksUp: 11, doorLooksDown: 17, leansIn: [21, 36], ZAP: B.zap, starPeak: B.zapPeak, hairStandsUp: B.zap + 2, starShrinks: [B.zapFades, end(1)], textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT }),
  glare: sh(2, { glare: B.glare, doorWhistles: B.whistle, doorPeeks: B.doorLooks, browsSmoke: [cut(2), end(2)] }),
  wrong: sh(3, { WRONG: B.wrong, bigStarBehindHim: [cut(3), end(3)] }),
  truth: sh(4, { cameraWhips: B.whip, arrowSwings: [B.flip - 2, B.flip + 9], DOORHIT: B.doorHit, browsFall: B.browsFall }),
  walk: sh(5, { steps: B.steps, firstRiderLands: S.BOARD[0] }),
  tuft: sh(6, { SHOESTOMP: B.stomp, STEAL: B.steal }),
  ride: sh(7, { tramRolls: [cut(7), end(7)], hop: B.rideHop, HOPLANDS: B.rideHop + 8 }),
  pile: sh(8, { ridersLand: S.BOARD.filter((f) => f >= cut(8) && f < end(8)) }),
  volt: sh(9, { countsUp: [cut(9), B.tenK], TENTHOUSAND: B.tenK, ridersLand: S.BOARD.filter((f) => f >= cut(9) && f < end(9)) }),
  drop: sh(10, { shadesOn: 354, SIGNDROPS: B.holiday, hopsAway: [B.dropOff, end(10)], hops: F.filter((f) => f >= B.dropOff && f < end(10) && Math.floor((f - B.dropOff) / 6.5) > Math.floor((f - 1 - B.dropOff) / 6.5)) }),
  win: sh(11, { blocksFall: B.blocks, BLOCKSLAND: B.blocks.map((f) => f + 5), chargesSneak: B.sneak }),
  glass: sh(12, { SQUASH: [421, 424, 427, 429], ladder: B.squash }),
  meet: sh(13, { doorWorries: cut(13), stops: 466 }),
  metal: sh(14, { METAL: B.metal, EYESLIGHTUP: B.eyes }),
  leap: sh(15, { crouch: [B.crouch, B.jump], JUMP: B.jump, inTheAir: [B.jump, B.once], ONCE: B.once, starPeak: B.once + 3 }),
  sorry: sh(16, { sorry: B.sorry, friends: 546, MEAN: B.mean }),
  town: sh(17, { cloudGrows: [582, 592], THUNDER: B.thunder, sparkAtChimney: B.thunder + 2, spark2: B.spark + 2 }),
  mat: sh(18, { doorSeesHim: cut(18), MATUP: [B.matUp, B.matTop], stops: 631, bubble: B.bubble }),
  loop: sh(19, { home: B.home, hopIn: [cut(19), cut(19) + 9], textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), volts: per((f) => (S.shotAt(f).id === 9 ? S.voltAt(f) : 0)), arrow: per((f) => (S.shotAt(f).id === 4 ? S.flipAt(f) : 0)), sign: per((f) => 1 - S.signAt(f)), ride: per(S.rideAt), cloud: per(S.cloudAt), doorMat: per((f) => S.doorAt(f)?.mat), doorSquash: per((f) => S.doorAt(f)?.sq), catFluff: per((f) => S.catAt(f)?.fl), catHop: per((f) => S.catAt(f)?.hop), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), hair: per((f) => S.poseAt("bean", f / S.FPS).zap), star: per((f) => Math.max(0, ...S.starsAt(f).map((q) => q.r))) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
