// node out/pigeon/cues.mjs [out.json]: beats, events + per-frame tables of "Baby pigeon" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/pigeon-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/pigeon";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, cut = (n) => S.SHOTS[n - 1].a;
const first = (fn, a = 0, b = S.TOTAL) => { for (let f = a; f < b; f++) if (fn(f)) return f; return null; };
const pig = (f, k) => S.pigsAt(f).find((p) => p.k === k), songs = S.songsAt;
const landings = (get, a, b) => { const o = []; for (let f = a + 1; f < b; f++) if (get(f - 1) > 0.015 && get(f) <= 0.015) o.push(f); return o; };
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS.map((h) => ({ ...h, land: h.f + h.n })), events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK: the whole square turns its heads on one beat; frame 0 is the middle of such a turn
  hook: { headTurns: [B.turn1, B.turn2, B.turn3], headTurnsArrive: [B.turn1 + 4, B.turn2 + 4, B.turn3 + 4], headsTilt: B.tiltAll, million: B.million, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  poster: { shown: cut(2), unrolls: [B.posterDrop, B.posterLand], smacks: B.posterLand, pulse: B.posterPulse, everybodyLooksAway: B.away, whistling: [B.away, cut(4)] },
  spin: { shown: cut(3), beanSpins: B.spin, pigeonsPeek: [B.peek, B.peekEnd] },
  exactly: { shown: cut(4), beanHops: B.exactly + 1, partnerBlinks: B.partnerBlink },
  dusk: { shown: cut(5), sunSinks: [B.sunGo, B.sunGone], windowRowsLight: B.rows, lampOn: B.lamp },
  hiding: { shown: cut(6), cameraTravelsUp: [B.up, B.top], babiesFreeze: B.freeze, babiesClose: cut(7), lookAtEachOther: B.lookEach, sink: B.sink, peekUpAgain: B.peekUp },
  month: { shown: cut(8), calendarDrops: 306, leafFlips: S.FLIPS, days: S.FLIPS.map((_, i) => i + 2), pulse: B.monthPulse },
  songbirds: { shown: cut(9), pack: B.pack, leave: B.go, hopLandings: [...new Set(songs(cut(9)).flatMap((s) => landings((f) => songs(f).find((q) => q.key === s.key)?.hop ?? 0, B.go, 404)))].sort((a, b) => a - b), gone: first((f) => !songs(f).length, B.go), cameraToPigeons: [383, 396] },
  fullNest: { shown: cut(10), motherOut: B.momOut, day28: B.full28 },
  door: { shown: cut(11), jerks: B.doorJerk, rises: [B.doorUp, B.doorTop], atTheTop: B.doorTop, stepOut: cut(12), step1: B.step1, ledgeSags: [B.step1, B.full, B.size], full: B.full, size: B.size },
  grownup: { shown: cut(13), partnerLooks: B.partnerLook, crowdKnows: B.crowdKnows, closeUp: cut(14), slowBlink: B.slowBlink, sideLook: B.sideLook, reveal: cut(15), wind: [B.wind, B.hatOff], hatOff: B.hatOff, tuftPops: B.tuftPop, clueBeak: B.clueBeak, clueNeck: B.clueNeck, beanTurnsHead: [B.headTurn, B.headThere] },
  mother: { shown: cut(16), bubble: S.BUB_WIN[0], shadow: B.shade, lands: B.momLand, tell: S.TELL_WIN[0], pats: [B.tidy1, B.tidy2], tuftSpringsUp: B.spring, labelsOff: B.labelsOff },
  // THE LAST LAUGH (no words after 752): her look, the hat drops from the wind onto his head, BEAN blinks, looks at us, back to work = frame 0
  laugh: { shown: cut(18), motherLooks: B.momLooks, hatFalls: [B.hatFall, B.hatLand], hatOn: B.hatLand, beanBlinks: B.blink1, beanLooksAtUs: B.toLens, everybodyBackToWork: B.crowdBack, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), crowdYaw: per((f) => pig(f, "crowd")?.yaw), partnerHop: per((f) => pig(f, "partner")?.hop), motherHop: per((f) => pig(f, "mom")?.hop), motherReach: per((f) => pig(f, "mom")?.reach), babyHop: per((f) => pig(f, "baby")?.hop), poster: per((f) => S.posterAt(f).k), sunY: per((f) => (id(f) === 5 ? S.sunAt(f)[1] : 0)), lamp: per(S.lampAt), day: per((f) => S.dayAt(f).d), grow: per(S.growAt), door: per((f) => (S.shotAt(f).place === "door" ? S.doorAt(f) : 0)), sag: per((f) => S.sagAt(f)[0]), songbirds: per((f) => songs(f).length), camY: per((f) => S.camAt(id(f), f).pos[1]), beanHop: per((f) => { const p = S.poseAt("bean", f / S.FPS); return p.on ? p.hop : 0; }) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
