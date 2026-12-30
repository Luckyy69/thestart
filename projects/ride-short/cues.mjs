// node out/ride/cues.mjs [out.json]: beats, events + per-frame tables of "You are NOT sitting still!" for the sound (read LIVE from the picture's story.ts). Copy: projects/ride-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/ride";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), cut = (n) => S.SHOTS[n - 1].a, end = (n) => S.SHOTS[n - 1].b, sh = (n, o) => ({ shown: cut(n), to: end(n), ...o });
const first = (fn, a = 0, b = S.TOTAL) => F.find((f) => f >= a && f < b && fn(f)) ?? null, last = (fn, a = 0, b = S.TOTAL) => F.filter((f) => f >= a && f < b && fn(f)).pop() ?? null;
// the counter on the speed camera: every frame where the number changes
const ticks = []; for (let f = cut(14); f < end(14); f++) if (f === cut(14) || S.milesAt(f) !== S.milesAt(f - 1)) ticks.push({ f, miles: S.milesAt(f) });
const hop = (f) => S.poseAt("bean", f / S.FPS).hop, hops = F.filter((f) => f > 0 && hop(f) > 0.01 && hop(f - 1) <= 0.01);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, beatP: S.BEAT_P, beatsN: S.BEATS, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS, beanHops: hops,
  hook: sh(1, { LEANSRIGHT: B.leanA, LEANSLEFT: B.leanB, wallShivers: [B.wallShake, end(1)], textOut: S.HOOK_OUT }),
  drop: sh(2, { WALLFALLS: [B.wallDrop, B.wallLands], WALLLANDS: B.wallLands, swerves: B.swerve, wind: [B.wallLands, end(2)] }),
  speed: sh(3, { cameraFliesIn: [B.board, B.boardIn], SPEEDCAM: B.boardIn, numberHit: B.tick, cameraStares: B.eyes3, slidesOff: [121, 127] }),
  earth: sh(4, { ZOOMOUT: [B.zoom0, B.zoom1], EARTH: B.zoom1 }),
  race: sh(5, { OVERTAKES: [B.pass1, B.pass2], panLeftRight: [-1, 1], racing: [cut(5), end(5)] }),
  garden: sh(6, { SLIDES: [B.slide0, B.crash], CRASH: B.crash, PLANKS: B.plank.map((f) => f + 5) }),
  lands: sh(7, { WHIPS: B.lands.slice(1), PLACES: B.lands.map((f, i) => ({ f, place: ["city", "desert", "snow", "sea"][i], miles: S.MILE[i] })) }),
  hair: sh(8, { flutters: [B.lift, B.rip], HAIRFLIES: B.rip, BROWSFLY: B.brows, COWFRINGE: B.cowRip, SNAPBACK: B.snap, CALM: B.calm }),
  air: sh(9, { glidesIn: [B.air - 11, B.air], AIR: B.air, smile: 380 }),
  ocean: sh(10, { rises: [cut(10), B.ocean], OCEAN: B.ocean, smile: 403 }),
  sofa: sh(11, { WAKES: B.sofaWakes, looksUp: B.sofaLooks }),
  row: sh(12, { FORMATION: B.row, NOD: B.nod }),
  plaque: sh(13, { turns: [B.flip, B.flipped], FAST: B.flipped, puffsUp: B.puffUp }),
  count: sh(14, { counts: [B.count0, B.count1], ticks, STOPS388: B.count1 }),
  finish: sh(15, { races: [cut(15), B.line], LINE: B.line, CHEER: B.cheer, planetHops: F.filter((f) => f > cut(15) && f < end(15) && S.planetsAt(f).some((q, i) => q.hop > 0.05 && (S.planetsAt(f - 1)[i]?.hop ?? 0) <= 0.05)) }),
  laugh: sh(16, { garlandFalls: [B.laurel0, B.laurel], LAUREL: B.laurel, cameraFliesIn: [B.camIn, B.camIn + 7], FLASH: B.flash, PHOTO: B.photo, JAW: B.jaw, garlandSlips: [B.laurelOff, B.laurelOff + 10], WALLUP: [B.wall0, B.wall1], WALLSHUT: B.wall1, photoLeaves: [B.photoOut, B.photoOut + 8], textBack: S.HOOK_BACK, end: B.endF }),
  bubWin: [first((f) => S.bubbleAt(f / S.FPS) > 0.01, 400), last((f) => S.bubbleAt(f / S.FPS) > 0.01, 400)],
  frames: { place: F.map((f) => S.shotAt(f).place), look: F.map((f) => S.shotAt(f).look), shot: F.map((f) => S.shotAt(f).id), run: per(S.runAt), swing: per(S.swingAt), bend: per(S.bendAt), wall: per(S.wallAt), flash: per(S.flashAt), landsX: per(S.landsX), hill: per(S.hillAt), sofaRoll: per((f) => S.sofaAt(f).roll), beanHop: per(hop), beanSq: per((f) => S.poseAt("bean", f / S.FPS).sq), rugs: F.map((f) => S.rugsAt(f).length), camX: per((f) => S.speedCamAt(f)?.p[0]), miles: F.map((f) => (S.shotAt(f).id === 14 ? S.milesAt(f) : null)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
