// node moves.mjs out.json: what MOVES in the picture of "Clock" and WHERE ON THE SCREEN it is, read live from story.ts, for build.py (the named beats and events come from ../../../out/clock/cues.mjs):
// blinks, heads that turn, the round chevron, and the screen x of everybody, of PHONE's box, the plane, the board, the wombat, its hatch, plate and sign, the numbers, the lab's plates and letters, and the two helpers (-1 = left edge, 0 = middle, 1 = right edge).
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/clock", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, id = (f) => S.shotAt(f).id, F = Array.from({ length: T }, (_, f) => f), R = (v) => +(+v).toFixed(3), same = (f) => f > 0 && id(f) === id(f - 1);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// ---- the lens: world point -> screen x
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => a.map((v) => v / Math.hypot(...a));
const sx = (p, f0) => { if (!p) return null; const f = ((Math.round(f0) % T) + T) % T, c = S.camAt(id(f), f), w = unit(sub(c.look, c.pos)), rt = unit([-w[2], 0, w[0]]), d = sub(p, c.pos), z = dot(d, w); return z < 0.05 ? null : R(Math.max(-3, Math.min(3, dot(d, rt) / z / (Math.tan((c.fov * Math.PI) / 360) * (1080 / 1920))))); };
const track = (fn) => F.map((f) => sx(fn(f), f)), xs = {}, term = (f) => S.shotAt(f).place === "term", off = (f) => S.shotAt(f).place === "office", lab = (f) => S.shotAt(f).place === "lab";
for (const w of S.ALL) xs[w] = track((f) => S.placeOf(w, f));
xs.phone = track((f) => (term(f) && [1, 4, 5, 24].includes(id(f)) ? [S.BOX[0], S.BX.h, S.BOX[2]] : undefined));
xs.plane = track((f) => { const p = S.planeAt(f); return p && [S.PLANE[0] + p.x, 1.5, S.PLANE[2]]; });
xs.board = track((f) => (id(f) === 3 ? S.BOARD : undefined));
xs.wombat = track((f) => (off(f) ? S.at(S.OFF, ...S.WOM) : undefined));
xs.hatch = track((f) => (off(f) ? S.at(S.OFF, (S.HATCH.x0 + S.HATCH.x1) / 2, S.HATCH.y0, 0) : undefined));
xs.slot = track((f) => (off(f) ? S.at(S.OFF, ...S.SLOT) : undefined));
xs.sign = track((f) => (off(f) ? S.at(S.OFF, ...S.SIGN) : undefined));
xs.k = track((f) => { const k = S.kAt(f); return k.on ? k.p : undefined; });
[0, 1, 2, 3].forEach((i) => { xs["num" + i] = track((f) => S.numsAt(f).find((n) => n.ch === i)?.p); xs["let" + i] = track((f) => { const w = S.whirlAt(f, i); return w.on ? w.p : undefined; }); xs["plate" + i] = track((f) => (lab(f) ? S.at(S.LAB, (i - 1.5) * S.SCR.gap, S.SCR.y, S.SCR.z) : undefined)); });
[0, 1].forEach((i) => { xs["eyer" + i] = track((f) => { const e = S.eyerAt(f, i); return e.on ? e.p : undefined; }); });
// ---- blinks and heads
const blinks = []; for (const w of S.ALL) for (const f of F) { const p = pose(w, f), q = f && pose(w, f - 1); if (p && q && same(f) && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const heads = [], turned = (who, v, a, b, lim) => { for (let f = a + 1; f < b; f++) { const d = v(f) - v(f - 1), e = f > a + 1 ? v(f - 1) - v(f - 2) : 0; if (Math.abs(d) >= lim && !(Math.abs(e) >= lim && Math.sign(e) === Math.sign(d))) heads.push({ who, f, to: Math.sign(d) }); } };
for (const w of S.ALL) for (const s of S.SHOTS) if (pose(w, s.a)) turned(w, (g) => pose(w, g)?.turn ?? 0, s.a, s.b, 0.055);
const bob = []; for (let f = B.tell; f < B.labelsOff; f++) { const h = (g) => S.arrowAt(g / S.FPS).bob; if (h(f) <= h(f - 1) && h(f) < h(f + 1)) bob.push(f); }
writeFileSync(process.argv[2], JSON.stringify({ blinks, heads, bob, xs }, null, 0));
