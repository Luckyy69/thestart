// node moves.mjs out.json: what MOVES in the picture of "Crunch", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// hops and landings, blinks, heads that turn, the hedgehog's glances and its rolling up, the round chevron's bounces, the chips that hop, the score tiles that start to flip, the swing of the chandelier.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/crunch", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, cut = (f) => S.CUTS.filter((c) => c <= f).length, edges = [0, ...S.CUTS, T];
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// frames in a..b where a value turns (highs of s * fn, inside one picture)
const turns = (a, b, fn, s = 1) => { const o = []; for (let f = a + 1; f < b - 1; f++) { const x = s * fn(f - 1), y = s * fn(f), z = s * fn(f + 1); if (y >= x && y > z && y - Math.min(x, z) > 1e-4) o.push(f); } return o; };
// frames in a..b where a value starts to run (its speed passes v)
const starts = (a, b, fn, v) => { const o = []; for (let f = a + 1; f < b; f++) if (Math.abs(fn(f) - fn(f - 1)) >= v && !(f > a + 1 && Math.abs(fn(f - 1) - fn(f - 2)) >= v)) o.push(f); return o; };
const people = S.HOPS.map((h) => ({ who: h.w, f: h.f, land: h.f + h.n < T && cut(h.f) === cut(h.f + h.n) ? h.f + h.n : null, high: h.h }));
const blinks = []; for (const w of S.ALL) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && cut(f) === cut(f - 1) && p.happy < 0.1 && p.sqz < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = []; for (const w of S.ALL) for (let i = 0; i < edges.length - 1; i++) if (pose(w, edges[i]) && edges[i] < B.loopCut) for (const f of starts(edges[i], edges[i + 1], (g) => pose(w, g)?.turn ?? 0, 0.05)) heads.push({ who: w, f });
const chipY = (key) => (f) => S.chipsAt(f).find((c) => c.key === key)?.p[1] ?? 0, leave = (a, b, fn) => { const o = []; for (let f = a + 1; f < b; f++) if (fn(f) - fn(f - 1) > 0.004 && fn(f - 1) - fn(Math.max(a, f - 2)) <= 0.004) o.push(f); return o; }, touch = (a, b, fn) => { const o = []; for (let f = a + 2; f < b; f++) if (Math.abs(fn(f) - fn(f - 1)) <= 0.004 && fn(f - 2) - fn(f - 1) > 0.004) o.push(f - 1); return o; };
const swing = []; for (let f = 0; f < T; f++) swing.push(S.shotAt(f).place === "opera" ? +Math.abs(S.swingAt(f) - S.swingAt((f + T - 1) % T)).toFixed(5) : 0);
writeFileSync(process.argv[2], JSON.stringify({
  people, blinks, heads, swing,
  chipUp: [...leave(B.lab, B.ctrl, chipY("plate0")), ...leave(B.lab, B.ctrl, chipY("plate1")), ...leave(B.shine - 2, B.brain, chipY("fresh"))].sort((a, b) => a - b),
  chipDown: [...touch(B.eat, B.ctrl, chipY("plate0")), ...touch(B.eat, B.ctrl, chipY("plate1")), ...touch(B.shine, B.brain, chipY("fresh"))].sort((a, b) => a - b),
  flips: [0, 1, 2].map((i) => { for (let f = 597; f < 640; f++) if (S.tileAt(i, f) > 0.1) return f; return null; }).filter((f) => f !== null),
  bob: turns(B.tell, B.labelsOff, (f) => S.arrowAt(f / S.FPS).bob, -1),
}, null, 1));
