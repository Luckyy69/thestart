// node out/parking/cues.mjs [out.json]: beats, events + per-frame tables of "Parking" for audio/build.py
import { build } from "/home/user/remotion-demo/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ entryPoints: ["/home/user/remotion-demo/src/videos/parking/story.ts"], bundle: true, format: "esm", write: false });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +v.toFixed(4);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, beatP: S.BEAT_P, beatsN: S.BEATS, beats: S.BEAT, cuts: S.CUTS, blasts: S.BLASTS, creeps: S.CREEPS, events: S.EVENTS.map(({ f, id, kick }) => ({ f, id, kick })),
  frames: { vol: F.map((f) => R(S.volAt(f))), heard: F.map((f) => R(S.heardAt(f))), bright: F.map((f) => R(S.brightAt(f))), carHop: F.map((f) => R(S.carAt(f).hop)), carSpeed: F.map((f) => R(S.carAt(f).speed)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
