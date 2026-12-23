// node out/petvoice/cues.mjs [out.json]: beats, events + per-frame tables of "Petvoice" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/petvoice-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/petvoice";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.shotAt(f).id, per = (fn) => F.map((f) => R(fn(f) || 0)), hall = (f) => ["hall", "gate"].includes(S.shotAt(f).place);
/** frames where a hopping thing touches down: its height runs back to (almost) zero */
const lands = (fn, a, b, lo = 0.012) => F.filter((f) => f > a && f < b - 1 && fn(f) < fn(f - 1) && fn(f) <= fn(f + 1) && fn(f) < lo);
const pose = (w, f) => S.poseAt(w, f / S.FPS), beast = (w, f) => S.beastsAt(id(f), f).find((b) => b.w === w);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK: his boots (the first one is the end of the film: loopStomp), he sees the puppy, he melts; the wave of colours runs out; his babble starts melt + 4 (one square every 3 frames)
  hook: { stomps: [B.stomp1, B.stomp2], loopStomp: B.loopStomp, see: B.see, melt: B.melt, wave: [B.melt + 1, B.flipFull], babble: [B.melt + 4, 61], textOut: S.HOOK_OUT },
  // THE STAIR: step i pops up (rising notes), UP, the crown is up, it lands crooked, he notices the army
  stair: { steps: Array.from({ length: S.STAIR_N }, (_, i) => R(S.stairBorn(i))), up: B.up0, crownUp: B.crownUp, crownLand: B.crownDown, notice: B.notice, waveBack: [104, 119] },
  still: { from: B.still, helmetSlides: B.helm, oldBlink: 136 }, gate: { crownFix: B.fix, cloudsPart: [B.part0, B.sun] },
  // THE SPEAKERS: every blast [frame, frames long, silly (coloured) or normal (grey blue), shot]
  blasts: S.BLASTS, oldDogRises: B.oldRise, speakerLands: B.spkLand, speakerOn: B.power,
  puppies: { ears: B.earsUp, loved: B.loved, joy: [B.loved, 354, 362], lands: Object.fromEntries(["puppy", "pupB", "pupC", "pupD", "pupE"].map((w) => [w, lands((f) => beast(w, f)?.hop ?? 1, 344, 371, 0.13)])) },
  dogs: { squareRests: S.restAt, oldBlink: 435, slide: B.slide, falls: B.slideOff }, burst: { hold: [487, B.burst], burst: B.burst },
  brain: { picIn: B.picIn, picStop: B.picStop, lamps: [B.q1, B.q2, B.q3], pressDown: B.press0, slam: B.baby, bonnet: B.bonnet, pressUp: B.pressUp },
  gold: { brows: B.brows }, portrait: { frameFalls: [677, B.frameLand], frameLands: B.frameLand, parent: B.parent, tinyCrown: B.dogCrown },
  ending: { bubble: B.bubble, tell: B.tell, thuds: [B.thud1, B.thud2, B.thud3], labelsOff: B.labelsOff },
  // THE LAST LAUGH: he lands, he sees the puppy, held breath (silence), the visor slaps up, he melts, both armies, the old dog closes his eyes, the storm is back
  laugh: { cut: B.knight, land: B.knightLand, glance: B.glance, breath: [B.breath, B.visor], visor: B.visor, melt: B.melt2, both: B.both, dog: B.dog, eyesClose: [B.close0, B.closed], stormBack: [829, 838], stomp: B.loopStomp, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), wave: per((f) => (hall(f) ? Math.min(30, S.flipAt(f).r) : 0)), candy: per((f) => (hall(f) ? S.flipK([0, 1.6, -1], f) : 0)), cloudsPart: per((f) => S.partAt(f)), crownUp: per((f) => S.crownAt(f).up), visor: per((f) => pose("knight", f).visor),
    loudSilly: per((f) => S.speakersAt(id(f), f).filter((s) => s.silly).reduce((a, s) => Math.max(a, s.k), 0)), loudNormal: per((f) => S.speakersAt(id(f), f).filter((s) => !s.silly).reduce((a, s) => Math.max(a, s.k), 0)), press: per((f) => S.pressAt(f)), kingHop: per((f) => pose("bean", f).hop), knightHop: per((f) => pose("knight", f).hop), puppyHop: per((f) => beast("puppy", f)?.hop ?? 0),
    on: Object.fromEntries(S.FOLKS.map((w) => [w, F.map((f) => (S.placeOf(w, f) && S.inShot(id(f)).includes(w) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
