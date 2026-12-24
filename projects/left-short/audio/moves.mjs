// node moves.mjs out.json: what MOVES in the picture of "Left" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// blinks, heads that turn, the turntable's eighth turns, the office signs, the drawers, the confetti, the round chevron, and for everything that sounds its screen x (-1 = left edge, 0 = middle, 1 = right edge): the sound sits where the picture is.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/left", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, pl = (f) => S.shotAt(f).place, same = (f) => id(f) === id(f - 1), F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), add = (o, x, y, z) => [o[0] + x, o[1] + y, o[2] + z];
const gate = (s) => (f) => pl(f) === "temple" ? [s * S.GATE.x, S.COURT + 2, S.WALLZ] : pl(f) === "gates" ? add(S.GATES, s * S.NEAR.x, 1, S.NEAR.z) : undefined;
const xs = { bean: track((f) => pose("bean", f) && S.placeOf("bean", f)), mini: track((f) => pose("mini", f) && S.placeOf("mini", f)), sloth: track((f) => { const o = S.slothAt(f); return o.on ? o.p : undefined; }), gold: track(gate(-1)), pudding: track(gate(1)) };
for (let i = 0; i < 7; i++) xs["p" + i] = track((f) => pl(f) === "study" ? S.placeOf("p" + i, f) : undefined);
const cubes = S.FALL.map((q) => sx(add(S.CUBES, q.x, q.y, q.z), q.L)), drawersX = Array.from({ length: S.DRAW.nx }, (_, i) => sx(add(S.OFFICE, (i - (S.DRAW.nx - 1) / 2) * S.DRAW.w, 1.4, S.DRAW.z), B.time + 2));
const tilesX = [0, 1, 2, 3, 4].map((i) => sx([(i - 2) * 0.186, S.PARA.top, 0.76], 30));      // (lr_temple.ts: the five tiles in the parapet)
// ---- things that happen
const MAIN = ["bean", "mini", "p0", "p1", "p2", "p3", "p4", "p5", "p6"];
const blinks = []; for (const w of MAIN) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = []; for (const w of ["bean", "mini", "p6"]) for (const s of S.SHOTS) if (pose(w, s.a)) { const v = (g) => pose(w, g)?.turn ?? 0; for (let f = s.a + 1; f < s.b; f++) { const d = v(f) - v(f - 1); if (Math.abs(d) >= 0.045 && !(f > s.a + 1 && Math.abs(v(f - 1) - v(f - 2)) >= 0.045)) heads.push({ who: w, f, to: Math.sign(d) }); } }
const eighth = []; for (let f = B.spin0 + 1, n = 1; f <= B.face + 2; f++) { const a = S.spinAt(f - 1), b = f >= B.face + 2 ? 6 * Math.PI : S.spinAt(f); while (n < 24 && b >= (n * Math.PI) / 4 - 1e-6 && b > a) { const t = (n * Math.PI) / 4; eighth.push({ n, f: R(f - 1 + Math.max(0, Math.min(1, (t - a) / (b - a)))) }); n++; } }
const signs = []; for (let f = 1; f < T; f++) for (const k of [0, 1]) if (pl(f) === "office" && S.signAt(f)[k] > 0.5 && (S.signAt(f - 1)[k] <= 0.5 || !same(f))) signs.push({ f, side: k ? 1 : -1 });
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, eighth, signs, bob, cubes, drawersX, tilesX, xs }, null, 0));
