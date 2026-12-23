// node out/cringe/cues.mjs [out.json]: beats, events + per-frame tables of "Cringe" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/cringe-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/cringe";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.shotAt(f).id, per = (fn) => F.map((f) => R(fn(f) || 0));
const place = (f) => (S.hookSide(f) ? "party" : S.shotAt(f).place), rises = (fn, k = 0.5) => F.filter((f) => f > 0 && fn(f) >= k && fn(f - 1) < k);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE CRASHES: slip = the feet go, hit = he falls sideways into the cake, slice = the slab lands on his head
  crashes: [{ slip: B.slip, hit: B.crash1, slice: B.sliceOn1, gain: 1 }, { slip: null, hit: B.crash2, slice: B.sliceOn2, gain: 0.9 }, { slip: null, hit: B.crash3, slice: null, gain: 0.45, far: true }, { slip: null, hit: B.crash3 + 20, slice: null, gain: 0, far: true, note: "657-677 shows the same crash from the next angle, still going on" }],
  spotlight: { on: B.spot, recap: B.recap }, thought: { shrink: B.shrink, inThought: B.inThought, gone: 86 },
  brain: { rewind: [B.rewind, B.rewound], hop: B.jump, play: B.play }, show: { sign: B.show + 2, bulbs: [164, 188] },
  bed: { asleep: B.asleep, peek: B.peek, moon: [B.moon, B.silver], owlTurn: B.owlTurn },
  study: { walk: [B.enter, B.entered], wear: B.wear, screenFalls: B.tshirt - 4, tshirt: B.tshirt, dream: B.dream, half: B.half, clacks: [B.clack1, B.clack2, B.clack3], flip: [450, 458], quarter: B.quarter,
    lampsOn: S.SEATS.map((_s, i) => ({ seat: i, on: rises((f) => S.litAt(i, f)), off: F.filter((f) => f > 0 && S.litAt(i, f) < 0.5 && S.litAt(i, f - 1) >= 0.5) })) },
  thoughts: { hair: B.hair, nose: B.nose, shoes: B.shoes, pops: S.EVENTS.filter((e) => e.id === "thought").map((e) => e.f), all: B.crowd, themselves: B.themselves },
  truth: { a: B.truth, crash: B.crash3, b: B.truth2, hatHit: B.hatHit, saw: B.saw, glance: B.glance, sliceSlips: B.sliceOff, sliceFalls: B.sliceGone },
  laugh: { start: B.laugh, screenDrop: B.screenDrop, screenLand: B.screenLand, flatLook: B.flat, back: B.back, runUp: B.runUp, grow: B.grow, end: B.endF }, bubWin: S.BUB_WIN, tellWin: S.TELL_WIN, labelsOff: B.labelsOff,
  frames: { place: F.map(place), stare: per((f) => S.stareAt(f)), moon: per((f) => S.moonAt(f)), feed: F.map((f) => { const c = S.feedAt(f); return c === null ? null : R(c); }), feedSize: per((f) => { const q = S.rectAt(f); return q ? (q.w * q.h) / (1080 * 1920) : 0; }),
    lamps: per((f) => (place(f) === "study" ? S.SEATS.reduce((a, _s, i) => a + Math.min(1, S.litAt(i, f)), 0) / S.SEATS.length : 0)), crashD: F.map((f) => { const d = S.crashD(f); return isFinite(d) ? d : null; }),
    on: Object.fromEntries([...S.FOLKS, "owl"].map((w) => [w, F.map((f) => (S.placeOf(w, f) && S.inShot(id(f)).includes(w) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
