// node out/papercut/cues.mjs [out.json]: beats, events + per-frame tables of "Papercut" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/papercut-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/papercut";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, pose = (w, f) => S.poseAt(w, f / S.FPS), cut = (n) => S.SHOTS[n - 1].a;
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK: frame 0 = one sheet of paper lands on its edge like a giant (the whole street full of them took off at leap = the end of the film)
  hook: { paperLands: B.land, beanLandsAgain: 6, hatLandsAgain: 9, stare: B.still, eyeTwitches: B.twitch, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  duel: { reverse: cut(2), snapPushIn: B.snap, windRises: B.wind },
  touch: { sheetLifts: B.lift, touchesSleeve: B.touch, nothingHappens: [B.nothing, B.scream], screams: B.scream, hatFlies: B.hat, hatBack: B.hat + 9 },
  stagger: { spins: [[72, 81], [81, 89]], shuttersFall: S.SHUT },
  painting: { shown: cut(5), hitsWall: B.wall, slumps: B.slump, eyesShut: 115 },
  doctor: { cabinetRolls: [B.cab, B.cabStop], stops: B.cabStop, beanHops: B.cabStop, plasterBounces: B.cabBump },
  magnifier: { shown: B.mag, zooms: [B.zoom1, B.zoom2, B.zoom3], crumbFalls: B.crumbOut, crumbLands: B.crumb, doctorNods: B.nod },
  dusk: { shadowGrows: [B.sink, B.sunGone], allBlue: B.blue, glassLightsUp: B.why, zoomsIntoGlass: [B.dive, cut(10)] },
  city: { gate: cut(10), label: cut(10), sleepingBoxes: cut(11), pullBack: [287, 304], aFewPeek: B.peek },
  layers: { shown: cut(12), sheetComesDown: [B.sheetIn, B.tick], tick: B.tick, sheetStuck: B.stuck },
  hatch: { sheetPulledOut: B.sheetOff, roofSlides: [B.open0, B.open1] /* ONE big hatch slides away sideways, to the right */, eyesOpen: B.open0 + 3, inside: B.inside, lampWaves: S.WAVES },
  lab: { shown: cut(15), sheetsPop: S.WANTED, windowWall: cut(16), jellyFalls: [B.jelly - 7, B.jelly], jellyLands: B.jelly },
  thin: { pressComesDown: [512, B.thinTouch], touches: B.thinTouch, buckles: B.thinFold, flopsOver: B.thinFlop },
  thick: { firstPush: [568, B.bump1], bump: B.bump1, liftsOff: [B.bump1 + 5, 595], secondPush: [595, B.bump2], bigBump: B.bump2, jellyRests: B.thickRest },
  drum: { from: cut(19), lampSwitches: F.filter((f) => f > 0 && S.drumAt(f) !== S.drumAt(f - 1) && S.drumAt(f) !== 0), lookAtEachOther: B.lookOver, lookBack: B.lookBack },
  journal: { slidesIn: [cut(20), B.jLand], stops: B.jLand, opensItself: B.open, pageSlidesThrough: [B.slice - 2, B.sliced + 1], topHalfSlips: B.sliced },
  desk: { shown: cut(21), lookDown: B.down, stepAway: [B.step, B.step + 2] },
  ending: { bubble: S.BUB_WIN[0], tell: S.TELL_WIN[0], windInSheet: B.wind2, sheetBends: B.bend, sheetLiesDown: B.lies, beanProud: B.proud, labelsOff: B.labelsOff },
  // THE LAST LAUGH: it grows dark behind him, he turns round, he sees them, the whole street full leans forward, takes off = the landing of frame 0
  laugh: { darkens: B.dark, creepyFeeling: B.creep, turnsRound: B.turn, reverse: B.reveal, seesThem: B.shock, pullOut: [B.pull, B.full], theyLean: B.lean, stepForwardLands: B.lean + 4, takeOff: B.leap, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), quake: per(S.quakeAt), giantShadow: per((f) => (S.paperAt(f).on ? S.glowAt(f).k : 0)), zoom: per((f) => S.magAt(f).z), hatch: per((f) => (id(f) === 13 ? S.hatchAt(f) : 0)), lampsFront: per((f) => (S.shotAt(f).place === "city" ? S.lampAt(f, 0) : 0)), lampsBack: per((f) => (S.shotAt(f).place === "city" ? S.lampAt(f, 20) : 0)), jellyWobble: per((f) => S.jellyAt(f).sh), armyLean: per((f) => (id(f) === 24 ? S.armyAt(f).lean : 0)),
    beanHop: per((f) => { const p = pose("bean", f); return p.on ? p.hop : 0; }), hatUp: per((f) => { const p = pose("bean", f); return p.on ? p.hatY : 0; }), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
