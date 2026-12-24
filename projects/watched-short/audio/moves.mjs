// node moves.mjs out.json: what MOVES in the picture of "Watched" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// footsteps, blinks, heads that turn, the pigeon's feet, slalom blocks that are passed, the falling and returning boxes, the round chevron, and for everything that sounds its screen x (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/watched", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, pl = (f) => S.shotAt(f).place, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f0) => { if (!p) return null; const f = ((Math.round(f0) % T) + T) % T, c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {};
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
xs.bird = track((f) => (S.pigeonAt(f).on ? S.pigeonAt(f).p : undefined));
// ---- feet: a foot is down when its lift has gone back to nothing
const steps = [];
for (const w of S.ALL) for (const leg of ["lR", "lL"]) { let up = 0; for (const f of F) { const p = pose(w, f); if (!p || !same(f)) { up = 0; if (!p) continue; } const h = p[leg][1]; if (h < 0.006 && up > 0.012) { steps.push({ w, f, x: xs[w][f] }); } up = h < 0.006 ? 0 : Math.max(up, h); } }
steps.sort((a, b) => a.f - b.f);
// ---- the pigeon walks away: it reaches the next row when its z has come that far
const birdSteps = []; { const row = (f) => (S.SEAT[2] - S.pigeonAt(f).p[2]) / S.RING.bd; let n = 1; for (let f = B.leave; f < 780; f++) if (S.pigeonAt(f).on && row(f) >= n - 0.02) { birdSteps.push({ f, x: xs.bird[f] }); n++; } }
// ---- slalom blocks that p0 passes
const passes = []; for (let f = 1; f < T; f++) if (same(f) && [10, 12, 13, 14].includes(id(f))) { const k = (g) => Math.floor((S.runAt("p0", g) - S.PITCH.laneX) / S.PITCH.gap); if (k(f) > k(f - 1)) passes.push({ f, k: k(f), x: xs.p0[f] }); }
const cones = S.CONEF.map(([k, f]) => ({ tips: f, flat: f + 7, x: sx([S.STUDY[0] + S.PITCH.laneX + k * S.PITCH.gap, 0.3, S.PITCH.laneZ], f + 7) }));
const falls = S.FALLS.map((q, i) => ({ i, f: q.L, x: sx(q.p, q.L) })), puffs = S.CFALL.map((q) => ({ f: q[3], x: sx([q[0], q[1], q[2]], q[3]) }));
// ---- blinks and heads
const blinks = []; for (const w of S.ALL) for (const f of F) { const p = pose(w, f), q = f && pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = []; for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) { const v = (g) => pose(w, g)?.turn ?? 0; for (let f = s.a + 1; f < s.b; f++) { const d = v(f) - v(f - 1); if (Math.abs(d) >= 0.055 && !(f > s.a + 1 && Math.abs(v(f - 1) - v(f - 2)) >= 0.055 && Math.sign(v(f - 1) - v(f - 2)) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); } }
const birdBlinks = []; for (const f of F) if (same(f) && S.pigeonAt(f).on && S.pigeonAt(f).lid > 0.85 && S.pigeonAt(f - 1).lid <= 0.85) birdBlinks.push(f);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ steps, birdSteps, passes, cones, falls, puffs, blinks, heads, birdBlinks, bob, xs }, null, 0));
