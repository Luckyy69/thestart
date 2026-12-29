// node out/rainbow/cues.mjs [out.json]: beats, events + per-frame tables of "Nobody else can see YOUR rainbow" for the sound (read LIVE from the picture's story.ts). Copy: projects/rainbow-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/rainbow";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// RAINDROPS: every drop that fires: the frame, where (-1 left .. 1 right; row 0 = lowest); on the last beat all twelve once more
const drops = []; for (let j = 3; j >= 0; j--) for (let i = -1; i <= 1; i++) drops.push({ f: R(S.fireAt(i, j)), pan: i, row: j }); for (let i = -1; i <= 1; i++) drops.push({ f: R(B.rows[4] + 0.2 * (i + 1)), pan: i, row: "all" }); drops.sort((a, b) => a.f - b.f);
// the feet of the chase: BEAN's steps (two per cycle of 9, 9, 8 frames) and the tiptoe hops of the rainbow's ends (left / right end up, every 3.5 frames)
const steps = [], tips = []; for (const [n, c] of [[14, 9], [15, 9], [16, 8]]) for (let k = Math.ceil(cut(n) / (c / 2)); k * (c / 2) < end(n); k++) steps.push(R(k * (c / 2))); for (let k = Math.ceil(cut(14) / 3.5); k * 3.5 < end(16); k++) tips.push({ f: k * 3.5, end: k % 2 ? "right" : "left" });
// scenery flats: every new arch of STEP: up from, standing, tips over from, its pattern
const flats = S.FLATS.map((q) => ({ shot: q.id, from: q.f, up: R(q.f + 3.2), tips: q.to, pattern: q.pat }));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { archLooksLeft: 5, archLooksDown: 12, BOWS: [B.bow - 4, B.bow + 6], archBlinks: [14, 32], hatJumps: [B.hopA, 33], blush: B.blushA, textOut: S.HOOK_OUT }),
  friend: sh(2, { cameraSwings: [B.pan0, B.pan1], ARRIVES: B.pan1, blink: 74, eyesRoll: [B.eyeroll, 86] }),
  pair: sh(3, { crossesLook: B.cross, tinyHop: [B.cross, B.cross + 7], friendEyeWanders: 113 }),
  close: sh(4, { eyesTurn: [126, 129], PATTERNRUNS: [B.change2 - 4, B.change2 + 6], blink: 137.5 }),
  meadow: sh(5, { archesPop: B.pops.slice(1, 5), visitorsHop: B.pops.slice(1, 5), beanHops: [157, 165], pattern: [156, 164] }),
  windup: sh(6, { wiggles: [175, 192], crouches: B.crouch6, archTrembles: [178, end(6)] }),
  thing: sh(7, { JUMP: B.jump6, STANDS: B.stand, SINKS: B.sink, through: [207, 217], LANDS: B.land7, archGrins: 221, pattern: [B.change3 - 3, B.change3 + 5] }),
  drop: sh(8, { goldFalls: [229, B.goldIn], GOLDIN: B.goldIn, BOUNCE: B.bounce, SEVENOUT: B.out, sevenSquares: S.SEVEN.map((_, c) => B.out + 0.5 * c) }),
  rows: sh(9, { rowsFire: B.rows, drops, ALL: B.rows[4] }),
  few: sh(10, { catchRight: S.HITR, catchLeft: S.HITL, looks: [303, 313, 322, 331], blink: 337 }),
  mine: sh(11, { squaresLand: [353, 355, 356, 358, 360, 361], GLOW: B.hit, MYARCH: B.arch11 }),
  step: sh(12, { chamPattern: [372, 378], STEP: B.step1, NEWARCH: B.step1 + 3 }),
  dance: sh(13, { steps: [B.step2, B.step3, B.neu - 5, B.dance[0], B.dance[1]], flats, patterns: S.CHG13.map(([f, a, b]) => ({ f, from: a, to: b })) }),
  chase: { shown: cut(14), to: end(16), steps, tips, chameleonFlies: [cut(16), end(16)], patternInWind: [482, 492], archBlinks: [449, 467, 489] },
  gold: sh(17, { archComesDown: [cut(17), B.endLands], ENDLANDS: B.endLands, skid: [B.skid0, B.skid1], LIFTSOFF: B.lift }),
  nope: sh(18, { signRises: [cut(18), B.sign], NOPE: B.sign, beanHops: [B.sign, B.sign + 7], lidsDrop: 546 }),
  hide: sh(19, { sneaks: [553, 566], PEEKS: B.peek, beanHops: [573, 579], DUCKS: B.duck1 }),
  hide2: sh(20, { trembles: [B.tremble, B.duck2], SMILE: B.smile, DUCKS: B.duck2, PEEKSAGAIN: B.peek2 }),
  laugh: sh(21, { bubble: B.bubble, tiptoe: B.tiptoe, archStands: B.proud, eyesShut: [630, 631], looksUp: B.turn, textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), run: per(S.runX), sign: per(S.signAt), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), beanSq: per((f) => S.poseAt("bean", f / S.FPS).sq), archY: per((f) => S.archesAt(f)[0]?.p[1]), archDip: per((f) => S.archesAt(f)[0]?.dip), archLidded: per((f) => S.archesAt(f)[0]?.lid), arches: F.map((f) => S.archesAt(f).length), chamMix: per((f) => S.chamAt(f)?.mix), chamPat: F.map((f) => { const c = S.chamAt(f); return c ? (c.mix > 0.5 ? c.pat2 : c.pat) : null; }), lights: F.map((f) => S.lightsAt(f).length) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
