// node out/toast/cues.mjs [out.json]: beats, every visible event + per-frame tables of "Say TOAST too many times" for the sound (read LIVE from the picture's story.ts). Copy: projects/toast-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/toast";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const W = (f) => S.workerAt(f), T = (f) => S.trolleyAt(f), steps = (n) => F.filter((f) => f > cut(n) && f < end(n) && W(f)?.run >= 0 && W(f - 1)?.run >= 0 && Math.floor(W(f).run / Math.PI) !== Math.floor(W(f - 1).run / Math.PI));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, bpm: S.BPM, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  // the slice is thrown at B.tossed (last shot) and lands on the plate at B.land1 of the next round: one arc over the loop point
  hook: sh(1, { boardHopsUp: 3, boardSlams: B.slam, sliceInTheAir: [B.tossed, S.TOTAL + B.land1], sliceLands: B.land1, plateIsOf: "china" }),
  serves: sh(2, { boardSlams: 30, toasterPressed: 28, toasterPops: B.pop2, sliceLands: B.land2, slateTicked: 34 }),
  tower: sh(3, { boardSlamsAskew: 49, slicesLand: B.pile }),
  rubber: sh(4, { boardSlams: 71, lettersWobble: [72, 90], sliceLandsOnPigsCap: B.pigToast, pigLooksUp: B.pigLooks, hookTextLeaves: [S.HOOK_OUT, S.HOOK_OUT + 5] }),
  dance: sh(5, { boardLandsOnCap: 92, lettersDance: [95, 112], fullPlateSlidesOut: [B.towerOut, B.towerOut + 7], emptyPlateSlidesIn: [B.plateIn, B.plateStops] }),
  wrong: sh(6, { DEADSTOP: B.stop, letterTwitches: [[119, 126], [141, 149]], lettersJumpToNewSizes: B.wrong, heSquints: B.squint }),
  breaks: sh(7, { lettersTurnToPlainBacks: [B.flip, B.flip + 5], blocksLetGo: B.falls, blocksThud: B.thuds, blocksAre: "hollow wooden toy blocks", pigRises: [B.pigRises, B.pigRises + 7], guiltyLook: B.guilty }),
  dive: sh(8, { NO: B.no, shakesHisHead: [178, 184], capDoorOpens: B.capLights, cameraDives: [B.dive, end(8)] }),
  hall: sh(9, { HALLREVEAL: B.hall, cameraFliesBack: [195, 204], roomIs: "enormous, echoing", workerNoticesUs: B.seen, workerHops: B.hop1, lands: B.hop1 + 7 }),
  worker: sh(10, { workerHops: 221, lands: B.trolleyComes, trolleyRollsIn: [223, B.bump], trolleyBumps: B.bump }),
  desk: sh(11, { speakerCrackles: B.hears, boardFalls: [B.word - 6, B.word], WORDLANDS: B.word, hop: [B.word + 1, B.word + 7], legsSpin: [B.spin, end(11)], steps: steps(11) }),
  race: sh(12, { runs: [cut(12), end(12)], steps: steps(12), trolleyRattles: [cut(12), end(12)] }),
  deliver: sh(13, { sliceFlies: [B.deliver, B.given], MEANING: B.given, beanBeams: B.joy, workerHops: [B.given, B.given + 7] }),
  lane: sh(14, { turns: B.laps, orderStamps: B.orders.map((e) => e + 5), floorSinks: [330, 338, 346], steps: steps(14) }),
  aisle: sh(15, { boardsLandOnTrolley: B.stack, floorSinks: 376, steps: steps(15), looksAtUs: 378 }),
  tired: sh(16, { deflates: [402, B.flat + 2], PFFF: B.flat, flatAsAPancake: [B.flat + 2, B.leans], blinks: 409, puffsUpAgain: [B.leans, B.leans + 7], leansOnShelf: B.leans + 6, asleep: B.asleep }),
  soundIn: sh(17, { boardsLeaveTheSpeaker: B.boards.map((e) => e - 6), boardsLand: B.boards, sleeps: [cut(17), B.eyeOpens] }),
  home: sh(18, { sliceHops: [cut(18), B.shutter], onlyMeaningHopSeen: B.meaningHops, shutterRattlesDown: [B.shutter, B.shut], SHUTTER: B.shut, HOME: B.home, oneEyePeeps: [[474, 482], [488, 494]] }),
  night: sh(19, { lampDims: [510, 518], clockTicks: B.ticks, eyesOpen: B.eyeOpens }),
  awake: sh(20, { shutterFliesUp: [B.shutterUp, 542], workerHops: B.hop2, lands: B.hop2 + 6, LAUNCH: B.launch, sliceFliesIntoTheLight: [B.launch, end(20)] }),
  toast: sh(21, { sliceFalls: [cut(21), B.TOAST], TOASTISTOAST: B.TOAST, sunSwells: [559, 564], beanHops: 561 }),
  again: sh(22, { SUNRISE: B.again3, beanHops: B.joyHops, beanLands: B.joyHops.map((e) => e + 8), sliceHops: B.joyHops, pigHops: [577, 587], pigHalfSmile: 586 }),
  name: sh(23, { badgeComesOut: B.badgeOut, badgeLands: B.badgeLands, badgeTurns: [B.badgeTurns, B.name], NAME: B.name, hisFaceFalls: B.faceFalls, gulp: 628 }),
  laugh: sh(24, { beanBoards: B.faces, OHNO: B.ohNo, bubblePops: B.bubble, bubbleGone: B.bubbleOff }),
  loop: sh(25, { beanHums: [cut(25), S.TOTAL], sliceTossed: B.tossed, thenFrame0: true }),
  frames: { sunSize: per(S.sunAt), speaker: per(S.speakAt), shutter: per(S.shutterAt), trench: per(S.trenchAt), clock: per(S.clockAt), workerSquash: per((f) => W(f)?.sq), workerHop: per((f) => W(f)?.hop), workerLid: per((f) => W(f)?.lid), workerRun: per((f) => W(f)?.run ?? -1), trolleyWheel: per((f) => T(f)?.wheel), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop) } };
const out = process.argv[2] ?? "/home/user/thestart/out/toast/cues.json"; writeFileSync(out, JSON.stringify(o, null, 1)); console.log(out, Object.keys(o).length, "groups,", o.events.length, "events");
