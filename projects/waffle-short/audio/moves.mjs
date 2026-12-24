// node moves.mjs out.json: what MOVES in the picture of "Waffle" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/waffle/cues.mjs):
// blinks, heads that turn, the round chevron, and the screen x of everybody, of the giant waffles, the card, the letters, the golden picture (the meaning), the lid over the sun and the sign in the hall (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/waffle", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1), isle = (f) => S.shotAt(f).place === "isle";
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f0) => { if (!p) return null; const f = ((Math.round(f0) % T) + T) % T, c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {};
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
S.SLABS.forEach((q, i) => { xs["slab" + (i + 1)] = track((f) => (isle(f) && S.slabAt(i, f).on ? [q.p[0], 1.5, q.p[1]] : undefined)); });
xs.card = track((f) => (isle(f) && S.placeOf("bison", f) ? [S.POD.x, S.POD.h + S.CARD.y, S.POD.z] : undefined));
xs.meaning = track((f) => { const k = S.stickerAt(f); return !k.on ? undefined : k.space === "sky" ? S.at(S.SKY, ...k.at) : k.space === "world" ? k.at : S.onSlab(S.BOARD, k.at[0], 1.8 + k.at[1], k.at[2]); });
xs.lid = track((f) => { const l = S.lidAt(f), a = ((S.SUN.az + l.x) * Math.PI) / 180; return isle(f) && l.on ? [Math.sin(a) * 60, 15, Math.cos(a) * 60] : undefined; });
for (let i = 0; i < 6; i++) xs["letter" + i] = track((f) => ([17, 20].includes(id(f)) ? S.onSlab(S.BOARD, S.tilesAt(f)[i].x, S.SLABS[S.BOARD].q + 0.3, 0) : undefined));
xs.sign = track((f) => (S.shotAt(f).place === "hall" ? S.at(S.HALL, S.HSIGN.x, S.HSIGN.y, S.WALLZ) : undefined));
// ---- blinks and heads
const blinks = []; for (const w of S.ALL) for (const f of F) { const p = pose(w, f), q = f && pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = [], turned = (who, v, a, b, lim) => { for (let f = a + 1; f < b; f++) { const d = v(f) - v(f - 1), e = f > a + 1 ? v(f - 1) - v(f - 2) : 0; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) turned(w, (g) => pose(w, g)?.turn ?? 0, s.a, s.b, 0.055);
// ---- the frozen beat: only his eyes still move
const eyes = []; { const v = (g) => pose("bean", g)?.look ?? [0, 0]; let last = -9; for (let f = B.freeze + 1; f < B.resume; f++) if (Math.hypot(v(f)[0] - v(f - 1)[0], v(f)[1] - v(f - 1)[1]) > 0.25 && f - last > 3) { eyes.push(f); last = f; } }
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, eyes, bob, xs }, null, 0));
