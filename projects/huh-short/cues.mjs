// node out/huh/cues.mjs [out.json]: beats, events + per-frame tables of "What?!" for the sound (read LIVE from the picture's story.ts; nothing about timing typed here except where noted). Copy: projects/huh-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/huh";
const r = await build({ stdin: { contents: `export * from "./story"; export { WEF } from "./words";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b;
const board = (f, w) => S.boardsAt(f).find((b) => b.w === w), first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null, span = (w, n) => [first((f) => board(f, w), cut(n), end(n)), last((f) => board(f, w), cut(n), end(n))];
const inBetween = (a, b) => Array.from({ length: S.BEATS }, (_, k) => R(k * S.BEAT_P)).filter((f) => f >= a && f < b), pose = (w, f) => S.poseAt(w, f / S.FPS);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  // THE HOOK: the bubble WANT PIZZA? stands in frame 0 (it came up during the last frames of the film: the loop runs into it)
  hook: { WANTPIZZA: 0, beanNods: B.nods, bubble: span("want", 1), textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  say: { shown: cut(2), smileFreezes: B.freeze, eyesBlink: [B.blinkL, B.blinkR], windsUp: B.wind },
  what: { shown: cut(3), WHAT: B.what, maneBlowsBack: B.mane, hatJumps: B.hatUp, hatLands: B.hatDown },
  yes: { shown: cut(4), hatTip: B.tip, lionInhales: [B.inhale, B.yes1], dots: B.dots1.slice(1), YES: B.yes1, dotsSquashed: B.dotsGone1, lionBrow: B.brow1 },
  ornot: { shown: cut(5), lookAtEachOther: B.lookEach, lookAtUs: B.lookCam, bothBlink: B.blinkBoth, NOT: B.not, dotsAgain: B.dots2, dotsGone: B.dotsGone2 },
  weird: { shown: cut(6), sunDrops: B.sunSets, windowsOn: B.lampsOn, hatchPops: B.hatch, shutterUp: B.shutter, dive: [B.dive, end(6)] },
  hears: { shown: cut(7), bubbleSailsIn: [B.bubIn, B.bubLand], LANDS: B.bubLand, lampDing: B.lampOn, shutterDown: [256, 262] },
  daydream: { shown: cut(8), staffHops: B.staffHop, belt: [cut(8), end(8)] },
  recorded: { shown: cut(9), staffJump: B.staffJump, STAMP: B.recorded, proud: B.proud },
  shelf: { shown: cut(10), bubbleLifts: [B.bubUp, B.bubShelf], onShelf: B.bubShelf, lampsLight: B.lamps },
  seconds: { shown: cut(11), LAMPSOUT: B.out },
  wakes: { shown: cut(12), slowMotion: [cut(12), end(12)], dots: B.dots3, WAKES: B.wake, gulp: B.gulp },
  replay: { shown: cut(13), crouch: B.crouch, leap: B.leap, REPLAY: B.replay, bubbleShootsUp: B.bubGo, mailFlood: [B.flood, end(13)], staffHopsOnBeat: inBetween(B.replay, end(13)) },
  rude: { shown: cut(14), dots: B.dots4, YES: B.yes2, lionOffended: B.offended, hatTilts: B.hatTilts, eyebrow: B.rude },
  buffering: { shown: cut(15), blocksStart: first((f) => S.mosaicAt(f).k > 0.02, cut(15)), BUFFERING: B.buffering, frozen: [B.buffering, B.unfreeze], blocksGone: first((f) => S.mosaicAt(f).k < 0.02, cut(16)) },
  // THE LAST LAUGH: the pizza box slides in and opens; SHARE?; the lion: WHAT?!; BEAN deadpan; 99% ... 100%; the picture breaks into blocks and is frame 0 again
  laugh: { shown: cut(16), boxFliesIn: [B.boxIn, B.boxLands], BOXLANDS: B.boxLands, comment: S.BUB_WIN[0], boxOpens: B.boxOpens, bothBlissful: B.bliss, tell: S.TELL_WIN[0], labelsOff: B.labelsOff, SHARE: B.share, lionNods: B.lionNods, LIONWHAT: B.whatL, smallBar: first((f) => S.barAt(f), B.whatL), beanDeadpan: B.deadpan, FULL: B.full, blocks: B.mosaic, restart: B.swap, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), dusk: per(S.duskK), windows: per(S.winLampAt), mosaic: per((f) => S.mosaicAt(f).k), hatch: per((f) => S.earAt(f).k), shutter: per((f) => S.earAt(f).up), duckX: per(S.duckAt), lamps: F.map((f) => S.lampsAt(f).map(R)), button: per(S.btnAt), flash: per(S.flashAt), bubbleY: per((f) => S.bubAt(f)?.p[1]), robotHop: per((f) => S.robotAt(f)?.hop), robotBar: per((f) => S.robotAt(f)?.bar), staffHop: F.map((f) => S.staffAt(f).map((q) => R(q.hop))), box: per((f) => S.boxAt(f)?.open), boxGlow: per((f) => S.boxAt(f)?.glow), hatUp: per((f) => pose("lion", f)?.hatY), blow: per((f) => pose("lion", f)?.blow), boards: F.map((f) => S.boardsAt(f).map((b) => b.w)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
