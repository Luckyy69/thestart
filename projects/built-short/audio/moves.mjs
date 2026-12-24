// node moves.mjs out.json: what MOVES in the picture of "Built", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// blinks, heads that turn, the chair's sway, the paper animals' touch-downs, their pride, the leaf's swings, the rolling platform, the round chevron.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/built", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, cut = (f) => S.CUTS.filter((c) => c <= f).length, edges = [0, ...S.CUTS, T], MAIN = ["bean", "mini", "str0", "str1", "mk0", "mk1"], shot = (f) => S.shotAt(f).id;
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; }, same = (f) => cut(f) === cut(f - 1);
// frames in a..b where a value turns (highs of s * fn, inside one picture)
const turns = (a, b, fn, s = 1) => { const o = []; for (let f = a + 1; f < b - 1; f++) { const x = s * fn(f - 1), y = s * fn(f), z = s * fn(f + 1); if (y >= x && y > z && y - Math.min(x, z) > 1e-4) o.push(f); } return o; };
// frames in a..b where a value starts to run (its speed passes v)
const starts = (a, b, fn, v) => { const o = []; for (let f = a + 1; f < b; f++) if (Math.abs(fn(f) - fn(f - 1)) >= v && !(f > a + 1 && Math.abs(fn(f - 1) - fn(f - 2)) >= v)) o.push(f); return o; };
const blinks = []; for (const w of MAIN) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = []; for (const w of MAIN) for (let i = 0; i < edges.length - 1; i++) if (pose(w, edges[i])) for (const f of starts(edges[i], edges[i + 1], (g) => pose(w, g)?.turn ?? 0, 0.03)) heads.push({ who: w, f });
// the chair's sway: every time it leans furthest to one side, in the pictures where it is seen
const sway = []; for (let i = 0; i < edges.length - 1; i++) { const a = edges[i], b = edges[i + 1], id = shot(a); if (![2, 3, 5, 7, 15, 18, 21].includes(id)) continue; for (const s of [1, -1]) for (const f of turns(a, b, S.wobbleAt, s)) if (f < B.laugh && !(id === 15 && f < B.rollStop)) sway.push({ f, high: Math.abs(S.wobbleAt(f)), side: s }); }
// the paper animals: a hop is over when the height is back at zero
const BW = ["bird", "frog", "ele"], lands = [], prides = [];
for (const s of S.SHOTS) if (s.place === "paper") for (const w of BW) {
  const at = (f) => S.beastsAt(s.id, f).find((q) => q.w === w), H = (f) => at(f)?.hop ?? 0; if (!at(s.a)) continue; let up = 0;
  for (let f = s.a + 1; f < s.b; f++) { up = Math.max(up, H(f)); const low = H(f) < 0.012 && H(f) < H(f - 1) && (f + 1 >= s.b || H(f + 1) >= H(f)); if (low && up > 0.045) { lands.push({ who: w, f, high: up }); up = 0; } }
  for (let f = s.a + 1; f < s.b; f++) if (at(f).pride > 0.3 && at(f - 1).pride <= 0.3) prides.push({ who: w, f });
}
sway.sort((a, b) => a.f - b.f); lands.sort((a, b) => a.f - b.f);
const leafX = (f) => S.leafAt(f)?.p[0] ?? 0;
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, sway, lands, prides, leafSwings: [...turns(B.leaf0, B.leafLand, leafX), ...turns(B.leaf0, B.leafLand, leafX, -1)].sort((a, b) => a - b),
  bob: turns(B.tell, B.labelsOff, (f) => S.arrowAt(f / S.FPS).bob, -1) }, null, 1));
