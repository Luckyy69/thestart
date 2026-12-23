// node moves.mjs out.json: what MOVES in the picture of "Petvoice", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// hops and landings, blinks (people and the old dog), heads that turn, the round chevron's bounces, the puppy's own little hops on its cushion.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/petvoice", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, cut = (f) => S.CUTS.filter((c) => c <= f).length, edges = [0, ...S.CUTS, T], MAIN = ["bean", "mini", "pal", "ada", "knight"];
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; }, beast = (w, f) => S.beastsAt(S.shotAt(f).id, f).find((b) => b.w === w);
// frames in a..b where a value turns (highs of s * fn, inside one picture)
const turns = (a, b, fn, s = 1) => { const o = []; for (let f = a + 1; f < b - 1; f++) { const x = s * fn(f - 1), y = s * fn(f), z = s * fn(f + 1); if (y >= x && y > z && y - Math.min(x, z) > 1e-4) o.push(f); } return o; };
// frames in a..b where a value starts to run (its speed passes v)
const starts = (a, b, fn, v) => { const o = []; for (let f = a + 1; f < b; f++) if (Math.abs(fn(f) - fn(f - 1)) >= v && !(f > a + 1 && Math.abs(fn(f - 1) - fn(f - 2)) >= v)) o.push(f); return o; };
const people = S.HOPS.map((h) => ({ who: h.w, f: h.f, land: h.f + h.n < T && cut(h.f) === cut(h.f + h.n) ? h.f + h.n : null, high: h.h }));
const blinks = []; for (const w of MAIN) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && cut(f) === cut(f - 1) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const oldBlinks = []; for (let f = 1; f < T; f++) { const p = beast("old", f), q = beast("old", f - 1); if (p && q && cut(f) === cut(f - 1) && p.lid > 0.97 && q.lid <= 0.97) oldBlinks.push(f); }
const heads = []; for (const w of MAIN) for (let i = 0; i < edges.length - 1; i++) if (pose(w, edges[i])) for (const f of starts(edges[i], edges[i + 1], (g) => pose(w, g)?.turn ?? 0, 0.05)) heads.push({ who: w, f });
const puppy = []; for (const s of S.SHOTS) if (s.place === "hall" && beast("puppy", s.a)) puppy.push(...turns(s.a, s.b, (f) => beast("puppy", f)?.hop ?? 0, -1).filter((f) => (beast("puppy", f - 2)?.hop ?? 0) > 0.015));
// the giant loudspeaker falls onto its block: the frames of its small bounces after the landing
const drop = S.spkDrop, sb = []; if (drop) for (let f = B.spkLand + 2; f < B.spkLand + 20; f++) if (drop(f) <= 1e-6 && drop(f - 1) > 1e-6) sb.push(f);
writeFileSync(process.argv[2], JSON.stringify({ speakerBounce: sb, people, blinks, oldBlinks, heads, puppy, bob: turns(B.tell, B.labelsOff, (f) => S.arrowAt(f / S.FPS).bob, -1) }, null, 1));
