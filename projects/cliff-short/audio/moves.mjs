// node moves.mjs out.json: what MOVES in the picture of "Cliffhanger" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/cliff/cues.mjs):
// blinks, heads that turn, the round chevron, and the screen x of everybody, of the tiles in the laboratory, of the crooked tile, of the hole in the mural and of the falling tile (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/cliff", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f0) => { if (!p) return null; const f = ((Math.round(f0) % T) + T) % T, c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {};
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
xs.tile = track((f) => (S.shotAt(f).place === "raft" && [1, 17].includes(id(f)) ? [S.WALL.x + (S.WALL.cx + 0.5) * S.WALL.t + S.tileAt(f).x, 1.2, S.WALL.z] : undefined));
xs.hole = track((f) => (id(f) === 6 || id(f) === 7 ? S.at(S.HALL, ...S.HOLE) : undefined));
xs.crook = track((f) => (id(f) === 13 ? S.at(S.LAB, ...S.CROOK) : undefined));
S.TESTERS.forEach((w, i) => { xs["pic" + (i + 1)] = track((f) => (S.shotAt(f).place === "lab" && id(f) !== 11 ? S.at(S.LAB, S.PIC.x[i], 0.6, 0) : undefined)); });
// ---- the tasks: which tile clicks in when, on whose desk
const clicks = S.TASKS.flatMap((t, i) => t.map((q, k) => ({ f: q[2], who: i + 1, last: k === t.length - 1 }))).sort((a, b) => a.f - b.f);
// ---- blinks and heads
const blinks = []; for (const w of S.ALL) for (const f of F) { const p = pose(w, f), q = f && pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = [], turned = (who, v, a, b, lim) => { for (let f = a + 1; f < b; f++) { const d = v(f) - v(f - 1), e = f > a + 1 ? v(f - 1) - v(f - 2) : 0; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) turned(w, (g) => pose(w, g)?.turn ?? 0, s.a, s.b, 0.055);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, bob, xs, clicks }, null, 0));
