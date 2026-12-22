// node out/cheese/cues.mjs [out.json]: beats, events + per-frame tables of "Cheese" for audio/build.py (read LIVE from the picture; nothing typed here)
import { build } from "/home/user/remotion-demo/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/remotion-demo/src/videos/cheese";
const r = await build({ stdin: { contents: `export * from "./story"; export { actAt } from "./cast_ce_act";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4);
const goat = (f) => { const p = S.goatSpot(f); if (!p) return null; let a = null; try { a = S.actAt("goat", f / S.FPS); } catch { a = null; } return a ?? S.poseAt("goat", f / S.FPS); };
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, beatP: S.BEAT_P, beatsN: S.TOTAL / S.BEAT_P, beats: S.BEAT, cuts: S.CUTS, words: S.WF,
  reps: S.REPS.map(({ f, k, fresh, pic, cents, echo }) => ({ f, k, fresh, pic, cents, echo })), pics: S.PICS, hops: S.HOPS, letters: S.LETTERS.map(({ i, ch, bites, eaten }) => ({ i, ch, bites, eaten })),
  cellHits: S.CELL_HITS, cellOut: S.CELL_OUT, cellN: S.CELL_P.length, noises: S.NOISES.map(({ f0, h, bounce, tone }) => ({ f0: R(f0), h: R(h), bounce: R(bounce), tone: R(tone) })),
  lands: S.LANDS.map(({ f, kind, p, w, kick }) => ({ f, kind, x: R(p[0]), w: R(w), kick: R(kick) })), goatBeats: S.GOAT_BEATS, push: S.PUSH,
  frames: { fresh: F.map((f) => R(S.freshAt(f))), fog: F.map((f) => R(S.fogAt(f))), goatIn: F.map((f) => (S.goatSpot(f) ? 1 : 0)), chew: F.map((f) => R(goat(f)?.chew ?? 0)), chevron: F.map((f) => R(S.arrowAt(f / S.FPS).k)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
