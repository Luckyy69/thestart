// node out/cradle/cues.mjs [out.json]: beats, events + per-frame tables of "Cradle" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/cradle-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/cradle";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), pl = (f) => S.shotAt(f).place, id = (f) => S.shotAt(f).id, pose = (w, f) => S.poseAt(w, f / S.FPS), film = (c) => (c < 0 ? c + S.TOTAL : c);
/** the turning points + the middles of a slow swing inside a..b */
const turns = (fn, a, b) => { const T = []; for (let f = a + 1; f < b - 1; f++) { const p = fn(f - 1), q = fn(f), n = fn(f + 1); if ((q - p) * (n - q) < 0 && Math.abs(q) > 0.004) T.push({ f, side: q > 0 ? "right" : "left", rad: R(q) }); } return T; };
const hookHops = []; for (let k = 0; ; k++) { const c = S.C0 + k * S.BOUNCE.p; if (c >= S.SHOTS[0].b) break; hookHops.push(R(film(c))); }
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE ROCK: one swing (right -> left -> right) = rock.period frames = 8 beats; right-hand turning points at rock.peak + n * period
  rock: { period: S.ROCK_P, peak: S.ROCK_PEAK, turns: turns((f) => S.rockAt(f), 0, S.TOTAL) },
  // THE HOOK runs from frame 804 through the seam to 40: bean bounces on his seat; the car rolls all the time
  hook: { starts: S.TOTAL + S.C0, beanLands: hookHops, looksRight: 9, looksLeft: 20, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  drop: { falls: [B.drop, B.land], lands: B.land },
  fight: { thumps: S.TH, signsPass: S.SIGNS.map((q) => ({ f: q.t, clockFull: q.k })), leftLidFalls: B.one, rightLidFalls: B.other, headSinks: B.nod, jumpsAwake: B.jump, lidsSinkAgain: B.drift, lastFall: B.fall },
  gone: { cheekOnFrame: B.cheek, panelTicks: S.TICKS, tickShows: S.TICKS.map((t) => S.countAt(t)) },
  tunnel: { entry: B.tunIn, dark: B.dark, lamps: [B.lamp1, B.lamp2], out: B.tunOut, night: B.night },
  meter: { popsIn: S.METER_WIN[0], lights: S.METER_L, full: B.full, oneEyeOpens: B.peek, shutAgain: B.shut2, out: S.METER_WIN[1] },
  rocked: { word: B.rock, peak: B.rockPeak },
  lab: { researcher: B.res, adultsSmile: B.adults, bedStarts: B.bedGo, bedTurns: turns((f) => (id(f) === 9 ? S.bedRock(f) : 0), S.SHOTS[8].a, S.SHOTS[8].b), halfShut: B.half, asleep: B.asleep, otherLooksOver: B.side, looksBack: B.back },
  deep: { goesUnder: B.sink, floorsPass: Array.from({ length: S.FLOORS }, (_, i) => F.find((f) => f >= B.sink && S.sinkAt(f) >= (i + 0.95) * S.FLOOR_H) ?? null), landsAtBottom: B.bottom, label: S.LABELS[0].f0 },
  morning: { cardsTurn: S.PICS.map((q) => ({ picture: q.k, f: q.f })), otherShown: B.both, blankCardTurns: S.WRONG },
  sea: { chaos: [B.sea, B.lock0], wavesLock: S.LOCK, miniLocks: S.LOCK[S.RAFT_I], allTogether: B.lockEnd, rhythm: B.rhythm, wavePeriod: S.WAVE_P },
  cosy: { eyeOpens: B.eye3, shut: B.shut3, car: B.car },
  pullOut: { rises: B.up, edgeSeen: B.edge, landsOnCradle: B.cradle, cradleTurns: turns((f) => S.tfAt(f).a, 660, 715) },
  ending: { bubble: S.BUB_WIN[0], bubbleSettled: B.bubble, eyeOpens: B.eye4, shut: B.shut4, tell: B.tell, labelsOff: B.labelsOff },
  // THE LAST LAUGH: calm rolling ... the car stops and five frames of nothing at all, then his eyes snap open; the panel falls back to 0 and the sheep looks at it, at him, at us; the car rolls again = the hook
  laugh: { brakes: [777, B.stop], stops: B.stop, deadStill: [B.stop, B.awake], wideAwake: B.awake, panelResets: B.panel, sheepLooks: { panel: B.panel, him: B.him, us: B.us }, rollsAgain: B.go, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map(pl), look: F.map((f) => S.shotAt(f).look), rock: per(S.rockAt), roll: per(S.rollAt), cradle: per((f) => S.tfAt(f).a), speed: per(S.speedOf), night: per(S.nightAt), count: F.map((f) => S.countAt(f)), bedRock: per(S.bedRock), sink: per((f) => (pl(f) === "deep" ? S.sinkAt(f) : 0)), locked: per((f) => (pl(f) === "sea" ? S.LOCK.reduce((a, _, i) => a + Math.min(1, S.lockK(f, i)), 0) / S.WAVES : 0)), raftY: per((f) => (pl(f) === "sea" ? S.raftAt(f).y : 0)), carY: per((f) => S.carAt(f).y), tunLamp: per((f) => (id(f) === 5 ? S.tunLamp(f) : 0)),
    lids: per((f) => { const p = pose("bean", f); return p.on ? (p.lidL + p.lidR) / 2 : 0; }), beanHop: per((f) => { const p = pose("bean", f); return p.on ? p.hop : 0; }), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
