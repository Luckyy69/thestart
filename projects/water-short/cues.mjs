// node out/water/cues.mjs [out.json]: beats, events + per-frame tables of "Your water is older than the sun" for the sound (read LIVE from the picture's story.ts). Copy: projects/water-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/water";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// the bottoms of the bouncing on the rock bus (every half wave of sin(.52 (f - 193))), the shower-cap steps behind the hedge
const bobs = []; for (let k = 0; ; k++) { const f = 193 + (k * Math.PI) / 0.52; if (f >= end(6)) break; bobs.push(R(f)); }
const taps = S.EVENTS.filter((e) => e.id.startsWith("tap")).map((e) => e.f);
// the little drops of the sneeze: [out at, comes back into the cloud / leaves]
const sneezeDrops = Array.from({ length: 7 }, (_, i) => ({ f: R(B.sneeze + 0.4 * i), pan: i % 2 ? 1 : -1 }));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS,
  hook: sh(1, { rightEyeOpens: -3, EYESOPEN: B.opens, STRICT: B.strict, moustachePuffs: B.strict, BEANHOPS: B.hopA, beanLands: B.hopA + 8, blinks: [7, 21], DROPGROWS: B.grows, glassWobbles: [22, 34], bothLookUp: B.looksUp, sunBlinks: [17, 36] }),
  win: sh(2, { sunBeams: [B.sunSmiles, 57], sunLooksUp: 59, bonnetFalls: [B.drops, B.bonnet], BONNET: B.bonnet, moustachePuffs: 72, LIPWOBBLES: B.lip, textOut: S.HOOK_OUT }),
  space: sh(3, { snores: B.snore, zs: [B.snore[0], B.snore[2]], ICEBUMP: B.bump, opensOneEye: [109, 113], shutsAgain: 134, STAMP: B.stamp }),
  born: sh(4, { flickers: B.flick, BORN: B.born, raysOut: [B.born, 181], SQUINT: B.squint, hatsLift: [B.born, B.born + 9], sunBlinks: 184 }),
  ride: { shown: cut(5), to: end(6), bobs, busComesIn: [193, 207], leaps: B.bumps5, LANDS: B.bumps5.map((f) => f + 8), closeUp: cut(6), overtakerIn: [B.over5 - 7, B.over5 + 1], OVERTAKES: B.over5, moustachePuffs: 236 },
  earth: sh(7, { sees: B.sees, falls: [249, B.hit], dodges: B.dodge, CRASH: B.hit, POPSOUT: B.pops, standsOnTop: B.pops + 7, dizzy: [B.hit + 6, end(7)] }),
  cloud: sh(8, { inhales: [B.sneeze - 9, B.sneeze], SNEEZE: B.sneeze, sneezeDrops, hatLands: B.sneeze + 9 }),
  sea: sh(9, { WAVE: B.waveUp, fishUp: [B.fishL, B.fishR], fishDown: [B.fishL + 13, B.fishR + 13] }),
  snow: sh(10, { blockLands: B.mid9, HEADLANDS: B.head9, hatLands: B.head9 + 6, puffinHops: [B.head9 + 1, B.head9 + 8], lumpFalls: [357, B.snowHat], LUMPONHAT: B.snowHat }),
  lake: sh(11, { hello: B.hello, bows: [B.bow, B.bow + 7], SIPS: B.sip, waterFallsFor: 3, dropSinks: [412, 418], GONE: B.gone, dinoRises: [B.rise, B.rise + 5] }),
  hedge: sh(12, { eyesRight: B.shifty[0], eyesLeft: B.shifty[1], taps, cameraOpens: [444, 458], OUT: B.out, OOPS: B.oops, dropBlinks: 472 }),
  tab: sh(13, { beanStares: 477, SHAKE: [B.shake - 1, B.shake + 12], shakesAt: [0, 1, 2].map((i) => R(B.shake + (i * 2 * Math.PI) / 1.5)), USED: B.used, beanHops: [B.used, B.used + 7], looksAtUs: 513 }),
  line: sh(14, { pullsBack: [B.pull0, B.pull1], NEXT: B.next, beanHops: [B.next, B.next + 8], ALLLOOK: B.allLook, eachTurns: [B.allLook, B.allLook + 1, B.allLook + 2, B.allLook + 3], looksAtUs: 556 }),
  laugh: sh(15, { bubble: B.bubble, DROPLANDS: B.land14, glassesPushedUp: B.glasses, sunSlidesOff: B.sunOff, DINORISES: B.dinoUp, beanHops: [B.dinoUp[1], B.dinoUp[1] + 7], dinoLooksAtBean: 582, DINODUCKS: B.dinoDown, sunBack: B.sunOn, textBack: S.HOOK_BACK, bubbleGone: B.bubbleOff, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), skin: F.map((f) => S.oldAt(f)[0]?.skin ?? null), oldX: per((f) => { const o = S.oldAt(f)[0]; return o ? o.p[0] - S.PL[S.shotAt(f).place][0] : 0; }), oldY: per((f) => S.oldAt(f)[0]?.p[1]), oldLid: per((f) => S.oldAt(f)[0]?.lid), oldRoll: per((f) => S.oldAt(f)[0]?.roll), moustache: per((f) => S.oldAt(f)[0]?.mo), light: per(S.litAt), lake: per((f) => (S.shotAt(f).id === 11 ? S.lakeAt(f) : 0)), busY: per((f) => (S.shotAt(f).id === 5 ? S.busAt(f)[1] : 0)), beanHop: per((f) => S.poseAt("bean", f / S.FPS).hop), dinoY: per((f) => S.beastsAt(f).find((v) => v.k === "dino")?.p[1]), dinoBlush: per((f) => S.beastsAt(f).find((v) => v.k === "dino")?.blush) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
