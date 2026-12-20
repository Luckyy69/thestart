import json, re, unicodedata, sys
W = json.load(open('/home/user/happytears-short/voice/words.json'))
def key(w):
    s = unicodedata.normalize('NFKD', w).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]', '', s)
cnt = {}; keys = []; reps = []
for w in W:
    k = key(w['w']); cnt[k] = cnt.get(k, 0) + 1
    kk = k if cnt[k] == 1 else f"{k}{cnt[k]}"
    if cnt[k] > 1: reps.append(kk)
    keys.append(kk)
def obj(vals, fmt):
    items = [f"{k}: {fmt(v)}" for k, v in zip(keys, vals)]
    lines, cur = [], "  "
    for it in items:
        if len(cur) + len(it) + 2 > 140: lines.append(cur.rstrip()); cur = "  "
        cur += it + ", "
    lines.append(cur.rstrip())
    return "{\n" + "\n".join(lines) + "\n}"
last = W[-1]
out = []
out.append(f"// GENERATED from /home/user/happytears-short/voice/words.json ({len(W)} words, last word \"{last['w']}\" ends {last['e']:.2f} s = frame {round(last['e']*30)}; voice.wav 22.58 s,")
out.append("// the 0.8 s pause is already in it before \"Now\" (\"wobbles.\" ends WEF.wobbles -> \"Now the weird part\" WF.now 270). Do not edit by hand (regenerate: python3 src/videos/happytears/genwords.py src/videos/happytears/words.ts).")
out.append("// WORDS feeds the captions (common/Captions.tsx: the words AS SPOKEN; Happytears.tsx CAP_WORDS snaps the cut / switch words + trims hangs at caption-Y")
out.append("// changes); W = word start times in SECONDS, keyed by the lower-cased ASCII-folded word (punctuation + apostrophes dropped: \"cant\"); repeats get a")
out.append("// numeric suffix in order (your2, ...). WF = the same cues as FRAMES (round(s*30)), WE = word ENDS (s), WEF = word END frames.")
out.append("// Repeats: " + ", ".join(reps))
out.append("export const WORDS: { w: string; s: number; e: number }[] = " + json.dumps([{"w": w['w'], "s": w['s'], "e": w['e']} for w in W]) + ";")
out.append("/** word start times (s) */")
out.append("export const W = " + obj([w['s'] for w in W], lambda v: f"{v}") + " as const;")
out.append("export type WordKey = keyof typeof W;")
out.append("/** word start FRAMES (30 fps) */")
out.append("export const WF = " + obj([w['s'] for w in W], lambda v: f"{round(v*30)}") + " as const;")
out.append("/** word end times (s) */")
out.append("export const WE = " + obj([w['e'] for w in W], lambda v: f"{v}") + " as const;")
out.append("/** word END frames */")
out.append("export const WEF = " + obj([w['e'] for w in W], lambda v: f"{round(v*30)}") + " as const;")
open(sys.argv[1], 'w').write("\n".join(out) + "\n")
# gaps report
print("gaps (frames, >=3):")
for a, b in zip(W, W[1:]):
    g0, g1 = a['e']*30, b['s']*30
    if g1 - g0 >= 3: print(f"  {a['w']}->{b['w']}: {g0:.1f}-{g1:.1f}")
for w in W:
    if w['w'] in ('Now','Follow','In','Skip','That\'s'): print(w['w'], round(w['s']*30,2))
