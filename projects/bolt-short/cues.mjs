// node out/bolt/cues.mjs [out.json]: beats, events + per-frame tables of "Thunder is just late" for the sound (read LIVE from the picture's story.ts). Copy: projects/bolt-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/bolt";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// THUNDER's feet: every step that touches the ground (one step = 5 frames in the yard, 9 on the far road and beside the sign, 3 on the hill)
// The big boards SLIDE in sideways and stop with a knock on their beat (signDrops, SIGNDROPS, ONEMILE, boardDrops from the right; ONE and TWO from the left); only the thermometer (heatBoard) rises from below.
const steps = []; for (const [n, p, to] of [[8, 5, 254], [11, 9, 365], [12, 9, 417], [16, 3, B.trip]]) for (let k = 1; cut(n) + k * p <= to; k++) steps.push({ f: cut(n) + k * p, shot: n, far: n === 11 });
const sign = []; for (let k = 1; B.sprout + k * 3.4 < end(12); k++) sign.push(R(B.sprout + k * 3.4));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { hatLandsFromLoop: B.hatLand - S.TOTAL, glint: [1, 7], blink: [5, 33], LIGHTNINGLEAVES: [B.zipOut, B.zipOut + 3], hatUp: B.hatUp, hatLands: B.hatDown, LIGHTNINGBACK: B.zipIn, softLight: B.zipIn, glint2: [29, 36], textOut: S.HOOK_OUT }),
  heat: sh(2, { sunGrins: cut(2), BOARDDROPS: B.heatBoard, sunBar: [B.barSun, B.barSun + 5], lightningIn: B.boltIn, NUMBERCOUNTS: [B.barBolt0, B.barBolt1], N28000: B.barBolt1, SUNSEES: B.sunSees, sweatDrops: [B.sweat, end(2)], cloudPulled: [B.hide0, B.hide1] }),
  sky: sh(3, { flightSwings: "0.27 rad a frame, 4 cloud sheets a second", RIPS: B.rip, DEADSTOP: B.stop, glint: [B.glint, B.glint + 8] }),
  choir: sh(4, { HEATWAVE: [B.heat0, B.heat1], columns: [130, 135, 140] }), close: sh(5, { trembles: [cut(5), B.still], holdsBreath: [156, 168], SILENCE: [B.still, B.boom] }),
  boom: sh(6, { SILENCE: [B.still, B.boom], BOOM: B.boom, squaresFlyOut: [B.boom, 198], lightningThere: B.boltThere, eyesWander: [187, 202] }),
  yard: sh(7, { THUMPS: B.thumps, hatJumps: B.thumps }), giant: sh(8, { stepsOut: [cut(8), 253], beanDucks: [249, 254], signDrops: B.thunder, SHY: B.shy, smile: 268 }),
  door: sh(9, { shutterUp: [B.shut0, B.shut1], JUMP: B.jump, LANDTOGETHER: B.together, dance: B.dance, danceLands: B.dance.map((d) => d + 4) }),
  start: sh(10, { crouch: 324, LIGHTNINGGONE: B.gone, startBoardTips: B.go + 2, startBoardHangs: 338, thunderLooks: B.looks }), finish: sh(11, { YAWN: [B.yawn, 360], blink: 353 }),
  walk: sh(12, { SIGNDROPS: B.sign, signStares: 396, SIGNWALKSOFF: B.sprout, signSteps: sign, farYawn: [384, 392] }), steps,
  count: sh(13, { beanHops: [419, B.n1, B.n2], ONE: B.n1, TWO: B.n2, toTheLens: 450 }),
  mile: sh(14, { THUNDERLANDS: S.MILES.slice(1).map((q) => q[0]), takesOff: S.MILES.slice(1).map((q) => q[0] - 8), boardsFall: [B.n3, B.n4, B.n5], boardsFlat: [B.n3 + 6, B.n4 + 6, B.n5 + 6], ONEMILE: B.mile }),
  angry: sh(15, { looms: [cut(15), 540], everybodyTrembles: [cut(15), B.light + 2], LIGHTON: [B.light - 1, B.light + 4], smiles: B.smile }),
  late: sh(16, { TRIPS: B.trip, flies: [B.trip, B.land], LANDS: B.land, boardDrops: B.lateBoard, EYEROLL: [B.eyeroll, B.eyeroll + 11] }),
  laugh: sh(17, { bubble: [B.bubble, B.bubbleOff], boardDrops: B.onTime, thunderBeams: [B.beam, B.beam + 7], breathIn: [B.breath, B.boom2], TINYBOOM: B.boom2, thunderFliesBack: [B.boom2, B.boom2 + 14], hatFlies: [B.boom2, S.TOTAL], LIGHTNINGBACK: [B.boltBack, B.boltBack + 4], textBack: S.HOOK_BACK, hatLandsAfterLoop: B.hatLand - S.TOTAL, end: S.TOTAL }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), run: per(S.runAt), flash: per(S.flashAt), mood: per((f) => S.moodAt(f)[0]), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), hatY: per((f) => S.poseAt("bean", f / S.FPS).hatY), bolt: F.map((f) => (S.boltAt(f) ? 1 : 0)), boltX: per((f) => { const b = S.boltAt(f); return b ? b.p[0] - S.PL[S.shotAt(f).place][0] : 0; }), thunder: F.map((f) => (S.thunAt(f) ? 1 : 0)), thunderHop: per((f) => S.thunAt(f)?.hop), thunderZ: per((f) => S.thunAt(f)?.p[2]), heat: per((f) => S.airsAt(f)[0]?.heat), barSun: per((f) => S.barAt(f)[0]), barBolt: per((f) => S.barAt(f)[1]), shutter: per(S.shutAt) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
