// node out/crow/cues.mjs [out.json]: beats, events + per-frame tables of "Never annoy a crow" for the sound (read LIVE from the picture's story.ts). Copy: projects/crow-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/crow";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), place: S.SHOTS[n - 1].place, ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// EYES: every pair that opens in a window or hedge [frame, pan -1..1]
const eyes = []; for (const s of S.SHOTS) for (let i = 0; i < 6; i++) { const f = first((q) => (S.peepsAt(q)[i]?.open ?? 0) > 0.3, s.a + 1, s.b), b = S.peepsAt(s.a)[i]; if (f !== null && b && b.open < 0.3) eyes.push({ f, pan: R(Math.max(-1, Math.min(1, (b.p[0] - S.PL[s.place][0]) * 2))), shot: s.id }); } eyes.sort((a, b) => a.f - b.f);
// the three scientists' feet while they walk (two steps per cycle of .42 rad per frame), then the masked one on the spot
const steps = []; for (let f = cut(4); f < B.stop; f += Math.PI / 0.42) steps.push(R(f)); const steps6 = []; for (let f = cut(6); f < end(6); f += Math.PI / 0.42) steps6.push(R(f));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS, eyes,
  hook: sh(1, { CLOTHSNAP: B.snap, crumbFlies: [B.crumb0, B.plop], PLOP: B.plop, musicStops: B.plop, looksUp: [15, 20], SLOWLOOK: [B.look0, B.look0 + 4], browUp: B.brow, beanGulps: [20, 30] }),
  archive: sh(2, { pictureSlides: [cut(2), B.pic1], HANGS: B.pic1, STAMP: B.label, nods: B.nod, pictureLooksDown: 77 }),
  wall: sh(3, { rowFromRight: [cut(3), B.row1 + 2], rowFromLeft: [cut(3), B.row2 + 2], picturesLand: [-2, 0, 2].flatMap((d) => [B.row1 + d, B.row2 + d]).sort((a, b) => a - b), picturesWobble: [0, 1, 2, 3, 4, 5].map((i) => B.wave + 3 + i), bossLooks: B.bossLook, textOut: S.HOOK_OUT }),
  walk: sh(4, { steps, STOP: [B.stop - 2, B.stop, B.stop + 2], lookUp: B.lookUp, roofCrowsLean: B.roofLean }),
  mask: sh(5, { maskFalls: [cut(5), B.mask], MASKON: B.mask, YEAR1: B.year1 }),
  years: sh(6, { steps: steps6, WIPES: B.wipes.map((f, i) => ({ f, to: f + 5, season: S.SEASONS[i + 1] })), numbers: F.filter((f) => f > cut(6) && f < end(6) && S.yearAt(f) !== S.yearAt(f - 1)).map((f) => ({ f, year: S.yearAt(f) })), YEAR10: B.ten }),
  peek: sh(7, { rises: [B.peek0, B.peek1], chicksOpenOneEye: [0, 1, 2].map((i) => B.oneEye + 2 * i) }),
  facade: sh(8, { TURNS: B.turns.map((f) => [f, f + 5]), ALLSTARE: B.still }),
  scream: sh(9, { CAWS: B.caws, pan: [0, -0.6, 0.6] }), blown: sh(10, { CAWS: B.caw2, pan: [0, -0.7, 0.7], coatFlutters: [cut(10), end(10)] }),
  nest: sh(11, { wiggles: [B.wig1, B.wig2], grannyLooksAtUs: B.wig2 + 7 }), egg: sh(12, { SHUTTER: [B.hatch - 1, B.hatch + 3], looks: [308, 313, 316], blink: 317, NOTBORN: B.notBorn, browDown: B.squint }),
  school: sh(13, { NODS: B.nods, grannyTalks: [329, 349] }), chicks: sh(14, { TURN: [B.turnAll, B.turnAll + 7], NOD: B.nodAll, HATS: [B.hats, B.hats + 1, B.hats + 2], browUp: B.hats + 5 }),
  nice: sh(15, { seesCrumbs: B.nice, HAPPY: B.happy }), feast: sh(16, { MUNCH: B.chew, othersHop: [411, 416, 425, 428], hatHop: B.hatHop }),
  gifts: sh(17, { crowHops: [434, 443, 452], LAND: [B.gift1, B.gift2, B.gift3], what: ["button", "glass pebble", "key tag"], chicksHop: [B.gift1, B.gift2, B.gift3], smiles: 459 }), melt: sh(18, { glints: [466, 470, 474], FORYOU: B.forYou, MELT: B.melt }),
  sorry: sh(19, { walksIn: [cut(19), 496], BOW: [B.bow - 2, B.bow + 12], SIGN: B.sorry }), bread: sh(20, { slides: [B.bread0, B.bread], LANDS: B.bread, beanHops: [B.bread, B.bread + 7], grin: B.bread + 4 }),
  wrong: sh(21, { whip: [cut(21), B.whip], touristHops: [556, 562], SIGN: B.tourist, blink: B.blinkT }), stare: sh(22, { oneByOne: B.looks, smileDies: [575, 580], beanLooksUp: 586 }),
  tally: sh(23, { boardSlidesIn: [cut(23), B.board0 + 5], RIDESOFF: [B.ride0, 600], BOSSSLIDES: [B.bossIn, B.bossIn + 5], SECONDSTROKE: B.stroke }), back: sh(24, { bossSlides: [cut(24), B.back1], looksDown: B.back1 + 5, blink: 609, textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { shot: F.map((f) => S.shotAt(f).id), place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), season: per(S.seasonAt), year: F.map((f) => (S.shotAt(f).id === 6 ? S.yearAt(f) : null)), crows: F.map((f) => S.crowsAt(f).length), beak: per((f) => Math.max(0, ...S.crowsAt(f).map((c) => c.beak))), eyesOpen: per((f) => S.peepsAt(f).reduce((a, p) => a + p.open, 0)), bread: F.map((f) => { const b = S.breadAt(f); return b === null ? null : R(b); }), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), beanSq: per((f) => S.poseAt("bean", f / S.FPS).sq) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
