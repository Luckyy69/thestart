// node moves.mjs out.json: what MOVES in the picture of "The sky is full of VIOLET" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/sky/cues.mjs):
// blinks, heads that turn, landings, and the screen x of BEAN, the bee and the bouncing fellow (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/sky", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (f) => { if (!S.inShot(id(f)).includes("bean")) return undefined; const p = S.poseAt("bean", f / S.FPS); return p?.on ? p : undefined; };
const bee = (f) => { const b = S.beeAt(f); return b ? { p: b.p, turn: b.look } : undefined; };
const PATH = { 5: S.TINY_V, 6: S.BLUE_PATH, 7: S.VIOLET_PATH };
const ball = (f) => { const P = PATH[id(f)]; if (!P) return undefined; const q = S.pinAt(Math.min(f, S.BEAT.more), P), o = S.originOf(S.shotAt(f).place); return { p: [o[0] + q.x, o[1] + q.y, o[2]] }; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const who = { bean: pose, bee, ball };
const xs = Object.fromEntries(Object.entries(who).map(([w, fn]) => [w, F.map((f) => sx(w === "bean" ? (fn(f) ? S.placeOf("bean", f) : undefined) : fn(f)?.p, f))]));
const blinks = [], heads = [], lands = [];
for (const [w, fn] of Object.entries(who)) {
  const lid = (f) => fn(f)?.lidL, v = (f) => fn(f)?.turn, h = (f) => fn(f)?.hop; let top = 0; const min = w === "bee" ? 0.14 : 0.055;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= min && !(Math.abs(e) >= min && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.03 && a < 0.004) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, xs }, null, 0));
