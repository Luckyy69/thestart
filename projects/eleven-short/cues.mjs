// node out/eleven/cues.mjs [out.json]: beats, events + per-frame tables of "Eleven" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/eleven";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.viewsAt(f)[0].id, per = (fn) => F.map((f) => R(fn(f) ?? 0));
const place = (f) => S.SHOTS[id(f) - 1].place, T = S.TOTAL;
const first = (a, b, ok) => { for (let f = a; f < b; f++) if (ok(f)) return f; return null; };
const blinks = (() => { const o = []; for (let f = 1; f < T; f++) { const a = S.crabAt(f - 1), c = S.crabAt(f); if (a.on && c.on && c.lid > 0.9 && a.lid <= 0.9) o.push(f); } return o; })();
const tileFalls = [0, 1, 2, 3, 4, 5, 6].map((i) => first(315, 362, (f) => S.beltTile(i, f).drop > 0)).filter((f) => f !== null);
const lit = []; for (let j = 0; j < S.GRID.ny; j++) for (let i = 0; i < S.GRID.nx; i++) lit.push({ i, j, f: first(509, 607, (f) => S.litAt(i, j, f) > 0.5) });
// contact = the frame on which a hop / a thing lands
const o = { total: T, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS.map((h) => ({ ...h, land: h.f + h.n })), events: S.EVENTS, looks: S.LOOK_RAMPS,
  hook: { out: S.HOOK_OUT, pulse: S.HOOK_PULSE, waveIn: first(S.TOTAL + S.C0, T, (f) => S.waveAt(f).x < 0.95), waveCrestAtCrab: first(0, 40, (f) => S.waveAt(f).x < -0.275), waveGone: first(0, 60, (f) => !S.waveAt(f).on), boxLeavesWave: 9, boxLands: B.land, boxBounces: [B.land + 5, B.land + 10], crabHop: [B.land, B.land + 7], digitsGlow: B.glow, looksAtUs: B.seeUs },
  days: { beachWaterDrawsBack: [51, 58], whaleRises: [62, B.whaleUp], cloudsJoin: [74, B.cloudsSet], boxesFall: [76, 80, 84], sunRaces: [[62, 74], [74, 92]] },
  night: { starsFly: [B.gather, B.stars], starsClick: B.stars, crabSlowBlink: B.crabBlink }, weird: { sunSinks: [153, 188], sunTouches: B.sunTouch, pinkFull: B.pink },
  city: { busIn: [188, B.busStop], liftDing: B.liftDing, liftDoors: [B.liftDing, B.liftDing + 7], wallClockJump: B.wall, ovenDisplayJump: B.oven, ovenDing: B.ovenDing, steam: [B.ovenDing, B.ovenDing + 34] },
  museum: { tileFalls, waterfall: [362, 389], tileArrives: [389, B.tileStop], tileStops: B.tileStop, special: B.special, tileOnCushion: B.tileDown, glassFalls: [B.keeps - 7, B.keeps], glassLands: B.keeps, glassesFall: [B.specs - 10, B.specs], glassesLand: B.specs, lit, allLit: Math.max(...lit.map((q) => q.f ?? 0)) },
  isle: { magicOff: B.magicOff, wallFrom: 660, lastBoxFalls: [B.lastBox - 13, B.lastBox], lastBoxLands: B.lastBox, crabHopOnWall: [B.lastBox, B.lastBox + 8] },
  crab: { blinks, clockTo1112: B.crabClock12, clockTo1111: B.flip, plop: B.crabPlop },
  ship: { shadowFalls: [B.shadow, 775], horn: B.horn, slidesIn: [777, B.shipStop], stops: B.shipStop, thinks: B.think, shakes: [B.shake, B.shakeEnd], headTurns: [0, 1, 2, 3].map((i) => R(B.shake + ((i + 0.5) * (B.shakeEnd + 1 - B.shake)) / 4)), crowdFreezes: 806, leaves: B.shipGo, outOfPicture: first(818, T, (f) => S.shipAt(f).p[0] < -9.5), crabStares: B.stare, nextWave: B.runUp },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN, labelsOff: B.labelsOff,
  frames: { shot: F.map(id), place: F.map(place), waveX: per((f) => (S.waveAt(f).on ? S.waveAt(f).x : 9)), waveH: per((f) => (S.waveAt(f).on ? S.waveAt(f).h : 0)), boxX: per((f) => (S.boxAt(f).on ? S.boxAt(f).p[0] : 9)), boxY: per((f) => (S.boxAt(f).on ? S.boxAt(f).p[1] - S.ROCK : 0)),
    whale: per((f) => S.whaleAt(f).up), clouds: per((f) => S.cloudsAt(f)), stars: per((f) => S.starsAt(f).k), bus: per((f) => (id(f) === 8 ? S.busAt(f) : 9)), lift: per((f) => (id(f) === 9 ? S.doorAt(f) : 0)), belt: per((f) => (id(f) === 12 ? S.beltShift(f) : 0)), pour: per((f) => S.pourAt(f)), tileGlow: per((f) => S.tileAt(f).glow), magic: per((f) => S.magicAt(f)),
    litShare: per((f) => { let n = 0; for (let j = 0; j < S.GRID.ny; j++) for (let i = 0; i < S.GRID.nx; i++) n += Math.min(1, S.litAt(i, j, f)); return n / (S.GRID.nx * S.GRID.ny); }), shipX: per((f) => (S.shipAt(f).on ? S.shipAt(f).p[0] : 99)), crowdWaves: per((f) => (f >= 777 && f < 806 ? 1 : 0)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
