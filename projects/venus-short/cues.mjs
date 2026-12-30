// node out/venus/cues.mjs [out.json]: beats, events + per-frame tables of "Venus" for the sound (read LIVE from the picture's story.ts). Copy: projects/venus-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/venus";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// x = metres from the middle of the picture (+-0.6 is the edge). MONDAY = the big slow blue-violet block, TUESDAY = the small orange one. steps = TUESDAY's quick feet.
const trots = [[234, B.tueHere], [404, 420]].flatMap(([a, b]) => { const q = []; for (let f = a; f < b; f += 5) q.push(f); return q; });
const mon = (k, fn) => per((f) => { const m = S.monsAt(f).filter((q) => q.k === k).pop(); return m ? fn(m, f) : 0; }), X = (m, f) => m.p[0] - S.PL[S.shotAt(f).place][0];
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS, trots,
  hook: sh(1, { frozenFace: [0, 20], shadowCreepsIn: [0, 33], eyeTwitch: B.twitch, tuesdayLooksUp: B.tueSees, TUESDAYSLIDESOUT: [B.tueOut, B.tueGone], beanLooksUp: 28 }),
  land: sh(2, { falls: [cut(2), B.land], MONDAYLANDS: B.land, hatHops: [B.land, B.land + 10], eyesSlideToBean: [B.eyes0, 56], slowBlink: B.blink0, textOut: S.HOOK_OUT }),
  count: sh(3, { COUNTERRUNS: [B.count0, B.count1], beardGrows: [70, 90], DAY117: B.count1, smug: 81 }),
  space: sh(4, { satelliteWhizzes: [96, 105.5, 115, 124.5], windUp: [B.spinTry - 4, B.notch], NOTCH: B.notch, relief: [B.notch, 131] }),
  space2: sh(5, { YAWN: [B.yawn, B.mask - 1], satelliteFallsAsleep: [146, 153], MASKDROPS: B.mask, maskLands: B.mask + 3 }),
  race: sh(6, { engine: [cut(6), end(6)], stoneOvertakes: [B.stone0, B.stone1], monBlinks: [176, 200] }),
  bus: sh(7, { nightPasses: [B.nightIn, B.nightBack], beanTurnsHead: 216, MONDAYLOOKSATHIM: B.mateLooks, slowBlink: 225 }),
  back: sh(8, { tuesdayTrotsIn: [B.tueIn, B.tueHere], worldStops: B.stop, WORLDREVERSES: B.rev, arrowFlips: B.rev, tuesdayCarriedOut: [B.rev, 266], hatLifts: [B.rev, B.rev + 14], monArrives: [B.monIn, B.monHere], MONDAYHERE: B.monHere }),
  dawn: sh(9, { sunPeeks: B.peek, sunRises: [B.rise, B.rise + 9], sunClearsThroat: B.ahem, crowdTurnsInAWave: [B.west - 1, B.west + 3, B.west + 7], WESTLIGHTSUP: B.west }),
  year: sh(10, { VENUSGOESROUND: [B.go, B.round], boardDrops: B.yearBoard, ROUNDDONE: B.round }),
  days: sh(11, { DAYONE: B.day1 + 1, DAYTWO: B.day2 + 1, STAMP: B.stamp, tuesdayTrotsIn: [404, 414], beanLooksAtLens: B.toLens }),
  first: sh(12, { beanBounces: [429, 437, 446, 454], tuesdayHops: [427, 435, B.hope + 5, 452, 460], squareTrembles: [445, B.flip1], FLIPS: [B.flip1 - 4, B.flip1 + 4], MONDAYREVEALED: B.flip1 + 3, TUESDAYSLIDESOUT: [B.tueOut2, B.tueOut2 + 9], monBlinks: 480 }),
  second: sh(13, { stillness: [cut(13), B.look2], eyesWander: B.look2, squareTrembles: [506, end(13)], CORNERCURLS: [B.curl, B.curl + 7], monEyeBehind: B.curl + 4, NO: B.no, monBlinks: 536 }),
  twice: sh(14, { FLIPS: [B.flip2 - 4, B.flip2 + 4], MONDAYREVEALED: B.flip2 + 3, crowdSinks: [B.sink, B.sink + 12], matesLookAtEachOther: B.mates, blinks: [584, 586] }),
  laugh: sh(15, { bubble: [B.bubble, B.bubbleOff], tuesdayHopsIn: [B.hopIn - 4, B.hopIn + 5], TURNSROUND: [B.turn0, B.turn1], backSaysMonday: B.turn1, SLOWWINK: [B.wink, B.winkEnd], MONDAYHOPSUP: B.jump, turnsFrontAgain: [B.back, B.back + 4], textBack: S.HOOK_BACK, landsAfterLoop: B.land, end: S.TOTAL }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), run: per(S.runAt), flash: per(S.flashAt), mood: per((f) => S.moodAt(f)[0]), dayNumber: per(S.DAY1_N), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), hatY: per((f) => S.poseAt("bean", f / S.FPS).hatY),
    monday: mon("mon", () => 1), mondayX: mon("mon", X), mondayY: mon("mon", (m) => m.p[1]), tuesday: mon("tue", () => 1), tuesdayX: mon("tue", X), tuesdayY: mon("tue", (m) => m.p[1]), venusX: per((f) => { const v = S.venusAt(f); return v ? v.p[0] - S.PL[S.shotAt(f).place][0] : 0; }), satelliteX: per((f) => { const v = S.satAt(f); return v ? v.p[0] - S.PL[S.shotAt(f).place][0] : 0; }), stoneX: per((f) => { const v = S.stoneAt(f); return v ? v.p[0] - S.PL[S.shotAt(f).place][0] : 0; }) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
