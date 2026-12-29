// node moves.mjs out.json: what MOVES in the picture of "42 FOLDS to the MOON" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/fold/cues.mjs):
// blinks, heads that turn, landings, and the screen x of BEAN, the guinea pig, its score board, the moon and the skyscraper (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/fold", loader: "ts" }, bundle: true, format: "esm", write: false, jsx: "automatic", logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (f) => { if (!S.inShot(id(f)).includes("bean")) return undefined; const p = S.poseAt("bean", f / S.FPS); return p?.on ? p : undefined; };
const prop = (f, k) => S.propsAt(f).find((p) => p.k === k && p.s > 0.05), board = (f) => S.propsAt(f).find((p) => p.k === "label" && /^score/.test(p.key) && p.s > 0.05);
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const xs = { bean: F.map((f) => sx(pose(f) ? S.placeOf("bean", f) : undefined, f)), pig: F.map((f) => sx(prop(f, "pig")?.p, f)), score: F.map((f) => sx(board(f)?.p, f)), moon: F.map((f) => sx(prop(f, "moon")?.p, f)), tower: F.map((f) => sx(prop(f, "tower")?.p, f)) };
const lidOf = { bean: (f) => pose(f)?.lidL, pig: (f) => { const p = prop(f, "pig"); return p?.face?.lid ?? p?.lid; }, moon: (f) => { const p = prop(f, "moon"); return p?.face?.lid ?? p?.lid; } }, blinks = [], heads = [], lands = [];
for (const [w, lid] of Object.entries(lidOf)) for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const t = (q) => pose(q)?.turn, a = t(f), b = t(f - 1), c = f > s.a + 1 ? t(f - 2) : b; if (a === undefined || b === undefined) continue; const d = a - b, e = b - c; if (Math.abs(d) >= 0.055 && !(Math.abs(e) >= 0.055 && Math.sign(e) === Math.sign(d))) heads.push({ who: "bean", f, to: Math.sign(d) }); }
let top = 0; for (const f of F) { if (!same(f)) top = 0; const a = pose(f)?.hop; if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.03 && a < 0.004) { lands.push({ who: "bean", f, h: R(top) }); top = 0; } }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, xs }, null, 0));
