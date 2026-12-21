// node out/blocks/cues.mjs [out.json]: THE BLOCK TABLE's landings, pops + row glows (frames) for audio/build.py
import { build } from "/home/user/remotion-demo/node_modules/esbuild/lib/main.js";
import { writeFileSync } from "fs";
const r = await build({ entryPoints: ["/home/user/remotion-demo/src/videos/blocks/story.ts"], bundle: true, format: "esm", write: false });
const S = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64"));
const o = { total: S.TOTAL, samples: S.MIX_SAMPLES, beat: S.BEAT_P, beats: S.BEAT, lands: S.LANDS.map((l) => ({ f: l.f, id: l.id, board: l.board, x: +l.p[0].toFixed(2), kick: l.kick, after: l.after })), pops: S.POPS.map((p) => ({ f: p.f, row: p.row, id: p.id, amp: p.amp })), rows: S.ROWS.map(({ id, glow, pop, resettle, amp }) => ({ id, glow, pop, resettle, amp })), mems: S.MEMS.map(({ id, out }) => ({ id, out })) };
const j = JSON.stringify(o, null, 1); if (process.argv[2]) writeFileSync(process.argv[2], j); else console.log(j);
