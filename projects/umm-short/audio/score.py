# The music of "Umm": THE SPEECH ON THE VILLAGE SQUARE. One own tune ("Speech", F major, quick 3/4): plucked strings, mallets, small hand drums, a warm square bass. Every word block is a bright note that climbs (the notes themselves are in build.py).
#   THE CREATURE = ONE CHORD, the cushion (D flat with a great seventh and a ninth, instruments.py): it lands on everything and the band stops dead; then only the sea.
#   the goose: strict and in step . he hides it: on tiptoe . DUMB: a little phrase that goes limp . the WEIRD part: somebody turns the sun down like a dimmer: a filter closes over the band, a deep blue floor, glass.
#   SIGNAL: the same chord, suddenly a noble gate, with the quick even pulse of a control room . WAIT: everything holds its breath over a floor that rises . BIG: the ground itself.
#   the brain: a sleepy music box ... a wave of small wake-up notes from left to right into one wide bright chord . the laboratory: neat pizzicato . BLANK: air . PANIC: three frantic little runs.
#   "just say ... ummm": the cushion comes back and the whole band leans on it . everybody nods: the tune . the last laugh: a long breathless climb ... held ... nothing ... (a tiny cushion, build.py) . the light comes back and the band runs into frame 0.
# THE GRID: every scene stretches its own quarters a hair (about 6.4 frames each) so that its cuts and hits fall on them; in the hook the quarters ARE the word blocks.
# Every scene is drawn from its own random seed, levelled to its own loudness (LEVEL below) and cached on disk under a key made of this source and its frames: a rebuild only plays what moved.
import hashlib, os, re, zlib
import numpy as np
from scipy import signal
from dsp import shelf, SR, ns, rng, lp, hp, make_ir, momentary, pan
import instruments as I
from sfx_gen import nrm, add

HERE = os.path.dirname(os.path.abspath(__file__)); SPF = 1600
def F(f): return f * SPF / SR
# (quarter, midi, quarters): THE TUNE, six bars of 3/4, home = F major
SPEECH = [(0, 72, 1), (1, 81, 1), (2, 79, .5), (2.5, 77, .5), (3, 82, 1.5), (4.5, 79, .5), (5, 81, 1), (6, 74, 1), (7, 76, .5), (7.5, 79, .5), (8, 84, 1), (9, 81, 2), (11, 77, 1), (12, 86, 1), (13, 82, .5), (13.5, 79, .5), (14, 76, 1), (15, 77, 3)]
SPEECHH = ("F", "Gm", "C", "F", "Gm", "F")
NEAT = [(0, 77, .5), (.5, 84, .5), (1, 79, .5), (1.5, 81, .5), (2, 86, 1), (3, 82, .5), (3.5, 74, .5), (4, 84, .5), (4.5, 79, .5), (5, 88, 1), (6, 81, .5), (6.5, 77, .5), (7, 82, .5), (7.5, 72, .5), (8, 76, 1)]      # the laboratory
TIPTOE = [(0, 65, .5), (1, 68, .5), (1.5, 63, .5), (2, 70, .5)]            # he hides a giant
BLOCKS = (72, 77, 81, 84, 89)                         # the five word blocks: one bright note higher each time
LIMP = (77, 73, 70, 65)                               # DUMB
WAKE = (65, 69, 72, 77, 81, 84)                       # the six rows of the brain
RUNS = ((72, 75, 74, 78, 77, 81), (74, 77, 76, 80, 79, 83), (76, 79, 78, 82, 81, 85))      # PANIC: three frantic little runs, each one higher
TUNES = {"speech": SPEECH, "neat": NEAT, "tiptoe": TIPTOE, "blocks": [(k, m, 1) for k, m in enumerate(BLOCKS)], "limp": [(k, m, 1) for k, m in enumerate(LIMP)], "wake": [(k, m, 1) for k, m in enumerate(WAKE)], "run": [(k, m, 1) for k, m in enumerate(RUNS[0])]}
H = {"F": (41, (60, 65, 69)), "Gm": (43, (58, 62, 67)), "C": (36, (60, 64, 70)), "Bb": (46, (58, 62, 65)), "Dm": (38, (57, 62, 65)), "Fm": (41, (60, 63, 68)), "Db": (37, (60, 63, 65))}
def near(pcs, lo, n=4): return [m for m in range(lo, lo + 40) if m % 12 in pcs][:n]
QF = 6.375                                            # a quarter: half a beat of the film's grid
def fit(a, b, q=QF): n = max(1, round((b - a) / q)); return (b - a) / n, n

# how loud every scene is on its own, before anything ducks it (LUFS, momentary maximum)
LEVEL = dict(square=-15.5, hang=-19, goose=-17, rest=-20, hide=-18, shrink=-18.5, limp=-17.5, pretend=-16.5, blue=-17.5, room=-18.5, signal=-15, tiptoe=-18, held=-19, big=-16, asleep=-20, attention=-14, lab=-17, shelf=-18, better=-16, replay=-17.5, uh=-18, blank=-36, panic=-17, breathe=-20, friend=-17, nod=-16, climb=-16.5, breathless=-39, back=-20)

def play(C, N, cache):
    """-> {scene name: stereo bus}. C = cues.mjs"""
    B, WF, TOTAL = C["beats"], C["words"], C["total"]; os.makedirs(cache, exist_ok=True)
    SRC = "".join(re.sub(r"(?m)^(LEVEL = |#).*$", "", open(os.path.join(HERE, q)).read()) for q in ("score.py", "instruments.py", "dsp.py", "sfx_gen.py")); marks = sorted({*[q for q in B.values() if isinstance(q, int)], *B["blanks"], *C["cuts"], *C["hook"]["blocksLand"], *C["wait"]["blockSteps"], *C["brain"]["waveRows"]})
    R = [None]; r_ = lambda: rng(int(R[0].integers(1 << 30))); BUS, buf, orig = {}, [None], [0]
    ROOM = {"square": (make_ir(.9, 711, hf=1.2, pre=.018, early=((.045, .5, -.7), (.071, .45, .7))), .12), "sea": (make_ir(2.4, 733, hf=.7, pre=.03), .30), "control": (make_ir(.6, 723, hf=1.1, pre=.01), .12), "lab": (make_ir(.28, 713, hf=1.5), .08), "hall": (make_ir(2.0, 727, hf=.8, pre=.02), .24), "dry": (None, 0)}
    def M(x, f, g, p=0.0):                            # one note at frame f
        x = nrm(x); i = ns(F(f)) - orig[0]; b = buf[0]; a, e = max(i, 0), min(b.shape[1], i + len(x))
        if e > a: b[:, a:e] += g * pan(x[a - i:e - i], p)
    def scene(name, a, b, fn, fi=.3, fo=.6, room="square", tail=1.2, extra=(), low=None):      # one scene: whatever plays in it starts and stops with it; only the room rings on; low = [(place 0..1, Hz)]: a filter that closes (or opens)
        key = hashlib.md5((SRC + name + repr((a, b, fi, fo, room, tail, extra, low, LEVEL[name], [m for m in marks if a - 3 <= m <= b + 3]))).encode()).hexdigest()[:16]; p = os.path.join(cache, f"m_{name}_{key}.npy")
        if os.path.exists(p): x = np.load(p).astype(float)
        else:
            R[0] = rng(zlib.crc32(name.encode())); i0, L = ns(F(a)), ns(F(b - a)); orig[0] = i0; buf[0] = np.zeros((2, L + ns(tail))); fn(); u = np.arange(L + ns(tail)) / SPF; x = buf[0] * np.clip(u / fi, 0, 1) * np.clip((b - a - u) / fo, 0, 1); ir, w = ROOM[room]
            if ir is not None: x = x + w * np.stack([signal.fftconvolve(hp(x[c], 200), ir[c])[:x.shape[1]] for c in range(2)]) * np.interp(np.arange(x.shape[1]), [0, x.shape[1] - ns(min(.4, tail * .8)) - 1, x.shape[1] - 1], [1, 1, 0])
            if low:                                   # (crossfaded between fixed filters: no zipper noise)
                pos = np.interp(np.arange(x.shape[1]) / L, [q[0] for q in low], [np.log2(q[1]) for q in low]); G = np.arange(np.floor(pos.min()), np.ceil(pos.max()) + 1); x = sum(lp(x, 2 ** q, 2) * np.clip(1 - np.abs(pos - q), 0, 1) for q in G)
            x = shelf(shelf(x, 2200, 1.0, 'high'), 160, -1.0, 'low')
            x *= 10 ** ((LEVEL[name] - momentary(x if x.shape[1] > ns(.42) else np.pad(x, ((0, 0), (0, ns(.45))))).max()) / 20); [os.remove(os.path.join(cache, q)) for q in os.listdir(cache) if re.fullmatch(f"m_{name}_[0-9a-f]{{16}}.npy", q)]; np.save(p, x.astype(np.float32))
        o = BUS[name] = np.zeros((2, N)); np.add.at(o, (slice(None), (np.arange(x.shape[1]) + ns(F(a))) % N), x)
    # ---- the players
    md = lambda m, r, d: I.mando(m, r, min(max(d, .25) * 1.4, .7)); pz = lambda m, r, d: I.pizz(m, r, min(max(d, .2), .5)); mb = lambda m, r, d: I.marimba(m, r, .45); xy = lambda m, r, d: I.xylo(m, r); bx = lambda m, r, d: I.mbox(m, r, max(d, .5)); ce = lambda m, r, d: I.celesta(m, r, max(d, .5)); gb = lambda m, r, d: I.gbell(m, r, max(d, .8)); mu = lambda m, r, d: I.mutepluck(m, r); cl = lambda m, r, d: I.clarinet(m, r, d)
    def held(ms, f0, f1, g, a=.12, bri=.55, vib=.10, sh=None, tr=0):      # strings; sh = [(place 0..1, loudness)]; tr = tremolo strokes a second
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = I.trem(m, r_(), F(f1 - f0), tr, bri) if tr else I.section(m, r_(), F(f1 - f0), min(a, F(f1 - f0) * .4), vib, bri); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else 1; M(add(nrm(x) * q), f0, g * (np.max(np.abs(nrm(x) * q))), -.6 + 1.2 * i / max(len(ms) - 1, 1))
    def pads(ms, f0, f1, g, bri=.6, a=.05, sh=None):
        for i, m in enumerate(ms if f1 - f0 > 1 else ()):
            x = nrm(I.wideb(m, r_(), F(f1 - f0), bri, a)); q = np.interp(np.linspace(0, 1, len(x)), *zip(*sh)) if sh else np.ones(len(x)); M(x * q, f0, g * np.abs(x * q).max(), (-1) ** i * (.75 - .06 * i))
    def tune(notes, a, e, voices, q0=-9, q1=99, key=0):       # voices = [(instrument, transpose, gain, pan)]; a = frame of quarter q0, e = frames per quarter
        for q, m, d in notes:
            if q0 <= q < q1: [M(fn(m + tr + key, r_(), max(F(d * e) * .95, .08)), a + (q - max(q0, 0)) * e, g, p) for fn, tr, g, p in voices]
    def waltz(a, e, n, harm, g=1.0, k0=0, drum=True, key=0, off=0):      # THE BAND: bass, tak, tak; a hand drum runs through in eighths; harm = one chord per bar; off = which quarter of the bar comes first
        for k in range(k0, n):
            q = (k + off) % 3; ba, ch = H[harm[((k + off) // 3) % len(harm)]]; f = a + k * e
            if q == 0: M(I.sqbass(ba + key, r_(), min(F(e) * 1.3, .4)), f, .20 * g, 0); M(I.hand(52, r_(), .2, .25), f, .13 * g, -.15) if drum else None
            else: [M(I.mando(m + key, r_(), .22), f + .12 * i, .055 * g, .45 - .1 * i) for i, m in enumerate(ch)]; M(I.pizz(ba + 12 + key, r_(), .25), f, .05 * g, -.4); M(I.hand(64, r_(), .12, .5), f, .055 * g, .3) if drum else None
            if drum: M(I.hand((69, 72, 67)[q], r_(), .09, .6), f + e / 2, .032 * g, .45); M(I.hoof(86, r_()), f + e / 2, .018 * g, -.5)
    CUT = lambda k: C["shots"][k - 1]["a"]                # the first frame of picture k
    s = {k: CUT(k) for k in range(1, len(C["shots"]) + 1)}
    # ============ 1. THE SPEECH: the word blocks are the beat ............ and then the cushion ============
    LA, bl, um, ld = C["hook"]["blocksLand"], B["blankMind"], B["ummBig"], B["ummLand"]
    def square():
        q = (LA[-1] - LA[0]) / (len(LA) - 1); fs = [max(LA[0] - q, 0)] + list(LA); harm = ("F", "F", "F", "F", "C", "C")      # (oom on the first word)
        for k, f in enumerate(fs):
            ba, ch = H[harm[k % 6]]; j = (k + 2) % 3
            if j == 0: M(I.sqbass(ba, r_(), .36), f, .20); M(I.hand(52, r_(), .2, .25), f, .13, -.15)
            else: [M(I.mando(m, r_(), .22), f + .1 * i, .06, .45 - .1 * i) for i, m in enumerate(ch)]; M(I.sqbass(ba + (7 if j == 2 else 12), r_(), .16), f, .09); M(I.hand(64, r_(), .12, .5), f, .06, .3)
            for u, m, g in ((.33, 72, .03), (.67, 69, .035)): M(I.hand(m, r_(), .09, .6), f + u * q, g, .45); M(I.mando(ch[int(3 * u)] + 12, r_(), .2), f + u * q, .035, -.45)
        pads((53, 57, 60), 0, bl, .022, .5, .02)
    scene("square", 0, bl - .1, square, .02, .8, "square", .12, tuple(LA))
    def hang():                                         # nothing comes to his mind: one unfinished chord hangs in the air and swells ... until the cushion lands on it
        held((60, 64, 70, 74, 79), bl, ld, .05, tr=14, sh=[(0, .25), (.5, .5), (1, 1)]); n = 10; [M(I.hand(57, r_(), .1, .3), um + (ld - um) * k / n, .02 + .05 * k / n, 0) for k in range(n)]; [M(mu(m, r_(), .1), bl + k * 2, .05, .3 * (-1) ** k) for k, m in enumerate((79, 74))]
    scene("hang", bl, ld - .15, hang, .4, .3, "dry", .004)
    # ============ 2. THE GOOSE: strict and in step ............ he hides it ............ DUMB ============
    st = B["stamp"]
    def goose():
        e, n = fit(s[2], st, 5.33)
        for k in range(n): f = s[2] + k * e; M(I.sqbass((41, 36)[k % 2], r_(), .14), f, .16); M(I.pizz((53, 48)[k % 2], r_(), .2), f, .10, -.2); M(I.march_snare(r_()), f, .045, .3); M(I.hand(60, r_(), .1, .4), f, .06); [M(I.march_snare(r_(), .07), f + e * u, .022, .3) for u in (.5, .75)]; M(I.clarinet((68, 65, 67)[k % 3], r_(), .10), f, .035, .2)
        held((56, 60, 65), s[2], st, .02, tr=13, sh=[(0, .3), (1, 1)])
    scene("goose", s[2], st - .2, goose, .05, .4, "square", .02)
    def rest():                                         # the village comes to rest again: two careful bars
        a = B["stampUp"]; e = (s[3] - a) / 3; [M(I.pizz(m, r_(), .3), a + k * e, .10, (-1) ** k * .3) for k, m in enumerate((60, 56, 53))]; [M(I.hand(64, r_(), .1, .4), a + (k + .5) * e, .04, .4) for k in range(3)]
    scene("rest", B["stampUp"] - .2, s[3] - .1, rest, .02, .5, "square", .08)
    def hide():
        e, n = fit(s[3], s[4], 6); tune(TIPTOE, s[3], e, [(pz, 0, .11, .1), (mb, 12, .05, .4)], -.01, n); [M(I.sqbass(m, r_(), .15), s[3] + k * e, .10) for k, m in enumerate((41, 44, 39)[:n])]; [M(I.hand(69, r_(), .08, .6), s[3] + (k + .5) * e, .035, .4) for k in range(n)]
    scene("hide", s[3], s[4] - .1, hide, .05, .5, "square", .08)
    dm = B["sign"]
    def shrink():                                       # smaller and smaller
        e, n = fit(s[4], dm, 5.25); [M(I.mando(m, r_(), .25), s[4] + k * e, .10 * .9 ** k, .3 * (-1) ** k) for k, m in enumerate((72, 68, 65, 63, 60)[:n])]; [M(I.sqbass(m, r_(), .2), s[4] + k * e, .11 * .93 ** k) for k, m in enumerate((41, 36, 39, 34, 36)[:n])]; held((60, 63, 66), B["shrink"], dm, .02, tr=12, sh=[(0, .3), (1, 1)])
    scene("shrink", s[4], dm - .15, shrink, .05, .5, "square", .05)
    def limp():                                         # DUMB: the phrase cannot stand up any more
        e = (s[5] - dm) / 4; [M(I.sagpluck(m, r_(), F(e * 1.25), 4 + k, .6), dm + k * e, .12, (-.3, .2, -.1, .1)[k]) for k, m in enumerate(LIMP)]; [M(I.sagpluck(m - 12, r_(), F(e * 1.2), 4 + k, .5), dm + k * e, .05, .3) for k, m in enumerate(LIMP)]; [M(I.sqbass(m, r_(), .3), dm + k * e, .15) for k, m in ((0, 46), (2, 41))]; [M(I.hand(57, r_(), .14, .2), dm + (k + .5) * e, .035, .3) for k in range(3)]
    scene("limp", dm, s[5] - .1, limp, .02, .8, "square", .12)
    # ============ 3. NOW THE WEIRD PART: he pretends ... the sun is turned down like a lamp ============
    sd, sg = B["sunDown"], B["sunGone"]
    def pretend():
        e, n = fit(s[5], sg + 1, 6); waltz(s[5], e, n, ("F", "Bb"), 1.0); tune(SPEECH, s[5], e, [(md, 0, .13, .2), (xy, 0, .04, -.4)], -.01, n - .1); pads((41, 53, 60, 65, 69), sd - 4, sg + 6, .05, .9, .1)
    x_ = lambda f: (f - s[5]) / (sg + 6 - s[5])
    scene("pretend", s[5], sg + 6, pretend, .05, 5, "square", .10, (sd, sg), [(0, 9000), (x_(sd), 8000), (x_(sg), 260), (1, 220)])
    def blue(): pads((25, 37, 44, 49, 56, 60), sg - 5, s[6], .08, .35, .15); held((56, 60, 63), sg, s[6], .012, .2, .2, .04, [(0, .2), (1, 1)]); M(I.felt(37, r_(), .7), sg, .14)
    scene("blue", sg - 5, s[6] - .1, blue, 4, .8, "sea", .25)
    # ============ 4. IT IS SECRETLY A SIGNAL ============
    sig = B["signal"]
    def pulse(a, b, g=1.0, key=0, q=QF):                # THE CONTROL ROOM: small even blips, dry, always in step
        e, n = fit(a, b, q); [M(add(nrm(I.mutepluck((77, 84, 80, 84)[k % 4] + key, rng(40 + k % 4), .12)), .3 * nrm(I.woodblock(93, rng(44)))), a + k * e / 2, (.075 if k % 2 == 0 else .05) * g, (-.55, .55, -.25, .25)[k % 4]) for k in range(2 * n)]; return e, n
    def room():
        e, n = pulse(s[6], sig, .8); pads((37, 44, 51), s[6], sig, .045, .45, .15); held((65, 72), B["door"], sig, .022, .3, .5, .05, [(0, .1), (1, 1)]); [M(I.sqbass((37, 37, 44)[k % 3], r_(), .16), s[6] + k * e, .10) for k in range(n)]
        ms = near((1, 5, 8, 0, 3), 61, 8); a, b = B["door"], B["doorOpen"]; [M(I.harp(m, r_(), .6), a + (b - a) * k / 8, .035 + .003 * k, -.6 + .15 * k) for k, m in enumerate(ms)]
    scene("room", s[6], sig - .1, room, .1, .4, "control", .06)
    def signal_():                                      # the cushion chord, standing up: wide, noble, wide awake
        z = s[7]; pads((37, 44, 49, 53, 56, 60, 63, 68), sig, z, .07, 1.0, .02); [M(I.horn(m, r_(), F(z - sig) * .95, .9), sig, .055, p) for m, p in ((49, -.5), (56, .5), (60, -.25), (65, .25), (68, 0))]; [M(I.brass(m, r_(), F(z - sig) * .8, .7), sig + .4, .028, p) for m, p in ((72, -.4), (75, .4))]
        M(I.timp(37, r_(), .9), sig, .12); M(I.timp(44, r_(), .5), sig + 6, .06); e, n = pulse(sig, z, 1.3, 0); [M(I.harp(m, r_(), .9), sig + .7 * i, .06, -.7 + .2 * i) for i, m in enumerate((61, 65, 68, 72, 75, 77, 80, 84))]; [M(I.sqbass((37, 44)[k % 2], r_(), .16), sig + k * e, .09) for k in range(1, n)]
    scene("signal", sig, s[7] - .1, signal_, .02, .7, "hall", .25)
    # ============ 5. IT TELLS PEOPLE ... WAIT! ............ something BIG ============
    ws = C["wait"]["barrierStops"]; ST = [f for f in C["wait"]["blockSteps"] if f < ws - 2]
    def tiptoe():
        e = ST[1] - ST[0] if len(ST) > 1 else 8; [M(I.sqbass((37, 44, 41, 44)[k % 4], r_(), .15), f, .12) for k, f in enumerate([s[7]] + [f for f in ST])]
        for k, f in enumerate([s[7]] + ST): [M(I.mando(m, r_(), .2), f + e / 2, .055, p) for m, p in ((60, .4), (65, .1), (68, -.3))]; M(I.hand(69, r_(), .09, .6), f + e / 2, .04, .4); M(I.hand(72, r_(), .08, .6), f + e * .75, .025, .4)
        held((56, 60), s[7], ws, .010, tr=12, sh=[(0, .3), (.6, .7), (1, .8)])
    scene("tiptoe", s[7], ws - .2, tiptoe, .05, .4, "square", .02, tuple(ST))
    def held_():                                        # everything holds its breath: the floor climbs, step by step
        a, z = ws + 3, s[8]; n = 5; e = (z - a) / n; [M(I.warmbass(m, r_(), F(e * 1.35)), a + k * e, .12 + .015 * k, 0) for k, m in enumerate((41, 42, 43, 44, 46))]; [M(I.horn(m, r_(), F(e * 1.3), .5), a + k * e, .025 + .004 * k, .3) for k, m in enumerate((53, 54, 55, 56, 58))]; held((72, 79), a, z, .022, tr=15, sh=[(0, .2), (1, 1)])
    scene("held", ws + 3, s[8] - .1, held_, 1.5, .4, "hall", .10)
    sh_, bg, bu = B["shake"], B["big"], B["bigUp"]
    def big():
        z = s[9]; grow = [(0, .12), (.35, .4), ((bu - s[8]) / (z - s[8]), 1), (1, .7)]; pads((25, 37, 44, 49), s[8], z, .09, .8, .2, grow); k = 40; [M(I.timp(37, r_(), .3), sh_ + (bu - sh_) * i / k, .02 + .07 * (i / k) ** 1.4, .2 * (-1) ** i) for i in range(k)]
        pads((41, 53, 56), bg, bu, .05, .7, .02); pads((49, 56, 60, 63, 65), bu, z, .07, 1.0, .02); [M(I.horn(m, r_(), F(z - bu), .8), bu, .06, p) for m, p in ((49, -.5), (56, .5), (60, 0))]; M(I.timp(37, r_(), .8), bu, .16); held((61, 65, 68), s[8], bu, .03, tr=14, sh=[(0, .2), (1, 1)])
    scene("big", s[8], s[9] - .1, big, .3, .8, "hall", .15)
    # ============ 6. THE BRAIN: asleep ... and awake ============
    wv, at_ = B["wave"], B["attention"]
    def asleep():
        a, z = s[9], at_; e = (wv - a) / 3; [M(I.mbox(m, r_(), .8, .6), a + k * e, .07, (-.3, .3, -.1)[k]) for k, m in enumerate((77, 72, 69))]; pads((29, 41, 48), a, z, .05, .4, .1); held((60, 65, 69), wv - 3, z, .04, .1, .7, .05, [(0, .1), (1, 1)]); k = 16; [M(I.timp(41, r_(), .25), wv + (z - wv) * i / k, .01 + .06 * (i / k) ** 1.5) for i in range(k)]
    scene("asleep", s[9], at_ - .15, asleep, .3, .4, "hall", .05, tuple(C["brain"]["waveRows"]))
    def attention():                                    # one wide bright chord: thousands of eyes
        a, z = at_, s[10]; li = B["leanIn"]; pads((29, 41, 48, 53, 57, 60, 65), a, z, .075, 1.0, .015); held((65, 69, 72, 77, 79, 81, 84), a, z, .050, .02, .9, .1, [(0, .7), (.3, .8), (1, 1)]); [M(I.brass(m, r_(), F(z - a) * .95, .85), a, .035, p) for m, p in ((60, -.6), (65, .6), (69, -.3), (72, .3))]; M(I.timp(41, r_(), .9), a, .13); M(lp(I.cymbal(r_(), 1.1), 7000), a, .045)
        [M(add(nrm(I.glock(m, r_(), .8)), .8 * nrm(I.celesta(m - 12, r_(), .8))), a + .55 * i, .08, -.85 + .24 * i) for i, m in enumerate((77, 81, 84, 89, 91, 93, 96, 101))]; e = (z - li) / 3; [M(I.mando(m, r_(), .3), li + k * e, .08, .4 * (-1) ** k) for k, m in enumerate((77, 81, 84))]; [M(I.sqbass(m, r_(), .3), li + k * e, .12) for k, m in ((0, 41), (2, 36))]
    scene("attention", at_, s[10] - .1, attention, .02, .6, "hall", .22)
    # ============ 7. THE LABORATORY: neat pizzicato, three quarters ============
    be = B["better"]
    def neat(a, b, q0=0, g=1.0, key=0, harm=("F", "Gm", "C"), q=QF):
        e, n = fit(a, b, q)
        for k in range(n):
            ba, ch = H[harm[(k + int(q0)) // 3 % len(harm)]]; M(I.pizz(ba + 12 + key, r_(), .25) if (k + int(q0)) % 3 == 0 else I.pizz(ch[(k * 2) % 3] + key, r_(), .18), a + k * e, (.12 if (k + int(q0)) % 3 == 0 else .06) * g, -.35 if (k + int(q0)) % 3 == 0 else .4); M(I.woodblock(91 if (k + int(q0)) % 3 == 0 else 86, r_()), a + k * e, .02 * g, .5); M(I.hand(76, r_(), .07, .5), a + (k + .5) * e, .02 * g, -.5)
        tune(NEAT, a, e, [(pz, 0, .12 * g, .2), (xy, 12, .035 * g, .4)], q0 - .01, q0 + n - .1, key)
    scene("lab", s[10], s[11] - .1, lambda: neat(s[10], s[11]), .05, .4, "lab", .06)
    def shelf_(): a, z = s[11], be; e, n = fit(a, z, 5.4); [M(mu((65, 60, 64)[k % 3], r_(), .14), a + k * e, .10, -.3) for k in range(n)]; [M(mu(m, r_(), .14), a + (k + .5) * e, .05, .4) for k, m in zip(range(n), (72, 69, 72, 70, 74, 72))]; held((72,), B["shelf2"], z, .02, tr=14, sh=[(0, .1), (1, 1)])
    scene("shelf", s[11], be - .15, shelf_, .05, .3, "lab", .03)
    def better(): z = s[12]; pads((41, 53, 60, 65, 69), be, z, .05, .7, .02); held((69, 72, 77, 81), be, z, .025, .03, .8, .08, [(0, 1), (1, .5)]); e, n = fit(be, z); waltz(be, e, n, ("F",), .7)
    scene("better", be, s[12] - .1, better, .02, .6, "lab", .12)
    ui, go = B["uhIn"], B["gold"]
    def replay(): neat(s[12], ui, 3, .95)
    scene("replay", s[12], ui - .1, replay, .05, .4, "lab", .05)
    def uh():                                           # the little cousin has landed: everybody waits for the word right after it
        held((67, 70, 76), B["uhLand"] + 1, go, .03, tr=14, sh=[(0, .2), (1, 1)]); [M(mu(60, r_(), .12), ui + k * 4, .06, .3 * (-1) ** k) for k in range(2)]; a, z = go, s[13]; pads((41, 53, 57, 60, 65), a, z, .05, .7, .02); [M(md(m, r_(), .3), a + 2 * k, .07, -.4 + .25 * k) for k, m in enumerate((77, 81, 84, 89))]; M(I.sqbass(41, r_(), .35), a, .15)
    scene("uh", ui, s[13] - .1, uh, .05, .6, "lab", .08)
    # ============ 8. BLANK ............ PANIC ============
    p1, p2, p3 = B["panic1"], B["panic2"], B["panic3"]
    def blank():                                        # almost nothing: air, one glass rim very high, one very low
        a, z = s[13], p1; M(I.glass(89, r_(), F(z - a) - .3, .5), a, .030, -.5); M(I.glass(84, r_(), F(z - a) - .3, .8), a, .035, .5); M(I.warmbass(41, r_(), F(z - a)), a, .07); M(I.warmbass(53, r_(), F(z - a)), a, .03)
    scene("blank", s[13], p1 - .1, blank, 3, 1, "sea", .10)
    def panic():
        for k, (a, z) in enumerate(((p1, p2), (p2, p3), (p3, s[17]))):
            u = RUNS[k]; n = 6; e = (z - a - 1.5) / n
            for i, m in enumerate(u): M(I.xylo(m + 12, r_()), a + i * e, .09, (-1) ** i * .4); M(I.mando(m, r_(), .16), a + i * e, .09, (-1) ** (i + 1) * .4); M(I.hand(62 + i, r_(), .08, .5), a + i * e, .05, 0)
            M(I.sqbass((41, 43, 45)[k], r_(), .25), a, .15)
    scene("panic", p1, s[17] - .8, panic, .02, .3, "dry", .003, (p2, p3))
    # ============ 9. JUST SAY ... UMMM ............ everybody nods ============
    ul = B["umm2Land"]
    def breathe(): a, z = s[17], ul; pads((41, 48, 53), a, z, .05, .45, .3, [(0, .15), (1, 1)]); held((60, 65, 67, 72), a, z, .022, .3, .5, .05, [(0, .1), (1, 1)]); [M(I.harp(m, r_(), .7), B["village"] + (ul - B["village"]) * k / 6, .035, -.5 + .2 * k) for k, m in enumerate((61, 65, 68, 72, 75, 77))]
    scene("breathe", s[17], ul - .1, breathe, 2, .4, "sea", .06)
    def friend(): a, z = ul, s[18]; pads((37, 44, 49, 53, 60, 63), a, z + 2, .07, .6, .03); held((65, 72, 75), a, z, .02, .08, .6, .08); [M(I.mando(m, r_(), .6), a + .5 * i, .06, -.4 + .2 * i) for i, m in enumerate((61, 65, 68, 72, 75))]; M(I.sqbass(37, r_(), .4), a, .15); M(I.hand(49, r_(), .2, .1), a, .08)
    scene("friend", ul, s[18] - .1, friend, .03, .6, "square", .20)
    la = s[19]
    def nod(): e, n = fit(s[18], la); waltz(s[18], e, n, ("F", "Gm"), 1.0); tune(SPEECH, s[18], e, [(md, 0, .13, .2), (mb, -12, .08, -.3), (xy, 12, .025, .4)], -.01, n - .1); pads((53, 57, 60), s[18], la, .02, .5, .05)
    scene("nod", s[18], la - .1, nod, .05, .5, "square", .10)
    # ============ 10. THE LAST LAUGH ............ and round again ============
    lo, fg, li = B["labelsOff"], B["forget"], B["light"]
    def climb():                                        # the greatest word in the world is on its way: a long breathless climb
        a, z = la, lo; sh = [(0, .06), (.35, .25), (.7, .6), (1, 1)]; n = 8; e = (z - a) / n; [M(I.warmbass(m, r_(), F(e * 1.3)), a + k * e, .014 + .016 * k) for k, m in enumerate((36, 38, 40, 41, 43, 45, 46, 48))]; held((60, 64, 67, 70), a, z, .045, tr=13, sh=sh); held((72, 76, 79), a, z, .03, tr=15, sh=sh); k = 36; [M(I.timp(36, r_(), .25), a + (z - a) * i / k, .004 + .07 * (i / k) ** 2, 0) for i in range(k)]
        [M(I.mando(m, r_(), .3), a + k * e, .018 + .009 * k, .4 * (-1) ** k) for k, m in enumerate((60, 64, 67, 70, 72, 76, 79, 82))]
    scene("climb", la, lo + .6, climb, .5, .6, "square", .02)
    def breathless(): held((84,), lo, fg, .02, tr=16, sh=[(0, .8), (1, 1)]); M(I.warmbass(48, r_(), F(fg - lo)), lo, .02)      # ... held ... one thin string
    scene("breathless", lo, fg - .1, breathless, .6, .3, "dry", .004)
    def back():                                         # the light comes back: the band runs in
        n = 6; e = (TOTAL - li) / n; [M(I.mando(m, r_(), .3), li + k * e, .06 + .012 * k, -.5 + .2 * k) for k, m in enumerate((60, 64, 67, 70, 74, 76))]; [M(I.hand((64, 67, 64, 69, 67, 72)[k], r_(), .1, .5), li + k * e, .04 + .012 * k, .3) for k in range(n)]; M(I.sqbass(36, r_(), F(TOTAL - li) * .55), li + 3 * e, .14); held((60, 64, 67), li, TOTAL, .025, tr=13, sh=[(0, .2), (1, 1)])
    scene("back", li, TOTAL, back, .4, .15, "square", .06)
    return BUS
