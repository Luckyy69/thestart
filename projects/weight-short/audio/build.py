# Sound for "Breathe It Out" (WeightShort), Bean Stories: 31.667 s (950 frames @ 30 fps), 48 kHz stereo, N = 1520000.
# Adapted from nostril-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: the snores / puffs / gasps / "hm!" / "huh?" / the peak's MMMMPH + PFFFFH raspberry are noise + synth tones,
# never a voice, and no formant 'vox' is used). All melodies are original.
# Cues keyed off /home/user/lookmatch/WEIGHT_BRIEF.md (AUDIO), BEAT / scaleAt / sleepAt / dropAt / labAt / trioAt / paradeAt /
# gymAt in src/videos/weight/story.ts, ../voice/words.json.
# THE CONCEPT: BREATH + A NIGHT-TO-MORNING LULLABY. A soft playful night lullaby (F major: celesta, music box, pizzicato,
# a breathing pad on the 32-frame sleep cycle), a bright morning version after THE TURN (464), a curious lab theme, a
# perky CO2 march, THE PEAK (689: MMMMPH + a huge blown raspberry PFFFFH, cut dead at 751), a peppy gym groove reprise of the
# hook tune. Every hard cut (119, 235, 464, 689, 751) is a per-section buffer with 4 ms ramps; the TUMMY IRIS (495-509) is
# not a cut. The narration gets NO reverb.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, musicbox, pluck, pad, cymbal, brush, brass, timpani, celesta,
                         sub_bass, fm_bell, theremin, kazoo, whistle, snare, synth_lead, bassoon, triangle)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 950
DUR = TOTAL / FPS; N = 1520000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 31.6667) < 1e-3 and TOTAL * SR // FPS == N == 1520000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261205 + 36)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
TIME = np.arange(N) / SR

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 119, 235, 464, 689, 751, 950]
KINDS = ("m", "s", "d", "h", "a")  # music (room), sfx (room), sfx dry, the peak, ambience
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])))) for i in range(len(CUTS) - 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 2.5)  # a grace-note pre-roll just before a cut belongs to the next section
    return max(i for i in range(len(CUTS) - 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    i = sec_of(t)
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    place(B[(i, kind)], pan(x, p) if x.ndim == 1 else x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, name)
def A(x, t, g=1.0, p=0.0, name=None): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def env_t(n, pts):
    t = np.arange(n) / SR; return np.interp(t, [p[0] for p in pts], [p[1] for p in pts])
def pan_sweep(x, p0, p1):
    th = (np.clip(np.linspace(p0, p1, len(x)), -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

# ============================ KIT (own synthesis) ============================
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dg=0.0, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 + dg * i)
    return sh
def bip(f, d=0.07, g=1.0):
    """the generic digital 'bip' of the scale display (own: a soft square-ish beep, rounded)"""
    t = tt(d + 0.03); ph = phase(np.full(len(t), f))
    y = np.sin(ph) + 0.22 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(y * np.interp(t, [0, 0.004, d, d + 0.03], [0, 1, 0.8, 0]) * g, 0.002, 0.01)
def ratchet(d, r, r0=10, r1=30, f=(2300, 2700)):
    n = ns(d); y = np.zeros(n + ns(0.05)); tm = 0.0
    while tm < d:
        u = tm / d; c = modal(0.04, [(float(r.uniform(*f)), 1.0, 0.005), (float(r.uniform(4200, 5200)), 0.5, 0.003), (900, 0.4, 0.006)], r)
        G._place_mono(y, c * (0.5 + 0.5 * u), tm); tm += 1 / (r0 + (r1 - r0) * u ** 1.4)
    return fades(y[:n], 0.001, 0.01)
def floaty(r, d=0.5, m0=72, m1=91):
    """a rising 'floaty' whistle (a balloon drifting up): soft sine glide + breath"""
    n = ns(d); t = np.arange(n) / SR
    f = m2f(m0) * 2 ** ((m1 - m0) / 12 * (t / d) ** 0.7) * (1 + 0.01 * np.sin(TAU * 6 * t))
    y = np.sin(phase(f)) + 0.06 * np.sin(2 * phase(f)) + bp(r.standard_normal(n), 2000, 7000, 1) * 0.04
    return fades(y * np.sin(np.pi * t / d) ** 0.8, 0.005, 0.03)
def synth_yawn(r, d=0.45):
    """a synth yawn-swoop (no voice): a theremin glide up and down + an airy breath"""
    th = theremin([(0, 60), (d * 0.35, 69), (d * 0.7, 63), (d, 56)], d, 0.7, r, 5.0, 20, 0.08, 0.12)
    n = len(th); t = np.arange(n) / SR
    air = bp(r.standard_normal(n), 500, 3000, 1) * np.sin(np.pi * np.clip(t / d, 0, 1)) * 0.25
    return fades(nrm(th) + air, 0.01, 0.05)
def boop2(f1, f2, d1=0.07, d2=0.11, gap=0.02):
    """a satisfied two-note 'hm!' boop (sine blips, not a voice)"""
    return add(blip(f1, f1 * 1.02, d1, 1.0, 0, 0.15), at(blip(f2 * 0.96, f2, d2, 1.0, 0, 0.15), d1 + gap))
def breath_puff(r, d=0.5, lo=500, hi=2600, out=True):
    """a soft 'hhhh' breath puff / inhale (filtered noise only)"""
    n = ns(d); t = np.arange(n) / SR
    e = np.interp(t, [0, d * (0.18 if out else 0.7), d], [0, 1, 0]) ** 1.3
    y = bp(colored(n, r, 0.6), lo, hi, 1); y = peq(y, 1200 if out else 1800, 5, 1.5)
    return fades(y * e, 0.005, 0.03)
def soft_snore(r, d=0.55):
    """a soft sleepy snore on the inhale: low noise fluttered at ~32 Hz (soft-palate), from noise only"""
    n = ns(d); t = np.arange(n) / SR
    fl = (0.5 + 0.5 * np.sin(phase(32 * (1 + 0.1 * smooth_noise(n, r, 5))))) ** 2.5
    y = bp(colored(n, r, 1.0), 120, 900, 1) * fl
    y = peq(y, 380, 6, 2) + bp(r.standard_normal(n), 700, 2500, 1) * 0.15
    return fades(y * np.interp(t, [0, d * 0.3, d * 0.8, d], [0, 1, 0.8, 0]), 0.01, 0.04)
def drop_plip(m, r, g=1.0):
    """a cute pitched droplet 'plip' note: a quick upward glide into the note + a wet tick"""
    f = m2f(m); d = 0.16; t = tt(d)
    fr = f * (1 - 0.35 * np.exp(-t / 0.012)); y = np.sin(phase(fr)) * np.exp(-t / 0.05) * (1 - np.exp(-t / 0.002))
    y += 0.15 * np.sin(2 * phase(fr)) * np.exp(-t / 0.02)
    y[:ns(0.004)] += hp(r.standard_normal(ns(0.004)), 3000) * 0.15
    return fades(y * g, 0.0005, 0.02)
def jar_fill(d, r):
    """the jar filling: a bottle-fill resonance gliding up (narrow noise band) + bubbles"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: 300 * (6.0 ** np.clip(T / d, 0, 1))
    nz = colored(n, r, 0.3)
    y = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.12) ** 2), 1024, 256)[:n]
    y = nrm(y) * (0.8 + 0.2 * smooth_noise(n, r, 8)) + 0.4 * nrm(G.bubbles(d, r, 40, 400, 2200, (0.004, 0.015), rise=(6, 18)))
    return fades(y * np.interp(t, [0, 0.3, d - 0.2, d], [0, 1, 1, 0]), 0.02, 0.05)
def curtain_swoosh(r, d=0.32):
    """a big cloth curtain SWISH: a wide whoosh + cloth flutter + a little rattle of rings on the rail"""
    w = nrm(G.whoosh(d, r, d * 0.4, 400, 4200, 0.9, d * 0.3, 0.45))
    n = len(w); t = np.arange(n) / SR
    cl = bp(r.standard_normal(n), 300, 3000, 1) * (0.5 + 0.5 * np.sin(TAU * 22 * t)) ** 3 * np.sin(np.pi * np.clip(t / d, 0, 1))
    rings = G.rattle(d * 0.6, r, 50, np.linspace(1, 0.2, ns(d * 0.6)), heavy=False)
    return fades(add(w, 0.35 * nrm(cl), 0.18 * nrm(rings)), 0.003, 0.05)
def sun_shine(r, d=1.6):
    """the bright sun 'shine': a rising glassy shimmer (detuned high partials) + a glock gliss up"""
    n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    for k, f in enumerate((1568, 2093, 2637, 3136, 4186)):
        y += np.sin(phase(f * (1 + 0.003 * np.sin(TAU * (5 + k) * t)))) * (0.6 ** k + 0.2)
    y *= np.interp(t, [0, 0.35, 0.8, d], [0, 1, 0.6, 0]) * (0.8 + 0.2 * np.sin(TAU * 9 * t))
    gl = np.zeros(n)
    for j, m in enumerate((77, 81, 84, 88, 91, 96)): G._place_mono(gl, glock(m2f(m), 0.6, r, 0.9), 0.045 * j)
    air = hp(colored(n, r, 0.2), 5000) * np.interp(t, [0, 0.3, d], [0, 0.25, 0])
    return fades(nrm(y) * 0.6 + nrm(gl) * 0.7 + air, 0.01, 0.1)
def hair_dryer(d, r):
    """the HAIR DRYER: a motor whine (harmonic buzz + a fan whine) + a broad hot-air roar; spin-up / spin-down"""
    n = ns(d); t = np.arange(n) / SR
    sp = np.interp(t, [0, 0.15, d - 0.2, d], [0.3, 1.0, 1.0, 0.4])
    fm = 165 * sp * (1 + 0.003 * smooth_noise(n, r, 4)); ph = phase(fm)
    mot = sum(np.sin(k * ph + 0.4 * k) / k for k in range(1, 12)) * 0.25 + 0.3 * np.sin(phase(fm * 14.5))
    air = bp(colored(n, r, 0.25), 300, 9000, 1) * (0.85 + 0.15 * smooth_noise(n, r, 12))
    y = nrm(air) + 0.35 * nrm(bp(mot, 150, 6000, 1))
    return fades(y * np.interp(t, [0, 0.12, d - 0.15, d], [0, 1, 1, 0]), 0.01, 0.05)
def nope_thunk(r):
    """the NOPE stamp: a heavy rubber-stamp THUNK + a low thud"""
    y = add(nrm(G.stamp(r)), 0.8 * nrm(thump(r, 130, 45, 1.0, 0.5, 0.12)), 0.25 * nrm(G.knock(r, 1.0)))
    return fades(np.tanh(1.5 * nrm(y)), 0.0004, 0.06)
def flame(d, r):
    """a little campfire: flutter + crackles"""
    n = ns(d); t = np.arange(n) / SR
    fl = lp(colored(n, r, 1.2), 500, 2) * (0.6 + 0.4 * smooth_noise(n, r, 2.0))
    cr = G.crackle(r, d, 22, (1200, 6000), None, 0.5)[:n]
    return fades((nrm(fl) * 0.5 + nrm(cr)) * np.interp(t, [0, 0.25, d - 0.3, d], [0, 1, 1, 0]), 0.02, 0.1)
def big_inhale(r, d=0.4, peak=0.36):
    out = np.zeros((2, ns(d)))
    for c in range(2): out[c] = nrm(G.whoosh(d, r, peak, 220, 3400, 0.95, 0.04, 0.5))[:out.shape[1]]
    t = np.arange(out.shape[1]) / SR
    sub = np.sin(phase(np.interp(t, [0, peak, d], [55, 85, 70]))) * np.interp(t, [0, peak, d], [0, 1, 0]) ** 2
    return fades(out + 0.25 * sub[None, :], 0.01, 0.03)
def poof(r):
    """the POOF: a soft round cloud 'phomp' (low round bloop + an airy puff + a little fizz)"""
    y = add(nrm(G.powder_puff(r)) * 0.8, nrm(G.bloop(180, 90, 0.4, 1.0, 0.12, 0.2)), 0.25 * nrm(G.chem_fizz(r, 0.6)))
    return fades(y, 0.0005, 0.08)
def mmmph(r, d=0.32):
    """THE PEAK cheek-puff 'MMMMPH': a rubbery, closed-lip strained buzz (synth pulse through a muffled resonance) rising + wobbling"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, d * 0.7, d], [120, 165, 185]) * (1 + 0.05 * np.sin(TAU * 13 * t) * t / d)
    ph = phase(f); y = sum(np.sin(k * ph + 0.2 * k) / k ** 0.8 for k in range(1, 25))
    y = peq(lp(y, 900, 2), 260, 9, 2.5)
    y = np.tanh(2.0 * nrm(y)) + 0.3 * nrm(G.balloon_stretch(d, r))[:n]
    return fades(y * np.interp(t, [0, 0.03, d - 0.02, d], [0, 1, 1, 0.9]), 0.002, 0.01)
def raspberry(d, r):
    """THE BLOW: a huge comic blown 'PFFFFFFHHH' raspberry: a lip-buzz flutter (noise + a fat buzzy tone gated at ~30-40 Hz) on
    top of a wide roaring air blast whose band sweeps up then down; stereo, panned toward screen-right"""
    n = ns(d); t = np.arange(n) / SR
    fb = np.interp(t, [0, 0.3, d * 0.6, d], [26, 34, 38, 30]) * (1 + 0.15 * smooth_noise(n, r, 4))
    flut = (0.5 + 0.5 * np.sin(phase(fb))) ** 3
    tone_f = np.interp(t, [0, 0.4, d], [95, 120, 85]) * (1 + 0.04 * smooth_noise(n, r, 10)); ph = phase(tone_f)
    tone = np.tanh(3 * np.sin(ph)) + 0.4 * np.tanh(2 * np.sin(2 * ph))
    buzz = peq(bp(tone, 120, 4000, 1), 700, 6, 1.0) * flut
    fcp = lambda T: np.interp(T, [0, 0.25, d * 0.55, d], [600, 1500, 2600, 1300])
    out = np.zeros((2, n))
    for c in range(2):
        nz = colored(n, r, 0.4)
        air = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fcp(T)[None, :]) / 1.2) ** 2), 1024, 256)[:n]
        lip = bp(r.standard_normal(n), 300, 3500, 1) * flut
        out[c] = nrm(air) * 0.75 + nrm(lip) * 0.55 + nrm(buzz) * 0.6
    e = np.interp(t, [0, 0.03, 0.2, d * 0.75, d], [0, 1.0, 0.95, 0.85, 0.7])
    out *= e[None, :]
    out[0] *= 0.6  # toward screen-right
    return fades(out / np.abs(out).max(), 0.002, 0.004)
def squeak_bye(r, m=88):
    """tiny two-note 'bye-bye' squeak (a high synth chirp pair, no voice)"""
    a = G.squeak(r, m2f(m), m2f(m + 2), 0.08, 1.0, 37); b = G.squeak(r, m2f(m - 3), m2f(m - 5), 0.11, 1.0, 37)
    return fades(add(a, at(b, 0.11)), 0.002, 0.02)
def gasp(r, d=0.22):
    """a quick panting inhale gasp (noise only, rising band)"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: 900 + 1600 * np.clip(T / d, 0, 1)
    y = shape(r.standard_normal(n), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.6) ** 2), 512, 128)[:n]
    return fades(y * np.interp(t, [0, d * 0.75, d], [0, 1, 0]), 0.004, 0.02)
def treadmill(d, r, stop_at=None, stop_d=0.27):
    """the treadmill: a motor hum + a belt hiss; winds down (pitch + level) from stop_at"""
    n = ns(d); t = np.arange(n) / SR
    sp = np.ones(n) if stop_at is None else np.interp(t, [0, stop_at, stop_at + stop_d, d], [1, 1, 0.15, 0.1])
    fm = 118 * sp * (1 + 0.003 * smooth_noise(n, r, 3)); ph = phase(fm)
    mot = sum(np.sin(k * ph + k) / k ** 1.2 for k in range(1, 10)) + 0.2 * np.sin(phase(fm * 9.3))
    belt = bp(colored(n, r, 0.8), 200, 3000, 1) * (0.8 + 0.2 * np.sin(phase(fm / 16)))
    lv = sp ** 1.5
    return fades((nrm(mot) * 0.6 + nrm(belt) * 0.5) * lv * np.clip(t / 0.08, 0, 1), 0.01, 0.06)
def banner_frrrup(r, d=0.55):
    """a cloth banner UNROLLING 'frrrrrup': an accelerating cloth flutter + a soft roll thump"""
    n = ns(d); t = np.arange(n) / SR
    rate = np.interp(t, [0, d], [14, 34])
    fl = (0.5 + 0.5 * np.sin(phase(rate))) ** 4
    y = bp(colored(n, r, 0.3), 400, 5000, 1) * fl * np.interp(t, [0, 0.05, d - 0.08, d], [0, 1, 1, 0.3])
    return fades(add(nrm(y), at(0.6 * nrm(G.flump(r)), d - 0.05)), 0.003, 0.05)
def wheeze_heh(r, d=0.5):
    """a wheezy thumbs-up 'heh': two little squeaky wheeze whistles + breath (no voice)"""
    out = np.zeros(ns(d + 0.1))
    for k, (t0, f0) in enumerate(((0.0, 1500), (0.19, 1400))):
        dd = 0.15; m = ns(dd); tl = np.arange(m) / SR
        f = f0 * (1 + 0.15 * np.sin(np.pi * tl / dd)) * (1 + 0.02 * np.sin(TAU * 11 * tl))
        y = np.sin(phase(f)) * np.sin(np.pi * tl / dd) ** 1.2 * 0.5 + bp(r.standard_normal(m), 1000, 5000, 1) * np.sin(np.pi * tl / dd) * 0.5
        G._place_mono(out, y, t0)
    return fades(out, 0.003, 0.03)

# ============================ MUSIC ============================
BT = 16 / FPS  # one beat = 16 frames (112.5 bpm); the sleep breath = 2 beats (32 frames)
# THE HOOK TUNE: F major, a soft playful lullaby (original)
HPROG = [(41, [60, 65, 69]), (36, [58, 64, 67]), (46, [58, 62, 65]), (43, [58, 62, 65])]
HMEL = [[(0, 72), (1, 69), (1.5, 70), (2, 72), (3, 77)],
        [(0, 76), (1, 72), (2, 74), (2.5, 72), (3, 70)],
        [(0, 69), (1, 70), (1.5, 72), (2, 74), (3, 67)],
        [(0, 69), (1, 65), (2, 67), (3, 72)]]
def lullaby(t0, t1, vol=1.0, bar0=0, mel=True, slow=1.0, box=True):
    bt = BT * slow; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = HPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb) + 0.05, 0.45, r_(), 0.3, 0.5, 1000, 6), tb, 0.07 * vol)
        for b_, off in ((0, 0), (2, 7)):
            if tb + b_ * bt < t1: M(pluck(m2f(bm + off), 0.6, r_(), 0.6, 0.25, 0.2), tb + b_ * bt, 0.20 * vol, -0.15)
        for b_ in (1, 3):
            if tb + b_ * bt < t1:
                for j, m in enumerate(ch): M(pluck(m2f(m + 12), 0.35, r_(), 0.35, 0.5, 0.15), tb + b_ * bt + 0.012 * j, 0.04 * vol, 0.3)
        if mel:
            for b_, m in HMEL[(k + bar0) % 4]:
                if tb + b_ * bt < t1:
                    M(celesta(m2f(m + 12), 0.6, r_(), 0.9), tb + b_ * bt, 0.12 * vol, 0.1)
                    if box: M(musicbox(m2f(m + 12), 0.5, r_(), 1.2), tb + b_ * bt + 0.004, 0.06 * vol, -0.1)
        k += 1
# A HOOK + B TONIGHT (0-119): the night lullaby
lullaby(0.0, F(119), 1.0)
ev(0, "MUSIC: A/B the night lullaby, F major (celesta + music-box tune, pizzicato, soft pad) 112.5 bpm (0-119)")
# C TOMORROW (119-235): a cool dawn pad, drops out for 'Gone.' (silence 158-186), then a tiptoe search figure
dn = pad([m2f(m) for m in (50, 57, 64, 65, 69)], F(160) - F(121), 0.4, r_(), 0.5, 0.12, 900, 6)
M(dn, F(121), 0.08)
for j, m in enumerate((81, 77, 74)): M(musicbox(m2f(m), 0.4, r_(), 1.0), F(124) + 0.5 * j, 0.05, 0.2)
ev(F(121), "MUSIC: C dawn: a cool D-minor add9 pad + three music-box notes (121-160), then SILENCE under 'Gone.' (160-186)")
TIP = [(0, 53), (0.5, 57), (1, 60), (1.5, 57), (2, 55), (2.5, 58), (3, 62), (3.5, 58)]
for rep in range(2):
    for b_, m in TIP:
        tq = F(188) + (rep * 4 + b_) * BT
        if tq < F(233): M(pluck(m2f(m), 0.5, r_(), 0.25, 0.4, 0.2), tq, 0.10, -0.2 + 0.1 * (b_ % 2))
M(pad([m2f(m) for m in (53, 60, 65, 67)], F(235) - F(188), 0.3, r_(), 0.4, 0.2, 800, 6), F(188), 0.05)
ev(F(188), "MUSIC: ... a sneaky tiptoe pizzicato search figure (188-235)")
# D-F THE SLEEP (235-464): the breathing pad (in-out on the 32-frame cycle from 236) + a slow music-box lullaby
n_sl = ns(F(464) - F(235)); tsl = np.arange(n_sl) / SR
breath_env = 0.55 + 0.45 * np.sin(np.pi * np.clip((((tsl * FPS + 235 - 236) % 32) / 32), 0, 1)) ** 2
bp_pad = np.zeros((2, n_sl)); _p = st(pad([m2f(m) for m in (41, 53, 60, 64, 69)], F(464) - F(235), 0.45, r_(), 0.6, 0.6, 800, 7))[:, :n_sl]
bp_pad[:, :_p.shape[1]] = _p; bp_pad *= breath_env[None, :]
bn = bp(colored(n_sl, r_(), 0.8), 300, 2400, 1); bn = nrm(bn) * breath_env ** 3 * 0.12 * np.abs(bp_pad).max()
M(bp_pad + widen(bn, r_(), 13, 0.8), F(235), 0.10)
ev(F(235), "MUSIC: D the BREATHING pad (F maj9 + filtered air, swelling in-out on the 32-frame sleep cycle from 236) (235-464)")
lullaby(F(268), F(395), 0.7, bar0=2)
ev(F(268), "MUSIC: ... the lullaby returns softly under the conga (268-395)")
# THE TIME-LAPSE (395-440): an accelerating music-box arpeggio into the jar DING
arp = [65, 69, 72, 77, 81, 84, 77, 72]; tq = F(395); k = 0
while tq < F(436):
    u = (tq - F(395)) / (F(437) - F(395))
    M(musicbox(m2f(arp[k % 8] + 12 * (u > 0.6)), 0.45, r_(), 0.6), tq, 0.06 * (0.7 + 0.5 * u), -0.4 + 0.8 * ((k % 4) / 3))
    tq += BT / 2 / (1 + 4.0 * u ** 1.3); k += 1
M(pad([m2f(m) for m in (53, 60, 65, 69, 72, 77)], F(464) - F(437), 0.5, r_(), 0.05, 0.4, 1200, 7), F(437), 0.10)
ev(F(395), "MUSIC: E the time-lapse: an accelerating music-box arpeggio (395-437) -> a warm F chord on 'up' (437-464)")
# G THE TURN (464): a beat of quiet, then a bright morning chord blooming with the light (468-486) + the morning tune
fin_m = [53, 60, 65, 69, 72, 76, 79]
M(pad([m2f(m) for m in fin_m], F(509) - F(468), 0.6, r_(), 0.35, 0.3, 2400, 8), F(468), 0.16)
for j, m in enumerate(fin_m[1:]): M(G.harp(m2f(m), 0.6, r_(), 1.6), F(468) + 0.04 * j, 0.10, -0.4 + 0.15 * j)
ev(F(468), "MUSIC: G the TURN: a bright morning F maj9 chord blooming with the light + a harp sweep (468-486)")
MMEL = [(0, 77), (0.5, 76), (1, 77), (1.5, 81), (2, 84), (3, 81), (4, 79), (4.5, 77), (5, 76), (6, 72)]
for b_, m in MMEL:
    tq = F(478) + b_ * BT * 0.5
    if tq < F(505): M(glock(m2f(m + 12), 0.55, r_(), 0.9), tq, 0.09, 0.15); M(pluck(m2f(m), 0.5, r_(), 0.5, 0.7, 0.15), tq, 0.06, -0.15)
for b_ in range(0, 8):
    tq = F(478) + b_ * BT * 0.5
    if tq < F(505): M(G.hat(r_(), 0.25, 0.05, 0.01), tq, 0.05, 0.3)
ev(F(478), "MUSIC: ... a bright morning version of the hook (glock + bright pizzicato, a light shaker) (478-505)")
# H THE FAT LAB (505-628): a curious lab theme (vibes + soft arps + a sneaky bassoon), E minor
LPROG = [(40, [55, 59, 62, 66]), (36, [55, 59, 64, 67]), (45, [55, 60, 64, 67]), (47, [54, 57, 59, 63])]
LMEL = [[(0, 64), (0.5, 67), (1, 71), (2, 70), (2.5, 71)], [(0, 72), (1, 71), (1.5, 67), (2, 64)],
        [(0, 69), (0.5, 72), (1, 76), (2, 74), (3, 72)], [(0, 71), (1, 66), (2, 63), (3, 59)]]
def lab(t0, t1, vol=1.0, bar0=0):
    bar = 4 * BT; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = LPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb) + 0.1, 0.4, r_(), 0.3, 0.4, 1500, 8), tb, 0.06 * vol)
        for b_ in (0, 2.5):
            if tb + b_ * BT < t1: M(sub_bass(m2f(bm), 0.4, 0.8), tb + b_ * BT, 0.15 * vol)
        for j, m in enumerate(ch): M(vibes(m2f(m + 12), 0.45, r_(), 1.5), tb + j * 0.025, 0.04 * vol, -0.2 + 0.13 * j)
        for j in range(8):
            tq = tb + j * BT / 2
            if tq < t1: M(fm_bell(m2f(ch[(j * 3) % 4] + 12 * (j % 2)), 0.4, 0.5, 3.0, 1.2, 0.05, 0.2, r_()), tq, 0.03 * vol, -0.5 + (j % 4) / 3)
        for b_, m in LMEL[(k + bar0) % 4]:
            if tb + b_ * BT < t1: M(bassoon(m2f(m - 12), 0.22, 0.6, r_()), tb + b_ * BT, 0.10 * vol, 0.05)
        k += 1
lab(F(505), F(628), 1.0)
ev(F(505), "MUSIC: H the FAT LAB: a curious lab theme, E minor (vibes, FM-bell arps, a sneaky staccato bassoon, soft sub) (505-628)")
# the inhale riser (628-641) then a perky CO2 march (643-689), G major
rz = pad([m2f(m) for m in (55, 62, 67, 71)], F(641) - F(628), 0.5, r_(), 0.35, 0.02, 2500, 12)
rz = st(rz); rz = fades(rz * np.linspace(0.2, 1, rz.shape[1])[None, :], 0.01, 0.01)
M(rz, F(628), 0.08)
MPROG = [(43, [59, 62, 67]), (38, [57, 62, 66]), (43, [59, 62, 67]), (38, [57, 60, 66])]
MMR = [(0, 79), (0.5, 79), (1, 83), (1.5, 81), (2, 79), (3, 74), (4, 76), (4.5, 78), (5, 79), (5.5, 81), (6, 83), (7, 86)]
BTm = 12 / FPS  # the march: one step = 6 frames, beat = 12 frames
for k in range(8):
    tb = F(643) + k * BTm; bm, ch = MPROG[(k // 2) % 4]
    if tb >= F(689): break
    M(brass(m2f(bm - 12 + (7 if k % 2 else 0)), 0.18, 0.6, r_(), "tuba", rel=0.06), tb, 0.16, -0.1)
    for j, m in enumerate(ch): M(pluck(m2f(m), 0.4, r_(), 0.2, 0.8, 0.1), tb + BTm / 2 + 0.01 * j, 0.05, 0.3)
    M(snare(0.25, r_(), 0.15), tb + BTm / 2, 0.05, 0.2)
for b_, m in MMR:
    tq = F(643) + b_ * BTm / 2
    if tq < F(688): M(glock(m2f(m), 0.5, r_(), 0.5), tq, 0.07, 0.25)
ev(F(628), "MUSIC: an inhale riser (628-641) -> a perky little CO2 march, G major (tuba, snare, glock) (643-689)")
# K THE GYM (751-846): a peppy groove reprise of the hook tune, F major (kick, clap, hats, bass, lead), then a light tail
def groove(t0, t1, vol=1.0):
    bar = 4 * BT; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = HPROG[k % 4]
        for b_ in range(4):
            tq = tb + b_ * BT
            if tq < t1: M(G.bassdrum(r_(), 1.0), tq, 0.22 * vol)
            if b_ % 2 == 1 and tq < t1: M(add(snare(0.5, r_(), 0.2, 1.3), 0.5 * hp(G.flap(r_(), 0.1, 1.0, 1200, 6000), 900)), tq, 0.10 * vol, 0.1)
        for j in range(8):
            tq = tb + j * BT / 2
            if tq < t1: M(G.hat(r_(), 0.3 if j % 2 else 0.18, 0.05, 0.012), tq, 0.08 * vol, 0.35)
        for b_, off in ((0, 0), (0.5, 12), (1.5, 0), (2, 7), (2.5, 12), (3.5, 7)):
            if tb + b_ * BT < t1: M(sub_bass(m2f(bm + off - 12), 0.14, 0.8), tb + b_ * BT, 0.20 * vol)
        for b_ in (0.5, 1.5, 2.5, 3.5):
            if tb + b_ * BT < t1:
                for j, m in enumerate(ch): M(pluck(m2f(m + 12), 0.4, r_(), 0.18, 0.9, 0.12), tb + b_ * BT + 0.006 * j, 0.035 * vol, -0.3)
        for b_, m in HMEL[k % 4]:
            if tb + b_ * BT < t1: M(synth_lead(m2f(m + 12), 0.22, 0.55, r_(), 3200, 0.008, 0.08, 6, 0), tb + b_ * BT, 0.07 * vol, 0.05)
        k += 1
groove(F(751), F(846), 1.0)
ev(F(751), "MUSIC: K the GYM: a peppy groove reprise of the hook tune, F major (kick, clap, hats, bouncy bass, synth lead) (751-846)")
M(brass(m2f(65), 0.12, 0.8, r_(), "stab", rel=0.05), F(808), 0.06, -0.2)
M(brass(m2f(69), 0.12, 0.8, r_(), "stab", rel=0.05), F(808) + 0.13, 0.06, 0)
M(brass(m2f(72), 0.40, 0.85, r_(), "stab", rel=0.15), F(808) + 0.26, 0.08, 0.2)
ev(F(808), "MUSIC: ... a little 3-note brass fanfare for the banner (808-822)")
for b_, m in [(0, 77), (1, 76), (2, 72), (3, 74)]:
    M(celesta(m2f(m + 12), 0.5, r_(), 1.0), F(858) + b_ * BT, 0.07, 0.15)
M(pad([m2f(m) for m in (53, 60, 65, 69)], F(892) - F(852), 0.35, r_(), 0.4, 0.3, 1200, 6), F(852), 0.06)
ev(F(852), "MUSIC: ... the drums stop with the treadmill: a light celesta tail of the hook (852-890)")
fin = [41, 53, 60, 65, 67, 69, 72, 77]
M(pad([m2f(m) for m in fin], F(940) - F(890), 0.55, r_(), 0.2, 0.25, 1500, 7), F(890), 0.13)
for j, m in enumerate(fin[1:]): M(pluck(m2f(m), 0.55, r_(), 1.4, 0.4, 0.13), F(890) + 0.035 * j, 0.05, -0.3 + 0.1 * j)
M(celesta(m2f(89), 0.45, r_(), 1.3), F(893), 0.06, 0.3)
ev(F(890), "MUSIC: a warm final chord, Fadd9 (890-947, tails faded by 947)")

# ============================ SFX ============================
# A HOOK (0-76)
S(sparkle([84, 88, 91, 96], 0.04, -0.1, 0.12, 0.6, 0.1), F(9), 0.20, 0.2, "the MORNING bubble: a sparkle (9) ...")
S(floaty(r_(), F(16), 72, 91), F(10), 0.12, 0.3, "... + a rising 'floaty' whistle as tiny BEAN floats up (10-26)")
S(G.flap(r_(), 0.12, 1.0, 600, 3500), F(36), 0.08, 0.3, "the thumb at the bed: a soft pyjama 'fwp' (36)")
S(synth_yawn(r_(), F(66) - F(52)), F(52), 0.16, 0.0, "a big yawn swoop (52-66; theremin glide + breath, no voice)")
# B TONIGHT (76-119)
S(add(blip(400, 900, 0.1, 1.0, 0, 0.2), at(bip(1320, 0.06), 0.11)), F(78), 0.15, -0.35, "the display wakes: a soft power-up 'vwip-bip' (78-84)")
S(ratchet(F(95) - F(84), r_(), 18, 34), F(84), 0.12, -0.35, "the rolling digits: a soft odometer ratchet (84-95)")
S(add(bip(1760, 0.09), G.ding(r_(), m2f(93), 1.0, 1.2)), F(95), 0.20, -0.35, "a bright 'ding' as 70.0 LANDS (95)")
S(boop2(m2f(72), m2f(79)), F(97), 0.10, 0.0, "a satisfied 'hm!' two-note boop on the nod (97)")
# C TOMORROW (119-235)
S(breath_puff(r_(), 0.7, 300, 1800), F(119), 0.06, 0.0, "HARD CUT dawn: a blue hush (119)")
S(bip(1320, 0.07), F(121), 0.10, -0.35, "the display lights: 'bip' 70.0 (121)")
for k, fr_ in enumerate((136, 139, 142, 145, 148)):
    S(bip(1568 * 2 ** (-k / 12), 0.05), F(fr_), 0.13, -0.35, "the COUNTDOWN: a 'bip' per tick, slightly descending (136-148)" if k == 0 else None)
S(add(nrm(G.boing(r_(), 140, 0.7)), at(0.6 * nrm(glock(m2f(96), 0.7, r_(), 0.7)), 0.09)), F(151), 0.22, -0.3, "a big comic 'BOING-dink' on 69.5 (151-152)")
S(G.boink(r_(), 620, 1.0), F(154), 0.14, -0.2, "the eye-pop '!' (154)")
S(add(G.woodblock(r_(), 1900, 1.0, 0.08), 0.5 * glock(m2f(100), 0.5, r_(), 0.3)), F(160), 0.10, -0.1, "the runner's salute 'tip' (160)")
S(G.bloop(420, 150, 0.45, 1.0, 0.16, 0.25), F(162), 0.16, 0.0, "a sad little 'bloop' on 'Gone.' (162)")
fs = G.scurry(F(186) - F(165), r_(), 20, (1700, 2900))
S(pan_sweep(nrm(fs), -0.1, 1.0), F(165), 0.13, 0, "the runaway digits' tiny-feet patter, running off right (165-186) ...")
S(pan_sweep(nrm(G.whoosh(0.3, r_(), 0.08, 3000, 900, 0.6, 0.12, 0.3)), 0.3, 1.0), F(180), 0.10, 0, "... + a zip-off whoosh (180)")
S(G.switch_click(r_()), F(190), 0.16, 0.2, "the FLASHLIGHT click (190)")
rum = np.zeros(ns(0.55))
for k in range(6): G._place_mono(rum, G.flap(r_(), 0.1, 0.6 + 0.4 * (k % 2), 500, 4000), 0.09 * k)
S(rum, F(196), 0.08, 0.15, "a rummaging under-bed shuffle (196-212) ...")
S(G.flump(r_()), F(207), 0.12, 0.15, "... + a sock 'flop' (207)")
S(kazoo([(0, 62), (0.13, 62), (0.2, 58), (0.45, 64)], 0.48, 0.45, r_(), 5.5), F(213), 0.07, 0.0, "a baffled two-note 'huh?' (213; a soft kazoo, not a voice)")
# D-F THE SLEEP (235-464): breath puffs on the 32-frame cycle (in 0-0.5 = a soft snore, OUT 0.5-1 = a 'hhhh' puff)
for c in range(8):
    fi, fo = 236 + 32 * c, 252 + 32 * c
    if fi < 395: S(soft_snore(r_(), F(14)), F(fi), 0.06, 0.45, "soft SNORES on each inhale (noise flutter, no voice) (236-395)" if c == 0 else None)
    if fo < 395: S(breath_puff(r_(), F(16)), F(fo), 0.09, 0.4, "soft 'hhhh' EXHALE puffs on the out-breath (252-395)" if c == 0 else None)
def cclock(f): return f if f < 395 else (395 + 3.2 * (f - 395) if f < 437 else 395 + 3.2 * 42 + (f - 437))
def cinv(c): return c if c < 395 else (395 + (c - 395) / 3.2 if c < 395 + 3.2 * 42 else 437 + c - 395 - 3.2 * 42)
born = [284 + 32 * (i // 3) + 4 * (i % 3) for i in range(12)] + [360 + 4 * i for i in range(4)]
PENT = [77, 79, 81, 84, 86, 84, 81, 79]
# conga plips on the step pairs (every 6 conga-clock frames while drops walk), speeding up 3.2x in the time-lapse
c0 = cclock(284); kk = 0; first = True
while True:
    fr_ = cinv(c0 + 6 * kk)
    if fr_ >= 437: break
    nact = sum(1 for b in born if b <= fr_ and cclock(fr_) - cclock(b) < 66)
    if nact:
        S(drop_plip(PENT[kk % 8] + (12 if fr_ > 400 else 0), r_()), F(fr_), 0.05 + 0.006 * min(nact, 6), 0.4 - 0.5 * ((kk % 6) / 5),
          "the CONGA: cute droplet 'plip' notes on the step pairs (284-437, speeding up in the time-lapse)" if first else None); first = False
    kk += 1
for g in range(4):
    fr_ = cinv(cclock(born[3 * g]) + 30)
    S(G.slide_whistle(r_(), [(0, 1500), (0.3, 700), (0.4, 650)], 0.42), F(fr_), 0.08, 0.1, "a slide-whistle 'wheee' down the drape per group" if g == 0 else None)
for i, b in enumerate(born):
    fr_ = cinv(cclock(b) + 66)
    if fr_ < 437: S(add(drop_plip(PENT[i % 5] + 12, r_()), at(0.4 * G.drip(r_(), 1100), 0.02)), F(fr_), 0.08, -0.1, "'plink' drops into the JAR" if i == 0 else None)
for k, fr_ in enumerate((349, 353, 357)): S(G.squeak(r_(), 1100 + 120 * k, 1700 + 120 * k, 0.09, 1.0, 40), F(fr_), 0.07, 0.35, "the sweat drops' tiny 'hup!' hops (349-357; synth squeaks)" if k == 0 else None)
# THE TIME-LAPSE (395-440)
S(G.whirr(F(437) - F(395), r_(), 180, 900), F(395), 0.10, 0.0, "THE TIME-LAPSE: a fast-forward whirr (395-437)")
S(ratchet(F(437) - F(395), r_(), 4, 40, (2600, 3200)), F(395), 0.11, 0.55, "... the alarm clock ticks accelerating into a blur (395-437)")
mw = G.whoosh(F(440) - F(395), r_(), F(25), 250, 1800, 1.0, F(12), 0.4)
S(pan_sweep(nrm(mw), -0.7, 0.7), F(395), 0.10, 0, "... a slow moon time-lapse WHOOSH arcing left to right (395-440)")
S(jar_fill(F(437) - F(399), r_()), F(399), 0.10, -0.1, "... the JAR FILLING: a rising bottle-fill glug + bubbles (399-437)")
S(G.ding(r_(), m2f(91), 1.0, 1.6), F(437), 0.20, -0.1, "the jar 'DING!' on 'up' (437) ...")
S(sparkle([91, 96, 98, 103], 0.05, -0.3, 0.15, 0.6), F(438), 0.12, 0, "... + a sparkle (438)")
# G THE TURN (464-509)
S(curtain_swoosh(r_()), F(466), 0.30, -0.6, "HARD CUT the turn: a beat of quiet, then two big curtain SWOOSHES (466 left, 469 right)")
S(curtain_swoosh(r_()), F(469), 0.28, 0.6)
S(sun_shine(r_()), F(468), 0.20, 0.0, "the bright SUN 'shine': a glassy shimmer + a glock gliss up with the light (468-486)")
S(kazoo([(0, 67), (0.12, 67), (0.18, 64), (0.24, 64), (0.3, 69), (0.42, 69)], 0.44, 0.4, r_(), 5.5), F(477), 0.06, 0.1, "a sly lean 'hmm-hmm' (477; a soft kazoo)")
for k, fr_ in enumerate((489, 495)): S(thump(r_(), 200, 110, 1.0, 0.15, 0.03), F(fr_), 0.10, 0.0, "a 'pat pat' on the tummy (489, 495)" if k == 0 else None)
S(G.whoosh(F(16), r_(), F(10), 260, 2800, 0.9, F(5), 0.35), F(495), 0.22, 0, "THE TUMMY IRIS: a soft 'fwoomp' (495-511) ...")
S(sparkle([79, 83, 86, 91, 95, 98], 0.07, -0.5, 0.2, 0.4, 0.1), F(497), 0.12, 0, "... + a rising shimmer carrying across 509")
# H THE FAT LAB (509-628)
S(add(blip(m2f(76), m2f(77), 0.08, 1.0, 0, 0.2), at(blip(m2f(81), m2f(84), 0.14, 1.0, 0.02, 0.2), 0.1)), F(512), 0.10, 0.0, "the blob's 'hiya' boop (512)")
S(add(G.flap(r_(), 0.1, 1.0, 1500, 7000), G.tick(r_(), 4200, 0.003, 1.0)), F(526), 0.14, 0.1, "the tag flip 'flick' (526)")
S(hair_dryer(F(578) - F(552), r_()), F(552), 0.15, -0.6, "the HAIR DRYER whirr + hot-air roar (552-578, panned left)")
S(theremin([(0, 64), (0.3, 62), (0.6, 57)], 0.6, 0.5, r_(), 5.0, 18, 0.06, 0.15), F(558), 0.05, 0.25, "... + a smug lounging 'ahh' (558; theremin, no voice)")
D(nope_thunk(r_()), F(567), 0.55, 0.15, "NOPE stamp 'THUNK' (567)")
S(flame(F(622) - F(582), r_()), F(582), 0.09, 0.55, "the little FLAME: a campfire crackle (582-622, right) ...")
S(lp(G.fuse_fizz(F(610) - F(590), r_()), 6000), F(590), 0.04, 0.4, "... + a marshmallow 'toasty' sizzle (590-610)")
D(nope_thunk(r_()), F(596), 0.55, 0.3, "NOPE stamp 'THUNK' (596)")
# CARBON DIOXIDE (628-689)
S(big_inhale(r_(), F(641) - F(628), F(11)), F(628), 0.26, 0.0, "a big inhale whoosh up (628-640)")
D(poof(r_()), F(640), 0.45, 0.0, "the POOF: a soft round cloud 'phomp' (640)")
for k in range(8):
    fr_ = 646 + 6 * k
    if fr_ >= 689: break
    S(add(bip(1760 if k % 2 == 0 else 1975, 0.035), at(bip(2350, 0.03, 0.6), 0.05)), F(fr_), 0.06, 0.35 + 0.05 * k, "the CO2 trios' bubbly marching 'bip-bip' blips, panned toward the pipe (646-688)" if k == 0 else None)
S(G.bubbles(1.2, r_(), 30, 600, 2500, (0.004, 0.015), rise=(6, 18)), F(646), 0.05, 0.4, "... + bubbly march blips under them (646-682)")
S(add(fm_bell(m2f(84), 0.6, 0.6, 2.0, 1.5, 0.05, 0.3, r_()), at(fm_bell(m2f(91), 0.9, 0.6, 2.0, 1.5, 0.05, 0.4, r_()), 0.09)), F(652), 0.12, 0.4, "the CO2 board's 'power-on' chime (652)")
for k, fr_ in enumerate((660, 664, 668)): S(bip(2093, 0.04), F(fr_), 0.07, 0.6, "the EXIT blink 'bip-bip' (660-668)" if k == 0 else None)
S(pan_sweep(nrm(G.whoosh(0.8, r_(), 0.55, 300, 3200, 0.8, 0.2, 0.35)), 0.3, 0.8), F(662), 0.12, 0, "a whoosh up the windpipe (662-686)")
# ============================ THE PEAK 689-751 (hit section) ============================
def brass_chord(ms, d, cents=0.0, fall=0.0):
    y = np.zeros(ns(d + 0.5))
    for m in ms:
        b = brass(m2f(m + cents / 100), d, 0.98, r_(), "tuba" if m < 45 else "horn", scoop=-70, rel=0.25, fall=fall)[:len(y)]
        y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return y
waa = add(brass_chord([41, 53, 60, 65, 69], 0.5, 0, -2.0), brass_chord([41, 53, 60, 65, 69], 0.5, -35, -2.0))
waa *= 1 - 0.35 * (0.5 + 0.5 * np.sin(TAU * 7.0 * np.arange(len(waa)) / SR))
orch = add(thump(r_(), 110, 36, 1.0, 0.8, 0.22), 0.8 * timpani(m2f(29), 0.95, r_(), 0.9))
sting = add(nrm(waa), 0.9 * nrm(orch), 0.5 * nrm(cymbal(1.0, r_(), 1.4, 1.3)))
H(widen(np.tanh(1.5 * nrm(sting)), r_(), 13, 0.9), F(689), 0.50, 0, "THE PEAK (hard cut 689): a wobbly brass 'WAH' + orchestra hit + cymbal")
H(widen(mmmph(r_(), F(698) - F(689) + 0.02), r_(), 9, 0.5), F(689), 0.60, 0, "the cheek-puff 'MMMMPH': a rubbery strained synth buzz (689-698)")
H(raspberry(F(751) - F(698), r_()), F(698), 1.0, 0, "THE BLOW: a huge comic raspberry 'PFFFFFFHHH' (lip-buzz flutter + a wide blown air roar sweeping, toward screen-right) (698-751, CUT DEAD at 751)")
for i in range(12):
    b = 698 + i * 38 / 11
    H(G.bloop(300, 620, 0.12, 1.0, 0.04, 0.2), F(b + 10), 0.18, 0.5 + 0.04 * (i % 5), "the parade's 'bloop -> pop' morphs, one per item (708-756)" if i == 0 else None)
    if b + 18 < 751: H(add(G.bubble_wrap(r_(), 2, 0.02), 0.5 * blip(1800, 2600, 0.05, 1.0)), F(b + 18), 0.14, 0.6 + 0.03 * (i % 4))
    if i % 3 == 1 and b + 22 < 748: H(squeak_bye(r_(), 86 + (i % 2) * 3), F(b + 22), 0.10, 0.7, "tiny 'bye-bye' two-note squeaks (synth chirps)" if i == 1 else None)

# ============================ THE BUTTON (751-950) ============================
S(treadmill(F(866) - F(751), r_(), F(852) - F(751), F(8)), F(751), 0.12, 0.0, "HARD CUT the gym: the TREADMILL whirr (motor hum + belt hiss) (751-852) ...")
ev(F(852), "... the treadmill winding down (852-860)")
for k in range(13):
    fr_ = 751 + 8 * k
    if fr_ >= 852: break
    S(add(thump(r_(), 120, 70, 1.0, 0.12, 0.03), 0.3 * G.tick(r_(), 1800, 0.004, 1.0)), F(fr_), 0.07, -0.1 + 0.2 * (k % 2), "quick footfalls on the belt (751-852, every 8 frames)" if k == 0 else None)
for k in range(6):
    fo, fi = 760 + 16 * k, 768 + 16 * k
    if fo < 846: S(breath_puff(r_(), 0.2, 700, 3000), F(fo), 0.06, 0.1, "panting puffs (noise) on gymAt.pant (760-846) ..." if k == 0 else None)
    if fi < 846 and k % 2 == 0: S(gasp(r_()), F(fi), 0.05, 0.1, "... + little gasps (noise-synth)" if k == 0 else None)
S(boop2(m2f(74), m2f(79), 0.06, 0.09), F(790), 0.08, 0.0, "a nod 'hm!' boop (790)")
for k, fr_ in enumerate((802, 805)): S(G.whoosh(0.35, r_(), 0.25, 400, 3600, 0.7, 0.08, 0.3), F(fr_), 0.10, -0.4 + 0.8 * k, "two trios 'whoosh' up (802, 805)" if k == 0 else None)
S(G.ding(r_(), m2f(88), 1.0, 1.4), F(806), 0.16, 0.0, "the banner 'DING' (806) ...")
S(banner_frrrup(r_(), F(822) - F(806)), F(806), 0.16, 0.0, "... + the cloth banner UNROLL 'frrrrup' (806-822)")
S(wheeze_heh(r_()), F(826), 0.07, 0.1, "a wheezy thumbs-up 'heh' (826; squeaky wheeze, no voice)")
D(add(nrm(G.boink(r_(), 180, 1.0)), 0.8 * nrm(thump(r_(), 150, 60, 1.0, 0.3, 0.06))), F(846), 0.30, 0.4, "the STOP slap 'BONK' (846)")
S(G.bloop(330, 1100, 0.2, 1.0, 0.07, 0.2), F(852), 0.22, 0.2, "the FOLLOW badge: a bright 'bloop' POP (852) ...")
S(sparkle([93, 98, 101, 105], 0.045, -0.1, 0.15, 0.6), F(854), 0.12, 0.2, "... + a sparkle (854-858)")
S(glock(m2f(103), 0.6, r_(), 0.6), F(856), 0.08, 0.3, "a point 'tink' (856)")
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(884), 0.09, 0.35, "the wink 'ting' (884)")

# ============================ AMBIENCE ============================
def tick_track(f0, f1, r):
    y = np.zeros(ns(F(f1) - F(f0))); k = 0
    while k * 0.5 < F(f1) - F(f0) - 0.05: G._place_mono(y, G.clock_tick(r, k % 2 == 1, 1.0), k * 0.5); k += 1
    return y
def night(f0, f1, r):
    n = ns(F(f1) - F(f0)); amb = G.room_tone(F(f1) - F(f0), r, 0.8)[:, :n]
    cr = G.crickets(F(f1) - F(f0), r, 3)[:n]; amb += np.stack([cr, np.roll(cr, 613)]) * 0.04
    amb += pan(tick_track(f0, f1, r)[:n], 0.55) * 0.18
    return amb
A(night(0, 119, r_()), 0.0, 0.30, 0, "night: soft crickets + a ticking alarm clock (0-119)")
n1 = ns(F(235) - F(119)); da = G.room_tone(F(235) - F(119), r_(), 0.7)[:, :n1]
da += pan(G.bird_chirps(F(235) - F(119), r_(), 0.15), -0.5)[:, :n1] * 0.12
A(da, F(119), 0.30, 0, "dawn: a quiet blue room + a faint early bird (119-235)")
sl = night(235, 395, r_())
sl[:, -ns(0.3):] *= np.linspace(1, 0.3, ns(0.3))[None, :]
A(sl, F(235), 0.30, 0, "night: crickets + the ticking alarm clock (235-395; the clock blurs in the time-lapse)")
n3 = ns(F(464) - F(395)); sl2 = G.room_tone(F(464) - F(395), r_(), 0.8)[:, :n3]
cr = G.crickets(F(464) - F(395), r_(), 3)[:n3]; sl2 += np.stack([cr, np.roll(cr, 613)]) * 0.04
tk = tick_track(440, 464, r_()); o3 = ns(F(440) - F(395)); L3 = min(len(tk), n3 - o3)
sl2[:, o3:o3 + L3] += pan(tk[:L3], 0.55) * 0.18
A(sl2 * np.interp(np.arange(n3) / SR, [0, 0.3, 1], [0.3, 1, 1])[None, :], F(395), 0.30, 0)
n4 = ns(F(509) - F(464)); mo = G.room_tone(F(509) - F(464), r_(), 1.0)[:, :n4] * np.clip((np.arange(n4) / SR - 0.1) / 0.3, 0, 1)[None, :]
mo += pan(G.bird_chirps(F(509) - F(464), r_(), 1.2), 0.4)[:, :n4] * 0.3 * np.clip((np.arange(n4) / SR - 0.2) / 0.4, 0, 1)[None, :]
A(mo, F(464), 0.30, 0, "morning: birdsong in after the curtains (470-509)")
n5 = ns(F(689) - F(505)); lb = G.room_tone(F(689) - F(505), r_(), 1.3)[:, :n5]
bub = G.bubbles(F(689) - F(505), r_(), 6, 300, 1400, (0.006, 0.02), rise=(4, 10))[:n5]; lb += np.stack([bub, np.roll(bub, 977)]) * 0.12
lb *= np.clip(np.arange(n5) / SR / 0.3, 0, 1)[None, :]
A(lb, F(505), 0.30, 0, "the fat lab: a warm room tone + soft lab bubbles (505-689)")
n6 = ns(F(950) - F(751)); gy = G.room_tone(F(950) - F(751), r_(), 1.6)[:, :n6]
gy += np.stack([hp(colored(n6, r_(), 0.8), 400), hp(colored(n6, r_(), 0.8), 400)]) * 0.02
A(gy, F(751), 0.30, 0, "the gym: a light hall air (751-950)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(1.1, 31, pre=0.015, hf=0.6), 0.25), "s": (make_ir(0.6, 47, pre=0.006, hf=0.5), 0.18),
      "d": (make_ir(0.6, 47, pre=0.006, hf=0.5), 0.08), "h": (make_ir(1.2, 17, pre=0.02, hf=0.85), 0.15)}
GYM_IR = make_ir(1.4, 53, pre=0.02, hf=0.7)
BUS = {k: np.zeros((2, N)) for k in KINDS}
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i == len(CUTS) - 2 and k in ("s", "d"): b = b + 0.15 * convolve_st(b, GYM_IR)[:, :b.shape[1]]  # the gym's light hall echo (sfx only)
    kk = ns(0.004)
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < len(CUTS) - 2: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i])); BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
for k in KINDS:
    b_ = BUS[k]; i0, i1 = ns(F(928)), ns(F(947)); b_[:, i0:i1] *= np.linspace(1, 0, i1 - i0)[None, :] ** 2; b_[:, i1:] = 0.0

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_T = float(os.environ.get("HIT_T", -11.5)); AMB_T = float(os.environ.get("AMB_T", -33.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256)[:x.shape[1]] for c in range(2)])
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hit = BUS["h"]
_w0, _w1 = ns(F(698)), ns(F(751))  # level THE BLOW itself (not the sting) so it sits clearly over the voice
hm = carve(hit * 10 ** ((HIT_T - integrated(hit[:, _w0:_w1])) / 20) * 10 ** ((-2.0 * duck) / 20), 6.0)
raw = v + hp(m + s + hm + a, 25)
def limit(x): return limiter(x, -1.5, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
tail_n = ns(0.06); mix[:, -tail_n:] *= np.linspace(1, 0, tail_n)[None, :] ** 2
mix = fades(mix, 0.002, 0.01)
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.01), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
g_ = 10 ** (gain / 20)
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(689, 698, "MMMPH"), (698, 751, "PEAK blow"), (0, 119, "NIGHT"), (119, 235, "DAWN"), (235, 464, "SLEEP"), (464, 509, "TURN"), (509, 689, "LAB"), (751, 950, "GYM")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
