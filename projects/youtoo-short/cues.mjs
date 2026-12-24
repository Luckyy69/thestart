// node out/youtoo/cues.mjs [out.json]: beats, events + per-frame tables of "You too" for the sound (read LIVE from the picture's story.ts; nothing typed here that story.ts knows). Copy: projects/youtoo-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/youtoo";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, cut = (n) => S.SHOTS[n - 1].a, kit = (f) => S.shotAt(f).place === "kit", tree = (f) => S.shotAt(f).place === "tree";
/** frames of shot n on which fn has a local peak (landing = the frame it is back down) */
const peaks = (n, fn, min) => F.filter((f) => id(f) === n && id(f - 1) === n && id(f + 1) === n && fn(f) > min && fn(f) >= fn(f - 1) && fn(f) > fn(f + 1));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK: the lid is already gliding off on frame 0, light + puffs, the lasagne springs up and wobbles; the panda bows
  hook: { lidGlides: [0, B.lidLands], lidLandsOnCart: B.lidLands, lasagneSprings: [0, 16], textPulse: S.HOOK_PULSE[0], pandaBows: [28, 45], textOut: S.HOOK_OUT },
  meal: { closeUp: cut(2), MEAL: B.meal, steamPuffs: B.meal },
  youtoo: { closeUp: cut(3), deepBreath: [66, 80], crouches: [87, B.you], boardYOU: B.you, boardTOO: B.too },
  // THE TOTAL STOP: everything stands still from stop to the fallen boards; only his eyes move, one eyebrow of the panda, a lantern tips over in slow motion
  stop: { SILENCE: [B.stop, B.why], eyesLeft: 118, pandaEyebrow: [119, 122], eyesRight: 123, lanternTips: [B.stop, B.lampLands], WHY: B.why, faceFalls: [B.why, B.why + 3], boardsFall: [B.fall1, B.fall2], boardsHit: [B.fall1 + 5, B.fall2 + 5], shouldersSink: [137, 144] },
  weird: { shown: cut(6), cloudSlidesIn: [B.cloudIn, B.cover], sunCovered: B.cover, pandaBlinks: 158, lanternRows: [B.row1, B.row2, B.row3, B.row4] },
  hatch: { shown: cut(7), shutterUp: [B.hatchUp, B.hatchUp + 5], dive: [185, cut(8)] },
  kitchen: { shown: cut(8), plateRollsIn: [[B.plate1 - 14, B.plate1 + 3], [B.plate2 - 14, B.plate2 + 3]], wordStandsUp: { ENJOY: B.plate1 + 4, YOUR: B.plate2 + 4 }, quokkaHopsOnStep: [B.plate1 + 10, B.ding + 9] },
  build: { shown: cut(9), slabsFlyIn: S.SLABS.map((s) => s[0] - 9), slabsLand: S.SLABS.map((s) => s[0]) },
  halfway: { shown: cut(10), displayENJOY: 286, HALFWAY: B.half, displayYOUR: B.half + 6, boardYOUTOO: B.answer + 4, lidOn: B.sendLid + 3, quokkaCrouches: [B.send - 6, B.send], ANSWERSHOOTSOUT: B.send, plateMEALrollsIn: [304, 322], wordMEALstands: B.plate3 + 4, displayMEAL: B.plate3 + 3, quokkaSeesIt: B.seen },
  tidy: { shown: cut(11), lightsClonkOff: [B.dark, B.dark + 10], lastPanLidHops: [B.lastPan, B.lastPan + 8], looksLeft: 346, looksRight: 354, looksAtUs: 364, grin: B.grin },
  wall: { shown: cut(12), quokkaNods: [B.nod, 393], wallSlidesSideways: [B.slide, B.slid], wallStops: B.slid, boxRowsLightUp: Array.from({ length: 10 }, (_, r) => R(B.lit0 + r * ((B.litN - B.lit0) / 9))), quokkaHops: 420 },
  grab: { shown: cut(13), boxWiggles: [446, B.boxOut], boxHopsOut: B.boxOut, boxFlies: [B.boxOut, B.boxOut + 25], boxLands: B.boxOn, STAMP: B.stamp, stampSwings: [B.stamp - 4, B.stamp] },
  // THE THREE GAGS: a board pops up with each of them
  thanks: { shown: cut(15), board: cut(15), doorSlidesOpen: [B.doorOpens - 2, B.doorOpens + 4], beanBows: [504, 514], doorNodsBack: [B.doorNods, B.doorNods + 7] },
  bye: { shown: cut(16), board: cut(16), bothWalkTheSameWay: [B.sameWay, cut(17)], steps: [B.sameWay + 6, B.sameWay + 12], awkwardLook: B.notice },
  youtoo2: { shown: cut(17), board: cut(17), pandaOnlyBreathesIn: [545, 549], lidLifts: [545, 549], lidClapsShut: B.clap + 2, pandaEyebrow: 561, beanRegrets: B.regret },
  choir: { shown: cut(18), boards: [B.all1, B.all2, B.all3, B.all4], relief: B.smile },
  race: { shown: cut(19), startLamps: [616, 622, 628], brainBlinksSlowly: 628, engineRevs: [B.rev - 3, B.go], GO: B.go, finishShot: cut(20), mouthCrossesLine: B.finish + 2, mouthStops: B.finish + 8, brainStillAtStartBlinks: B.blink },
  ending: { shown: cut(21), pandaLooksAtMeal: B.looksMeal, looksAtBean: B.looksBean, blink: 687, thinks: B.thinks, nods: [B.nod1, B.nod2], bubble: B.bubble, bubbleOff: S.BUB_WIN[1], tell: B.tell, labelsOff: B.labelsOff },
  // THE LAST LAUGH: lid down, it rattles while he bows behind it, lid up: the plate is empty, two square cheeks; the next lid comes = frame 0
  laugh: { shown: cut(22), lidGlidesBack: [B.lidBack, B.lidDown], lidDown: B.lidDown, munchRattles: [B.munch, B.munchEnd], munchHits: peaks(22, (f) => (f >= B.munch && f <= B.munchEnd ? S.lidAt(f).p[1] : 0), 0.77), lidUp: B.lidUp, lidLandsOnCart: B.lidUp + 9, EMPTYPLATE: B.empty, chews: [B.chew, B.gulp], chewBeats: F.filter((f) => f > B.chew && f < B.gulp && Math.sign(S.pandaAt(f).chew) !== Math.sign(S.pandaAt(f - 1).chew)), beanStares: B.empty + 1, beanLooksAtUs: 743, pandaBlinks: 747, gulp: B.gulp, nextLidGlidesIn: [B.lidNext, B.lidNextDown], nextLidLands: B.lidNextDown, bow: [752, 758], beanBeams: 760, nextLidOpens: [762, B.endF], end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), frozen: per((f) => (S.frozenAt(f) ? 1 : 0)), shine: per((f) => (tree(f) ? S.shineAt(f) : 0)), lidX: per((f) => (tree(f) ? S.lidAt(f).p[0] : 0)), lidY: per((f) => (tree(f) ? S.lidAt(f).p[1] : 0)), lasagneHeight: per((f) => (tree(f) && S.foodAt(f).on ? S.foodAt(f).h : 0)), pandaBow: per((f) => (S.pandaAt(f).on ? S.pandaAt(f).bow : 0)), pandaChew: per((f) => S.pandaAt(f).chew), dusk: per(S.duskAt), frenzy: per((f) => (kit(f) ? S.frenzyAt(f) : 0)), belt: per((f) => (kit(f) ? S.beltAt(f) : 0)), pans: [0, 1, 2].map((i) => per((f) => (kit(f) ? S.panAt(f, i) : 0))), quokkaHop: per((f) => (S.quokkaAt(f).on ? S.quokkaAt(f).hop : 0)), wall: per((f) => (kit(f) ? S.wallAt(f) : 0)), boxY: per((f) => (S.boxAt(f).on ? S.boxAt(f).p[1] : 0)), mouthZ: per((f) => (S.shotAt(f).place === "track" ? S.racerAt("mouth", f).p[2] : 0)), door: per(S.doorAt), beanHop: per((f) => { const p = S.poseAt("bean", f / S.FPS); return p.on ? p.hop : 0; }) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
