// node out/waffle/cues.mjs [out.json]: beats, events + per-frame tables of "Waffle" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/waffle-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/waffle";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), id = (f) => S.shotAt(f).id, pose = (w, f) => S.poseAt(w, f / S.FPS), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b;
/** the frames at which a table changes */
const flips = (fn) => F.filter((f) => f > 0 && fn(f) !== fn(f - 1));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE GIANT WAFFLES: [the frame each one comes into the air, the frame it lands]; the first one falls at the end of the film and lands on frame 0
  waffles: S.SLABS.map((s, i) => ({ waffle: i + 1, fallsFrom: i ? s.F - 9 : B.drop, lands: s.F, sideMetres: s.q })),
  // THE HOOK: frame 0 = the landing; he is thrown up, his hair opens like a lid; the bison is not impressed
  hook: { lands: B.land1, beanLandsAgain: S.HOPS[0].n, cardTurns: B.one, saysWaffle: B.say, lettersHop: [B.say, B.say + 18], looksUp: B.up, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT },
  // the square card over the bison: when each turn starts [frame, what it shows afterwards]; a turn lasts turnN frames
  card: { turnN: S.FLIP_N, turns: flips((f) => S.cardAt(f).face).map((f) => ({ passes: f, shows: S.cardAt(f).face })) },
  bison: { slowBlink: B.blink, turnsHead: B.turnHead },
  giant: { lands: B.giant, tips: [B.tip, B.freeze], everythingFreezes: B.freeze, eyesMoveOnly: [B.freeze, cut(6)], timeRunsAgain: B.resume },
  strangers: { lettersLookAtEachOther: [cut(6), B.apart], leanApart: B.apart, stareAtUs: B.stare },
  lid: { slidesIn: [cut(7), B.lid], lightGoes: [B.dark, B.lid], stopsOverTheSun: B.lid, lampsGlow: B.lamps, diveIntoHisHead: [B.dive, cut(9)] },
  control: { crack: B.crack, smileGoesFlat: B.crack, allTurnToUs: B.look },
  // WAFFLE-CELL: every jump = the word lights up, take-off, landing; the counter shows the number (the last tiny one is number 30)
  jumps: S.JUMPS.map(([f, h, n]) => ({ signLightsUp: f - 3, takesOff: f, lands: f + n, height: h, count: S.countAt(f) })),
  tired: { givesUp: B.tired, sagsLikeACushion: B.sag, lightDies: [B.tired, cut(14)] },
  closed: { shuttersRollDown: [B.stop - 1, B.shut], signFlipsUp: [B.closed - 5, B.closed + 1], signStands: B.closed + 1 },
  meaning: { board: cut(15), cornerLifts: B.peel, peels: [B.peel, B.loose], tearsLoose: B.loose, colourDrains: [B.peel, B.loose], falls: [cut(16), B.plop], sinksIntoTheCloud: B.plop },
  noise: { emptyBoard: cut(17), lettersJump: S.NOISE_F.map((f, i) => ({ letter: S.WORD[i], jumps: f, lands: f + S.NOISE_N })).sort((a, b) => a.jumps - b.jumps) },
  wake: { closedFalls: [B.wake, B.wake + 5], shuttersUp: B.wake, puffsUp: B.awake, jumps: B.awake + 1, lands: B.awake + 9 },
  back: { lidSlidesOff: [B.lidOff, B.lidOff + 9], stickerShootsUp: [655, 663], slap: B.slap, colourWave: [B.slap, end(20)], lettersHopHome: [B.slap, B.slap + 8] },
  ending: { cut: B.home, firstWaffleFallsOpen: [B.open, B.open + 9], bubble: S.BUB_WIN[0], tell: S.TELL_WIN[0], labelsOff: B.labelsOff },
  // THE LAST LAUGH: the card turns once more ... the whistle of the next one; its landing IS frame 0
  laugh: { beanGlances: B.glance, cardTurns: B.card, newPicture: B.card + S.FLIP_N / 2, grinFalls: B.oh, shadowGrows: B.shadow, looksUp: B.upLook, waffleFalls: [B.drop, B.endF], end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), giantTip: per((f) => (id(f) === 5 ? S.slabAt(4, f).tip : 0)), firstWaffleHeight: per((f) => S.slabAt(0, f).y), fade: per(S.fadeAt), pale: per(S.paleAt), wave: per(S.waveAt), lamps: per(S.lampAt), peel: per((f) => (id(f) === 15 ? S.stickerAt(f).L : 0)), stickerDepth: per((f) => (id(f) === 16 ? -S.stickerAt(f).at[1] : 0)), stickerSway: per((f) => (id(f) === 16 ? S.stickerAt(f).at[0] : 0)), cellLight: per((f) => (S.shotAt(f).place === "isle" ? 0 : S.fireAt(f))), wordLight: per((f) => (S.shotAt(f).place === "hall" ? S.signAt(f) : 0)), count: F.map((f) => (S.shotAt(f).place === "hall" ? S.countAt(f) : 0)),
    beanHop: per((f) => { const p = pose("bean", f); return p.on ? p.hop : 0; }), cellHop: per((f) => { const p = pose("wc", f); return p.on ? p.hop : 0; }), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
