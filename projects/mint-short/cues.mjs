// node out/mint/cues.mjs [out.json]: beats, events + per-frame tables of "Mint" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/mint";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.viewsAt(f)[0].id, per = (fn) => F.map((f) => R(fn(f) ?? 0));
const place = (f) => S.SHOTS[id(f) - 1].place;
// the frames on which a value crosses .5 upwards
const rises = (fn) => F.filter((f) => f > 0 && fn(f) >= 0.5 && fn(f - 1) < 0.5);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  mint: { hop: B.mintHop, in: B.mintIn, trickHop: B.trickHop, trick: B.trick, wink: B.wink, walk: [B.mintWalk, B.mintStop], slide: [B.slide, 363] },
  glass: { hop: B.glassHop, up: B.glassUp, tip: B.glassTip, off: B.glassOff, land: B.glassLand, thaw: [B.thaw, B.thawed] },
  freeze: { f: B.freeze, cube: B.cube, cracks: [B.crack1, B.crack2, B.crack3], burst: B.burst },
  sunset: { from: B.sink, to: 246 }, lanterns: [0, 1, 2, 3, 4].map((i) => R(B.lamps + 2.6 * i)),
  // the cold sensors: when each one lights up (r = shelf from below, c = column from the left)
  sensors: S.BOXES.map((b, i) => ({ f: S.ON_F[i], r: b.r, c: b.c, x: b.x })).sort((a, b) => a.f - b.f), display: { flip: [369, 377], snow: 373 },
  alarm: { on: B.alarm, off: B.but + 2 }, ice: { land: B.ice, tip: B.tip, tipped: B.tipped }, sunSign: B.sun,
  field: { drop: B.drop, army: B.army, puff: B.puff, bugs: B.bugs, turn: B.turn, faint: B.faint, down: B.faint + 6 },
  bath: { turn: B.bug, spray: B.spray, peek: B.peek, flee: B.flee, lens: B.lens },
  laugh: { start: B.laugh, atBowl: B.atBowl, seeBean: B.seeBean, seeLens: B.seeLens, eat0: B.eat0, eat: B.eat, storm: B.storm, bliss: B.bliss, loopCut: B.loopCut }, slideP: [B.slideP, B.atBowl], bubWin: S.BUB_WIN, tellWin: S.TELL_WIN, labelsOff: B.labelsOff,
  frames: { place: F.map(place), heat: per((f) => S.heatAt(id(f), f)), frost: per((f) => (place(f) === "isle" ? S.frostAt(f) : 0)), freeze: per((f) => { const q = S.freezeAt(id(f), f); return q.k * Math.min(1, q.r / 12); }), dusk: per((f) => S.duskAt(id(f), f)),
    sensorsOn: per((f) => (place(f) === "room" ? S.BOXES.reduce((a, _q, i) => a + S.boxAt(i, f).on, 0) / S.BOXES.length : 0)), alarm: per((f) => (place(f) === "brain" ? S.alarmAt(f) : 0)), storm: per((f) => S.stormAt(f)), foam: per((f) => S.foamAt(f).k),
    beetles: F.map((f) => (place(f) === "field" ? S.beetlesAt(f).length : 0)), beetleStep: per((f) => (place(f) === "field" ? Math.max(0, ...S.beetlesAt(f).map((b) => b.hop)) : 0)), mintX: per((f) => { const m = S.mintAt(f); return m.on ? m.p[0] - (place(f) === "room" ? S.ROOM[0] : 0) : 0; }),
    on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) && S.inShot(id(f)).includes(w) ? 1 : 0))])) } };
o.beetleHops = rises((f) => (place(f) === "field" ? Math.max(0, ...S.beetlesAt(f).map((b) => b.hop)) : 0) / 0.04);
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
