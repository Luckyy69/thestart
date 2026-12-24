// node out/dessert/cues.mjs [out.json]: beats, events + per-frame tables of "Dessert" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/dessert-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/dessert";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), pl = (f) => S.shotAt(f).place, pose = (w, f) => S.poseAt(w, f / S.FPS);
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS,
  // every hard change of picture (276 = inside shot 9: the stomach -> the whole house)
  cuts: [...S.CUTS, S.UP].sort((a, b) => a - b), words: S.WF, wordEnds: S.WEF, hops: S.HOPS, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // THE HOOK runs from frame 845 through the seam: the last plate falls (845 ..), lands on the tower, the carriage tilts
  hook: { plateFalls: [S.TOTAL + S.C0, B.plate], plateLands: B.plate, tilt: [B.plate, B.plate + 4], groan: B.groan, textOut: S.HOOK_OUT },
  car: { crumbSlides: [B.crumbGo, B.crumbStop], badgerBlink: 78, warmLight: B.warm, platesTremble: [B.tremble, 101] },
  dessert: { doors: [B.doors, B.doors + 5], glides: [B.doors, B.cakeStop], stops: B.cakeStop, eyesGrow: [B.eyes, B.eyes + 9], suckIn: [B.room - 9, B.room], poof: B.room, hopLands: B.room + 9, levels: [B.room, B.room + 4], hop2: [187, 194] },
  tunnel: { dark: [199, B.burst], burst: B.burst, eyebrow: 213 },
  inside: { crates: S.CRATES.filter((c) => c[2]).map((c) => c[2]).sort((a, b) => a - b), house: S.UP, full: B.full, slides: S.SLIDES.filter((f) => f >= S.UP), bored: B.bored },
  study: { samePies: S.PIES, newDishes: S.DISHES, barA: Array.from({ length: S.BAR.a }, (_, i) => R(S.barLand(0, i))), barB: Array.from({ length: S.BAR.b }, (_, i) => R(S.barLand(1, i))), sixty: B.sixty, label: S.LABELS[1].f0, barBDone: B.barB },
  control: { tastes: S.TASTES.map((t) => ({ f: t[0], colour: t[1] })), gauge: F.filter((f) => f > 0 && S.gaugeAt(f).word !== S.gaugeAt(f - 1).word && pl(f) === "ctrl").map((f) => ({ f, word: S.gaugeAt(f).word })), cakeFalls: [B.reset - 9, B.reset], reset: B.reset, hop: [608, 616] },
  second: { drops: [B.second - 6, B.second], lands: B.second, fallsOpen: [B.no2 - 1, B.no2 + 4] },
  fresh: { eyes: 690, clothFlip: [B.flip - 2, B.flipEnd], dishesPop: [B.flip - 1, B.flipEnd] },
  ending: { bubble: S.BUB_WIN[0], bubbleSettled: B.bubble, tell: B.tell, tierBites: S.BITES, labelsOff: B.labelsOff },
  // THE LAST LAUGH: heavier than ever, silence, the badger blinks, a tiny square cheese rolls in, wet eyes, all lights on, two bounces, the full table
  laugh: { silence: [B.laugh, B.blink - 2], badgerBlink: B.blink, cheeseRolls: [B.cheese, B.cheeseStop], cheeseStops: B.cheeseStop, wetEyes: B.wet, outside: B.outB, lightsOn: B.lights, bounceLands: [842], back: B.back, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map(pl), look: F.map((f) => S.shotAt(f).look), tilt: per((f) => (pl(f) === "out" ? S.trainAt(f).tilt : S.tiltAt(f))), fat: per((f) => (pl(f) === "car" ? S.fatAt(f) : 0)), plateY: per((f) => S.plateAt(f).y), crumbX: per((f) => (S.crumbAt(f).on ? S.crumbAt(f).p[0] : 0)), tremble: per(S.trembleAt), doors: per((f) => (pl(f) === "aisle" ? S.doorsAt(f) : 0)), tiers: per((f) => (S.cakeAt(f).on ? S.cakeAt(f).n : 0)), glow: per((f) => S.cakeAt(f).glow), lamp: per((f) => (pl(f) === "car" || pl(f) === "out" ? S.lampAt(f) : 0)),
    gauge: per((f) => (pl(f) === "inner" || pl(f) === "ctrl" ? S.gaugeAt(f).k : 0)), gaugeWord: F.map((f) => (pl(f) === "inner" || pl(f) === "ctrl" ? S.gaugeAt(f).word : "")), flash: per((f) => S.flashAt(f)[1]), button: per((f) => (pl(f) === "ctrl" ? S.buttonAt(f).down : 0)), flipX: per((f) => (S.flipAt(f).on ? S.flipAt(f).x : 0)), cheeseX: per((f) => (S.cheeseAt(f).on ? S.cheeseAt(f).p[0] : 0)), beanHop: per((f) => pose("bean", f).hop), miniHop: per((f) => pose("mini", f).hop),
    on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
