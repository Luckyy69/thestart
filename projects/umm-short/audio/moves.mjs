// node moves.mjs out.json: what MOVES in the picture of "Umm" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/umm/cues.mjs):
// blinks, heads that turn, the round chevron, and the screen x of everybody, of UMM, of the goose and of the word blocks (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/umm", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f0) => { if (!p) return null; const f = ((Math.round(f0) % T) + T) % T, c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {}, town = (f) => S.shotAt(f).place === "town";
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
xs.umm = track((f) => { const u = S.ummAt(f); return u.on ? u.p : undefined; }); xs.tiny = track((f) => { const u = S.tinyAt(f); return u.on ? u.p : undefined; }); xs.uh = track((f) => { const u = S.uhAt(f); return u.on ? u.p : undefined; });
xs.goose = track((f) => ([2, 8, 18, 20].includes(id(f)) ? S.GOOSE : undefined)); xs.stamp = track((f) => ([2, 18].includes(id(f)) ? S.STAMP : undefined));
for (let i = 0; i < S.LANDS.length; i++) xs["block" + (i + 1)] = track((f) => (f <= B.ummLand ? S.wordsAt(f).find((b) => b.icon === i)?.p : undefined));
void town;
// ---- blinks and heads
const blinks = []; for (const w of S.ALL) for (const f of F) { const p = pose(w, f), q = f && pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = [], turned = (who, v, a, b, lim) => { for (let f = a + 1; f < b; f++) { const d = v(f) - v(f - 1), e = f > a + 1 ? v(f - 1) - v(f - 2) : 0; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) turned(w, (g) => pose(w, g)?.turn ?? 0, s.a, s.b, 0.055);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
// ---- the white emptiness: the frame in which the picture rushes up to him fastest (undefined = it only creeps)
const W13 = S.SHOTS.find((q) => q.place === "void"), D = (f) => { const c = S.camPlain(W13.id, f); return Math.hypot(...sub(c.pos, c.look)); }; let rush; for (let f = W13.a + 2, m = 0; f < W13.b; f++) { const v = Math.log(D(f - 1) / D(f)); if (v > m && v > 0.08) { m = v; rush = f; } }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, bob, xs, rush }, null, 0));
