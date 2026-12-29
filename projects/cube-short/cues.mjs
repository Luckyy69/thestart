// node out/cube/cues.mjs [out.json]: beats, events + per-frame tables of "All of humanity fits in a SUGAR cube" for the sound (read LIVE from the picture's story.ts). Copy: projects/cube-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/cube";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { cubeHops: B.hop0, CUBELANDS: B.land0, lidJumps: [4, 15], hatJumps: [B.hop0 + 3, B.hop0 + 14], cameraSwings: [B.pan0, B.pan1], CROWD: B.pan1, crowdWaves: B.wave, textOut: S.HOOK_OUT }),
  suck: sh(2, { SUCK: [B.suck0, B.suck1], lastOnesIn: 78, cubeTrembles: [56, 79] }),
  lid: sh(3, { LIDSHUTS: B.lid, cubeHop: [B.hop3, B.land3], windowsCheer: 85 }),
  atoms: sh(4, { looksDown: B.look4, BOXES: [B.boxes0, B.boxes1], rows: [0, 1, 2, 3, 4].map((i) => first((f) => S.atomAt(f) >= i * 4 + 0.5)), beanHops: 124, ponyBlinks: 112 }),
  doors: sh(5, { doorsOpen: B.doors, open: B.doors.map((f) => f + 4), columns: S.DOORS.map((d) => d.c), rows: S.DOORS.map((d) => d.r) }),
  inside: sh(6, { faceComes: [177, 181], NOBODY: B.sign, eyesLeftRight: [180, 183], looksUp: 186, cricketStill: [186, 193] }),
  stadium: sh(7, { TIERS: B.rise, tiersUp: B.rise.map((f) => f + 5), LAMPS: B.lights, beanHops: B.rise.map((f) => f + 5) }),
  dive: sh(8, { DIVE: [B.dive0, B.dive1] }), pea: sh(9, { PEA: B.pea, hop: [262, 269], browsUp: 265, blink: 268 }),
  lonely: sh(10, { EYESOPEN: B.open10, LOOKS: B.looks10, mouthless: true }), nothing: sh(11, { pennantSails: [B.pennant0, B.pennant1], PENNANT: B.pennant1, SHRUG: B.shrug }),
  squeeze: { shown: cut(12), to: end(13), PUSH: S.BLOWS.slice(0, 4), SLAM: B.slam, puffsUp: S.BLOWS, CUBEPOPS: B.pop, cubeFlies: [B.fly, end(13)] },
  everybody: sh(14, { cubeFalls: [cut(14), B.land14], CUBELANDS: B.land14, ponyJumps: [386, 393], CHEER: B.cheer14, ponyShuffles: [398, 406] }),
  tiny: sh(15, { cubeHops: 428, THUD: B.thud, creak: [B.creak, 448], pyramidWakes: B.wake }),
  pyramids: sh(16, { ROWS: B.rows.map((f) => f + 2), counts: B.rows.map((_, i) => 10 * (i + 1)), CUBEWINS: B.slam16, ponyFlies: [B.slam16 + 1, B.ponyLands], PONYLANDS: B.ponyLands }),
  empty: sh(17, { sigh: B.sigh, leaf: [B.leaf0, B.leaf1] }), box: sh(18, { BOXOPENS: B.open18, peaWaves: B.peaWave }), relax: sh(19, { WARMLIGHT: B.relax, beanHops: [B.relaxHop, B.relaxHop + 8], peaHops: [568, 575] }),
  proud: sh(20, { stands: B.proud, cubeHops: [591, 599], ponyShuffles: 587 }), science: sh(21, { WINDOWS: B.light21, HATSUP: [B.hats, B.hats + 13], jumps: [B.jump21, B.jump21b], lands: [B.jump21 + 9, B.jump21b + 9] }),
  laugh: sh(22, { bubble: B.bubble, ponyCreeps: B.creep, TURNS: B.turn, ROSETTE: B.rosette, falls: B.drop, thud: B.dropped, textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 600), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 600)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), gap: per(S.gapAt), count: per(S.countAt), trayL: per((f) => S.scaleAt(f).L[1]), trayR: per((f) => S.scaleAt(f).R[1]), doors: per((f) => B.doors.reduce((a, _q, i) => a + S.doorAt(f, i), 0)), cubeHop: per((f) => S.cubesAt(f)[0]?.hop), cubeCheer: per((f) => S.cubesAt(f)[0]?.cheer), cubeLit: per((f) => S.cubesAt(f)[0]?.lit), ponyX: per((f) => { const p = S.ponyAt(f); return p ? p.p[0] - S.PL[S.shotAt(f).place][0] : 0; }), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), beanSq: per((f) => S.poseAt("bean", f / S.FPS).sq), camX: per((f) => S.camPlain(S.shotAt(f).id, f).pos[0] - S.PL[S.shotAt(f).place][0]) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
