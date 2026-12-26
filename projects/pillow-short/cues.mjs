// node out/pillow/cues.mjs [out.json]: beats, events + per-frame tables of "The cold side of the pillow" for the sound (read LIVE from the picture's story.ts; the few plain numbers are frames of small acting beats typed after the picture). Copy: projects/pillow-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/pillow";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, place = (f) => S.shotAt(f).place, cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, same = (f) => f > 0 && id(f) === id(f - 1);
const only = (n, fn) => per((f) => (n.includes(id(f)) ? fn(f) : 0)), speed = (fn) => per((f) => (same(f) ? fn(f) - fn(f - 1) : 0)), turn = (f) => (["bed"].includes(place(f)) ? S.flipAt(f).a : 0), up = (f) => (place(f) === "bed" ? S.flipAt(f).U : 0);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  // THE HOOK: frame 0 is in the middle of the flight (the pillow launched itself at the end of the film); the whole world turns over; BOOM
  hook: { alreadyFlying: 0, beanLooks: [6, 16], worldOnItsEdge: B.edge0, coldFaceArrives: first((f) => S.flipAt(f).a > -0.5, 1, end(1)), braces: 38, BOOM: B.BOOM, frostRing: B.BOOM, beanMelts: B.melt, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  cold: { shown: cut(2), glassesUp: [B.lift, B.lift + 4] },
  snow: { shown: cut(3), hotFalls: [cut(3), B.hotLands], PLOP: B.hotLands, yakHops: [B.hotLands, B.hotLands + 6], hotSighs: B.hotSighs, sign: "BREAK 5 SEC" },
  float: { shown: cut(4), bedLifts: [B.lifts, 114], aurora: [cut(4), 115], beanOpensEyes: 124, wonders: 125, so_good: B.good },
  weird: { shown: cut(5), LIGHTOUT: B.lampOut, glassesSlip: 165, coldGasps: B.lampOut, camDives: [B.dive, end(5)] },
  control: { shown: cut(6), foxNodsOff: [cut(6), 209], foxStartles: 209, stepsDown: B.steps.map((f, i) => ({ f, rowsLeft: [7, 6, 5, 4, 2][i] })), DOWN: B.down, beanAsleepOnScreen: B.down, foxSmiles: 256 },
  heater: { shown: cut(8), beanLooksUp: 284, heaterPops: [B.heater, B.heater + 7], ON: B.heaterOn, dialTurns: [299, 306], coldPeeksOverGlasses: 299, coldSweats: 312 },
  night: { shown: cut(9), timeLapse: [cut(9), end(9)], beanRollsHead: [324, 331, 338, 345], morning: [cut(10), 379] },
  exhausted: { shown: cut(10), glassesMist: [356, 364], warmer: B.pink, GLASSESFALL: B.glassesOff, SWEATBAND: B.bandOn, towel: 390, hotStares: B.hotStares },
  giantFlip: { shown: cut(11), beanOpensEyes: B.so + 1, look: 407, crouch: [B.crouch, B.flip], LAUNCH: B.flip, halfTurns: B.turns, worldTurns: [421, 426, 432, 438], LAND: B.land },
  fox: { shown: cut(12), wakes: B.foxWakes, inTheAir: [449, 457], lands: 457, looks: [452, 458, 465], idea: 470, close: cut(13), joyHop: [482, 490], crouches: 492, LEAP: B.leap, BEDTIME: B.bedtime, foxLands: 513, rowsOff: B.rows, foxNodsOff: 515 },
  yak: { shown: cut(14), nods: B.yakNods },
  raft: { shown: cut(15), slides: [cut(15), end(16)], flagWaves: B.wave, yakHops: [B.wave, B.wave + 9], front: cut(16), JUMP: B.jump, inTheAir: [B.jump, B.splash], SPLASH: B.splash },
  comfy: { shown: cut(17), hotSways: [cut(17), B.peek], realises: B.peek, looksUp: 660, SUCKEDUP: B.sucked },
  overheating: { shown: cut(18), HOTBACK: B.hotBack, boardRises: [666, 674], gauge: Array.from({ length: 7 }, (_, i) => first((f) => S.overAt(f).on && S.overAt(f).seg >= i + 2, cut(18))), SIGN: B.sign, steam: [B.sign, end(18)], hotUnimpressed: 690 },
  dorm: { shown: cut(19), flips: { left: [B.flipA, B.flipA + 8], bean: [B.flipB, B.flipB + 8], right: [B.flipC, B.flipC + 8] }, coldMists: 732 },
  // THE LAST LAUGH: even the cold side gets warm; it knocks; below: CLOSED; the pillow flips itself = frame 0
  laugh: { shown: cut(20), glassesMist: B.mist, warmer: [746, 766], coldStares: B.stares, KNOCKS: B.knocks, below: cut(21), comesThrough: [B.hatch, B.hatchIn], signTurns: [B.closed - 3, B.closedOn], CLOSED: B.closedOn, hotShakesHead: [B.argue - 2, B.rumble], rumble: B.rumble, back: cut(22), LAUNCH: B.launch, bubble: S.BUB_WIN, tell: S.TELL_WIN, labelsOff: B.labelsOff, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map(place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), heat: per((f) => S.heatAt(f)), turn: per(turn), turnSpeed: speed(turn), height: per(up), heightSpeed: speed(up), air: per((f) => (place(f) === "bed" ? S.flipAt(f).air : 0)), flutter: per((f) => (place(f) === "bed" ? S.flutterAt(f) : 0)), lamp: per((f) => (place(f) === "bed" ? S.lampAt(f) : 0)), heater: per((f) => (S.heaterAt(f).on ? S.heaterAt(f).k : 0)), level: only([6, 7, 12], (f) => S.levelAt(f)), rowsOff: only([13], (f) => S.rowsOff(f)), foxHop: only([12, 13], (f) => S.foxAt(f)?.hop), raftRun: only([15, 16], (f) => S.raftAt(f).run), raftSpeed: per((f) => (same(f) && place(f) === "raft" ? S.raftAt(f).run - S.raftAt(f - 1).run : 0)), raftHop: only([16], (f) => S.raftAt(f).hop), gauge: only([18], (f) => S.overAt(f).seg), sign: only([21], (f) => S.signAt(f)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
