// node out/moon/cues.mjs [out.json]: beats, events + per-frame tables of "Moon" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/moon";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), W = Object.keys({ bean: 1, pal: 1, ada: 1, fox: 1 });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: S.BEAT, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, moon: S.MOON_EV, frame: S.FRAME_EV, fox: S.FOX_BEATS, argue: S.ARGUE, flash: S.BEAT.flash, print: { up: S.BEAT.printUp, land: S.BEAT.printLand, cut: S.BEAT.printCut },
  houses: S.LIGHT_F.map((f, i) => ({ i, f, x: S.HOUSES[i].x })), roll: { windup: 570, start: 577, down: S.BEAT.roll1, settled: 600, hat: S.BEAT.hatOff }, laugh: { rise: S.BEAT.rise, ears: S.BEAT.ears, eye: S.BEAT.eye, loopCut: S.BEAT.loopCut }, bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { night: F.map((f) => R(S.nightAt(f))), sun: F.map((f) => R(S.sunAt(f))), flash: F.map((f) => R(S.flashAt(f))), roll: F.map((f) => R(S.rollAt(f))), moonX: F.map((f) => R(S.moonShown(f)[0])), moonY: F.map((f) => R(S.moonShown(f)[1])), moonD: F.map((f) => R(S.moonShown(f)[2])), cheek: F.map((f) => R(S.moonFace(f).cheek)),
    lit: F.map((f) => R(S.HOUSES.reduce((a, _h, i) => a + S.houseAt(i, f).lit, 0) / S.HOUSES.length)), ball: F.map((f) => R(S.laughAt(f).up)), foxTilt: F.map((f) => R(S.poseAt("fox", f / S.FPS).lean)), on: Object.fromEntries(W.map((w) => [w, F.map((f) => (S.poseAt(w, f / S.FPS).on ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
