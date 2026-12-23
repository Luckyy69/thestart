// node moves.mjs out.json: what MOVES in the picture of "Eleven", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// blinks (people and the crab), heads that turn, the crab's hops and its little clock, small bounces, falling boxes and tiles, jumping displays, lit cases, the glasses, the round chevron.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/eleven", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, cut = (f) => S.CUTS.filter((c) => c <= f).length, edges = [0, ...S.CUTS, T], MAIN = ["bean", "mini"];
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; }, same = (f) => cut(f) === cut(f - 1);
// frames in a..b where a value turns (highs of s * fn, inside one picture)
const turns = (a, b, fn, s = 1) => { const o = []; for (let f = a + 1; f < b - 1; f++) { const x = s * fn(f - 1), y = s * fn(f), z = s * fn(f + 1); if (y >= x && y > z && y - Math.min(x, z) > 1e-4) o.push(f); } return o; };
// frames in a..b where a value starts to run (its speed passes v)
const starts = (a, b, fn, v) => { const o = []; for (let f = a + 1; f < b; f++) if (Math.abs(fn(f) - fn(f - 1)) >= v && !(f > a + 1 && Math.abs(fn(f - 1) - fn(f - 2)) >= v)) o.push(f); return o; };
// frames after L on which a small bounce comes down again (higher than top metres before)
const bounces = (L, fn, top, n = 14) => turns(L + 1, L + n, fn, -1).filter((f) => Math.max(...[1, 2, 3, 4].map((k) => (f - k > L ? fn(f - k) : 0))) - fn(f) > top);
const blinks = []; for (const w of MAIN) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const crabBlinks = [], crabClock = [], crabHops = []; let up = null;
for (let f = 1; f < T; f++) {
  const p = S.crabAt(f), q = S.crabAt(f - 1); if (!p.on || !q.on || !same(f)) { up = null; continue; }
  if (p.lid > 0.9 && q.lid <= 0.9) crabBlinks.push(f); if (p.time !== q.time) crabClock.push({ f, time: p.time });
  if (p.hop > 1e-6 && q.hop <= 1e-6) up = f - 1; if (p.hop <= 1e-6 && q.hop > 1e-6 && up !== null) { let h = 0; for (let k = up; k < f; k++) h = Math.max(h, S.crabAt(k).hop); if (h > 0.03) crabHops.push({ f: up, land: f, high: h }); up = null; }
}
const heads = []; for (const w of MAIN) for (let i = 0; i < edges.length - 1; i++) if (pose(w, edges[i])) for (const f of starts(edges[i], edges[i + 1], (g) => pose(w, g)?.turn ?? 0, 0.05)) heads.push({ who: w, f });
// the boxes that fall onto the pile and into the gap in the wall
const falls = []; for (const [a, b] of [[74, 92], [660, 717]]) { const n = S.boxesAt(a).length; for (let i = 0; i < n; i++) { let moved = false; for (let f = a + 1; f < b; f++) { const y = S.boxesAt(f)[i].p[1], y0 = S.boxesAt(f - 1)[i].p[1]; if (y0 - y > 0.12) moved = true; else if (moved) { falls.push({ f: f - 1, x: S.boxesAt(f)[i].p[0], first: a }); break; } } } }
const flips = []; for (let i = 0; i < 4; i++) { const s = S.SHOTS[7 + i], o = [0, 1, 2, 3, 4].map((k) => s.a + k).find((f) => Math.abs(S.boardAt(i, f).sq) > 0.02); flips.push({ i, f: o ?? s.a, t: S.boardAt(i, s.a + 5).t }); }
const lit = []; for (let j = 0; j < S.GRID.ny; j++) for (let i = 0; i < S.GRID.nx; i++) for (let f = 509; f < 607; f++) if (S.litAt(i, j, f) > 0.5) { lit.push({ x: (2 * i) / (S.GRID.nx - 1) - 1, y: j / (S.GRID.ny - 1), f }); break; }
const specs = (f) => pose("mini", f)?.specY ?? 0, box = (f) => S.boxAt(f).p[1] - S.ROCK;
writeFileSync(process.argv[2], JSON.stringify({ blinks, crabBlinks, crabClock, crabHops, heads, falls, flips, lit, boxBounce: bounces(B.land, box, 0.004), specsBounce: bounces(B.specs, specs, 0.015), glassBounce: bounces(B.keeps, S.glassAt, 0.006),
  bob: turns(B.tell, B.labelsOff, (f) => S.arrowAt(f / S.FPS).bob, -1), pass: S.PASS.map((w) => S.placeOf(w, B.shipStop)?.[0] ?? 0) }, null, 1));
