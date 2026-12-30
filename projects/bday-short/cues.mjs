// node out/bday/cues.mjs [out.json]: beats, events + per-frame tables of "Two people are fighting over one cake" for the sound (read LIVE from the picture's story.ts). Copy: projects/bday-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/bday";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// every slide of the cake: the frame it starts, the frame it arrives, where to (-1 = toward BEAN, left .. +1 = toward the lady, right, 0 = the middle)
const slides = [[B.slideL1, 6, -1], [B.slideR1, 6, 1], [B.tremble, 6, 0], ...B.slide14.map((f, i) => [f, 7, i % 2 ? 1 : -1]), ...B.slide15.map((f, i) => [f, 5, i % 2 ? 1 : -1]), [B.stop - 1, 5, 0]].map(([f, d, to]) => ({ f, lands: f + d, to }));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS, slides,
  hook: sh(1, { stare: [0, 22], cakeTrembles: [B.tremble, 23], WALLFALLS: B.wallFalls, WALLDOWN: B.wallDown, rowsPopUp: [32, 35], bothJump: [B.wallDown, B.wallDown + 8], CROWDHOPS: [B.crowdHops + 2, B.crowdHops + 14], textPulse: S.HOOK_PULSE, textOut: S.HOOK_OUT }),
  fifty: sh(2, { pairsHop: B.pairHops, METER: B.meter, meterSwings: [70, 77, 81, 84], allLookAtTwo: B.theTwo }),
  boards: sh(3, { boardsFall: [92, B.boards], BOARDS: B.boards, turnToEachOther: B.turnTo, glare: 112 }),
  hill: sh(4, { FLYBACK: [B.flyBack, 146], monthsHop: S.DAYS12.map((n, i) => ({ f: R(B.waveA + 1.5 * Math.floor(i / 3) + 0.8 * (i % 3)), days: n })), monthsHop2: [B.waveB, B.waveB + 14], bothHop: B.waveA + 1 }),
  doors: sh(5, { counterRuns: [167, 186], ducks: B.duck5, doorsShut: [B.duck5 + 1, B.duck5 + 4], doorsOpen: [B.up5 - 3, B.up5], popUp: B.up5 + 3, DAYS: B.days, missEachOther: B.look5 }),
  how: sh(6, { HOW: B.how, allTilt: [B.tilt, B.tilt + 6], blinks: B.blinks }),
  compare: sh(7, { headWaves: B.turns, waveLength: 9 }),
  trio: sh(8, { framesPop: B.trio, allGrin: B.allGrin }),
  hall: sh(9, { framesPop: B.frames9, counterRuns: [327, 335] }),
  pairs: sh(10, { rowsSlideIn: Array.from({ length: 11 }, (_, i) => R(B.rows10 - 3 + 1.35 * i + 7)), counterRuns: [B.rows10, B.pairs - 2], PAIRS: B.pairs, wallWave: [B.blockHop, B.blockHop + 17] }),
  seventy: sh(11, { rowsPopUp: Array.from({ length: 7 }, (_, i) => R(B.rows11 + 3.1 * i)), SEVENTY: B.seventy, crowdWave: [B.wave11, B.wave11 + 14] }),
  level: sh(12, { rises: [B.level + 2, B.hit], counterSinks: [459, 462], PERCENT: B.hit, cakeSquashed: [B.hit - 2, B.hit + 1], beamBends: [B.hit - 1, B.hit + 1], cakeSighs: B.settle }),
  school: sh(13, { DIVE: [B.dive, 511] }), nose: sh(14, { slides: B.slide14 }), close: sh(15, { slides: B.slide15, CAKE: B.stop, looks: [571, 575] }),
  laugh: sh(16, { nervous: [B.nervous, B.split], SPLIT: B.split, peace: B.peace, thirdRises: [B.third, B.thirdUp], THIRD: B.thirdUp, bothLook: B.gulp, thirdSinks: [B.sink, B.snap], SNAP: B.snap, glare: B.glare, bubble: B.bubble, bubbleOff: B.bubbleOff, textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), cakeX: per(S.cakeX), split: per((f) => S.cakeAt(f)?.split), cakeSq: per((f) => S.cakeAt(f)?.sq), wall: per((f) => Math.min(5, S.wallAt(f))), crowd: F.map((f) => S.crowdAt(f).length), headTurn: per((f) => (S.shotAt(f).id === 7 ? S.headTurn(f, 0) : 0)), count: per(S.countAt), pct: per((f) => (S.shotAt(f).id === 12 ? S.pctAt(f) : 0)), level: per((f) => (S.shotAt(f).id === 12 ? S.levelAt(f) : 0)), beam: per((f) => (S.shotAt(f).id === 12 ? S.beamAt(f) : 0)), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), ladyHop: per((f) => S.poseAt("lady", f / S.FPS).hop), camW: per((f) => S.picW(S.shotAt(f).id, f)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
