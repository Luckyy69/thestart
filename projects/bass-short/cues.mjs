// node out/bass/cues.mjs [out.json]: beats, events + per-frame tables of "Bass" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/bass";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, T = S.TOTAL, per = (fn) => F.map((f) => R(fn(f) ?? 0));
const first = (a, b, ok) => { for (let f = a; f < b; f++) if (ok(f)) return f; return null; }, film = (f) => (f < 0 ? f + T : f), inS = (id, f) => f >= S.SHOTS[id - 1].a && f < S.SHOTS[id - 1].b;
const id = (f) => S.shotAt(f).id, place = (f) => S.shotAt(f).place;
// the beat grid: beat k starts at frame k * beatP = sample k * beatSamples (beat 0 = frame 0 = sample 0; the loop closes on the grid)
const grid = Array.from({ length: S.BEATS }, (_, k) => ({ k, frame: R(k * S.BEAT_P), sample: Math.round(k * S.BEAT_SAMPLES), t: R((k * S.BEAT_P) / S.FPS), shot: id(Math.min(T - 1, Math.round(k * S.BEAT_P))) }));
// the stage music: 1 = the festival music plays, 0 = the lights are out (silence but for what the picture shows)
const light = per((f) => (place(f) === "lagoon" ? S.lightsAt(f) : 0)), blink = (who) => F.filter((f) => f && S.hippoAt(f).on && S.hippoAt(f - 1).on && S.hippoAt(f).lid > 0.9 && S.hippoAt(f - 1).lid <= 0.9);
const o = { total: T, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beat0: 0, beatsN: S.BEATS, loopN: S.LOOP_N, grid, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, looks: S.LOOK_RAMPS,
  hops: S.HOPS.map((h) => ({ ...h, land: h.f + h.n })), events: S.EVENTS.map((e) => ({ ...e, film: film(e.f) })),
  hook: { out: S.HOOK_OUT, pulse: S.HOOK_PULSE, bodyFreezes: B.freeze, bodyBreaksLoose: B.thaw, bouncesOut: B.bounceOut },
  buttons: { down: [B.press1, B.press2], lampFull: [first(B.press1, 79, (f) => S.buttonAt(f).k >= 0.98), first(B.press2, 463, (f) => S.buttonAt(f).k >= 0.98)] },
  festival: { move: B.move, lightsOff: B.lightsOff, lightsDark: first(B.lightsOff - 4, 131, (f) => S.lightsAt(f) < 0.05), crowdFreezes: B.lightsOff, ringReachesBean: B.ringHits, bodyStartsAlone: first(B.ringHits, 168, (f) => f > B.ringHits + 9) },
  sunset: { sinks: [B.sunset, B.sunGone], ringsGlow: B.glow, nightWide: B.wideNight, ladyDances: [S.SHOTS[7].a, S.SHOTS[7].b] },
  dive: { from: B.dive, bottom: B.bottom, to: S.SHOTS[9].b }, listen: { from: B.listen, silentRingPasses: B.silentRing, to: S.SHOTS[10].b },
  sign: { on: [B.on1, B.on2], off: [B.off1, B.off2], flips: S.FLIPS },
  scale: { label: B.twelve, barGrows: [first(463, 526, (f) => S.moreAt(f) > 0.02), first(463, 526, (f) => S.moreAt(f) >= 0.98)] }, group: { from: B.nobody }, why: B.why,
  room: { waveRollsIn: B.bassWave, tipsFrom: first(590, 665, (f) => Math.abs(S.rollAt(f)) > 0.02), shakes: B.shakes, balance: B.balance, extremes: F.filter((f) => f > 600 && f < 664 && S.rollK(f) > 0.3 && Math.abs(S.rollAt(f)) >= Math.abs(S.rollAt(f - 1)) && Math.abs(S.rollAt(f)) > Math.abs(S.rollAt(f + 1))) },
  close: { from: B.close, givesIn: B.givein }, big: { from: B.big, waveLifts: [B.lift, B.liftTop], height: S.LIFT, spin: B.spin },
  end: { bubble: B.bubble, tell: B.tell, labelsOff: B.labelsOff, laugh: B.laugh, silenceFrom: B.laugh, hippoSinks: B.sink, oneRing: B.ring, bodyBouncesAlone: B.starts, lightsOn: B.lights, crowdRises: B.rise, crowdUp: S.RAFTS.filter((q) => S.crowdUp(q, T - 16) < -0.1).map((q) => ({ raft: q.id, up: first(T - 22, T, (f) => S.crowdUp(q, f) > -0.15) })) },
  hippo: { blinks: blink() }, bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { shot: F.map(id), place: F.map(place), beat: per((f) => S.beatOf(f)), pulse: per((f) => S.pulse(f)), lights: light, on: per((f) => (inS(12, f) || inS(13, f) ? S.onAt(f) : 0)), hippoSink: per((f) => (S.hippoAt(f).on ? S.hippoAt(f).sink : 0)), button: per((f) => (S.hippoAt(f).on ? S.buttonAt(f).k : 0)), swell: per((f) => S.swellAt(f)), sun: per((f) => (inS(6, f) ? S.sunAt(f) : 0)), roll: per((f) => S.rollAt(f)), bar: per((f) => (inS(15, f) ? S.moreAt(f) : 0)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
