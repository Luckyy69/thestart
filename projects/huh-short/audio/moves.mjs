// node moves.mjs out.json: what MOVES in the picture of "What?!" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from out/huh/cues.mjs):
// blinks, heads that turn, landings, the round chevron, the ticks of the loading bars, the four lamps, and the screen x of everybody and every thing (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/huh", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1), place = (f) => S.shotAt(f).place;
const pose = (w, f) => { if (!S.inShot(id(f)).includes(w)) return undefined; const p = S.poseAt(w, f / S.FPS); return p?.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const far = (p, f) => { if (!p) return undefined; const O = S.originOf(place(f)); return Math.abs(O[0]) > 20 && Math.abs(p[0]) < 20 ? S.at(O, p[0], p[1], p[2]) : p; };      // (local or world: the picture gives both)
const track = (fn) => F.map((f) => sx(far(fn(f), f), f)), who = { bean: (f) => pose("bean", f), lion: (f) => pose("lion", f), staff0: (f) => S.staffAt(f)[0], staff1: (f) => S.staffAt(f)[1], robot: (f) => S.robotAt(f) ?? undefined };
const xs = Object.fromEntries(Object.entries(who).map(([w, fn]) => [w, track((f) => (w === "bean" || w === "lion" ? (fn(f) ? S.placeOf(w, f) : undefined) : fn(f)?.p))])); xs.bubble = track((f) => S.bubAt(f)?.p); xs.box = track((f) => S.boxAt(f)?.p); xs.hatch = track((f) => (id(f) === 6 ? S.EARH : undefined));
// ---- blinks, heads, landings
const blinks = [], heads = [], lands = [];
for (const [w, fn] of Object.entries(who)) {
  const lid = (f) => { const p = fn(f); return p?.lidL ?? p?.lid; }, v = (f) => fn(f)?.turn, h = (f) => fn(f)?.hop; let top = 0;
  for (const f of F) { const a = lid(f), b = same(f) ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && a > 0.95 && b <= 0.95) blinks.push({ who: w, f }); }
  for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined || xs[w][f] === null) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= 0.055 && !(Math.abs(e) >= 0.055 && Math.sign(e) === Math.sign(d))) heads.push({ who: w, f, to: Math.sign(d) }); }
  for (const f of F) { if (!same(f)) top = 0; const a = h(f); if (a === undefined) { top = 0; continue; } top = Math.max(top, a); if (top > 0.03 && a < 0.004) { lands.push({ who: w, f, h: R(top) }); top = 0; } }
}
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
// ---- the loading bars: every frame on which the number (or the bar) makes a step; the lamps: when each one goes on or out
const bar = F.map((f) => { const b = S.barAt(f); return b && b.on > 0.3 ? { pct: b.pct, p: R(b.p), big: b.big } : null; }), barSteps = F.filter((f) => bar[f] && (!bar[f - 1] || bar[f].pct !== bar[f - 1].pct)).map((f) => ({ f, pct: bar[f].pct, big: bar[f].big }));
const lampsOut = [], lampsOn = []; for (const f of F) if (same(f)) S.lampsAt(f).forEach((v, i) => { const u = S.lampsAt(f - 1)[i]; if (u > 0.5 && v <= 0.5) lampsOut.push({ f, i }); if (u <= 0.5 && v > 0.5) lampsOn.push({ f, i }); });
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, lands, bob, barSteps, lampsOut, lampsOn, xs }, null, 0));
