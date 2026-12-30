// node out/cards/cues.mjs [out.json]: beats, events + per-frame tables of "No one has ever shuffled this" for the sound (read LIVE from the picture's story.ts). Copy: projects/cards-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/cards";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null, king = (f) => S.cardsAt(f).find((c) => c.rank === "K");
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { pileTrembles: [B.tremble, B.lift], cardsLeap: Array.from({ length: 10 }, (_, i) => R(13 + 1.35 * i)), KINGTHROWN: B.burst, kingFlips: [28, 37], ringTurns: [19, 42], textOut: S.HOOK_OUT }),
  history: sh(2, { cardsLand: Array.from({ length: 10 }, (_, i) => R(B.land2 + 1.05 * i)), WALLBOARDS: B.boards, boardSlide: 9, KINGLANDS: B.kingLands, NEW: B.sign, beanHops: B.hop2 }),
  march: sh(3, { cardsWalk: [90, B.marchStop], cardsPerStep: 7.5, STOP: B.marchStop, twosGiggle: [B.giggle, 132], kingLooks: [B.kingL, B.kingR], KINGHUFFS: B.kingHuff, shelfWalks: [90, 132] }),
  ride: sh(4, { RIDE: [132, 161], jumps: B.bumps, lands: B.bumps.map((f) => f + 7) }),
  board: sh(5, { TILESFLIP: [161, B.nomatch - 2], everyFrames: 2, NOMATCH: B.nomatch, allHop: [B.hop5, B.hop5 + 8] }),
  grin: sh(6, { kingRises: [B.kingHops, 200], KINGSTANDS: 200, GRINSHRINKS: [B.grinDrops, B.grinDrops + 4], EARDROPS: B.earDrops, kingHopsAgain: 204, blink: 207 }),
  steps: sh(7, { ROWSUP: [0, 1, 2, 3].map((r) => R(B.rows7 + 1.5 * r)), LABEL52: B.label52, SWAPS: [[B.swap1, B.swap1 + 8], [B.swap2, B.swap2 + 8]] }),
  scale: sh(8, { GROW: B.grow, tops: B.grow.map((f) => f + 5), pullBack: B.pull8, ATOMS: B.stamp8, grinShrinksInSteps: [283, 296, 305], earsDrop: 309 }),
  moon: sh(9, { RISE: [323, 333], MOONSURPRISED: B.moon, beanHops: [331, 339], gulp: B.moonGulp }),
  rows: sh(10, { WAVES: B.waves, waveLasts: 15, runsBackPerRow: 2.4, crane: B.crane }),
  bang: sh(11, { spark: B.spark, swells: B.swell, BIGBANG: B.bang, BEARDS: B.beards, planetsFly: [B.bang + 1, 447] }),
  bar: sh(12, { timeRushes: [447, 484], ONEBLOCK: [452, 458], ZERO: B.zero, KINGTRIPS: B.kingTrips, eyelidsSink: [474, 478], lazyCards: [0, 1].map((i) => F.filter((f) => f >= 447 && f < 484 && (f - 447 + 8 * i) % 16 === 0)) }),
  lose: sh(13, { tigerGrins: B.grin13, beanSinks: B.sinks, crownFalls: [500, B.crown], CROWN: B.crown, paperBits: [B.bits, 523] }),
  sky: sh(14, { AWNING: B.awning, PLANETS: B.planets, planetsStop: B.planets.map((f) => f + 11), GASP: B.gasp, ALLBOW: B.bow, tigerJealous: 557 }),
  macro: sh(15, { pileWobbles: B.wobble, KINGPOPS: B.kingPops, climbs: [B.kingPops + 1, B.cheer - 1], PILE: B.cheer, allHop: [B.cheer, B.cheer + 8], KINGSLIDES: B.kingSlides, KINGSTUCK: B.kingSlides + 8 }),
  laugh: sh(16, { bubble: B.bubble, bubbleOff: B.bubbleOff, kingOnTop: [625, B.breeze], BREEZE: B.breeze, crownBlowsOff: [B.breeze, B.breeze + 15], FLOP: B.flop, NEWFLIPS: B.flip, lookAtEachOther: B.look16, PILEJUMPS: B.jump16, NEAT: B.neat, textBack: S.HOOK_BACK, end: B.endF }),
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), cards: per((f) => S.cardsAt(f).length), kingX: per((f) => king(f)?.p[0] % 40), kingY: per((f) => king(f)?.p[1]), kingRoll: per((f) => king(f)?.roll), tigerGrin: per((f) => S.tigerAt(f)?.grin), beard: per(S.beardAt), cart: per(S.cartAt), hallRun: per((f) => (f >= 132 && f < 161 ? S.hallRun(f) : 0)), stack: per((f) => (S.shotAt(f).id === 8 ? S.heightAt(f)[0] : 0)), crane: per(S.craneAt), spark: per((f) => (S.shotAt(f).id === 11 ? S.sparkAt(f) : 0)), rowWave: per((f) => (S.shotAt(f).id === 10 ? S.rowHop(f, 1) : 0)), bubble: per((f) => S.bubbleAt(f / S.FPS)) },
};
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
