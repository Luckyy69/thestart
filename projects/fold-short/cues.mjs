// node out/fold/cues.mjs [out.json]: beats, events + per-frame tables of "42 FOLDS to the MOON" for the sound (read LIVE from the picture's story.ts). Copy: projects/fold-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/fold";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const foldsOf = (n) => S.FOLDS.filter((q) => q[0] >= cut(n) - 1 && q[0] < end(n)).map(([f, , k]) => ({ f, strength: k })), prop = (f, k) => S.propsAt(f).find((p) => p.k === k), first = (fn) => F.find(fn) ?? null;
// every label that pops up: its text, the frame it starts, the frame it is gone
const labels = []; for (const f of F) for (const p of S.propsAt(f)) if (p.k === "label" && p.s > 0.02) { const l = labels.find((q) => q.key === p.key && q.to === f - 1); if (l) l.to = f; else labels.push({ key: p.key, text: p.text, from: f, to: f }); }
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beats: B, shots: S.SHOTS, cuts: S.SHOTS.slice(1).map((s) => s.a), words: S.WF, wordEnds: S.WEF, events: S.EVENTS, folds: S.FOLDS.map(([f, , k]) => ({ f, strength: k })), labels,
  hook: sh(1, { FOLDS: foldsOf(1), wingsSwingUnder: [[7, 11.5], [18, 22.5]], beanAndBlockHop: "from each fold, lands 8 frames later", textOut: S.HOOK_OUT }),
  roof: sh(2, { FOLDS: foldsOf(2), ROOFOUT: B.roofOut }), town: sh(3, { FOLDS: foldsOf(3) }),
  moon: sh(4, { MOONCOMES: [B.moon - 3, B.moon], blinks: B.blinkM }), double: sh(5, { DOUBLES: B.dbl }), twice: sh(6, { board: B.twice, THICK: B.thick, FOLDS: foldsOf(6) }),
  ten: sh(7, { GROWS: B.grow10, eyeToEye: B.eye10 }), hand: sh(8, { board10CM: B.cm, HAND: B.hand }), twenty: sh(9, { FOLDS: foldsOf(9) }),
  tower: sh(10, { RISES: [279, 284], offended: B.glare, leftBehind: B.past, FOLDS: foldsOf(10) }), thirty: sh(11, { FOLDS: foldsOf(11), score5: 322, outOfTheClouds: [322, 342] }),
  space: sh(12, { FLOATS: B.space, capLiftsOff: 344, pigFloats: B.pigUp }), dock: sh(13, { MOONJOLTS: [366, 374, 382], DOCK: B.dock, MATLANDS: B.mat }), hello: sh(14, { bow: [B.bow, 417], moonHappy: B.moon2 }),
  seven: sh(15, { STOMPS: [B.try1, 441], SEVEN: B.seven, paperOpensEyes: B.face }), fight: sh(16, { paperGathers: [B.gather, end(16)], trembles: [464, end(16)] }), back: sh(17, { BACK: B.back, boardNO: 481, flip: [B.back, B.flipEnd], LANDS: B.flipEnd }),
  far: sh(18, { moonWaves: [B.wave, B.waveB], FAR: B.far }), togo: sh(19, { BOARD35: B.board35 }), short: sh(20, { SHORT: B.short, score7: B.score7 }),
  laugh: sh(21, { moonPressesTheSheet: [598, 603], MOONFOLDS: B.foldM, moonGone: B.moonGone, bothLookUp: B.lookUp, sheetFalls: [B.drop, B.land], SHEETLANDS: B.land, bubble: [B.bubble, B.bubbleOff], sheetSlidesOpen: [617.5, 623], textBack: S.HOOK_BACK, end: B.endF }),
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), sink: per(S.sinkAt), bump: per(S.bumpAt), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), beanSq: per((f) => S.poseAt("bean", f / S.FPS).sq), beanLean: per((f) => S.poseAt("bean", f / S.FPS).lean), moonSize: per((f) => prop(f, "moon")?.s), moonY: per((f) => prop(f, "moon")?.p[1]), towerY: per((f) => prop(f, "tower")?.p[1]), stub: per((f) => (f >= cut(15) && f < end(17) ? S.stubAt(f) : 0)), sheetY: per((f) => S.sheetAt(f)?.p[1]) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
