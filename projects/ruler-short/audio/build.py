# Sound for "Human Ruler" (RulerShort), Bean Stories: 30.8333 s (925 frames @ 30 fps), 48 kHz stereo, N = 1480000.
# Adapted from eigengrau-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions are used (vox / babble / eek / hm / whoa ...): the swoon "whooooa" is a synth slide, the sob a bowed synth.
# All melodies are original. No real medical-monitor beeps, no jingles, no OS sounds.
# Cues keyed off /home/user/lookmatch/RULER_BRIEF.md (AUDIO) + story.ts (HEART_0 612, HEART_P 24, HEART_DUB 7, tinyBeat 806 + 16k, CUTS)
# + ../voice/words.json.
# THE CONCEPT: A SUNNY GARDEN SCIENCE FAIR -> A HEARTBEAT.
#   (1) THE TAPE: a springy metallic "zzzip" (filtered noise sweep + ratchet tick train) + a bright "shing" glint.
#   (2) An own bouncy "measuring" theme in F major (pizz oom-pah bass, woodblock off-beats, uke pluck + marimba tune; quarter = 15
#       frames, bar = 60, grid origin frame 4). After THE TURN it drops lower + warmer onto THE HEARTBEAT (75 bpm, 612 + 24k).
#       FOLLOW = the theme's last bars on a grid whose next downbeat is frame 929 == frame 4 of the loop: the loop is a musical bar.
# Hard cuts (67, 272, 593, 794, 839) = per-section buffers with 4 ms ramps; the portal (724-760) is continuous.
# THE LOOP: the beds are circular pure functions of the global time; the last section's tail wraps onto the start; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, organ, cello, theremin, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 925
DUR = TOTAL / FPS; N = 1480000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 30.8333) < 1e-3 and TOTAL * SR // FPS == N == 1480000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261208 + 37)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 67, 272, 593, 794, 839, 925]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a")  # music, sfx (room), sfx dry, the hits (THE PEAK), ambience
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def A(x, t, g=1.0, p=0.0, name=None): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]

# ============================ KIT (own synthesis) ============================
TAPE = [(1850, 30, 1.0), (3300, 36, 0.7), (5200, 40, 0.45), (7600, 45, 0.25)]
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    """a soft filtered-noise air puff (band sweeping lo -> hi or hi -> lo); not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)[:n]
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def pat(r):
    n = ns(0.12); t = np.arange(n) / SR
    sl = bp(r.standard_normal(n), 700, 3500, 2) * np.exp(-t / 0.008) * (1 - np.exp(-t / 0.0006))
    return fades(add(nrm(sl), 0.6 * nrm(thump(r, 180, 90, 1.0, 0.1, 0.03))), 0.0004, 0.03)
def tok(r, f=620):
    return fades(add(nrm(G.woodblock(r, f, 1.0, 0.12)), 0.25 * nrm(bp(r.standard_normal(ns(0.06)), 2000, 8000, 1) * np.exp(-tt(0.06) / 0.015))), 0.0005, 0.02)
def fwip(r, d=0.12, up=True):
    return fades(nrm(G.whoosh(d, r, d * 0.45, 500 if up else 3000, 3000 if up else 500, 0.8, 0.03, 0.4)), 0.002, 0.01)
def pip(r, f, d=0.045):
    t = tt(d); y = np.sin(phase(f * (1 + 0.04 * np.exp(-t / 0.006)))) * np.exp(-t / (d * 0.3)) * (1 - np.exp(-t / 0.0015))
    return fades(y, 0.0005, 0.008)
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0 * (1 - 0.1 * i))
    return sh
def marimba(f, vel=0.7, r=None, dur=0.7):
    """an own marimba-ish bar: fundamental + the tuned 4th / 10th partials, short woody mallet"""
    r = r or rng(0); t = tt(dur); k = (440 / f) ** 0.3
    y = modal(dur, [(f, 1.0, 0.32 * k), (f * 3.99, 0.28 * vel, 0.05), (f * 9.9, 0.08 * vel, 0.012)], r)
    y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0012)), 0.0005, 0.04)
def ratchet(r, d, rate0, rate1, f=1.0):
    """a tape-measure ratchet: a metallic tick train (stick-slip) at a gliding rate"""
    x = G.stick_slip(d, np.linspace(rate0, rate1, 64), r, 0.06)
    y = G.resbank(x, [(a * f, q, g) for a, q, g in TAPE])
    return fades(nrm(y), 0.002, 0.02)
def tape_zip(r, d, up=True, rate=(45, 95), lo=900, hi=6500, stop=True):
    """THE TAPE: a springy metallic 'zzzip' (band-noise sweep + ratchet tick train + a thin steel ring), ending in a 'tock' stop"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fc = lo * (hi / lo) ** (u if up else 1 - u)
    z = shape(colored(n, r, 0.5), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.5) ** 2), 512, 128)[:n]
    rt = fit(ratchet(r, d, rate[0], rate[1]), n)
    ring = np.sin(phase(np.interp(u, [0, 1], [2400, 3300] if up else [3300, 2400]))) * (0.5 + 0.5 * np.sin(TAU * 23 * t))
    env = np.clip(u / 0.08, 0, 1) * np.clip((1 - u) / 0.05, 0, 1)
    y = (0.6 * nrm(z) + 0.7 * rt + 0.12 * ring) * env
    if stop:
        y = add(y, at(0.8 * nrm(G.clank(r, 1500, 1.0)[:ns(0.2)] * np.exp(-tt(0.2) / 0.03) + G.knock(r, 0.7)[:ns(0.2)]), d - 0.01))
    return fades(y, 0.003, 0.03)
def shoe_pop(r):
    """the shoe pops off: a rubbery suction 'pok' + the shoe flumping onto the grass"""
    t = tt(0.25); cork = np.sin(phase(np.geomspace(700, 260, len(t)))) * np.exp(-t / 0.035) * (1 - np.exp(-t / 0.0006))
    return fades(add(nrm(cork), 0.3 * nrm(hp(r.standard_normal(ns(0.004)), 2500)), at(0.55 * lp(G.flump(r), 2500), 0.2)), 0.0003, 0.05)
def sock_squeak(r):
    """a soft cotton sock squeak (a short fuzzy rubbery squeak, filtered)"""
    y = G.squeak(r, 850, 1250, 0.14, 1.0, 40) + 0.25 * bp(r.standard_normal(ns(0.14)), 1500, 6000, 1)[:len(tt(0.14))] * np.sin(np.pi * tt(0.14) / 0.14)
    return fades(lp(nrm(y), 4500), 0.004, 0.03)
def pencil(r, d):
    """the artist's fast pencil scribbles: graphite strokes (grainy band noise + stick-slip grit), rhythmic, varying length"""
    y = np.zeros(ns(d + 0.3)); tm = 0.0
    while tm < d - 0.1:
        L = r.uniform(0.08, 0.2); n = ns(L); tl = np.arange(n) / SR
        g = bp(r.standard_normal(n), 2200, 9000, 2) * (0.6 + 0.4 * smooth_noise(n, r, 40))
        grit = fit(G.resbank(G.stick_slip(L, r.uniform(180, 320), r, 0.3), [(3200, 12, 1.0), (5200, 14, 0.6)]), n)
        env = np.sin(np.pi * tl / L) ** 0.8 * (0.8 + 0.2 * np.sin(TAU * r.uniform(9, 14) * tl))
        G._place_mono(y, (nrm(g) + 0.5 * nrm(grit)) * env * r.uniform(0.6, 1.0), tm)
        tm += L + r.uniform(0.02, 0.07)
    return fades(y, 0.004, 0.04)
def beat1(r, f=58, a=1.0, d=0.32, knock=0.5):
    """one cartoon heart thump: a low sine with a pitch drop + 2nd/3rd harmonics + a soft mid knock (audible on phones)"""
    t = tt(d)
    ph = phase(f * (1 + 0.5 * np.exp(-t / 0.012)))
    y = (np.sin(ph) + 0.35 * np.sin(2 * ph + 0.3) + 0.12 * np.sin(3 * ph + 0.9)) * np.exp(-t / 0.075) * (1 - np.exp(-t / 0.005))
    y += knock * modal(d, [(150, 0.6, 0.03), (240, 0.4, 0.02)], r) * (1 - np.exp(-t / 0.002))
    y += lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.02) * 0.3
    return fades(y * a, 0.0005, 0.06)
def badum(r, big=1.0, knock=0.5):
    """THE HEARTBEAT 'ba-dum': lub at 0, dub HEART_DUB = 7 frames later (softer, a little higher)"""
    return fades(add(nrm(beat1(r, 56, 1.0, 0.34, knock)), at(0.72 * nrm(beat1(r, 66, 1.0, 0.3, knock)), F(7))) * big, 0.0005, 0.06)
def tiny_badum(r):
    """the 3-weeks heart: a tiny cute high 'ba-dum' (two soft round bips)"""
    def bipx(f, d=0.07):
        t = tt(d); y = np.sin(phase(f * (1 - 0.15 * np.clip(t / d, 0, 1)))) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7
        return fades(y, 0.002, 0.01)
    return fades(add(bipx(1180), at(0.7 * bipx(1320, 0.06), F(3))), 0.001, 0.01)
def odometer(r, d):
    """THE BEAT COUNTER spins: a rattling mechanical odometer whirr rising in pitch (geared buzz + a wheel-click train)"""
    n = ns(d); u = np.arange(n) / n
    wh = fit(G.whirr(d, r, 70, 380), n)
    cl = fit(G.resbank(G.stick_slip(d, np.linspace(14, 60, 64), r, 0.05), [(2100, 25, 1.0), (3400, 30, 0.6), (900, 18, 0.5)]), n)
    env = np.interp(u, [0, 0.06, 0.9, 1], [0, 1, 1, 0])
    return fades((0.6 * nrm(wh) + 0.7 * nrm(cl)) * env, 0.005, 0.03)
def sunset_swell(d, r):
    """THE SUNSET: a warm descending synth swell 'whooom' (a pad sliding down a major third + a falling filtered air)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    out = np.zeros((2, n))
    for j, m in enumerate((46, 53, 58, 62, 65, 69)):
        f = m2f(m + 4) * 2 ** (-4 * np.clip(u / 0.7, 0, 1) ** 1.3 / 12) * (1 + 0.004 * (j - 2.5) / 2.5)
        ph = phase(f); y = sum(np.sin(k * ph + j) / k ** 1.3 for k in range(1, 7))
        p_ = -0.6 + 1.2 * j / 5; out[0] += y * np.cos((p_ + 1) * np.pi / 4); out[1] += y * np.sin((p_ + 1) * np.pi / 4)
    out = np.stack([lp(c, 1400) for c in out])
    wh = fit(nrm(G.whoosh(d, r, d * 0.25, 2500, 300, 1.0, d * 0.5, 0.15)), n)
    env = np.clip(u / 0.25, 0, 1) ** 1.5 * np.interp(u, [0, 0.4, 1], [1, 1, 0]) ** 1.2
    return fades((out / (np.abs(out).max() + 1e-9) + 0.35 * wh[None, :]) * env[None, :], 0.02, 0.05)
def portal_swirl(r, d):
    """THE PORTAL warm rising 'whoomp' swirl INTO the chest: rising filtered noise with a circling pan + a rising low sine, landing soft"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    fc = 180 * (1600 / 180) ** (u ** 1.5)
    z = shape(colored(n, r, 0.8), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, fc)[None, :]) / 0.6) ** 2), 1024, 256)[:n]
    z = nrm(z) * (0.75 + 0.25 * np.sin(TAU * (2 + 5 * u) * t))
    lo = np.sin(phase(98 * 2 ** (2 * u ** 1.5))) * 0.5
    env = np.clip(u / 0.25, 0, 1) ** 1.5 * np.interp(u, [0, 0.75, 1], [1, 1, 0.1])
    m = (z + lo) * env; p = np.sin(TAU * (0.5 + 1.2 * u) * t) * 0.6
    return fades(np.stack([m * np.cos((p + 1) * np.pi / 4), m * np.sin((p + 1) * np.pi / 4)]), 0.02, 0.06)
def peek_iris(r):
    """the brass PEEK WINDOW iris-open: a sliding metal 'shhk' + rivet 'clink'"""
    sc = G.creak(0.3, r, 300, 520, G.SMALLMETAL, [(0, 0), (0.2, 1), (0.8, 0.6), (1, 0)], 0.1, 0.12)
    return fades(add(nrm(sc), at(0.7 * nrm(G.clink(r, 2900)), 0.3), at(0.4 * nrm(G.clink(r, 3600)), 0.34)), 0.003, 0.05)
def organ_sting(r, d=1.2):
    """THE SOAP-OPERA SWOON STING (own): a big tremulant organ swell on Bb minor (add9) over a low F, with tremolo strings + a
    cymbal swell; melodramatic, wide vibrato"""
    org = organ([m2f(m) for m in (41, 53, 58, 61, 65, 70, 72)], d, 0.9, r, att=0.025, rel=0.5, leslie=6.2)
    n = org.shape[1]; t = np.arange(n) / SR; mx = np.abs(org).max()
    vib = 1 + 0.25 * np.sin(TAU * 6.2 * t) * np.clip((t - 0.15) / 0.3, 0, 1)
    swell = np.interp(t, [0, 0.03, 0.25, 0.9, d, d + 0.5], [0, 0.8, 0.7, 1.0, 0.9, 0])
    str_ = np.zeros(n)
    for m in (65, 70, 73, 77):
        G._place_mono(str_, cello(m2f(m), d, 0.8, r, att=0.06, rel=0.4, vib=30, trem=9.0, accent=0.6), 0.0)
    cy = fit(nrm(cymbal(0.5, r, 1.6, 0.7)), n)
    y = org * (swell * vib)[None, :] + (0.55 * nrm(str_) * np.interp(t, [0, 0.05, d + 0.4], [0, 1, 0.6]) + 0.2 * cy)[None, :] * mx
    return fades(y, 0.002, 0.2)
def dun_stab(r):
    """the hard-cut soap 'DUN!': a short low organ stab (D minor over a low D, own voicing)"""
    o = organ([m2f(m) for m in (38, 50, 57, 62, 65)], 0.35, 0.9, r, att=0.01, rel=0.35, leslie=6.5)
    return fades(o + 0.3 * np.stack([fit(nrm(thump(r, 110, 50, 1.0, 0.5, 0.1)), o.shape[1])] * 2) * np.abs(o).max(), 0.001, 0.1)
def sob_strings(r, d):
    """the wobbly violin-ish synth sob under the flutter: a bowed high line with a wide sobbing vibrato + falling slides"""
    y = np.zeros(ns(d + 0.8)); tm = 0.0
    for m, L in ((77, 0.16), (76, 0.16), (74, 0.3)):
        G._place_mono(y, cello(m2f(m), L, 0.9, r, att=0.03, rel=0.12, vib=45, glide=-0.6, accent=0.5, bright=1.4), tm); tm += L + 0.02
    return fades(nrm(y), 0.005, 0.1)
def swoon_slide(r, d):
    """the swoon 'whooooa' (a synth theremin tone gliding down over an octave, wobbling): never a voice"""
    y = theremin([(0, 81), (0.12, 82), (d, 66)], d, 0.8, r, vib=6.5, vib_c=55, att=0.05, rel=0.15)
    return fades(lp(y, 5000), 0.005, 0.05)
def deckchair(r):
    """THE DECKCHAIR LANDING: a big cartoon canvas 'FWUMP' (low thud + cloth whoosh) + a canvas/wood creak + a spring 'boing'"""
    d = 1.3; n = ns(d); t = np.arange(n) / SR
    th = thump(r, 120, 42, 1.0, 0.6, 0.14)
    cloth = bp(colored(n, r, 0.5), 200, 4500, 1) * np.exp(-((t - 0.03) / 0.07) ** 2)
    cr = G.creak(0.45, r, 90, 60, G.WOOD, [(0, 0), (0.2, 1), (1, 0)], 0.15, 0.05)
    bo = G.boing(r, 140, 0.9)
    y = add(1.0 * nrm(th), 0.6 * nrm(cloth), at(0.35 * nrm(cr), 0.08), at(0.45 * nrm(bo), 0.05), 0.4 * nrm(G.flump(r)))
    return fades(np.tanh(1.5 * nrm(y)), 0.0005, 0.15)
def twinkle_hearts(r):
    y = np.zeros((2, ns(2.0)))
    for k, m in enumerate((84, 88, 91, 93, 96, 91, 88)):
        place(y, pan(G.harp(m2f(m), 0.6, r, 0.9), 0.6 * np.sin(1.7 * k)), 0.11 * k, 0.8 - 0.06 * k)
    return y
def footsteps(r, frames, scuff=0.3):
    y = np.zeros(ns(F(frames[-1] - frames[0]) + 0.5))
    for k, fr_ in enumerate(frames): G._place_mono(y, nrm(G.stroll_step(r, scuff)) * (0.85 + 0.15 * (k % 2)), F(fr_ - frames[0]))
    return fades(lp(hp(y, 150), 4000), 0.002, 0.05)
def cloth_stretch(r, d):
    y = G.creak(d, r, 40, 70, [(700, 6, 1.0), (1500, 8, 0.6), (3000, 10, 0.3)], [(0, 0), (0.3, 1), (0.8, 0.8), (1, 0)], 0.3, 0.25)
    return fades(nrm(y), 0.01, 0.05)
def held(f0, f1, ms, r, amp_pts):
    """the try-it pause: a soft held tone (very quiet)"""
    n_ = ns(F(f1) - F(f0)); T_ = f0 + np.arange(n_) / SR * FPS
    h = sum(np.sin(phase(np.full(n_, m2f(m)) * (1 + 0.002 * smooth_noise(n_, r, 1.5)))) / (1 + j) for j, m in enumerate(ms))
    h = lp(h, 800) * np.interp(T_, [p[0] for p in amp_pts], [p[1] for p in amp_pts])
    return np.stack([h, np.roll(h, 300)])
def soft_tick(r, f=3600):
    t = tt(0.03); y = bp(r.standard_normal(len(t)), f * 0.8, f * 2.5, 1) * np.exp(-t / 0.003) + 0.3 * np.sin(phase(np.full(len(t), f))) * np.exp(-t / 0.004)
    return fades(y, 0.0003, 0.008)

# ============================ MUSIC (own; F major; quarter = 15 frames, bar = 60, grid origin frame 4) ============
ORG = 4
CHF = {"F": (41, [65, 69, 72]), "Bb": (46, [65, 70, 74]), "C7": (36, [64, 67, 70]), "Gm": (43, [67, 70, 74])}
PROGF = ["F", "Bb", "F", "C7", "F", "Bb", "Gm", "C7"]
THEME = [(0, 72, 1), (1, 77, 1), (3, 76, 1), (4, 74, 1), (6, 72, 2),
         (8, 69, 1), (9, 70, 1), (10, 72, 1), (12, 65, 2), (14, 67, 2),
         (16, 72, 1), (17, 77, 1), (19, 79, 1), (20, 81, 1), (22, 79, 1), (23, 77, 1),
         (24, 76, 2), (26, 72, 2), (28, 74, 1), (29, 76, 1), (30, 77, 2),
         (32, 72, 1), (33, 77, 1), (35, 76, 1), (36, 74, 1), (38, 72, 2),
         (40, 69, 1), (41, 70, 1), (42, 74, 1), (44, 72, 2), (46, 70, 2),
         (48, 70, 1), (49, 74, 1), (51, 79, 1), (52, 77, 1), (54, 74, 1), (55, 70, 1),
         (56, 77, 1), (57, 76, 1), (58, 74, 1), (59, 72, 1), (60, 70, 1), (61, 69, 1), (62, 67, 1), (63, 70, 1)]  # own 8-bar bouncy theme
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def garden(f0, f1, vol=1.0, fade=None, tune=True, origin=ORG, warm=False):
    """the bouncy measuring theme: pizz oom-pah bass on the quarters, woodblock 'tok' off-beats, a uke chop on 2 + 4,
    the tune on uke pluck + marimba (warm=True: + a soft pad per bar, the tune on celesta)"""
    j0 = int(np.ceil((f0 - origin) / 15))
    for j in range(j0, 10 ** 6):
        fr_ = origin + 15 * j
        if fr_ >= f1: break
        bar = j // 4; b = j % 4; bm, ch = CHF[PROGF[bar % 8]]; v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        m = bm + 12 + (0, 7, 0, 7)[b] - (12 if b % 2 and bm > 42 else 0)
        M(pan(pluck(m2f(m), 0.75 if b % 2 == 0 else 0.55, r_(), 0.3, 0.3, 0.2), -0.15), F(fr_), 0.10 * v)
        if f0 <= fr_ + 7.5 < f1:
            M(pan(G.woodblock(r_(), 1250 if b % 2 else 950, 1.0, 0.1), 0.35), F(fr_ + 7.5), 0.022 * v)
        if b in (1, 3):
            for jj, mm in enumerate(ch): M(pan(pluck(m2f(mm), 0.5, r_(), 0.16, 0.7, 0.15), 0.25 - 0.12 * jj), F(fr_) + 0.004 * jj, 0.03 * v)
        if warm and b == 0:
            a = max(fr_, f0); e = min(fr_ + 60, f1)
            if e - a > 6: M(pad([m2f(x - 12) for x in ch] + [m2f(bm + 12)], F(e - a) + 0.05, 0.55, r_(), 0.15, 0.4, 1300, 7), F(a), 0.045 * v)
    if tune:
        for c in range(int((f0 - origin) // 480) - 1, int((f1 - origin) // 480) + 2):
            for o, m, dl in THEME:
                fr_ = origin + 480 * c + 7.5 * o
                if f0 - 0.01 <= fr_ < f1:
                    v = lvl(fr_, vol, fade)
                    if v <= 0.01: continue
                    if warm: M(pan(celesta(m2f(m + 12), 0.5, r_(), 0.9), 0.2), F(fr_), 0.05 * v)
                    else: M(pan(marimba(m2f(m + 12), 0.7, r_(), 0.6), 0.2), F(fr_), 0.05 * v)
                    M(pan(pluck(m2f(m), 0.65, r_(), 0.3 + 0.1 * dl, 0.65, 0.18), -0.05), F(fr_) + 0.003, 0.05 * v)

garden(0, 146, 1.0, fade=([0, 4, 20, 60, 130, 143, 146], [0.0, 0.35, 0.5, 0.75, 0.7, 0.1, 0.0]))
ev(F(4), "MUSIC: the bouncy measuring theme (F major, own: pizz oom-pah, woodblock off-beats, uke + marimba tune) enters low (4); out by 146")
ev(F(148), "PAUSE 1 (148-195): NO melody: the garden bed + a soft held tone + small ticks + the tape gags")
garden(205, 318, 1.0, fade=([205, 214, 300, 314, 318], [0.3, 0.8, 0.8, 0.1, 0.0]))
ev(F(205), "MUSIC: the theme bounces back after MATCH (205-318)")
ev(F(320), "PAUSE 2 (320-365): NO melody: the bed + held tone + ticks + a tiny strain creak")
garden(366, 574, 1.0, fade=([366, 380, 500, 574], [0.25, 0.8, 0.85, 0.8]))
for j, mm in enumerate((65, 69, 72, 77)): M(pan(pluck(m2f(mm), 0.7, r_(), 0.6, 0.7, 0.15), 0.2 - 0.12 * j), F(574) + 0.012 * j, 0.06)
M(pan(marimba(m2f(84), 0.8, r_(), 0.6), 0.2), F(574), 0.06); M(pan(marimba(m2f(89), 0.8, r_(), 0.9), 0.2), F(581.5), 0.07)
M(pan(pluck(m2f(41 + 12), 0.8, r_(), 0.8, 0.3, 0.2), -0.15), F(581.5), 0.12, 0, "the theme rounds off: a little 'ta-DA' F cadence (574-581) ringing into the cut 593")
for j, mm in enumerate((65, 69, 72, 77)): M(pan(pluck(m2f(mm), 0.7, r_(), 0.8, 0.7, 0.15), 0.2 - 0.12 * j), F(581.5) + 0.012 * j, 0.06)
# THE TURN: lower + warmer, on the heart grid (612 + 24k): warm pads, celesta on the lubs from the peek window
HP, H0 = 24, 612
for a_, b_, ch, v in ((626, 650, (46, 53, 57, 62, 65), 0.05), (650, 688, (46, 53, 57, 62, 65), 0.006), (688, 736, (38, 50, 57, 60, 65), 0.05),
                      (736, 794, (41, 48, 57, 60, 64), 0.06)):
    M(pad([m2f(m) for m in ch], F(b_ - a_), 0.6, r_(), 0.35 if a_ != 650 else 0.2, 0.25, 900, 6), F(a_), v,
      0, "the score shifts warmer + lower: a warm low pad on the heart (626-794: Bbmaj7 -> held soft in PAUSE 3 -> Dm9 -> Fmaj9)" if a_ == 626 else None)
for k, m in ((4, 77), (5, 76), (6, 72), (7, 74), (8, 77), (9, 79), (10, 76)):
    fr_ = H0 + HP * k
    if fr_ < 794: M(pan(celesta(m2f(m + 12), 0.5, r_(), 1.2), 0.2), F(fr_), 0.045, 0, "celesta on the heartbeat (708-780, own)" if k == 4 else None)
# FOLLOW: the warm reprise on a grid whose next downbeat is 929 == frame 4 (THE LOOP is one musical bar line)
garden(841, 925, 0.8, fade=([841, 850, 920, 925], [0.35, 0.7, 0.75, 0.75]), origin=929 - 480, warm=True)
ev(F(841), "MUSIC: FOLLOW: the theme's warm reprise (low, pad + celesta; Gm -> C7 turnaround) whose next downbeat is 929 == frame 4: THE LOOP lands on bar 0")

# ============================ AMBIENCE (circular golden bed; dusk; the heart room) ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
ra = rng(777)
bz = G.breeze(nB / SR, ra, 1.0, 0.15, 700)[:, :nB]; bz /= np.abs(bz).max() + 1e-9
brd = fit(G.bird_chirps(nB / SR, ra, 0.35, "sparrow"), nB); brd2 = fit(G.bird_chirps(nB / SR, ra, 0.12, "blackbird"), nB)
tn = np.arange(nB) / SR
ins = bp(colored(nB, ra, 0.5), 4800, 7500, 2) * (0.6 + 0.4 * np.sin(TAU * 0.13 * tn))  # far summer insects hiss
hum = np.sin(TAU * 210 * tn + 3 * np.sin(TAU * 0.7 * tn)) * (0.5 + 0.5 * smooth_noise(nB, ra, 0.6)) * 0.4  # a passing bumble
gold = (0.5 * bz + pan(lp(nrm(brd), 7000), 0.5) * 0.16 + pan(lp(nrm(brd2), 6000), -0.5) * 0.10
        + np.stack([ins, np.roll(ins, 480)]) / (np.abs(ins).max() + 1e-9) * 0.05 + pan(hum, -0.3) * 0.03)
gold = circ(gold, XL)
dusk = G.breeze(DUR + 0.1, ra, 1.0, 0.1, 500)[:, :N]; dusk /= np.abs(dusk).max() + 1e-9
crk = np.stack([G.crickets(DUR + 0.1, ra, 3)[:N], G.crickets(DUR + 0.1, ra, 3)[:N]]); crk /= np.abs(crk).max() + 1e-9
ff = np.zeros((2, N)); rr = rng(31); tm = F(600)
while tm < DUR - 0.2:  # firefly twinkles: tiny glassy pings
    place(ff, pan(glock(rr.uniform(2600, 4200), 0.4, rr, 0.5), rr.uniform(-0.8, 0.8)), tm, rr.uniform(0.3, 0.8)); tm += rr.uniform(0.35, 0.9)
dusk = 0.45 * dusk + 0.12 * crk + 0.05 * ff / (np.abs(ff).max() + 1e-9)
room = np.stack([lp(colored(N, ra, 1.4), 300) for _ in range(2)]); room /= np.abs(room).max() + 1e-9
FR = np.arange(N) / SR * FPS
gk = np.interp(FR, [0, 145, 152, 192, 200, 318, 324, 362, 370, 595, 625, 839, 840, 925], [1, 1, .45, .45, 1, 1, .45, .45, 1, 1, 0, 0, 1, 1])
dk = np.interp(FR, [0, 595, 625, 648, 652, 684, 690, 736, 748, 794, 795, 839, 840], [0, 0, 1, 1, .6, .6, 1, 1, 0, 0, .7, .7, 0])
rk = np.interp(FR, [0, 736, 748, 794, 795], [0, 0, 1, 1, 0])
amb = gold * gk[None, :] + dusk * dk[None, :] + 0.6 * room * rk[None, :]
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    A(amb[:, a_:b_], F(CUTS[i]), 1.0, 0, "the golden garden bed: soft breeze + sparrows + a far blackbird + summer insects + a passing bumble (CIRCULAR: 924 -> 0), dipped in the pauses" if i == 0 else None)
ev(F(595), "AMB: the dusk fades in (595-625): crickets + firefly twinkles (pause 3 dipped)")
ev(F(736), "AMB: THE HEART ROOM (736-794): a cosy muffled inside hush")
ev(F(839), "AMB: FOLLOW: the golden garden bed again (= frame 0's bed, phase-continuous)")

# ============================ SFX ============================
# 1 THE HOOK (0-67)
S(G.shing(r_()), F(21), 0.10, 0.2, "the glint 'SHING' along the ruler bands (21-33)")
S(sparkle([96, 100, 103], 0.04, -0.2, 0.2, 0.5, 0.8), F(25), 0.03, 0.2)
S(add(pluck(m2f(72), 0.8, r_(), 0.4, 0.7, 0.15), at(pluck(m2f(77), 0.9, r_(), 0.6, 0.7, 0.15), F(4))), F(23), 0.06, -0.1, "a proud 'ta-da' pluck (23)")
S(tape_zip(r_(), F(50) - F(42), up=False, rate=(60, 120)), F(42), 0.13, 0.25, "the bands ZIP into the case 'zzzzip-CLACK' (42-50)")
S(G.bloop(420, 900, 0.15, 1.0, 0.05, 0.2), F(48), 0.06, 0.0, "the point 'boop' (48)")
# 2 THE WORKBENCH (67-272)
S(shoe_pop(r_()), F(68), 0.09, -0.3, "HARD CUT 67: the SHOE POPS OFF 'pok' + flumps on the grass (68-75)")
S(breath(r_(), F(84) - F(70), 400, 1600, True, 0.15), F(70), 0.06, -0.1, "the leg swing 'whff' (70-84)")
S(sock_squeak(r_()), F(78), 0.06, -0.1, "the SOCK SQUEAK as the foot slides up (78)")
S(add(nrm(G.knock(r_(), 1.0)), 0.8 * nrm(thump(r_(), 160, 70, 1.0, 0.3, 0.06))), F(84), 0.18, 0.0, "the foot lands: a wooden THUMP on the bench (84)")
S(G.boing(r_(), 330, 0.5), F(85), 0.06, 0.15, "the TOE WIGGLE 'boing' (85) ...")
S(G.nyik(r_(), 1500, True), F(88), 0.04, 0.2, "... + toe squeaks (88, 91)"); S(G.nyik(r_(), 1650, False), F(91), 0.035, 0.2)
S(pat(r_()), F(110), 0.11, 0.0, "the forearm laid down 'pat' (110)")
S(add(glock(m2f(96), 0.6, r_(), 0.8), 0.3 * fit(pip(r_(), 4200), ns(0.8))), F(117), 0.05, 0.3, "a bright 'ting' at the wrist (117) ...")
S(glock(m2f(89), 0.6, r_(), 0.9), F(130), 0.05, -0.3, "... and 'tong' at the elbow (130)")
S(tok(r_()), F(140), 0.08, 0.35, "the slate 'tok' chalk-thunk (140)")
M(held(146, 197, (53, 60, 65), r_(), [(146, 0), (156, 1), (186, 1), (197, 0)]), F(146), 0.0025, 0, "PAUSE 1: a soft held tone (F + C + F, very quiet, 146-197)")
S(tape_zip(r_(), F(158) - F(150), up=True, rate=(70, 140), stop=True), F(150), 0.11, 0.0, "PAUSE 1: the TAPE MEASURE SNAPS out 'zzip-TOCK' (150-158)")
for k, fr_ in enumerate((155, 165, 175, 185)):
    if fr_ in (165, 175): S(add(nrm(G.tick(r_(), 3200, 0.004, 1.0)), 0.5 * nrm(pip(r_(), 2600))), F(fr_), 0.035, -0.3 if fr_ == 165 else 0.3,
                            "PAUSE 1: the end-marker 'tik' (165, 175)" if fr_ == 165 else None)
    else: S(soft_tick(r_()), F(fr_), 0.012, 0.4, "PAUSE 1: small ticks every 10 frames (155-185)" if k == 0 else None)
S(G.nyik(r_(), 1700, True), F(180), 0.015, 0.1, "PAUSE 1: a tiny toe squeak (180)")
S(fwip(r_(), 0.16, False), F(193), 0.04, 0.3, "the slate 'fwip' out (193)")
S(add(nrm(G.stamp(r_())), 0.6 * nrm(G.knock(r_(), 1.0)), at(0.3 * nrm(G.powder_puff(r_())), 0.02)), F(201), 0.24, 0.0,
  "'Same length': the MATCH STAMP, a chunky rubber-stamp 'THUNK' + dust puff (201)")
S(add(glock(m2f(84), 0.8, r_(), 0.8), at(glock(m2f(91), 0.8, r_(), 1.0), F(5))), F(203), 0.06, 0.2, "... + a happy 'ding-ding' (203, 208)")
S(add(G.blip(700, 1050, 0.08, 1.0), at(G.blip(700, 1050, 0.08, 1.0), F(7))), F(234), 0.035, 0.2, "the smug eyebrow 'bwip-bwip' (234-241)")
S(G.nyik(r_(), 1500, True), F(246), 0.03, 0.1, "the toe wiggle squeak (246)")
# 3 THE FENCE (272-593)
S(G.whoosh(F(300) - F(276), r_(), F(292) - F(276), 300, 2200, 0.9, 0.08, 0.3), F(276), 0.10, 0, "HARD CUT 272: the arms-stretch 'whoosh' (276-300) ...")
S(cloth_stretch(r_(), F(300) - F(281)), F(281), 0.04, 0, "... + a cloth stretch (281-300)")
S(tok(r_()), F(312), 0.08, 0.35, "the slate 'tok' (312)")
M(held(318, 368, (53, 60, 67), r_(), [(318, 0), (328, 1), (358, 1), (368, 0)]), F(318), 0.0025, 0, "PAUSE 2: a soft held tone (F + C + G, very quiet, 318-368)")
for k, fr_ in enumerate(range(325, 362, 10)): S(soft_tick(r_(), 3400), F(fr_), 0.012, -0.4 + 0.25 * k, "PAUSE 2: small ticks every 10 frames (325-355)" if k == 0 else None)
S(G.creak(0.6, r_(), 55, 80, G.RUBBER, [(0, 0), (0.4, 1), (1, 0)], 0.12, 0.02), F(334), 0.012, 0.0, "PAUSE 2: a tiny strain 'nnngh' creak (334, synth rubber, not a voice)")
S(tok(r_(), 560), F(370), 0.05, 0.35, "the slate 'tok' out (370)")
S(tape_zip(r_(), F(410) - F(375), up=True, rate=(40, 85), lo=700, hi=5500), F(375), 0.12, 0, "the tape ZIPS fingertip to fingertip: a long 'zzzzzzip' (375-410)")
S(G.flap(r_(), 0.2, 1.0, 400, 4000), F(418), 0.07, 0.0, "the tape drops 'flap' (418)")
for p_, lo_ in ((-0.4, 400), (0.4, 450)):
    S(add(nrm(G.whoosh(F(438) - F(426), r_(), F(434) - F(426), lo_, 2800, 0.7, 0.04, 0.3)), 0.6 * nrm(ratchet(r_(), F(438) - F(426), 35, 60))), F(426), 0.10, p_,
      "THE 90 deg SWING: two whooshes + 'tick-tick-tick' ratchets as the sides swing up (426-438)" if p_ < 0 else None)
S(add(nrm(G.clank(r_(), 1100, 1.0)), 0.8 * nrm(G.knock(r_(), 1.0))), F(440), 0.13, 0.0, "the square closes 'CLACK' (440) ...")
S(sparkle([77, 81, 84, 89], 0.03, -0.2, 0.15, 0.7, 1.0), F(440), 0.05, 0, "... + a bright chord (F major glocks, 440)")
S(pip(r_(), 2800, 0.06), F(460), 0.04, 0.3, "the '1 cm' magnifier 'pip' (460)")
S(add(nrm(G.creak(F(476) - F(467), r_(), 70, 160, G.WOOD, [(0, 0), (0.3, 1), (1, 0.4)], 0.12, 0.03)), 0.4 * nrm(G.squeak(r_(), 1100, 1600, F(9), 1.0, 30))), F(467), 0.06, 0.0,
  "the TIPTOE creak (467-476) ...")
S(G.ding(r_(), m2f(93), 1.0, 1.2), F(476), 0.07, 0.15, "... + a 'DING' as his hair touches the top (476)")
S(add(*(at(G.blip(m2f(m), m2f(m) * 1.02, 0.06, 1.0), 0.06 * j) for j, m in enumerate((81, 84, 81, 89)))), F(482), 0.025, 0.2, "a smug little trill (482)")
S(footsteps(r_(), [500, 506, 512, 518, 524], 0.4), F(500), 0.06, -0.4, "the artist bustles in (footsteps 500-524) ...")
S(add(nrm(G.woodblock(r_(), 700, 1.0, 0.12)), at(nrm(G.woodblock(r_(), 820, 1.0, 0.12)), F(4))), F(524), 0.06, -0.2, "... the easel 'clack-clack' (524-528)")
S(pencil(r_(), F(585) - F(530)), F(530), 0.05, -0.15, "the PENCIL SCRATCH: fast rhythmic scribbles (530-585, ducked under the voice)")
S(add(nrm(G.whoosh(0.3, r_(), 0.08, 300, 1800, 0.9, 0.12, 0.2)), 0.5 * nrm(fit(G.flap(r_(), 0.2, 1.0, 500, 3000), ns(0.3)))), F(552), 0.06, -0.1, "the '500 YEARS' ribbon 'fwoomp' (552-560)")
S(add(nrm(G.switch_click(r_())), 0.5 * nrm(G.tick(r_(), 2500, 0.004, 1.0))), F(578), 0.05, -0.2, "the pencil thumbs-up 'chk' (578)")
# 4 THE TURN + THE PORTAL + THE HEART ROOM (593-794)
D(breath(r_(), 0.7, 1500, 500, False, 0.1), F(593), 0.03, 0, "HARD CUT THE TURN (593): a hush")
M(sunset_swell(F(628) - F(595), r_()), F(595), 0.13, 0, "THE SUNSET 'whooom': a warm descending synth swell as the sun ducks behind the hill (595-628)")
S(sparkle([91, 96, 98, 103], 0.05, 0.2, -0.15, 0.6, 1.0), F(615), 0.025, 0, "a soft shimmer on the last flare (615-623)")
BEATS = []
for k in range(0, 20):
    fr_ = H0 + HP * k
    if fr_ >= 794: break
    if fr_ in (708, 732): continue  # cleared for the BIG ba-dum on 'heart' (719)
    g = float(np.interp(fr_, [612, 629, 650, 684, 700, 740, 760, 790], [0.03, 0.06, 0.05, 0.05, 0.09, 0.12, 0.16, 0.17]))
    BEATS.append(fr_); S(badum(r_(), 1.0, 0.5 if fr_ < 740 else 0.7), F(fr_), g, 0,
                         "THE HEARTBEAT 'ba-dum' (612 + 24k, dub +7): faint at the sunset, growing from 'Make a fist', BIG in the heart room" if k == 0 else None)
S(badum(r_(), 1.0, 0.9), F(719), 0.17, 0, "'HEART' (719): the big clear BA-DUM (the grid beats 708 / 732 make room for it)")
S(breath(r_(), 0.28, 500, 1800, True, 0.05), F(629), 0.05, 0.3, "the hand raise 'whff' (629)")
S(G.creak(0.18, r_(), 120, 60, [(400, 6, 1.0), (900, 8, 0.7), (2000, 10, 0.4)], [(0, 0), (0.2, 1), (1, 0)], 0.25, 0.1), F(638), 0.06, 0.3, "the FIST squeeze 'crrk' (638)")
S(tok(r_()), F(642), 0.07, 0.35, "the slate 'tok' (642)")
M(held(648, 690, (41, 48, 53), r_(), [(648, 0), (656, 1), (682, 1), (690, 0)]), F(648), 0.0025, 0, "PAUSE 3 (650-685): only the soft heartbeat + a very low held tone")
S(peek_iris(r_()), F(689), 0.07, 0.0, "the PEEK WINDOW iris-open: a brass 'shhk-clink' (689-700)")
S(add(pip(r_(), 2400, 0.05), at(pip(r_(), 2400, 0.05), F(4))), F(706), 0.035, 0.2, "the comparison rings 'pip-pip' (706, 710) ...")
S(G.ding(r_(), m2f(88), 1.0, 1.0), F(714), 0.04, 0.2, "... + the '=' 'ding' (714)")
S(portal_swirl(r_(), F(760) - F(724)), F(724), 0.10, 0, "THE PORTAL: the warm rising 'whoomp' swirl INTO the chest (724-760, continuous, no gate)")
for fr_ in [b for b in BEATS if b >= 756]:
    S(G.whoosh(0.35, r_(), 0.1, 250, 900, 1.0, 0.15, 0.05), F(fr_ + 2), 0.035, 0.3, "the pipes' gentle 'whoosh' on each beat (756, 780)" if fr_ == 756 else None)
S(odometer(r_(), F(790) - F(765)), F(765), 0.08, -0.3, "'nonstop': the BEATS COUNTER spins, a rattling odometer whirr rising in pitch (765-790)")
S(G.switch_click(r_()), F(775), 0.04, 0.25, "the heart's thumbs-up 'click' (775)")
S(G.plip(r_()), F(778), 0.04, 0.3, "the sweat drop 'plip' (778)")
# 5 THE PEAK (794-839): everything cut dead except the heartbeat (louder, closer)
H(dun_stab(r_()), F(794), 0.75, 0, "HARD CUT THE PEAK (794): a soap-opera organ 'DUN!' stab")
for fr_ in (804, 828):
    S(badum(r_(), 1.0, 0.8), F(fr_), 0.20, 0, "the heartbeat LOUDER + closer (804, 828)" if fr_ == 804 else None)
S(G.bloop(300, 1100, 0.2, 1.0, 0.06, 0.2), F(806), 0.07, 0.35, "the thought-bubble 'bloop' (806)")
for k, fr_ in enumerate(range(806, 839, 16)):
    S(tiny_badum(r_()), F(fr_ + 1), 0.05, 0.4, "the 3-WEEKS heart: a tiny cute high 'ba-dum' (806, 822, 838)" if k == 0 else None)
H(organ_sting(r_(), 1.2), F(817), 0.5, 0, "'BORN' (817-819): THE SOAP-OPERA SWOON STING: own Bbm(add9)/F organ swell + tremolo strings + cymbal swell")
H(sob_strings(r_(), F(830) - F(816)), F(816), 0.30, 0.2, "the wobbly violin-ish synth sob under the flutter (816-830)")
H(swoon_slide(r_(), F(832) - F(822)), F(822), 0.28, -0.2, "the swoon 'whooooa' slide down (822-832, a synth tone)")
S(twinkle_hearts(r_()), F(824), 0.05, 0, "harp-like twinkle hearts orbiting (824+)")
H(deckchair(r_()), F(832), 1.0, 0, "THE DECKCHAIR LANDING (832): the LOUDEST hit, a cartoon 'FWUMP' + canvas creak + spring 'boing' (CUT DEAD at 839)")
# 6 FOLLOW + THE LOOP (839-925)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.4 * nrm(fit(G.tick(r_(), 4000, 0.002, 1.0), ns(0.18)))), F(841), 0.10, 0.3, "HARD CUT FOLLOW: the FOLLOW sign 'bloop' (841) ...")
S(sparkle([93, 98, 101, 105], 0.045, 0.1, 0.15, 0.6), F(845), 0.04, 0.3, "... + sparkle (845-851)")
for fr_, g in ((852, 0.05), (876, 0.03)): S(badum(r_(), 1.0, 0.5), F(fr_), g, 0, "a soft heartbeat under FOLLOW, fading (852, 876)" if fr_ == 852 else None)
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(884), 0.05, 0.35, "the wink 'ting' (884)")
S(G.whoosh(F(904) - F(893), r_(), F(898) - F(893), 1100, 250, 0.8, 0.1, 0.2), F(893), 0.07, 0.3, "the sign 'swoosh' down (893-903)")
S(add(nrm(G.clank(r_(), 1300, 1.0)), 0.6 * nrm(G.knock(r_(), 1.0))), F(905), 0.08, -0.2, "the case flick 'clack' (905)")
S(G.boing(r_(), 260, 0.6), F(907), 0.08, 0, "the 'boing' spring into the star pose (907-915)")
S(tape_zip(r_(), F(921) - F(911), up=True, rate=(70, 130), stop=False), F(911), 0.10, -0.2, "the bands 'zzzip-unspool' along his limbs (911-921)")
S(G.shing(r_()), F(919), 0.07, 0.2, "THE LOOP: the glint 'shing' (919), ringing over the seam = frame 0's sound")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.14), "s": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.10),
      "d": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.05), "h": (make_ir(1.1, 17, pre=0.015, hf=0.85), 0.14)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 925 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(925) - 0.001, "THE LOOP 924 -> 0: no fade; the garden bed is circular; the C7 turnaround + shing tails wrap onto frame 0's bar 0")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.0)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_REL = float(os.environ.get("HIT_REL", 2.0)); AMB_T = float(os.environ.get("AMB_T", -33.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
PAD = ns(0.5)
def ext(x): return np.concatenate([x[..., -PAD:], x, x[..., :PAD]], axis=-1)
def crop(y): return y[..., PAD:PAD + N]
TIME_E = np.arange(N + 2 * PAD) / SR; duck_e = ext(duck)
def carve(x, depth_db=5.0):
    dk_ = lambda T: np.interp(T, TIME_E[::256], duck_e[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk_(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    xe = ext(x); return crop(np.stack([shape(xe[c], g, 2048, 256)[:xe.shape[1]] for c in range(2)]))
def regate(y, x):
    on = ndimage.maximum_filter1d((np.abs(x).max(0) > 1e-9).astype(float), ns(0.002), mode="wrap")
    return y * ndimage.uniform_filter1d(on, ns(0.001), mode="wrap")[None, :]
# the hits: scaled so THE PEAK's max momentary = the voice's max momentary + HIT_REL dB (the sting clearly audible over the voice)
mv0 = momentary(v, 0.1); mh0 = momentary(BUS["h"], 0.1)
pk = slice(int(F(812) / 0.1), int(F(839) / 0.1))
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0[pk].max())) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-1.0 * duck) / 20), 2.0)
m, s, a, hm = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"])
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous (sample N-1 flows into 0)
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 67, "HOOK"), (67, 146, "FOOT"), (148, 195, "PAUSE1"), (197, 272, "MATCH"), (272, 318, "STRETCH"), (320, 365, "PAUSE2"),
                     (365, 593, "SQUARE+ART"), (593, 650, "TURN"), (650, 685, "PAUSE3"), (685, 794, "HEART"), (794, 839, "PEAK"), (839, 925, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", "voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
for a_, b_ in ((150, 193), (322, 362), (652, 684)):
    mo = momentary(mix[:, ns(F(a_)):ns(F(b_))], 0.1)
    print(f"PAUSE {a_}-{b_} momentary max", round(float(mo.max()), 1), "median", round(float(np.median(mo)), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
for lab_, a_, b_ in (("DUN 794", 794, 804), ("STING 817-830", 817, 830), ("FWUMP 832", 832, 839)):
    print(lab_, "hit momentary", round(float(mh[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1), "| voice momentary", round(float(mv[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
