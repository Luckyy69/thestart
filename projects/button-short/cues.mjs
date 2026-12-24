// node out/button/cues.mjs [out.json]: beats, events + per-frame tables of "Button" for the sound (read LIVE from the picture's story.ts; nothing typed here). Copy: projects/button-short/cues.mjs
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const D = "/home/user/thestart/src/videos/button";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: D, loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const F = Array.from({ length: S.TOTAL }, (_, f) => f), R = (v) => +(+v).toFixed(4), B = S.BEAT, per = (fn) => F.map((f) => R(fn(f) || 0)), pose = (w, f) => S.poseAt(w, f / S.FPS), id = (f) => S.shotAt(f).id, pl = (f) => S.shotAt(f).place, film = (c) => (c < 0 ? c + S.TOTAL : c);
/** the frames where fn rises through v inside a..b */
const rises = (fn, v, a = 1, b = S.TOTAL) => F.filter((f) => f >= Math.max(1, a) && f < b && fn(f) >= v && fn(f - 1) < v);
/** the landings of a figure (his feet come back to the ground) with the height of the hop */
const lands = (w, a, b) => { const o = []; let top = 0; for (let f = a; f < b; f++) { const p = pose(w, f), h = p.on ? p.hop : 0; if (h > 0.012) top = Math.max(top, h); else { if (top > 0.02) o.push({ f, h: R(top) }); top = 0; } } return o; };
const lampRows = {}; for (let q = 0; q < S.MAPR.rows; q++) { const t = Array.from({ length: S.MAPR.nx }, (_, c) => S.lampOff(q, c)), g = t.filter((x) => isFinite(x)); lampRows[q] = { from: R(Math.min(...g)), to: R(Math.max(...g)), stayOn: t.length - g.length }; }
const steps = F.filter((f) => f > B.duckGo && f <= B.duckThere && S.duckAt(f).on && Math.sign(Math.cos(((f - B.duckGo) / 8) * Math.PI)) !== Math.sign(Math.cos(((f - 1 - B.duckGo) / 8) * Math.PI)));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, fps: S.FPS, bpm: S.BPM, beatP: S.BEAT_P, beatSamples: S.BEAT_SAMPLES, beatsN: S.BEATS, loopN: S.LOOP_N, beats: B, shots: S.SHOTS, cuts: S.CUTS, words: S.WF, wordEnds: S.WEF, events: S.EVENTS, looks: S.LOOK_RAMPS,
  // EVERY PUSH of the button (f = the plate goes in = CLACK; k = how hard; an = frames of run-up before it; how)
  pushes: S.PUSHES.map((p) => ({ ...p, runUp: p.f < S.SHOTS[0].b ? film(p.f - p.an) : p.f - p.an, plateOut: p.f + (p.how === "soft" ? 7 : 3), shot: id(p.f) })),
  hops: S.HOPS.map((h) => ({ ...h, lands: h.f + h.n })), landings: { bean: lands("bean", 0, S.TOTAL), mini: lands("mini", 520, 643) },
  hook: { runUpStarts: S.TOTAL + S.C0, clack: B.clack0, looksUp: B.looks, smileDies: B.nothing, looksAtButton: B.sinks, blink: B.blink, textPulse: S.HOOK_PULSE[0], textOut: S.HOOK_OUT, duckRises: [B.duckRises, B.duckRises + 13], duckLooksAtHim: B.duckPeeks, duckLooksAtUs: B.duckAside, plateWobbles: [6, 30] },
  again: { bump: B.again1, shuttersRattle: [B.again1, B.again1 + 22], spin: [B.again2 - 8, B.again2], bump2: B.again2, crouch: B.again3 - 12, takeOff: B.leapUp, lands: B.again3, panelShakes: B.again3, duckLifted: [B.again3, B.again3 + 14], duckBlinks: 144 },
  cloud: { slidesIn: B.cloudIn, dark: B.dark, duckLooksAtUs: B.duckKnows },
  journey: { starts: B.travel, behind: B.behind, room: [196, 250], clack: [B.clackRoom, 240], hamsterLooksUp: B.hamUp, hamsterLooksAtUs: B.hamUs },
  map: { pullsUp: [B.map, 281], wave: [B.most, B.waveEnd], lampRows, lastRows: [322, 334], ownLampFlickers: [328, B.off], OFF: B.off, label: S.LABELS[0].f0 },
  years: { spring: B.spring, summer: B.summer, autumn: B.autumn, winter: B.winter },
  hall: { tilesTurn: S.TILE_F.map((f, i) => ({ f, to: i % 2 ? "red" : "green" })), ownLampBlinks: F.filter((f) => f >= 383 && f < 433 && (f - 383) % 10 === 0) },
  hamsters: { pullBack: [445, 460], lookUp: B.hamsUp, lookAway: B.hamsUp + 3 },
  dance: { steps: S.STEPS, people: S.CROWD },
  brain: { coloursFade: [531, 565], deskRises: [B.rise, B.rise + 14], takesOff: B.control - 8, CONTROL: B.control, signLights: B.control, crownLands: B.crown, secondHop: 629, clockTicks: F.filter((f) => f >= 520 && f < 643 && Math.abs((f - 520) / S.BEAT_P - Math.round((f - 520) / S.BEAT_P)) < 0.5 / S.BEAT_P) },
  mood: { grey: [643, B.wave], push: B.press4, light: B.light, paperBlowsPast: [B.paperIn, B.paperOut], duckLooksAtLight: B.duckRed, duckLooksAtHim: B.duckBean, duckBlinks: B.duckBlink, goldenWave: [B.wave, B.wave + 18], YOU: B.you },
  ending: { bubble: S.BUB_WIN[0], bubbleSettled: B.bubble, bubbleOff: B.labelsOff - 13, tell: B.tell, labelsOff: B.labelsOff },
  // THE LAST LAUGH: green ... he admires his button, pushes it once more ... the duck simply walks ... red again ... he looks up ... the duck looks at him, then at us ... the run-up of the hook
  laugh: { green: B.green, admires: B.admire, duckGoes: B.duckGo, duckLeavesFrame: B.duckExit, duckComesBackLarge: B.duckEnter, duckSteps: steps, push: B.press5, duckThere: B.duckThere, red: B.red, looksUp: B.looksUp, duckLooksAtHim: B.duckHim, duckLooksAtUs: B.duckUs, cutToRunUp: B.go, end: B.endF },
  bubWin: S.BUB_WIN, tellWin: S.TELL_WIN,
  frames: { place: F.map(pl), look: F.map((f) => S.shotAt(f).look), green: per(S.greenAt), dusk: per(S.duskAt), press: per((f) => (id(f) === 11 ? S.rowPress(f).press : pl(f) === "city" ? S.cabAt(f).press : 0)), cabRock: per((f) => (pl(f) === "city" ? S.cabAt(f).rock : 0)), shutters: per((f) => (pl(f) === "city" && id(f) !== 5 ? S.shutAt(f, 0) : 0)), sat: F.map((f) => S.satAt(f)),
    lampsOn: per((f) => { if (pl(f) !== "map") return 0; let n = 0; for (let q = 0; q < S.MAPR.rows; q++) for (let c = 0; c < S.MAPR.nx; c++) if (f < S.lampOff(q, c)) n++; return n / (S.MAPR.rows * S.MAPR.nx); }), beanHop: per((f) => { const p = pose("bean", f); return p.on ? p.hop : 0; }), duckX: per((f) => (S.duckAt(f).on ? S.duckAt(f).p[0] : 0)), duckZ: per((f) => (S.duckAt(f).on ? S.duckAt(f).p[2] : 0)), on: Object.fromEntries(S.ALL.map((w) => [w, F.map((f) => (S.placeOf(w, f) ? 1 : 0))])) } };
void rises; const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
