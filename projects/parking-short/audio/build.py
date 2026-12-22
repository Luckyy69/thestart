# Sound for "Parking" (WHY YOU TURN DOWN THE MUSIC to park), Bean Stories: 818 frames @ 30 fps, 1308800 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice cloning, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture: `node ~/remotion-demo/out/parking/cues.mjs` (beats, events, tables vol / heard / bright) + ../voice/words.json.
# Everything is built on a CIRCULAR time line (817 -> 0). mix.wav is replaced only when every check passes.
import json, os, subprocess, sys, tempfile
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase, shape,
                 make_ir, convolve_st, true_peak, momentary, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, celesta, musicbox, fm_bell, sub_bass, synth_lead,
                         dkick, dclap, ohat, slap_bass, chop, ribbit)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, blip, ubass

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CUES = os.environ.get("CUES_MJS", "/home/user/remotion-demo/out/parking/cues.mjs")
with tempfile.TemporaryDirectory() as td:
    subprocess.run(["node", CUES, os.path.join(td, "c.json")], check=True, stdout=subprocess.DEVNULL)
    C = json.load(open(os.path.join(td, "c.json")))
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
FPS, TOTAL, N, BT = 30, C["total"], C["samples"], C["beats"]
assert (TOTAL, N, C["beatsN"], SR) == (818, 1308800, 56, 48000)
VOL, HEARD, BRIGHT = (np.array(C["frames"][k], float) for k in ("vol", "heard", "bright"))
R = np.random.default_rng(20261222); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL
def F(f): return f * SPF / SR                       # frame -> s
def Bt(b): return b * N / 56 / SR                   # beat -> s
TIME = np.arange(N) / SR; FR = np.arange(N) / SPF   # sample -> frame
def envf(pts): return np.interp(FR, [p[0] for p in pts], [p[1] for p in pts])
def bus(): return np.zeros((2, N))
def P(buf, x, t, g=1.0, p=0.0):                     # circular placement
    x = pan(x, p) if np.ndim(x) == 1 else x
    i = np.arange(x.shape[1]) + ns(t)
    if i[0] >= 0 and i[-1] < N: buf[:, i[0]:i[-1] + 1] += g * x
    else: np.add.at(buf, (slice(None), i % N), g * x)
PAD = 2 * SR
def circ(fn, x):                                    # run a filter / reverb on the circular signal
    return fn(np.concatenate([x[:, -PAD:], x, x[:, :PAD]], axis=1))[:, PAD:PAD + N]
def shape2(x, g, nper=1024, hop=256): return np.stack([shape(c, g, nper, hop) for c in x])
def add(*xs):
    y = np.zeros(max(len(x) for x in xs))
    for x in xs: y[:len(x)] += x
    return y
def at(x, d): return np.concatenate([np.zeros(ns(d)), x])
def woosh(d, pk, lo, hi, w=0.8): return nrm(G.whoosh(d, r_(), pk, lo, hi, w, d * 0.25, 0.2))
EV = []
def ev(f, n): EV.append((f, n))
sfx, hit, amb, mus2 = bus(), bus(), bus(), bus()
def S(x, f, g, p=0.0, name=None, buf=None):         # x normalised to peak 1, g = peak gain
    P(sfx if buf is None else buf, x / (np.abs(x).max() + 1e-12), F(f), g, p)
    if name: ev(f, name)

# ============================ THE PARTY TUNE (original): G major, 14 bars, sixteenth grid ============================
CH = {"G": (43, [59, 62, 67, 69]), "Bm": (47, [57, 62, 66, 69]), "Em": (40, [59, 62, 64, 67]), "C": (48, [59, 64, 67, 71]), "D": (50, [57, 60, 64, 67]), "D2": (38, [57, 60, 66, 71])}
BARS = [("G", "G"), ("Bm", "Em"), ("C", "C"), ("D", "D"), ("G", "G"), ("Bm", "Em"), ("C", "C"), ("D", "D2"), ("Em", "Em"), ("C", "C"), ("G", "G"), ("D", "D2"), ("C", "C"), ("D", "D2")]
def chord_at(b): return CH[BARS[int(b // 4) % 14][int((b % 4) // 2)]]
# bar: [(sixteenth, midi, length in sixteenths)]
MEL = {0: [(0, 71, 2), (3, 74, 2), (6, 76, 1), (8, 74, 2), (11, 67, 2), (14, 69, 1)], 1: [(0, 71, 2), (3, 78, 2), (6, 76, 3), (10, 74, 2), (13, 71, 2)],
       2: [(0, 72, 2), (3, 76, 2), (6, 79, 1), (8, 78, 2), (11, 76, 2), (14, 74, 1)], 3: [(0, 76, 2), (3, 72, 2), (6, 69, 4), (12, 72, 1), (14, 74, 1)],
       4: [(0, 71, 2), (3, 74, 2), (6, 76, 1), (8, 79, 3), (13, 78, 2)], 5: [(0, 74, 2), (3, 78, 2), (6, 74, 3), (10, 71, 2), (13, 67, 2)],
       6: [(0, 72, 3), (4, 71, 1), (6, 69, 1), (8, 76, 3), (13, 74, 2)], 7: [(0, 78, 2), (3, 76, 2), (6, 72, 2), (10, 81, 4)],
       8: [(0, 79, 2), (4, 76, 1), (6, 78, 1), (8, 71, 4)], 9: [(0, 79, 2), (4, 76, 1), (6, 72, 1), (8, 67, 4)],
       10: [(2, 71, 1), (4, 74, 1), (6, 79, 2), (10, 76, 3)], 11: [(0, 78, 2), (3, 74, 2), (6, 72, 2), (9, 69, 3)],
       12: [(0, 72, 2), (3, 76, 2), (6, 79, 1), (8, 83, 3), (13, 81, 2)], 13: [(0, 79, 1), (2, 76, 1), (4, 74, 1), (6, 76, 1), (8, 78, 2), (11, 81, 2), (14, 74, 1)]}
def tune():
    k_, d_, b_, g_, l_, p_ = (bus() for _ in range(6)); s16 = Bt(0.25)
    for bar in range(14):
        b0 = 4 * bar
        for q in range(4):
            P(k_, dkick(r_()), Bt(b0 + q), 0.68)
            if q % 2: P(d_, widen(dclap(r_()), r_(), 9, 0.6), Bt(b0 + q), 0.52)
        if bar % 2: P(k_, dkick(r_(), 0.7), Bt(b0 + 3.75), 0.42)
        for s in range(16):
            if s % 4 == 2: P(d_, ohat(r_()), Bt(b0 + s / 4), 0.24, 0.2)
            else: P(d_, G.hat(r_(), 1.0, 0.05, 0.010), Bt(b0 + s / 4), 0.08 if s % 2 else 0.12, 0.25)
        for s, g in ((3, 0.8), (6, 1.0), (11, 0.7), (14, 0.9)): P(d_, G.woodblock(r_(), 780 if s % 2 else 1040, 1.0, 0.1), Bt(b0 + s / 4), 0.075 * g, -0.45)
        P(d_, ribbit(r_(), 1.0, 1.0 if bar % 2 else 1.15), Bt(b0 + (2.5 if bar % 2 else 1.5)), 0.17, -0.3)
        for s, o, ln, v in ((0, 0, 2, 0.95), (3, 12, 1, 0.75), (6, 0, 1, 0.8), (7, 12, 1, 0.7), (8, 0, 2, 0.9), (11, 7, 1, 0.75), (13, 10, 1, 0.65), (14, 12, 1, 0.85)):
            root = chord_at(b0 + s / 4)[0]; root = root - 12 if root > 47 else root
            P(b_, slap_bass(m2f(root + o), ln * s16 * 0.86, v, r_()), Bt(b0 + s / 4), 0.36)
        for s, v in ((2, 0.8), (3, 0.45), (5, 0.6), (6, 0.9), (9, 0.45), (10, 0.9), (12, 0.5), (13, 0.75), (15, 0.6)):
            P(g_, nrm(chop([m2f(m + 12) for m in chord_at(b0 + s / 4)[1][1:]], r_(), v, 0.055 if v < 0.7 else 0.085, s % 2 == 1)) * v, Bt(b0 + s / 4), 0.17, 0.42)
        for s in ((6, 14) if bar % 2 == 0 else (6, 11, 14)):       # brass stabs
            for j, m in enumerate(chord_at(b0 + s / 4)[1][-3:]): P(g_, brass(m2f(m), 0.10, 0.85, r_(), "stab"), Bt(b0 + s / 4), 0.085, -0.45 + 0.2 * j)
        for h in range(2): P(p_, pad([m2f(m) for m in chord_at(b0 + 2 * h)[1]], Bt(2), 0.5, r_(), 0.05, 0.2, 1500), Bt(b0 + 2 * h), 0.10)
        for s, m, ln in MEL[bar]:
            d = ln * s16 * 0.88; t = Bt(b0 + s / 4)
            P(l_, nrm(synth_lead(m2f(m), d, 0.8, r_(), 4200, 0.006, 0.09)), t, 0.23, 0.05)
            P(l_, nrm(brass(m2f(m - 12), d, 0.85, r_(), "stab")), t, 0.11, -0.1)
            P(l_, glock(m2f(m + 12), 0.6, r_(), 0.5), t, 0.06, 0.25)
    u = (TIME / Bt(1)) % 1; pump = 1 - 0.42 * np.exp(-u * 5)
    y = k_ + d_ + b_ * (0.35 + 0.65 * pump) + (g_ + p_) * pump + l_
    y = y + 0.09 * circ(lambda z: convolve_st(z, make_ir(0.7, 41, hf=1.2)), hp(d_ + g_ + l_, 300))
    y = shelf(peq(y, 260, -1.5, 0.8), 3500, 4.0, "high")
    return np.tanh(1.15 * y) / 1.15
T0 = tune(); T0 *= 10 ** ((-14.0 - integrated(T0)) / 20); ev(0, "THE PARTY TUNE: G major party-funk, 123.2 BPM, 14 bars, circular")
# --- the boombox: HEARD = level, BRIGHT = low-pass; the tiny radio is a narrow band
fc = 200 * 100 ** np.clip(BRIGHT, 0, 1)
def cutoff(T): return np.interp(T - PAD / SR, (np.arange(TOTAL) + 0.0) / FPS, fc, period=N / SR)
def lpg(cf): return lambda T, Fq: 1 / np.sqrt(1 + (Fq[:, None] / np.maximum(cf(T)[None, :], 40)) ** 4)
dull = circ(lambda z: shape2(z, lpg(cutoff)), T0)
radio = np.repeat(np.tanh(3 * bp(T0, 480, 2900, 2).mean(0))[None] / 2.2, 2, 0)
lev = np.interp(FR, np.arange(TOTAL), HEARD ** 0.85)
# hard steps the table spreads over frames: the ratchet (92 ..), and the stomp (772: everything at once)
a, k = BT["down"], BT["knob"]
lev = np.where((FR >= a - 1) & (FR < a), 1.0, lev)
for i, v in enumerate((0.62, 0.36, 0.2)): lev = np.where((FR >= a + i * 0.9) & (FR < a + (i + 1) * 0.9), v, lev)
lev = np.where((FR >= k) & (FR < k + 4), 1.13, lev); lev = np.where((FR >= k - 14) & (FR < k), 0, lev)
is_radio = envf([(0, 0), (a, 0), (a + 2.7, 1), (BT["pop1"] + 2, 1), (BT["pop1"] + 3, 0), (TOTAL, 0)])
is_full = envf([(0, 1), (a, 1), (a + 2.7, 0), (k - 1, 0), (k - 0.99, 1), (TOTAL, 1)])
lev = np.where((FR > 170) & (FR < 215), 0, lev)                              # the silent comedy has only ONE note
blast_w = (FR >= BT["blast"]) & (FR < 526); lev = np.where((FR >= BT["cine"]) & (FR < BT["blast"]), 0, lev)
bl_env = np.where(blast_w, 0.0, 1.0)
make = envf([(0, 1), (a, 1), (a + 3, 3.2), (170, 3.2), (171, 1), (277, 1), (278, 1.35), (430, 1.35), (440, 1), (617, 1), (657, 1.0), (681, 1.5), (757, 1.5), (758, 1), (TOTAL, 1)])
sm = lambda x, s=0.003: ndimage.uniform_filter1d(x, ns(s), mode="wrap")
mus = sm(lev * make * bl_env) * (sm(is_radio) * radio + sm((1 - is_radio) * is_full) * T0 + sm((1 - is_radio) * (1 - is_full)) * dull)
ev(a, "DOWN: the knob ratchets 1 -> .62 -> .36 -> .2 -> the tiny radio band"); ev(278, "the ear sign lets the tune back in"); ev(k, "THE STOMP: full tune at once")

# ============================ THE OTHER MUSIC ============================
S(nrm(musicbox(m2f(86), 0.7, r_(), 0.9)) + 0.5 * nrm(lp(glock(m2f(74), 0.5, r_(), 0.9), 4000)), 196, 0.12, 0.15, "ONE hopeful little note", mus2); mus2[:, ns(F(BT["pop1"])):ns(F(212))] *= 0   # (it stops dead when it pops)
for i, m in enumerate((40, 52, 59, 62, 66, 67, 71)):                          # Em9: the cool night chord
    P(mus2, nrm(fm_bell(m2f(m), F(62), 0.5, 1.0, 1.4, 0.25, 1.4)) * 1.0, F(BT["moon"]) + 0.028 * i, 0.085, -0.45 + 0.15 * i)
def chord_pad(ms, f0, f1, g, warm=900, att=0.5, rel=0.5):
    x = pad([m2f(m) for m in ms], F(f1 - f0) - rel, 0.6, r_(), att, rel, warm); P(mus2, x / np.abs(x).max(), F(f0), g)
chord_pad((52, 59, 62, 66, 71), 213, 262, 0.10); ev(215, "NOW: the city melts into a cool Em9")
for i, m in enumerate((64, 67, 71, 74, 76, 79, 83, 86, 88, 91)): P(mus2, G.harp(m2f(m), 0.6, r_(), 1.4), F(232 + 2.1 * i), 0.055, -0.5 + 0.11 * i)
S(woosh(F(26), F(18), 250, 1800), 230, 0.07, 0, "THE LIFT to the roofs: a harp glissando + air")
chord_pad((48, 55, 62, 64, 71), 250, 300, 0.09, 1100)
for i, m in enumerate((48, 55, 64, 71, 74)): P(mus2, nrm(fm_bell(m2f(m), 1.6, 0.5, 1.0, 1.2, 0.2, 1.0)), F(254) + 0.03 * i, 0.06, -0.3 + 0.15 * i)
# the strain (362 -> 438): a tremolo cluster climbing, tightening
f0_, f1_ = 364, 437; n = ns(F(f1_ - f0_)); t = np.arange(n) / SR; u = t / t[-1]
st_ = sum(np.sin(q * phase(m2f(m) * 2 ** (u ** 1.6 * 5 / 12) * (1 + 0.004 * np.sin(TAU * 6 * t + m)))) / q ** 1.3 for m in (59, 62, 66) for q in range(1, 9))
st_ *= (0.55 + 0.45 * np.sin(TAU * np.cumsum(9 + 7 * u) / SR)) * np.interp(u, [0, 0.3, 0.75, 0.93, 1], [0, 0.35, 1, 0.5, 0])
P(mus2, widen(nrm(st_), r_(), 9, 0.7), F(f0_), 0.13); ev(385, "HARD: a climbing tremolo cluster = the strain")
# drive-in lounge (its own quiet band out of the car speaker), swinging on the same grid: Am7 - D9 vamp
lou = bus(); LB = {0: 45, 1: 48, 2: 50, 3: 54}
for i, b in enumerate(range(32, 41)):
    P(lou, ubass(m2f(LB[i % 4]), 0.8, r_(), 0.5), Bt(b), 0.5)
    P(lou, brush(0.5, r_(), 0.25, True), Bt(b), 0.22, 0.2)
    if i % 2: P(lou, G.hat(r_(), 1.0, 0.08, 0.02), Bt(b), 0.10, 0.3)
    P(lou, G.hat(r_(), 1.0, 0.05, 0.012), Bt(b + 0.67), 0.05, 0.3)
for b, m, v in ((32.67, 72, .5), (33, 76, .7), (33.67, 79, .6), (34, 78, .7), (35.67, 76, .5), (36, 74, .6), (37, 72, .6), (37.67, 69, .5), (38.67, 76, .5), (39, 78, .6)):
    P(lou, vibes(m2f(m), v, r_(), 1.0), Bt(b), 0.34, -0.15); P(lou, vibes(m2f(m - 5), v, r_(), 1.0), Bt(b), 0.2, 0.15)
lou = np.tanh(bp(lou, 130, 5200, 1)); lou *= 0.32 / np.abs(lou).max()
mus2 += lou * envf([(0, 0), (476.8, 0), (477, 1), (501, 1), (507, 0.03), (509, 0.0), (527, 0), (532, 0.5), (580, 0.42), (589, 0), (TOTAL, 0)])
ev(477, "CINEMA: a brushed lounge trio from the car speaker (goes on after the blast as if nothing happened)")
# warm: chords of the tune's own bars, so it slides into the end groove
for b in (42.25, 44, 46, 48, 50):
    ro, up = chord_at(b)
    for i, m in enumerate([ro] + up): P(mus2, nrm(fm_bell(m2f(m), 1.3, 0.5, 1.0, 1.1, 0.2, 0.9)), Bt(b) + 0.02 * i, 0.075 if b < 48 else 0.045, -0.4 + 0.2 * i)
chord_pad((50, 57, 60, 64, 67), 617, 645, 0.09, 1300, 0.25); chord_pad((50, 57, 60, 66, 71), 640, 702, 0.085, 1300, 0.3)
for i, m in enumerate((66, 69, 72, 74, 78, 81)): P(mus2, G.harp(m2f(m), 0.6, r_(), 1.2), F(659 + 3.4 * i), 0.06, 0.4 - 0.15 * i)
ev(617, "ROOM: warm keys + pad in the tune's own chords")
# the stomp: crash + big brass (the tune's running chord)
for j, m in enumerate(chord_at(52.9)[1] + [79, 83]): P(mus, brass(m2f(m), 0.3, 1.0, r_(), "stab", fall=-1), F(k), 0.055, -0.5 + 0.2 * j)
P(mus, widen(nrm(cymbal(0.9, r_(), 1.6, 1.2)), r_(), 11, 0.7), F(k), 0.12)

# ============================ THE BLAST: the boombox's hit ============================
f_b, ends = BT["blast"], sorted((w["s"], w["e"]) for w in words)
gaps = [(ends[i][1], ends[i + 1][0]) for i in range(len(ends) - 1) if ends[i][1] >= F(f_b) - 1e-6]
g1, g2 = gaps[0], gaps[1]                                                      # after "people"; after "a"
def bstab(d, v=1.0): return nrm(add(*[brass(m2f(m), d, v, r_(), "stab", scoop=-30) for m in (43, 55, 62, 67, 71, 74, 79)]))
def slam(d): return np.tanh(2.2 * add(1.0 * nrm(dkick(r_(), 1.0, 0.4)), 0.75 * nrm(thump(r_(), 150, 42, 1.0, d, 0.14)), 0.6 * nrm(dclap(r_())), 0.75 * bstab(d - 0.08), 0.4 * nrm(cymbal(1.0, r_(), 0.8, 1.2)))) / 1.0
P(hit, widen(nrm(add(bstab(0.2), 0.9 * nrm(dkick(r_())), 0.5 * nrm(dclap(r_())))), r_(), 11, 0.6), F(f_b), 0.9)     # 509: it STARTS in the picture
P(hit, nrm(dkick(r_(), 1.0, 0.3)), g1[0] + 0.001, 0.8)
P(hit, widen(nrm(slam(0.6)), r_(), 13, 0.6), g2[0] + 0.001, 1.0)                                                    # the WEIGHT
hit = circ(lambda z: shape2(z, lpg(lambda T: np.interp(T - PAD / SR, [F(515.3), F(517), F(522)], [20000, 1500, 260])), 512, 128), hit)
hit *= envf([(0, 0), (508.99, 0), (509, 1), (516, 1), (521, 0.45), (540, 0.12), (548, 0), (TOTAL, 0)])
i0 = ns(F(f_b)); hit[:, :i0] = 0
ev(509, "THE BLAST: brass + kick start here"); ev(g2[0] * FPS, "... its WEIGHT lands in the voice's gap, then it is swallowed (low-pass 20k -> 260 Hz)")
for f_, g_ in C["blasts"][1:]: S(lp(nrm(thump(r_(), 100, 42, 1.0, 0.45, 0.13)), 230), f_, 0.5 * g_ / 0.4, 0, "a muffled thud nobody hears")

# ============================ SFX ============================
spl = st(G.splash_big(r_()))[0]
S(add(nrm(G.boing(r_(), 190, 0.25)) * 0.25, nrm(spl)[:ns(0.5)] * np.exp(-tt(0.5) / 0.14)), 24, 0.34, -0.1, "PUDDLE hop: a round little splash")
S(thump(r_(), 130, 60, 1.0, 0.25, 0.05), 24, 0.22)
t = tt(0.24); ch = np.sin(phase(np.interp(t, [0, 0.05, 0.24], [980, 1240, 820]) * (1 + 0.025 * np.sin(TAU * 38 * t))))
S(lp(np.tanh(1.5 * ch) * np.interp(t, [0, 0.012, 0.09, 0.24], [0, 1, 0.6, 0]), 3200), 58.4, 0.17, 0.15, "BRAKE: a small round tyre chirp")
S(thump(r_(), 120, 48, 1.0, 0.35, 0.08), 60, 0.36); S(G.squeak(r_(), 500, 380, 0.16, 1.0, 14), 64, 0.05, 0.1, "the springs rock back")
S(woosh(F(8), F(3), 300, 1500), 66, 0.05, 0.2)
for i, f_ in enumerate((92, 92.9, 93.8, 94.8, 96.2)): S(add(nrm(G.switch_click(r_()))[:ns(0.05)], 0.4 * nrm(G.woodblock(r_(), 700 - 60 * i, 1.0, 0.05))), f_, 0.3 * 0.8 ** i, 0.1, "the volume KNOB ratchets" if i == 0 else None)
rr = r_()
for i in range(9):
    f_ = 103.5 + 1.75 * i + rr.uniform(-0.4, 0.4); q = rr.uniform(330, 620)
    S(lp(add(nrm(G.woodblock(rr, q, 1.0, 0.09)), 0.6 * nrm(thump(rr, 200, 110, 1.0, 0.1, 0.02))), 2600), f_, 0.10 * rr.uniform(0.6, 1), (-1) ** i * rr.uniform(0.2, 0.7), "the fallen notes land like soft toy bricks" if i == 0 else None)
for i, (f_, dz) in enumerate(C["creeps"]):
    S(add(nrm(lp(G.creak(0.13, r_(), 90 + 25 * i, 150, scale=0.8), 1800)) * 0.6, at(nrm(thump(r_(), 150, 85, 1.0, 0.12, 0.025)), 0.09)), f_, 0.13, 0.1 * (-1) ** i, "a tiny creeping car step")
S(add(nrm(G.plip(r_())), 0.5 * nrm(bloop(500, 1300, 0.08, 1.0, 0.02))), 205, 0.16, 0.15, "BEAN's look pops the note")
def signon(f_, m, p, nm):
    S(add(nrm(G.switch_click(r_()))[:ns(0.06)], 0.35 * lp(np.sign(np.sin(TAU * 120 * tt(0.3))) * np.exp(-tt(0.3) / 0.08) * (np.sin(TAU * 21 * tt(0.3)) > -0.3), 2500)), f_, 0.16, p, nm)
    for i, q in enumerate((0, 7, 12)): S(glock(m2f(m + q), 0.6, r_(), 1.0), f_ + 1.2 * i, 0.10, p)
signon(263, 79, -0.45, "EYE sign on"); signon(278, 83, 0.45, "EAR sign on")
for f_, p0, up in ((299, 0.4, 1), (317, -0.4, -1)):                            # the golden store slides over and back
    y = woosh(F(12), F(6), 500, 2600)
    S(y, f_, 0.05, p0, "the golden light pours to one side" if up > 0 else "... and back")
    for i in range(4): S(celesta(m2f((79, 83, 86, 91)[::up][i]), 0.5, r_(), 0.5), f_ + 2.6 * i, 0.045, -up * 0.5 + up * 0.3 * i)
S(G.zhoom(r_(), F(17), 50, 100), 325, 0.16, 0, "POWER: the shared light jar hums up")
n = ns(F(438 - 336)); t = np.arange(n) / SR; ff = np.interp(t / t[-1], [0, 0.3, 0.7, 1], [100, 100, 128, 150])
hum = sum(np.sin(q * phase(ff)) / q ** 1.2 for q in range(1, 8)) * (1 + 0.25 * np.sin(TAU * 3.1 * t))
hum *= np.interp(t / t[-1], [0, 0.12, 0.45, 0.8, 0.93, 1], [0, 0.4, 0.5, 1, 0.5, 0]); fl = np.interp(FR[ns(F(336)):ns(F(336)) + n], [413, 415, 433, 435], [0, 1, 1, 0])
S(hum * (1 - 0.6 * fl * (np.sin(TAU * 11 * t) * np.sin(TAU * 7.3 * t) > 0.1)), 336, 0.06, 0, "... its hum; it flickers 414-434")
S(G.power_down(r_(), F(9), 210, 60), 430.5, 0.22, 0.4, "the EAR falls asleep: a soft power-down")
for i, m in enumerate((79, 76)): S(lp(musicbox(m2f(m), 0.5, r_(), 0.16), 2500), 430.5 + 2.6 * i, 0.08, 0.4)   # (all gone before 440)
rr = r_()
def feet(f_, g):                                                               # tiny rubber feet on the plastic box
    for d, p in ((0, -0.08), (0.9, 0.08)): S(add(nrm(thump(rr, 260, 150, 1.0, 0.07, 0.014)), 0.35 * nrm(G.flap(rr, 0.05, 1.0, 900, 3500))), f_ + d, g * rr.uniform(0.85, 1), p)
for b, g in ((30.5, 0.09), (31, 0.13)): feet(Bt(b) * FPS, g)
feet(467, 0.15); ev(445, "NO MUSIC: only the dancing frog's tiny feet (445, 453, 467)")
S(G.nyik(r_(), 1400, True), 461.6, 0.05, 0, "a puzzled little squeak")
S(woosh(F(14), F(6), 1500, 300), 589, 0.08, 0.3, "nobody ... the volume slider sinks")
t = tt(F(9)); S(np.sin(phase(np.geomspace(520, 210, len(t)))) * np.interp(t / t[-1], [0, 0.1, 0.7, 1], [0, 1, 0.6, 0]), 596, 0.06, 0.2)
S(G.nyik(r_(), 900, False), 597, 0.05, 0.3); S(G.cricket(0.5, r_(), 4300, 2.0), 602, 0.035, -0.5, "one dry cricket")
for d in (0, 2): S(G.plip(r_()), 609 + d, 0.07 - 0.02 * d, 0.3, "the frog blinks" if d == 0 else None)
n = ns(F(26)); u = np.arange(n) / n; roll = lp(colored(n, r_(), 1.0), 420) * np.sin(np.pi * u) ** 1.3
S(add(nrm(roll), 0.6 * woosh(F(24), F(13), 260, 1300)), 656, 0.13, 0, "the car GLIDES into the gap")
S(add(nrm(thump(r_(), 115, 52, 1.0, 0.35, 0.08)), 0.2 * nrm(G.squeak(r_(), 480, 380, 0.14, 1.0, 14))), 681, 0.34, 0, "PARKED: a soft thud ...")
for i, m in enumerate((74, 78, 81, 86)): S(glock(m2f(m), 0.6, r_(), 1.1), 683 + 2.1 * i, 0.12, -0.2 + 0.13 * i, "... and a small happy chime" if i == 0 else None)
def pop(f_, q, g, nm, p=0.0): S(add(nrm(bloop(q, q * 2.6, 0.11, 1.0, 0.03)), 0.5 * nrm(G.plip(r_()))), f_, g, p, nm)
pop(BT["bubble"], 420, 0.26, "the bubble POPS on 'happened'"); pop(BT["tell"], 560, 0.28, "TELL ME pops on 'Tell'")
for b in np.arange(50.5, 51.6, 0.5):
    if Bt(b) * FPS > BT["tell"]: S(G.woodblock(r_(), 1500, 1.0, 0.07), Bt(b) * FPS, 0.12, 0.3, "chevron tick on the beat")
S(bloop(1100, 420, 0.1, 1.0, 0.03), 753, 0.12, 0, "the labels leave")
S(add(nrm(lp(G.creak(F(4.5), r_(), 60, 130, scale=0.6), 1500))), 763, 0.05, 0, "the frog crouches")
S(blip(380, 1150, 0.12, 1.0), 767, 0.13, 0, "take-off blip")
S(add(nrm(G.slam(r_()))[:ns(0.4)], 0.6 * nrm(dkick(r_()))), k, 0.32, 0, "STOMP on the knob")
S(add(nrm(thump(r_(), 120, 50, 1.0, 0.3, 0.07)), 0.2 * nrm(G.boing(r_(), 210, 0.3))), k + 9, 0.3, 0, "the parked car hops")

# ============================ AMBIENCE ============================
air = circ(lambda z: lp(z, 420), np.stack([colored(N, r_(), 1.2), colored(N, r_(), 1.2)])); air *= 0.004 / air.std()
cr = G.crickets(N / SR, r_(), 3)[:N]; cr = np.stack([cr, np.roll(cr, 613)]); cr *= 0.02 / np.abs(cr).max()
fan = bp(R.standard_normal(N), 700, 2600, 1) * (0.5 + 0.5 * np.sin(TAU * 24 * TIME)) ** 4; fan *= 0.0015 / fan.std()   # projector
amb += air * envf([(0, 0.4), (90, 0.4), (95, 1), (409, 1), (438, 0.45), (475, 0.45), (477, 0.8), (760, 0.7), (771, 0.4), (TOTAL, 0.4)])
amb += cr * envf([(0, 0), (112, 0), (125, 1), (409, 0.8), (430, 0), (477, 0), (478, 0.6), (585, 0.6), (617, 0.7), (657, 0.2), (690, 0), (TOTAL, 0)])
amb += pan(fan, 0.5) * envf([(0, 0), (476, 0), (478, 1), (588, 1), (590, 0.4), (616, 0.4), (618, 0), (TOTAL, 0)])
P(amb, pan(lp(nrm(G.car_horn(r_(), 370, 0.18)), 700), -0.7), F(150), 0.016); ev(118, "nearly silent night: air, crickets, one very far horn")

# rooms, then the hearing fade (everything around the ear closes 409 -> 430) and the gates of silence
IRM, IRS = make_ir(0.9, 71, hf=1.0), make_ir(0.4, 47, hf=1.3)
mus2 = mus2 + 0.14 * circ(lambda z: convolve_st(z, IRM), mus2); sfx = sfx + 0.07 * circ(lambda z: convolve_st(z, IRS), sfx)
ear = lambda T: np.interp(T - PAD / SR, [F(409), F(420), F(431), F(438), F(444)], [20000, 2200, 420, 420, 20000])
keep = envf([(0, 1), (408, 1), (409, 0), (444, 0), (445, 1), (TOTAL, 1)])
muf = circ(lambda z: shape2(z, lpg(ear)), mus2); mus2 = mus2 * keep + muf * (1 - keep)
quiet = [(BT["mute"], BT["cine"]), (BT["laugh"] + 0.8, BT["knob"])]
gate = np.ones(N)
gate *= envf([(0, 1), (436, 1), (439.8, 0), (477, 0), (477.06, 1), (752, 1), (757.6, 0), (772, 0), (772.03, 1), (TOTAL, 1)])
mus *= gate; mus2 *= gate

# ============================ THE VOICE: two takes evened out to one ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
cutsW = [i for i, w in enumerate(words) if w["w"][-1] in ".!?" or i in (24, 26)]; PH = []; s = 0
for e in cutsW: PH.append((s, e)); s = e + 1
def loud(x):                                        # gated speech level of a phrase
    L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x)]); return float(np.percentile(L, 80))
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); med = np.median(lv)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tmed = np.median(tilt)
pg = np.clip(0.85 * (med - lv), -6, 6); tg = np.clip(0.5 * (tmed - tilt), -2.5, 2.5)
v1 = np.zeros(N); pts = []
for i, (a_, b_) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
# small word rides: weak words up (max 4 dB), very loud ones down (max 2.5 dB)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wm = np.median(wl); wr = np.clip(0.5 * (wm - wl), -2.5, 4.0)
xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
v = st(fades(v1, 0.002, 0.02)); V_T = -16.0
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(v, V_T); v = limiter(v, -6.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_]["e"])]) for a_, b_ in PH])

# ============================ MIX ============================
MARGIN = 9.0; FIRST = 12.0
full = envf([(0, 1), (92, 1), (93, 0), (k - 0.01, 0), (k, 1), (TOTAL, 1)])
mus *= 10 ** (float(os.environ.get("PARTY", 0.0)) / 20)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
bed = (mus + mus2) * 10 ** (-5.0 * duck / 20) + sfx * 10 ** (-2.0 * duck / 20) + amb
bed = circ(lambda z: hp(z, 28), bed); hit = circ(lambda z: hp(z, 28), hit); hit[:, :i0] = 0
IW = [(ns(w["s"]), ns(w["e"])) for w in words]; g = np.zeros(len(words))
def curve_g(g, gap_open):                           # per-word gains (dB) -> a curve; short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; gn = g[(i + 1) % len(g)]
        xs += [w["s"], w["e"]]; ys += [g[i], g[i]]; gap = nx - w["e"]
        if gap_open: r = min(0.003, gap * 0.25); xs += [w["e"] + r, nx - r]; ys += [0, 0]
        elif gap > 0.16: r = min(0.12, gap * 0.4); xs += [w["e"] + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable")
    return 10 ** (np.interp(TIME, xs[o], ys[o], period=N / SR) / 20)
def ratios(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
def ratios150(b): bb, vv = hp(b, 150), hp(v, 150); return np.array([rms(vv[:, p:q]) - rms(bb[:, p:q]) for p, q in IW])
want = np.full(len(words), MARGIN); want[0] = FIRST; want[next(i for i, w in enumerate(words) if w['s'] < F(f_b) < w['e'])] = 8.3   # (the blast may use the whole budget of 'people')
HG = float(os.environ.get("HITG", 0.62))
for _ in range(30):
    B = bed * curve_g(g, False) + HG * hit * curve_g(g, True); d = np.minimum(ratios(B), ratios150(B)) - want
    if (d > -0.05).all(): break
    g = np.minimum(0, g + np.minimum(d, 0) * 1.05)
raw = v + B
CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0
for _ in range(16):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15) < 0.01: break
g_ = 10 ** (gain / 20)

# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmp = os.path.join(HERE, "mix.tmp.wav"); write_wav(tmp, mix); mx, _ = read_wav(tmp)
chk("length 1308800 stereo", mx.shape == (2, N), mx.shape)
chk("loudness -15.0 LUFS", abs(integrated(mx) + 15) <= 0.05, round(integrated(mx), 2))
tpc = lambda x: round(float(true_peak(np.concatenate([x[:, -4800:], x, x[:, :4800]], 1))), 2)
chk("true peak <= -1.5 dBTP", tpc(mx) <= -1.5, tpc(mx))
with tempfile.TemporaryDirectory() as td:
    q = ["ffmpeg", "-loglevel", "error", "-y"]; subprocess.run(q + ["-i", tmp, "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True)
    subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); ax, _ = read_wav(td + "/a.wav")
chk("true peak after AAC 256k <= -1.5", true_peak(ax) <= -1.5, round(float(true_peak(ax)), 2))
rf, r150 = ratios(B), ratios150(B); i = int(np.argmin(rf)); j = int(np.argmin(r150))
chk("voice >= 8 dB over the bed, all words, full band", rf.min() >= 8, f"worst {rf.min():.1f} ({words[i]['w']})"); chk("  same above 150 Hz", r150.min() >= 8, f"worst {r150.min():.1f} ({words[j]['w']})")
chk("first word 'You're' clear (>= 10 dB, level near the median word)", rf[0] >= 10 and rms(v[:, IW[0][0]:IW[0][1]]) > np.median([rms(v[:, p:q]) for p, q in IW]) - 3, f"{rf[0]:.1f} dB, {rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]):+.1f} dB vs median")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99)
h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_: rms(h[:, SR + ns(a_):SR + ns(b_)])
bt_at = lambda f_: rms(hp(mx, 9000)[:, ns(f_) - 48:ns(f_) + 480])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
M_ = (mus + mus2) * g_
for a_, b_ in quiet: L = rms(M_[:, ns(F(a_)):ns(F(b_)) - 5]); chk(f"no music {a_:.0f}-{b_:.0f}", L < -80, f"{L:.0f} dB")
b1 = B[:, :] * g_; K = np.array([rms(b1[:, p:p + ns(0.05)]) for p in range(ns(F(440)), ns(F(757)) - ns(0.05), ns(0.005))]); pk = 440 + (int(np.argmax(K)) * 0.005 + 0.025) * FPS
others = [x for q, x in enumerate(K) if not 505 < 440 + (q * 0.005 + 0.025) * FPS < 520]
chk("the blast is the loudest bed moment 440-757", 509 <= pk <= 517, f"peak at {pk:.1f}: {K.max():.1f} dB, next {max(others):.1f} dB")
lvb = lambda a_, b_: rms(b1[:, ns(F(a_)):ns(F(b_))])
pre_, on_ = max(lvb(x, x + 0.5) for x in np.arange(505, 509, 0.5)), lvb(509, 509.5)
chk("the blast STARTS on 509 (first half frame >= 10 dB over the 4 frames before)", on_ - pre_ >= 10, f"{pre_:.1f} -> {on_:.1f} dB")
bz = np.array([lvb(x, x + 0.5) for x in np.arange(440.5, 444.5, 0.5)]); chk("nothing tonal rings over into 440 (whole bed 440-444)", bz.max() < -42, f"{bz.max():.1f} dB")
pr, dn, rd = (rms(b1[:, ns(F(a_)):ns(F(b_))]) for a_, b_ in ((k, 815), (50, 56), (112, 118))); chk("DOWN is a real drop; the stomp is the loudest party", dn - rd > 10 and pr > dn - 1, f"party gap {dn:.1f}, radio {rd:.1f}, after stomp {pr:.1f} dB")
# --- the tune against well-known ones (intervals in semitones, any key): longest shared run
mel = [m for q in range(14) for _, m, _ in MEL[q]]; iv = np.diff(mel + mel[:8]).tolist()
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64",
    "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60", "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71",
    "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62", "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67",
    "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Macarena-like la-la": "69 69 69 69 69 69 69 69 72 69 72", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60",
    "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62", "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62",
    "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62", "Tetris/Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69",
    "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "Smoke-type riff": "67 70 72 67 70 73 72 67 70 72 70 67", "My Girl riff": "60 62 64 67 69 72"}.items()}
def run(a_, b_): return max((next((q for q in range(min(len(a_) - i, len(b_) - j)) if a_[i + q] != b_[j + q]), min(len(a_) - i, len(b_) - j)) for i in range(len(a_)) for j in range(len(b_))), default=0)
sims = sorted(((run(iv, x), n_) for n_, x in KNOWN.items()), reverse=True)
chk("the tune matches no well-known one (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for t_, nm in sorted(EV): print(f"  f{t_:6.1f}  {nm}")
    print("word margins:", " ".join(f"{w['w']}{x:.0f}" for w, x in zip(words, rf)), "\nbed gains:", np.round(g, 0).astype(int).tolist())
    for a_, b_ in ((0, 92), (50, 56), (92, 118), (118, 153), (160, 215), (215, 256), (256, 330), (330, 409), (409, 440), (440, 477), (477, 509), (509, 517), (517, 589), (589, 617), (617, 657), (657, 698), (698, 757), (758, 771), (772, 818)):
        p, q = ns(F(a_)), ns(F(b_)); f3 = lambda x: f"{rms(x[:, p:q]):6.1f}"; print(f"  {a_:3d}-{b_:3d} voice {f3(v * g_)} bed {f3(b1)} music {f3(M_)} mix {f3(mx)}")
    print("bed per 4 frames:", " ".join(f"{x}:{lvb(x, x + 4):.0f}" for x in range(0, 816, 4)))
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if all(OK): os.replace(tmp, os.path.join(HERE, "mix.wav")); print("ALL PASS -> mix.wav")
else: os.remove(tmp); print("NOT WRITTEN"); sys.exit(1)
