// node out/built/cues.mjs [out.json]: beats, events + per-frame tables of "Built" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/built-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/built";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.shotAt(f).id, per = (fn) => F.map((f) => R(fn(f) || 0)), names = ["legFrontLeft", "legFrontRight", "legBackLeft", "legBackRight", "seat", "back", "top", "arm"];
/** frames where a hopping thing touches down: its height runs back to (almost) zero */
const lands = (fn, a, b, lo = 0.012) => F.filter((f) => f > a && f < b - 1 && fn(f) < fn(f - 1) && fn(f) <= fn(f + 1) && fn(f) < lo);
const pose = (w, f) => S.poseAt(w, f / S.FPS), beast = (w, f) => S.beastsAt(id(f), f).find((b) => b.w === w), BW = ["bird", "frog", "ele"], arena = (f) => S.shotAt(f).place === "arena";
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK is the end of the film running on: every block with its landing frame (negative = in the last frames of the film: total + it)
  hook: { blocks: S.STACK_LAND.map((f, i) => ({ block: names[i], land: f, filmFrame: f < 0 ? R(S.TOTAL + f) : f })), lastSlam: B.lastSlam, proud: B.lastSlam + 1, textOut: S.HOOK_OUT },
  arena: { terrible: B.wide, crowdGasps: B.gasp, backSlides: [B.slide, B.slide + 7], wobbleKnocks: [B.tok1, B.tok2, B.tok3] },
  love: { proud: B.you, melt: B.built, hearts: B.love, scoreFlip: [B.zero2, B.zero2 + 4], koalaBlink: B.blinkK1 },
  sundown: { drops: [B.sun0, B.sun1] },
  // THE PAPER WORLD: the pop-up book, the three sheets land, each folds itself in three folds, the packets hop, they pop open
  paper: { popup: [B.popup - 2, B.popup + 20], sheetsLand: { frog: B.sheets, bird: B.sheets + 2, ele: B.sheets + 4 },
    folds: Object.fromEntries([["bird", 2], ["frog", 0], ["ele", 4]].map(([w, d]) => [w, [0, 0.3, 0.6, 0.8, 1].map((u) => R(B.fold0 + 1.5 * d + 34 * u))])), packetLands: Object.fromEntries(BW.map((w) => [w, lands((f) => beast(w, f)?.hop ?? 1, 296, 321, 0.03)])),
    popOpen: { frog: B.ugly, bird: B.ugly + 3, ele: B.ugly + 5 }, boardUp: [405, 411], five: [B.cents, B.cents + 4], droop: B.droop, makersMelt: [449, 452], boardUp23: [484, 487], twentyThree: [B.price23 - 2, B.price23 + 2], confetti: B.price23 + 2 },
  gala: { rollIn: [B.roll0, B.rollStop], frameFalls: [B.frameGo, B.frameLand], frameLands: B.frameLand, tears: B.tears },
  ending: { crowdMelts: B.your, koalaBlink: B.blinkK2, bubble: B.bubble, tell: B.tell, labelsOff: B.labelsOff },
  // THE LAST LAUGH: the leaf falls, it lands, held breath, everything falls apart, all freeze, he looks, he beams, the koala blinks, 0.1, the blocks stack themselves
  laugh: { leaf: [B.leaf0, B.leafLand], creak: [B.creak, B.fall], crash: B.fall, blocksLand: [1.5, 0.6, 2.2, 1.2, 0.4, 0, 0, 0.8].map((s, i) => ({ block: names[i], land: R(B.fall + s + [6, 6, 7, 6, 5, 7, 8.5, 7][i]) })), freeze: [B.fallen, B.proud], look: B.look, proud: B.proud, koalaShot: B.koala2, koalaBlink: B.blinkK3, flip01: [B.flip01, B.flip01 + 4], restack: B.restack, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), wobble: per((f) => S.wobbleAt(f)), slide: per((f) => S.slideAt(f)), sun: per((f) => (arena(f) ? S.sunAt(f) : 0)), leafY: per((f) => S.leafAt(f)?.p[1] ?? 0), roll: per((f) => (S.shotAt(f).place === "gala" ? S.rollAt(f) : 0)), prizeY: per((f) => (S.shotAt(f).place === "gala" ? S.prizeAt(f).y : 0)), glory: per((f) => S.gloryAt(f)), board: per((f) => S.boardAt(f)),
    fold: per((f) => (S.shotAt(f).place === "paper" ? beast("frog", f)?.fold ?? 0 : 0)), droop: per((f) => beast("frog", f)?.droop ?? 0), pride: per((f) => beast("frog", f)?.pride ?? 0), beanHop: per((f) => pose("bean", f).hop), miniHop: per((f) => pose("mini", f).hop), frogHop: per((f) => beast("frog", f)?.hop ?? 0),
    on: Object.fromEntries(S.FOLKS.map((w) => [w, F.map((f) => (S.placeOf(w, f) && S.inShot(id(f)).includes(w) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
