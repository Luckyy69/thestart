// node out/honey/cues.mjs [out.json]: beats, events + per-frame tables of "The 3000-year-old honey" for the sound (read LIVE from the picture's story.ts). Copy: projects/honey-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/honey";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// pan: -1 left .. 1 right edge of the picture
const pan = (p, f) => (p ? (p[0] - S.PL[S.shotAt(f).place][0]) / (S.SETW[S.shotAt(f).place] / 2) : 0);
const days = S.BEAT.days, tiles = Array.from({ length: 12 }, (_, i) => R(B.work0 + ((B.work1 - B.work0) * (i + 1)) / 12));
const falls = S.FALL.map((f, i) => ({ f: R(f), bee: i, pan: R(S.TRIB[i][0] * 2 - 1) })).sort((a, b) => a.f - b.f);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { jarEyesOpen: 0, DUSTSLIDES: [B.dustOff, B.dustOff + 11], JERKBACK: B.jerk, beanLands: B.jerk + 8, dustFalls: [8, 12], jarBlinks: 11, AHEM: [B.ahem1, B.ahem1 + 7], looksForToast: B.look1, textOut: S.HOOK_OUT }),
  years: sh(2, { counterRuns: [B.count0, B.count1], daysPass: days, YEARS3000: B.full, eyesPop: 60, puffs: [31, 58] }),
  eat: sh(3, { BREADBOARD: B.bread, platePushed: B.plate0, PLATESTOPS: B.plate, beanHops: [B.plate + 1, B.plate + 9], jarHops: 89 }),
  bad: sh(4, { yawns: B.poof.map((q) => q - 8), FOODTODUST: B.poof, pans: [-0.6, 0, 0.6], SHINE: B.shine, boardSlidesInFromRight: [B.never - 6, B.never], BESTBEFORENEVER: B.never, AHEM: [B.ahem4, B.ahem4 + 7], looksForToast: B.ahem4 + 5 }),
  desert: sh(5, { germsMarchIn: [cut(5), 160], boardSlidesInFromRight: [B.water - 7, B.water], WATER0: B.water, FLEX: [B.flex, 181, 188], GERMSDROOP: B.droop }),
  gym: sh(6, { PUMPUP: [B.pump, B.pop], trembles: [B.pump + 4, B.shrink + 4], sideGermsGiveUp: [219, 228], sideGermsWalkOff: [226, 254], DEFLATE: B.pop, SIGNTURNSOVER: [B.closed - 3, B.closed + 3], GYMCLOSED: B.closed, blink: 242, WALKSOFF: [B.leave, end(6)] }),
  day1: sh(7, { DASHESIN: [cut(7), 263], DAY1: 266, JUMPS: B.salute, lands: B.salute + 9, wingsBuzz: [cut(7), end(7)] }),
  tank: sh(8, { tileFalls: [B.little - 7, B.little + 2], TINYTILE: B.little + 2, beams: B.little + 3, LOOKSUPATFULL: B.empty, tile2: B.tile2 + 2, wingsBuzz: [cut(8), end(8)] }),
  life: sh(9, { MORNING: cut(9), NOON: first((f) => S.l1(f, [[325, 0], [B.stop, 1]]) > 0.4, 325), EVENING: first((f) => S.l1(f, [[325, 0], [B.stop, 1]]) > 0.84, 325), STOP: B.stop, boardSlidesInFromRight: [B.retired - 5, B.retired], RETIRED: B.retired, slowBlink: 352 }),
  spoon: sh(10, { tileSinks: [B.drop0, B.tip], TIP: B.tip, boardSlidesInFromRight: [B.life1 - 6, B.life1], LIFE1: B.life1, proudBlink: 392, WOBBLES: [B.wobble, 411] }),
  toast: sh(11, { lidsUp: 422, SUNONHONEY: [B.sun11 - 2, B.sun11 + 7], TOASTHOPS: B.toast + 1, lands: B.toast + 10, blissfulEyes: 452 }),
  tiles: sh(12, { TILES: tiles, smileGoes: [470, 478] }),
  twelve: sh(13, { ROWSRISE: [0, 1, 2].map((r) => R(B.rise + 3 + r * 2.5)), boardSlidesInFromRight: [B.board12 - 6, B.board12], LIVES12: B.board12, beesHop: [B.hop12, B.hop12 + 13] }),
  said: sh(14, { CAUGHT: B.caught, boardSlidesInFromRight: [B.said - 6, B.said], TOOSWEET: B.said, GULP: B.gulp, blinks: [533, 548] }),
  sweet: sh(15, { silence: [cut(15), end(15)], SMILESDROP: falls, ALLSTARE: R(B.fall1 + 3), BOARDASKEW: [B.askew, B.askew + 7], leadLeansIn: [B.fall1 - 1, B.fall1 + 5] }),
  laugh: { shown: cut(16), to: S.TOTAL, boardPushedIn: [cut(16), B.review], REVIEWS: B.review, toastSlidesBack: [B.sorry0, B.sorry1], bubble: [B.bubble, B.bubbleOff], backInPantry: cut(17), LIDSCLOSE: B.lids, leansIn: [B.lean, B.open], EYESOPEN: B.open, textBack: S.HOOK_BACK, end: S.TOTAL },
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), years: per((f) => (S.shotAt(f).id === 2 ? S.yearsAt(f) : 0)), day: per((f) => (S.shotAt(f).id === 2 ? S.dayAt(f) : 0)), flash: per(S.flashAt), jar: per((f) => (S.jarAt(f) ? 1 : 0)), jarLid: per((f) => S.jarAt(f)?.lL), bees: F.map((f) => S.beesAt(f).length), beeX: per((f) => pan(S.beesAt(f).slice(-1)[0]?.p, f)), germs: F.map((f) => S.germsAt(f).length), germX: per((f) => pan(S.germsAt(f).slice(-1)[0]?.p, f)), muscles: per((f) => S.germsAt(f).slice(-1)[0]?.mus), toastX: per((f) => pan(S.toastAt(f)?.p, f)), tilesLit: per((f) => S.toastAt(f)?.n), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), hatY: per((f) => S.poseAt("bean", f / S.FPS).hatY) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
