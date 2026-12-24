// node moves.mjs out.json: what MOVES in the picture of "You too" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/youtoo/cues.mjs):
// blinks, heads that turn, landings, the round chevron, and the screen x of everybody and of the lid, the plates, the answer, the box, the racers, the lantern (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/youtoo", loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1), place = (f) => S.shotAt(f).place;
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {}, kit = (f) => place(f) === "kit", K = (x, y, z) => S.at(S.KIT, x, y, z);
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
xs.panda = track((f) => { const p = S.pandaAt(f); return p.on ? p.p : undefined; });
xs.lid = track((f) => (place(f) === "tree" ? S.lidAt(f).p : undefined));
xs.lamp = track((f) => (place(f) === "tree" ? [0.24, 0.9, -2.05] : undefined));
xs.quokka = track((f) => { const q = S.quokkaAt(f); return q.on ? K(...q.p) : undefined; });
["ENJOY", "YOUR", "MEAL!"].forEach((w, i) => { xs["plate" + i] = track((f) => { const p = S.platesAt(f).find((q) => q.w === w); return p ? K(p.x, S.BELT.y, 0.77) : undefined; }); });
xs.answer = track((f) => (id(f) === 9 || id(f) === 10 ? K(S.ANS.x + S.sendAt(f).x, S.BELT.y, S.ANS.z) : undefined));
xs.box = track((f) => { const b = S.boxAt(f); return b.on ? K(...b.p) : undefined; });
xs.pan = track((f) => (kit(f) && id(f) <= 11 ? K(1.16, 1.2, -1) : undefined));
for (const w of ["mouth", "brain"]) xs[w] = track((f) => (place(f) === "track" ? S.at(S.TRK, ...S.racerAt(w, f).p) : undefined));
xs.door = track((f) => (place(f) === "door" ? S.at(S.DOOR, 0.62 + 1.02 * S.doorAt(f), 1, -0.4) : undefined));
F.forEach((f) => S.saysAt(f).forEach((q, i) => { (xs["say" + i] ??= F.map(() => null))[f] = R(2 * q.x - 1); }));
// ---- blinks and heads
const blinks = []; for (const w of S.ALL) for (const f of F) { const p = pose(w, f), q = f && pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = [], turned = (who, v, a, b, lim) => { for (let f = a + 1; f < b; f++) { const d = v(f) - v(f - 1), e = f > a + 1 ? v(f - 1) - v(f - 2) : 0; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) turned(w, (g) => pose(w, g)?.turn ?? 0, s.a, s.b, 0.055);
// ---- everybody who hops and comes down again (more than 4 cm; in the kitchen only when it is quiet)
const lands = [], hop = (who, h, ok) => { let up = -1, top = 0; for (const f of F) { const v = ok(f) ? h(f) : 0; if (!same(f)) up = -1; if (v > 0.004 && up < 0) { up = f; top = 0; } top = Math.max(top, v); if (up >= 0 && v <= 0.004) { if (top > 0.04 && ok(f)) lands.push({ who, up, f, h: R(top) }); up = -1; } } };
hop("quokka", (f) => S.quokkaAt(f).hop, (f) => id(f) >= 12 && id(f) <= 14); hop("mouth", (f) => S.racerAt("mouth", f).hop, (f) => place(f) === "track"); for (const w of S.VIS) hop(w, (f) => pose(w, f)?.hop ?? 0, (f) => id(f) === 18);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, bob, xs }, null, 0));
