// node moves.mjs out.json: what MOVES in the picture of "YOU shocked the DOOR" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/shock/cues.mjs):
// blinks, heads that turn, landings, every time the cat gets visibly fluffier ("poff"), and the screen x of everybody (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/shock", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (f) => { if (!S.inShot(id(f)).includes("bean")) return undefined; const p = S.poseAt("bean", f / S.FPS); return p?.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const who = { bean: pose, cat: (f) => S.catAt(f) ?? undefined, door: (f) => S.doorAt(f) ?? undefined, drop: (f) => S.dropAt(f) ?? undefined };
const xs = Object.fromEntries(Object.entries(who).map(([w, fn]) => [w, F.map((f) => sx(w === "bean" ? (fn(f) ? S.placeOf("bean", f) : undefined) : fn(f)?.p, f))]));
const blinks = [], heads = [], lands = [], poffs = [];
for (const [w, fn] of Object.entries(who)) {
  const lid = (f) => { const p = fn(f); return p?.lidL ?? p?.lid; }, v = (f) => fn(f)?.turn, h = (f) => fn(f)?.hop; let top = 0;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= 0.055 && !(Math.abs(e) >= 0.055 && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.03 && a < 0.004) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
// ---- the cat: every clear step of fluff inside a shot, and every new shot in which it is clearly bigger than ever
let top = 0.1, ref = 0.1, lastF = -99;
for (const f of F) { const c = S.catAt(f); if (!c || f >= S.BEAT.mat) continue; if (!same(f)) ref = Math.min(ref, c.fl); if ((c.fl > ref + 0.085 || c.fl > top + 0.3) && f - lastF >= 9) { poffs.push({ f, fl: R(c.fl) }); lastF = f; } if (f === lastF) ref = c.fl; top = Math.max(top, c.fl); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, poffs, xs }, null, 0));
