// node moves.mjs out.json: what MOVES in the picture of "Keys", read live from story.ts, for build.py (the named beats and events come from ../cues.mjs):
// every movement of BEAN's hat (the hidden keys dangle from it), hops and landings, things that fly out of the coat, the red panda's slow blinks, PAL who falls asleep on his feet, the keys on their own.
import { build } from "/home/user/thestart/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ stdin: { contents: `export * from "./story";`, resolveDir: process.env.STORY_DIR ?? "/home/user/thestart/src/videos/keys", loader: "ts" }, bundle: true, format: "esm", write: false, logLevel: "error" });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const T = S.TOTAL, R = (v, d = 3) => +(+v).toFixed(d), cut = (f) => S.CUTS.filter((c) => c <= f).length, same = (a, b) => a >= 0 && b < T && cut(a) === cut(b);
const pose = (w, f) => { const p = S.poseAt(w, f / S.FPS); return p.on ? p : undefined; };
// runs of frames in which y stands above eps, inside one picture -> { who, f: take-off, land, high }
const people = S.ALL.flatMap((w) => {
  const o = []; let a = -1, top = 0;
  for (let f = 0; f <= T; f++) {
    const p = f < T ? pose(w, f) : undefined, up = p && p.hop > 0.0015, sm = f > 0 && f < T && same(f - 1, f);
    if (a >= 0 && (!up || !sm)) { o.push({ who: w, f: a, land: p && sm ? f : null, high: R(top) }); a = -1; }
    if (up && a < 0) { a = sm && pose(w, f - 1) ? f - 1 : f; top = 0; } if (a >= 0) top = Math.max(top, p.hop);
  } return o;
});
// the hat: where it is on the screen plane (m), its speed, and every swing (a peak of the speed inside one picture)
const hat = (f) => { const p = pose("bean", f); return p && S.keysAt(f).mode === "hat" ? [1.5 * Math.sin(p.lean) + 0.4 * Math.sin(p.tilt) + 0.6 * Math.sin(p.bend) + 0.12 * p.turn, p.hop + 1.4 * p.sq + p.neck + 0.3 * p.shrug - 0.05 * p.pitch] : undefined; };
const sp = Array.from({ length: T }, (_, f) => { const a = f > 0 && same(f - 1, f) ? hat(f - 1) : undefined, b = hat(f); return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0; });
const hats = []; for (let f = 1; f < T; f++) if (sp[f] > 0.006 && sp[f] >= sp[f - 1] && sp[f] > (sp[f + 1] ?? 0)) { const q = hats[hats.length - 1]; if (q && f - q.f < 5) { if (sp[f] > 1.3 * q.v) { q.f = f; q.v = R(sp[f], 4); } } else hats.push({ f, v: R(sp[f], 4) }); }
// things that fly out of the coat: first frame of the flight and the landing
const flights = S.PILE.map((q, i) => { const L = q[7]; if (L < 0) return null; let a = L; for (let k = 1; k < 30; k++) { const f = ((L - k) % T + T) % T; if (S.thingsAt(S.viewsAt(f)[0].id, f).some((t) => t.key === `t${i}`)) a = L - k; else break; } return { kind: q[0], f: a, land: L, x: q[1] }; }).filter(Boolean);
// slow blinks of the red panda (visible, lids fully shut for a moment)
const blinks = []; { const seen = (f) => { const p = f < T && S.inShot(S.viewsAt(f)[0].id).includes("panda") ? pose("panda", f) : undefined; return p && p.happy < 0.1 && p.blow < 0.1 && p.lidL > 0.97; }; for (let f = 1; f < T; f++) if (seen(f) && !seen(f - 1)) blinks.push(f); }
// PAL asleep on his feet: where he tips the most, and where he jerks up
const doze = []; for (let f = S.BEAT.full + 6; f < S.SHOTS[3].b - 1; f++) { const a = pose("pal", f - 1), b = pose("pal", f), c = pose("pal", f + 1); if (a && b && c && b.tilt > 0.12 && b.tilt >= a.tilt && b.tilt > c.tilt) doze.push(f); }
// the red panda leans on the door: the frame of the furthest lean
let lean = S.BEAT.lean, best = 0; for (let f = S.BEAT.laugh; f < S.BEAT.loopCut; f++) { const v = Math.abs(pose("panda", f)?.lean ?? 0); if (v > best + 1e-4) { best = v; lean = f; } }
writeFileSync(process.argv[2], JSON.stringify({ people, hats, flights, blinks, doze, lean }, null, 1));
