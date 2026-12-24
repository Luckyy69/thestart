// node out/clock/cues.mjs [out.json]: beats, events + per-frame tables of "Clock" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/clock-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/clock";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, pose = (w, f) => S.poseAt(w, f / S.FPS), cut = (n) => S.SHOTS[n - 1].a, first = (fn, a = 0) => F.find((f) => f >= a && fn(f));
const nums = S.numsAt, gone = (ch) => first((f) => !nums(f).some((n) => n.ch === ch), cut(2)), starts = [0, 1, 2, 3].map((ch) => [B.num1, B.num2, B.num4, B.num3][ch]);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK: frame 0 = PHONE is in the middle of his hop out of the box (he took off at the end of the film)
  hook: { phoneInTheAir: 0, lidShutsUnderHim: B.lidShut0, phoneLands: B.land0, numbersPulse: B.time, beanNods: [31, 47], phoneCrouches: B.crouch, lidFliesOpen: B.lidOpen1, phoneJumpsIn: B.away, phoneInBox: B.inBox, lidShuts: B.lidShut1, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  /** the plates 8 : 4 3 over his head let go: [letGo, below the picture] in the order 8, :, 4, 3 */
  noIdea: { shown: cut(2), faceEmpties: B.no, letGo: starts, fallenAway: [0, 1, 2, 3].map(gone), eyesLeft: B.lookL, eyesRight: B.lookR },
  board: { shown: cut(3), pulse: B.boardPulse, eyesSearch: [121, 125, 130], shrug: B.shrug },
  again: { shown: cut(4), lidBangsOpen: B.lidBang, phoneHopsUp: B.hopUp, lands: B.land1, screenTurnsRed: B.land1, pulses: [B.again, B.pulse2], footTaps: [0, 1, 2].map((k) => R(B.tap + 1.26 + k * 5.03)), eyesRoll: B.eyeRoll },
  plane: { shown: cut(5), rollsIn: [B.planeIn, B.planeStop], shadowFalls: [B.shade, B.shadeDone], stops: B.planeStop, lampsOn: B.lamps, dive: [B.dive, cut(6)] },
  hall: { shown: cut(6), parcelFliesIn: B.parcelIn, parcelLands: B.parcelLand, helpersHop: [B.hop1, B.hop1 + 2], close: cut(7), fanfare: B.fanfare, hornSwells: [254, 259, 263, 267, 272, 277], helpersBreathe: B.breath, gleamRuns: [B.gleam, B.gleamEnd], cheer: B.cheer },
  office: { shown: cut(8), parcelGlidesIn: [cut(8), B.arrive], stops: B.arrive, wombatBlinks: B.chew1 },
  trash: { shown: cut(9), flapOpens: B.throw + 1, buttonPressed: B.tip, plateTips: [B.tip, B.fall], parcelFalls: [B.fall, B.trash], WHUMM: B.trash, slidesIn: [B.trash + 1, B.trash + 5], flapSlams: B.slam, helpersFaces: B.faces, helperCapSlips: B.capSlip },
  wombat: { closeUp: cut(11), capSlides: [B.capFall, B.capFall + 5], blowsItBack: B.capUp + 2, capLands: B.capUp + 9, blink: 391, chews: "sin(f * .42)" },
  late: { shown: cut(12), nextParcelStops: B.parcel2, signLights: B.late, parcelHopsHopefully: [B.late, cut(13)] },
  no: { shown: cut(13), buttonPressed: B.noStamp, plateSmacks: B.noStamp, glowGoesOut: [B.dull, B.dull + 8] },
  bye: { shown: cut(14), parcelsTip: B.drops, parcelsGulp: B.drops.map((d) => d + 8), flapSlams: B.bye, queueSteps: [451, 455], queueBumps: [0, 1, 2, 3].map((k) => B.bump + 3 * k), wombatYawns: [B.yawn, 483] },
  lab: { shown: cut(15), platesPop: B.plates, eyesScan: [B.scan, B.found], letterFound: B.found, letterShown: cut(16), kFlies: [B.kOut, B.kIn], kLands: B.kIn, sheHops: S.HOPS.filter((h) => h.w === "t1").map((h) => [h.f, h.f + h.n]) },
  after: { shown: cut(17), scientistHopsIn: S.HOPS.filter((h) => h.w === "sci").map((h) => [h.f, h.f + h.n]), screenEmpties: B.blank, scientistLeansIn: B.lean, faceShown: cut(18), faceEmpties: 608, lettersPop: [0, 1, 2, 3].map((i) => B.whirl + 2 * i), lettersWhirl: [B.whirl, B.letterFall], twoShot: cut(19), footTaps: [0, 1, 2].map((k) => R(cut(19) + 1.96 + k * 7.85)), lettersFall: [0, 1, 2, 3].map((i) => B.letterFall + 1.5 * i) },
  sleep: { shown: cut(20), breathPeriod: 26, helpersPeek: B.helpersPeek, signFlipsBROKEN: B.broken, closer: cut(21), eyeOpens: B.eyeOpen, signFlipsLAZY: B.lazy, eyeShuts: B.eyeShut },
  ending: { shown: cut(22), passengersTurn: [B.turn, B.turn + 4], bubble: S.BUB_WIN[0], beanProud: B.puff, reverse: cut(23), questionPops: 788, tell: S.TELL_WIN[0], passengersLeanIn: B.leanAll, labelsOff: B.labelsOff },
  // THE LAST LAUGH: a confident breath ... nothing; behind him his plane rolls away with the wombat; the lid goes up, two tired eyes, a sigh, a hop = frame 0
  laugh: { shown: cut(24), planeRolls: [cut(24), first((f) => !S.planeAt(f), cut(24))], inhale: B.inhale, nothing: B.nothing, sunComesBack: [B.sunBack, 853], lidLifts: B.peek, sigh: B.sigh, crouch: B.crouch2, hop: B.hopOff, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), phoneY: per((f) => (S.shotAt(f).place === "term" ? S.phoneAt(f).y : 0)), lid: per((f) => (S.shotAt(f).place === "term" ? S.phoneAt(f).lid : 0)), planeX: F.map((f) => { const p = S.planeAt(f); return p ? R(p.x) : null; }), planeSpeed: per((f) => { const a = S.planeAt(f), b = S.planeAt(f - 1); return a && b && id(f) === id(f - 1) ? Math.abs(a.x - b.x) : 0; }), lamps: per(S.lampAt), parcelY: per((f) => S.parcelsAt(f)[0]?.p[1] ?? 0), flap: per(S.doorAt), horns: per((f) => S.hornAt(f, 0)), whirl: per((f) => (S.whirlAt(f, 0).on ? 1 : 0)), beanHop: per((f) => { const p = pose("bean", f); return p.on ? p.hop : 0; }), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
