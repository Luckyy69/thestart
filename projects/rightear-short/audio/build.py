# Sound for "Right Ear" (RightEarShort), Bean Stories: 23.633 s (709 frames @ 30 fps), 48 kHz stereo, N = 1134400.
# Adapted from blink-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app sound, no real song, jingle, club track or game-show sample). No sfx_gen voice functions are used
# (the "psst" is filtered noise; the "aww", "ooh", sigh, "meh" and "hm-hm" are plain synth tones / plucks). Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/RIGHTEAR_BRIEF.md (AUDIO) + src/videos/rightear/story.ts (BEAT, CUTS, hookAt, arrowAt, friendAt,
# scientistAt, strangerAt, earTagAt, yesAt, neonAt, pathAt, workerAt, memeAt, endAt) + ../voice/words.json.
# THE SCORE: a cheeky, warm, playful original cue in G major at 81.24 BPM, EXACTLY 32 beats per loop (beat b at b * 35450 samples):
#   STREET (shots 1, 4): plucky synth bass + Rhodes-ish keys + finger snaps (+ light kit, muted funk guitar stabs, warm pad in shot 4) and the
#   sly sing-song "psst, guess what" motif; the club groove leaks through the wall (low-passed 400 Hz, -18 dB).
#   CLUB (shot 2): four-on-the-floor at double time (162.5 BPM on the same grid), claps, offbeat hats, a bright synth riff, the motif woven
#   in; THE PAUSE 346-389 a sadder Cm chord + a filtered riser. HEAD (shot 3): keys + pad + glassy plucks + a gentle pulse, a bright G
#   resolve on the stamp 506, a bouncy pizz dance 512-545. Shot 4 the theme back fuller, a keys run building into frame 0's HIT (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, brass, celesta, sub_bass, synth_lead, fm_bell, snare, cymbal)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 709
DUR = TOTAL / FPS; N = 1134400
assert TOTAL * SR // FPS == N == 1134400 and abs(DUR - 709 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 32
assert N % NB == 0 and N // NB == 35450
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 1709)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 108, 389, 545, 709]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True):
    x = np.asarray(x, float)
    if norm: x = x / (np.abs(x).max() + 1e-12)
    x = pan(x, p) if x.ndim == 1 else x
    i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None): put("k", x, t, g, p, ("STING: " + name) if name else None)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def norm2(x): return x / (np.abs(x).max() + 1e-9)
def band(n, r, fc, width=0.8, slope=0.4):
    """noise through a moving gaussian band (fc: T -> Hz)"""
    return shape(colored(n, r, slope), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / width) ** 2), 512, 128)[:n]

# ============================ KIT (own synthesis) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def tik(r, f=2600, g=1.0):
    t = tt(0.05)
    y = np.sin(TAU * f * t) * np.exp(-t / 0.006) + 0.5 * hp(r.standard_normal(len(t)), 3500) * np.exp(-t / 0.0012)
    return fades(y * g, 0.0003, 0.01)
def pen_tick(r):
    """a crisp clipboard pen tick: a tiny scratch + a short filtered click"""
    t = tt(0.06)
    y = bp(r.standard_normal(len(t)), 2500, 9000, 2) * np.interp(t, [0, 0.004, 0.018, 0.03, 0.06], [0, 1, 0.5, 0, 0])
    y = y + 0.7 * fit(tik(r, 3300), len(t))
    return fades(y, 0.0005, 0.01)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def zing_up(r, d=0.22, f0=1800, f1=7200, g=1.0, trem=0.0):
    """a fast RISING glassy chirp (sine + inharmonic glass partials) + an optional tremolo shimmer tail"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = ndimage.uniform_filter1d(f0 * (f1 / f0) ** (u ** 0.8), ns(0.002))
    ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2.76 * ph + 0.4) + 0.18 * np.sin(5.4 * ph + 1.0)
    y += 0.25 * hp(r.standard_normal(n), 6000) * u
    env = np.clip(t / 0.006, 0, 1) * np.interp(u, [0, 0.7, 1], [0.6, 1.0, 0.0]) ** 1.2
    tl = 0.35 + 0.5 * (trem > 0)
    tail = modal(tl, [(min(f1, 9000), 0.3, 0.08 + 0.15 * (trem > 0)), (min(f1 * 1.5, 14000), 0.15, 0.05 + 0.1 * (trem > 0))], r)
    if trem: tail = tail * (0.45 + 0.55 * np.abs(np.sin(TAU * trem * tt(tl))))[:len(tail)]
    return fades(add(y * env, at(tail, d * 0.9)) * g, 0.001, 0.04)
def chord_stab(r, ms, d=0.35):
    t = tt(d + 0.2); y = np.zeros(len(t))
    for m in ms:
        for dt in (-8, 8):
            ph = phase(np.full(len(t), m2f(m) * 2 ** (dt / 1200)))
            y += sum(np.sin(k * ph) / k for k in range(1, 16)) * np.exp(-t / (d * 0.5)) * np.clip(t / 0.01, 0, 1)
    return fades(lp(y, 3500), 0.002, 0.08)
def tri_synth(pts, d, cut=1200, vib=0.0, vib_rate=5.5, formant=None):
    """a soft filtered-triangle synth glide (NOT a voice). pts = [(t, Hz)]"""
    t = tt(d); f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + vib * np.sin(TAU * vib_rate * t)); ph = phase(f)
    y = sum(((-1) ** k) * np.sin((2 * k + 1) * ph) / (2 * k + 1) ** 2 for k in range(7))
    y = lp(y, cut)
    if formant: y = peq(y, formant, 5, 1.4)
    return fades(y * np.sin(np.pi * t / d) ** 0.6, 0.01, 0.05)
def psst(r, d=0.2, g=1.0):
    """THE PSST (synth, NOT a voice): a short 'p' transient (band-limited noise pop) + a 150-250 ms 'sst' hiss (band ~3-7 kHz, sweeping down)"""
    L = ns(d + 0.08); y = np.zeros(L); tp = tt(0.012)
    y[:len(tp)] += bp(r.standard_normal(len(tp)), 700, 2600, 2) * np.exp(-tp / 0.0025) * 0.8
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [6800, 4200]), 0.45, 0.0)
    env = np.clip(t / 0.018, 0, 1) * np.clip((d - t) / 0.07, 0, 1) ** 1.3
    i0 = ns(0.025); y[i0:i0 + n] += 0.9 * nrm(z) * env
    return fades(lp(y, 9500) * g, 0.0005, 0.02)
def twinkles(r, k=4, d=0.3, ms=(91, 95, 98, 103, 100), p0=0.3, p1=-0.1, g=1.0):
    """3-5 tiny glassy twinkles (celesta + glock pings), panned p0 -> p1"""
    y = np.zeros((2, ns(d + 0.9)))
    for j in range(k):
        u = j / max(1, k - 1); x = add(celesta(m2f(ms[j % len(ms)]), 0.6, r, 0.8), 0.4 * glock(m2f(ms[j % len(ms)] + 12), 0.5, r, 0.5))
        place(y, pan(x, p0 + (p1 - p0) * u), d * u + float(r.uniform(0, 0.015)), 1.0 - 0.15 * u)
    return fades(y, 0.001, 0.08)
def psst_tw(r, d=0.2, k=4, p=0.25):
    """the full signature: psst + twinkles (stereo)"""
    y = np.zeros((2, ns(d + 1.2))); place(y, pan(nrm(psst(r, d)), p), 0.0, 1.0)
    place(y, twinkles(r, k, d * 1.1, p0=p - 0.1, p1=p + 0.2), 0.05, 0.28)
    return y
def blip_note(f0, f1, d, g=1.0, duty=0.35):
    """a tiny soft square-ish blip (few odd+even harmonics) gliding f0 -> f1"""
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)
def spring(r, f0=520, d=0.45, wob=14):
    """a tiny springy 'boing-oing' synth wobble"""
    t = tt(d); f = f0 * (1 + 0.28 * np.exp(-t / (d * 0.4)) * np.sin(TAU * wob * t)); ph = phase(f)
    y = np.sin(ph) + 0.35 * np.sin(2 * ph + 0.5) + 0.12 * np.sin(3.01 * ph)
    return fades(y * np.exp(-t / (d * 0.35)) * np.clip(t / 0.004, 0, 1), 0.001, 0.04)
def snapf(r, g=1.0):
    """a finger snap: a bright noise crack + a tiny 2.2 kHz body"""
    t = tt(0.08)
    y = bp(r.standard_normal(len(t)), 1800, 6500, 2) * np.exp(-t / 0.008) + 0.5 * np.sin(TAU * 2200 * t) * np.exp(-t / 0.004)
    return fades(y * g, 0.0003, 0.01)
def clap(r, g=1.0):
    t = tt(0.2); y = np.zeros(len(t))
    for k, o in enumerate((0.0, 0.009, 0.018, 0.027)):
        i = ns(o); m = len(t) - i; tc = np.arange(m) / SR
        y[i:] += bp(r.standard_normal(m), 900, 5000, 2) * np.exp(-tc / (0.004 if k < 3 else 0.05))
    return fades(y * g, 0.0003, 0.02)
def kick(r, g=1.0): return thump(r, 130, 46, g, 0.28, 0.055)
def hatf(r, g=1.0, d=0.05): return G.hat(r, g, d, 0.01)
def rim(r, g=1.0): return fades(add(nrm(G.woodblock(r, 1650, 1.0, 0.05)), 0.4 * nrm(tik(r, 3400))) * g, 0.0003, 0.01)
def tom(r, f=170, g=1.0):
    d = 0.35; t = tt(d)
    y = modal(d, [(f, 1.0, 0.14), (f * 1.5, 0.4, 0.07), (f * 2.4, 0.2, 0.04)], r, glide=0.12)[:len(t)]
    y += bp(r.standard_normal(len(t)), 1500, 6000, 1) * np.exp(-t / 0.003) * 0.4
    return fades(y * g, 0.0003, 0.05)
def tup(r): return fades(add(nrm(thump(r, 220, 120, 1.0, 0.12, 0.025)), 0.3 * nrm(G.flap(r, 0.06, 1.0, 400, 3000))), 0.0005, 0.03)
def fwip(r): return add(nrm(G.whoosh(0.18, r, 0.05, 1200, 4000, 0.7, 0.06, 0.3)), 0.5 * nrm(G.bloop(900, 400, 0.12, 1.0, 0.04, 0.1)))

# ============================ THE SCORE (ORIGINAL) ============================
@lru_cache(maxsize=None)
def keys(m, vel=0.6, dur=0.8):
    """a soft Rhodes-ish electric piano tone (FM tine + a warm body)"""
    f = m2f(m); x = fm_bell(f, dur + 0.4, vel, 1.0, 1.4, 0.12, dur * 0.55) + 0.3 * fm_bell(f, dur + 0.4, vel, 14.0, 0.25, 0.02, 0.05)
    return lp(x, 4500)
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.5, bright=0.45):
    return pluck(m2f(m), vel, rng(int(m * 997 + vel * 100 + dur * 10)), dur, bright, 0.18)
@lru_cache(maxsize=None)
def sbass(m, dur=0.3, vel=0.8):
    """a plucky synth bass: round sub + a short filtered pluck on top"""
    y = add(sub_bass(m2f(m), dur, vel, 0.05, 0.15), 0.35 * lp(pluck(m2f(m), vel, rng(m), dur + 0.1, 0.6, 0.12), 1400))
    return fades(y, 0.001, 0.02)
@lru_cache(maxsize=None)
def gstab(ms, vel=0.6):
    """a muted funk guitar stab (short palm-muted chord pluck)"""
    y = add(*[pluck(m2f(m), vel, rng(m * 7), 0.16, 0.35, 0.12) for m in ms])
    t = tt(0.16); return fades(bp(fit(y, len(t)), 250, 3200, 1) * np.exp(-t / 0.05), 0.001, 0.02)
@lru_cache(maxsize=None)
def riff(m, d=0.14, vel=0.6):
    return synth_lead(m2f(m), d, vel, rng(m * 3), 3600, 0.004, 0.06, 12.0, 0.0)
@lru_cache(maxsize=None)
def glass(m, vel=0.6, dur=0.9):
    r = rng(m * 11); return add(celesta(m2f(m), vel, r, dur), 0.35 * glock(m2f(m + 12), vel * 0.6, r, dur * 0.6))

CHD = {"G": (43, (62, 67, 71)), "Em": (40, (64, 67, 71)), "C": (36, (64, 67, 72)), "D": (38, (62, 66, 69)), "D7": (38, (60, 66, 69)),
       "Am": (45, (64, 69, 72)), "Cm": (36, (63, 67, 72)), "Em9": (40, (66, 67, 71)), "Cmaj7": (36, (64, 67, 71))}

def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    """grid-aligned steps of s beats inside [b0, b1)"""
    k0 = int(np.ceil(b0 / s - 1e-9)); k1 = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1)]

# ---- THE STREET THEME (shots 1 + 4; one circular buffer)
THEME = np.zeros((2, N))
street_plan = [(0, 2, "G", "sparse"), (2, 4, "Em", "sparse"), (4, 6, "C", "sparse"), (6, 8, "D", "sparse"),
               (24, 26, "G", "full"), (26, 28, "Em", "full"), (28, 30, "C", "full"), (30, 32, "D7", "full")]
for b0, b1, ch, mode in street_plan:
    root, tri = CHD[ch]; d = (b1 - b0) * BEAT_SEC
    C(THEME, pad([m2f(x - 12) for x in tri], d, 0.18 if mode == "sparse" else 0.24, r_(), att=0.3, rel=0.5, warm=900), b0, 1.0)
    for b in steps(b0, b1, 0.5):
        o = b - b0; on = abs(o % 1) < 1e-6; rr = r_()
        # plucky bass: root on the beat, a fifth / octave bounce on the "and"
        C(THEME, sbass(root + (0 if on else (7 if int(o * 2) % 4 == 1 else 12)), 0.22, 0.8 if on else 0.6), b, 0.42 if on else 0.28, -0.05)
        # comping keys on beats 1 + the "and" of 2 (a laid-back skip)
        if abs(o - 0) < 1e-6 or abs(o - 1.5) < 1e-6:
            for m in tri: C(THEME, keys(m - 12, 0.45, 0.5), b, 0.08, 0.15)
        # finger snaps on 2 + 4 (the off beats of the 2-beat chord span)
        if abs(o - 1) < 1e-6: C(THEME, snapf(rr), b, 0.16, 0.35)
        if mode == "full":
            if on: C(THEME, kick(rr), b, 0.25)
            C(THEME, hatf(rr), b + 0.25, 0.05, -0.3)
            if abs(o - 1) < 1e-6: C(THEME, rim(rr), b, 0.06, 0.1)
            if not on: C(THEME, gstab(tuple(tri), 0.6), b + 0.25 * (int(o * 2) % 2), 0.11, 0.4)
THEME_MOTIF = [(0, .5, 74), (.5, .25, 71), (.75, .25, 74), (1, .5, 76), (1.5, .5, 74), (2, .25, 71), (2.25, .25, 69), (2.5, .5, 67), (3, .5, 71), (3.5, .5, 69),
               (4, .5, 72), (4.5, .25, 71), (4.75, .25, 72), (5, .5, 76), (5.5, .5, 74), (6, .5, 69), (6.5, .25, 71), (6.75, .25, 72), (7, 1, 74)]
for off, gain in ((0, 0.24), (24, 0.3)):
    for b, db, m in THEME_MOTIF:
        if off == 24 and b >= 7: continue   # shot 4's last bar becomes the run into frame 0
        C(THEME, keys(m, 0.62, max(0.3, db * BEAT_SEC * 1.3)), off + b, gain, -0.12)
        C(THEME, glass(m + 12, 0.45, 0.5), off + b, gain * 0.25, 0.2)
# the keys run building into frame 0 (THE LOOP) + a riser + a swell
for j, m in enumerate((67, 69, 71, 72, 74, 76, 78, 79)): C(THEME, keys(m, round(0.45 + 0.05 * j, 2), 0.3), 31 + j / 8, 0.22, 0.2 - 0.05 * j)
C(THEME, pan(riser(r_(), F(19), 300, 5000), 0) * 0.05, fb(690))
C(THEME, pad([m2f(x) for x in (50, 57, 62, 66)], F(31), 0.2, r_(), att=0.9, rel=0.05, warm=1400), fb(678), 0.6)

# ---- THE CLUB GROOVE (shot 2 loud; shots 1 + 4 muffled through the wall; one circular buffer)
CLUB = np.zeros((2, N))
club_seq = ["G", "Em", "C", "D"]
pause0 = fb(346); now_b = fb(389)
for k in range(16):
    b0 = 2 * k; ch = club_seq[k % 4]
    segs = [(b0, b0 + 2, ch)]
    if b0 <= pause0 < b0 + 2: segs = [(b0, pause0, ch), (pause0, b0 + 2, "Cm")]
    elif pause0 < b0 and b0 < now_b: segs = [(b0, b0 + 2, "Cm")]
    for s0, s1, c in segs:
        root, tri = CHD[c]; d = (s1 - s0) * BEAT_SEC; sad = c == "Cm"
        C(CLUB, pad([m2f(x - 12) for x in tri], d, 0.22 if sad else 0.16, r_(), att=0.05 if not sad else 0.2, rel=0.3, warm=1600), s0, 1.0)
        for b in steps(s0, s1, 0.25):
            o = round((b % 2) * 4) % 8; rr = r_()   # 8 sixteenth-grid steps per 2 grid beats (= one double-time bar)
            if o % 2 == 0: C(CLUB, kick(rr), b, 0.5)              # four-on-the-floor at double time
            if o in (2, 6): C(CLUB, clap(rr), b, 0.22, 0.05)      # claps on double-time 2 + 4
            if o % 2 == 1: C(CLUB, hatf(rr, 1.0, 0.06), b, 0.09, -0.25)
            else: C(CLUB, hatf(rr, 1.0, 0.03), b, 0.03, 0.3)
            if o % 2 == 1: C(CLUB, sbass(root + 12 + (0 if o != 7 else 7), 0.12, 0.85), b, 0.4, 0.0)   # offbeat synth bass
            pat = (12, None, 19, 12, None, 24, 19, None) if not sad else (12, None, 15, None, 12, None, None, None)
            if pat[o] is not None:
                m_ = root + pat[o] + 24
                if not sad and pat[o] == 19: m_ = tri[2]
                C(CLUB, riff(int(m_), 0.12, 0.6), b, 0.11 if not sad else 0.08, 0.25 if o % 2 else -0.25)
# the cheeky motif woven into the club (bright bell, beats 8-16)
for b, db, m in THEME_MOTIF:
    C(CLUB, fm_bell(m2f(m + 12), 0.6, 0.5, 3.5, 1.2, 0.05, 0.25), 8 + b, 0.07, -0.2)
C(CLUB, pan(riser(r_(), F(389 - 352), 250, 4000), 0) * 0.06, fb(352))
ev(0, f"MUSIC: THE SCORE (original cheeky, warm, playful cue, G major, {BPM:.2f} BPM, 32 beats / loop): frame 0 = a downbeat; STREET: plucky synth bass + Rhodes-ish keys + finger snaps + warm pad, the sly sing-song 'psst, guess what' motif; the CLUB groove MUFFLED through the wall (low-passed 400 Hz, -18 dB)")
ev(F(108), "MUSIC: HARD CUT 108 INSIDE THE CLUB: the original bouncy groove OPENS UP loud + bright (four-on-the-floor at double time 162.5 BPM, claps, offbeat hats + synth bass, a bright synth riff; the motif woven in on a bell 190-262), ducked -10 dB under every word")
ev(F(346), "MUSIC: THE PAUSE 346-389: the groove keeps going on a sadder Cm chord + a filtered riser 352-389")

# ---- THE HEAD (shot 3): the curious "inside the head" variation
HEAD = np.zeros((2, N))
stamp_b = fb(506); dance_b = fb(512)
head_plan = [(16, 19.5, "Em9"), (19.5, 21.5, "Cmaj7"), (21.5, stamp_b, "D"), (stamp_b, 26, "G")]
for b0, b1, ch in head_plan:
    root, tri = CHD[ch]; d = (b1 - b0) * BEAT_SEC; bright = ch == "G"
    C(HEAD, pad([m2f(x - 12) for x in tri], d, 0.26 if not bright else 0.3, r_(), att=0.4 if not bright else 0.02, rel=0.4, warm=1000 if not bright else 1600), b0, 1.0)
    for b in steps(b0, b1, 0.5):
        o = b - b0; on = abs(o % 1) < 1e-6; rr = r_()
        if not (bright and b >= dance_b):
            C(HEAD, sub_bass(m2f(root), 0.25, 0.6), b, 0.3 if on else 0.12)        # the gentle pulse
            arp = (tri[0] + 12, tri[1] + 12, tri[2] + 12, tri[1] + 12)[int(round(o * 2)) % 4]
            C(HEAD, glass(arp, 0.5, 0.7), b, 0.06, 0.35 - 0.7 * (int(round(o * 2)) % 2))   # glassy plucks
            if on and int(o) % 2 == 0:
                for m in tri: C(HEAD, keys(m - 12, 0.4, 0.9), b, 0.07, -0.1)
        else:   # THE HAPPY DANCE 512-545: a bouncy pizz figure + bass + snaps
            seq = (67, 71, 74, 71, 76, 74, 71, 74)
            for h in (0, 0.25):
                C(HEAD, pz(seq[int(round((o + h) * 4)) % 8], 0.6, 0.3, 0.55), b + h, 0.2, 0.3 - 0.6 * (h > 0))
            if on: C(HEAD, sbass(43 + (12 if int(round(o)) % 2 else 0), 0.2, 0.85), b, 0.4)
            if not on: C(HEAD, snapf(rr), b, 0.12, 0.35)
C(HEAD, chord_stab(r_(), [55, 62, 67, 71, 74, 79], 0.8) * np.ones((2, 1)), stamp_b, 0.15)
C(HEAD, pan(riser(r_(), F(545 - 530), 400, 4500), 0) * 0.05, fb(530))
ev(F(389), "MUSIC: HARD CUT 389 THE TURN: the club CUTS OUT -> a soft, curious, slightly muffled 'inside the head' variation (Em9 -> Cmaj7 -> D: Rhodes-ish keys + warm pad + glassy plucks + a gentle sub pulse)")
ev(F(506), "MUSIC: 'brain' 506: a BRIGHT RESOLVING G chord with the stamp; THE HAPPY DANCE 512-545: a bouncy pizzicato figure + plucky bass + snaps; a riser 530-545")
ev(F(545), "MUSIC: HARD CUT 545: the cheeky theme back brighter + fuller (+ light kit + muted funk guitar stabs); the club muffled again")
ev(F(676), "MUSIC: 676-708: pad swell + riser + a Rhodes-ish keys run up the G scale INTO frame 0's downbeat + HIT (THE LOOP)")

def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
lc = lambda x, f: np.stack([lp(lp(x[c], f), f) for c in range(2)])
lt = lambda x: integrated(x)
CLUB = room(CLUB, 0.9, 0.12, 5)
HEAD = room(lc(HEAD, 3200), 0.8, 0.2, 11)
gT = 10 ** ((lt(THEME[:, :ns(F(108))]) - lt(CLUB)) / 20)
CLUB = CLUB * gT   # loudness-matched to the street theme
MUFF = lc(CLUB, 400) * 10 ** (-18 / 20) * 1.6
tN = np.arange(N) / SR; FR = tN * FPS
MUS = np.zeros((2, N))
for i, (src, g) in enumerate(((THEME + MUFF, 1.0), (CLUB, 10 ** (5 / 20)), (HEAD, 0.75), (THEME + MUFF, 1.08))):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    MUS[:, a_:b_] = src[:, a_:b_] * g
del THEME, CLUB, HEAD, MUFF

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(1709)
# THE STREET at golden hour: a soft distant traffic wash, a light breeze, far tone-based bird chirps (circular 708 -> 0)
traffic = np.stack([lp(colored(nB, ra, 1.2), 500) * (0.75 + 0.25 * smooth_noise(nB, ra, 0.15)) for _ in range(2)])
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.12, 900))
birds = np.stack([lp(G.bird_chirps(nB / SR, ra, 0.4, "sparrow"), 6000) for _ in range(2)])
street = circ(0.55 * norm2(traffic) + 0.3 * brz + 0.06 * norm2(birds), XL)
# THE CLUB: a crowd-like warm noise bed (filtered, no voices) + the room's low end
crowd = np.stack([bp(colored(N, ra, 0.8), 250, 2200, 1) * (0.8 + 0.2 * smooth_noise(N, ra, 0.7)) for _ in range(2)])
low = st(lp(colored(N, ra, 1.5), 120))
clubamb = 0.6 * norm2(crowd) + 0.35 * norm2(low)
# THE HEAD: a warm small-room tone + the neon's gentle hum (flick-on 389-397 with ONE dip at 392, then steady)
roomt = norm2(G.room_tone(N / SR, ra, 1.1))
ph = phase(np.full(N, 120.0) * (1 + 0.002 * np.sin(TAU * 0.4 * tN)))
hum = lp(np.sin(ph) + 0.5 * np.sin(2 * ph + 0.4) + 0.25 * np.sin(3 * ph + 1) + 0.12 * np.sin(5 * ph), 1500)
hum += 0.05 * bp(colored(N, ra, 0.3), 2500, 7000, 1)
hum_lv = np.interp(FR, [389, 390, 391, 392, 393, 397, 506, 512, 520, 709], [0.0, 0.85, 0.8, 0.35, 0.5, 1.0, 1.0, 1.25, 1.0, 1.0])
headamb = 0.6 * (0.5 * roomt + 0.4 * st(norm2(hum) * hum_lv))
sec = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where((sec == 0) | (sec == 3), street, np.where(sec == 1, clubamb, headamb))
del traffic, brz, birds, street, crowd, low, clubamb, roomt, headamb
ev(0, "AMB: THE STREET at golden hour (shots 1/4, CIRCULAR 708 -> 0): a soft distant traffic wash, a light breeze, far tone-based sparrow chirps")
ev(F(108), "AMB: THE CLUB 108-389: a crowd-like warm noise bed (filtered noise, no voices) + the room's low end")
ev(F(389), "AMB: THE HEAD 389-545: a warm small-room tone + THE NEON HUM (flicks on 389-397, ONE dip at 392, steady; a happy swell on the stamp 506-520)")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low thump + a bright sly 'psst' sparkle (quick airy filtered-noise swish + a tiny glassy pluck chord); peak < 40 ms"""
    y = np.zeros((2, ns(1.2)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    pc = np.zeros(ns(1.2))
    for m in (67, 74, 79, 83): G._place_mono(pc, fit(pz(m, 0.8, 0.8, 0.6), ns(1.2)), 0.0)
    place(y, pan(nrm(pc), 0.1), 0.0, 0.42)
    place(y, pan(nrm(psst(r, 0.17)), 0.25), 0.0, 0.45)
    place(y, twinkles(r, 4, 0.22, p0=0.15, p1=0.45), 0.01, 0.22)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
# 1 THE STREET (0-107)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight low thump + a sly 'psst' swish (filtered noise) + tiny glassy G pluck chord + twinkles (peak < 40 ms)")
bw = add(blip_note(700, 660, 0.11), at(blip_note(470, 400, 0.2), 0.13))
S(bw, F(10), 0.1, -0.15, "'favor?' 10: the dead-phone 'bwoop' (a tiny descending two-note low-battery synth blip, NOT an OS sound) ...")
S(pad([m2f(x) for x in (64, 67, 71)], 0.6, 0.5, r_(), att=0.25, rel=0.4, warm=1200).sum(0) * fit(np.interp(tt(1.0), [0, 1], [1.0, 0.94]), ns(1.0)), F(11), 0.05, 0,
  "... + a pleading 'aww' pad swell (synth, NOT a voice) 11-40")
S(G.whoosh(F(20), r_(), F(10), 250, 1400, 0.9, 0.1, 0.15), F(28), 0.03, 0, "the glide 28-48: a soft whoosh")
S(nrm(G.bzzzt(r_(), 0.27)) * np.linspace(0.2, 1, ns(0.27)) ** 2, F(54), 0.04, 0.2, "the arrow re-lights 54-62: a soft rising electrical buzz ...")
K(add(fm_bell(m2f(96), 1.2, 0.8, 3.5, 1.5, 0.05, 0.4), 0.5 * glock(m2f(91), 0.6, r_(), 0.8)), F(62), 0.13, 0.2, "... + a bright 'ting' ping ON 62")
D(psst_tw(r_(), 0.22, 4, 0.25), F(63), 0.55, 0, "'right ear' 63-71: THE PSST (synth 'p' transient + 220 ms 'sst' hiss 6.8 -> 4.2 kHz, panned toward the friend's ear) + 4 glassy twinkles")
S(spring(r_(), 560, 0.45), F(71), 0.12, 0.25, "'ear' 71: the ear-wiggle 'boing-oing' (tiny springy synth wobble) ...")
D(pz(79, 0.6, 0.35, 0.4), F(71), 0.08, 0.1, "... + the arrow 'boop' (soft pluck)")
K(add(glock(m2f(83), 0.6, r_(), 1.0), at(glock(m2f(88), 0.6, r_(), 1.2), 0.11)), F(76), 0.09, 0.3, "the friend's smile 76: a warm two-note chime")
S(riser(r_(), F(12), 400, 4500), F(96), 0.045, 0, "96-107: a short riser into the cut")
# 2 THE CLUB (108-388)
S(band(ns(1.0), r_(), lambda T: np.interp(T, [0, 1.0], [400, 2500]), 0.9) * np.sin(np.pi * tt(1.0) / 1.0) ** 1.5, F(140), 0.06, 0,
  "'nightclubs' 146: a crowd-like whoosh swell (synth noise, peak 146)")
D(psst_tw(r_(), 0.18, 3, 0.3), F(165), 0.25, 0, "'asked' 165: a tiny psst (softer) ...")
for fr_ in (166, 168): D(pen_tick(r_()), F(fr_), 0.6, -0.2, f"... CLIPBOARD TICK {fr_} (crisp pen tick: short filtered click)")
S(G.plip(r_()), F(172), 0.12, 0.3, "the 'R' tag pop 172: a light 'plip'")
S(G.bloop(250, 900, 0.18, 1.0, 0.06, 0.2), F(204), 0.13, 0.1, "'favor' 204: the bubble pop (a round 'bloop') ...")
D(add(pz(83, 0.6, 0.3, 0.5), at(pz(86, 0.6, 0.4, 0.5), 0.07)), F(206), 0.06, 0.15, "... + a tiny '?' pluck")
S(breath(r_(), 0.27, 3000, 900, False, 0.02), F(214), 0.05, 0.1, "the bubble away 214-222: a soft 'fff'")
S(G.whoosh(F(22), r_(), F(11), 250, 1400, 0.9, 0.2, 0.15), F(210), 0.03, 0, "the glide 210-232: a soft whoosh")
D(psst_tw(r_(), 0.18, 3, 0.3), F(240), 0.22, 0, "the psst 240-250 (soft)")
S(G.plip(r_()), F(255), 0.12, 0.3, "'right ear' 255: the 'R' pop again (plip) ...")
D(pen_tick(r_()), F(258), 0.6, -0.2, "... + a CLIPBOARD TICK 258")
arp = np.zeros(ns(0.45))
for j, m in enumerate((67, 71, 74, 79, 83, 86, 91, 95)): G._place_mono(arp, blip_note(m2f(m), m2f(m) * 1.01, 0.08, 0.6 + 0.05 * j), j * 0.034)
sw = band(ns(F(9)), r_(), lambda T: np.geomspace(500, 6000, len(T)), 0.6) * np.linspace(0, 1, ns(F(9))) ** 1.5
S(add(nrm(arp), 0.35 * nrm(sw)), F(284), 0.15, 0.3, "'yes' 295: THE SCOREBOARD RISE 284-292 (a fast rising synth sweep + an ORIGINAL rising blip arpeggio) ...")
ding2 = add(fm_bell(m2f(88), 1.6, 0.9, 3.5, 2.2, 0.08, 0.6), at(fm_bell(m2f(93), 1.6, 0.9, 3.5, 2.2, 0.08, 0.7), 0.12))
H(ding2, F(295), 0.5, 0.3, "THE 'DING-DING!' ON 295 (two bright bell-like FM tones)")
S(zing_up(r_(), 0.2, 2400, 8800, trem=12), F(296), 0.06, 0.4, "... + a sparkle")
for fr_ in (290, 302): D(lp(G.woodblock(r_(), 950, 1.0, 0.06), 3000), F(fr_), 0.05, 0.3, f"A's happy nod {fr_}: a soft woodblock tap")
S(tri_synth([(0, 300), (0.35, 520)], 0.4, 1400, 0.01, 5.0), F(298), 0.06, -0.1, "the scientist's impressed 'ooh' 298 (a rising synth glide, NOT a voice)")
D(psst_tw(r_(), 0.2, 3, -0.3), F(312), 0.2, 0, "the lean to B 312-322: a soft psst")
S(G.plip(r_()), F(323), 0.12, -0.35, "the 'L' plip 323")
trb = np.zeros(ns(1.5))
for j, (fr_, m, d) in enumerate(((326, 60, 0.15), (330.5, 59, 0.15), (335, 58, 0.15), (339.5, 57, 0.62))):
    x = brass(m2f(m), d, 0.55, r_(), "soft" if j < 3 else "soft", scoop=-30, rel=0.08, fall=(-0.6 if j == 3 else 0))
    G._place_mono(trb, x, F(fr_ - 326))
vib = np.ones(len(trb)); i3 = ns(F(13.5)); vib[i3:] = 0.75 + 0.25 * np.sin(TAU * 6.0 * np.arange(len(trb) - i3) / SR)
trb = lp(trb * vib, 2600)
# the last note's pitch vibrato: re-synth with a wobbling brass via a short frequency modulation of a tri_synth layer
trb = add(nrm(trb), 0.25 * at(tri_synth([(0, m2f(57) * 2), (0.6, m2f(57) * 2 * 0.97)], 0.62, 1600, 0.012, 6.0), F(13.5)))
K(fades(trb, 0.003, 0.08), F(326), 0.24, -0.3, "'left' 333: a SAD TROMBONE (synthesized brass-ish 'wah-wah-wah-waaah', 4 descending notes 326-346, vibrato on the last) ...")
D(add(lp(pz(43, 0.7, 0.3, 0.3), 1200), at(lp(pz(41, 0.7, 0.4, 0.3), 1200), 0.16)), F(336), 0.1, -0.35, "... + B's 'meh' (a low two-note 'mm-mm' pluck, NOT a voice)")
S(add(nrm(tri_synth([(0, 420), (F(24), 260)], F(24), 900, 0.008, 4.0)), 0.5 * nrm(breath(r_(), F(24), 1800, 500, False, 0.15))), F(356), 0.05, -0.3,
  "THE PAUSE: the sad face's sigh 356-380 (a soft descending breathy synth, NOT a voice)")
# 3 THE HEAD (389-544)
bz = add(nrm(G.bzzzt(r_(), 0.3)), 0.6 * nrm(G.crackle(r_(), 0.3, 160, (2000, 9000), [(0, 1), (0.4, 0.3), (1, 0)], 1.0)))
bz = bz * ndimage.uniform_filter1d(np.interp(tt(0.3), [0, F(2), F(3), F(3.5), F(4), 0.3], [1, 0.9, 0.25, 0.6, 0.5, 0]), ns(0.006))[:len(bz)]
H(fades(bz, 0.0005, 0.03), F(389) + 0.004, 0.75, -0.25, "'Now' 389: THE NEON BUZZ-ON (a crackly electrical 'bzzt' with ONE dip at 392 matching the flicker; the warm hum swells 389-397 on amb)")
D(blip_note(500, 900, 0.14, 1.0), F(392), 0.06, 0.2, "the worker's 'oh!' 392 (a tiny rising pluck)")
sq = add(nrm(G.squeak(r_(), 700, 1300, 0.18, 1.0, 37)), at(nrm(G.bloop(400, 1100, 0.1, 1.0, 0.03, 0.1)), 0.17))
S(sq, F(440), 0.09, 0.6, "'right ear' 444-452: the card squeezes in through the ear window 440-446 (a soft rubbery 'squeeek-pop' synth)")
path = np.zeros((2, ns(F(42) + 1.2))); pent = (79, 81, 83, 86, 88, 91, 93, 95, 98, 100, 103, 105)
nj = 16
for j in range(nj):
    u = j / (nj - 1); fr_ = 452 + 40 * u
    m = pent[int(round(u * (len(pent) - 1)))]
    place(path, pan(add(celesta(m2f(m), 0.6, r_(), 0.7), 0.3 * glock(m2f(m + 12), 0.5, r_(), 0.4)), 0.9 - 1.8 * u), F(fr_ - 452), 0.8 + 0.2 * np.sin(np.pi * u))
L_ = ns(0.9); place(path, pan(nrm(G.sparkler(0.9, r_())) * np.sin(np.pi * np.arange(L_) / L_), 0.0), F(475 - 452) - 0.45, 0.5)
place(path, pan(nrm(zing_up(r_(), 0.25, 2500, 9000, trem=14)), 0.0), F(475 - 452) - 0.05, 0.4)
D(path / np.abs(path).max(), F(452), 0.3, 0, "'wires' 458 -> 493: SPARKLE-PATH TWINKLES (16 glassy celesta pings rising up a G pentatonic, panned RIGHT -> LEFT +0.9 -> -0.9 over 452-492) + a brighter shimmer at THE CROSSING 475")
for j, o in enumerate((0, 0.14)): D(lp(pz((52, 47)[j], 0.75, 0.25, 0.35), 1800), F(482) + o, 0.12, 0.45, "the right worker's shrug 482: a two-note 'hm-hm' pluck (NOT a voice)" if j == 0 else None)
D(tup(r_()), F(493), 0.08, -0.4, "the landing 493: a soft 'tup'")
S(riser(r_(), F(6), 800, 5000), F(494), 0.05, -0.4, "the stamp lift 494-500: a tiny riser")
stp = add(nrm(G.stamp(r_())), 1.2 * nrm(thump(r_(), 160, 55, 1.0, 0.3, 0.06)), at(0.5 * nrm(hp(r_().standard_normal(ns(0.03)), 2500) * np.exp(-tt(0.03) / 0.004)), 0.004))
H(np.tanh(1.3 * nrm(stp)), F(506) - 0.004, 0.55, -0.4, "'brain' 506: THE 'YES!' STAMP THUNK (firm rubber THUNK + low body + a bright ink 'pap', settled ON 506) ...")
K(add(nrm(chord_stab(r_(), [67, 71, 74, 79, 83], 0.4)), 0.6 * nrm(glock(m2f(91), 0.8, r_(), 1.2))), F(506), 0.18, -0.2, "... + the neon pulse swell (amb) + a bright resolving G chord")
# 4 THE PEAK + FOLLOW + THE LOOP (545-708)
D(psst_tw(r_(), 0.22, 4, 0.25), F(552), 0.5, 0, "the psst 552-560 + twinkles ...")
D(pz(79, 0.6, 0.35, 0.4), F(552), 0.08, 0.1, "... + the arrow 'boop' 552")
S(spring(r_(), 560, 0.45), F(572), 0.12, 0.25, "the ear wiggle 572-580 (boing-oing)")
K(zing_up(r_(), 0.18, 1200, 5200), F(582), 0.12, 0.3, "'saying' 582: the friend's instant beam (a bright upward 'bling') ...")
S(G.plip(r_()), F(584), 0.12, 0.35, "... + the charger pop (plip 584)")
S(add(nrm(G.bloop(220, 1000, 0.18, 1.0, 0.05, 0.25)), 0.4 * nrm(twinkles(r_(), 3, 0.15).sum(0))), F(591), 0.15, 0.3, "'yes' 591: the 'YES!' bubble pop (a punchy 'bloop!' + a sparkle)")
H(add(nrm(tom(r_(), 190)), 0.4 * nrm(snare(0.5, r_(), 0.2, 1.3, 0.6))), F(596), 0.45, -0.1, "THE MEME 591-618: THE SMUG 'BA-DUM-TSS' (original synthesized rimshot): 'ba' tom/snare 596 ...")
H(add(nrm(tom(r_(), 150)), 0.6 * nrm(snare(0.6, r_(), 0.22, 1.2, 0.8))), F(600), 0.5, 0.1, "... 'dum' 600 ...")
spl = cymbal(0.8, r_(), 0.7, 1.4); spl = hp(spl, 3000) * np.exp(-tt(len(spl) / SR) / 0.18)[:len(spl)]
H(fades(spl, 0.0005, 0.1), F(604), 0.4, 0.2, "... 'TSS' 604 (a short splash-like noise burst)")
for fr_ in (598, 606): S(spring(r_(), 900, 0.3, 18), F(fr_), 0.09, -0.3, f"the eyebrow wiggle {fr_}: a tiny 'boing' ping on the brow peak")
D(tup(r_()), F(602), 0.06, 0.1, "the hand-off 602: a soft 'tup'")
for j, fr_ in enumerate((600, 604, 608)): S(G.bloop(300 + 150 * j, 700 + 250 * j, 0.12, 1.0, 0.04, 0.15), F(fr_) + 0.03, 0.06, -0.15, "the battery charging 600-612: a rising 'bloop-bloop-bloop' ..." if j == 0 else None)
K(G.ding(r_(), m2f(91), 1.0, 1.2), F(612), 0.12, -0.15, "... + a happy full 'ding' 612")
S(fwip(r_()), F(612), 0.05, 0.0, "phone + charger away 612-618: a soft 'fwip'")
for j, (o, m) in enumerate(((0, 67), (0.11, 71), (0.22, 74))):
    K(pan(add(nrm(brass(m2f(m - 12), 0.1 if j < 2 else 0.45, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), -0.2), F(619) + 0.004 + o, 0.18, 0,
      "'follow' 619: a bright proud 'ta-ta-DAA' sting (brass + glock, G major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(621), 0.06, -0.4, "... + the sign 'bloop'")
for j, fr_ in enumerate((645, 655)): D(lp(G.woodblock(r_(), 900 + 120 * j, 1.0, 0.06), 3000), F(fr_), 0.05, -0.3, "the smug nod 640-660: two soft woodblock taps" if j == 0 else None)
ev(F(619), "the friend's bop 619-676: snaps on the beat (music)")
for j, fr_ in enumerate((676, 680)): S(poof(r_()), F(fr_), 0.06, -0.4, "THE POOF 676-684: two soft 'pff' puffs" if j == 0 else None)
S(G.whoosh(F(22), r_(), F(12), 250, 1400, 0.9, 0.2, 0.15), F(676), 0.03, 0, "the glide back 676-698: a soft whoosh")
S(G.plip(r_()), F(690), 0.1, -0.1, "the phone pops back 690: plip")
D(psst_tw(r_(), 0.25, 4, 0.25), F(700), 0.4, 0, "the psst starts 700, running into frame 0's HIT (THE LOOP)")
ev(F(690), "THE BUILD INTO THE LOOP 690-708: riser + pad swell + a keys run up the G scale, landing ON frame 0's HIT + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.7, 31, pre=0.012, hf=0.6), 0.06), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.05),
      "k": (make_ir(0.7, 71, pre=0.01, hf=0.8), 0.07)}
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
del B
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 708 -> 0: no fade; the street theme + ambience (circular), the keys run and the psst land on frame 0's HIT + downbeat")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -17.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 0.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
STING_REL = float(os.environ.get("STING_REL", -2.0))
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
mv0 = momentary(v, 0.1)
def rel(x, db): return x * 10 ** ((float(mv0.max()) + db - float(momentary(x, 0.1).max())) / 20)
hit = rel(BUS["h"], HIT_REL); sting = rel(BUS["k"], STING_REL)
mdepth = np.where((FR >= 108) & (FR < 389), 10.5, 7.5)   # the club groove -9..-12 dB under the voice, the rest -6..-9
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-mdepth * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-4.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
s = s + mk   # stem_sfx = room/dry sfx + stingers
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 108, "STREET"), (108, 346, "CLUB"), (346, 389, "PAUSE"), (389, 545, "HEAD"), (545, 619, "PEAK"), (619, 709, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("PSST 63", 63, 71), ("TICKS 166", 165, 170), ("DING 295", 295, 301), ("TROMBONE 326", 326, 346), ("NEON 389", 389, 397),
                     ("PATH 452", 452, 493), ("STAMP 506", 506, 512), ("BADUMTSS 596", 596, 608), ("FOLLOW 619", 619, 625)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
