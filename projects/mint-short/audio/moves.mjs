// node moves.mjs out.json: what MOVES in the picture of "Mint", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// hops and landings, the mint's bounces and steps, the beetles' marching steps, the snoring box, the alarm lamp's flashes, blinks, flippers, the penguin's shuffle, the round chevron's bounces.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/mint", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, B = S.BEAT, R = (v, d = 3) => +(+v).toFixed(d), cut = (f) => S.CUTS.filter((c) => c <= f).length;
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// frames in a..b where a value turns: lows / highs of fn (inside one picture)
const turns = (a, b, fn, s) => { const o = []; for (let f = a + 1; f < b - 1; f++) { const x = s * fn(f - 1), y = s * fn(f), z = s * fn(f + 1); if (y >= x && y > z && y - Math.min(x, z) > 1e-4) o.push(f); } return o; };
const lows = (a, b, fn) => turns(a, b, fn, -1), highs = (a, b, fn) => turns(a, b, fn, 1);
const people = S.HOPS.map((h) => ({ who: h.w, f: h.f, land: h.f + h.n < T && (cut(h.f) === cut(h.f + h.n) || h.w !== "mini") ? h.f + h.n : null, high: h.h }));
const my = (f) => S.mintAt(f).p[1], beetle = (f) => { const b = S.beetlesAt(f)[4]; return b ? b.hop : 0; };
const blinks = []; for (const w of S.ALL) for (let f = 1; f < T; f++) { const p = pose(w, f), q = pose(w, f - 1); if (p && q && p.happy < 0.1 && p.lidL > 0.97 && q.lidL <= 0.97) blinks.push({ who: w, f }); }
const flap = (f) => pose("penguin", f)?.flap ?? 0;
writeFileSync(process.argv[2], JSON.stringify({
  people, blinks,
  mintBounce: [...lows(B.loopCut, T, my), ...lows(0, B.mintHop + 1, my)], mintSteps: lows(B.mintWalk, B.mintStop + 1, my), mintJump: lows(B.trickHop - 3, B.trick, my),
  steps: [...lows(B.field, B.drop, beetle), ...lows(B.drop, B.puff + 1, beetle)],
  snore: highs(B.room, B.mintWalk, (f) => S.boxAt(1, f).sq), dance: lows(B.winter + 1, B.brain, (f) => S.boxAt(0, f).hop),
  flashes: [B.alarm, ...highs(B.alarm + 2, B.but, S.alarmAt)], flaps: [...highs(B.cube, 110, flap), ...highs(B.storm + 3, B.loopCut, flap)],
  shuffle: lows(B.slideP, B.laugh, (f) => pose("penguin", f)?.sq ?? 0), bob: lows(B.tell, B.labelsOff, (f) => S.arrowAt(f / S.FPS).bob).map(Math.round),
}, null, 1));
