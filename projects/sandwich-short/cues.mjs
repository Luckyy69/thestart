// node out/sandwich/cues.mjs [out.json]: beats, events + per-frame tables of "Sandwich" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/sandwich";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT;
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS, lands: S.LANDS, ghosts: S.GHOSTS.map(([f, side]) => ({ land: f, side, melt: f + 9 })), lanterns: S.LANT_F, bites: [B.bite0, B.bite2], sag: B.boring + 2, puff: B.pop, freeze: [B.freeze, B.diner2],
  iris: [B.iris0, B.iris1], split: [[B.split0 - 1, 339], [B.split1, B.end]], star: { doors: B.doors, enter: B.enter, hops: [648, 655, 662], arrive: B.arrive }, lampsOut: [590, 594], candy: { bowlIn: B.bowl0, land: B.bowlLand, eaten: B.ate + 3, less: B.less, offended: B.offended, turn: 497 },
  laugh: { gone: B.gone, turn: B.turn, capy: B.capy2, look: B.look, blink: B.blink2, loopCut: B.loopCut }, capyBlink: B.blink1, bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { dusk: F.map((f) => R(S.viewsAt(f).reduce((a, v) => Math.max(a, S.duskAt(v.id, f)), 0))), place: F.map((f) => S.SHOTS[S.viewsAt(f)[0].id - 1].place), views: F.map((f) => S.viewsAt(f).length), count: F.map((f) => R(S.countAt(f))), full: F.map((f) => R(S.fullAt(f))), cloud: F.map((f) => R(S.cloudK(f))), doors: F.map((f) => R(S.doorsAt(f))),
    lamps: F.map((f) => R(S.lampsAt(7, f))), chew: F.map((f) => R(S.capyAt(f).on ? S.capyAt(f).chew : 0)), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.poseAt(w, f / S.FPS).on ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
