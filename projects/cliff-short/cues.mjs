// node out/cliff/cues.mjs [out.json]: beats, events + per-frame tables of "Cliffhanger" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/cliff-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/cliff";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, pose = (w, f) => S.poseAt(w, f / S.FPS), cut = (n) => S.SHOTS[n - 1].a, clicks = (i, k) => S.TASKS[i][k][2];
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK: frame 0 = the last tile lands in the picture wall (it began to fall at the end of the film)
  hook: { tileLands: B.clonk, beaverSmilesOnTv: 4, beanGrins: B.grin, raftLaunches: B.launch, fullSpeed: 12, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  /** the raft goes through a gate: [frame, number]; the number on the TV changes in the same frame */
  gates: S.GATES, race: { headOn: cut(2), blinks: 34, gateLook: [36, 50] },
  night: { sunFalls: [B.sunDrop, B.sunGone], moonPops: [B.moon, B.moonUp], clockGateComes: [B.sunGone, B.still], silence: B.still, blinksTired: [92, 101] },
  stop: { raftCreepsOff: B.go1, leansBack: B.lean, brakes: [123, 128], stands: B.stop + 2, proud: B.proud, offAgain: B.go2, whipped: B.whip },
  weird: { shown: cut(5), darkCloudRolls: [B.cloud, B.dark], tvShowsTheHole: B.dark - 4, dive: [B.dive, B.inside] },
  hall: { shown: cut(6), tilesFallFrom: [B.last1 - 11, B.last2 - 11, B.last3 - 11], tilesClack: [B.last1, B.last2, B.last3], hole: B.hates, beaverTurns: B.hates, lightWaves: S.WAVES },
  beaver: { closeUp: cut(7), eyelidTwitches: [B.twitch, B.twitch + 5, B.twitch2, 243, 254], turnsAway: [B.away, B.away + 9], snapsBack: B.back },
  lab: { shown: cut(8), pansToThree: [268, B.truck], tileClicks: [0, 1].flatMap((k) => [0, 1, 2].map((i) => clicks(i, k))).sort((a, b) => a - b), lastTilesSlide: [317, 332], stoppedMidway: B.stopped, blindRollsDown: [B.stopped, B.blind], blindLands: B.blind, faces: B.offended, stareAtUs: B.stare },
  empty: { shown: cut(10), whistles: [390, B.sciGo], walksOff: B.sciGo, steps: S.HOPS.filter((h) => h.w === "sci" && h.f >= B.sciGo).map((h) => h.f + h.n), behindPanel: 412, lightGoesOut: [B.dim, B.dark2] },
  eyes: { shown: cut(11), eyesSlide: B.peek, eyesBack: B.peekBack, allLook: B.look, theyGo: B.go },
  rush: { shown: cut(12), arrive: [471, 472, 473], blindFliesUp: [B.blindUp, B.blindUp + 3], clacks: [B.in1, B.in2, B.in3], lampsOn: [B.in1, B.in2, B.in3], bliss: B.bliss },
  crook: { shown: cut(13), shoulderNudge: B.nudge, straight: B.straight },
  cliff: { fullSpeed: cut(14), nodsOff: [508, 516], cliffShown: cut(15), raftShootsIn: B.enter, stopsAtTheEdge: B.edge, everythingSlides: [B.edge - 3, B.edge + 4], nextLightsUp: B.next, swoop: [B.swoop - 2, B.face], bigEyes: 561 },
  map: { shown: cut(16), raftRolls: [B.mapGo, B.end], stopsAtEnd: B.end, redLight: B.end, glidesBack: [B.rew, B.middle], stopsInMiddle: B.middle, greenLight: B.middle },
  ending: { shown: cut(17), tvClicksOff: B.lampOff, bubble: S.BUB_WIN[0], tell: S.TELL_WIN[0], labelsOff: B.labelsOff },
  // THE LAST LAUGH: his eyes pop open, the TV clicks on by itself, both stare at the hole; the tile slips, falls = the landing of frame 0
  laugh: { eyesPopOpen: B.pop, tvClicksOn: B.tv, beaverLooksUp: B.tv + 5, beanTurns: B.turn, tileWobbles: [B.pop + 6, B.slip], tileSlips: B.slip, tileFalls: B.fall, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), /* m per frame: the wind + the track */ speed: per((f) => (S.shotAt(f).place === "raft" ? S.speedAt(f) : 0)), mapX: per((f) => (id(f) === 16 ? S.mapAt(f).x : 0)), slide: per(S.slideAt), tip: per(S.tipAt), darkCloud: per(S.murkAt), labLight: per((f) => (S.shotAt(f).place === "lab" ? S.labDim(f) : 0)), blind: per((f) => (S.shotAt(f).place === "lab" ? S.blindAt(f) : 0)), tileAboveHole: per((f) => S.tileAt(f).y), tileX: per((f) => S.tileAt(f).x),
    beanHop: per((f) => { const p = pose("bean", f); return p.on ? p.hop : 0; }), wind: per((f) => { const p = pose("bean", f); return p.on ? p.blow : 0; }), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
