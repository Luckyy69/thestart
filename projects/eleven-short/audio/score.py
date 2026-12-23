# The music of "Eleven": a lazy little island band that keeps being interrupted by THE MOTIF: four equal notes on the same pitch (A), 11:11. Synthesized instruments only (instruments.py). No voices, no singing.
# The motif itself is NOT in here: it is a picture event (build.py, mot()) and always a clean bell on A. The harmony is written around that A: it is the fifth of the island (D), the seventh of the night (B flat), the strange raised fourth of the
# pink sun (E flat), the third of the museum's salon (F) ... and when it is SPECIAL!, the key turns to A and the note is at home.
#   the hook: marimba, uke, hand drums ... THUNK, they stop; 11:11; they carry on . every single day: three quick bars, each one a step higher . the stars: strings that grow, the biggest chord of the night . one dry click: nothing .
#   the weird part: the island tune on low horns, far away in E flat . the city: a busy little machine band in double time; every ordinary clock plays its own crooked digits . the museum: a dusty harpsichord gavotte . AWAY!: it is swept down the hatch .
#   but 11:11: one held breath of glass . SPECIAL!: the key turns . KEEPS it!: dominant, tonic, the lid . looking for it: tiptoe . EVERYWHERE!: the harmony walks under a note that never moves . the clock isn't magic: only the band, dry .
#   a COLLECTOR!: the island tune as a proud march . the outro . the rescue: a fanfare, cut off in the middle of a note at 11:12 ... waves ... the same fanfare lets its shoulders hang . the shaker comes in with the next wave: frame 0.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (beat, midi, beats)
MOTIF = [(0, 81, 1), (1, 81, 1), (2, 81, 1), (3, 81, 1)]
ISLE = [(0, 78, .5), (.75, 74, .4), (1.5, 76, .4), (2, 69, .9), (3.25, 71, .2), (3.5, 74, .4), (4, 73, .5), (4.75, 76, .4), (5.5, 71, .4), (6, 69, .9), (7.25, 66, .2), (7.5, 67, .4)]
ISLEH = [(0, "D"), (3, "G"), (4, "A7"), (6, "D")]
CITY = [(0, 79, .5), (1, 74, .3), (1.5, 76, .3), (2, 83, .5), (3, 81, .4), (4, 78, .3), (4.5, 79, .3), (5, 74, .5), (6, 72, .3), (6.5, 76, .3), (7, 69, .5)]      # beats of the city: twice as fast
CITYH = [(0, "G"), (2, "Em"), (4, "D"), (6, "Am"), (7, "D")]
SALON = [(0, 77, .4), (.5, 81, .2), (.75, 79, .2), (1, 76, .4), (1.5, 72, .4), (2, 74, .4), (2.5, 82, .2), (2.75, 81, .2), (3, 79, .3), (3.5, 76, .4)]      # the gavotte
SALONH = [(0, "F"), (1, "C7"), (2, "Gm"), (3, "C7")]
SEEK = [(0, 62, .3), (.5, 65, .3), (1, 69, .3), (1.5, 68, .3), (2, 70, .3), (2.5, 64, .3), (3, 67, .3), (3.5, 61, .3)]      # on tiptoe
SUN = [(0, 67, .7), (.75, 63, .4), (1.5, 65, .5), (2, 58, 1.0), (3, 60, 1.2)]      # the island tune far away in E flat
FANF = [(0, 69, .30), (.33, 74, .30), (.67, 71, .30), (1, 76, .45), (1.5, 78, .22), (1.75, 73, .22), (2, 81, .45), (2.5, 78, .22), (2.75, 83, 1.4)]      # the rescue
CH = {"D": (38, (2, 6, 9)), "G": (43, (7, 11, 2)), "A7": (45, (9, 1, 4, 7)), "Em": (40, (4, 7, 11)), "Am": (45, (9, 0, 4)), "F": (41, (5, 9, 0)), "C7": (36, (0, 4, 7, 10)), "Gm": (43, (7, 10, 2)), "Bb": (34, (10, 2, 5, 9)), "Dm": (38, (2, 5, 9)), "E": (40, (4, 8, 11)), "F#m": (42, (6, 9, 1)), "A": (45, (9, 1, 4))}
TUNES = {"motif": MOTIF, "island": ISLE, "city": CITY, "salon": SALON, "seek": SEEK, "sun": SUN, "fanfare": FANF}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(hook=-19, hook2=-20, days=-18.5, night=-13.0, far=-24, weird=-20, city1=-20, city2=-20, city3=-20, salon=-21.5, away=-16, but=-25, special=-15.5, keep=-19.5, seek=-22, canon=-11.5, halo=-26, plain=-22, proud=-17, coll=-12.0, outro=-20.5, rise=-20, rescue=-8.5, sag=-19)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, BP, TOTAL = C["beats"], C["words"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"beach": (make_ir(.30, 611, hf=1.6), .08), "sky": (make_ir(3.2, 623, hf=.6, pre=.03), .42), "hall": (make_ir(1.7, 617, hf=.9, pre=.018), .22), "dry": (None, 0), "sea": (make_ir(1.4, 641, hf=1.1, pre=.03), .16)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="beach", tail=1.2):      # one scene: whatever plays in it starts and stops with it; only the room rings on
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, LEVEL[name], [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            x = shelf(shelf(x, 2200, 3.0, 'high'), 160, -1.5, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- little helpers of the orchestra
    def tutti(f, d, ms, bass, g=1.0, bright=1.0, low=1.0):       # everybody on one chord
        for i, m in enumerate(ms):
            p = -.7 + 1.4 * i / max(len(ms) - 1, 1); M(add(nrm(I.section(m, r_(), d, .012, .10, 1.1 * bright)), .75 * nrm(I.brass(m, r_(), d, bright)) if 55 <= m < 82 else .4 * nrm(I.recorder(m, r_(), d)) if m >= 82 else .8 * nrm(I.horn(m, r_(), d))), f, .15 * g, p)
        M(I.dbass(bass, r_(), min(d, .6)), f, .25 * g * low); M(I.timp(bass if bass >= 38 else bass + 12, r_(), .8), f, .27 * g * low)
    def crash(f, g, d=1.6): x = lp(I.cymbal(r_(), d), 9000); M(x, f, g, -.35); M(lp(I.cymbal(r_(), d), 9000), f, g, .35)
    def roll(f0, f1, m, g0, g1, step=1.35, fn=I.timp):
        n = max(2, int((f1 - f0) / step))
        for i in range(n): u = i / n; M(fn(m, r_(), .35), f0 + (f1 - f0) * u, g0 + (g1 - g0) * u ** 1.6, .15)
    def gliss(f0, f1, ms, g, p0=-.6, p1=.6, fn=I.harp):
        for i, m in enumerate(ms): u = i / max(len(ms) - 1, 1); M(fn(m, r_()), f0 + (f1 - f0) * u, g * (.6 + .4 * u), p0 + (p1 - p0) * u)
    def swell(ms, f0, f1, g, e0=.15, br=.8, rate=13):   # tremolo strings that grow
        for i, m in enumerate(ms): x = I.trem(m, r_(), F(f1 - f0), rate, br); M(x * np.interp(np.linspace(0, 1, len(x)), [0, 1], [e0, 1]) ** 1.3, f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.12):
        for i, m in enumerate(ms): M(I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br), f0, g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def tune(notes, a, bp, voices, b0=-9, b1=99, tr0=0):       # voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr + tr0, r_(), max(F(d * bp) * .96, .08)), a + q * bp, g, p)
    vn, pz = (lambda m, r, d: I.section(m, r, d, .018)), (lambda m, r, d: I.pizz(m, r, .4)); mar, pan_, cel, gk, xy, cl = (lambda m, r, d: I.marimba(m, r)), (lambda m, r, d: I.steelpan(m, r)), (lambda m, r, d: I.celesta(m, r)), (lambda m, r, d: I.glock(m, r)), (lambda m, r, d: I.xylo(m, r)), I.clarinet
    def band(a, b0, b1, bp=BP, g=1.0, tr=0, full=False, tuneon=True, drums=1.0, h=ISLEH, bass=1.0):      # THE ISLAND BAND, beats b0..b1 (beat 0 stands on frame a): lazy, a little behind the beat
        for i in range(int(np.ceil(b0 * 4 - .01)), int(np.ceil(b1 * 4 - .01))):
            q = i / 4; k = i % 8; f = a + q * bp + (.10 * bp if i % 2 else 0); ro, pcs = chord_at(h, q % 8); ro += tr      # (the sixteenths swing)
            if k in (2, 6): [M(I.uke(m + tr, r_(), .20 if k == 2 else .30), f + .22 * j, .062 * g, .42 - .08 * j) for j, m in enumerate(near(pcs, 62)[:4])]
            if k == 7: [M(I.uke(m + tr, r_(), .10), f + .16 * j, .030 * g, .42) for j, m in enumerate(near(pcs, 66)[2::-1])]
            if k in (0, 3, 6): M(I.dbass(ro + (0 if k < 6 else 7) if ro >= 36 else ro + 12, r_(), .42), f, (.20 if k == 0 else .13) * g * bass, -.05)
            c = {0: "l", 2: "s", 3: "o", 5: "s", 6: "o", 7: "o"}.get(k)
            if c: M(I.conga(r_(), c), f, dict(l=.13, o=.085, s=.045)[c] * g * drums, -.45 if c != "o" else -.25)
            M(I.shaker(r_(), .075 if i % 2 == 0 else .055), f, (.034 if i % 4 == 2 else .017) * g * drums, .6)
        if tuneon:
            for rep in range(int(b0 // 8), int(b1 // 8) + 1): tune(ISLE, a + rep * 8 * bp, bp, [(mar, 0, .15 * g, -.15), (mar, -12, .07 * g, -.3), (pan_, 0, .055 * g, .2)] + ([(pan_, 12, .05 * g, .3), (cl, 0, .035 * g, -.4)] if full else []), b0 - rep * 8 - .01, b1 - rep * 8 - .02, tr)

    # ============ 1. THE HOOK: the band is already playing; the clock lands, they stop; 11:11; they carry on as if nothing had happened ============
    la, gl, be = B["land"], B["glow"], B["beach"]; f0 = B["runUp"] - TOTAL; ps = C["motifStep"]
    def hook():
        band(0, 0, 2); [M(I.shaker(r_(), .07), f, .010 + .003 * i, .6) for i, f in enumerate(np.arange(f0, 0, BP / 4))]; [M(I.conga(r_(), k), -BP * q, .07, -.3) for q, k in ((.62, "o"), (.4, "s"), (.18, "o"))]; [M(I.marimba(m, r_()), -BP * q, .09, -.2) for q, m in ((.66, 71), (.4, 73), (.15, 74))]
    scene("hook", f0, la - .2, hook, 6, .4, "beach", .12)
    g2 = gl + 3 * ps + 1.6; b2 = np.ceil(g2 / BP * 2) / 2; scene("hook2", g2, be - .3, lambda: band(0, b2, be / BP, g=.9), .3, .8, "beach", .1)
    # ============ 2. EVERY SINGLE DAY!: three quick bars, a step higher each time ============
    wh, clo, ni = C["cuts"][1], C["cuts"][2], C["cuts"][3]
    def days():
        for k, (a, b, tr) in enumerate(((be, wh, 0), (wh, clo, 2), (clo, ni, 4))):
            bp = min((b - a) / 2, BP * .7); band(a, 0, (b - a) / bp - .1, bp, .8 + .15 * k, tr, k == 2, True, 1.1, [(0, "D"), (1, "G"), (2, "A7")]); gliss(b - 4, b, [62 + tr + q for q in (0, 4, 7, 12, 16)], .05, -.4, .4, I.marimba)
    scene("days", be, ni - .3, days, .2, .8, "beach", .15)
    # ============ 3. THE NIGHT: strings that grow for as long as the stars fly, then the biggest chord ============
    ga, sr, nc, cb = B["gather"], B["stars"], B["nightClose"], B["crabBlink"]
    def night():
        held((46, 53, 58, 65), ni, sr, .035, .2, .4); swell((70, 74, 77, 81), ga - 2, sr, .05, .04, .8, 11); roll(sr - 11, sr - .6, 34 + 12, .02, .13, 1.3); gliss(sr - 11, sr, near((10, 2, 5, 9), 58, 13), .07); M(I.glass(86, r_(), F(sr - ni), .3), ni, .03, .4)
        for i, m in enumerate((45, 50, 57, 62, 66, 69, 74, 78)): M(add(nrm(I.section(m, r_(), F(cb - sr) * .98, .02, .10, .8)), .7 * nrm(I.horn(m, r_(), F(nc - sr) * .98)) if m < 70 else np.zeros(1)), sr, .10, -.7 + .2 * i)
        for j in range(4): M(I.timp(38 if j % 2 == 0 else 45, r_(), 1.0), sr + j * ps, .30 - .03 * j, 0); M(I.dbass(38, r_(), .6), sr + j * ps, .16); [M(I.harp(m, r_(), 1.4), sr + j * ps + .1 * i, .06, -.5 + .25 * i) for i, m in enumerate((57, 69, 81, 93))]
        crash(sr, .035); gliss(sr + 4 * ps, nc + 6, near((2, 6, 9, 4), 74, 14), .045, .6, -.6, I.celesta)
    scene("night", ni, cb - .4, night, .4, 9, "sky", .02)
    # ============ 4. THE WEIRD PART: far away in E flat, the island tune on low horns ============
    w, st, pk, bu = B["weird"], B["sunTouch"], B["pink"], B["bus"]
    def weird():
        held((39, 46, 51, 55), w, bu, .07, .25, .4, .05); swell((67, 70, 74, 79), st, bu, .030, .1, .7, 9); M(I.timp(39, r_(), 1.2), st, .20); gliss(st, pk, near((3, 7, 10, 2), 58, 11), .055); bp = (bu - 2 - w) / 4.1; tune(SUN, w + .5, bp, [(I.horn, 0, .13, -.2), (I.horn, -12, .08, .2), (mar, 0, .06, .3)]); M(I.glass(82, r_(), F(bu - pk), .2), pk, .025, .3)
    scene("weird", w, bu - .3, weird, .3, 1.0, "sky", .12)
    # ============ 5. THE CITY: twice as fast, busy, always a little late ============
    ci = [B["bus"], B["lift"], B["wall"], B["oven"], B["belt"]]; h2 = BP / 2
    def city(a, b, q0, g=1.0, high=0):
        n = (b - a) / h2
        for i in range(int(n * 2)):
            q = q0 + i / 2; f = a + i * h2 / 2; ro, pcs = chord_at(CITYH, q % 8)
            if i % 2 == 0: M(I.dbass(ro, r_(), .2), f, .16 * g, -.1); M(I.pizz(ro + 12, r_(), .2), f, .06 * g, -.2)
            else: [M(I.pizz(m, r_(), .16), f + .1 * j, .055 * g, .35 - .1 * j) for j, m in enumerate(near(pcs, 60)[:3])]; M(I.snare(r_(), .05), f, .022 * g, .3)
            M(G.tock(r_(), 1500 if i % 2 else 1150, .04), f, .026 * g, -.55); i % 4 == 3 and M(G.tock(r_(), 1900, .04), f + h2 / 4, .02 * g, -.55)
        for rep in range(3): tune(CITY, a + (rep * 8 - q0) * h2, h2, [(cl, 0, .075 * g, -.2), (xy, 12, .075 * g, .3), (pz, 0, .05 * g, 0)] + ([(I.recorder, 12, .03 * g, .4)] if high else []), q0 - rep * 8 - .01, q0 + n - rep * 8 - .1, high)
    q1 = ((ci[2] - ci[0]) / h2) % 8
    scene("city1", ci[0], ci[2] - .4, lambda: city(ci[0], ci[2], 0), .1, .8, "beach", .08)
    stab = lambda f, ms, ba: (M(I.dbass(ba, r_(), .3), f, .2), [M(add(nrm(I.brass(m, r_(), .16)), .8 * nrm(I.section(m, r_(), .16, .008))), f, .07, -.4 + .25 * i) for i, m in enumerate(ms)])
    d1, d2 = 4 * C["digitStep"] + 1.5, 3 * C["digitStep"] + 1.5      # (the crooked digits of the clocks have the floor first)
    scene("city2", ci[2], ci[3] - .4, lambda: (stab(ci[2], (62, 67, 71, 77), 43), city(ci[2] + d1, ci[3], 0, 1, 1)), .05, .8, "beach", .08)
    scene("city3", ci[3], ci[4] - .4, lambda: (stab(ci[3], (63, 68, 72, 78), 44), city(ci[3] + d2, ci[4], 0, 1, 2)), .05, .8, "beach", .08)
    # ============ 6. THE MUSEUM: a gavotte with dust on it ... and down the hatch it goes ============
    mb, aw, bt = B["belt"], B["away"], B["but"]
    def salon():
        bp = (aw - mb) / 4; tune(SALON, mb, bp, [(I.harpsi, 0, .10, -.2), (cel, 12, .035, .3), (vn, 0, .045, .1)])
        for i in range(8): ro, pcs = chord_at(SALONH, i / 2); M(I.harpsi(ro if i % 2 == 0 else near(pcs, 53)[1], r_(), .25), mb + i * bp / 2, .09, -.35); i % 2 == 0 and M(I.pizz(ro, r_(), .4), mb + i * bp / 2, .10, .1); i % 2 and [M(I.pizz(m, r_(), .2), mb + i * bp / 2, .035, .4) for m in near(pcs, 60)[:2]]
        M(G.crackle(r_(), F(aw - mb), 26, (2200, 5200)), mb, .012, .5)
    scene("salon", mb, aw - .4, salon, .2, .8, "hall", .15)
    def away():                                         # everything slides down the hatch at once
        tutti(aw, .22, (53, 57, 60, 65, 69, 74), 41, .9, 1.2); n = 26; L = (bt - 5) - (aw + 3)
        for i in range(n): u = i / n; m = [k for k in range(43, 92) if k % 12 in (5, 7, 9, 10, 0, 2, 4)][::-1][i]; M(I.harpsi(m, r_(), .10), aw + 3 + L * u, .10 * (1 - .5 * u), .5 - u); i % 2 == 0 and M(I.xylo(m, r_(), .2), aw + 3 + L * u, .08 * (1 - .5 * u), .5 - u); i % 4 == 0 and M(I.pizz(max(m - 12, 40), r_(), .3), aw + 3 + L * u, .10, 0)
    scene("away", aw, bt - 1, away, .05, 5, "hall", .2)
    # ============ 7. BUT 11:11? one breath of glass ... SPECIAL!: the key turns and the note is at home ... KEEPS it! ============
    cs, sp, ca, kp, sk = B["closer"], B["special"], B["case"], B["keeps"], B["seek"]
    scene("but", bt, cs - .3, lambda: (M(I.glass(77, r_(), F(cs - bt), .3), bt + 1, .06, -.3), M(I.glass(72, r_(), F(cs - bt), .3), bt + 1, .05, .3), held((53, 60), bt + 4, cs, .03, .4, .4)), 3, 2, "hall", .3)
    def special():
        swell((65, 69, 72, 76), cs, sp, .045, .15, .7, 9); held((41, 53), cs, sp, .05, .3); gliss(sp - 6, sp, near((9, 1, 4, 11), 61, 12), .07); tutti(sp, F(ca - sp) * .55, (57, 61, 64, 69, 73, 76, 85), 45, .75, .9, .9); held((57, 64, 69, 73, 76, 81), sp, ca, .05, .03, .7, .2); [M(I.harp(m, r_(), 1.0), sp + 3 + 1.64 * i, .06, -.6 + .1 * i) for i, m in enumerate((69, 73, 76, 81, 85, 88, 85, 81, 76, 73, 69))]; swell((81, 85, 88), sp, ca, .022, 1, 1, 15)
    scene("special", cs, ca - .3, special, 2, 3, "hall", .35)
    def keep():
        held((45, 55, 61, 64), ca, kp - 1, .06, .1); tune([(0, 73, .9), (1, 76, .9), (2, 71, 1.0)], ca + 1, (kp - ca - 1) / 3, [(vn, 0, .06, .2), (cel, 12, .05, -.1)]); [M(I.harp(m, r_(), 1.2), kp + .5 * i, .09, -.4 + .15 * i) for i, m in enumerate((50, 57, 62, 66, 69, 74))]; held((50, 57, 62, 66, 74), kp, sk, .05, .06, .5); M(I.dbass(38, r_(), .6), kp, .16); tune([(0, 78, .4), (.5, 76, .4), (1, 78, .3), (1.33, 81, 1)], B["proud"], (sk - 2 - B["proud"]) / 2.4, [(cel, 0, .06, .2), (pz, -12, .06, -.2)])
    scene("keep", ca, sk - .3, keep, .3, 2, "hall", .3)
    # ============ 8. LOOKING FOR IT: on tiptoe ... EVERYWHERE!: the harmony walks under a note that never moves ============
    ev, bk = B["everywhere"], B["back"]
    def seek():
        bp = (ev - sk) / 8; tune(SEEK, sk, bp, [(pz, 0, .10, -.2), (pz, -12, .08, .1), (cl, 0, .025, .3)]); tune(SEEK, sk + 4 * bp, bp, [(pz, 12, .10, -.2), (pz, -12, .09, .1), (xy, 12, .035, .3)]); [M(G.tock(r_(), 1300 if i % 2 else 1000, .04), sk + i * bp / 2, .022, .5) for i in range(16)]; swell((57, 62, 64, 69), B["lit1"], ev - .5, .035, .05, .8, 13); roll(ev - 9, ev - .6, 45, .02, .15)
    scene("seek", sk, ev - .4, seek, .2, .5, "hall", .1)
    def canon():
        L = bk - .5 - ev; bp = L / 4
        for q, (ms, ba, g) in enumerate((((57, 62, 66, 69, 74, 78), 38, 1.1), ((58, 62, 65, 69, 74, 77), 34, .85), ((59, 62, 67, 69, 74, 79), 43, .9), ((57, 62, 66, 69, 78, 81), 38, 1.0))): tutti(ev + q * bp, F(bp) * .85, ms, ba, g, 1.1, 1.15)
        crash(ev, .07); gliss(ev, ev + 8, near((2, 6, 9), 74, 12), .05, -.6, .6, I.glock)
        for i in range(int(L / (ps / 2))): M(I.marimba((69, 81, 57, 81)[i % 4], r_(), .3), ev + i * ps / 2, .07, (-.8, .8, 0, -.4)[i % 4]); i % 2 == 0 and M(I.harp((93, 81)[i // 2 % 2], r_(), .5), ev + i * ps / 2, .05, (.7, -.7)[i // 2 % 2])
    scene("canon", ev, bk - .3, canon, .05, .6, "hall", .12)
    # ============ 9. BACK ON THE ROCK: a halo ... it isn't magic: only the band, dry ... a COLLECTOR! ============
    mo, co, cl_, ha = B["magicOff"], B["collection"], B["collector"], B["has"]
    scene("halo", bk, mo - .4, lambda: (held((62, 69, 74), bk, mo, .03, .3, .5), [M(I.celesta(m, r_()), bk + i * (mo - bk) / 9, .05, -.4 + .1 * i) for i, m in enumerate((74, 81, 78, 86, 81, 90, 86, 93, 90))], M(I.glass(88, r_(), F(mo - bk), .2), bk, .02, .3)), .4, .5, "sky", .02)
    nb = (co - mo - 5) / (BP * .75); scene("plain", mo + 5, co - .3, lambda: band(co - 8 * BP * .75, 8 - nb, 8, BP * .75, .9), .3, .8, "dry", .05)
    def proud():
        bp = (cl_ - co) / 4; band(co, 0, 4 - .1, bp, 1.1, 0, True); tune(ISLE, co, bp, [(I.brass, 0, .055, .1), (I.horn, -12, .06, -.2)], 0, 3.9); [M(I.snare(r_(), .07), co + i * bp / 2, .03 if i % 2 else .015, .2) for i in range(8)]; roll(cl_ - 7, cl_ - .5, 45, .03, .16)
    scene("proud", co, cl_ - .4, proud, .1, .5, "beach", .1)
    def coll():
        bp = (ha - .4 - cl_) / 4; tutti(cl_, F(bp) * .9, (57, 62, 66, 69, 74, 78, 81), 38, 1.0, 1.15, 1.2); crash(cl_, .08); band(cl_ - 4 * bp, 4, 8, bp, 1.3, 0, True); tune(ISLE, cl_ - 4 * bp, bp, [(I.brass, 0, .07, .1), (vn, 12, .05, -.3), (I.horn, -12, .06, -.2)], 4, 7.9); tutti(cl_ + 2 * bp, F(bp) * .6, (57, 62, 66, 74), 38, .5)
    scene("coll", cl_, ha - .3, coll, .05, .8, "beach", .12)
    # ============ 10. HAPPENED TO YOU? the band, at peace ... a shadow ... THE RESCUE, cut off in the middle of a note at 11:12 ============
    sh, ship, hn, ss, go, fl = B["shadow"], B["ship"], B["horn"], B["shipStop"], B["shipGo"], B["flip"]
    scene("outro", ha, sh + 3, lambda: band(ha, 0, (sh + 3 - ha) / BP, g=1.0), .2, 3, "beach", .2)
    scene("rise", sh, ship - .3, lambda: (swell((45, 50, 57, 64, 69), sh, ship, .06, .05, .9, 14), roll(sh + 1, ship - .6, 45, .03, .24, 1.2), [M(I.snare(r_(), .05), f, .02 + .006 * i, .25) for i, f in enumerate(np.arange(sh + 2, ship - .5, 1.1))]), .4, .3, "beach", .05)
    def rescue():
        bp = (ss - ship) / 3.4; V = [(I.brass, 0, .20, -.1), (I.brass, -5, .11, .3), (I.brass, -12, .12, .1), (vn, 0, .12, -.4), (vn, 12, .07, .4), (I.horn, -12, .14, -.2), (gk, 12, .035, .5)]; tune(FANF, ship, bp, V)
        for q, ms, ba in ((0, (57, 62, 66, 69), 38), (1, (55, 59, 64, 71), 43), (2, (57, 61, 64, 73), 45), (2.75, (59, 62, 67, 74, 79), 43)): tutti(ship + q * bp, F(bp) * (.8 if q < 2.7 else 1), ms, ba, .9, 1.1, 1.2)
        crash(ship, .10); crash(ship + 2.75 * bp, .08); [M(I.snare(r_(), .06), ship + q * bp, .07, .2) for q in (0, .33, .67, 1, 1.5, 1.75, 2, 2.33, 2.5, 2.67)]; gliss(ship, ship + 6, near((2, 6, 9), 74, 10), .05, -.5, .5, I.glock)
    scene("rescue", ship, ss - .25, rescue, .05, .5, "dry", .01)
    def sag():                                          # ... and the same fanfare lets its shoulders hang: every note a little flatter, every note a little longer
        e = fl - 1 - go; T0 = [0, .17, .36, 1.0]; V = [69, 74, 78]
        for i in range(3):
            n = ns(F(e * (T0[i + 1] - T0[i])) * (.95 if i < 2 else 1.0)); u = np.arange(n) / n; drop = (0, .5, 10.0)[i]
            for tr, k, g, p in ((0, "clar", .11, -.2), (0, "str", .10, .2), (-5, "str", .06, .4), (-9, "clar", .05, -.4)): M(I.bend(V[i] + tr - .12 * i - drop * u ** 1.5 + .25 * u * np.sin(2 * np.pi * 5.5 * F(e) * u), r_(), k) * np.interp(u, [0, .06, .8, 1], [.2, 1, .75, .05]), go + e * T0[i], g, p)
        for i, m in enumerate((50, 49, 47, 45)): M(I.pizz(m, r_(), .4), go + e * (0, .36, .58, .8)[i], .11 - .012 * i, 0)
    scene("sag", go, fl - .6, sag, .1, 1.5, "sea", .02)
    return BUS
