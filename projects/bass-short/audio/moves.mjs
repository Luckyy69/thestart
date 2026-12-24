// node moves.mjs out.json: what MOVES in the picture of "Bass" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// the rafts that are lifted one after the other when the hippo's button goes down, the crowd that rises, blinks, the chevron, and for everything that sounds its screen x (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/bass", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3);
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {};
for (const w of ["bean", "mini", ...S.CROWD, ...S.RES]) xs[w] = track((f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p.p : undefined; });
xs.hippo = track((f) => S.hippoAt(f).on ? S.hippoAt(f).p : undefined);
for (const q of S.RAFTS) xs["r_" + q.id] = track((f) => S.shotAt(f).place === "lagoon" ? [q.x, 0, q.z] : undefined);
// ---- things that happen
// (a raft is lifted when the button's own ring reaches it: the first frame it rides 2.5 cm higher than its own low before)
const lifts = []; for (const [shot, press] of [[2, B.press1], [14, B.press2]]) { const s = S.SHOTS[shot - 1]; for (const q of S.RAFTS) { if (!S.CROWD_R.includes(q.id)) continue; const h = (f) => S.heightAt(q.x, q.z, f, [S.waterAt(f)[1]]); for (let f = press + 1; f < s.b - 1; f++) if (h(f) > 0.025) { const x = sx([q.x, 0, q.z], f); if (x !== null && Math.abs(x) < 1.1) lifts.push({ raft: q.id, f, x, shot }); break; } } }
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ lifts, bob, xs }, null, 0));
