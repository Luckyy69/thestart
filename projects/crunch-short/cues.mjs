// node out/crunch/cues.mjs [out.json]: beats, events + per-frame tables of "Crunch" for audio/build.py (read LIVE from the picture's story.ts; nothing typed here)
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/crunch";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, id = (f) => S.viewsAt(f)[0].id, per = (fn) => F.map((f) => R(fn(f) ?? 0));
const place = (f) => S.SHOTS[id(f) - 1].place, inO = (f) => place(f) === "opera", mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const guests = (f) => S.GUESTS.map((s) => S.guestAt(s, f));
// contact = the frame on which a hop lands
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF,
  hops: S.HOPS.map((h) => ({ ...h, land: h.f + h.n })), events: S.EVENTS, looks: S.LOOK_RAMPS,
  crunches: S.CRUNCHES.map((c) => ({ f: c.f, power: c.p, who: c.who, crumbs: c.n, shock: c.p > 0.5, guestsFrom: c.p > 0.5 ? c.f + 1 : null, chandelierFrom: c.p > 0.5 ? c.f + 3 : null, curtainsFrom: c.p > 0.5 ? c.f + 4 : null, wigsLand: c.p > 0.5 ? c.f + 16 + Math.round(9 * c.p) : null })),
  chip: { lift: 0, bite: B.bite1, land: B.bite1 + 12, wobble: B.again, lift2: 65, bite2: B.bite2 },
  flop: { up: B.flopUp, fly: B.flopFly, flp: B.flop, sag: [B.sag, B.sag + 12] }, yuck: { f: B.yuck, drain: [B.yuck, B.drained], hedgehogCurls: B.curl },
  night: { lightsDown: [B.dark, B.dark + 12], moon: [B.moon, B.moonUp] },
  lab: { bites: [B.eat, B.eat + 4], chipsBack: [B.eat + 11, B.eat + 15], phonesFrom: [283, 286], phonesOn: [B.phonesOn, B.phonesOn + 3] },
  ctrl: { duck: B.duck, sliders: [0, 1, 2, 3, 4].map((i) => ({ f: R(B.slide + 1.4 * i), n: 9 })), wave: B.wave, up: B.up, full: B.full },
  fresh: { still: B.still, shine: [B.shine, B.fresher], hop: [B.fresher - 11, B.fresher + 1], star: B.fresher },
  brain: { listens: B.listens, loud: B.loud, tiles: [B.ten1, B.ten2, B.ten3], speakerBeat: F.filter((f) => f > 487 && f < 627 && S.speakAt(f) > 0.1 && S.speakAt(f) >= S.speakAt(f - 1) && S.speakAt(f) > S.speakAt(f + 1)) },
  noisy: { houseStares: 634, glare: B.glare, gold: B.gold, medalFly: 688, medalOn: B.medal },
  laugh: { start: B.laugh, lookLeft: B.seeL, lookRight: B.seeR, lookLens: B.seeUs, chipUp: B.eat0, crunch: B.crunch, ovation: B.rise, bow: B.bow, loopCut: B.loopCut, lastFlowers: 14 },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN, labelsOff: B.labelsOff, hook: { out: S.HOOK_OUT, pulse: S.HOOK_PULSE },
  frames: { place: F.map(place), house: per((f) => (inO(f) ? S.houseAt(f) : 0)), drain: per((f) => S.drainAt(f)), glow: per((f) => (inO(f) ? S.glowAt(f) : 0)), moon: per((f) => S.moonAt(f)),
    boom: per((f) => S.boomAt(f)), chandelier: per((f) => (inO(f) ? S.swingAt(f) : 0)), curtains: per((f) => (inO(f) ? S.billowAt(f) : 0)),
    wigsUp: per((f) => (inO(f) ? mean(guests(f).map((g) => Math.max(0, g.wigY))) : 0)), clap: per((f) => (inO(f) ? mean(guests(f).map((g) => (g.mood === "clap" ? 1 : 0))) : 0)), stares: per((f) => (inO(f) ? mean(guests(f).map((g) => (g.mood === "angry" ? 1 : 0))) : 0)),
    level: per((f) => (place(f) === "ctrl" ? mean(Array.from({ length: S.LEVEL.cols }, (_, c) => S.levelAt(c, f))) : 0)), slider: per((f) => (place(f) === "ctrl" ? S.sliderAt(2, f) : 0)), speaker: per((f) => S.speakAt(f)), phones: per((f) => (place(f) === "lab" ? (S.phonesAt(0, f) === 0 ? 1 : 0) : 0)),
    flopAir: per((f) => { const q = S.flopAt(f); return q.on ? 1 - q.drape : 0; }), flowers: per((f) => S.flowersAt(f)), hogSpines: per((f) => (inO(f) && id(f) !== 3 ? S.poseAt("hog", f / S.FPS).fluff : 0)), hogBall: per((f) => (inO(f) && id(f) !== 3 ? S.poseAt("hog", f / S.FPS).curl : 0)) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
