# Sound for "Brainfuel" (BrainfuelShort), Bean Stories: 26.2333 s (787 frames @ 30 fps), 48 kHz stereo, N = 1259200.
# Adapted from hotel-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no OS / app / phone-UI sound, no real cash-register product, no real song, funk classic, ad jingle, cartoon or
# game-show cue). Chomps, gulps, the yawn and the cheer are SYNTH blips / tones (no voice, no formants). No sfx_gen voice functions.
# Cues keyed off /home/user/lookmatch/BRAINFUEL_BRIEF.md (AUDIO) + src/videos/brainfuel/story.ts (CUTS 342/544, PAUSE 260-314, BEAT,
# BLINKS, biteAt, pieAt, dayAt, tagAt, sunAt, lampAt, thinkDialAt, meterAt, monitorsAt, scrollAt (SWIPES), batteryAt, freezeAt,
# followAt, wipeAt) + ../voice/words.json.
# THE SCORE: an ORIGINAL bouncy SNACK-TIME FUNK in G major at 91.5 BPM, EXACTLY 40 beats per loop (beat b at b * 31480 samples):
# a muted staccato CLAVINET riff, a plucky SLAP-ish synth bass with octave pops, tight kick / snappy snare / swung 16th hats, and a
# hungry "nom-nom" call-and-response (clav call -> bass octave-pop answer). From the lamp click 314 it turns into a HUSHED HUMMING
# "ALWAYS-ON" SYNTH PAD (same BPM, same G centre) with a soft wood-block TICK-TOCK on every beat; the clav returns muffled as a memory.
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal, reson)
from instruments import (m2f, pluck, celesta, sub_bass, snare, cymbal, fm_bell)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 787
DUR = TOTAL / FPS; N = 1259200
assert TOTAL * SR // FPS == N == 1259200 and abs(DUR - 787 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 40
assert N % NB == 0 and N // NB == 31480
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P; BEAT_SEC = N / NB / SR
def bf(b): return b * TOTAL / NB               # beat -> frame
def fb(f): return f * NB / TOTAL               # frame -> beat
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261215 + 787)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 342, 544, 787]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k")  # music, sfx (room), sfx dry-ish, frame-0 hit + key impacts, ambience, stingers
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, split=False):
    x = np.asarray(x, float)
    if norm: x = x / (np.abs(x).max() + 1e-12)
    x = pan(x, p) if x.ndim == 1 else x
    if split:   # a sound that runs across a hard cut: placed in every section it touches
        for i in range(LAST + 1): place(B[(i, kind)], x, t - F(CUTS[i]), g)
    else:
        i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def S(x, t, g=1.0, p=0.0, name=None, split=False): put("s", x, t, g, p, name, split=split)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("HIT: " + name) if name else None)
def K(x, t, g=1.0, p=0.0, name=None, split=False): put("k", x, t, g, p, ("STING: " + name) if name else None, split=split)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def norm2(x): return x / (np.abs(x).max() + 1e-9)
def band(n, r, fc, width=0.8, slope=0.4):
    """noise through a moving gaussian band (fc: T -> Hz)"""
    return shape(colored(n, r, slope), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / width) ** 2), 512, 128)[:n]

# ============================ KIT (own synthesis, from hotel) ============================
def breath(r, d=0.4, lo=500, hi=2500, up=True, att=0.06):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, d], [lo, hi] if up else [hi, lo]))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5
    return fades(nrm(z) * env, 0.003, 0.02)
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def tri_synth(pts, d, cut=1200, vib=0.0, vib_rate=5.5, trem=0.0):
    """a soft filtered-triangle synth glide (NOT a voice). pts = [(t, Hz)]"""
    t = tt(d); f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + vib * np.sin(TAU * vib_rate * t)); ph = phase(f)
    y = sum(((-1) ** k) * np.sin((2 * k + 1) * ph) / (2 * k + 1) ** 2 for k in range(7))
    y = lp(y, cut)
    if trem: y = y * (0.55 + 0.45 * np.sin(TAU * trem * t))
    return fades(y * np.sin(np.pi * t / d) ** 0.6, 0.01, 0.05)
def blip_note(f0, f1, d, g=1.0):
    """a tiny soft square-ish blip gliding f0 -> f1"""
    t = tt(d); ph = phase(np.geomspace(f0, f1, len(t)))
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(5 * ph)
    return fades(lp(y, 3000) * np.exp(-t / (d * 0.8)) * g, 0.003, 0.02)
def glassy(r, d=0.5, f0=700, f1=2600):
    """a glassy 'shwoom': a rising band of noise + soft inharmonic partials"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.5, 0.3)
    f = f0 * (f1 / f0) ** u; ph = phase(f)
    tone = np.sin(ph) + 0.4 * np.sin(2.76 * ph) + 0.2 * np.sin(5.4 * ph)
    return fades((nrm(z) + 0.35 * tone) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.2, 0.01, 0.04)
def twinkles(r, d=0.6, k=6, lo=88, hi=100):
    y = np.zeros(ns(d + 0.7))
    for j in range(k): G._place_mono(y, celesta(m2f(int(r.integers(lo, hi))), float(r.uniform(0.3, 0.7)), r, 0.6), float(r.uniform(0, d)))
    return y
def tblock(r, f=520, g=1.0):
    """a temple / wood block: a round hollow wooden knock"""
    y = modal(0.2, [(f, 1.0, 0.05), (f * 2.3, 0.3, 0.02), (f * 3.6, 0.12, 0.008)], r)
    t = tt(0.2); y += lp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.001) * 0.3
    return fades(y * g, 0.0003, 0.02)
def rustle(r, d=0.3): return fades(nrm(bp(r.standard_normal(ns(d)), 900, 4500, 1)) * np.sin(np.pi * tt(d) / d) ** 2, 0.01, 0.02)
def hum_on(r, d=0.6):
    """the lamp's warm soft 'hum-on' swell"""
    t = tt(d); ph = phase(np.full(len(t), 110.0))
    y = sum(np.sin(k * ph + k) / k ** 1.5 for k in range(1, 6)) + 0.2 * lp(r.standard_normal(len(t)), 600)
    return fades(lp(y, 900) * (np.clip(t / 0.12, 0, 1) ** 2) * np.exp(-np.maximum(t - 0.15, 0) / 0.2), 0.005, 0.05)
def shimmer(r, d, lo=5000, hi=9000):
    n = ns(d); t = np.arange(n) / SR
    z = bp(colored(n, r, 0.3), lo, hi, 1) * (0.6 + 0.4 * np.sin(TAU * 2.3 * t)) * np.sin(np.pi * t / d) ** 0.8
    return fades(add(nrm(z), 0.5 * nrm(twinkles(r, d * 0.8, max(3, int(d * 3)), 96, 106))[:n]), 0.05, 0.1)
def plip(r): return add(nrm(G.bloop(650, 1500, 0.08, 1.0, 0.025, 0.05)), 0.3 * nrm(G.tick(r, 4000, 0.001, 1.0)))
def pat(r): return fades(lp(r.standard_normal(ns(0.06)), 1800) * np.exp(-tt(0.06) / 0.008), 0.0005, 0.01)

# ============================ SHARED (circular beat grid) ============================
def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0; beat b = sample b * 31480, NOT rounded to frames)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def steps(b0, b1, s):
    k0 = int(np.ceil(b0 / s - 1e-9)); k1 = int(np.ceil(b1 / s - 1e-9))
    return [k * s for k in range(k0, k1)]

# ============================ BRAINFUEL KIT: THE FUNK (own synthesis) ============================
@lru_cache(maxsize=None)
def clav(m, vel=0.7, dur=0.11):
    """a chunky muted CLAVINET-ish stab: narrow-pulse additive tone, plucky decay, gated short (staccato, no wah)"""
    f = m2f(m); t = tt(dur + 0.03); y = np.zeros(len(t)); duty = 0.18
    for k in range(1, 40):
        if k * f > 11000: break
        y += np.sin(np.pi * k * duty) / k * np.sin(TAU * k * f * t + 0.3 * k) * np.exp(-t * (6 + 1.8 * k))
    y += 0.25 * hp(rng(m).standard_normal(len(t)), 2500) * np.exp(-t / 0.0015)          # the pluck 'tk'
    gate = np.clip((dur - t) / 0.012, 0, 1)
    return fades(lp(hp(y, 180), 4200) * gate * vel, 0.0008, 0.01)
def clav_chord(ms, vel=0.7, dur=0.11):
    y = np.zeros(ns(dur + 0.05))
    for j, m in enumerate(ms): x = clav(m, vel, dur); i = ns(0.003 * j); y[i:i + len(x)] += x[:len(y) - i]
    return y
@lru_cache(maxsize=None)
def slap(m, vel=0.8, pop=False, dur=0.22):
    """a plucky SLAP-ish synth bass: bright attack that closes fast, a thumb transient; pop = the brighter octave 'pop'"""
    f = m2f(m); t = tt(dur + 0.04); ph = phase(f * (1 + 0.02 * np.exp(-t / 0.01)))
    br = 1.0 if pop else 0.6
    y = np.sin(ph) + 0.55 * np.sin(2 * ph) * np.exp(-t / (0.05 * br + 0.02)) + 0.35 * br * np.sin(3 * ph) * np.exp(-t / 0.03)
    y += 0.2 * br * np.sin(5 * ph) * np.exp(-t / 0.012)
    y *= np.exp(-t / 0.3)
    y += (0.5 if pop else 0.3) * bp(rng(m * 3 + pop).standard_normal(len(t)), 1500, 6000, 1) * np.exp(-t / 0.002)
    gate = np.clip((dur - t) / 0.02, 0, 1)
    return fades(lp(y * vel * gate, 3500 if pop else 2200), 0.0005, 0.015)
@lru_cache(maxsize=None)
def kick(seed=1, vel=1.0):
    t = tt(0.3); y = np.sin(phase(np.geomspace(150, 48, len(t)) * (1 + 0 * t))) * np.exp(-t / 0.11)
    y += 0.5 * hp(rng(seed).standard_normal(len(t)), 2000) * np.exp(-t / 0.0012)
    return fades(np.tanh(1.3 * y) * vel, 0.0003, 0.03)
@lru_cache(maxsize=None)
def snr(seed=1, vel=0.8): return snare(vel, rng(seed), 0.22, 1.25, 1.1)
@lru_cache(maxsize=None)
def hh(seed=1, vel=0.5, open_=False):
    d = 0.2 if open_ else 0.05; t = tt(d); x = rng(seed).standard_normal(len(t))
    y = hp(bp(x, 6000, 16000, 2), 7000) * np.exp(-t / (0.06 if open_ else 0.011))
    return fades(y * vel, 0.0003, 0.01)
def bass_slide(m0, m1, d, vel=0.8):
    """a 'meh' synth-bass slide (a plucked note gliding down)"""
    t = tt(d); f = m2f(m0) * 2 ** ((m1 - m0) * np.clip((t - 0.06) / (d * 0.6), 0, 1) / 12); ph = phase(f)
    y = (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.exp(-t / (d * 0.6)) * np.clip(t / 0.004, 0, 1)
    y += 0.2 * lp(rng(9).standard_normal(len(t)), 1200) * np.exp(-t / 0.01)
    return fades(lp(y * vel, 1500), 0.001, 0.06)
@lru_cache(maxsize=None)
def rh(m, vel=0.6, dur=1.4):
    """a warm e-piano tine (FM), for the little chords"""
    f = m2f(m); t = tt(dur)
    I = 0.25 + 1.5 * vel * np.exp(-t / 0.22)
    y = np.sin(TAU * f * t + I * np.sin(TAU * f * t)) * np.exp(-t / (1.5 * (262 / f) ** 0.4))
    y += 0.16 * np.sin(TAU * 2 * f * t) * np.exp(-t / 0.3)
    y *= np.clip(t / 0.002, 0, 1)
    return fades(lp(y * vel, 4200), 0.001, 0.08)

# G major. 10 bars of 4 beats; bar 9 (beats 36-40) = the D7 turnaround into frame 0's downbeat.
CH = {"G": (43, (62, 64, 67, 71)), "C": (36, (64, 67, 69, 72)), "Em": (40, (64, 67, 71, 74)), "Am": (45, (60, 64, 67, 69)),
      "D": (38, (62, 66, 69, 72))}
PROG = ["G", "C", "G", "C", "Em", "C", "G", "C", "Am", "D"]
def sw(pos): return pos + (0.04 if abs((pos * 4) % 2 - 1) < 1e-6 else 0.0)     # swung 16ths
# THE MOTIF (ORIGINAL): the clav's hungry "nom-nom" (two chord stabs on 'e' + '&' of 1), the bass answers with two octave pops on beat 2,
# then a little clav call (A on even bars, B on odd bars) and a slap answer
CALL_A = [(2.0, 2), (2.25, 3), (2.75, 2), (3.25, 1)]      # (pos, index into the voicing, +12 when > 3)
CALL_B = [(2.5, 3), (3.0, 3), (3.25, 2), (3.75, 4)]
FK = {k: np.zeros((2, N)) for k in ("kick", "snare", "hat", "bass", "clav")}
for bar in range(10):
    b0 = 4 * bar; root, cv = CH[PROG[bar]]; cvx = list(cv) + [cv[0] + 12]
    for pos in ([0, 1.75, 2.5] if bar < 9 else [0, 1.75, 2.5, 3.5]): C(FK["kick"], kick(bar % 3 + 1, 1.0), b0 + sw(pos), 1.0)
    for pos, v in ((1, 0.85), (3, 0.9), (3.75, 0.25), (1.25, 0.18)): C(FK["snare"], snr(int(pos * 4) + bar, v), b0 + sw(pos), 1.0, 0.05)
    for i in range(16):
        pos = i / 4; v = 0.7 if i % 4 == 2 else (0.5 if i % 2 == 0 else 0.28)
        C(FK["hat"], hh(i % 5 + 1, v, i == 14 and bar % 2 == 1), b0 + sw(pos), 1.0, 0.3)
    for pos, dm, d_, pop, v in ((0, 0, .3, 0, .95), (0.75, 0, .12, 0, .6), (1.0, 12, .1, 1, .8), (1.25, 12, .1, 1, .75), (2.0, 0, .25, 0, .9),
                                (2.5, 7, .14, 0, .6), (2.75, 12, .1, 1, .7), (3.5, 9 if bar % 2 == 0 else 10 - 3, .15, 0, .65)):
        C(FK["bass"], slap(root + dm, v, bool(pop), d_), b0 + sw(pos), 1.0, -0.05)
    for pos, v in ((0.25, 0.85), (0.5, 0.65)): C(FK["clav"], clav_chord(cv[1:], v), b0 + sw(pos), 1.0, 0.2)
    for pos, k in (CALL_A if bar % 2 == 0 else CALL_B): C(FK["clav"], clav(cvx[k], 0.75), b0 + sw(pos), 1.0, 0.25)
for b in steps(fb(772), 40.0, 0.25):                                                           # the snare build 772-786 into frame 0
    u = (b - fb(772)) / (40 - fb(772)); C(FK["snare"], snr(int(b * 4) % 9 + 20, 0.25 + 0.6 * u), b, 0.8, 0.05)
ev(0, f"MUSIC: THE SCORE (ORIGINAL snack-time FUNK, G major, {BPM:.2f} BPM, 40 beats / loop, frame 0 = a downbeat): muted clav 'nom-nom' "
      "stabs + call, slap-ish synth bass octave-pop answers, tight kick / snappy snare / swung 16th hats; G | C | G | C | Em | C | G | C | Am | D7")

def env_fr(pts):
    """frame-keyed gain automation over the whole loop"""
    return np.interp(np.arange(N) / SR * FPS, [p[0] for p in pts], [p[1] for p in pts])
FR = np.arange(N) / SR * FPS
gk = env_fr([(0, 1), (258, 1), (268, 0), (752, 0), (772, 0.75), (787, 1)])
gs = gk
gb = env_fr([(0, 1), (304, 1), (318, 0), (697, 0), (700, 0.6), (752, 0.6), (787, 1)])
gh = env_fr([(0, 1), (306, 1), (320, 0), (697, 0), (702, 0.45), (752, 0.5), (787, 1)])
gc = env_fr([(0, 1), (256, 1), (266, 0), (697, 0), (700, 0.55), (752, 0.6), (780, 1), (787, 1)])
FUNK = FK["kick"] * gk + 0.75 * FK["snare"] * gs + 0.22 * FK["hat"] * gh + 0.55 * FK["bass"] * gb + 0.35 * FK["clav"] * gc
del FK
def fc_funk(fr):   # THE BREATH sweep 260-314 (down), FOLLOW 698-752 soft (muffled 2.4 kHz), the morning 752-787 opens back up
    return np.interp(fr, [0, 260, 314, 697, 698, 752, 784, 787], [16000, 16000, 380, 380, 2400, 2400, 16000, 16000], period=None)
def dyn_lp(x, fc):
    g = lambda T, Fq: 1 / np.sqrt(1 + (np.maximum(Fq[:, None], 1) / fc(T * FPS)[None, :]) ** 4)
    return np.stack([shape(x[c], g, 2048, 256)[:x.shape[1]] for c in range(2)])
FUNK = dyn_lp(FUNK, fc_funk)
MUS = FUNK; del FUNK
ST = np.zeros((2, N))   # stabs / one-shots in the funk
for j, fr_ in enumerate((156, 166, 176)):                                                       # three clav stabs on the calendar flips
    C(ST, clav_chord((67, 71, 74) if j < 2 else (69, 72, 76), 0.95, 0.09), fb(fr_), 0.5, (-0.2, 0.2, 0)[j])
ub = fb(223)                                                                                     # the fat UNISON STAB on the ka-ching
C(ST, clav_chord((62, 67, 71, 74, 79), 1.0, 0.16), ub, 0.6, 0.1); C(ST, slap(31, 1.0, False, 0.3), ub, 0.7, 0)
C(ST, slap(43, 0.9, True, 0.2), ub, 0.5, 0); C(ST, kick(7, 1.0), ub, 1.0); C(ST, hh(9, 0.8, True), ub, 0.4, 0.3)
C(ST, rh(79, 0.8, 0.5), ub, 0.15, -0.1); C(ST, rh(74, 0.8, 0.5), ub, 0.15, -0.1)
ev(F(156), "MUSIC: the calendar flips 156 / 166 / 176: three quick clav stabs"); ev(F(223), "MUSIC: 'expensive' 223: THE BAND'S FAT UNISON STAB (clav + slap bass octave + kick + open hat)")
ev(F(260), "MUSIC: THE BREATH 260-314: clav / kick / snare drop out, bass + hats thin under a slow downward filter sweep (16 k -> 380 Hz)")

# ---- THE ALWAYS-ON PAD (314-772): a hushed humming warm pad with a slow filter breath + a wood-block tick-tock on every beat
def apad(ms, t0, t1, bend=None, att=0.5, rel=0.8, bright=0.5):
    """additive detuned-saw pad, absolute time t0..t1 (+rel); bend(t_abs) -> semitones; breath = slow harmonic tilt (period N / 10)"""
    d = t1 - t0 + rel; t = t0 + tt(d); u = t - t0
    env = np.clip(u / att, 0, 1) ** 1.5 * np.clip((t1 + rel - t) / rel, 0, 1) ** 1.2
    bm = 2 ** (bend(t) / 12) if bend else 1.0
    brt = bright + 0.25 * np.sin(TAU * t / (DUR / 10))          # THE FILTER BREATH (loop-whole period)
    out = np.zeros((2, len(t)))
    for j, m in enumerate(ms):
        for c, det in ((0, -6), (1, 6), (0, 1), (1, -1)):
            ph = phase(m2f(m) * 2 ** (det / 1200) * bm) + j * 1.3 + det
            y = np.zeros(len(t))
            for k in range(1, 9):
                if k * m2f(m) > 6000: break
                y += np.sin(k * ph) / k * np.exp(-(k - 1) * (1.15 - 0.7 * brt))
            out[c] += y
    return fades(lp(out, 2400) * env, 0.01, 0.05)
def yawn_bend(t):   # the yawn 452-492: the pad sags a semitone and comes back
    fr = t * FPS; u = np.clip((fr - 452) / 40, 0, 1); return -1.0 * np.sin(np.pi * u) ** 2
PADCH = [(43, 50, 55, 59, 62, 66), (40, 47, 52, 55, 59, 62), (36, 43, 48, 52, 55, 59), (38, 45, 50, 54, 57, 64)]   # Gmaj9 | Em9 | Cmaj9 | D6/9
PD = np.zeros((2, N + ns(2)))
pb0 = 16.0   # chord changes on every 2 bars from beat 16 (frame 315)
cb = [fb(312)] + [b for b in range(16, 40, 8)][1:] + [fb(774)]
for j in range(len(cb) - 1):
    ms = PADCH[(j) % 4]; t0 = cb[j] * BEAT_SEC; t1 = cb[j + 1] * BEAT_SEC
    place(PD, apad(ms, t0, t1, yawn_bend, 0.35 if j == 0 else 0.6, 0.7), t0, 1.0)
PD = PD[:, :N]
swl = apad((74, 78, 81), F(494), F(526), None, 0.4, 0.9, 0.8); place(PD, swl, F(494), 0.6)      # 'staying' 494: the warm swell
gp = env_fr([(0, 0), (312, 0), (318, 0.85), (342, 0.95), (544, 0.85), (597, 0.85), (603, 0.3), (692, 0.3), (700, 0.4), (752, 0.38), (772, 0), (787, 0)])
gp = gp * (1 + 0.5 * np.exp(-((FR - 506) / 14) ** 2))
MUS += 0.11 * PD * gp; del PD
TT = np.zeros((2, N))
for b in range(16, 40):
    fr_ = bf(b)
    if not (314 <= fr_ < 597): continue
    C(TT, tblock(rng(b), 1350 if b % 2 == 0 else 880, 1.0) * (1.0 if b % 2 == 0 else 0.8), b, 1.0, (0.2, -0.2)[b % 2])
TT = np.stack([lp(TT[c], 3500) for c in range(2)])
MUS += 0.06 * TT; del TT
CM = np.zeros((2, N))   # THE CLAV MEMORY: the motif returns quietly, muffled
for bb, ch in ((24, "G"), (28, "C")):   # beats 24 (frame 472) + 28 (551)
    root, cv = CH[ch]; cvx = list(cv) + [cv[0] + 12]
    for pos, v in ((0.25, 0.7), (0.5, 0.55)): C(CM, clav_chord(cv[1:], v), bb + sw(pos), 1.0, 0.2)
    for pos, k in CALL_A: C(CM, clav(cvx[k], 0.6), bb + sw(pos), 1.0, 0.25)
    C(CM, slap(root + 12, 0.6, True, 0.1), bb + 1.0, 0.8, -0.1); C(CM, slap(root + 12, 0.6, True, 0.1), bb + 1.25, 0.8, -0.1)
CM = np.stack([lp(CM[c], 800, 4) for c in range(2)])
MUS += 0.25 * CM; del CM
LZ = np.zeros((2, N))   # shot 3 544-597: a lazy scroll groove (soft kick on 1 + 3, hats on the off-beats)
for b in steps(fb(546), fb(596), 0.5):
    if abs(b % 1) < 1e-6:
        if int(round(b)) % 2 == 0: C(LZ, kick(3, 0.6), b, 0.7)
    else: C(LZ, hh(int(b * 2) % 5 + 1, 0.55), b, 0.35, 0.3)
MUS += 0.6 * np.stack([lp(LZ[c], 6000) for c in range(2)]); del LZ
X = np.zeros((2, N))
C(X, tri_synth([(0, 180), (F(19), 760)], F(19) + 0.05, 2200) * np.linspace(0.3, 1, ns(F(19) + 0.05)), fb(364), 0.2, 0.1)   # the dial ramp
C(X, slap(43, 0.9, False, 0.35), fb(383), 0.5); C(X, clav_chord((67, 71, 74), 0.8, 0.14), fb(383), 0.25, 0.1)          # MAX 383
C(X, slap(45, 0.8, False, 0.25), fb(406), 0.45); C(X, bass_slide(43, 41, 0.6, 0.8), fb(413), 0.55)                      # the shrug 'meh'
for j, m in enumerate((71, 74, 79)): C(X, clav(m, 0.6, 0.1), fb(698) + 0.25 * j, 0.25, 0.2)                             # FOLLOW pickup
MUS += X; del X
MUS += ST; del ST
ev(F(314), "MUSIC: 'Now' 314 THE LAMP CLICK: the funk turns into the HUSHED 'ALWAYS-ON' PAD (Gmaj9 | Em9 | Cmaj9 | D6/9, slow filter breath) + a soft wood-block TICK-TOCK on every beat")
ev(F(364), "MUSIC: the dial 364-383: a rising synth pitch ramp ending on a bass + clav hit at MAX 383")
ev(F(406), "MUSIC: the shrug 406-426: a two-note 'meh' bass slide; the yawn 452-492: the pad sags a semitone and comes back; 'staying' 494: a warm pad swell")
ev(F(472), "MUSIC: the clav motif returns muffled as a memory at 472 + 551")
ev(F(546), "MUSIC: shot 3 546-596: a lazy scroll groove (soft kick on 1 + 3, hats on the off-beats) over the pad")
ev(F(597), "MUSIC: THE MEME 597-692: drop to a near-silent held pad")
ev(F(698), "MUSIC: FOLLOW 698: the funk riff back, softly (clav + bass + hats, muffled 2.4 kHz); 752-787 opens into the FULL FUNK + a snare build into frame 0")

def room_circ(x, rt, mix, seed, hf=0.6):
    ir = make_ir(rt, seed, pre=0.015, hf=hf); y = np.zeros_like(x)
    for c in range(2):
        w = signal.fftconvolve(x[c], ir[c]); y[c] += w[:N]; y[c, :len(w) - N] += w[N:]   # circular tail (THE LOOP)
    return x + mix * y
MUS = room_circ(MUS, 0.7, 0.08, 5, 0.7)
# 'barely' 391-397 (handled on the mix: everything ducks) + THE RECORD-STOP: music to zero over 4 frames from 657.5, held ~0.35 s
rs = env_fr([(0, 1), (657.5, 1), (661.5, 0), (672, 0), (690, 1), (787, 1)])
MUS *= rs[None, :]
ev(F(657.5), "MUSIC: 'never' 657: RECORD-STOP SILENCE (music to zero over 4 frames, held ~0.35 s, the voice untouched; the pad creeps back 672-690)")

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w_ = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w_) + x[..., N:N + L] * np.sqrt(1 - w_); return y
ra = rng(787)
def air(cut_lo, cut_hi):
    out = np.zeros((2, nB))
    for c in range(2): out[c] = bp(colored(nB, ra, 1.0), cut_lo, cut_hi, 1) * (0.75 + 0.25 * smooth_noise(nB, ra, 0.18))
    return norm2(out)
golden = circ(0.6 * norm2(G.room_tone(nB / SR, ra, 1.0)) + 0.4 * air(250, 2200), XL)          # warm room tone + far outdoor air (no birds)
lt = tt(nB / SR); lh = sum(np.sin(TAU * 120 * k * lt + k) / k ** 1.3 for k in range(1, 6))
lamp = circ(0.75 * norm2(G.room_tone(nB / SR, ra, 0.7)) + 0.18 * air(200, 900) + st(0.06 * lp(lh, 700)), XL)   # cosier + faint lamp hum
del lt, lh
wG = np.interp(FR, [0, 312, 316, 752, 772, 787], [1, 1, 0, 0, 1, 1]); wG = np.sin(wG * np.pi / 2); wL = np.sqrt(np.clip(1 - wG ** 2, 0, 1))
room = golden * wG[None, :] + lamp * wL[None, :]
del golden, lamp
ctl = norm2(G.control_hum(N / SR, ra))                                                       # 2-tone hum + tiny data chirps
bt = tt(N / SR); buzz = hp(sum(np.sin(TAU * 100 * k * bt) / k for k in range(1, 12)), 300) * (0.8 + 0.2 * smooth_noise(N, ra, 2.0))
hum_p = 1 + 0.25 * np.clip((FR - 516) / 6, 0, 1) * np.sin(TAU * bt / (2 * BEAT_SEC)) ** 2      # the gentle hum pulse after 516
ctrl = (ctl + st(0.04 * norm2(buzz))) * hum_p[None, :]
del bt, buzz, ctl
sec_ = np.searchsorted(np.array(CUTS[1:-1]), FR, side="right")
AMB = np.where(sec_ == 1, ctrl, room)
del ctrl, room
ev(0, "AMB: THE LIVING ROOM golden (CIRCULAR 786 -> 0): soft warm room tone + faint far outdoor air (filtered noise, no birds)")
ev(F(314), "AMB: THE LIVING ROOM lamp (314-342, 544-772): a cosier room tone + the faint lamp hum")
ev(F(342), "AMB: THE CONTROL ROOM 342-544: MONITOR HUM bed (2-tone hum + tiny data chirps) + the bulbs' faint buzz; a gentle hum pulse after 516")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX (all synthesized) ============================
def crunch0(r):
    """THE FRAME-0 CRUNCH-BITE: crisp bread-crunch bursts + crackle, a warm low thump, a clav stab; peak < 40 ms"""
    y = np.zeros((2, ns(1.0)))
    cr = np.zeros(ns(0.4))
    for t0, a, f0 in ((0.0, 1.0, 2500), (0.011, 0.8, 3500), (0.027, 0.7, 2000), (0.048, 0.5, 4200), (0.075, 0.35, 3000)):
        L = ns(0.05); tl = tt(0.05); z = bp(r.standard_normal(L), f0, min(f0 * 3.2, 16000), 2) * np.exp(-tl / 0.006)
        G._place_mono(cr, z * a, t0)
    ck_ = nrm(G.crackle(r, 0.25, 500, (2500, 9000), [(0, 1), (0.5, 0.5), (1, 0)], 1.0)); cr[:len(ck_)] += 0.35 * ck_
    place(y, pan(nrm(cr), 0.0), 0.0, 0.8)
    place(y, pan(nrm(thump(r, 160, 50, 1.0, 0.35, 0.08)), 0), 0.0, 0.9)
    place(y, pan(nrm(clav_chord((62, 67, 71, 74), 1.0, 0.14)), 0.1), 0.0, 0.45)
    return fades(y / np.abs(y).max(), 0.0002, 0.1)
def nom(r, f=330, g=1.0):
    """a 'nom' chew blip: a short pitched synth blip + a tiny crunch tick"""
    y = add(nrm(blip_note(f, f * 0.72, 0.085)), 0.25 * nrm(G.crackle(r, 0.05, 400, (2500, 8000), None, 1.0)))
    return fades(y * g, 0.001, 0.02)
def schwip(r):
    """the pie-slice SCHWIP: a quick bright filtered-noise swipe up + a tiny pluck"""
    n = ns(0.16); z = band(n, r, lambda T: np.geomspace(1500, 7000, len(T)), 0.5, 0.2) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7
    return add(nrm(z), at(0.4 * nrm(pluck(m2f(88), 0.8, r, 0.25, 0.6, 0.12)), 0.1))
def pop_(r, f0=380, f1=1100): return add(nrm(G.bloop(f0, f1, 0.12, 1.0, 0.03, 0.15)), 0.25 * nrm(G.tick(r, 3000, 0.0015, 1.0)))
def kaching(r):
    """a SYNTH register: a drawer-slide thunk + two bright bell partials (all synthesized)"""
    n = ns(0.12); sl = band(n, r, lambda T: np.geomspace(500, 1500, len(T)), 0.6, 0.5) * np.linspace(0.3, 1, n)
    ka = add(nrm(sl) * 0.5, at(nrm(thump(r, 200, 80, 1.0, 0.2, 0.04)), 0.1), at(0.5 * nrm(G.switch_click(r)), 0.1))
    ch = add(nrm(fm_bell(2637.0, 1.2, 0.8, 2.0, 1.5, 0.15, 0.35, r)), 0.8 * nrm(fm_bell(3951.0, 1.0, 0.7, 2.0, 1.2, 0.1, 0.3, r)))
    return add(0.8 * nrm(ka), at(nrm(ch), 0.13))
def ratchet(r, d, f0, f1, rate0, rate1, g1=1.0):
    y = np.zeros(ns(d + 0.06)); tm = 0.0; j = 0
    while tm < d:
        u = tm / d; f = f0 * (f1 / f0) ** u
        c = modal(0.04, [(f, 1.0, 0.004), (f * 2.3, 0.4, 0.002)], r) + hp(r.standard_normal(ns(0.04)), 3000) * np.exp(-tt(0.04) / 0.0006) * 0.6
        G._place_mono(y, c * (0.5 + 0.5 * u * g1 if g1 >= 0 else 1 - 0.6 * u), tm); tm += 1 / (rate0 + (rate1 - rate0) * u); j += 1
    return fades(y, 0.0003, 0.02)
def neon(r, d=1.0):
    """a soft neon buzz-glow swell"""
    t = tt(d); y = hp(sum(np.sin(TAU * 120 * k * t + k) / k ** 0.9 for k in range(1, 20)), 400)
    y = lp(y, 3500) * (0.85 + 0.15 * np.sign(np.sin(TAU * 7 * t)) * (t < 0.15)) + 0.1 * G.crackle(r, d, 30, (3000, 8000), None, 1.0)[:len(t)]
    return fades(y * np.clip(t / 0.25, 0, 1) * np.exp(-np.maximum(t - 0.35, 0) / 0.35), 0.01, 0.1)
def yawn_synth(d=1.3):
    """THE YAWN: a soft synth pitch-bend pad tone (NO voice, no formants)"""
    pts = [(0, 220), (0.25 * d, 330), (0.55 * d, 300), (d, 165)]
    return tri_synth(pts, d, 1100, 0.01, 5.0)
def swipe(r, d=0.13, lo=1200, hi=5000):
    n = ns(d); z = band(n, r, lambda T: np.geomspace(lo, hi, len(T)), 0.6, 0.3)
    return fades(nrm(z) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.8, 0.003, 0.02)
def bwip(r, f0=420, f1=900): return add(nrm(blip_note(f0, f1, 0.12)), 0.3 * nrm(swipe(r, 0.1, 800, 2500)))
def bwee_dun(r):
    """THE CHARGING 'BWEE-DUN': a rising sine 'bwee' + a satisfied two-note 'dun' chord"""
    t = tt(0.22); bw = np.sin(phase(np.geomspace(392, 1568, len(t)))) * np.sin(np.pi * t / 0.22) ** 0.5
    y = np.zeros(ns(1.4)); G._place_mono(y, fades(bw, 0.005, 0.02), 0.0)
    for o, ms in ((0.24, (67, 71, 74)), (0.40, (74, 79, 83))):
        for m in ms: G._place_mono(y, 0.45 * rh(m, 0.8, 0.9), o)
    return y
def sting(r):
    """THE STING on 'never': bright, short (clav + bell + a tiny crash), ORIGINAL"""
    y = np.zeros(ns(1.0))
    G._place_mono(y, nrm(clav_chord((71, 74, 79, 83), 1.0, 0.12)), 0.0)
    G._place_mono(y, 0.6 * nrm(fm_bell(m2f(91), 0.7, 0.8, 3.0, 2.0, 0.08, 0.25, r)), 0.0)
    G._place_mono(y, 0.3 * nrm(hp(cymbal(0.6, r, 0.5, 1.2), 3000)), 0.0)
    return fades(y, 0.0003, 0.1)
def stamp_slam(r): return add(nrm(G.stamp(r)), 0.5 * nrm(kick(11, 1.0)))
def soft_whoosh(r, d=0.6): return G.whoosh(d, r, d * 0.5, 250, 1400, 0.9, 0.15, 0.15)
def lilac_whoomf(r):
    wn = ns(0.5); wt = np.arange(wn) / SR
    y = lp(colored(wn, r, 1.2), 900) * np.sin(np.pi * wt / wt[-1]) ** 1.5 + 0.5 * np.sin(phase(np.geomspace(110, 65, wn))) * np.sin(np.pi * wt / wt[-1])
    return fades(y, 0.01, 0.05)

# 1 THE LIVING ROOM, golden (0-341)
H(crunch0(r_()), 0.0, 1.0, 0, "THE FRAME-0 CRUNCH-BITE under the hook: bread-crunch bursts + crackle + warm low thump + clav stab (peak < 40 ms)")
for j, fr_ in enumerate((6, 13, 20, 34)): D(nom(r_(), 300 + 25 * (j % 2)), F(fr_), 0.07, 0.1, "Brainy's chews 4-40: soft 'nom' chomp blips (synth)" if j == 0 else None)
D(nom(r_(), 380, 1.0), F(27), 0.1, 0.1, "'two' 27: Brainy's second chomp blip ...")
D(plip(r_()), F(28), 0.07, -0.25, "... + the BODY gauge pop (a soft 'plip')")
D(add(nrm(pop_(r_(), 300, 900)), at(0.6 * nrm(pop_(r_(), 500, 1300)), 0.05)), F(88), 0.08, 0.2, "the pie pops in 88-96: a bubbly pop")
D(schwip(r_()), F(99), 0.1, 0.15, "'eats' 99: THE PIE-SLICE SCHWIP (bright noise swipe up + tiny pluck)")
D(plip(r_()), F(101), 0.06, -0.2, "the '20%' label pop 100-106")
D(G.gulp(r_(), 1.0), F(116), 0.09, 0.1, "THE GULP 112-140: a low synth 'glk' ...")
for j, fr_ in enumerate((124, 131, 138)): D(nom(r_(), 280 + 20 * j), F(fr_), 0.05, 0.1, "... + chomp blips" if j == 0 else None)
for j, fr_ in enumerate((156, 166, 176)):
    S(G.page(r_(), 1.0), F(fr_), 0.08, (-0.25, 0.25, -0.1)[j], "THE CALENDAR FLIPS 156 / 166 / 176: crisp paper-flip swishes ..." if j == 0 else None)
    D(pop_(r_(), 500, 1400), F(fr_ + 1), 0.05, 0.25, "... + the refill pops 157 / 167 / 177 ..." if j == 0 else None)
    D(schwip(r_()), F(fr_ + 4), 0.07, 0.15, "... + a schwip on each grab 160 / 170 / 180" if j == 0 else None)
D(G.bloop(1100, 350, 0.14, 1.0, 0.04, 0.1), F(197), 0.06, 0.2, "the pie pops away 196-204: a downward bubbly pop")
S(swipe(r_(), 0.2, 900, 3500), F(209), 0.05, 0.25, "the tag drops 210-216: a ribbon swish ...")
D(G.mug_clink(r_()), F(216), 0.04, 0.25, "... + a soft 'tink'")
K(kaching(r_()), F(223) - 0.13, 0.18, 0.2, "'expensive' 223: THE KA-CHING (synth drawer-slide thunk + two bright bell partials ON 223)")
D(tri_synth([(0, 420), (0.5, 160)], 0.55, 900), F(230), 0.05, 0.0, "the jaw drop 220-250: a descending synth 'bwoo'")
sn = ns(F(28)); su = np.linspace(0, 1, sn)
S(fades(band(sn, r_(), lambda T: np.geomspace(2500, 250, len(T)), 0.8, 0.6) * np.sin(np.pi * su) ** 1.2, 0.05, 0.05), F(284), 0.04, -0.3,
  "the sun sinks 284-312: a slow warm downward filter sweep (+ the music sweep)")
D(add(nrm(tblock(r_(), 1900, 1.0)), 0.4 * nrm(G.mug_clink(r_()))), F(300), 0.05, 0.1, "the sandwich onto the plate 296-304: a soft ceramic tap")
H(add(nrm(G.switch_click(r_())), 0.4 * nrm(thump(r_(), 140, 60, 1.0, 0.15, 0.04))), F(314), 0.75, -0.3, "'Now' 314: THE LAMP CLICK (crisp switch click) ...")
S(hum_on(r_()), F(314) + 0.02, 0.08, -0.3, "... + the warm soft 'hum-on' swell (the switch to the always-on pad + tick-tock)")
S(glassy(r_(), 0.3, 1800, 5000), F(318), 0.03, 0.2, "the phone screen 318-326: a soft airy glass 'shimmer-on' (no UI sound)")
pn = ns(F(16)); pu = np.linspace(0, 1, pn)
S(fades(band(pn, r_(), lambda T: np.geomspace(300, 3000, len(T)), 0.8, 0.3) * pu ** 1.8, 0.02, 0.01), F(326), 0.08, 0, "THE PUSH 326-342: a rising airy whoosh + soft shimmer", split=True)
S(shimmer(r_(), F(14), 4000, 9000), F(328), 0.04, 0.2, None, split=True)
S(lilac_whoomf(r_()), F(334), 0.12, 0, "THE BRAINY WIPE 330-351: a lilac 'whoomf' at full cover ...", split=True)
S(twinkles(r_(), 0.3, 6, 94, 106), F(336), 0.06, 0.25, "... + sparkles (HARD CUT 342 under it)", split=True)
# 2 THE CONTROL ROOM (342-543)
rv = twinkles(r_(), 0.12, 5, 91, 103)[::-1].copy(); rv = rv[-ns(0.17):]
S(fades(rv * np.linspace(0, 1, len(rv)) ** 1.5, 0.01, 0.005), F(351) - 0.17, 0.04, -0.2, "the iris opens 346-351: a reverse shimmer")
D(poof(r_()), F(354), 0.05, 0.3, "the insert puffs in 354-360: a soft pop")
for j, fr_ in enumerate((364, 381, 399, 416)): D(G.drip(r_(), 1500 + 150 * j), F(fr_), 0.025, 0.35, "sweat plinks 362-418 (tiny synth drops)" if j == 0 else None)
D(ratchet(r_(), F(19), 900, 2200, 12, 30), F(364), 0.09, -0.1, "THE DIAL RATCHET 364-383: a quick clicky ratchet run, rising pitch ...")
H(add(nrm(kick(13, 1.0)), 0.5 * nrm(G.switch_click(r_())), 0.3 * nrm(G.mug_clink(r_()))), F(383), 0.6, -0.1, "... + THE MAX HIT + kick ON 383")
D(pop_(r_(), 600, 1500), F(395), 0.04, 0.3, "the '+1%' chip pop 395-400")
bip = lambda f: fades(np.sin(TAU * f * tt(0.07)) * np.exp(-tt(0.07) / 0.03), 0.001, 0.01)
K(bip(1568.0), F(397), 0.14, 0.15, "'barely' 397: THE METER 'BIP' (everything ducks 391-403) ...")
K(bip(2093.0), F(401), 0.14, 0.15, "... + a second higher bip as 20 -> 21")
D(ratchet(r_(), F(16), 1800, 900, 16, 9, -1), F(424), 0.04, -0.1, "the dial eases back 424-440: a soft reverse ratchet")
S(yawn_synth(1.3), F(452), 0.05, 0.25, "the yawn 452-492: a soft synth 'yawn' pitch-bend tone (NO voice; + the pad sags a semitone)")
S(neon(r_(), 1.1), F(494), 0.05, -0.2, "'staying' 494: THE ON SIGN glow-up (a neon buzz swell + the pad swell)")
# 3 THE LIVING ROOM, lamp (544-786)
for j, fr_ in enumerate((546, 554, 560, 564, 572, 582, 590, 597, 602)):
    rr = r_(); S(swipe(rr, float(rr.uniform(0.1, 0.15)), float(rr.uniform(900, 1400)), float(rr.uniform(4000, 6500))), F(fr_), 0.05 if fr_ < 597 else 0.035,
                 float(rr.uniform(-0.1, 0.3)), "PHONE SWIPE SWISHES on every SWIPES frame 546-602 (soft, slightly varied)" if j == 0 else None)
D(bwip(r_()), F(588), 0.05, 0.25, "Brainy's hop 580-596: a soft 'bwip'")
D(pop_(r_(), 400, 1000), F(600), 0.06, 0.1, "THE MEME: the battery icon pops in 599-605: a soft pop")
S(rustle(r_(), 0.6), F(608), 0.02, -0.1, "the lower + turn 606-628: near silence, a faint cloth rustle")
D(bwee_dun(r_()), F(631), 0.1, 0.1, "'phone charger' 631-640: THE CHARGING 'BWEE-DUN' (rising sine + two-note 'dun' chord)")
for j, (a_, b_) in enumerate(((636, 652), (666, 680))):
    D(G.bubbles_small(r_(), F(b_ - a_), 25), F(a_), 0.03, 0.3, "the juice-box sips 636-652 / 666-680: soft synth straw bubbles" if j == 0 else None)
H(stamp_slam(r_()), F(656), 0.5, 0.0, "the stamp slam 656-657 ...")
K(sting(r_()), F(657), 0.2, 0.0, "'never' 657: THE STING (bright, short) -> the RECORD-STOP SILENCE")
S(swipe(r_(), 0.25, 3000, 900), F(690), 0.04, -0.2, "the stamp out 690-696: a soft whoosh")
K(twinkles(r_(), 0.35, 6, 96, 108), F(698), 0.07, 0.2, "'Follow' 698: the phone -> sign sparkle (a bright little twinkle)")
for j, fr_ in enumerate((708, 718)): D(pat(r_()), F(fr_), 0.03, -0.2, "the nod 706-722: two soft taps" if j == 0 else None)
cheer = np.zeros(ns(0.8))
for j, m in enumerate((79, 83, 86, 91)): G._place_mono(cheer, blip_note(m2f(m), m2f(m) * 1.03, 0.1), 0.07 * j)
D(cheer, F(704), 0.04, 0.3, "Brainy's cheer 702-740: a little rising synth blip arpeggio (no voice)")
D(poof(r_()), F(745), 0.06, 0.2, "THE POOF 745-753: a soft puff")
D(G.switch_click(r_()), F(758), 0.06, -0.3, "THE NEXT MORNING: the lamp click OFF 758")
for j, fr_ in enumerate((761, 764, 767, 770)): S(G.page(r_(), 1.0), F(fr_), 0.05, (-0.2, 0.2)[j % 2], "rapid calendar flips 761-770 (FRI -> SAT -> SUN -> MON)" if j == 0 else None)
S(shimmer(r_(), F(20), 3000, 8000), F(752), 0.04, -0.2, "the sun-rise shimmer 752-772")
D(twinkles(r_(), 0.2, 4, 98, 108), F(756), 0.04, 0.15, "a fresh-sandwich sparkle 756-762")
D(bwip(r_(), 380, 820), F(768), 0.045, 0.25, "Brainy's hop back 760-776: a soft 'bwip'")
S(riser(r_(), F(15), 500, 5000), F(772), 0.06, 0.0, "BUILD INTO frame 0's CRUNCH 772-786: an airy riser + the snare build (THE LOOP)")
ev(F(787) - 0.001, "THE LOOP 786 -> 0: no fade; room tone + funk circular, the build lands on frame 0's CRUNCH-BITE + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": None, "s": (make_ir(0.5, 47, pre=0.006, hf=0.6), 0.07),
      "d": (make_ir(0.4, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.5, 17, pre=0.01, hf=0.85), 0.04),
      "k": (make_ir(0.9, 71, pre=0.01, hf=0.8), 0.08)}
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

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
del vx, vv
duck = np.zeros(N)
for w_ in words: duck[max(0, ns(w_["s"] - 0.08)):ns(w_["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
dip = env_fr([(0, 1), (391, 1), (393, 0.3), (400, 0.3), (404, 1), (787, 1)])   # 'barely': everything ducks for the tiny bip
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -23.0))
HIT_REL = float(os.environ.get("HIT_REL", -2.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
STING_REL = float(os.environ.get("STING_REL", -5.0))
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
hit = rel(BUS["h"], HIT_REL); sting_ = rel(BUS["k"], STING_REL)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20) * dip)   # music -6..-9 dB under every word (+ a 2.2 kHz carve)
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20) * dip)
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20) * dip, 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20) * dip, 4.0)
mk = carve(sting_ * 10 ** ((-6.0 * duck) / 20), 4.0)
m, s, a, hm, mk = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]), regate(mk, BUS["k"]))
del BUS, hit, sting_
s = s + mk   # stem_sfx = room/dry sfx + stingers
raw = v + crop(hp(ext(m + s + hm + a), 25))
def limit(x): return crop(limiter(ext(x), -1.6, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N) and mix.shape[1] == 1259200
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("stings", mk)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 99, "HOOK"), (99, 210, "PIE+CAL"), (210, 260, "TAG"), (260, 342, "BREATH+TURN"), (342, 440, "DIAL+METER"), (440, 544, "YAWN+ON"),
                     (544, 597, "SCROLL"), (597, 698, "MEME"), (698, 787, "FOLLOW+LOOP")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
pk = np.abs(hm[:, :ns(0.2)]).max(0); print("frame-0 hit peak at ms", round(int(np.argmax(pk)) / SR * 1000, 1))
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("CRUNCH 0", 0, 6), ("KACHING 223", 223, 229), ("CLICK 314", 314, 320), ("MAX 383", 383, 389), ("BIP 397", 397, 403),
                     ("BWEE 631", 631, 640), ("STING 657", 656, 662), ("FOLLOW 698", 698, 704)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
