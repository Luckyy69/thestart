// node moves.mjs out.json: what MOVES in the picture of "Button" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/button/cues.mjs):
// blinks, heads that turn (the duck and the hamster too), the round chevron, the tilting roof sign, and for everything that sounds its screen x (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/button", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, pl = (f) => S.shotAt(f).place, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; }, duck = (f) => { const d = S.duckAt(f); return d.on ? d : undefined; }, ham = (f) => (id(f) === 5 && f >= B.behind - 6) || id(f) === 10 ? S.hamAt(f, 0) : undefined;
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f0) => { if (!p) return null; const f = ((Math.round(f0) % T) + T) % T, c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {};
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
xs.duck = track((f) => duck(f)?.p); xs.light = track((f) => (pl(f) === "city" ? [S.PANEL.x, S.PANEL.y, S.PANEL.z] : undefined));
xs.cab = track((f) => (pl(f) === "city" ? [S.CAB.x, S.CAB.py, S.CAB.z] : pl(f) === "years" ? S.at(S.YEARS, S.CAB.x, S.CAB.py, S.CAB.z) : id(f) === 7 ? S.at(S.MAP, S.OWN.x, S.CAB.py, S.OWN.z) : undefined));
// ---- blinks and heads
const blinks = [], shut = (who, lid) => { for (const f of F) if (f && same(f)) { const a = lid(f), b = lid(f - 1); if (a !== undefined && b !== undefined && a > 0.97 && b <= 0.97) blinks.push({ who, f }); } };
for (const w of S.ALL) shut(w, (f) => { const p = pose(w, f); return p && p.happy < 0.1 ? p.lidL : undefined; }); shut("duck", (f) => duck(f)?.lid); shut("ham", (f) => ham(f)?.lid);
const heads = [], turned = (who, v, a, b, lim) => { for (let f = a + 1; f < b; f++) { const d = v(f) - v(f - 1), e = f > a + 1 ? v(f - 1) - v(f - 2) : 0; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) turned(w, (g) => pose(w, g)?.turn ?? 0, s.a, s.b, 0.055);
for (const s of S.SHOTS) { let b = s.b; while (b > s.a && !duck(b - 1)) b--; if (duck(s.a)) turned("duck", (g) => duck(g)?.hy ?? 0, s.a, b, 0.09); }
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
// ---- the roof sign tilts a step further
const sign = []; for (const f of F) if (f > 1 && same(f) && Math.abs(S.signAt(f) - S.signAt(f - 1)) > 0.01 && Math.abs(S.signAt(f - 1) - S.signAt(f - 2)) <= 0.01 && !sign.some((q) => f - q < 12)) sign.push(f);
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, bob, sign, xs }, null, 0));
