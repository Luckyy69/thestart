// node out/sunoff/cues.mjs [out.json]: beats, events + per-frame tables of "If the sun disappeared" for the sound (read LIVE from the picture's story.ts). Copy: projects/sunoff-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/sunoff";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// x = metres from the middle of the place (+-0.6 is about the edge of the picture). Light = golden postcards; the crocodile tans on the lunch table.
const X = (o, f) => (o ? o.p[0] - S.PL[S.shotAt(f).place][0] : 0), earthPan = (f) => { const e = S.earthAt(f); return e ? X(e, f) : 0; };
const routeSteps = F.filter((f) => f >= cut(3) && f < end(3) && f % 9 === 0), routePass = S.ROUTE_X.map((x) => first((f) => { const c = S.camAt(3, Math.min(f, end(3) - 1)); return c.pos[0] - S.PL.route[0] >= x; }, cut(3), end(3)));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { sunFirstSneakyStep: 0, looksLeft: B.lookL, looksRight: B.lookR, CAUGHT: B.caught, relaxes: B.relax, tiptoe: [B.tip[0], B.tip[1]], crouch: B.tip[2], PLOP: B.plop, hatHangs: [B.plop, B.hatGo], HATSNATCHED: [B.hatGo, B.hatOut], beanBlinks: [10, 47], textOut: S.HOOK_OUT }),
  rev: sh(2, { beanHums: [61, 88], crocSways: [61, 115], boardSlidesInFromRight: [B.board8 - 6, B.board8], BOARD800: B.board8, tableJumps: [B.board8, B.board8 + 7] }),
  route: sh(3, { TRAVEL: [B.pan0, B.pan1], cardsPass: routePass, smallHops: routeSteps, lastCardPuffs: [150, end(3)], LASTONE: B.way }),
  tan: sh(4, { SHADESUP: [B.shades - 2, B.shades + 2], CROCFLIPS: [B.flip0, B.flip1], crocSideways: R((B.flip0 + B.flip1) / 2), CROCLANDS: B.flip1, crocGlassesHop: B.flip1 + 2 }),
  earth: sh(5, { skates: [cut(5), end(5)], EYEWAVES: B.wave }),
  orbit: sh(6, { lateCardsBrake: S.LATE.map((q) => q[0]), CIRCLES: [cut(6), end(6)], signFalls: [B.sign - 7, B.sign], BACKSOON: B.sign, blinks: [250, 272, 290] }),
  click: sh(7, { lastCardGlides: [B.cardIn, B.cardLand], CARDLANDS: B.cardLand, CLICK: B.click, beanJumps: [B.click, B.click + 8], blinks: [B.blink7 - 2, B.blink7 + 1], cardGoesToSleep: [B.click + 2, B.click + 8], crocStillTans: [cut(7), end(7)] }),
  night: sh(8, { windows: B.lights.slice(0, 9), sandwichLooksAtBoard: B.clock, yawns: [366, 374], MASKDROPS: [B.mask, B.mask + 3], NAPKINUP: [B.napkin, B.napkin + 4], BOARDFLIPS: [B.bed - 2, B.bed + 5], sandwichSnores: [388, 402], beanLooksAtLens: 397 }),
  post: sh(9, { cardsFlyIn: [...B.piles, B.newIn].map((f) => f - 9), CARDSLAND: [...B.piles], pressedFlat: [B.piles[1], B.piles[2], B.newIn], NEWCARD: B.newIn, newTagPops: B.newIn + 5 }),
  stamp: sh(10, { proudWiggle: [463, 490], proudHops: [468, 479], proudHopLands: [475, 486], STAMP: B.stamp, looksDown: B.stamp + 2, FACEFALLS: B.sag, oldCardsNod: [499, 509] }),
  there: sh(11, { LOOKSUP: B.up, PULLBACK: [B.pull0, B.pull1], neighbourLooksUp: 528, housesLookUp: [530, 533, 536], crocGlassesUp: 533 }),
  tell: sh(12, { quickLooks: [557, 562], CROCLEANSIN: B.crocIn, looksAtLens: B.look12 }),
  eight: sh(13, { boardSlidesInFromRight: [B.eight - 6, B.eight], BOARD800: B.eight, crowdJumps: B.wave13, housesJump: [B.eight + 1, B.eight + 2, B.eight + 3], everybodyWaits: [600, 616], beanLooksAtLens: 607 }),
  laugh: sh(14, { allStareUp: [616, B.wander], bubble: [B.bubble, B.bubbleOff], TICK759: B.tick, EYESWANDER: B.wander, FREEZE: B.freeze, sunLooksBack: B.freeze + 2, INNOCENT: B.innocent, textBack: S.HOOK_BACK, end: S.TOTAL }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), night: per(S.nightAt), flash: per(S.flashAt), sun: per((f) => (S.sunAt(f) ? 1 : 0)), earthX: per(earthPan), earthY: per((f) => S.earthAt(f)?.p[1]), crocTurn: per((f) => S.crocAt(f)?.turn), crocY: per((f) => S.crocAt(f)?.p[1]), cameraX: per((f) => S.camAt(S.shotAt(f).id, f).pos[0] - S.PL[S.shotAt(f).place][0]), cards: F.map((f) => S.postsAt(f).length), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), hatY: per((f) => S.poseAt("bean", f / S.FPS).hatY) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
