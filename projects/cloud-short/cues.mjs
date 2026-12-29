// node out/cloud/cues.mjs [out.json]: beats, events + per-frame tables of "That CLOUD weighs as much as 300 cars" for the sound (read LIVE from the picture's story.ts). Copy: projects/cloud-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/cloud";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// the burst: every car of the deck and the frame it turns into drops (pan -1 left .. 1 right, row 0 = low)
const burst = []; for (let row = 0; row < 4; row++) for (let i = 0; i < 4; i++) burst.push({ f: R(S.seaT(i, row)), pan: R((i - 1.5) / 1.5), row }); burst.sort((a, b) => a.f - b.f);
// tickets in the air (first to last frame of every flight) and the word tags
const runs = (on) => { const o = []; let a = -1; for (const f of [...F, S.TOTAL]) { const k = f < S.TOTAL && on(f); if (k && a < 0) a = f; if (!k && a >= 0) { o.push([a, f - 1]); a = -1; } } return o; };
const tags = []; for (const w of ["BEEP!", "beep", "Z"]) for (const [from, to] of runs((f) => S.tagsAt(f).some((t) => t.w === w && t.k > 0.05))) tags.push({ word: w, from, to });
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { ticketFlies: [B.tick1 - 5, B.tick1], TICKET: B.tick1, slitOpens: B.peek, slitShuts: B.peekShut }),
  tower: sh(2, { DECKS: [B.deck1, B.deck2, B.deck3], tickets: B.tickets2, ALLHONK: B.honk, beanSinks: [B.deck1, B.honk + 6] }),
  crush: sh(3, { bellyComesDown: [cut(3), B.crush], STOPS: B.crush, oneEye: B.peekEye, carShrugs: B.shrug }),
  one: sh(4, { beanPopsUp: B.come, wobbles: [B.wobble, B.falls], gridLines: B.one, FALLSAPART: B.falls }),
  sea: sh(5, { WAVE: B.wave, burst, bigDrops: [224, 229, 233, 238], ALLHOP: B.hop }),
  small: sh(6, { tinyWaves: 266, BREATH: B.breath, sails: [B.breath, end(6)] }),
  air: sh(7, { traysLift: [B.carry - 6, end(7)], swing: "slow, whole shot" }),
  bump: sh(8, { BUMP1: B.bump, BUMP2: B.bump2 }),
  fat: sh(9, { hop: 399, FAT: B.fat, trayBends: [B.fat, B.fat + 8] }),
  heavy: sh(10, { ticketFlies: [B.tick3 - 6, B.tick3], TICKET: B.tick3, trayTips: [B.tip, end(10)] }),
  fall: sh(11, { falls: [cut(11), end(11)], GO: B.go }),
  rain: sh(12, { CAPHITS: B.cap, wallHits: [493, 503, 510] }),
  lanes: sh(13, { LANESHONK: B.honkAll }),
  last: sh(14, { falls: [cut(14), B.lands], LANDS: B.lands, bows: [580, 586], POLITEBEEP: B.polite, ticketFlies: [B.tick4 - 8, B.tick4], TICKET: B.tick4 }),
  jam: sh(15, { honks: [0, 1, 2, 3, 4, 5].map((i) => R(607.5 + i * 1.6)), TICKET: B.tick5 }),
  next: sh(16, { cloudSlidesIn: [B.slide, B.arrive], ticketBlowsOff: B.blow, STOPS: B.arrive, textBack: S.HOOK_BACK }),
  tags, bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), cars: per((f) => S.carsAt(f).length), drops: per((f) => S.dropsAt(f).length), sea: per((f) => S.seaAt(f).length), tilt: per(S.tilt10 ?? (() => 0)), shade: per(S.shadeK) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
