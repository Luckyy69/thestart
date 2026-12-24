// node out/watched/cues.mjs [out.json]: beats, events + per-frame tables of "Watched" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/watched-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/watched";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), pl = (f) => S.shotAt(f).place, id = (f) => S.shotAt(f).id, pose = (w, f) => S.poseAt(w, f / S.FPS), film = (c) => (c < 0 ? c + S.TOTAL : c);
const hopN = (B.birdSit - B.birdGo) / 5;
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK runs from frame 803 through the seam: twelve boxes land on the cap one after the other (hook clock c < 0 = frame 812 + c), the last one at beats.last
  hook: { boxLands: S.BOXES.map((_, i) => R(film(S.landOf(i)))), last: B.last, wave: [B.last, B.last + 5], glance: 17, toss: { dip: [B.toss - 3, B.toss], takeOff: B.toss, beanLands: B.toss + 8, halfTurns: S.TURNS.map((t, i) => (t ? i : -1)).filter((i) => i >= 0), boxLands: S.BOXES.map((_, i) => R(S.tossL(i))), smile: B.tossEnd + 1 }, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  stroll: { steps: [45, 48], spin: [B.spin, B.spinEnd], spinLands: B.spin + 8 },
  bird: { hops: Array.from({ length: 5 }, (_, i) => R(B.birdGo + (i + 1) * hopN)), sits: B.birdSit, seatLight: B.seat, eyes: B.eyes, blink: B.birdBlink, headTilt: [B.birdTilt, B.birdTilt + 4] },
  nerves: { oneEye: B.peek, seesIt: B.look, swayStarts: B.wob },
  walk: { stiffSteps: [189, 194, 200], backwards: [B.back, B.freeze], feetCross: B.freeze },
  human: { blinkLeft: B.blinkL, blinkRight: B.blinkR, smileOn: [B.on1, B.on2], smileOff: [B.off1, B.off2] },
  roof: { lidSlides: [B.lid, B.lidShut], lidShut: B.lidShut, lamps: F.filter((f) => f >= B.lamps && f < 290 && Array.from({ length: 24 }, (_, i) => B.lamps + (B.lampsEnd - B.lamps) * (i / 24)).some((q) => q > f - 1 && q <= f)), eyebrow: B.brow },
  study: { ballHop: B.ballHop, slalom: [324, 364], signFlip: [B.sign, B.sign + 6], looksDown: B.gaze, blocks: S.CONEF.map(([, f]) => ({ jumps: f, lands: f + 9 })), stumble: B.worse, worse: S.LABELS[0].f0, parade: [B.parade, 523], notice: B.notice, better: S.LABELS[1].f0, betterHop: [B.better, B.better + 9] },
  cockpit: { hum: [B.cock, 577], signLights: B.auto, alarm: [B.alarm, 628], signOff: B.wheelGo, wheelFalls: [B.wheelGo, B.wheel], wheelLands: B.wheel, tilt: [B.wheel, 628] },
  shyBox: { slidesOut: [B.slide, B.slide + 9], eyesUp: B.slide + 6, birdLooks: [B.slide + 3, B.slideBack + 6], slidesBack: [B.slideBack, B.slideBack + 5], relief: B.slideBack + 6 },
  thoughts: { cubesLand: S.CUBES.map((c) => R(c.land)), roofBump: B.bump },
  collapse: { letGo: B.tip, boxLands: S.FALLS.map((q) => q.L), cubesBurst: S.CFALL.slice(0, -1).map((q) => q[3]), cubeOnBird: S.CFALL.at(-1)[3], boom: B.boom },
  ending: { bubble: S.BUB_WIN[0], bubbleSettled: B.bubble, tell: B.tell, birdTurns: [B.turn, B.turn + 6], birdLeaves: B.leave, seatLightOff: [B.seatOff, B.seatOff + 4], labelsOff: B.labelsOff, boxesRise: S.BACK.map((q) => R(q.t0)), boxesBack: S.BACK.map((q) => R(q.L)), breathesOut: B.breathe },
  // THE LAST LAUGH: calm, the tower perfect ... the light: the circus is FULL, all heads turn in one movement, gulp, the tower tips, back to frame 0
  laugh: { quiet: [B.perfect, B.full], lightsOn: B.full, heads: [B.heads, B.headsEnd], gulp: B.gulp, tips: [B.over, 803], hookStarts: S.TOTAL + S.C0, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map(pl), look: F.map((f) => S.shotAt(f).look), nerve: per(S.nerveAt), swayTop: per((f) => (pl(f) === "circus" ? S.swayAt(f, S.TOWER_H) : 0)), tip: per(S.tipAt), lid: per((f) => (pl(f) === "circus" ? S.lidOf(f) : 0)), lidUp: per((f) => (pl(f) === "circus" ? S.lidUp(f) : 0)), lamp: per((f) => (pl(f) === "circus" ? S.lampAt(f, 0.5) : 0)), seat: per(S.seatK2), sign: per((f) => (id(f) === 11 ? S.signAt(f) : 0)), parade: per((f) => (S.paradeAt(f).on ? S.paradeAt(f).x : 0)), auto: per((f) => (pl(f) === "cock" ? S.autoAt(f) : 0)), alarm: per(S.alarmAt), wheelY: per((f) => (S.wheelAt(f).on ? S.wheelAt(f).y : 0)), tilt: per(S.worldTilt), heads: per((f) => (S.crowdAt(f).on ? S.headsAt(f, 0.5) : 0)),
    beanHop: per((f) => pose("bean", f).hop), birdY: per((f) => (S.pigeonAt(f).on ? S.pigeonAt(f).p[1] : 0)), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
