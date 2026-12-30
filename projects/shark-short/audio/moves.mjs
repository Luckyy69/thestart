// node moves.mjs out.json: what MOVES in the picture of "A tree is the new guy" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/shark/cues.mjs):
// blinks, heads that turn, landings, the dinosaurs' steps, and the screen x of BEAN, the SHARK, the TREE, the dinosaurs and every board (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/shark", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const bean = (f) => { if (!S.inShot(id(f)).includes("bean")) return undefined; const p = S.poseAt("bean", f / S.FPS); return p?.on ? p : undefined; }, tree = (f) => (id(f) >= 13 ? S.treesAt(f)[0] : undefined), dino = (i) => (f) => S.dinosAt(f).find((d) => d.i === i);
const own = (g) => F.map((f) => { const q = g(f); return q ? sx(q.p, f) : null; });
const xs = { bean: F.map((f) => sx(bean(f) ? S.placeOf("bean", f) : undefined, f)), shark: own(S.sharkAt), tree: own(tree), tree0: own((f) => (id(f) === 5 ? S.treesAt(f).find((t) => t.v === 0) : undefined)), tree1: own((f) => (id(f) === 5 ? S.treesAt(f).find((t) => t.v === 1) : undefined)) };
for (const i of [0, 1, 2]) xs["dino" + i] = own(dino(i));
for (const f of F) for (const b of S.boardsAt(f)) (xs["b_" + b.id] ??= F.map(() => null))[f] = sx(b.p, f);
const blinks = [], heads = [], lands = [], dinoSteps = [];
const who = { bean: { v: bean, turn: (p) => p.turn, th: 0.055, lid: (p) => p.lidL }, tree: { v: tree, turn: (p) => p.look[0], th: 0.2, lid: (p) => p.lid } };
for (const [w, { v: g, turn, th, lid: ld }] of Object.entries(who)) {
  const lid = (f) => { const p = g(f); return p ? ld(p) : undefined; }, v = (f) => { const p = g(f); return p ? turn(p) : undefined; }; let top = 0;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= th && !(Math.abs(e) >= th && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  const h = (f) => (w === "tree" ? (tree(f) ? tree(f).p[1] - S.LEDGE : undefined) : g(f)?.hop);
  for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.032 && a < 0.004) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
for (const i of [0, 1, 2]) for (let f = 2; f < T; f++) { const [a, b, c] = [f - 2, f - 1, f].map((q) => dino(i)(q)?.hop); if (a === undefined || b === undefined || c === undefined || id(f - 2) !== id(f)) continue; if (b < a && b <= c && b < 0.03) dinoSteps.push({ who: "dino" + i, f: f - 1, shot: id(f) }); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, dinoSteps, xs }, null, 0));
