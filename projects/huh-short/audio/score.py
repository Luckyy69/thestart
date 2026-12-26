# The music of "What?!": a warm campsite in F major: muted plucked strings, a flat hand on a small drum, a shaker, a tiny synth flute.
#   THE QUESTION (WANT PIZZA?): four notes (A, C, low G, E) on ONE warm low instrument, always the same: MOTIFS below says where: complete on frame 0; cut off after two notes by every YES!; it sails into the post room and lands with the bubble;
#   muffled and far away while nobody listens; stamped after RECORDED; slow in the slow motion; loud, clear and complete at REPLAY; and small, an octave up, when BEAN asks (SHARE?).
#   the weird part: a chord sinks with the sun, plucks for the windows, the travel slides down . the post room: a tidy little machine . the daydream: a floating pad, not in time . the lamps: a pulse that gets denser
#   REPLAY: the tape spins up, the question, one big warm chord . RUDE: two low disappointed notes . BUFFERING: the tune repeats one slice, tidy, and hangs on one chord . the last laugh: the tune again, a small stutter, two plucks into frame 0.
# THE GRID: 744 frames = 60 beats of 12.4 frames (145 BPM); every scene is pinned to the beats of the picture, re-read on every build.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, bp, tt, fades, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add, at

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
Q = (57, 60, 55, 64)                                      # THE QUESTION
RUDE = (57, 53)                                           # disappointed
FL1 = [(2.5, 77), (3, 76), (3.5, 72), (4, 74)]            # the flute, (beat, midi)
FL2 = [(0, 81), (.5, 76), (1, 77), (2, 72), (2.5, 79), (3, 74)]
OST = (65, 60, 62, 60, 67, 60, 62, 58)                    # the little machine
TUNES = {"question": [(k, m) for k, m in enumerate(Q * 2)], "question, rude": [(k, m) for k, m in enumerate(Q + RUDE)], "flute 1": FL1, "question, flute 1": [(k, m) for k, m in enumerate(Q)] + FL1, "flute 2": FL2 + FL2, "machine": [(k, m) for k, m in enumerate(OST * 2)]}
CH = [(41, (57, 60, 65)), (38, (57, 62, 65)), (46, (58, 62, 65)), (48, (58, 60, 64))]
def motifs(C):
    """-> {name: ([frames], end frame, transpose)}: every place where the question is asked"""
    B, P = C["beats"], C["beatP"]; k4 = lambda a, g: [a + k * g for k in range(4)]; r0 = B["replay"] + 5
    return {"q_hook": (k4(0, P / 2), 2.7 * P, 0), "q_yes1": ([B["yes1"] - 10, B["yes1"] - 5], B["yes1"], 0), "q_again": ([B["dots2"], (B["dots2"] + B["dotsGone2"]) / 2], B["dotsGone2"], 0), "q_sail": (k4(B["bubLand"] - 15, 5), B["brain"] - 4, 0), "q_far": (k4(B["brain"] + 5, 6.8), B["but"], 0),
            "q_stamp": (k4(B["recorded"] + 3.5, 3.5), B["and"] - 1, 0), "q_slow": (B["dots3"], B["wake"], 0), "q_replay": (k4(r0, 3.6), B["yes2"] - 10.5, 0), "q_yes2": ([B["yes2"] - 10, B["yes2"] - 5], B["yes2"], 0), "q_share": (k4(B["share"], 2.6), B["whatL"], 12)}
def slices(C):      # BUFFERING: where every slice of the stutter starts, and where it hangs
    B, P = C["beats"], C["beatP"]; a = B["buffering"]; return [a + k * P / 4 for k in range(6)], a + 1.5 * P

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(q_hook=-15.5, q_yes1=-16, q_again=-18, q_sail=-15.5, q_far=-25, q_stamp=-15.5, q_slow=-19, q_replay=-10.1, q_yes2=-15, q_share=-17.5,
             hook=-18.5, windup=-20, walk=-19.5, ornot=-19, dusk=-19.5, dive=-21, room7=-19, belt8=-28, dream=-19.5, room9=-18.5, shelf=-18.5, lamps=-18, slow=-22, wakes=-18.5, runup=-16.5, spin=-16, big=-13, offended=-21, rude=-17.5, just=-17, stutter=-16, laugh=-17, sharebed=-22, stutter2=-21.5, pickup=-19)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL, P = C["beats"], C["words"], C["total"], C["beatP"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?ms)^LEVEL = .*?\)$|^#.*?$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py")); marks = sorted({*[q for v in B.values() for q in (v if isinstance(v, list) else [v])], *WF.values(), *C["cuts"], *[q["f"] for q in C["events"]]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"lake": (make_ir(.9, 719, hf=1.0, pre=.015, early=((.045, .5, -.6), (.083, .4, .6))), .12), "blue": (make_ir(2.2, 733, hf=.7, pre=.03), .22), "post": (make_ir(.35, 713, hf=1.2), .09), "hall": (make_ir(1.8, 727, hf=.8, pre=.02), .18), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="lake", tail=1.2, low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that opens
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, low, LEVEL[name], P, [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; env = np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); x = buf[0] * env; ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * (np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0]) if tail > .011 else env)      # (tail <= .01 = DEAD: even the room stops)
            if low: pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 3) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G) * (env if tail <= .011 else 1)
            x = shelf(shelf(x, 2200, 1.5, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}\\.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    mu = lambda m, d=.18: I.mute(m, r_(), d); ub = lambda m, d=.4: I.ubass(m, r_(), d); fl = lambda m, d: I.panflute(m, r_(), d, None, .08); cel = lambda m, d=.7: I.celesta(m, r_(), d)
    def pads(ms, f0, f1, g, bri=.6, a=.08): [M(I.warmpad(m, r_(), F(f1 - f0), bri, a), f0, g, (-1) ** i * (.75 - .06 * i)) for i, m in enumerate(ms)]
    def flute(tune, a, z, g=.10, p=.25):
        for (q, m), nx in zip(tune, [q for q, _ in tune[1:]] + [tune[-1][0] + 1.2]):
            if a + q * P < z - 1.5: M(fl(m, F(min((nx - q) * P * .9, z - a - q * P))), a + q * P, g, p)
    def camp(a, z, g=1.0, k0=0, bass=1.0):            # THE CAMPSITE: a string bass steps, muted strings answer on the gaps, a flat hand, a shaker
        k = 0
        while a + k * P < z - .5:
            lo, ch = CH[((k + k0) // 2) % 4]; f = a + k * P; M(ub(lo if (k + k0) % 2 == 0 else lo + (7 if lo < 46 else -5), .32), f, .22 * g * bass); M(I.hand(r_(), 50), f, .10 * g, -.15)
            for h, s_ in ((.5, 1), (.75, .6)):
                if f + h * P < z - .5: [M(mu(m), f + h * P + .25 * i, .085 * g * s_, p) for i, (m, p) in enumerate(zip(ch, (-.45, .1, .45)))]
            M(I.hand(r_(), 57), f + .5 * P, .075 * g, .2); [M(I.shaker(r_()), f + h * P, .030 * g * (1.4 if h == .5 else 1), .4) for h in (0, .25, .5, .75) if f + h * P < z - .5]; k += 1
    def machine(a, z, g=1.0, k0=0):                   # THE POST ROOM: tidy, small, every wheel in its place
        e = P / 2; k = 0
        while a + k * e < z - .5:
            f = a + k * e; j = k + k0; M(mu(OST[j % 8], .14), f, .10 * g, .3 * (-1) ** j); M(I.woodblock(77 if j % 2 else 72, r_()), f, .035 * g, .35); M(I.rim(r_()), f + e / 2, .020 * g, -.35) if f + e / 2 < z - .5 else None
            if j % 2 == 0: M(ub((41, 41, 46, 48)[j // 2 % 4], .22), f, .19 * g)
            else: M(I.hand(r_(), 57, .10), f, .05 * g)
            k += 1
    # ============ THE QUESTION ============
    for n_, (fs, z, tr) in motifs(C).items():
        def ask(fs=fs, z=z, tr=tr, n_=n_):
            for k, f in enumerate(fs):
                d = F(min((fs[k + 1] if k + 1 < len(fs) else min(z, f + 11)) - f, 11)); M(I.mellow(Q[k] + tr, r_(), max(d, .06) * 1.02), f, .2)
                if n_ == "q_replay": M(I.mellow(Q[k] + 12, r_(), d), f, .11, .3); M(I.horn(Q[k], r_(), d, .7), f, .09, -.3); M(I.gbell(Q[k] + 24, r_(), .5), f, .03, .4)
        scene(n_, fs[0], z, ask, .02, .22 if "yes" in n_ else .6, {"q_far": "blue", "q_slow": "blue", "q_replay": "hall"}.get(n_, "post"), .01 if "yes" in n_ else .06, [(0, 520), (1, 520)] if n_ == "q_far" else [(0, 1100), (1, 900)] if n_ == "q_slow" else None)
    s = {q["id"]: q["a"] for q in C["shots"]}
    # ============ the hook ============
    def hook(): camp(0, B["freeze"]); flute(FL1, 0, B["freeze"])
    scene("hook", 0, B["freeze"], hook, .02, .3, "lake", .06)
    scene("windup", B["freeze"], B["what"] - .5, lambda: [M(mu(m, .25), B["freeze"] + 2 + q * (B["what"] - B["freeze"] - 4), .08 + .02 * i, .3 * (-1) ** i) for i, (q, m) in enumerate(((0, 53), (.32, 53), (.62, 60), (.8, 64), (.92, 70)))], .3, .3, "lake", .01)
    def walk(): camp(s[4], B["yes1"] - 11, .9); [M(mu(m), B["yes1"] - 10 + q, .07, p) for q, m, p in ((0, 65, -.4), (5, 67, .4))]
    scene("walk", s[4], B["yes1"], walk, .1, .2, "lake", .01)
    def ornot(): a, z = s[5], B["not"]; [(M(mu(m), a + k * P / 2, .09 + .006 * k, .35 * (-1) ** k), M(I.hand(r_(), 50 + k % 2 * 7), a + k * P / 2, .06), M(ub(36, .3), a + k * P / 2, .15) if k % 2 == 0 else None) for k, m in enumerate((58, 60, 64, 60, 65, 60)) if a + k * P / 2 < z - 1]; pads((48, 58, 64), z + 1, s[6], .03, .5, .02)
    scene("ornot", s[5], s[6] - .1, ornot, .05, 1, "lake", .08)
    # ============ NOW THE WEIRD PART ============
    a, z, dv = s[6], s[7], B["dive"]
    def dusk():
        n = ns(F(dv - a)); fr = a + np.arange(n) / SPF; dn = 5 * np.clip((fr - B["sunSets"][0]) / (B["sunSets"][1] - B["sunSets"][0]), 0, 1); [M(I.bend(m - dn, r_()), a, .06, p) for m, p in ((53, -.5), (60, .5), (64, -.2), (69, .2))]
        [M(I.harp(m, r_(), .6), B["lampsOn"] + 3 * i, .10, .5 * (-1) ** i) for i, m in enumerate((84, 79, 88, 83)) if B["lampsOn"] + 3 * i < dv]
    scene("dusk", a, dv, dusk, .4, .8, "blue", .10)
    def dive(): n = ns(F(z - dv)); u = np.linspace(0, 1, n); [M(I.bend(m - 24 * u ** 1.1, r_(), k_) * np.interp(u, [0, .2, .9, 1], [.4, 1, .8, .2]), dv, .09, p) for m, p, k_ in ((72, -.4, "str"), (79, .4, "clar"), (84, 0, "str"))]; [M(I.harp(m, r_(), .4), dv + (z - dv) * i / 12, .05, .5 - i / 12) for i, m in enumerate((91, 88, 84, 81, 79, 76, 72, 69, 67, 64, 60, 57))]
    scene("dive", dv, z - .1, dive, .1, .5, "blue", .05)
    # ============ the post room; the daydream; the shelf; the lamps ============
    scene("room7", s[7], s[8] - .1, lambda: machine(s[7], s[8]), .05, .3, "post", .04)
    scene("belt8", s[8], s[9] - .1, lambda: machine(s[8], s[9], 1, 5), .3, .3, "blue", .04, [(0, 900), (1, 900)])
    def dream():
        a, z = s[8], s[9]; pads((53, 60, 64, 67, 72), a, z, .06, .8, .25); [M(I.glass(m, r_(), F(d)), a + q, .05, p) for q, m, d, p in ((3, 79, 9, -.5), (10.5, 76, 9, .5), (19.7, 81, 9, 0))]; [M(cel(m), a + q, .035, p) for q, m, p in ((5.3, 88, .4), (15.1, 91, -.4), (24.2, 86, .2))]
    scene("dream", s[8], s[9] - .1, dream, 1, .5, "blue", .10)
    def room9(): machine(s[9], B["recorded"] - .5); machine(B["recorded"] + P / 2, s[10], .8, 1)
    scene("room9", s[9], s[10] - .1, room9, .05, .3, "post", .04)
    def shelf_(): machine(s[10], s[11], .8, 2); a, z = B["bubUp"], B["bubShelf"]; [M(I.harp(m, r_(), .4), a + (z - a) * i / 8, .06, -.4 + .1 * i) for i, m in enumerate((53, 57, 60, 64, 65, 69, 72, 76))]
    scene("shelf", s[10], s[11] - .1, shelf_, .05, .3, "post", .05)
    def lamps():                                      # a pulse under the squares: after every one that goes out it steps quicker and a little higher
        o = [s[11], *B["out"], s[12]]
        for k, (a, z) in enumerate(zip(o, o[1:])):
            n = max(1, round((z - a) / (P / (1, 2, 3, 4)[k]))); e = (z - a) / n; [(M(ub((41, 43, 44, 46)[k], .25), a + i * e, .18), M(mu((53, 55, 56, 58)[k] + 12 * (i % 2), .14), a + i * e, .07 + .02 * k, .3 * (-1) ** i)) for i in range(n)]; M(I.trem((65, 67, 68, 70)[k], r_(), F(z - a), 9 + 2 * k, .6), a, .03 + .012 * k)
    scene("lamps", s[11], s[12] - .1, lamps, .1, .4, "post", .05)
    # ============ slow motion; the brain wakes; the run-up; REPLAY ============
    def slow(): a, z = s[12], B["wake"]; pads((41, 53, 60), a, z, .07, .45, .3); [M(ub(41, .5), a + k * P, .10) for k in range(3)]
    scene("slow", s[12], B["wake"] - .1, slow, .4, .3, "blue", .02)
    def wakes(): a, z = B["wake"], s[13]; [(M(mu(m), a + k * P / 4, .09, .35 * (-1) ** k), M(I.hand(r_(), 52 + k % 2 * 5), a + k * P / 4, .06)) for k, m in enumerate((60, 64, 65, 67, 70, 72, 76)) if a + k * P / 4 < z - .6]; M(ub(48, .3), a, .16)
    scene("wakes", B["wake"], s[13] - .1, wakes, .05, .3, "post", .03)
    rp, y2 = B["replay"], B["yes2"]; mr = motifs(C)["q_replay"][0]
    def runup():
        a, z = s[13], rp - .5; n = 16
        for i in range(n): f = a + (z - a) * i / n; M(I.hand(r_(), 48 + i // 2), f, .05 + .006 * i, .25 * (-1) ** i); M(mu((53, 57, 60, 65)[i % 4] + 12 * (i // 8) + i // 4, .14), f, .05 + .004 * i, -.25 * (-1) ** i)
        [M(ub(m, .3), a + (z - a) * q, .18) for q, m in ((0, 36), (.25, 38), (.5, 40), (.75, 43))]
    scene("runup", s[13], rp - .2, runup, .05, .2, "post", .02)
    def spin():                                       # the tape spins up: the question's first chord is pulled up to its speed
        n = ns(F(mr[0] - rp)); u = np.linspace(0, 1, n); [M(I.bend(m - 22 * (1 - u) ** 1.6 + .25 * np.sin(2 * np.pi * 9 * u) * (1 - u), r_(), k_) * np.interp(u, [0, .3, 1], [.3, .8, 1]), rp, .08, p) for m, p, k_ in ((57, -.4, "str"), (60, .4, "clar"), (69, 0, "str"))]
    scene("spin", rp, mr[0] - .1, spin, .1, .25, "post", .01)
    def big():
        a, z = mr[3], y2 - .2; d = F(z - a); [M(I.horn(m, r_(), d, .6), a, .07, p) for m, p in ((53, -.5), (60, .5), (64, -.2), (69, .2))]; [M(I.section(m, r_(), d, .02, .10, .6), a, .035, p) for m, p in ((65, -.8), (69, .8), (72, -.5), (76, .5))]; M(I.timp(41, r_(), .6), a, .16); M(ub(41, .6), a, .2); [M(I.gbell(m, r_(), .8), a + .8 * i, .04, .5 * (-1) ** i) for i, m in enumerate((84, 88, 93))]
        pads((41, 53, 60), mr[0], a, .05, .5, .03); [M(I.harp(m, r_(), .4), mr[0] + i * 1.2, .03, .4) for i, m in enumerate((65, 69, 72, 76, 77, 81, 84, 88))]
    scene("big", mr[0], y2, big, .05, .3, "hall", .02)
    # ============ not RUDE; just BUFFERING ============
    scene("offended", B["offended"], B["rude"], lambda: [M(mu(m, .2), B["offended"] + q, .10) for q, m in ((0, 53), (P / 2, 52))], .1, .3, "lake", .04)
    scene("rude", B["rude"], s[15] - .1, lambda: [(M(I.mellow(m, r_(), F(d)), B["rude"] + q, .12), M(I.clarinet(m, r_(), F(d)), B["rude"] + q, .06, .2), M(ub(m - 12, .4), B["rude"] + q, .12)) for q, m, d in ((0, RUDE[0], 6.5), (7.5, RUDE[1], 10))], .02, .8, "lake", .08)
    bf, un = B["buffering"], B["unfreeze"]; sl, hang = slices(C)
    def just(): camp(s[15], bf); flute([(0, 77), (.5, 79)], s[15], bf)
    scene("just", s[15], bf - .1, just, .05, .1, "lake", .01)
    def cutup(sl, hang, a, tone):                     # the tune, but one tidy slice of it again and again
        i0 = ns(F(a)) - orig[0]; q = ns(F(sl[1] - sl[0])); camp(a, a + 2 * P, 1.2, 0); M(fl(tone, F(5)), a, .12, .2); M(I.stab(tone - 12, r_(), F(2.4)), a, .05); x = buf[0][:, i0:i0 + q].copy(); w = np.minimum(np.minimum(np.arange(q) / ns(.002), 1), np.clip((q - np.arange(q)) / ns(.012), 0, 1)); buf[0][:, i0:] = 0
        for f in sl: j = ns(F(f)) - orig[0]; e = min(j + q, buf[0].shape[1]); buf[0][:, j:e] += (x * w)[:, :e - j]
    def hold(ms, f0, f1, g):                          # it hangs, but it is alive: one chord, breathing in tidy quarters of a beat
        for i, m in enumerate(ms): x = I.warmpad(m, r_(), F(f1 - f0), .8, .02); t = np.arange(len(x)) / SPF; M(x * (.72 + .28 * np.cos(2 * np.pi * t / (P / 4))), f0, g, (-1) ** i * (.6 - .08 * i))
    def stutter(): cutup(sl, hang, bf, 81); hold((53, 60, 64, 69, 76), hang, un, .085); M(I.stab(64, r_(), F(2.4)), hang, .06)
    scene("stutter", bf, un - .1, stutter, .02, .3, "dry", .01)
    # ============ THE LAST LAUGH ============
    def laugh(): a = B["boxLands"]; camp(un, B["share"], 1.0, 0); flute(FL2, a, B["share"], .12); pads((53, 60, 65, 69), B["bliss"], B["share"], .035, .7, .2)
    scene("laugh", un, B["share"] - .1, laugh, .1, .5, "lake", .05)
    scene("sharebed", B["share"], B["whatL"] - .3, lambda: [(M(mu(m), B["share"] + k * P / 4, .08, .3 * (-1) ** k), M(ub(36, .2), B["share"], .15) if k == 0 else None) for k, m in enumerate((58, 60, 64))], .05, .2, "lake", .01)
    a2, fu = B["whatL"] + 5, B["full"]; sl2 = [a2 + k * P / 4 for k in range(2)]
    def st2(): cutup(sl2, 0, a2, 77); hold((57, 60, 65), sl2[-1] + P / 4, fu, .07)
    scene("stutter2", a2, fu - .1, st2, .02, .3, "dry", .01)
    scene("pickup", B["swap"], TOTAL - .1, lambda: [M(mu(m, .12), B["swap"] + (TOTAL - B["swap"]) * q, .10, p) for q, m, p in ((0, 52, -.3), (.5, 55, .3))], .02, .2, "lake", .02)
    return BUS
