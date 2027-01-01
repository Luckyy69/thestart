// node out/sloth/cues.mjs [out.json]: beats, events + per-frame tables of "Sloth beats dolphin" for the sound (read LIVE from the picture's story.ts). Copy: projects/sloth-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/sloth";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// the bench: every landing of its hops (5 frames each, pan -1 left .. 1 right)
const benchHops = []; for (let f = B.bench; f < end(10); f += 5) { const q = S.benchAt(f); if (q && q[0] < 1.6) benchHops.push({ f, pan: R(Math.max(-1, Math.min(1, q[0] / 1.03))) }); }
// every new colour that runs through the squares of his face
const patches = []; for (let f = 1; f < 137; f++) { const a = S.dolphinAt(f - 1), b = S.dolphinAt(f); if (a && b && S.shotAt(f).id === S.shotAt(f - 1).id && Math.floor(b.patch) > Math.floor(a.patch)) patches.push(f); }
// the speed lamps that go out one by one
const lampsOut = []; for (let f = cut(7); f < end(7); f++) if (S.lampsAt(f) < S.lampsAt(f - 1)) lampsOut.push({ f, left: S.lampsAt(f) });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { fishSwimIn: [B.fishCome, B.fishStop + 4], BANDPOPS: B.bandPop, slothSlowBlink: [B.blink0 - 5, B.blink0 + 9], fishHop: [B.fishHop, B.fishHop + 3, B.fishHop + 6], slothSlowLook: [B.sideEye, B.sideEye + 9], eyeTwitch: 2, textOut: S.HOOK_OUT, trembles: [0, end(1)] }),
  close: sh(2, { SCOREBOARD: B.score, blink: 77, trembles: [cut(2), end(2)] }), patches,
  clock: sh(3, { clockRuns: [B.clock0, B.clock10], TEN: B.clock10, crouch: B.crouch, SHOOTSUP: B.shoot, leafFlaps: B.shoot }),
  raft: sh(4, { BURST: B.burst + 1, peak: B.peak, LANDS: B.landed, splashOnBean: B.landed + 1, hatJumps: [B.landed, B.landed + 10], PHEW: B.relief, hopBean: [B.landed, B.landed + 7] }),
  forty: sh(5, { clockRolls: [B.roll0, B.forty], DOORMAT: B.mat, WINDOWS: B.windows, FORTY: B.forty, MAILBOX: B.mailbox, evening: 173, night: 179, morning: 187 }),
  heart: { shown: cut(6), to: end(8), BEATS: S.HEARTS.filter((h) => h >= cut(6) && h < end(8)), everyFrames: { fast: 8, slow: 24 }, brake: B.brake, lampsOut, THIRD: B.third + 1, nod: B.nod },
  swim: sh(9, { leavesRushPast: [305, 328], waterSign: [321, 339], glide: [cut(9), end(9)], THREEX: B.three, blink: 326, kidHops: [314, end(9)] }),
  land: sh(10, { sceneryRuns: [cut(10), B.stop], STOPDEAD: B.stop, shadowSlidesAhead: [B.stop, B.stop + 12], benchHops, slowBlink: 378 }),
  lunch: { shown: cut(11), to: end(13), DAY1: B.day1, hops: B.lunchHop.map((f) => f + 3), nightFalls: [B.dusk1 - 4, B.dusk1 + 6], DAY10: B.day10, night2: [431, 440], countsTo30: [446, B.day30], DAY30: B.day30, pictureSwings: B.picture },
  prize: sh(14, { confetti: [cut(14), B.heads], cupGlints: [B.cupGlint, B.cupGlint + 12], beanHops: [475, 483], HEADSDOWN: B.heads, DIVE: [B.dive0, B.dive1], throughTheSurface: first((f) => S.camAt(14, f).look[1] < S.SURF, cut(14), end(14)), SILENCE: B.dive1 }),
  todo: sh(15, { boardSwimsIn: [B.todo0, B.todo + 6], eyesWander: [524, 547], FORGOT: B.todo }),
  up: sh(16, { boardSlidesIn: [B.todo2 - 2, B.todo2 + 4], eyesCreepUp: [B.todo2, B.up], EYESARRIVE: B.up, smileAgain: 571 }),
  laugh: { shown: cut(17), to: end(19), bubble: B.bubble, RISES: [B.rise0, B.rise1], FANFARE: [cut(18), end(18)], beanHops: [589, 597], SINKS: [B.sink0, B.sink1], fishCarryHouseAway: [cut(19), 609], eyeTwitch: 609, textBack: S.HOOK_BACK, end: B.endF },
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), run: per(S.runAt), clock: per((f) => S.clockAt(f)), drum: per((f) => (S.heartAt(f) ? S.drumAt(f) : 0)), lamps: per(S.lampsAt), patch: per((f) => S.dolphinAt(f)?.patch), dolphinX: per((f) => { const d = S.dolphinAt(f); return d ? d.p[0] - S.PL[S.shotAt(f).place][0] : 0; }), dolphinY: per((f) => S.dolphinAt(f)?.p[1]), puff: per((f) => S.dolphinAt(f)?.puff), slothLid: per((f) => S.slothAt(f)?.lid), slothY: per((f) => S.slothAt(f)?.p[1]), fish: F.map((f) => S.fishAt(f).length), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), camY: per((f) => S.camAt(S.shotAt(f).id, f).look[1]) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
