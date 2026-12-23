// node out/keys/cues.mjs [out.json]: beats, events + per-frame tables of "Keys" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/keys";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.viewsAt(f)[0].id, per = (fn) => F.map((f) => R(fn(f)));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  plops: S.PILE.filter((q) => q[7] >= 0).map((q) => ({ f: q[7], kind: q[0], x: q[1] })), shout: { f: B.shout, end: 157, echoes: S.ECHOES.map(([f, x, y, z]) => ({ f, x, y, z })) }, windows: S.NEIGH_F, bounces: S.BOUNCE.map(([f, x]) => ({ f, x })), sweep: S.SWEEP.map(([f, i]) => ({ f, kind: S.PILE[i][0] })),
  duck: { bubble: B.name - 5, glow: B.spot, fly: 446, land: B.full }, keyFlight: { up: 673, top: 684, hat: B.hatLand }, confetti: [B.full, B.picture, B.smart],
  laugh: { start: B.laugh, hop1: [B.hop1, B.hop1 + 7], hop2: [B.hop2, B.hop2 + 7], creak: B.creak, open: B.open, blink: B.blink1, loopCut: B.loopCut }, bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.SHOTS[id(f) - 1].place), aurora: per((f) => S.auroraAt(id(f), f)), joy: per((f) => S.joyAt(id(f), f)), windows: per((f) => S.NEIGH_F.reduce((a, _q, i) => a + S.neighAt(i, id(f), f), 0) / S.NEIGH_F.length), barAda: per((f) => S.barsAt(f).ada), barPal: per((f) => S.barsAt(f).pal), wake: per((f) => S.wakeAt(f)), lamp: per((f) => S.lampAt(f).k), door: per((f) => S.doorAt(f)), strap: per((f) => S.keysAt(f).strap), keys: F.map((f) => S.keysAt(f).mode),
    on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) && S.inShot(id(f)).includes(w) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
