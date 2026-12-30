// node out/shark/cues.mjs [out.json]: beats, events + per-frame tables of "A tree is the new guy" for the sound (read LIVE from the picture's story.ts). Copy: projects/shark-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/shark";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// THE SHARK: every eyebrow (from, top) and every slow blink; he is calm: tiny dry sounds only
const sk = (f) => S.sharkAt(f), brows = [], blinks = []; for (let f = 1; f < S.TOTAL; f++) { const a = sk(f - 1), b = sk(f); if (!a || !b || S.shotAt(f).id !== S.shotAt(f - 1).id) continue; if (a.brow < 0.3 && b.brow >= 0.3) brows.push(f); if (a.lid2 < 0.9 && b.lid2 >= 0.9) blinks.push(f); }
// history on rewind: the middle of board k passes the middle of the picture (city, castle, pyramids, ice, rock)
const eras = ["city", "castle", "pyramids", "ice", "strata"].map((name, k) => ({ name, passes: first((f) => S.rewindAt(f) >= k, cut(2), end(2)), gone: first((f) => S.rewindAt(f) >= k + 0.95, cut(2), end(2)) }));
// BEAN's steps on the spot in shots 3 and 5; the dinosaurs' steps when they rush in, leave, run
const steps = []; for (const [n, a, b] of [[3, 98, 113], [5, 175, 219]]) for (let k = Math.ceil((a * 0.42) / Math.PI); (k * Math.PI) / 0.42 < b; k++) steps.push({ f: R((k * Math.PI) / 0.42), shot: n });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, bpm: S.BPM, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  sharkBrows: brows, sharkBlinks: blinks, beanSteps: steps, eras,
  hook: sh(1, { sharkEyesSlide: [B.sideEye, 23, 40], EYEBROW: B.browUp, BOARD: [B.years - 6, B.years], beanJumps: [32, 40], capHops: B.hatHop, beanBlinks: [11, 43], textOut: S.HOOK_OUT }),
  rewind: sh(2, { WINDOWFLIESPAST: [53, 62], counterIn: [53, 58], RUNS: [B.rewind0 - 5, B.rewind1], STOPS: B.rewind1 }),
  bare: sh(3, { beanLooksRight: B.lookR, beanLooksLeft: B.lookL, SIGNLANDS: B.soon, beanJumps: [B.soon, B.soon + 8] }),
  planet: sh(4, { planetGrows: [138, 146], SIGNS: [B.soon2, B.soon3, B.soon4] }),
  trees: sh(5, { POPS: [B.tree1, B.tree2], WOODS: [B.woods1, B.woods2], beanJumps: [B.tree1, B.tree2 + 1, B.woods1 + 2, 208], eyebrow: B.woodsBrow }),
  dinosaurs: sh(6, { rushIn: [B.rush, B.dinos], LAND: [B.dinos, B.dinos + 1, B.dino3], dance: B.dance.slice(0, 3), tailWags: [245, 270] }),
  still: sh(7, { stillDancing: [270, B.freeze], FREEZE: B.freeze, FLASH: [B.flash, B.flash + 14], duskFalls: [B.dusk, 297] }),
  gone: sh(8, { theyWalkOff: [299, 316], SIGNLANDS: B.gone, eyebrow: B.goneBrow, wind: [299, 346] }),
  search: sh(9, { looks: B.search, sharkGlidesIn: [B.passes, B.found], SEESHIM: B.found }),
  swimming: sh(10, { NOTES: B.notes, BOARD: B.still2, swaysEvery: 12 }),
  five: sh(11, { CURTAINSLAND: B.c, fallFrom: B.c.map((c) => c - 5), colours: ["ice", "dusk", "violet", "green", "orange"], STAMP: B.stamp, eyebrow: B.stamp + 2 }),
  drama: sh(12, { uproar: [480, 515], EYESSHUT: B.up, note: "everything above the water is loud, he is calm" }),
  stops: sh(13, { STOPS: B.stop, LOOKSUP: B.looksUp, treeNervous: 535 }), shy: sh(14, { looksAway: B.shy, smile: 555 }),
  newguy: sh(15, { BADGE: B.badge, treeHops: [B.badge + 4, B.badge + 13], beanHops: [B.badge + 3, B.badge + 11], PUSH: [B.push0 - 6, B.push1], BOARDSTANDS: B.push1, smileDrops: B.push1 - 3, beanGulps: B.gulp }),
  laugh: sh(16, { EYEBROW: B.brow, LEAFDROOPS: [B.droop, B.droop + 6], bubble: B.bubble }), home: sh(17, { backInTheMuseum: 624, beanBlinks: 629, textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { shot: F.map((f) => S.shotAt(f).id), place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), run: per(S.runAt), rewind: per(S.rewindAt), years: per((f) => (S.shotAt(f).id === 2 ? S.yearsAt(f) : 0)), sharkX: per((f) => (sk(f) ? sk(f).p[0] - S.PL[S.shotAt(f).place][0] : 0)), sharkY: per((f) => sk(f)?.p[1]), sharkBrow: per((f) => sk(f)?.brow), sharkLid: per((f) => sk(f)?.lid2), sharkTail: per((f) => sk(f)?.tw), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), dinos: F.map((f) => S.dinosAt(f).length), dinoX: F.map((f) => S.dinosAt(f).map((d) => R(d.p[0] - S.PL[S.shotAt(f).place][0]))), trees: F.map((f) => S.treesAt(f).length), droop: per((f) => S.treesAt(f)[0]?.droop), boardX: F.map((f) => S.boardsAt(f).map((q) => [q.id, R(q.p[0] - S.PL[S.shotAt(f).place][0]), R(q.p[1])])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
