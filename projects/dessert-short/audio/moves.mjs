// node moves.mjs out.json: what MOVES in the picture of "Dessert" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// blinks, heads that turn, the round chevron, the stacks of plates, and for everything that sounds its screen x (-1 = left edge, 0 = middle, 1 = right edge): the sound sits where the picture is.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/dessert", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, pl = (f) => S.shotAt(f).place, same = (f) => id(f) === id(f - 1), F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), add = (o, x, y, z) => [o[0] + x, o[1] + y, o[2] + z], on = (q) => (q.on ? q.p : undefined);
const xs = { crumb: track((f) => on(S.crumbAt(f))), cake: track((f) => on(S.cakeAt(f))), cheese: track((f) => on(S.cheeseAt(f))), crest: track((f) => (S.flipAt(f).on ? [S.flipAt(f).x, S.TABLE.top, 0.6] : undefined)), pile: track((f) => (S.pilesOn(f) ? [S.PILES[0][0], 1, S.PILES[0][1]] : undefined)) };
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
const TR = S.TRAIN; xs.lowEnd = track((f) => (pl(f) === "out" ? add(S.OUT, TR.px, 1.4, 0) : undefined));
const crates = S.CRATES.filter((q) => q[2] > 200).map(([c, r_, L]) => ({ f: L, row: r_, x: sx(add(S.INNER, (c - 2) * (S.CRATE.p + 0.075), r_ * S.CRATE.p, -0.12), L) }));
const LX = (st, x) => add(S.LAB, st * S.STATION + x, 0.8, 0.7);
const pies = S.PIES.map((f, i) => ({ f, x: sx(LX(1, -0.45 + 0.3 * i), f) })), dishes = S.DISHES.map((f, i) => ({ f, x: sx(LX(2, -0.45 + 0.3 * i), f) }));
const bars = [0, 1].map((w) => Array.from({ length: w ? S.BAR.b : S.BAR.a }, (_, i) => ({ f: R(S.barLand(w, i)), x: sx(LX(3, w ? S.BAR.xb : S.BAR.xa), S.barLand(w, i)) })));
const button = sx(add(S.CTRL, S.BUTTON.x, 0.9, S.BUTTON.z), B.reset);
// ---- things that happen
const MAIN = ["bean", "mini", "r0", "r1", "t0", "t1", "lady", "gent"];
const blinks = []; for (const w of MAIN) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = []; for (const w of ["bean", "mini", "r0", "r1", "lady", "gent"]) for (const s of S.SHOTS) if (pose(w, s.a)) { const v = (g) => pose(w, g)?.turn ?? 0; for (let f = s.a + 1; f < s.b; f++) { const d = v(f) - v(f - 1); if (Math.abs(d) >= 0.045 && !(f > s.a + 1 && Math.abs(v(f - 1) - v(f - 2)) >= 0.045 && Math.sign(v(f - 1) - v(f - 2)) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); } }
const badger = []; for (let f = 1; f < T; f++) if (same(f) && S.badgerAt(f).on && S.badgerAt(f).lid > 0.85 && S.badgerAt(f - 1).lid <= 0.85) badger.push(f);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, badger, bob, crates, pies, dishes, bars, button, slides: S.SLIDES, xs }, null, 0));
