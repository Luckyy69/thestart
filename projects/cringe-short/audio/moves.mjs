// node moves.mjs out.json: what MOVES in the picture of "Cringe", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// hops and landings, blinks, the owl's turns, BEAN's eyes darting about, the twelve thoughts popping, the class jumping at the shirt, the guests' little struggles, the round chevron's bounces, the crash on the screens.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/cringe", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, cut = (f) => S.CUTS.filter((c) => c <= f).length;
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// frames in a..b where a value turns (highs of s * fn, inside one picture)
const turns = (a, b, fn, s = 1) => { const o = []; for (let f = a + 1; f < b - 1; f++) { const x = s * fn(f - 1), y = s * fn(f), z = s * fn(f + 1); if (y >= x && y > z && y - Math.min(x, z) > 1e-4) o.push(f); } return o; };
// frames in a..b where a value starts to run (its speed passes v)
const starts = (a, b, fn, v) => { const o = []; for (let f = a + 1; f < b; f++) if (Math.abs(fn(f) - fn(f - 1)) >= v && !(f > a + 1 && Math.abs(fn(f - 1) - fn(f - 2)) >= v)) o.push(f); return o; };
const rises = (a, b, fn, k) => { for (let f = a + 1; f < b; f++) if (fn(f) >= k && fn(f - 1) < k) return f; return null; };
const people = S.HOPS.map((h) => ({ who: h.w, f: h.f, land: h.f + h.n < T && cut(h.f) === cut(h.f + h.n) ? h.f + h.n : null, high: h.h }));
const blinks = []; for (const w of ["bean", "mini", "pal"]) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const bean = (k) => (f) => pose("bean", f)?.look[k] ?? 0, turn = (f) => S.owlAt(f).turn, P = (w, k) => (f) => pose(w, f)?.[k] ?? 0;
const cr = (a, b) => { for (let f = a + 1; f < b; f++) { const x = S.feedAt(f - 1), y = S.feedAt(f); if (x !== null && y !== null && x < B.crash1 && y >= B.crash1) return +(f - 1 + (B.crash1 - x) / (y - x)).toFixed(2); } return null; };
writeFileSync(process.argv[2], JSON.stringify({
  people, blinks,
  owlTurns: [...starts(B.weird, B.study, turn, 0.05), ...starts(B.end, T, turn, 0.05)].filter((f) => S.CUTS.every((c) => Math.abs(c - f) > 1)),
  eyesBed: starts(B.bed, B.show, bean(0), 0.12), eyesStare: starts(B.recap, B.truth, bean(0), 0.12), eyesSaw: starts(B.saw, B.glance, bean(0), 0.12),
  crowd: S.STUDENTS.map((w) => rises(B.crowd - 1, B.recap, (f) => S.thoughtAt(w, f), 0.3)).filter((f) => f !== null).sort((a, b) => a - b),
  classHop: [...new Set(S.STUDENTS.map((w) => rises(B.tshirt - 6, B.dream, P(w, "hop"), 0.008)).filter((f) => f !== null))].sort((a, b) => a - b),
  nose: turns(B.truth, B.truth2, P("g1", "tilt")), mirror: turns(B.truth, B.truth2, P("g2", "tilt")), hat: turns(B.truth2, B.saw, P("g0", "hatR")), shoe: turns(B.truth2, B.saw, P("g3", "hop"), -1),
  bob: turns(B.tell, B.labelsOff, (f) => S.arrowAt(f / S.FPS).bob, -1), showCrash: cr(B.show, B.quiet), filmCrash: cr(B.screenDrop, B.back),
}, null, 1));
