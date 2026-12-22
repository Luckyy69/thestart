// node out/queue/cues.mjs [out.json]: beats, events + per-frame tables of "Queue" for audio/build.py (read LIVE from the picture; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/queue";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), L3 = [0, 1, 2];
/** the gates that fall asleep IN VIEW: the eye goes from > .5 to <= .5 inside a gate shot; f = the first frame it sinks */
const naps = [];
for (const [a, b] of [[S.BEAT.gateCut, S.BEAT.river], [S.BEAT.laugh, S.BEAT.loopCut]]) for (const l of L3) for (let f = a + 1; f < b; f++)
  if (S.gateAt(l, f - 1).eye > 0.5 && S.gateAt(l, f).eye <= 0.5) { let g = f; while (g > a && S.gateAt(l, g - 1).eye > S.gateAt(l, g).eye) g--; naps.push({ lane: l, f: g }); }
/** the toy cars of the next lane that fall back past OUR car */
const carPass = [];
for (let f = S.BEAT.screen + 1; f < S.BEAT.jealous; f++) { const A = S.trafficAt(f - 1).cars, B = S.trafficAt(f).cars, me = B.find((c) => c.me).y; B.forEach((c, i) => { if (!c.own && A[i].y > me && c.y <= me) carPass.push(f); }); }
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, beatP: S.BEAT_P, beatsN: S.BEATS, beats: S.BEAT, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, moves: S.MOVES, rounds: S.ROUNDS, hops: S.HOPS,
  turtle: S.TURTLE_BEATS, events: S.EVENTS, passes: S.PASSES(), naps, carPass, bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { go: L3.map((l) => F.map((f) => R(S.laneAt(l, f).go))), speed: L3.map((l) => F.map((f) => R(S.laneAt(l, f).v))), eye: L3.map((l) => F.map((f) => R(S.gateAt(l, f).eye))),
    spin: F.map((f) => R(S.spinAt(f))), night: F.map((f) => R(S.nightAt(f))), slow: F.map((f) => R(S.slowAt(f))), beam: F.map((f) => R(S.beamAt(f).k)), beamX: F.map((f) => R(S.beamAt(f).x)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
