// node moves.mjs out.json: what MOVES in the picture of "Sandwich", read live from story.ts (sandwiches, candies, people, chewing), for build.py. The named beats and events come from ../cues.mjs.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/sandwich", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, cut = (f) => S.CUTS.filter((c) => c <= f).length;
// flights: runs of frames in which y stands above its rest height (inside one picture between two cuts). -> { who, id, f: take-off, land, high }
const flights = (name, id, y, rest, eps, step = 1) => {
  const o = []; let a = -1, top = 0;
  for (let i = 0; i <= T / step; i++) {
    const f = i * step, v = f < T ? y(f) : undefined, up = v !== undefined && v - rest > eps, same = i > 0 && cut(f) === cut(f - step);
    if (a >= 0 && (!up || !same)) { o.push({ who: name, id, f: a, land: up || v === undefined || !same ? null : f, high: +top.toFixed(3) }); a = -1; }
    if (up && a < 0) { const p = i > 0 && same ? y(f - step) : undefined; a = p === undefined ? f : f - step; top = 0; }
    if (a >= 0) top = Math.max(top, v - rest);
  }
  return o;
};
const on = (id, f) => S.viewsAt(f).some((v) => v.id === id);
const sand = (id, key) => (f) => { if (!on(id, f)) return undefined; const s = S.sandsAt(id, f).find((q) => q.key === key); return s && s.p[1]; };
const keys = new Set(); for (let f = 0; f < T; f++) for (const v of S.viewsAt(f)) for (const s of S.sandsAt(v.id, f)) keys.add(v.id + ":" + s.key);
const sands = [...keys].flatMap((k) => { const [id, key] = k.split(":"); return flights(key, +id, sand(+id, key), S.PT, 0.004); });
const people = S.ALL.flatMap((w) => flights(w, 0, (f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p.hop : undefined; }, 0, 0.0015));
// candies: every touch-down of each one after the bowl has landed (the lowest points of its path)
const candies = [];
for (const c of S.candiesAt(S.BEAT.bowlLand + 1)) {
  const y = (f) => S.candiesAt(f).find((q) => q.i === c.i)?.p[1], rest = y(S.BEAT.less + 6) ?? y(S.BEAT.less - 1); if (rest === undefined) continue;
  for (let f = S.BEAT.bowlLand + 4; f < S.BEAT.less + 6; f += 0.25) { const v = y(f), a = y(f - 0.25), b = y(f + 0.25); if (v !== undefined && v - rest < 0.02 && a > v + 1e-6 && b >= v - 1e-9) candies.push({ i: c.i, f, x: +(c.p[0] - S.LAB[0]).toFixed(2) }); }
}
// bites: a sandwich that loses a bite in the middle of a picture
const bites = []; for (let f = 1; f < T; f++) for (const v of S.viewsAt(f)) if (cut(f) === cut(f - 1) && on(v.id, f - 1)) for (const s of S.sandsAt(v.id, f)) { const p = S.sandsAt(v.id, f - 1).find((q) => q.key === s.key); if (p && s.bite > p.bite) bites.push({ f, key: s.key, id: v.id }); }
// chewing: the closed mouth works (purse / flat in turns, a full cheek); one entry = the middle of one "purse"
const chews = []; for (const w of S.ALL) { let a = -1; for (let f = 0; f <= T; f++) { const p = f < T ? S.poseAt(w, f / S.FPS) : { on: false }, k = p.on && S.viewsAt(f).some((v) => S.inShot(v.id).includes(w)) && p.mouth === "purse" && p.cheek > 0.02 && (f === 0 || cut(f) === cut(f - 1) || a < 0); if (k && a < 0) a = f; if (!k && a >= 0) { chews.push({ w, f: (a + f - 1) / 2, cheek: +(S.poseAt(w, a / S.FPS).cheek ?? 0).toFixed(2) }); a = -1; } } }
writeFileSync(process.argv[2], JSON.stringify({ sands, people, candies, bites, chews }, null, 1));
