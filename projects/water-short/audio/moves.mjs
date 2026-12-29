// node moves.mjs out.json: what MOVES in the picture of "Your water is older than the SUN" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/water/cues.mjs):
// blinks, heads and eyes that turn, landings, and the screen x of BEAN, the old drop, the sun, the animals, the rocks and Earth (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/water", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w) => (f) => { if (!S.inShot(id(f)).includes(w)) return undefined; const p = S.poseAt(w, f / S.FPS); return p?.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const fn = { old: (f) => S.oldAt(f)[0], sun: (f) => S.sunAt(f) ?? undefined, earth: (f) => S.earthAt(f) ?? undefined, bean: pose("bean"), knight: pose("knight"), king: pose("king") };
for (const k of ["dino", "mam", "puf", "fishL", "fishR"]) fn[k] = (f) => S.beastsAt(f).find((v) => v.key === k);
for (const k of ["bus", "ov", "fall"]) fn[k] = (f) => S.rocksAt(f).find((v) => v.key === k);
const xs = Object.fromEntries(Object.entries(fn).map(([k, g]) => [k, F.map((f) => sx(["bean", "knight", "king"].includes(k) ? (g(f) ? S.placeOf(k, f) : undefined) : g(f)?.p, f))]));
const blinks = [], heads = [], lands = [];
for (const w of ["bean", "old", "sun", "dino"]) {
  const g = fn[w], lid = (f) => { const p = g(f); return p?.lidL ?? p?.lid; }, h = (f) => g(f)?.hop ?? undefined, v = (f) => { const p = g(f); return p ? p.turn ?? p.look[0] : undefined; }, th = w === "bean" ? 0.055 : 0.25; let top = 0;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.9 && b <= 0.9) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= th && !(Math.abs(e) >= th && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  if (w === "bean") for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.015 && a < 0.003) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, xs }, null, 0));
