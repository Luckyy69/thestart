# Sound for "Nose Shifts" (NostrilShort), Bean Stories: 32.5 s (975 frames @ 30 fps), 48 kHz stereo, N = 1560000.
# Adapted from butterfly-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: the snores / wheeze / yawn / "hmm?" / "hup!" are noise + synth tones, never a voice). All melodies are original.
# Cues keyed off /home/user/lookmatch/NOSTRIL_BRIEF.md (AUDIO), BEAT/hqAt/tiltAt/suckAt in src/videos/nostril/story.ts, ../voice/words.json.
# THE CONCEPT: BREATH + A FACTORY SHIFT. A bouncy golden-hour street tune (pizzicato + celesta), a jolly cartoon "NOSE WORKS"
# factory groove (tuba, woodblock, toy piano, bellows wheeze-pumps on the beat: 112.5 bpm = one bellows stroke = 16 frames),
# the two-tone SHIFT WHISTLE as the recurring "shift" sound, a JET-INTAKE peak, then at THE TURN (477) a quiet cool night/blue
# version (vibes, soft FM arps, a theremin-ish lead). Every hard cut (189, 402, 477, 604, 747) is a per-section buffer with 4 ms
# ramps; the NOSE IRIS (642-656) is not a cut. The narration gets NO reverb.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, musicbox, pluck, pad, cymbal, brush, brass, timpani, celesta,
                         sub_bass, fm_bell, theremin, kazoo, whistle)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 975
DUR = TOTAL / FPS; N = 1560000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 32.5) < 1e-9 and TOTAL * SR // FPS == N == 1560000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261205 + 7)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
TIME = np.arange(N) / SR

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 189, 402, 477, 604, 747, 975]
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

# ============================ KIT (own synthesis) ============================
def bellows(r, squeaky=False, d=0.42):
    """a big leather BELLOWS wheeze-pump: a breathy reed-ish 'hhwhee' (noise through a nasal resonance + a faint reed tone)
    and a soft leather 'whump' at the bottom of the stroke"""
    n = ns(d); t = np.arange(n) / SR
    e = np.interp(t, [0, 0.05, d * 0.55, d], [0, 1, 0.7, 0]) ** 1.2
    f0 = 330 if not squeaky else 520
    air = bp(colored(n, r, 0.4), 500, 4500, 1); air = peq(peq(air, 1300 if not squeaky else 2100, 9, 3), 2600, 5, 2)
    ph = phase(f0 * (1 + 0.06 * t / d) * (1 + 0.01 * np.sin(TAU * 7 * t)))
    reed = bp(sum(np.sin(k * ph + k) / k for k in range(1, 9)), 300, 4000, 1) * 0.10
    y = nrm((air + reed) * e) + 0.35 * nrm(thump(r, 120, 60, 1.0, d, 0.05)[:n])
    if squeaky: y = add(y, 0.35 * nrm(G.squeak(r, 1300, 1750, 0.18, 1.0, 37)))[:n]
    return fades(y, 0.004, 0.05)
def steam_whistle(r, notes=((0.0, 0.17), (0.24, 0.55)), chords=((74, 78, 81), (71, 74, 79)), g=(1.0, 0.95)):
    """the two-tone SHIFT WHISTLE: a synth steam toot (stacked pipes + breath + a steam hiss), 'TOOT-TOOOT'"""
    out = np.zeros(ns(notes[-1][0] + notes[-1][1] + 0.35))
    for (t0, d), ch, gg in zip(notes, chords, g):
        n = ns(d + 0.12); t = np.arange(n) / SR; y = np.zeros(n)
        for m in ch:
            f = m2f(m) * (1 - 0.03 * np.exp(-t / 0.03)) * (1 + 0.004 * np.sin(TAU * 5.5 * t))
            ph = phase(f); y += np.sin(ph) + 0.25 * np.sin(2 * ph + 0.5) + 0.08 * np.sin(3 * ph)
        y += bp(r.standard_normal(n), 1500, 6500, 1) * 0.25
        y *= np.interp(t, [0, 0.025, d, d + 0.12], [0, 1, 0.9, 0])
        G._place_mono(out, y * gg, t0)
    L = len(out) / SR
    hiss = hp(colored(len(out), r, 0.2), 3500) * env_t(len(out), [(0, 0), (0.02, 0.5), (L - 0.2, 0.3), (L, 0)])
    return fades(out + 0.3 * nrm(hiss) * np.abs(out).max(), 0.002, 0.05)
def ratchet(d, r, r0=7, r1=28):
    n = ns(d); y = np.zeros(n + ns(0.05)); tm = 0.0
    while tm < d:
        u = tm / d; c = modal(0.04, [(float(r.uniform(2300, 2700)), 1.0, 0.005), (float(r.uniform(4200, 5200)), 0.5, 0.003), (900, 0.4, 0.006)], r)
        G._place_mono(y, c * (0.5 + 0.5 * u), tm); tm += 1 / (r0 + (r1 - r0) * u ** 1.4)
    return fades(y[:n], 0.001, 0.01)
def kachunk(r, big=1.0):
    """the punch clock's 'KA-CHUNK': a bright card-slot 'ka' + a heavy stamped 'CHUNK' (metal + thud)"""
    ka = add(G.clank(r, 1400, 0.5), 0.6 * G.timer_tick(r))
    chunk = add(nrm(G.slam(r)), 0.7 * nrm(G.stamp(r)), 0.45 * G.clank(r, 430), 0.5 * thump(r, 150, 48, 1.0, 0.4, 0.09))
    return fades(add(0.45 * nrm(ka), at(np.tanh(1.4 * nrm(chunk)) * big, 0.075)), 0.0004, 0.05)
def fwip(r, d=0.14, f0=600, f1=4200):
    """a comic little air 'fwip' (a swish that zips UP)"""
    return G.whoosh(d, r, d * 0.75, f0, f1, 0.6, d * 0.15, 0.35)
def jet_intake(d, r):
    """THE PEAK: a JET-ENGINE INTAKE: a rising turbine whine (blade harmonics + blade-pass flutter) + a roaring, wide vacuum
    'HHHHWOOOOOO' (two decorrelated noise roars whose band sweeps up) + a sub rumble"""
    n = ns(d); t = np.arange(n) / SR
    fw = np.interp(t, [0, 0.12, 1.0, d], [520, 900, 1900, 2500]) * (1 + 0.004 * smooth_noise(n, r, 3))
    ph = phase(fw)
    whine = np.sin(ph) + 0.45 * np.sin(2 * ph + 0.3) + 0.25 * np.sin(2.997 * ph + 1.0) + 0.12 * np.sin(phase(fw * 1.503))
    whine *= (0.75 + 0.25 * np.sin(phase(fw / 9))) * np.interp(t, [0, 0.03, 1.0, d], [0, 0.55, 0.9, 1.0])
    out = np.zeros((2, n))
    fcp = lambda T: np.interp(T, [0, 0.5, 1.2, d], [260, 900, 1300, 1500])
    for c in range(2):
        nz = colored(n, r, 0.5)
        roar = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fcp(T)[None, :]) / 1.15) ** 2), 1024, 256)
        roar = roar[:n] * (0.8 + 0.2 * smooth_noise(n, r, 4.0)) * np.interp(t, [0, 0.02, 0.5, d], [0, 1.0, 0.85, 0.95])
        rum = lp(colored(n, r, 1.5), 110); rum = nrm(rum) * np.interp(t, [0, 0.03, d], [0, 1, 1])
        out[c] = nrm(roar) * 0.9 + nrm(whine) * 0.38 + rum * 0.35
    return fades(out / np.abs(out).max(), 0.002, 0.004)
def nasal_snore(r, d=1.0):
    """a cartoon nasal snore 'hhhnk-shhh' (stick-slip buzz through resonances + a hissy exhale); noise + impulses, no voice"""
    y = nrm(G.snore(r, d, 30.0, 1.0, 0.0)); y *= np.interp(np.arange(len(y)) / SR, [0, d * 0.6, d], [1, 1, 0])
    n = ns(d * 0.8); t = np.arange(n) / SR
    sh = bp(r.standard_normal(n), 2500, 8000, 1) * np.sin(np.pi * t / t[-1]) ** 1.5 * 0.35
    return fades(add(y, at(sh, d * 0.55)), 0.01, 0.05)
def boom(r, f=41.0, d=1.0):
    t = tt(d); fr_ = f * (1 + 0.6 * np.exp(-t / 0.035)); ph = phase(fr_)
    y = np.sin(ph) * np.exp(-t / 0.5) + 0.45 * np.sin(2 * ph) * np.exp(-t / 0.35) + 0.25 * np.sin(3 * ph) * np.exp(-t / 0.2)
    y += lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.03) * 0.3
    return fades(np.tanh(1.4 * y) * (1 - np.exp(-t / 0.003)), 0.001, 0.12)
def honk(r, notes=((560, 0.06), (700, 0.12)), bend=0.10):
    """a comedic synth HONK blat that scoops up — not a voice"""
    def one(f, d):
        n = ns(d); t = np.arange(n) / SR
        ph = phase(f * (1 - bend * np.exp(-t / 0.03)) * (1 + 0.015 * np.sin(TAU * 8 * t)))
        y = sum(np.sin(k * ph + 0.3 * k) / k ** 0.7 for k in range(1, 18))
        y = np.tanh(2.0 * nrm(peq(bp(y, 220, 4500, 1), 1100, 8, 1.3)))
        return y * np.interp(t, [0, 0.008, d - 0.03, d], [0, 1, 0.85, 0])
    y = np.zeros(1); t0 = 0.0
    for f, d in notes: y = add(y, at(one(f, d), t0)); t0 += d + 0.025
    return fades(y, 0.002, 0.03)
def wheeze(r, d=0.62):
    """the PATHETIC WHEEZE: a thin squeaky nostril whistle 'eeeee' that wobbles and runs out of air, then a deflating
    kazoo-ish bend down (comic)"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.06, d * 0.55, d], [1650, 2050, 1950, 1300]) * (1 + 0.025 * np.sin(TAU * 9 * t) + 0.01 * smooth_noise(n, r, 20))
    ph = phase(f); y = np.sin(ph) + 0.12 * np.sin(2 * ph)
    gate = lp((smooth_noise(n, r, 14) > 0).astype(float), 60, 1)
    y *= np.interp(t, [0, 0.04, d * 0.4, d * 0.75, d], [0, 0.8, 1.0, 0.5, 0]) * (0.75 + 0.25 * gate)
    y = lp(y, 6000) + bp(r.standard_normal(n), 2500, 7000, 1) * 0.18 * np.interp(t, [0, 0.05, d], [0, 1, 0])
    dk = kazoo([(0, 66), (0.12, 65), (0.45, 52)], 0.5, 0.5, r, 9.0)
    return fades(add(nrm(y), at(0.55 * nrm(lp(dk, 2500)), d - 0.12)), 0.003, 0.05)
def big_inhale(r, d=0.97, peak=0.47):
    """the BIG airy WHOOSH inhale: a rising roar of air (band + level sweep up), wide, with a soft sub swell under it"""
    out = np.zeros((2, ns(d)))
    for c in range(2): out[c] = nrm(G.whoosh(d, r, peak, 220, 3400, 0.95, 0.14, 0.5))[:out.shape[1]]
    t = np.arange(out.shape[1]) / SR
    sub = np.sin(phase(np.interp(t, [0, peak, d], [55, 85, 70]))) * np.interp(t, [0, peak, d], [0, 1, 0]) ** 2
    return fades(out + 0.25 * sub[None, :], 0.01, 0.06)
def pitched_whoosh(r, d=0.6, m0=60, m1=84):
    """the breath motif: a pitched 'whoosh up' (airy noise + a soft rising sine)"""
    w = nrm(G.whoosh(d, r, d * 0.8, 400, 3000, 0.8, d * 0.2, 0.3)); t = np.arange(len(w)) / SR
    s = np.sin(phase(m2f(m0) * 2 ** ((m1 - m0) / 12 * np.clip(t / (d * 0.85), 0, 1)))) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5
    return fades(w + 0.25 * s, 0.01, 0.04)
def neon_buzz(d, r, flick=()):
    """a neon tube's buzz (120 Hz rich hum + a fizzy top); flicker dips smoothed to ~5 ms (no clicks)"""
    n = ns(d); t = np.arange(n) / SR
    ph = phase(np.full(n, 120.0)); y = np.tanh(2 * np.sin(ph)) * 0.6 + 0.3 * np.sin(2 * ph) + 0.2 * hp(r.standard_normal(n), 4000) * (0.5 + 0.5 * np.sin(ph)) ** 4
    gate = np.ones(n)
    for a, b in flick: gate[ns(a):ns(b)] = 0.15
    gate = ndimage.uniform_filter1d(ndimage.uniform_filter1d(gate, ns(0.005)), ns(0.005))
    return fades(y * gate * np.clip(t / 0.03, 0, 1), 0.01, 0.06)
def blind_rip(r, d=0.32):
    """a roller blind 'rrrrip-thunk': a fast slatted rattle running down + a soft wooden bar thunk"""
    rr = add(nrm(G.rattle(d, r, 70, np.linspace(1, 0.6, ns(d)), heavy=False)), 0.6 * nrm(G.whoosh(d, r, d * 0.7, 800, 3000, 0.7, 0.05, 0.3)))
    th = add(thump(r, 160, 80, 1.0, 0.25, 0.05), 0.5 * G.woodblock(r, 520, 0.8, 0.15))
    return fades(add(nrm(rr) * 0.7, at(nrm(th), d - 0.02)), 0.003, 0.04)
def synth_yawn(r, d=0.45):
    """a synth yawn-swoop (no voice): a theremin glide up and down + an airy breath"""
    th = theremin([(0, 62), (d * 0.35, 70), (d * 0.75, 64), (d, 58)], d, 0.7, r, 5.0, 20, 0.08, 0.12)
    n = len(th); t = np.arange(n) / SR
    air = bp(r.standard_normal(n), 500, 3000, 1) * np.sin(np.pi * np.clip(t / d, 0, 1)) * 0.25
    return fades(nrm(th) + air, 0.01, 0.05)
def woody_bonk(r, f=196.0):
    """the PINE verdict: a woody hollow 'bonk' (log-drum modes) on a falling minor third"""
    a = modal(0.6, [(f * 1.189, 1.0, 0.12), (f * 2.38, 0.35, 0.05), (f * 4.6, 0.2, 0.02)], r)
    b = modal(0.6, [(f, 0.9, 0.14), (f * 2.0, 0.3, 0.05), (f * 3.9, 0.15, 0.02)], r)
    return fades(add(nrm(a), at(0.85 * nrm(b), 0.12)), 0.0005, 0.08)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dg=0.0, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 + dg * i)
    return sh

# ============================ MUSIC ============================
BT = 16 / FPS  # one beat = one bellows stroke = 16 frames (112.5 bpm)
# A/K THE STREET TUNE: G major, a sly bouncy pizzicato + celesta tune (original)
SPROG = [(43, [59, 62, 67]), (40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 62, 66])]
SMEL = [[(0, 67), (0.5, 71), (1, 74), (2, 72), (2.5, 71), (3, 69)],
        [(0, 71), (1, 67), (1.5, 64), (2, 66), (3, 67)],
        [(0, 72), (0.5, 76), (1, 74), (1.5, 72), (2, 71), (3, 69)],
        [(0, 66), (0.5, 69), (1, 72), (2, 71), (2.5, 69), (3, 62)]]
def street(t0, t1, vol=1.0, mel=True, bar0=0, warm=False):
    bar = 4 * BT; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = SPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb) + 0.05, 0.5, r_(), 0.15, 0.3, 1400 if not warm else 1100, 6), tb, 0.08 * vol)
        for b_, off in ((0, 0), (1.5, 7), (2, 12), (3, 7)):
            if tb + b_ * BT < t1: M(pluck(m2f(bm + off), 0.8, r_(), 0.45, 0.3, 0.2), tb + b_ * BT, 0.26 * vol, -0.15)
        for b_ in (1, 3):
            if tb + b_ * BT < t1:
                for j, m in enumerate(ch): M(pluck(m2f(m), 0.55, r_(), 0.3, 0.6, 0.15), tb + b_ * BT + 0.009 * j, 0.06 * vol, 0.3)
                M(brush(0.45, r_(), 0.3), tb + b_ * BT, 0.09 * vol, 0.25)
        if mel:
            for b_, m in SMEL[(k + bar0) % 4]:
                if tb + b_ * BT < t1: M(celesta(m2f(m + 12), 0.7, r_(), 0.8), tb + b_ * BT, 0.13 * vol, 0.1)
        k += 1
# THE NOSE WORKS groove: C major (tuba, woodblock, toy piano) (original)
WPROG = [(36, [60, 64, 67]), (41, [60, 65, 69]), (43, [59, 62, 67]), (36, [60, 64, 67])]
WMEL = [[(0, 72), (0.5, 74), (1, 76), (1.5, 79), (2, 76), (3, 72)],
        [(0, 77), (1, 76), (1.5, 74), (2, 72), (2.5, 69), (3, 72)],
        [(0, 74), (0.5, 71), (1, 67), (2, 71), (2.5, 74), (3, 77)],
        [(0, 76), (1, 74), (1.5, 76), (2, 72)]]
def works(t0, t1, vol=1.0, bar0=0):
    bar = 4 * BT; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = WPROG[(k + bar0) % 4]
        for b_, off in ((0, 0), (2, 7)):
            if tb + b_ * BT < t1: M(brass(m2f(bm - 12 + off), 0.3, 0.75, r_(), "tuba", rel=0.08), tb + b_ * BT, 0.22 * vol, -0.1)
        for b_ in (1, 3):
            if tb + b_ * BT < t1:
                for j, m in enumerate(ch): M(pluck(m2f(m), 0.6, r_(), 0.3, 0.9, 0.1), tb + b_ * BT + 0.01 * j, 0.06 * vol, 0.3)
        for b_ in np.arange(0, 4, 0.5):
            if tb + b_ * BT < t1: M(G.woodblock(r_(), 1250 if b_ % 1 else 900, 0.5, 0.12), tb + b_ * BT, (0.08 if b_ % 1 else 0.12) * vol, -0.35)
        for b_, m in WMEL[(k + bar0) % 4]:
            if tb + b_ * BT < t1: M(musicbox(m2f(m + 12), 0.65, r_(), 0.7) + 0.5 * glock(m2f(m + 12), 0.4, r_(), 0.7), tb + b_ * BT, 0.10 * vol, 0.05)
        k += 1

# A HOOK (0-80) + B TRY IT (80-189)
street(0.0, F(82), 1.0)
ev(0, "MUSIC: A HOOK: a sly bouncy golden-hour street tune, G major (pizzicato bass, celesta melody, brushes, warm pad) 112.5 bpm (0-82)")
M(pad([m2f(m) for m in (55, 62, 67, 71)], F(189) - F(80), 0.4, r_(), 0.5, 0.6, 900, 6), F(80), 0.07)
for k in range(int((F(117) - F(80)) / BT) + 1):
    tq = F(80) + k * BT
    if tq < F(117): M(G.clock_tick(r_(), k % 2 == 1, 1.0), tq, 0.10 * (1 - 0.08 * k), 0.2 * (-1) ** k)
ev(F(80), "MUSIC: B the music thins to a soft tick-tock + a held pad (the viewer tries it) (80-117), then just the pad (to 189)")
# C-E NOSE HQ (189-402)
works(F(189), F(363), 1.0)
ev(F(189), "MUSIC: C NOSE WORKS groove, C major (tuba oom-pah, woodblock, toy-piano tune) 112.5 bpm = one bellows stroke per beat (189-363)")
LUL = [(0, 76), (1, 72), (2, 74), (3, 67), (4, 72), (5, 69), (6, 71), (7, 67)]
for b_, m in LUL: M(musicbox(m2f(m + 12), 0.6, r_(), 1.6), F(363) + b_ * BT * 1.3, 0.11, 0.1)
M(pad([m2f(m) for m in (48, 55, 64, 67)], F(402) - F(363), 0.4, r_(), 0.6, 0.3, 800, 6), F(363), 0.09)
for b_ in (0, 2.6, 5.2): M(brass(m2f(36), 0.6, 0.5, r_(), "tuba", rel=0.3), F(363) + b_ * BT, 0.14, -0.1)
ev(F(363), "MUSIC: a sleepy lullaby turn of the groove (music box, slower, soft tuba) (363-402)")
# G/H THE TURN + THE SMELL LAB: quieter night/blue version (D dorian: vibes + soft FM arps + a theremin-ish lead)
LPROG = [(38, [60, 65, 69, 76]), (34, [57, 62, 65, 69]), (43, [58, 62, 65, 69]), (45, [55, 60, 64, 67])]
def lab(t0, t1, vol=1.0, bar0=0):
    bt = 20 / FPS; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = LPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb) + 0.1, 0.45, r_(), 0.3, 0.5, 1600, 9), tb, 0.08 * vol)
        for b_ in (0, 2.5):
            if tb + b_ * bt < t1: M(sub_bass(m2f(bm), 0.5, 0.8), tb + b_ * bt, 0.16 * vol)
        for j, m in enumerate(ch): M(vibes(m2f(m), 0.5, r_(), 1.8), tb + j * 0.02, 0.05 * vol, -0.2 + 0.13 * j)
        arp = [ch[i % 4] + 12 * (i // 4) for i in range(8)]
        for j in range(8):
            tq = tb + j * bt / 2
            if tq < t1: M(fm_bell(m2f(arp[(j * 3) % 8]), 0.5, 0.5, 2.0, 1.4, 0.06, 0.25, r_()), tq, 0.04 * vol * (1.2 if j % 2 == 0 else 0.8), -0.5 + (j % 4) / 3)
        k += 1
lab(F(489), F(604), 1.0)
ev(F(489), "MUSIC: G/H the TURN: a quiet cool night/blue 'lab' theme, D dorian (vibes, FM-bell arps, soft sub) 90 bpm (489-604)")
M(theremin([(0, 69), (0.5, 72), (1.0, 74), (1.6, 72), (2.1, 76), (2.9, 74), (3.4, 69)], 3.6, 0.5, r_()), F(503), 0.07, 0.15)
ev(F(503), "MUSIC: ... a curious theremin-ish lead phrase (503-611)")
# I THE BEDROOM (604-656): a sleepy night pad + music box
M(pad([m2f(m) for m in (50, 57, 62, 65, 69)], F(656) - F(604) + 0.3, 0.45, r_(), 0.4, 0.4, 900, 8), F(604), 0.10)
for j, m in enumerate([74, 69, 72, 67, 69]): M(musicbox(m2f(m + 12), 0.5, r_(), 1.4), F(612) + j * 0.5, 0.07, 0.2)
ev(F(604), "MUSIC: I night: a sleepy pad + a soft music-box line (604-656)")
# J THE TILT (656-747): blue pads, then the groove returns sleepy-jolly in A minor (vibes on the tune, soft tuba)
lab(F(656), F(717), 0.8, bar0=1)
def works_blue(t0, t1, vol):
    bar = 4 * BT; k = 0
    BP = [(45, [57, 60, 64]), (38, [57, 62, 65]), (40, [56, 59, 64]), (45, [57, 60, 64])]
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = BP[k % 4]
        for b_, off in ((0, 0), (2, 7)):
            if tb + b_ * BT < t1: M(brass(m2f(bm - 12 + off), 0.3, 0.6, r_(), "tuba", rel=0.08), tb + b_ * BT, 0.17 * vol, -0.1)
        for b_ in (0, 1, 2, 3):
            if tb + b_ * BT < t1: M(G.woodblock(r_(), 900 if b_ % 2 == 0 else 1150, 0.5, 0.12), tb + b_ * BT, 0.07 * vol, -0.35)
        for j, m in enumerate(ch): M(vibes(m2f(m + 12), 0.45, r_(), 1.2), tb + 0.02 * j, 0.04 * vol, 0.2)
        for b_, m in [(0, 72), (0.5, 71), (1, 69), (1.5, 72), (2, 76), (3, 74)]:
            if tb + b_ * BT < t1: M(vibes(m2f(m), 0.6, r_(), 0.8), tb + b_ * BT, 0.07 * vol, 0.05)
        k += 1
works_blue(F(717), F(747), 1.0)
ev(F(656), "MUSIC: J the tilt: blue lab pads, then the factory groove returns sleepy-jolly in A minor (vibes, soft tuba) (656-747)")
# K THE BUTTON (747-975): a warm, gentler reprise of the street tune + a final chord
street(F(747), F(914), 0.75, warm=True)
ev(F(747), "MUSIC: K the button: a warm, gentler reprise of the street tune (747-914)")
fin = [43, 55, 62, 67, 71, 74, 79]
M(pad([m2f(m) for m in fin], F(968) - F(914), 0.6, r_(), 0.15, 0.6, 1400, 7), F(914), 0.15)
for j, m in enumerate(fin[1:]): M(pluck(m2f(m), 0.6, r_(), 1.4, 0.4, 0.13), F(914) + 0.035 * j, 0.06, -0.3 + 0.1 * j)
M(celesta(m2f(86), 0.5, r_(), 1.5), F(917), 0.07, 0.3)
ev(F(914), "MUSIC: a warm final chord, Gadd9 (914-972)")

# ============================ SFX ============================
# A HOOK
S(pitched_whoosh(r_(), F(22), 60, 72), F(35), 0.20, 0.0, "the breath swell: a soft pitched 'whoosh up' as BEAN breathes in (35-57)")
S(sparkle([84, 88, 91, 96], 0.045, 0.2, 0.15, 0.6, 0.1), F(58), 0.22, 0, "a sparkle-ding on 'ONE nostril' (58)")
# B TRY IT
D(big_inhale(r_()), F(121), 1.3, 0, "the WHOOSH: a big airy rising inhale through one nostril (121-150, peak ~135)")
D(fwip(r_(), 0.16), F(144), 0.30, 0.45, "... + the leaf sucked in: a little 'fwip' (144)")
D(wheeze(r_()), F(163), 0.34, 0.0, "the WHEEZE: a tiny pathetic squeaky nostril whistle + a deflating kazoo bend (163-185)")
D(blip(520, 760, 0.12, 1.0, 0, 0.3), F(180), 0.16, 0.2, "a tiny 'see?' boop (180)")
# C SLACKING: bellows pumps on every beat, RIGHT side until the swap (283-300), then LEFT
for k in range(40):
    fr_ = 192 + 16 * k
    if fr_ >= 398: break
    u = np.clip((fr_ - 283) / 17, 0, 1); p = 0.7 - 1.4 * u
    S(bellows(r_()), F(fr_), 0.18 if fr_ < 363 else 0.10, p, "the BELLOWS wheeze-pump on every beat (one stroke / 16 frames), RIGHT, moving LEFT at the swap 283-300 (192-398)" if k == 0 else None)
S(G.creak(0.7, r_(), 50, 85), F(196), 0.10, -0.6, "the lounger's hammock: a slow lazy creak (196, left)")
S(G.slide_whistle(r_(), [(0, 700), (0.25, 900), (0.5, 520), (0.7, 430)], 0.7), F(206), 0.12, -0.6, "the lounger's lazy slide-whistle YAWN (206-227, left)")
S(G.creak(0.6, r_(), 45, 70), F(232), 0.08, -0.6)
# D SHIFT CHANGE
S(ratchet(F(277) - F(246), r_()), F(246), 0.26, 0.15, "the CLOCK SPIN: punch-clock ticking, an accelerating ratchet tick-tick-tick (246-277)")
S(G.whoosh(F(30), r_(), F(22), 300, 3200, 0.8, F(6), 0.3), F(248), 0.22, -0.1, "... + a 'time flies' swoosh (248-278)")
S(G.ding(r_(), m2f(91), 1.0, 1.2), F(277), 0.20, 0.15, "the punch clock's 'ding' as the hour lands (277)")
D(steam_whistle(r_()), F(280), 0.55, 0.0, "the SHIFT WHISTLE: a two-tone steam 'TOOT-TOOOT' (280-306)")
S(G.boing(r_(), 190, 0.6), F(285), 0.18, -0.5, "the left worker's hop: a 'boing' (285)")
S(add(G.switch_click(r_()), 0.6 * G.woodblock(r_(), 760, 1.0, 0.12)), F(290), 0.22, 0.0, "the ON SHIFT sign 'clack' flip (290)")
S(G.flump(r_()), F(296), 0.30, 0.6, "the right worker flops into his hammock: a 'flump' (296)")
S(G.creak(0.8, r_(), 40, 95), F(298), 0.16, 0.6, "... + a long hammock CREAK (298-322)")
# E SWELL
S(G.balloon_stretch(F(356) - F(342), r_()), F(342), 0.20, 0.5, "the SWELL: the pink walls inflate like pillows: a soft rubbery 'squeeee' (342-356)")
S(G.bloop(220, 110, 0.35, 1.0, 0.12, 0.25), F(355), 0.26, 0.5, "... + a soft pillowy 'bwomp' (355)")
S(G.whoosh(0.3, r_(), 0.12, 2400, 600, 0.6, 0.08, 0.2), F(364), 0.06, 0.5, "the sleep mask goes on (364)")
S(add(G.woodblock(r_(), 640, 1.0, 0.15), at(G.woodblock(r_(), 520, 0.6, 0.15), 0.07)), F(370), 0.14, 0.4, "the BREAK sign flips over on its hook (370)")
sn = np.zeros(ns(F(400) - F(372)))
for k, tq in enumerate((0.0, 0.95)): G._place_mono(sn, nasal_snore(r_(), 0.9) * (0.75 + 0.25 * k), tq)
S(sn, F(372), 0.26, 0.5, "a soft SNORE on 'break' (synth stick-slip + noise, no voice), building (372-400)")

# ============================ THE PEAK 402-477 (hit section) ============================
def brass_chord(ms, d, cents=0.0, fall=0.0):
    y = np.zeros(ns(d + 0.5))
    for m in ms:
        b = brass(m2f(m + cents / 100), d, 0.98, r_(), "tuba" if m < 45 else "horn", scoop=-70, rel=0.25, fall=fall)[:len(y)]
        y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return y
waa = add(brass_chord([38, 50, 57, 62, 65], 0.7, 0, -2.0), brass_chord([38, 50, 57, 62, 65], 0.7, -38, -2.0))
waa *= 1 - 0.35 * (0.5 + 0.5 * np.sin(TAU * 7.0 * np.arange(len(waa)) / SR))
orch = add(thump(r_(), 110, 36, 1.0, 1.0, 0.25), 0.8 * timpani(m2f(26), 0.95, r_(), 1.0))
sting = add(nrm(waa), 0.9 * nrm(orch), 0.5 * nrm(cymbal(1.0, r_(), 1.4, 1.3)))
H(widen(np.tanh(1.5 * nrm(sting)), r_(), 13, 0.9), F(402), 0.95, 0, "THE PEAK (hard cut 402): a wobbly brass 'WAH' + orchestra hit + cymbal")
H(jet_intake(F(477) - F(402), r_()), F(402), 0.80, 0, "the JET-INTAKE: a rising turbine whine + a roaring wide vacuum 'HHHHWOOOOO' (402-477, cut dead at 477)")
k_ = 0
for i in range(0, 14, 2):
    o = i * 26 / 14
    for nn in range(3):
        sw = 402 + o + 26 * (nn + 1) - 3
        if sw >= 473: break
        ang = ((((i + 5 * nn) * 137.5) % 360) * np.pi) / 180
        H(fwip(r_(), 0.12, 900, 5200), F(sw), 0.22, 0.75 * float(np.cos(ang)), "item 'fwip' sucks as things fly into the nostril (suckAt, panned by side) (425-472)" if k_ == 0 else None); k_ += 1
for k, fr_ in enumerate((404, 434, 464)):
    H(nasal_snore(r_(), 0.85), F(fr_), 0.30, 0.55, "the pinched nostril's nasal snore loop 'hhhnk-shhh' (memeAt.snore: 404/434/464)" if k == 0 else None)

# ============================ THE TURN + THE SMELL LAB ============================
D(G.creak(0.2, r_(), 90, 140), F(477), 0.12, 0.3, "THE TURN (hard cut 477): dead quiet; the lever's pull creak (477-483)")
clunk = add(G.slam(r_()), 0.9 * boom(r_(), 44, 0.6), 0.6 * G.clank(r_(), 360), 0.4 * G.stamp(r_()))
D(np.tanh(1.3 * nrm(clunk)), F(483), 0.90, 0.3, "the LAB LEVER: a heavy 'CLUNK' as the light changes (483)")
D(G.zap(r_(), 0.3), F(483), 0.20, 0.45, "... + a spark zap (483)")
D(blind_rip(r_()), F(480), 0.26, -0.5, "the roller blinds 'rrrrip-thunk' x2 (480 left, 483 right)")
D(blind_rip(r_()), F(483), 0.24, 0.5)
S(fades(G.power_down(r_(), 0.6, 260, 45)[::-1].copy(), 0.05, 0.02), F(486), 0.18, 0, "the lab power-up hum 'vmmmm' (486-504)")
S(neon_buzz(F(504) - F(486), r_(), [(0.10, 0.167), (0.233, 0.30)]), F(486), 0.07, 0.2, "... + the SMELL LAB neon buzz-flicker (486-504)")
for k, (fr_, p) in enumerate(((540, -0.6), (544, 0.6))):
    S(add(G.sniff(r_(), 1.0), at(G.sniff(r_(), 0.9), 0.15)), F(fr_), 0.22, p, "two tasters SNIFF the flower: soft 'snf-snf' blips (540 left, 544 right)" if k == 0 else None)
lem = np.zeros(ns(1.2))
for j, m in enumerate((84, 88, 91)): G._place_mono(lem, glock(m2f(m), 0.8, r_(), 1.0), 0.04 * j)
S(lem, F(562), 0.22, -0.55, "the verdicts: a bright LEMON major 'ding!' (562, left) ...")
S(woody_bonk(r_(), m2f(55)), F(566), 0.26, 0.55, "... vs a woody PINE minor 'bonk' (566, right)")
S(kazoo([(0, 60), (0.16, 60), (0.24, 64), (0.5, 66)], 0.55, 0.45, r_(), 5.5), F(580), 0.08, 0.0, "a baffled two-note 'hmm?' (580; a soft kazoo, not a voice)")

# ============================ THE BEDROOM + THE TILT ============================
S(synth_yawn(r_(), F(617) - F(605)), F(605), 0.18, 0.0, "the BEDROOM (hard cut 604): a synth yawn-swoop (605-617; theremin glide + breath, no voice)")
S(G.flump(r_()), F(620), 0.32, 0.2, "the flop: a mattress 'flump' (620) ...")
S(G.boing(r_(), 130, 0.6), F(624), 0.14, 0.2, "... + a spring 'boing' (624)")
for k in range(int((F(656) - F(605)) / 0.5)): S(G.clock_tick(r_(), k % 2 == 1, 1.0), F(605) + k * 0.5, 0.05, 0.55, "a ticking alarm clock (605-656)" if k == 0 else None)
S(G.whoosh(F(16), r_(), F(12), 300, 3000, 0.9, F(4), 0.3), F(640), 0.30, 0, "the NOSE IRIS: an airy 'fwoomp' (640-656) ...")
S(sparkle([79, 83, 86, 91, 95, 98], 0.07, -0.5, 0.2, 0.4, 0.1), F(643), 0.16, 0, "... + a rising shimmer carrying across 656")
S(G.creak(0.5, r_(), 35, 70), F(656), 0.22, 0.0, "the TILT: a slow comic 'creeeak' (656-671) ...")
S(G.rattle(0.35, r_(), 40, np.linspace(1, 0.2, ns(0.35)), heavy=False), F(660), 0.12, -0.4, "... + a sliding clatter (660)")
S(G.creak(1.0, r_(), 22, 48, G.RUBBER), F(662), 0.10, -0.4, "the bottom tunnel's rubbery sag (662-692)")
D(kachunk(r_()), F(682) - 0.075, 0.55, -0.3, "'clocks out': the bottom worker's punch-card KA-CHUNK (680-682) ...")
S(G.ding(r_(), m2f(88), 1.0, 1.0), F(684), 0.12, -0.3, "... + a time-clock 'ding' (684)")
t0w, wb = whistle([(0.0, 0.14, 84, 0.7), (0.2, 0.32, 79, 0.65)], r_())
S(wb, F(690) + t0w, 0.10, -0.5, "a whistled 'bye' two-note (690; a synth whistle)")
for k in range(6): S(G.stroll_step(r_(), 0.4), F(694) + k * 0.24, 0.10 * (1 - 0.12 * k), -0.4 - 0.1 * k, "footsteps walking off left (694-736)" if k == 0 else None)
S(honk(r_()), F(698), 0.12, 0.3, "the top worker's startled 'hup!' honk (698; a synth blat)")
for k, fr_ in enumerate((703, 707, 711)): S(G.clank(r_(), 700 + 60 * k, 1.0), F(fr_), 0.08, 0.35, "ladder clanks (703-711)" if k == 0 else None)
D(kachunk(r_()), F(716) - 0.075, 0.55, 0.3, "'takes over': the top worker punches IN: KA-CHUNK (714-716)")
for k in range(4):
    fr_ = 717 + 16 * k
    if fr_ >= 745: break
    S(bellows(r_(), True), F(fr_), 0.12, 0.4, "the sideways bellows: a squeakier wheeze-pump (717, 733)" if k == 0 else None)

# ============================ THE BUTTON ============================
S(G.scurry(F(832) - F(802), r_(), 22, (1500, 2400)), F(802), 0.22, 0.0, "'running': the NOSE LEGS' light tiny-feet jogging patter tip-tip-tip (802-832) ...")
gal = np.zeros(ns(F(832) - F(802)))
for k in range(27): G._place_mono(gal, G.woodblock(r_(), 1300 if k % 3 == 0 else 1050, 0.9 if k % 3 == 0 else 0.5, 0.08), k * 0.033 + (k // 3) * 0.0)
S(gal * env_t(len(gal), [(0, 1), (0.8, 1), (1.0, 0)]), F(802), 0.08, 0.25, "... + a soft cartoon woodblock gallop")
S(G.flump(r_()), F(834), 0.10, 0.0, "the legs tuck away: a soft 'pomf' (834)")
S(G.ding(r_(), m2f(86), 1.0, 1.3), F(837), 0.20, -0.2, "'TWO SHIFTS': the shift whistle's two-tone as a gentle 'ding ding' chime (837, 844)")
S(G.ding(r_(), m2f(83), 1.0, 1.6), F(844), 0.18, 0.2)
S(G.bloop(260, 900, 0.18, 1.0, 0.06, 0.2), F(880), 0.26, 0.0, "'Follow': the badge's bright friendly 'bloop' pop (880) ...")
S(sparkle([91, 95, 98, 103], 0.05, -0.3, 0.2, 0.6), F(881), 0.16, 0, "... + a sparkle (881)")
S(glock(m2f(100), 0.6, r_(), 0.8), F(906), 0.10, 0.35, "a wink 'ting' (906)")

# ============================ AMBIENCE ============================
n0 = ns(F(189)); amb0 = G.breeze(F(189), r_(), 0.7)[:, :n0] * 0.5
amb0 += pan(G.bird_chirps(F(189), r_(), 0.45), 0.4)[:, :n0] * 0.35
lv = lp(G.crackle(r_(), F(189), 30, (1500, 6000)), 4000)[:n0]; amb0 += pan(lv * (0.6 + 0.4 * smooth_noise(n0, r_(), 0.3)), -0.3) * 0.25
A(amb0, 0.0, 0.30, 0, "the golden street: a breeze, soft generic bird chirps, rustling leaves (0-189)")
n1 = ns(F(402) - F(189)); hq = G.room_tone(F(402) - F(189), r_(), 1.2)
kt = lp(G.kettle(F(402) - F(189), r_()), 3000)[:n1]; hq += np.stack([kt, np.roll(kt, 911)]) * 0.08
A(hq, F(189), 0.30, 0, "NOSE HQ: a warm room tone + a faint kettle hiss (189-402)")
n2 = ns(F(604) - F(477)); labh = G.room_tone(F(604) - F(477), r_(), 1.0) * np.clip((np.arange(n2) / SR - 0.3) / 0.5, 0, 1)[None, :]
A(labh, F(477), 0.30, 0, "the lab: a soft room tone fading up after the dead-quiet beat (487-604)")
n3 = ns(F(747) - F(604)); nt = G.room_tone(F(747) - F(604), r_(), 0.7)
cr = G.crickets(F(747) - F(604), r_(), 3); nt += np.stack([cr, np.roll(cr, 517)]) * 0.05
A(nt, F(604), 0.35, 0, "night: soft crickets + a quiet room (604-747)")
n4 = ns(F(975) - F(747)); amb4 = G.breeze(F(975) - F(747), r_(), 0.6)[:, :n4] * 0.5 + pan(G.bird_chirps(F(975) - F(747), r_(), 0.35), -0.3)[:, :n4] * 0.3
A(amb4, F(747), 0.30, 0, "the street again: breeze + birds (747-975)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(1.3, 31, pre=0.015, hf=0.6), 0.28), "s": (make_ir(0.7, 47, pre=0.006, hf=0.5), 0.22),
      "d": (make_ir(0.7, 47, pre=0.006, hf=0.5), 0.10), "h": (make_ir(1.4, 17, pre=0.02, hf=0.85), 0.20)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    kk = ns(0.004)
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < len(CUTS) - 2: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i])); BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
for k in KINDS:
    b_ = BUS[k]; b_[:, ns(F(972)):] = 0.0; i0, i1 = ns(F(950)), ns(F(972)); b_[:, i0:i1] *= np.linspace(1, 0, i1 - i0)[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_T = float(os.environ.get("HIT_T", -10.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256)[:x.shape[1]] for c in range(2)])
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hit = BUS["h"]
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-2.0 * duck) / 20), 3.0)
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
for a_, b_, lab_ in [(402, 441, "PEAK under voice 402-441"), (441, 477, "PEAK tail 441-477"), (117, 150, "WHOOSH"), (163, 186, "WHEEZE"), (189, 402, "HQ"), (477, 604, "LAB"), (747, 975, "BUTTON")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
