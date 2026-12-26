// node out/train/cues.mjs [out.json]: beats, events + per-frame tables of "Your train isn't moving" for the sound (read LIVE from the picture's story.ts). Copy: projects/train-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/train";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b;
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  // frame 0: the blue train already rushes past the window (it started at B.startsAgain in the last shot: the loop runs into it)
  hook: sh(1, { trainRushes: [0, B.tail], windowsPassPerSecond: R((S.VB * S.FPS) / S.PER), beanHops: B.hop1, MOVING: B.moving, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT }),
  stop: sh(2, { lastCarriageGone: B.tail, DEADSTOP: B.stop, ISNT: B.isnt, seesBear: B.seesBear, bearBlinks: B.bearBlinks, beanLooksAtUs: B.lookCam }),
  outside: sh(3, { blueTrainPasses: [cut(3), B.tail3], blueTrainGone: B.tail3, ladybirdStep: B.bugStep }),
  feel: sh(4, { sways: B.sway, FEEL: B.feel, hatWindowLightsUp: B.winOn, diveIntoHat: [B.dive, end(4)] }),
  rule: sh(5, { capDropsOverEyes: B.capDrops, capUp: B.capUp, stomp: B.stomp, RULESLAMS: B.rule }),
  world: sh(6, { rollStarts: B.rollStart, paintedBearInTheMiddle: B.painted, rollFast: B.fast, brainAndEyesDance: [B.rollStart, end(6)] }),
  you: sh(7, { arrowSwings: [B.arrowGo, B.you], YOU: B.you }),
  ear: sh(8, { nodsOff: [B.nod1, B.nod2], clerkWakes: B.barely }),
  feather: sh(9, { levelBubbleMovesAHair: B.bubbleMoves, featherFloats: [B.feather, B.thump], FEATHERTHUMP: B.thump, eyesOpen: B.eyeOpens, shrug: B.shrug }),
  win: sh(10, { trophyFalls: [B.trophyFalls, B.win], WIN: B.win, confetti: [B.win, end(10)], clerkNods: B.clerkNods }),
  step: sh(11, { stepsOut: [B.step, B.step + 10], proud: B.proud }),
  same: sh(12, { samePlatform: B.plat, seesBear: B.seesBear2, grinDrops: B.grinDrops, bearBlinks: B.bearBlinks2 }),
  launch: sh(13, { hatRattles: [B.rattle, B.lid], LIDPOPS: B.lid, LAUNCH: B.launch, outOfPicture: B.gone }),
  viaduct: sh(14, { littleTrainArrives: cut(14), brainBeams: first((f) => S.miniAt(f)?.happy > 0.5, cut(14), end(14)) }),
  empty: sh(15, { flapsTurn: B.flips, bearLooksAtBoard: B.bearLooks, bubble: B.bubble, lidShuts: B.lidDrops }),
  beach: sh(16, { sunglassesDrop: B.shades, bearSeen: B.beachBear }),
  loop: sh(17, { blueTrainStartsAgain: B.startsAgain, bubbleGone: B.bubbleOff, fullSpeedAgain: first((f) => S.trainAt(f).v > 0.98 * S.VB, cut(17)), end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), trainTail: per((f) => S.trainAt(f)?.tail), trainV: per((f) => S.trainAt(f)?.v), lightBar: per(S.barK), rollV: per(S.rollV), rollX: per(S.rollX), arrow: per(S.arrowTurn), brainHop: per((f) => S.brainAt(f)?.hop), brainCap: per((f) => S.brainAt(f)?.cap), eyesHop: per((f) => S.eyesAt(f)?.hop), clerkHop: per((f) => S.clerkAt(f)?.hop), level: per((f) => S.levelAt(f).b), featherY: per((f) => S.featherAt(f)?.p[1]), trophyDy: per((f) => S.trophyAt(f)?.dy), lid: per(S.lidAt), hatWindow: per(S.hwinAt), miniX: per((f) => S.miniAt(f)?.p[0]), board: F.map((f) => S.boardAt(f).map(R)), beanSway: per((f) => S.poseAt("bean", f / S.FPS)?.lean) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
