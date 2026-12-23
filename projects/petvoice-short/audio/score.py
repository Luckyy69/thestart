# The music of "Petvoice": ONE own melody in two costumes, played by synthesized instruments (instruments.py). No voices, no singing.
# THE THEME (THEME below) is the king: a dotted, pompous march in D minor that starts with a tritone, the ugliest leap there is, then climbs to the top of the stairs. Turned to MAJOR (major() below: only the thirds, sixths and sevenths move)
# the very same notes, two octaves up on a music box, a toy piano and a bar on a loose spring, are the silliest little tune in the world. It is heard as:
#   the loop + frame 0: the storm orchestra, one beat of the theme per boot . the puppy: the last chord slides upwards and the toys carry on . UP!: a chord that shoots up . the crown is back: the music box runs down . RIDICULOUS!: nothing .
#   the weird part: A flat major (as far from D as it gets), horns and a harp for the low sun . the courtyard: a neat little clockwork tune . the puppies wait on tiptoe . LOVED it!: the toys explode . the grown-up dogs: NO music, only the old dog's bassoon .
#   he holds it in: the theme in minor through clenched teeth . he bursts . the brain: a sorting machine . thinks...: it stops . BABY!: the stamp, then the theme as a music box . not weird: the theme, tender . the PARENT: both orchestras at once .
#   the outro: at peace, until somebody walks . the enemy: the storm theme asks its first question ... held breath ... and he melts too: the biggest tutti of the film . the old dog's motif . the storm is back, through the loop into frame 0.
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
THEME = [(0, 62, .7), (.75, 68, .22), (1, 69, .7), (1.75, 65, .22), (2, 74, .7), (2.75, 72, .22), (3, 70, .45), (3.5, 67, .45), (4, 69, .7), (4.75, 64, .22), (5, 65, .45), (5.5, 61, .45), (6, 62, .9)]
def major(notes): return [(q, m + (1 if m % 12 in (5, 10, 0) else 0), d) for q, m, d in notes]      # F, B flat, C -> F sharp, B, C sharp: the same melody in the sun
TOY = major(THEME)
HARM = [(0, "Dm"), (2, "Bb"), (3, "Gm"), (4, "Dm"), (4.75, "A7"), (5, "Dm"), (5.5, "A7"), (6, "Dm")]; THARM = [(0, "D"), (2, "G"), (3, "Em"), (4, "D"), (4.75, "A7"), (5, "D"), (5.5, "A7"), (6, "D")]
SCI = [(0, 74, .2), (.25, 71, .2), (.5, 79, .4), (1, 76, .2), (1.25, 72, .2), (1.5, 69, .4), (2, 71, .2), (2.25, 74, .2), (2.5, 67, .4), (3, 78, .4), (3.5, 74, .2), (3.75, 69, .2)]      # the courtyard: a clockwork
SCIH = [(0, "G"), (1, "Am"), (2, "G"), (3, "D7")]
MACH = [(0, 64, .2), (.25, 71, .2), (.5, 66, .2), (1, 67, .2), (1.25, 74, .2), (1.5, 69, .2), (2, 71, .2), (2.25, 78, .2), (2.5, 73, .2), (3, 76, .4)]      # the sorting machine
SUN = [(0, 68, .7), (.75, 74, .22), (1, 75, .7), (1.75, 72, .22), (2, 80, 1.2)]      # the theme in A flat, on the horns
DOG = [(0, 50, .5), (1, 50, .5), (2, 49, .5), (3, 45, 1.4)]      # the old dog: a deadpan bassoon, every note with a plucked start (an instrument, plainly)
CH = {"Dm": (38, (2, 5, 9)), "Bb": (34, (10, 2, 5)), "Gm": (43, (7, 10, 2)), "A7": (45, (9, 1, 4, 7)), "D": (38, (2, 6, 9)), "G": (43, (7, 11, 2)), "Em": (40, (4, 7, 11)), "Am": (45, (9, 0, 4)), "D7": (38, (2, 6, 9, 0))}
TUNES = {"storm": THEME, "toy": TOY, "study": SCI, "machine": MACH, "sun": SUN, "old dog": DOG}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 30) if m % 12 in pcs][:n]
def chord_at(h, q): return CH[[c for k, c in h if q >= k - .01][-1]]

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(storm=-14.5, toy=-19, up=-14, rundown=-25, weird=-21, study=-22.5, demo=-27, await_=-23, loved=-11.5, motif=-25, hold=-22, burst=-15, machine=-22, think=-33, baby=-13.5, tender=-21, fall=-22, parent=-12.0, outro=-20, dread=-22, knight=-15.5, melt=-9.8, dog=-22)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs + the frame numbers"""
    B, WF, BP, TOTAL = C["beats"], C["words"], C["beatP"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(open(os.path.join(HERE, q)).read() for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*B.values(), *WF.values(), *C["cuts"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"castle": (make_ir(2.4, 623, hf=.8, pre=.022), .30), "toy": (make_ir(.35, 611, hf=1.6), .10), "dry": (None, 0), "brain": (make_ir(1.2, 617, hf=.7, pre=.015), .20)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="castle", tail=1.2):      # one scene: whatever plays in it starts and stops with it; only the room rings on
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
    hrn, cel, gk, xy, bsn, mb, tp, wo = I.horn, (lambda m, r, d: I.celesta(m, r)), (lambda m, r, d: I.glock(m, r)), (lambda m, r, d: I.xylo(m, r)), I.bassoon, (lambda m, r, d: I.musicbox(m, r, 1.0)), (lambda m, r, d: I.toypiano(m, r)), I.wobble

    def doom(f, d, ms, bass, g=1.0):                    # the storm orchestra on one chord: low strings, low brass, drum, basses
        for i, m in enumerate(ms): M(add(nrm(I.section(m, r_(), d, .012, .08, .9)), .9 * nrm(I.lowbrass(m, r_(), d, .9))), f, .15 * g, -.6 + 1.2 * i / max(len(ms) - 1, 1))
        M(I.dbass(bass, r_(), min(d, .6)), f, .28 * g); M(I.timp(bass if bass >= 36 else bass + 12, r_(), .9), f, .36 * g); M(I.timp(bass + 12 if bass < 40 else bass, r_(), .7), f + .7, .14 * g)
    def toys(f, bp, b0, b1, g=1.0, full=False, h=THARM, notes=TOY, oom=.8):      # the toy orchestra plays the theme from beat b0 to b1
        V = [(mb, 24, .10, -.25), (tp, 12, .085, .25), (wo, 24, .060, .05), (gk, 24, .035, .4)] + ([(fl, 24, .045, -.4), (xy, 12, .08, .3), (pz, 0, .10, -.1)] if full else [(pz, 12, .055, -.3)])
        tune(notes, f - b0 * bp, bp, [(a, b, c * g, d) for a, b, c, d in V], b0, b1 - .01); vamp(h, f - b0 * bp, b0, b1, bp, oom * g, I.dbass, I.pizz, 62)
        for i in range(int(round((b1 - b0) * 2))): M(G.tock(r_(), 1180 if i % 2 else 890, .05), f + i * bp / 2, .030 * g, .5); i % 2 and M(I.triangle(r_(), .3), f + i * bp / 2, .012 * g, -.5)
    DM, DJ = (50, 53, 57, 62), (62, 66, 69, 74, 78)

    # ============ 1. THE HOOK: the storm orchestra, one beat per boot, through the loop ... and then he sees the puppy ============
    ls, s1, s2, me, st0 = B["loopStomp"] - TOTAL, B["stomp1"], B["stomp2"], B["melt"], B["close0"] - TOTAL
    def storm():
        swell((38, 45, 50, 53, 57), st0, ls, .035, .1, .7, 12); roll(st0, ls - .4, 38, .03, .13, 1.1)
        for f, f1, q0, ms, ba, g in ((ls, s1, 0, DM, 38, .62), (s1, s2, 1, (50, 53, 57, 65), 38, .9), (s2, me - 3, 2, (50, 58, 62, 65, 70), 34, 1.15)):
            bp = (f1 - f) if q0 < 2 else 10; doom(f, F(f1 - f) * .8, ms, ba, g)
            tune(THEME, f - q0 * bp, bp, [(I.section, -12, .12, -.3), (I.section, 0, .11, .3), (I.lowbrass, -12, .15, .1), (I.brass, 0, .13, -.1), (hrn, -12, .08, .4)], q0, q0 + (.99 if q0 < 2 else .5))
        roll(s2 + 1, me - 1, 38, .12, .04, 1.2); a = B["see"] + 1; n = ns(F(me + .6 - a)); u = np.arange(n) / n      # ... the last chord loses its grip: it wobbles and slides up into D major
        for i, (m0, m1) in enumerate(((58, 62), (62, 66), (65, 69), (70, 74), (74, 78))): M(I.bend(m0 + (m1 - m0) * np.clip((u - .35) / .6, 0, 1) ** 1.3 + .45 * u * np.sin(2 * np.pi * 9 * F(me - a) * u), r_(), "str" if i % 2 else "clar") * np.interp(u, [0, .15, .85, 1], [0, .8, 1, .2]), a, .085, -.5 + .25 * i)
    scene("storm", st0, me + .3, storm, .5, .5, "castle", .35)
    up = B["up0"]; t1 = C["stair"]["steps"][0]; scene("toy", me, t1 + .5, lambda: (toys(me, (t1 - me) / 4, 0, 4), [M(gk(m, r_(), 1), me + .8 * i, .05, -.6 + .2 * i) for i, m in enumerate((86, 90, 93, 98, 102))]), .05, .6, "toy", .3)
    c96 = C["cuts"][1]
    def upp():                                          # UP!: everything jumps an octave
        gliss(up, B["crownUp"], near((2, 6, 9), 74, 11), .06, -.5, .5, I.glock); gliss(up, B["crownUp"], near((2, 4, 6, 9), 62, 14), .08); swell((78, 81, 86, 90), up, c96 - 1, .035, .4, 1.1, 15); [M(fn(m, r_(), F(c96 - B["crownUp"]) * .8), B["crownUp"], .07, p) for m, fn, p in ((86, I.recorder, -.3), (90, I.recorder, .3), (74, I.brass, 0), (81, vn, -.5), (78, I.brass, .4))]; M(I.dbass(38, r_(), .4), up, .22); M(I.timp(50, r_(), .5), B["crownUp"], .12); M(wo(98, r_(), .3), B["crownUp"], .08)
    scene("up", up, c96 - .2, upp, .05, .8, "toy", .15)
    no = B["notice"]; ri = B["still"]
    def rundown():                                      # the music box has noticed it too: it drags, it sinks, it stops
        gap = [0, 2.2, 4.8, 8.2, 12.6]; k = (ri - 2.5 - no) / 12.6
        for i, (g_, m) in enumerate(zip(gap, (90, 93, 92, 86, 85))): M(I.musicbox(m, r_(), .7, -(.25 * i + .12 * i * i)), no + g_ * k, .11 - .012 * i, .1); M(I.pizz((50, 49, 48, 47, 45)[i], r_(), .4), no + g_ * k, .09, -.2)
    scene("rundown", no, ri - .3, rundown, .1, 1.0, "toy", .05)
    # ============ 2. THE WEIRD PART: the clouds part, a low golden sun in A flat ============
    w, pa, su, la = B["weird"], B["part0"], B["sun"], B["study"]
    def weird():
        held((44, 51, 56), w, la, .10, .2, .45, .04); held((60, 63, 67), pa + 3, la, .05, .4, .5); M(I.timp(44, r_(), 1.0), w, .16); gliss(pa, su, near((8, 0, 3, 7), 56, 13), .075); swell((75, 80, 84), pa + 6, la, .018, .15, .6, 11)
        bp = (la - 2 - (pa + 8)) / 2.6; tune(SUN, pa + 8, bp, [(hrn, 0, .10, -.2), (hrn, -12, .08, .2)]); M(I.glass(87, r_(), F(la - su), .2), su, .03, .3)
    scene("weird", w, la - .3, weird, .2, .9)
    # ============ 3. THE COURTYARD: a neat little clockwork; under the loudspeaker only its beat ============
    pl, pu, lo, dg = B["played"], B["puppies"], B["loved"], B["dogs"]
    scene("study", la, pl - .6, lambda: (vamp(SCIH, la, 0, (pl - la) / BP, BP, .8), tune(SCI, la, BP, [(cl, 0, .065, -.2), (xy, 12, .05, .3), (pz, 0, .05, 0)], 0, 4), M(I.triangle(r_()), la, .02, .5)), .2, .5, "toy", .15)
    scene("demo", pl, pu, lambda: vamp([(0, "D"), (2, "G"), (3, "D")], pl, 0, (pu - pl) / BP, BP, 1), .2, .5, "toy", .1)
    def wait():                                         # they wait on tiptoe, it grows
        n = 26; a, L = pu, lo - 1.6 - pu
        for i in range(n): u = i / n; M(I.pizz((62, 69, 66, 71, 64, 69, 67, 73)[i % 8] + (12 if u > .5 else 0), r_(), .18), a + L * u, .06 + .08 * u, (-.3, .3)[i % 2])
        swell((69, 73, 76, 79), a + .35 * L, a + L, .05, .05, .8, 14); [M(I.snare(r_(), .05), f, .015 + .035 * i / 14, .2) for i, f in enumerate(np.linspace(a + .6 * L, a + L - .4, 15))]; roll(a + .6 * L, a + L, 45, .03, .16)
    scene("await_", pu, lo - 1.2, wait, .3, .3, "toy", .04)
    # ============ 4. LOVED it!: the toys explode ... and are cut off dead by the grown-up dogs ============
    def loved():
        bp = (dg - .5 - lo) / 3; tutti(lo, .30, (62, 66, 69, 74, 78, 81, 86), 38, .9, 1.3); crash(lo, .08); toys(lo, bp, 0, 3, 1.5, True); gliss(lo, lo + 9, near((2, 6, 9), 86, 9), .05, -.6, .6, I.glock); swell((74, 78, 81), lo, dg - 1, .030, 1, 1.1, 16)
        for q, ms, ba in ((1, (62, 66, 69, 78), 38), (2, (62, 67, 71, 79), 43)): tutti(lo + q * bp, .15, ms, ba, .55, 1.2)
        for i, f in enumerate(np.arange(lo, dg - 1, bp / 2)): M(I.snare(r_(), .07), f, .05 if i % 2 else .02, .25)
    scene("loved", lo, dg - .3, loved, .05, .5, "toy", .03)
    sl = B["slide"]; sf = B["slideOff"]; scene("motif", sl - 1, sf + 2, lambda: tune(DOG, sl - 1, (sf - sl + 1) / 3, [(bsn, 0, .12, 0), (pz, 0, .09, 0), (pz, -12, .07, 0)], 0, 3.5), .1, .5, "dry", .1)
    # ============ 5. STILL DO IT?: the theme through clenched teeth ... he bursts ============
    wy, bu, br = B["why"], B["burst"], B["brain"]
    def hold():
        L = bu - 1 - wy; bp = L / 3.3; tune(THEME, wy, bp, [(pz, -12, .13, -.2), (bsn, -12, .07, .2)], 0, 3.2); [M(I.trem(m, r_(), F(L * .55), 13, .8) * np.linspace(.1, 1, ns(F(L * .55) + .04)) ** 1.5, wy + .45 * L, .05, p) for m, p in ((57, -.4), (61, 0), (64, .3), (70, .5))]; roll(wy + .5 * L, bu - 1.2, 45, .03, .2, 1.2)
    scene("hold", wy, bu - .8, hold, .2, .3, "castle", .08)
    def burst(): bp = (br - .4 - bu) / 2; tutti(bu, .18, (62, 66, 69, 74, 78, 81), 38, .7, 1.2); crash(bu, .04, .7); toys(bu, bp, 0, 2, 1.4, True); gliss(bu, bu + 6, near((2, 6, 9), 86, 7), .05, -.6, .6, I.glock)
    scene("burst", bu, br - .3, burst, .05, .5, "toy", .1)
    # ============ 6. THE BRAIN: a sorting machine, it stops to think, it stamps ============
    th, pr, ba, pc = B["thinks"], B["press0"], B["baby"], B["notWeird"]
    def machine(): bp = (th - 1 - br) / 3.5; tune(MACH, br, bp, [(I.harpsi, 0, .09, -.2), (xy, 12, .06, .3), (tp, 12, .05, 0)], 0, 3.2); [M(I.pizz(m, r_(), .3), br + i * bp / 2, .13, -.1) for i, m in enumerate((40, 47, 43, 50, 47, 54, 40))]; [M(G.tock(r_(), 700 + 160 * (i % 2), .05), br + i * bp / 4, .022, .5) for i in range(13)]
    scene("machine", br, th - .3, machine, .1, .6, "brain", .25)
    scene("think", th, pr - 2.5, lambda: (M(I.glass(83, r_(), F(pr - 6 - th), .3), th, .05, .2), M(I.pizz(40, r_(), .5), th + 1, .06, 0)), .5, 4, "brain", .05)
    def baby():
        tutti(ba, .42, (50, 57, 62, 66, 69, 74, 78, 81), 38, 1.0, 1.1); M(I.timp(38, r_(), 1.0), ba, .35); crash(ba, .05, .9); a = ba + 7; bp = (pc - .5 - a) / 2; toys(a, bp, 0, 2, 1.0, True)
    scene("baby", ba, pc - .3, baby, .05, .7, "brain", .3)
    # ============ 7. not weird ... a PARENT! ============
    cu, fl_, pa_, en = B["parentCut"], B["frameLand"], B["parent"], B["end"]
    def tender():
        bp = (cu - 1 - pc) / 4; tune(TOY, pc, bp, [(ob, 12, .055, .25), (vn, 0, .08, -.25), (cel, 24, .035, .1)], 0, 3.9); [M(I.harp(near(chord_at(THARM, i / 2)[1], 57, 4)[(0, 2, 1, 3)[i % 4]], r_(), 1.0), pc + i * bp / 2, .06, .35) for i in range(8)]; [M(I.dbass(chord_at(THARM, q)[0], r_(), .45), pc + q * bp, .14, -.1) for q in range(4)]; held((50, 57), pc, cu, .04, .3); swell((66, 69, 74), pc + 2.4 * bp, cu, .03, .2, .7)
    scene("tender", pc, cu - .3, tender, .3, .5, "castle", .2)
    scene("fall", cu, fl_ - .5, lambda: (roll(cu, fl_ - .6, 45, .06, .24, 1.1), swell((57, 61, 64, 67), cu, fl_ - .5, .06, .2, .9, 15), [M(I.snare(r_(), .05), f, .03 + .005 * i, .2) for i, f in enumerate(np.arange(cu, fl_ - .8, 1.0))]), .2, .3, "castle", .1)
    def grand(f, bp, b0, b1, g):                        # both orchestras at once: the pomp of the storm in the key of the toys
        toys(f, bp, b0, b1, 1.3 * g, True); tune(TOY, f - b0 * bp, bp, [(vn, 0, .20, -.3), (vn, 12, .14, .3), (I.brass, 0, .17, .1), (hrn, -12, .14, -.15), (I.lowbrass, -12, .10, .2)], b0, b1 - .01)
        for q in range(int(b0), int(np.ceil(b1))): ro, pcs = chord_at(THARM, q); tutti(f + (q - b0) * bp, F(bp) * .8, near(pcs, 50, 7), ro, g * (1 if q == b0 else .75), 1.15); q > b0 and M(I.snare(r_(), .08), f + (q - b0 - .5) * bp, .07 * g, .2)
    ps = C.get("dogBlink", en) - .8 if C.get("dogBlink", en) < en else en - .2      # (they stop dead for the old dog)
    def parent(): bp = (ps - .3 - pa_) / 2.0; M(I.timp(38, r_(), 1.0), fl_, .30); doom(fl_, F(pa_ - fl_) * .8, (50, 57, 62, 66), 38, .7); grand(pa_, bp, 0, 2, 1.0); crash(pa_, .10); gliss(pa_, pa_ + 8, near((2, 6, 9), 86, 8), .05, -.5, .5, I.glock)
    scene("parent", fl_, ps, parent, .05, .6, "castle", .22)
    # ============ 8. HAPPENED TO YOU?: the theme at peace, until somebody walks ============
    d1, kn, kl = B["thud1"], B["knight"], B["knightLand"]
    def outro():
        bp = (d1 - en) / 3.25; tune(TOY, en, bp, [(cel, 24, .05, .1), (ob, 12, .05, .2), (vn, 0, .07, -.25)], 0, 3.1); [M(I.harp(near(chord_at(THARM, i / 2)[1], 57, 4)[(0, 2, 1, 3)[i % 4]], r_(), 1.0), en + i * bp / 2, .06, .35) for i in range(7)]; [M(I.dbass(chord_at(THARM, q)[0], r_(), .4), en + q * bp, .15, -.1) for q in range(4)]; held((57, 62), en, d1, .028, .2)
    scene("outro", en, d1 - .2, outro, .2, .5, "toy", .25)
    scene("dread", d1, kl - .4, lambda: (swell((38, 45, 50, 56), d1, kl - .4, .07, .12, .6, 11), roll(d1 + 1, kl - .6, 38, .04, .24, 1.6), [M(I.musicbox(m, r_(), .5, -.4 * i), d1 + 2.5 + 4.5 * i, .035 - .007 * i, .3) for i, m in enumerate((90, 86, 85, 81))]), .5, .3, "castle", .1)
    # ============ 9. THE LAST LAUGH: the storm theme asks its question ... held breath ... he melts. Then the old dog has the last word ============
    bh, m2, bo, do = B["breath"], B["melt2"], B["both"], B["dog"]
    def knight(): bp = (bh - .5 - kl) / 1.25; doom(kl, F(bh - 1 - kl), (38, 50, 56, 62), 38, 1.2); tune(THEME, kl, bp, [(I.lowbrass, -12, .16, .1), (I.section, -12, .14, -.3), (I.section, 0, .10, .3)], 0, 1.2); M(I.timp(38, r_(), 1.0), kl, .3)
    scene("knight", kl, bh - .3, knight, .05, 1.5, "castle", .03)
    def melt(): bp = bo - m2; toys(m2, bp, 0, 1, 1.5, False, oom=1.2); e = (do - bo) / bp; grand(bo, bp, 1, 1 + e, 1.15); crash(bo, .12); gliss(bo, bo + 7, near((2, 6, 9), 86, 9), .05, -.6, .6, I.glock); swell((74, 78, 81, 86), bo, do - .5, .035, 1, 1.2, 16)
    scene("melt", m2, do - .2, melt, .05, .4, "castle", .22)
    dz = B["loopStomp"]; scene("dog", do, TOTAL - .5, lambda: tune(DOG, do + .6, (dz + 1.5 - do) / 3, [(bsn, 0, .12, 0), (pz, 0, .09, 0), (pz, -12, .07, 0)]), .1, 2, "dry", .1)
    return BUS
