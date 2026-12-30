// node moves.mjs out.json: what MOVES in the picture of "No one has ever shuffled this" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/cards/cues.mjs):
// blinks, heads that turn, landings, and the screen x of BEAN, the two others, the king card and the tiger (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/cards", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const own = (g, dy = 0.1) => F.map((f) => { const q = g(f); return q ? sx([q.p[0], q.p[1] + dy, q.p[2]], f) : null; });
const folk = (w) => (f) => { if (!S.inShot(id(f)).includes(w)) return undefined; const p = S.poseAt(w, f / S.FPS); return p?.on ? p : undefined; };
const king = (f) => S.cardsAt(f).find((c) => c.rank === "K"), fx = (w) => F.map((f) => sx(folk(w)(f) ? S.placeOf(w, f) : undefined, f));
const xs = { bean: fx("bean"), mia: fx("mia"), tom: fx("tom"), king: own(king, 0), tiger: own((f) => S.tigerAt(f)) };
const who = { bean: { v: folk("bean"), turn: (p) => p.turn, th: 0.055 }, mia: { v: folk("mia"), turn: (p) => p.turn, th: 0.055 }, tom: { v: folk("tom"), turn: (p) => p.turn, th: 0.055 }, tiger: { v: (f) => S.tigerAt(f) ?? undefined, turn: (p) => p.look[0], th: 0.25 } };
const blinks = [], heads = [], lands = [];
for (const [w, { v: fn, turn, th }] of Object.entries(who)) {
  const lid = (f) => { const p = fn(f); return p?.lidL ?? p?.lid; }, h = (f) => fn(f)?.hop, v = (f) => { const p = fn(f); return p ? turn(p) : undefined; }; let top = 0;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= th && !(Math.abs(e) >= th && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.03 && a < 0.004) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, xs }, null, 0));
