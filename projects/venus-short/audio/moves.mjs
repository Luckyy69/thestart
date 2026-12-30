// node moves.mjs out.json: what MOVES in the picture of "Monday lasts four months" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/venus/cues.mjs):
// blinks, heads that turn, landings, and the screen x of BEAN, the two GUESTS, MONDAY, TUESDAY, the sun, Venus, the satellite, the stone; the steps of the stone (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/venus", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const folk = (w) => (f) => { if (!S.inShot(id(f)).includes(w)) return undefined; const p = S.poseAt(w, f / S.FPS); return p?.on ? p : undefined; };
const block = (k) => (f) => S.monsAt(f).filter((q) => q.k === k).pop();      // (two MONDAYS: the newer one)
const own = (g) => F.map((f) => { const q = g(f); return q ? sx(q.p, f) : null; }), who_ = (w) => F.map((f) => sx(folk(w)(f) ? S.placeOf(w, f) : undefined, f));
const xs = { bean: who_("bean"), g0: who_("g0"), g1: who_("g1"), mon: own(block("mon")), tue: own(block("tue")), sun: own(S.sunAt), venus: own(S.venusAt), sat: own(S.satAt), stone: own(S.stoneAt) };
const F3 = { turn: (p) => p.turn, th: 0.055 }, B3 = { turn: (p) => p.look[0], th: 0.25 }, who = { bean: { v: folk("bean"), ...F3 }, g0: { v: folk("g0"), ...F3 }, g1: { v: folk("g1"), ...F3 }, mon: { v: block("mon"), ...B3 }, tue: { v: block("tue"), ...B3 }, sun: { v: S.sunAt, ...B3 }, venus: { v: S.venusAt, ...B3 } };
const stones = F.filter((f) => { const y = (q) => S.stoneAt(q)?.p[1]; return y(f) !== undefined && y(f - 1) > y(f) && y(f + 1) >= y(f) && Math.abs(xs.stone[f]) < 1.05; });
const blinks = [], heads = [], lands = [];
for (const [w, { v: g, turn, th }] of Object.entries(who)) {
  const fn = (f) => g(f) ?? undefined, lid = (f) => { const p = fn(f); return p?.lidL ?? p?.lL ?? p?.lid; }, h = (f) => fn(f)?.hop, v = (f) => { const p = fn(f); return p ? turn(p) : undefined; }; let top = 0;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= th && !(Math.abs(e) >= th && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.032 && a < 0.004) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, stones, xs }, null, 0));
