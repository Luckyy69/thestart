// node out/sky/cues.mjs [out.json]: beats, events + per-frame tables of "The sky is full of violet" for the sound (read LIVE from the picture's story.ts). Copy: projects/sky-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/sky";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, id = (f) => S.shotAt(f).id, per = (fn) => F.map((f) => R(fn(f) || 0));
const sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const steps = (off) => F.filter((f) => f >= cut(5) && f < end(5) && Math.floor((f - 185) / S.BEAT_P + off) > Math.floor((f - 1 - 185) / S.BEAT_P + off));
const pin = (f) => (id(f) === 5 ? S.pinAt(f, S.TINY_V) : id(f) === 6 ? S.pinAt(f, S.BLUE_PATH) : id(f) === 7 ? S.pinAt(Math.min(f, B.more), S.VIOLET_PATH) : null);
const side = (P) => P.slice(1, -1).map((k) => ({ f: k[0], x: k[1], y: k[2], on: Math.abs(k[1]) < 0.35 ? (k[2] > 1 ? "top" : "floor") : k[1] < 0 ? "left block" : "right block" }));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { flapOpenWithBee: [0, B.shut], beeLooksAtBean: B.beeLooks, FLAPSHUT: B.shut + 3, beanGlances: B.glance, flapOpensAgain: B.peek - 2, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT }),
  reveal: sh(2, { creep: B.pull - 3, sheetSlamsAside: [B.slam, B.open], VIOLET: B.open, partyMusicHeard: [B.slam + 2, B.shutAll - 2], jaw: B.jaw, beanTurns: B.turns, sheetBack: [B.snap, B.shutAll], SNAPSHUT: B.shutAll - 1 }),
  light: sh(3, { squeezed: [cut(3), B.pop], shaking: [104, B.pop], ONCE: B.pop, fanOut: [B.pop, B.pop + 7], bob: [B.pop + 7, end(3)] }),
  air: sh(4, { platformGlidesDown: [cut(4), B.land], HITSAIR: B.bump, LANDS: B.land, allHop: [B.land, B.land + 9] }),
  stroll: sh(5, { redSteps: steps(0), orangeSteps: steps(0.5), tinyHops: [196, 206], BOUNCE: B.bounce, more: [B.bounce2, B.bounce3], sleepyBlockWakes: B.bounce }),
  blue: sh(6, { hits: side(S.BLUE_PATH).filter((k) => k.f < end(6)), counter: B.blueHits }),
  violet: sh(7, { hits: side(S.VIOLET_PATH).filter((k) => k.f < end(7)), flood: [B.flood, B.flood + 8], MORE: B.more, counterStops9999: B.more + 3 }),
  why: sh(8, { flapA: B.flapA, wall: B.wall, flapB: B.flapB, beeWavesWildly: [343, B.hide], ALLHIDE: B.hide + 2, beanShrugs: B.shrug }),
  eyes: sh(9, { hopsIn: [386, 393], waves: [392, 432], jumps: [B.wave, B.terrible, B.jump2], landings: [B.wave + 7, B.terrible + 9, B.jump2 + 9], signTurns: [B.nobody - 2, B.nobody + 3], NOBODYHERE: B.nobody, slump: B.slump }),
  brain: sh(10, { thinks: [447, B.crouch], crouch: B.crouch, jump: B.brainJump, STAMP: B.stamp, allTurnsBlue: B.stamp + 1, signBLUE: B.stamp + 3, violetTurnsBlue: [B.stamp + 3, B.stamp + 9] }),
  rise: sh(11, { flyUp: [cut(11), B.party], throughTheBlue: B.through, PARTY: B.party, lastOnePopsUp: 520 }),
  dance: sh(12, { sway: [cut(12), B.day], allJump: B.day + 1, ALLLAND: B.day + 10 }),
  door: sh(13, { doorOpens: [B.doorOpen, B.doorOpen + 5], beanComesUp: B.rises, signDrops: [B.board, B.list], NOTONTHELIST: B.list, sad: B.sad, doorCloses: [B.close, B.closed], doorShut: B.closed }),
  loop: sh(14, { sigh: B.sigh, bubble: [B.bubble, B.bubbleOff], flapOpens: [B.flapOpen, B.flapOpen + 5], beeFlies: [B.fly, B.inside], beeHome: B.inside, textBack: S.HOOK_BACK, end: B.endF }),
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map(id), sheetOpen: per(S.openAt), flapA: per((f) => S.flapsAt(f)[0]?.k), flapB: per((f) => S.flapsAt(f)[1]?.k), platform: per((f) => (id(f) === 4 ? S.beamAt(f) : 0)), count: per(S.countAt), signTurn: per(S.turnAt), stamp: per((f) => (id(f) === 10 ? S.stampY(f) : 0)), camY: per((f) => (id(f) === 11 ? S.camY(f) : 0)), door: per(S.doorAt), list: per((f) => (id(f) === 13 ? S.listAt(f) : 0)), beeWing: per((f) => (S.beeAt(f) ? Math.sin(S.beeAt(f).wing * 1.05) : 0)), beeSeen: F.map((f) => (S.beeAt(f) ? 1 : 0)), ballX: per((f) => pin(f)?.x), ballY: per((f) => pin(f)?.y), fellows: F.map((f) => S.felsAt(f).length) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
