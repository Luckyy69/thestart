# The music of "Crunch": a small mock-opera overture in E flat, own melodies, played by synthesized instruments (instruments.py). No voices, no singing.
# THE THEME (THEME below) is a singer who takes a huge leap, trips over his own ornament and bows. It is heard as:
#   hook: on tiptoe (pizzicato, clarinet), in a house that wants silence . a held breath . a scandal in the basses . the soft chip: a hopeful harp and strings that SAG when it lands .
#   DISGUSTING: one ugly chord that shudders . the weird part: B minor, muted, a harp for the moon . the study: a neat little science waltz-in-four . the control room: tiptoe, then a climb to UP! .
#   Suddenly: nothing (one high harmonic) . the shine: a harp and a shiver . FRESHER!: the theme sparkles . the brain: a pompous gavotte that THINS OUT to nothing before the crunch . 10 10 10: three chords .
#   "noisy eater": the theme ashamed, in C minor . EXPERT!: the theme with everybody . the outro: the theme at peace . the last laugh: NO music . the ovation: the theme as the final cadence; its last chord falls on the loop cut and dies away in the first frames of the film.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, tt, rng, lp, hp, fades, make_ir, momentary, pan
import instruments as I
import sfx_gen as G
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (beat, midi, beats)
THEME = [(0, 70, .45), (.5, 79, .25), (.75, 77, .25), (1, 74, .45), (1.5, 75, .45), (2, 80, .7), (2.75, 72, .25), (3, 74, .45), (3.5, 70, .4), (4, 77, .5), (4.5, 84, .25), (4.75, 82, .25), (5, 79, .5), (5.5, 75, .25), (5.75, 76, .25), (6, 77, .5), (6.5, 74, .5), (7, 75, .9)]
HARM = [(0, "Eb"), (1, "Bb7"), (1.5, "Eb"), (2, "Ab"), (3, "Bb7"), (4, "Fm"), (4.5, "Bb7"), (5, "Eb"), (6, "Bb7"), (7, "Eb")]
SHY = [(0, 67, .4), (.5, 75, .25), (.75, 74, .25), (1, 71, .45), (1.5, 72, .45), (2, 77, .6), (2.75, 68, .25), (3, 71, .45), (3.5, 67, .4)]      # the theme, ashamed (C minor)
SCI = [(0, 65, .4), (.5, 74, .25), (.75, 70, .2), (1, 72, .45), (1.5, 67, .25), (1.75, 69, .2), (2, 76, .45), (2.5, 70, .25), (2.75, 74, .2), (3, 69, .4), (3.5, 65, .3)]      # the study
SCIH = [(0, "Bb"), (1, "F7"), (2, "C7"), (3, "F7")]
GAV = [(-.5, 74, .4), (0, 79, .4), (.5, 71, .2), (.75, 72, .2), (1, 74, .7), (1.75, 67, .2)]      # the critic's gavotte
OUT = [q for q in THEME if q[0] < 3.4] + [(3.5, 77, .4), (4, 75, .5)]
CH = {"Eb": (39, (3, 7, 10)), "Bb7": (34, (10, 2, 5, 8)), "Ab": (44, (8, 0, 3)), "Cm": (36, (0, 3, 7)), "Fm": (41, (5, 8, 0)), "G7": (43, (7, 11, 2, 5)), "Bb": (34, (10, 2, 5)), "F7": (41, (5, 9, 0, 3)), "C7": (36, (0, 4, 7, 10))}
TUNES = {"theme": THEME, "ashamed": SHY, "study": SCI, "gavotte": GAV, "outro": OUT}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(tiptoe=-25, breath=-30, scandal=-21, hope=-21.5, sag=-24, yuck=-16.5, weird=-22, study=-22.5, phones=-28, ctrl=-24, creep=-26, climb=-19, up=-14.5, still=-43, shine=-23, fresher=-15, gavotte=-22, thin=-34, sigh=-27, roll=-24, tens=-16, stare=-27, gold=-19.5, expert=-12.8, outro=-19, finale=-11.0)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, BP, TOTAL = C["beats"], C["words"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(open(os.path.join(HERE, q)).read() for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"], *C["brain"]["speakerBeat"], *C["brain"]["tiles"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"opera": (make_ir(2.0, 623, hf=.9, pre=.022), .26), "lab": (make_ir(.35, 611, hf=1.6), .10), "dry": (None, 0), "brain": (make_ir(1.3, 617, hf=.7, pre=.015), .22)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="opera", tail=1.2):      # one scene: whatever plays in it starts and stops with it; only the room rings on
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, LEVEL[name], [m for m in marks if a - 40 <= m <= b + 40]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(.4), x.shape[1] - 1], [1, 1, 0])
            x = shelf(shelf(x, 2200, 4.0, 'high'), 160, -2.0, 'low')      # (a clear little orchestra on small loudspeakers)
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if q.startswith(f"m_{name}_")]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- little helpers of the orchestra
    def tutti(f, d, ms, bass, g=1.0, bright=1.0, low=1.0):       # everybody on one chord
        for i, m in enumerate(ms):
            p = -.7 + 1.4 * i / max(len(ms) - 1, 1); M(add(nrm(I.section(m, r_(), d, .012, .10, 1.1 * bright)), .75 * nrm(I.brass(m, r_(), d, bright)) if 55 <= m < 82 else .4 * nrm(I.recorder(m, r_(), d)) if m >= 82 else .8 * nrm(I.horn(m, r_(), d))), f, .15 * g, p)
        M(I.dbass(bass, r_(), min(d, .6)), f, .25 * g * low); M(I.timp(bass if bass >= 38 else bass + 12, r_(), .8), f, .27 * g * low)
    def crash(f, g, d=1.6): x = lp(I.cymbal(r_(), d), 9000); M(x, f, g, -.35); M(lp(I.cymbal(r_(), d), 9000), f, g, .35)
    def roll(f0, f1, m, g0, g1, step=1.35):
        n = max(2, int((f1 - f0) / step))
        for i in range(n): u = i / n; M(I.timp(m, r_(), .35), f0 + (f1 - f0) * u, g0 + (g1 - g0) * u ** 1.6, .15)
    def gliss(f0, f1, ms, g, p0=-.6, p1=.6, fn=I.harp):
        for i, m in enumerate(ms): u = i / max(len(ms) - 1, 1); M(fn(m, r_()), f0 + (f1 - f0) * u, g * (.6 + .4 * u), p0 + (p1 - p0) * u)
    def swell(ms, f0, f1, g, e0=.15, br=.8, rate=13):   # tremolo strings that grow
        for i, m in enumerate(ms): x = I.trem(m, r_(), F(f1 - f0), rate, br); M(x * np.interp(np.linspace(0, 1, len(x)), [0, 1], [e0, 1]) ** 1.3, f0, g, -.7 + 1.4 * i / max(len(ms) - 1, 1))
    def held(ms, f0, f1, g, a=.12, br=.55, vib=.12):
        for i, m in enumerate(ms): M(I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, br), f0, g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def tune(notes, a, bp, voices, b0=-9, b1=99):       # voices = [(instrument, transpose, gain, pan)]
        for q, m, d in notes:
            if b0 <= q < b1:
                for fn, tr, g, p in voices: M(fn(m + tr, r_(), max(F(d * bp) * .96, .08)), a + q * bp, g, p)
    def vamp(h, a, b0, b1, bp, g=1.0, bassfn=I.dbass, off=I.pizz, lo=55):      # oom - pah
        for i in range(int(round(b0 * 2)), int(round(b1 * 2))):
            q = i / 2; ro, pcs = chord_at(h, q)
            if i % 2 == 0: M(bassfn(ro if ro >= 36 else ro + 12, r_(), .32), a + q * bp, .17 * g, -.1)
            else: [M(off(m, r_(), .18), a + q * bp + .1 * k, .055 * g, .35 - .1 * k) for k, m in enumerate(near(pcs, lo)[:3])]
    fl, ob, cl, vn, pz = I.recorder, I.oboe, I.clarinet, (lambda m, r, d: I.section(m, r, d, .018)), (lambda m, r, d: I.pizz(m, r, .4))
    hrn, cel, gk, xy, bsn = I.horn, (lambda m, r, d: I.celesta(m, r)), (lambda m, r, d: I.glock(m, r)), (lambda m, r, d: I.xylo(m, r)), I.bassoon

    # ============ 1. THE HOOK: an opera house that wants silence ============
    t0 = B["turned"]
    scene("tiptoe", t0, 64.2, lambda: (tune(THEME, t0 + 2, BP, [(pz, -12, .12, -.25), (cl, 0, .055, .25)], 0, 2.9), vamp(HARM, t0 + 2, 0, 3, BP, .6), M(I.triangle(r_()), t0 + 2, .02, .5)), .5, 1.2)
    b2 = B["bite2"]; scene("breath", 65, b2 - 1.6, lambda: swell((58, 65, 74, 80), 65, b2 - 1.6, .06, .1), .3, .5, "opera", .3)
    def scandal():                                      # everybody is outraged: low, pompous, on tiptoe again
        tutti(b2 + 5, .22, (57, 60, 63, 66, 69), 33, .8, .7, .12); swell((57, 63, 66), b2 + 7, 103, .030, 1.0, .6, 15)
        for i, (q, m) in enumerate(((0, 55), (.5, 54), (1, 53), (1.25, 51))): M(I.pizz(m - 12, r_(), .4), 84 + q * BP, .14, -.2); M(hrn(m, r_(), .16), 84 + q * BP, .055, .2)
    scene("scandal", b2 + 4, 102.8, scandal, .3, 1.0)
    # ============ 2. THE SOFT CHIP: hope ... and it sags ============
    fp = B["flop"]
    def hope():
        gliss(103, 118, near((10, 2, 5, 8), 58, 11), .070); held((58, 65, 68, 74), 104, fp, .050, .25); tune([(0, 70, .4), (.5, 79, .3), (.8, 80, .45)], 108, BP, [(vn, 0, .07, -.2), (fl, 0, .05, .3)])
    scene("hope", 103, fp - .2, hope, .2, .3)
    def sag():                                          # the whole orchestra lets its shoulders hang: every line slides down and runs out of breath
        n = ns(F(20)); u = np.arange(n) / n; slope = -.5 * u - 7.5 * u ** 1.5 + .35 * np.sin(2 * np.pi * (5 * u - 2.2 * u * u)) * u; e = np.interp(u, [0, .55, 1], [1, .55, 0])
        for i, (m, k, g) in enumerate(((58, "str", .10), (65, "str", .09), (74, "str", .09), (80, "clar", .07))): M(I.bend(m + slope * (1 + .08 * i), r_(), k) * e, fp, g, -.5 + .33 * i)
        M(I.pizz(46, r_(), .5), fp + 20, .10, -.1)
    scene("sag", fp + 1.6, 145.8, sag, .1, 1.5)
    y = B["yuck"]
    def yuck():
        tutti(y, .55, (54, 57, 60, 63, 66, 69, 75), 33, 1.0, 1.1); crash(y, .05, .8); n = ns(F(26)); t = np.arange(n) / SR; sh = .35 + .65 * np.abs(np.sin(np.pi * 4.8 * 2 * t * .5))
        for i, m in enumerate((57, 60, 63, 66)): M(I.bend(m + .5 * np.sin(2 * np.pi * 4.8 * t) * np.exp(-t / .5) - 2.0 * (t / t[-1]) ** 2, r_()) * sh * np.exp(-t / .55), y + 5, .06, -.5 + .33 * i)
        for i, m in enumerate((51, 50, 48, 47)): M(I.pizz(m, r_(), .4), 168 + i * 5, .10 - .015 * i, -.2); M(cl(m + 12, r_(), .13), 168 + i * 5, .040, .25)
    scene("yuck", y, 189.8, yuck, .1, 1)
    # ============ 3. THE WEIRD PART: no E flat any more: B minor under the moon ============
    w, mo, mu = B["weird"], B["moon"], B["moonUp"]
    def weird():
        held((35, 47, 54), w, B["lab"], .10, .1, .4, .03); held((62, 66), w + 4, B["lab"], .045, .3, .4); M(I.timp(35, r_(), .9), w, .18); swell((78, 83), mo, B["lab"], .016, .3, .5, 11)
        gliss(mo, mu, (59, 62, 66, 71, 74, 78, 83, 86, 90, 95), .085); M(I.glass(83, r_(), F(B["lab"] - mo), .3), mo, .035, .3); tune([(0, 66, .6), (.75, 73, .35), (1.15, 71, .7)], mo - 1, BP, [(ob, 0, .055, -.2)])
    scene("weird", w, B["lab"] - .2, weird, .2, .8)
    # ============ 4. THE STUDY: a neat little science tune; the headphones shut it out ============
    la, ph, ct = B["lab"], B["phonesOn"], B["ctrl"]; bite = B["eat"]
    def study():
        vamp(SCIH, la, 0, 6, BP, .8); tune(SCI, la, BP, [(cl, 0, .07, -.2), (xy, 12, .05, .3)], 0, (bite - 5 - la) / BP); M(I.triangle(r_()), la, .02, .5); tune([(5, 70, .3), (5.25, 74, .3), (5.5, 77, .3)], la, BP, [(xy, 12, .06, .3), (pz, 0, .08, -.2)])
    scene("study", la, ph, study, .2, .4, "lab", .4)
    scene("phones", ph, ct - .2, lambda: vamp([(0, "Bb")], ph, 0, 1.1, BP, 1.2, I.dbass, I.pizz, 53), .2, .5, "dry", .1)
    # ============ 5. THE CONTROL ROOM: secretly ... UP! ============
    du, up, st = B["duck"], B["up"], B["still"]
    def ctrl():
        for i, f in enumerate(np.arange(ct, du - 1, BP / 2)): M(I.pizz((43, 50, 42, 49, 41, 48)[i % 6], r_(), .25), f, .13, -.2)
        tune([(.5, 67, .3), (.9, 66, .2), (1.15, 67, .2), (1.4, 63, .4), (1.9, 58, .3)], ct, BP, [(bsn, 0, .10, .2)])
    scene("ctrl", ct, du - .3, ctrl, .2, .5, "lab", .3)
    def creep():
        for i, f in enumerate(np.arange(du + 5, B["wave"] - 1, BP / 4)): M(I.pizz((55, 58, 54, 57, 56, 60, 55, 61)[i % 8], r_(), .15), f, .07 + .004 * i, (-.3, .3)[i % 2])
        swell((79, 80), du + 6, B["wave"], .012, .4, .5)
    scene("creep", du + 4, B["wave"] - .3, creep, .3, .5, "lab", .3)
    def climb():                                        # the sliders climb by themselves
        a, L = B["wave"] + 7, up - B["wave"] - 7.6; roll(a, a + L, 46, .05, .22); n = 9
        for i in range(n): m = 58 + i * 2; M(I.trem(m, r_(), F(L / n) + .05, 14, .9), a + L * i / n, .05 + .008 * i, -.3); M(fl(m + 12, r_(), F(L / n) + .02), a + L * i / n, .025 + .005 * i, .3)
    scene("climb", B["wave"] + 7, up - .6, climb, .2, .4, "lab", .15)
    def upp():
        tutti(up, F(13), (58, 63, 67, 70, 75, 79, 82, 87), 39, 1.0, 1.4); crash(up, .09); gliss(up, B["full"], (75, 79, 82, 87, 91, 94, 99), .05, -.5, .5, I.glock); swell((82, 87, 91), up, st - 5, .035, 1, 1.2, 15); M(I.timp(39, r_(), .5), B["full"], .2); tutti(B["full"], .16, (70, 75, 79, 87), 39, .6, 1.4)
    scene("up", up, st - 1.5, upp, .05, 1.0, "lab", .12)
    # ============ 6. SUDDENLY: nothing. Then it shines ============
    sh, fr, br = B["shine"], B["fresher"], B["brain"]
    scene("still", st + 2, 438, lambda: M(I.glass(91, r_(), F(438 - st - 4), .35), st + 2, .03, .2), 2, 3, "dry", .1)
    scene("shine", 438.2, fr - .4, lambda: (swell((70, 74, 77, 82), 439, fr - .4, .045, .06, .9), gliss(sh, fr - 1, near((10, 2, 5, 8), 62, 12), .07), gliss(sh + 8, fr - .5, near((10, 2, 5), 86, 8), .035, -.4, .4, I.celesta)), .3, .4, "lab", .15)
    def fresher():
        bp = (br - fr) / 2.15; tutti(fr, .3, (58, 63, 67, 70, 75, 79, 82), 39, .9, 1.2); crash(fr, .09); tune(THEME, fr, bp, [(vn, 0, .13, -.3), (fl, 12, .085, .3), (gk, 12, .07, .1), (cel, 12, .06, -.1), (I.brass, 0, .07, .15)], .5, 2)
        for q, ms, ro in ((1, (62, 68, 70, 77), 34), (1.5, (63, 67, 70, 79), 39)): tutti(fr + q * bp, .18, ms, ro + (12 if ro < 36 else 0), .55, 1.1)
    scene("fresher", fr, br - .2, fresher, .05, .6, "lab", .2)
    # ============ 7. THE BRAIN: the critic enters with a gavotte ... and then he LISTENS: the music makes room for the crunch ============
    li, lo, sp = B["listens"], B["loud"], C["brain"]["speakerBeat"]; te = C["brain"]["tiles"]
    def gav(): bp = (li - br) / 1.95; tune([(q + .5, m, d) for q, m, d in GAV], br, bp * .86, [(I.harpsi, 0, .08, -.15), (bsn, -12, .09, .2), (I.harpsi, -12, .05, -.15)]); [M(I.dbass(m, r_(), .3), br + q * bp * .86, .15, 0) for q, m in ((0, 43), (.5, 43), (1, 47), (1.5, 50), (2, 43))]
    scene("gavotte", br, li - .5, gav, .2, .6, "brain", .4)
    scene("thin", li, lo - 8, lambda: (M(I.glass(86, r_(), F(lo - 9 - li), .4), li, .05, .2), [M(I.harp(m, r_(), .9), f, .05 - .009 * i, -.2) for i, (f, m) in enumerate(zip([f for f in sp if li < f < lo - 8], (74, 79, 71, 74)))]), 1, 9, "brain", .2)
    a = lo + 14; scene("sigh", a, 597, lambda: held((55, 62, 67, 71), a, 597, .06, .2, .5), .5, 1, "brain", .2)
    scene("roll", 597, te[0] - .3, lambda: (swell((68, 74, 77), 597, te[0], .05, .1), [M(I.snare(r_(), .05), f, .02 + .006 * i, .2) for i, f in enumerate(np.arange(597, te[0] - .5, 1.0))]), .2, .3, "lab", .1)
    def tens():
        for i, (f, ms, ro) in enumerate(zip(te, ((58, 62, 65, 70, 74), (60, 65, 69, 72, 77), (58, 63, 67, 70, 75, 79, 82)), (46, 41, 39))): tutti(f, .13 if i < 2 else F(B["so"] - f) - .05, ms, ro, .8 + .15 * i, 1.2); M(I.glock((94, 96, 99)[i], r_(), 1.0), f, .10, -.4 + .4 * i)
        crash(te[2], .07, .8)
    scene("tens", te[0], B["so"] - .2, tens, .05, .7, "lab", .15)
    # ============ 8. noisy eater ... food EXPERT! ============
    so, go, me, en = B["so"], B["gold"], B["medal"], B["end"]
    def stare():
        swell((55, 56, 62), so, go - 1, .018, .8, .5, 14); tune(SHY, so + 4, BP * .98, [(cl, 0, .075, .25), (pz, -12, .10, -.25)]); vamp([(0, "Cm"), (1, "G7"), (1.5, "Cm"), (2, "Fm"), (3, "G7")], so + 4, 0, 3.5, BP * .98, .6)
    scene("stare", so, go - .5, stare, .3, 1)
    def gold(): held((46, 58, 65, 68, 74), go, me, .06, .4, .8); swell((74, 77, 80, 82), go, me - .3, .035, .1, 1); gliss(go + 2, me - 1, near((10, 2, 5, 8), 58, 15), .085); roll(me - 11, me - .7, 46, .05, .22); held((58, 62), go, me, .04)
    scene("gold", go, me - .3, gold, .3, .3)
    def grand(f, bp, g, notes, chords, end):            # the theme with everybody
        tune(notes, f, bp, [(vn, 0, .22, -.25), (vn, 12, .13, .25), (I.brass, 0, .17, .1), (hrn, -12, .15, -.1), (fl, 12, .08, .4), (gk, 12, .05, .4)])
        for (q, ms, ro), q1 in zip(chords, [c[0] for c in chords[1:]] + [end]): tutti(f + q * bp, F((q1 - q) * bp) * .96, ms, ro, g, 1.15)
    def expert():
        bp = (en - me) / 2.0; grand(me, bp, .85, [q for q in THEME if q[0] < 1.4] + [(1.5, 75, .5)], ((0, (51, 58, 63, 67, 70, 75, 79), 39), (1, (53, 58, 62, 68, 70, 74, 80), 46), (1.5, (55, 58, 63, 67, 70, 75, 79), 39)), 2.0); crash(me, .12); crash(me + 1.5 * bp, .07)
    scene("expert", me, en - .2, expert, .05, .5, "opera", .5)
    # ============ 9. HAPPENED TO YOU?: the theme at peace. The last laugh has no music at all ============
    def outro():
        bp = (B["labelsOff"] - 1 - en) / 4.15; tune(OUT, en, bp, [(vn, -12, .09, -.25), (ob, 0, .055, .2), (cel, 0, .04, .1)]); [M(I.harp(m, r_(), 1.0), en + (i / 2) * bp, .060, .35) for i, m in enumerate((51, 58, 58, 62, 56, 60, 58, 62, 51))]; [M(I.dbass(m, r_(), .4), en + q * bp, .15, -.1) for q, m in ((0, 39), (1, 46), (1.5, 39), (2, 44), (3, 46), (4, 39))]; held((58, 63), en, en + 4 * bp, .030, .15)
    scene("outro", en, B["laugh"] - .7, outro, .2, 2.5, "opera", .1)
    # ============ THE OVATION: the house rises to the final cadence; the last chord lands on the loop cut and dies away in frames 0 .. 8 ============
    ri, lc = B["rise"], B["loopCut"]
    def finale():
        bp = (lc - ri) / 2.0; f = ri; n8 = [(0, 70, .45), (.5, 79, .25), (.75, 77, .25), (1, 74, .45), (1.5, 82, .25), (1.75, 74, .25), (2, 75, .9)]
        grand(f, bp, 1.0, n8, ((0, (51, 58, 63, 67, 70, 75, 79), 39), (1, (53, 58, 62, 68, 70, 74, 80), 46), (1.5, (56, 60, 63, 68, 72, 75, 80), 44), (1.75, (56, 58, 62, 68, 70, 74, 82), 46), (2, (51, 58, 63, 67, 70, 75, 79, 87), 39)), 2.0 + 11 / bp)
        roll(f, f + 1.9 * bp, 46, .05, .16, 1.6); crash(f, .06); crash(lc, .09, 1.8); gliss(f + 1.5 * bp, lc, near((10, 2, 5, 8), 70, 10), .05)
    scene("finale", ri, TOTAL + 10, finale, .05, 16, "opera", .32)
    return BUS
