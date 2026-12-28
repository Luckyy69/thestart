// node out/snow/cues.mjs [out.json]: beats, events + per-frame tables of "Snow EATS sound" for the sound (read LIVE from the picture's story.ts). Copy: projects/snow-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/snow";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// every shutter: the frame it bangs shut, where (-1 left .. 1 right; row 0 = low), and if it is in the picture
const shutters = []; for (let j = 0; j <= 6; j++) for (let i = -2; i <= 2; i++) shutters.push({ f: R(Math.min(B.slamEnd, S.shutF(i, j))), pan: i / 2, row: j }); shutters.sort((a, b) => a.f - b.f);
const lamps = []; for (let j = 0; j <= 6; j++) for (let i = -2; i <= 2; i++) lamps.push({ f: R(S.lampOn(i, j)), pan: i / 2, row: j }); lamps.sort((a, b) => a.f - b.f);
const noise = (key) => ({ from: first((f) => S.blocksAt(f).some((b) => b.key === key)), to: last((f) => S.blocksAt(f).some((b) => b.key === key)) });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { callStarts: "657 of the round before = -3", marmotCalls: [-3, 9], heyRises: [0, 6], heyFalls: [10, B.plop1], PLOP: B.plop1, textOut: S.HOOK_OUT }),
  world: sh(2, { carInhales: cut(2), HONK: B.honk, bellSwings: 36, DING: B.ding, honkSinks: B.honkIn, dingSinks: B.dingIn }),
  silent: sh(3, { smallHEY: B.try3, sinks: B.drop3, SILENT: B.silent, flakeFalls: [62, B.flake], FLAKELANDS: B.flake }),
  reveal: sh(4, { peeks: B.peek, EYESOPEN: B.eyes, bothJump: [B.eyes, B.eyes + 9], blink: 98 }),
  gulp: sh(5, { boomRollsIn: cut(5), ROOFHIT: B.roof, dives: 112, GULP: B.gulp, coverWaves: [B.gulp, B.gulp + 20], blissfulSmile: B.burp }),
  dive: sh(6, { cameraDives: [B.dive, end(6)] }),
  hall: sh(7, { boardDrops: [165, B.air], BOARDLANDS: B.air, airGrins: 178 }),
  grid: sh(8, { cameraPullsBack: [196, 208], lamps, HOLES: B.holes }),
  board: sh(9, { LANDS: B.land9, HONKPUMPS: B.pumps, crouch: B.crouch9, JUMPS: B.jump9 }),
  shaft: sh(10, { falls: [cut(10), B.cushion], floorsPass: F.filter((f) => f > cut(10) && f <= B.cushion && Math.floor(S.shaftY(f) / 0.62) !== Math.floor(S.shaftY(f - 1) / 0.62)), CUSHION: B.cushion }),
  lost: sh(11, { goesRight: [277, 283], turnsBack: [283, 287], LOST: B.lost, looksBothWays: [287, 292], goesLeft: [292, 296], tinyAgain: [296, 301] }),
  dorm: sh(12, { eyesClose: B.sleep, pullsBack: [317, 329], OUT: B.out, blinksOnce: 331, breathing: "14.5 frames in, 14.5 out" }),
  melt: sh(13, { sunRises: [cut(13), 356], coverShines: [350, end(13)], worried: 361 }),
  freeze: sh(14, { MELTS: B.melts, nightFalls: [383, 390], iceRunsAcross: [B.freeze, 397], STIFF: B.stiff, shiver: [391, end(14)] }),
  slam: sh(15, { shutters, SLAMROW: [B.slam, B.slam + 5], lastOne: B.slamEnd }),
  gate: sh(16, { panelRushesIn: [cut(16), B.shut], GATESHUT: B.shut }),
  wall: sh(17, { slides: [B.slide, B.slideStop], TINK: B.tink }),
  bounce: sh(18, { calls: B.calls, coverHits: [503, 507, 509, 512, 513, 514], roofHits: [508, 512, 514] }),
  back: sh(19, { pileLands: B.hits, BACK: B.hits[3], capFlies: B.capOff, CAPLANDS: B.capOn }),
  tuck: sh(20, { coverSlides: [B.tuck, B.tucked], TUCKED: B.tucked, wiggle: [B.wiggle, end(20)] }),
  full: sh(21, { swells: [B.swell, B.swollen], EYESOPEN: B.swollen, FULL: B.full, nods: B.nods }),
  laugh: sh(22, { tinyHEY: B.slip, JOY: [B.joy, B.eaten], joyHops: [637, 641.6], EATEN: B.eaten, bubble: B.bubble, textBack: S.HOOK_BACK, inhales: [650, B.callHook], nextCall: B.callHook, end: B.endF }),
  noises: Object.fromEntries(["hey", "honk2", "ding2", "hey3", "boom", "honk9", "honk10", "lost", "tink", "b1", "b2", "b3", "b4", "b5", "tiny"].map((k) => [k, noise(k)])),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), night: per(S.nightAt), sun: per(S.sunAt), bell: per(S.bellAt), gate: per(S.gateAt), board: per(S.boardAt), tuck: per(S.tuckX), coverH: per((f) => S.snowAt(f)?.h), ice: per((f) => S.snowAt(f)?.ice), marHop: per((f) => S.marAt(f)?.hop), marSq: per((f) => S.marAt(f)?.sq), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), noises: F.map((f) => S.blocksAt(f).length) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
