// node moves.mjs out.json: what MOVES in the picture of "Baby pigeon" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/pigeon/cues.mjs):
// blinks, heads that turn, the round chevron, the ledges the camera passes on its way up, and the screen x of BEAN, the partner and his hat, the mother, the babies, the songbirds, the poster, the calendar and the door (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/pigeon", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; }, pigs = F.map((f) => S.pigsAt(f)), pig = (f, key) => pigs[f]?.find((p) => p.key === key), songs = F.map((f) => S.songsAt(f));
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f) => { if (!p) return null; const c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {}, place = (f) => S.shotAt(f).place;
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
for (const k of ["partner", "mom", "baby0", "baby1", "pass"]) xs[k] = track((f) => pig(f, k)?.p);
xs.hat = track((f) => { const p = pig(f, "partner"); return p?.hat ? [p.p[0] + p.hat[0], p.p[1], p.p[2]] : undefined; });
xs.poster = track((f) => (id(f) === 2 ? [S.POSTER.x, S.POSTER.y, S.POSTER.z] : undefined));
xs.cal = track((f) => (place(f) === "home" && S.calAt(f).on ? S.at(S.HOME, S.CAL.x, S.CAL.y, S.CAL.z) : undefined));
xs.door = track((f) => (place(f) === "door" ? S.at(S.DOOR, (S.DW.x0 + S.DW.x1) / 2, 0, 0) : undefined));
xs.songs = track((f) => { const q = songs[f]; return q.length ? [q.reduce((a, s) => a + s.p[0], 0) / q.length, 0, q[0].p[2]] : undefined; });
// ---- blinks and heads
const blinks = [], pushB = (who, lid) => { for (const f of F) { const a = lid(f), b = f ? lid(f - 1) : undefined; if (a !== undefined && b !== undefined && same(f) && a > 0.95 && b <= 0.95) blinks.push({ who, f }); } };
pushB("bean", (f) => pose("bean", f)?.lidL); for (const k of ["partner", "mom", "baby0", "baby1"]) pushB(k, (f) => pig(f, k)?.lid);
const heads = [], turned = (who, v, lim) => { for (const s of S.SHOTS) for (let f = s.a + 1; f < s.b; f++) { const a = v(f), b = v(f - 1), c = f > s.a + 1 ? v(f - 2) : b; if (a === undefined || b === undefined) continue; const d = a - b, e = c === undefined ? 0 : b - c; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
turned("bean", (f) => pose("bean", f)?.turn, 0.055); for (const k of ["partner", "mom"]) turned(k, (f) => pig(f, k)?.yaw, 0.09);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
// ---- the ledges that pass the lens while the camera climbs (every half storey, and the last edge)
const ledges = []; for (let f = B.up + 1; f <= B.top; f++) { const y = (g) => S.camPlain(id(g), g).pos[1], s = S.FLOOR / 2; if (Math.floor(y(f) / s) !== Math.floor(y(f - 1) / s)) ledges.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, bob, ledges, xs }, null, 0));
