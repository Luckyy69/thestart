// node out/hat/cues.mjs [out.json]: beats, events + per-frame tables of "You buy a yellow hat" for the sound (read LIVE from the picture's story.ts). Copy: projects/hat-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/hat";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b;
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { sheenOverHat: [1, 18], hatBounce: B.hat, headTurnsAndWhip: [B.whip, end(1)], textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT }),
  bridge: sh(2, { allTurnToHim: B.allTurn, EVERYONE: B.everyone, hatsTip: B.tip }),
  nose: sh(3, { slidesIn: B.nose, otterBlinksSlowly: B.otterBlink, BIRDPOPS: B.birdUp }),
  rewind: sh(4, { signDrops: [B.rewind - 1, B.rewind + 10], NOPE: B.nope, hatsLightUp: S.LITS.map((f, i) => ({ f, on: ["otter", "baker", "birds", "lion", "moon sign"][i] })) }),
  museum: sh(5, { ALWAYS: B.always, portraitEyesTurn: B.portraitLooks, portraitBlinks: B.portraitBlink }),
  bouncer: sh(6, { eyelidsOpen: [cut(6), cut(6) + 5], bellyBUMPS: [...B.bins], hatFellowsLandInBin: B.bins.map((f) => f + 9), LIDSLAM: B.lidSlam }),
  almost: sh(7, { BUMPS: [...B.binsClose] }),
  everything: sh(8, { fallsIntoBin: Array.from({ length: S.chainN }, (_, i) => Math.round(B.chain + i * B.chainStep)), STUFFED: B.stuffed, peepUp: B.stuffed }),
  overflow: sh(9, { thingsPeekOut: [...B.peeks], headSwells: [cut(9), B.burst], BURST: B.burst, peak: B.burstPeak }),
  store: sh(10, { hatSeen: B.sees, hatWiggles: B.wiggle, hatLEAPS: B.leap, hatLANDS: B.lands, shelfHatsHop: B.clap }),
  carpet: sh(11, { hatFellowStruts: [cut(11), end(11)] }),
  vip: sh(12, { boardTurns: [B.board, B.boardIn], VIP: B.boardIn, bouncerMelts: B.melt }),
  screams: sh(13, { miniBouncerPopsOutOfHat: [B.spot1, B.spot2] }),
  alarm: sh(14, { bouncerJUMPS: [...B.alarm], hatInEyeWindow: [...B.alarm] }),
  world: sh(15, { hatsNodTogether: B.nod }),
  did: sh(16, { turnsRound: [B.turn, B.turned], DID: B.did, binFellowsPeepWithHats: B.peep }),
  laugh: sh(17, { bowShown: B.bow, bubble: B.bubble, otterTurns: [B.otterTurns, B.otterFaces], beanSees: B.seesBow, hatTurnsBowAway: B.hatTurns }),
  loop: sh(18, { home: B.home, textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), sheen: per(S.sheenAt), bin: per((f) => S.binAt(f)?.lid), eyelids: per(S.lidAt), board: per(S.boardAt), sign: per(S.hourAt), things: per((f) => S.thingsAt(f).length), bossHop: per((f) => S.bossAt(f)?.hop) },
};
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
