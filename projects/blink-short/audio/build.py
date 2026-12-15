# Sound for "Blink Blackout" (BlinkShort), Bean Stories: 23.633 s (709 frames @ 30 fps), 48 kHz stereo, N = 1134400.
# Adapted from chills-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real recordings, no famous shutter / projector sample, no OS / app sound, no real song or jingle). No sfx_gen voice functions are used
# (the yawn, the owl, the "hm-hm" and the squint "hmmm" are plain synth tones). Every melody is ORIGINAL.
# Cues keyed off /home/user/lookmatch/BLINK_BRIEF.md (AUDIO) + src/videos/blink/story.ts (BEAT, CUTS, BLINKS, SHUTTERS, blinkAt,
# shutterAt, clickerAt, blackoutAt, dayAt, ...) + ../voice/words.json.
# THE SCORE: a light, curious, playful original cue in F major at 81.24 BPM, EXACTLY 32 beats per loop (beat b at b * 35450 samples):
#   pizzicato + glockenspiel / celesta lead + upright-bass pluck + brushed light kit + warm pad. PROM (shots 1, 2, 4: one circular buffer):
#   the theme -> calmer -> lullaby (303-407) ; EDIT (shot 3): a sneaky D-minor variation (pizz + a low reedy synth) -> tremolo tension
#   (508-586) -> bright F resolve 586 ; shot 4 back to the bright theme, a pizz run building into frame 0's HIT (THE LOOP).
import json, os
from functools import lru_cache
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, modal)
from instruments import (m2f, glock, pluck, pad, brass, celesta, musicbox, brush, bassoon, sub_bass)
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
R = np.random.default_rng(20261215 + 709)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 175, 407, 620, 709]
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
def poof(r):
    return fades(add(nrm(G.powder_puff(r)) * 0.8, 0.5 * nrm(breath(r, 0.3, 800, 3000, True, 0.01))), 0.002, 0.08)
def riser(r, d=0.8, f0=300, f1=4000):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.7, 0.4)
    return fades(nrm(z) * (t / d) ** 2, 0.01, 0.004)
def swhistle(r, pts, d, wob=0.0, wob_rate=5.0, breath_=0.08):
    """a SLIDE WHISTLE (sine piston whistle + breath hiss; not a voice). pts = [(t, Hz)]"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + wob * np.sin(TAU * wob_rate * t))
    ph = phase(f); y = np.sin(ph) + 0.07 * np.sin(2 * ph + 0.3) + 0.025 * np.sin(3 * ph)
    y += bp(r.standard_normal(n), 1500, 7000, 1) * breath_
    env = np.clip(t / 0.03, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
    return fades(y * env, 0.004, 0.03)
def kachunk(r, k=1.0):
    """a heavy mechanical 'ka-CHUNK'"""
    y = np.zeros(ns(0.6))
    G._place_mono(y, nrm(add(nrm(G.switch_click(r)), 0.6 * nrm(G.woodblock(r, 1100, 1.0, 0.04)))) * 0.45, 0.0)
    G._place_mono(y, nrm(add(nrm(G.clank(r, 300 * k)), 1.3 * nrm(thump(r, 150, 55, 1.0, 0.25, 0.05)), 0.4 * nrm(G.rattle(0.18, r, 70, None, True)))), 0.055)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.05)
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
def sparkle_gliss(r, d=0.6, m0=86, steps=8, step=(0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24)):
    y = np.zeros(ns(d + 0.8))
    for j in range(steps): G._place_mono(y, celesta(m2f(m0 + step[j]), 0.4 + 0.05 * j, r, 0.6), d * j / steps)
    L = ns(d + 0.4); y[:L] += 0.3 * nrm(fit(G.sparkler(d + 0.4, r), L)) * np.sin(np.pi * np.arange(L) / L)
    return fades(nrm(y), 0.002, 0.1)
def shk(r, g=1.0):
    """THE BLINK: a crisp synthesized eyelid 'shk' (~50 ms filtered-noise swish rising 1.8 -> 6.5 kHz, a soft click at its peak ~25 ms)"""
    d = 0.06; n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.interp(T, [0, 0.025, d], [1800, 6500, 4000]), 0.6, 0.2)
    env = np.interp(t, [0, 0.022, 0.026, d], [0, 1, 0.8, 0]) ** 1.3
    c = np.zeros(n); k0 = ns(0.024); m = n - k0; tc = np.arange(m) / SR
    c[k0:] = modal(m / SR, [(3100, 1.0, 0.0015), (5200, 0.5, 0.0008)], r)[:m] + hp(r.standard_normal(m), 4000) * np.exp(-tc / 0.0005) * 0.6
    return fades(lp(nrm(z) * env + 0.4 * nrm(lp(c, 9000)), 11000) * g, 0.002, 0.008)
def snip(r):
    """one scissors 'snip': a short bright shear noise + a metallic ping"""
    d = 0.12; t = tt(d)
    y = hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.006) + 0.6 * modal(d, [(3520, 1.0, 0.03), (5870, 0.5, 0.02), (8200, 0.25, 0.012)], r)[:len(t)]
    y += 0.3 * bp(r.standard_normal(len(t)), 1500, 4000, 1) * np.interp(t, [0, 0.01, 0.025, d], [0, 1, 0, 0])
    return fades(y, 0.0003, 0.03)
def bonk(r):
    """the bin: a hollow tin 'bonk' (inharmonic modes + a low body)"""
    d = 0.7; t = tt(d)
    y = modal(d, [(410, 1.0, 0.22), (1090, 0.55, 0.12), (1960, 0.35, 0.07), (2870, 0.2, 0.04)], r, glide=0.04)[:len(t)]
    y = y + fit(thump(r, 180, 90, 0.6, d, 0.05), len(t)) + hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.0015) * 0.4
    return fades(nrm(y), 0.0003, 0.06)
def tape_rip(r, d=0.28):
    """a quick sticky 'zzrrip': a noise band rising 700 -> 4500 Hz chopped by sticky grain bursts"""
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: 700 * (4500 / 700) ** np.clip(T / d, 0, 1), 0.5, 0.3)
    grain = 0.45 + 0.55 * (0.5 + 0.5 * np.sign(np.sin(TAU * (90 + 160 * t / d) * t + 3 * smooth_noise(n, r, 40))))
    grain = ndimage.uniform_filter1d(grain, ns(0.0008))
    env = np.interp(t, [0, 0.02, d * 0.8, d], [0, 1, 0.9, 0])
    return fades(nrm(z) * grain * env, 0.002, 0.02)
def hoo(r, f0=400, d=0.32):
    """an OWL-ISH 'hoo': a hollow sine with a little rise-and-fall + breath noise (tone-based, not a recording)"""
    t = tt(d); f = f0 * (1 + 0.05 * np.sin(np.pi * t / d)) * (1 + 0.006 * np.sin(TAU * 16 * t)); ph = phase(f)
    y = np.sin(ph) + 0.08 * np.sin(2 * ph) + 0.12 * bp(r.standard_normal(len(t)), 300, 1500, 1)
    return fades(lp(y, 1800) * np.sin(np.pi * t / d) ** 1.3, 0.01, 0.04)
def gull(r):
    """a distant gull-ish 'kee-aw' synth chirp: a nasal saw glide (tone-based)"""
    d = float(r.uniform(0.25, 0.42)); t = tt(d)
    f = np.interp(t, [0, d * 0.25, d], [r.uniform(1300, 1600), r.uniform(1900, 2300), r.uniform(1000, 1250)]) * (1 + 0.012 * np.sin(TAU * 28 * t))
    ph = phase(f); y = sum(np.sin(k * ph) / k ** 1.2 for k in range(1, 7))
    y = peq(bp(y, 900, 5000, 1), 2600, 6, 1.5)
    return fades(y * np.sin(np.pi * t / d) ** 1.2, 0.005, 0.03)

# ============================ THE SCORE (ORIGINAL) ============================
@lru_cache(maxsize=None)
def pz(m, vel=0.6, dur=0.5, bright=0.45):
    return pluck(m2f(m), vel, rng(int(m * 997 + vel * 100 + dur * 10)), dur, bright, 0.18)
@lru_cache(maxsize=None)
def ub(m, vel=0.8, dur=0.6):
    return G.ubass(m2f(m), vel, rng(int(m * 31 + vel * 10)), dur)
def ens(ms, dur, vel=0.5, r=None, att=0.4, rel=0.7, bright=2600, vib=7.0, swell=None):
    """a soft synth STRING SECTION: four detuned bowed-saw voices per note, slow attack, vibrato, stereo spread"""
    n = ns(dur + rel); t = np.arange(n) / SR; out = np.zeros((2, n))
    env = np.clip(t / att, 0, 1) ** 1.6 * np.clip((dur + rel - t) / rel, 0, 1) ** 1.2
    if swell is not None: env = env * np.interp(t, swell[0], swell[1])
    for m in ms:
        f = m2f(m); Kq = int(max(1, min(18, 7000 / f)))
        for v, (dc, pn) in enumerate(((-11, -0.75), (-4, -0.25), (4, 0.25), (11, 0.75))):
            cents = dc + vib * np.clip((t - 0.2) / 0.5, 0, 1) * np.sin(TAU * (4.8 + 0.35 * v) * t + r.uniform(0, TAU))
            ph = phase(f * 2 ** (cents / 1200)); y = np.zeros(n)
            for k in range(1, Kq + 1):
                y += (1 / k) / (1 + (k * f / bright) ** 2) * np.sin(k * ph + r.uniform(0, TAU))
            th = (pn + 1) * np.pi / 4; out[0] += y * np.cos(th); out[1] += y * np.sin(th)
    return fades(out * env[None, :] * vel / np.sqrt(len(ms) * 4), 0.002, 0.01)
def kick(r, g=1.0): return thump(r, 120, 48, g, 0.3, 0.06)
def shaker(r, g=1.0):
    t = tt(0.07); return fades(bp(r.standard_normal(len(t)), 5000, 12000, 2) * np.sin(np.pi * t / 0.07) ** 2 * g, 0.001, 0.01)
def rim(r, g=1.0): return fades(add(nrm(G.woodblock(r, 1650, 1.0, 0.05)), 0.4 * nrm(tik(r, 3400))) * g, 0.0003, 0.01)

CHD = {"F": (41, (65, 69, 72)), "Dm": (38, (62, 65, 69)), "Bb": (34, (62, 65, 70)), "C": (36, (64, 67, 72)), "C7": (36, (64, 67, 70)),
       "Am": (45, (64, 69, 72)), "A": (33, (61, 64, 69))}

def C(buf, x, b, g=1.0, p=0.0):
    """circular add at beat b (global grid, frame 0 = beat 0)"""
    x = pan(x, p) if np.ndim(x) == 1 else x
    i0 = int(round(b * N / NB)) % N; n = x.shape[1]; e = min(N, i0 + n)
    buf[:, i0:e] += g * x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += g * x[:, e - i0:]
def render(plan, mel, inst="glock"):
    mus = np.zeros((2, N))
    for b0, b1, ch, mode, gain in plan:
        root, tri = CHD[ch]; d = (b1 - b0) * BEAT_SEC; r = r_()
        pv = {"play": 0.22, "bright": 0.26, "calm": 0.24, "lull": 0.34, "sneak": 0.2, "tense": 0.3}[mode]
        C(mus, pad([m2f(x - 12) for x in tri], d, pv, r, att=0.25, rel=0.6, warm=900 if mode != "lull" else 650), b0, gain)
        if mode == "tense":   # a held tremolo string note + the chord, slow tremolo
            tr = ens([tri[0], tri[2], root + 24], d, 0.5, r, att=0.4, rel=0.5, bright=2200, vib=5)
            tr = tr * (0.55 + 0.45 * np.abs(np.sin(TAU * 3.0 * np.arange(tr.shape[1]) / SR)))[None, :]
            C(mus, tr, b0, gain)
        for o in np.arange(0, b1 - b0 - 1e-9, 0.5):
            b = b0 + o; on = o % 1 == 0; rr = r_()
            if mode in ("play", "bright", "calm"):   # pizzicato: root-chord bounce on the eighths + upright bass
                seq = (tri[0], tri[2], tri[1], tri[2] + (5 if mode == "bright" else 0))
                C(mus, pz(seq[int(o * 2) % 4], 0.55 if on else 0.42, 0.45), b, gain * (0.28 if mode != "calm" else 0.22), 0.25)
                if on: C(mus, ub(root + 12 if int(o) % 2 == 0 else root + 19, 0.8, 0.55), b, gain * 0.5, -0.05)
            elif mode == "sneak":    # tip-toe pizz on the eighths, low + muted
                seq = (root + 12, root + 19, root + 24, root + 19)
                C(mus, lp(pz(seq[int(o * 2) % 4], 0.6 if on else 0.4, 0.3, 0.3), 2200), b, gain * 0.32, 0.2)
                if on: C(mus, ub(root + 12, 0.8, 0.45), b, gain * 0.45, -0.05)
            elif mode == "lull" and on:   # music box arpeggio
                x = (tri[0] + 12, tri[1] + 12, tri[2] + 12, tri[1] + 12)[int(o) % 4]
                C(mus, musicbox(m2f(x), 0.5, rr, 1.4), b, gain * 0.18, 0.3)
        for o in np.arange(0, b1 - b0 - 1e-9, 0.5):   # brushed light kit
            b = b0 + o; ab = b % 2; rr = r_()
            if mode in ("play", "bright"):
                if abs(ab) < 1e-6: C(mus, kick(rr), b, gain * 0.22)
                if abs(ab - 1) < 1e-6: C(mus, rim(rr), b, gain * 0.08, 0.15)
                C(mus, shaker(rr), b, gain * (0.05 if o % 1 else 0.035), 0.4)
                if abs(ab - 1.5) < 1e-6: C(mus, brush(0.6, rr, 0.3), b, gain * 0.06, -0.2)
            elif mode == "calm":
                C(mus, shaker(rr), b, gain * 0.03, 0.4)
                if abs(ab) < 1e-6: C(mus, kick(rr), b, gain * 0.12)
            elif mode == "sneak":   # the ticking groove
                C(mus, rim(rr), b, gain * (0.06 if o % 1 else 0.035), 0.3)
                if abs(ab) < 1e-6: C(mus, kick(rr), b, gain * 0.14)
    for b, db, m, v in mel:
        r = r_(); hold = max(0.35, db * BEAT_SEC * 1.4)
        if inst == "glock":
            C(mus, glock(m2f(m), v, r, hold + 0.6), b, 0.22, -0.15); C(mus, pz(m - 12, round(v * 0.6, 2), 0.4), b, 0.1, -0.1)
        elif inst == "celesta":
            C(mus, celesta(m2f(m), v, r, hold + 0.8), b, 0.24, -0.1)
        elif inst == "reed":   # a low muted clarinet-ish synth (reedy double-reed voice through a low-pass)
            C(mus, lp(bassoon(m2f(m), db * BEAT_SEC * 0.85, v, r), 1600), b, 0.3, -0.1)
    return mus

# PROM (shots 1, 2, 4: ONE circular buffer; frame 0 = beat 0)
prom_plan = [(0, 2, "F", "play", 1.0), (2, 4, "Dm", "play", 1.0), (4, 6, "Bb", "play", 1.0), (6, 8, "C", "play", 1.0),
             (8, 10, "F", "calm", 0.9), (10, 12, "Am", "calm", 0.9), (12, 13.5, "Bb", "calm", 0.85),
             (13.5, 15.5, "Bb", "lull", 0.9), (15.5, 18.5, "F", "lull", 0.9),
             (28, 29, "F", "bright", 1.0), (29, 30, "Dm", "bright", 1.0), (30, 31, "Bb", "bright", 1.0), (31, 32, "C7", "bright", 1.05)]
prom_mel = [(0, .5, 72, .6), (.5, .5, 77, .6), (1, .25, 81, .65), (1.25, .25, 79, .55), (1.5, .5, 77, .6), (2, .5, 74, .55), (2.5, .5, 77, .6),
            (3, .5, 81, .62), (3.5, .5, 82, .66),
            (4, .5, 82, .6), (4.5, .25, 81, .55), (4.75, .25, 79, .55), (5, .5, 77, .6), (5.5, .5, 74, .55), (6, .5, 76, .58), (6.5, .5, 79, .6),
            (7, .75, 84, .66),
            (8, 1, 81, .5), (9, .5, 79, .45), (9.5, .5, 77, .45), (10, 1, 76, .5), (11, .5, 72, .45), (11.5, .5, 76, .48), (12, 1, 77, .5), (13, .5, 74, .45),
            (28, .5, 72, .66), (28.5, .5, 77, .66), (29, .25, 81, .7), (29.25, .25, 79, .6), (29.5, .5, 77, .66), (30, .5, 82, .7), (30.5, .5, 81, .66),
            (31, .5, 79, .66)]
lull_mel = [(14, 1, 77, .5), (15, 1, 72, .45), (16, .5, 81, .45), (16.5, .5, 79, .4), (17, 1, 77, .45), (18, .5, 76, .4)]
PROM = render(prom_plan, prom_mel, "glock") + render([], lull_mel, "celesta")
# EDIT (shot 3: the sneaky D-minor "behind the scenes" variation on the global grid)
edit_plan = [(18, 20, "Dm", "sneak", 1.0), (20, 22, "Bb", "sneak", 1.0), (22, fb(508), "A", "sneak", 1.0),
             (fb(508), fb(586), "C7", "tense", 0.95), (fb(586), 28.2, "F", "bright", 0.9)]
edit_mel = [(18.5, .5, 50, .6), (19, .5, 53, .6), (19.5, .5, 57, .65), (20, .5, 56, .6), (20.5, .5, 57, .62), (21, 1, 53, .6),
            (22, .5, 52, .6), (22.5, .5, 49, .62)]
EDIT = render(edit_plan, edit_mel, "reed")
# the pizz run building into frame 0 (THE LOOP) + risers + swell
for j, m in enumerate((72, 74, 76, 77, 79, 81, 82, 84)): C(PROM, pz(m, round(0.45 + 0.04 * j, 2), 0.35, 0.55), 31 + j / 8, 0.2, 0.2 - 0.05 * j)
C(PROM, pan(riser(r_(), F(19), 300, 5000), 0) * 0.05, fb(690))
C(PROM, pan(riser(r_(), F(27), 250, 3500), 0) * 0.05, fb(380))
C(PROM, ens([65, 69, 72, 77], F(30), 0.4, r_(), att=0.8, rel=0.05, bright=2600, swell=([0, F(30)], [0.2, 1.0])) * 0.18, fb(678))

def room(x, rt, mix, seed):
    ir = make_ir(rt, seed, pre=0.015, hf=0.5); return x + mix * convolve_st(x, ir)[:, :x.shape[1]]
EDIT = room(np.stack([lp(EDIT[c], 4200) for c in range(2)]), 0.8, 0.2, 11)
tN = np.arange(N) / SR; FR = tN * FPS
gM = np.interp(FR, [0, 40, 60, 175, 290, 303, 346, 357, 400, 407, 420, 508, 586, 600, 620, 676, 709],
               [1.0, 0.9, 0.85, 0.85, 0.85, 0.9, 0.95, 1.0, 1.0, 0.8, 0.85, 0.9, 1.0, 0.9, 1.0, 0.95, 1.0])
MUS = np.zeros((2, N))
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    MUS[:, a_:b_] = (EDIT if i == 2 else PROM)[:, a_:b_] * gM[None, a_:b_] * (1.0 if i != 2 else 1.5)
del PROM, EDIT
ev(0, f"MUSIC: THE SCORE (original playful 'curious detective-lite' cue, F major, {BPM:.2f} BPM, 32 beats / loop; pizzicato + glockenspiel lead + upright-bass pluck + brushed light kit + warm pad): frame 0 = a downbeat, the bouncy theme F Dm Bb C")
ev(F(175), "MUSIC: HARD CUT 175: the theme a step calmer (F Am Bb: pizz + bass + shaker, glock phrases)")
ev(F(bf(13.5)), "MUSIC: 'closed' 303 -> 'dark' 346: dims into a LULLABY colour (music-box arpeggio + celesta + pad, kit out); THE PAUSE 357-407 night hold + riser 380-407")
ev(F(407), "MUSIC: HARD CUT 407 THE TURN: the sneaky 'behind the scenes' variation (D minor: tip-toe pizz + low muted reedy clarinet-ish synth + rim-tick groove)")
ev(F(508), "MUSIC: 508-586 the meme's comic tension (held C7 tremolo strings + pad)")
ev(F(586), "MUSIC: 'together' 586: the bright F resolve (pizz + glock + kit)")
ev(F(620), "MUSIC: HARD CUT 620: the theme back, bright + proud (F Dm Bb C7); 678-708 string swell + riser + pizz run up the F scale INTO frame 0's downbeat (THE LOOP)")

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(709)
tB = np.arange(nB) / SR
# the sea wash: filtered noise swells on the cyc grid (8 per loop, period N / 8 samples: loop-safe)
cyc = (np.arange(nB) % (N // 8)) / (N / 8)
sw = (0.5 - 0.5 * np.cos(TAU * cyc)) ** 1.6
def washch(swc):
    sc = swc[::512]; Tc = tB[::512]
    return shape(colored(nB, ra, 1.0), lambda T, Fq: 1 / (1 + (Fq[:, None] / (350 + 1600 * np.interp(T, Tc, sc))[None, :]) ** 2), 2048, 512)[:nB] * (0.25 + 0.75 * swc)
wash = np.stack([washch(sw), washch(np.roll(sw, ns(0.15)))])
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.12, 700))
gulls = np.zeros((2, nB)); tm = 1.3
while tm < nB / SR - 1.0:
    k_ = int(ra.integers(1, 4)); pn = float(ra.uniform(-0.85, 0.85))
    for j in range(k_): place(gulls, pan(gull(ra), pn), tm + 0.32 * j + ra.uniform(0, 0.05), float(ra.uniform(0.4, 0.9)))
    tm += float(ra.uniform(2.6, 4.8))
gulls = np.stack([lp(gulls[c], 4000) for c in range(2)])
sea = circ(0.6 * norm2(wash) + 0.3 * brz + 0.1 * norm2(gulls), XL)
night = circ(0.27 * norm2(wash) + 0.25 * brz, XL) + 0.05 * st((np.sin(TAU * 110 * tN) * 0.3 + np.sin(TAU * 165 * tN) * 0.2) * (0.8 + 0.2 * np.sin(TAU * 0.3 * tN)))
nl = np.interp(FR, [0, 334, 346, 709], [0, 0, 1, 1])
# THE EDITING ROOM: a warm small-room tone + the projector hum / whirr (switch-on swell 407-415, one flutter 410) + the film-gate rattle from 409
roomt = norm2(circ(G.room_tone(nB / SR, ra, 1.1), XL))
ph50 = phase(np.full(N, 60.0) * (1 + 0.003 * np.sin(TAU * 0.5 * tN)))
hum = lp(np.sin(ph50) + 0.5 * np.sin(2 * ph50 + 0.4) + 0.3 * np.sin(3 * ph50 + 1) + 0.15 * np.sin(5 * ph50), 800)
whirr = bp(colored(N, ra, 0.5), 900, 3500, 1) * (0.8 + 0.2 * np.sin(TAU * 12 * tN))
hum_lv = np.interp(FR, [407, 409, 410, 410.6, 411.3, 415, 709], [0.15, 0.6, 0.9, 0.3, 0.85, 1.0, 1.0])
gate = np.zeros(N); per = 1 / 24.0; j = 0
while j * per < N / SR - 0.06:
    G._place_mono(gate, tik(ra, 1900 + 250 * (j % 2), 1.0) * (0.7 + 0.3 * (j % 2)), j * per); j += 1
gate = bp(gate, 900, 6000, 1) * np.clip((FR - 409) / 3, 0, 1)
editamb = 0.55 * roomt + 0.35 * st(norm2(hum) * hum_lv) + 0.16 * st(norm2(whirr) * hum_lv) + 0.22 * pan(norm2(gate), 0.15)
gP = ((FR < 407) | (FR >= 620)).astype(float); gE = 1 - gP
AMB = (sea * (1 - 0.55 * nl)[None, :] + night * nl[None, :] * 0.7) * gP[None, :] + editamb * gE[None, :]
del wash, brz, gulls, sea, night, roomt, editamb, hum, whirr, gate
ev(0, "AMB: the promenade at golden hour (shots 1/2/4, CIRCULAR 708 -> 0): a soft sea wash (filtered noise swells, 8 per loop on the cyc grid), a light breeze, distant gull-ish synth chirps (tone-based 'kee-aw' glides)")
ev(F(334), "AMB: 334-407 the NIGHT: the sea softens + a low warm night tone")
ev(F(407), "AMB: THE EDITING ROOM 407-620: warm small-room tone + the projector hum / whirr (swelling 407-415, ONE flutter 410) + the film-gate RATTLE loop (a steady 24 Hz filtered tick train) from 409")

# ---------------- THE SHUTTER DROPOUT on the music + ambience bed (not the voice): -10 dB + low-pass sweep to ~600 Hz for the 5 shutter frames
def lid_env(f, p, c=2, h=1, o=2):
    sm = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
    return np.where((f < p - c) | (f > p + h + o), 0, np.where(f < p, sm((f - (p - c)) / c), np.where(f <= p + h, 1, 1 - sm((f - p - h) / o))))
SHUTTERS = [11, 85, 128]
dk = np.zeros(N)
for p in SHUTTERS: dk = np.maximum(dk, lid_env(FR, p - 0.5, 2.5, 1.5, 2.5))
def dropout(x):
    T0 = tN[::128]; d0 = dk[::128]
    def g(T, Fq):
        dd = np.interp(T, T0, d0)[None, :]
        return (1 - dd) + dd * 10 ** (-10 / 20) / np.sqrt(1 + (Fq[:, None] / 600) ** 4)
    return np.stack([shape(x[c], g, 1024, 128)[:N] for c in range(2)])
MUS = dropout(MUS); AMB = dropout(AMB)
for p in SHUTTERS: ev(F(p - 2), f"DROPOUT {p - 2}-{p + 3}: the music + ambience bed ducks -10 dB with a low-pass sweep to ~600 Hz (voice untouched), then snaps back")
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0); place(B[(i, "a")], AMB[:, a_:b_], 0.0, 1.0)
del MUS, AMB

# ============================ SFX ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight low thump + a bright 'BLINK!' sparkle (rising glassy glint + a tiny F pluck chord) + the eyelid 'shk'; peak < 40 ms"""
    y = np.zeros((2, ns(1.2)))
    place(y, pan(nrm(thump(r, 150, 46, 1.0, 0.35, 0.07)), 0), 0.0, 1.0)
    pc = np.zeros(ns(1.2))
    for m in (65, 72, 77, 81): G._place_mono(pc, fit(pz(m, 0.8, 0.8, 0.6), ns(1.2)), 0.0)
    place(y, pan(nrm(pc), 0.1), 0.0, 0.45)
    place(y, pan(nrm(zing_up(r, 0.16, 2200, 8600, trem=14)), -0.3), 0.0, 0.32)
    place(y, pan(nrm(glock(m2f(96), 0.8, r, 0.8)), 0.25), 0.0, 0.2)
    place(y, pan(nrm(shk(r)), 0.0), 0.0, 0.4)
    return fades(y / np.abs(y).max(), 0.0003, 0.2)
SHK_OFF = 0.024
# 1 THE PROMENADE (0-174)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook: tight low thump + bright 'BLINK!' sparkle (rising glassy glint + tiny F pluck chord + glock ting) + the eyelid 'shk' (peak < 40 ms)")
for p in SHUTTERS:
    H(shk(r_()), F(p) - SHK_OFF, 0.8, 0, f"SHUTTER {p}: the crisp eyelid 'shk' (filtered-noise swish + soft click, peak ON {p})")
S(G.bloop(500, 1200, 0.12, 1.0, 0.04, 0.2), F(20), 0.07, 0.35, "the clicker pops into his hand 20: a tiny 'pop'")
for k in range(15):
    fr_ = 26 + k * 24 / 14
    D(add(tik(r_(), 2300 * 2 ** (k / 24), 1.0), 0.5 * nrm(G.timer_tick(r_()))), F(fr_), 0.24, 0.35,
      "'fifteen' 26-50: 15 CLICKER TICKS (a crisp mechanical click per counter step 26 -> 50, each a tiny pitch rise)" if k == 0 else None)
K(G.ding(r_(), m2f(91), 1.0, 1.0), F(50), 0.12, 0.35, "50: the last click ON 50 + a little 'ding'")
S(G.whoosh(F(20), r_(), F(12), 250, 1400, 0.9, 0.1, 0.15), F(60), 0.03, 0, "the glide in 60-80: a soft whoosh")
S(add(nrm(G.whoosh(0.18, r_(), 0.05, 1200, 4000, 0.7, 0.06, 0.3)), 0.5 * nrm(G.bloop(900, 400, 0.12, 1.0, 0.04, 0.1))), F(99), 0.05, 0.35, "the clicker away ~100: a soft 'fwip'")
S(G.boing(r_(), 230, 0.6), F(131), 0.11, 0.35, "the BLACKOUT sign pops up 131-137: a springy 'boing' ...")
bw = add(nrm(G.power_down(r_(), 0.45, 300, 60)), 0.6 * nrm(thump(r_(), 140, 60, 1.0, 0.3, 0.06)))
K(fades(bw, 0.002, 0.05), F(138), 0.22, 0.3, "'blackout' 138: the sign THUNK + a tiny comic power-down 'bwomp' synth ON 138")
S(riser(r_(), F(14), 400, 4500), F(160), 0.045, 0, "160-174: a short riser into the cut")
S(poof(r_()), F(166), 0.07, 0.35, "the poof 166-174: a soft 'pff'")
# 2 THE DAY CLOCK (175-406)
for p in (212, 270): D(shk(r_()), F(p) - SHK_OFF, 0.14, 0, f"idle blink {p}: a soft 'shk' (-12 dB, no dropout)")
n_ = ns(F(11)); t_ = np.arange(n_) / SR
pw = band(n_, r_(), lambda T: 500 * (5000 / 500) ** np.clip(T / t_[-1], 0, 1), 0.6, 0.3) * (t_ / t_[-1]) ** 1.5
S(fades(nrm(pw), 0.01, 0.005), F(228), 0.1, -0.2, "'ten percent' 228-239: the PIE-CHART WHOOSH (a rising swish as the wedge sweeps to 10 %) ...")
K(G.ding(r_(), m2f(88), 1.0, 1.2), F(239), 0.16, -0.2, "... + a 'ding' ON 239")
S(tri_synth([(0, 560), (0.2, 520), (F(14), 260)], F(14), 1100, 0.02, 4.5), F(292), 0.08, 0.1, "'closed' 292-306: the doze: a soft descending 'yawn' synth glide (filtered triangle, NOT a voice)")
S(hoo(r_(), 420, 0.24), F(340), 0.07, -0.4, "'dark' 340-352: the NIGHT: an OWL-ISH SYNTH HOOT 'hoo-hoo' (two hollow sine notes + breath) ...")
S(hoo(r_(), 395, 0.42), F(346), 0.07, -0.4, None)
K(celesta(m2f(96), 0.6, r_(), 1.2), F(346), 0.08, 0.35, "... + a celesta star twinkle ON 346")
for j, (fr_, m) in enumerate(((353, 98), (366, 93), (378, 100), (391, 96), (400, 103))):
    D(celesta(m2f(m), 0.5, r_(), 1.0), F(fr_), 0.05, (-0.5, 0.4, -0.2, 0.5, 0.0)[j], "THE PAUSE 353-400: soft celesta star twinkles (dayAt.twinkle)" if j == 0 else None)
D(add(pz(76, 0.6, 0.4), at(pz(81, 0.55, 0.5), 0.07)), F(362), 0.08, -0.3, "the peek 362: a tiny 'ooh' pluck")
for p in (372, 386): D(shk(r_()), F(p) - SHK_OFF, 0.14, 0, f"waking blink {p}: a soft 'shk'")
ev(F(380), "380-406: a riser into 407 (music)")
# 3 THE EDITING ROOM (407-619)
H(kachunk(r_(), 0.9), F(407) + 0.004, 0.7, 0, "'Now' 407: THE PROJECTOR SWITCH-ON: a chunky 'ka-CHUNK' (+ the warm hum swelling 407-415 on amb) ...")
D(G.rattle(0.12, r_(), 120, None, False), F(410), 0.06, 0.15, "... + ONE tiny flutter at 410; the FILM RATTLE loop runs from 409 (amb)")
S(add(nrm(G.whoosh(F(14), r_(), F(8), 1500, 4500, 0.6, 0.15, 0.4)), 0.3 * nrm(G.page(r_()))), F(436), 0.05, 0.3, "the strip slides in 436-450: a soft paper-slide swish")
S(add(nrm(sparkle_gliss(r_(), 0.35, 84)), 0.5 * nrm(zing_up(r_(), 0.3, 1500, 6000))), F(446), 0.12, -0.3, "the MIRROR view 446-458: a MIRROR SHIMMER (soft glassy rising sparkle chord)")
for j, (o, m) in enumerate(((0, 57), (0.14, 52))):
    D(lp(pz(m, 0.75, 0.25, 0.35), 1800), F(460) + o, 0.14, 0.4, "'never notice' 460-467: the editor's sly shrug: a two-note 'hm-hm' plucked stab (NOT a voice)" if j == 0 else None)
S(G.whoosh(F(18), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(486), 0.03, 0, "the glide 486-504: a soft whoosh")
for j in range(int((551 - 508) / (BEAT_P / 2)) + 1):
    D(G.clock_tick(r_(), j % 2 == 1, 1.0), F(508 + j * BEAT_P / 2), 0.025, -0.4, "THE MEME 508-551: the staring contest (held tremolo + a faint comic ticking on the half beats)" if j == 0 else None)
S(G.shing(r_())[:ns(0.7)], F(513), 0.07, 0.3, "scissors up 512-521: a tiny metallic 'shing'")
for j, o in enumerate((0.0, 0.13)):
    H(snip(r_()), F(523) + o, 0.6, 0.3, "'deletes' 523: SCISSORS SNIP-SNIP (two crisp shear clicks: filtered noise + metallic ping)" if j == 0 else None)
for j in range(6):
    S(G.flap(r_(), 0.1, 1.0, 900, 5000), F(524 + 2 * j), 0.05 * (1 - j / 8), 0.2 - 0.08 * j, "the navy frames tumble 524-536: a light paper flutter" if j == 0 else None)
H(bonk(r_()), F(536), 0.6, -0.2, "'blackouts' 536: the 'DELETED' BIN BONK (hollow tin bonk) ...")
S(G.rattle(0.25, r_(), 50, None, False), F(536) + 0.04, 0.06, -0.2, "... + a tiny rattle")
S(tape_rip(r_(), F(8)), F(558), 0.4, 0.15, "'stitches' 556: TAPE RIP 558-566 (a quick sticky 'zzrrip', rising pitch) ...")
D(thump(r_(), 200, 120, 1.0, 0.12, 0.03), F(568), 0.05, 0.15, "... + the pat 568")
H(G.stamp(r_()), F(586), 0.5, 0.1, "'together' 586: the 'NO BLINKS' STAMP: a firm rubber 'THUNK' ...")
K(add(nrm(chord_stab(r_(), [65, 69, 72, 77, 81], 0.4)), 0.6 * nrm(glock(m2f(89), 0.8, r_(), 1.2))), F(586), 0.22, -0.2, "... + a bright resolving F chord ...")
S(zing_up(r_(), 0.2, 2400, 8800, trem=12), F(587), 0.08, 0.35, "... + the screen shine glint")
S(tri_synth([(0, 175), (0.3, 168), (0.75, 150), (F(30), 178)], F(30), 900, 0.012, 4.0, 520), F(589), 0.09, -0.3, "the suspicious squint 589-619: a slow comic 'hmmm' low synth slide (filtered triangle, NOT a voice)")
K(add(nrm(zing_up(r_(), 0.12, 3000, 9000)), 0.6 * nrm(glock(m2f(100), 0.8, r_(), 0.6))), F(604), 0.14, 0.4, "THE SNEAKY REFLECTION-WINK STING 604-612: a quick sly 'ting!' glint ...")
for j, (o, m) in enumerate(((0.09, 69), (0.22, 74))):
    K(pz(m, 0.8, 0.3, 0.5), F(604) + o, 0.12, 0.3, "... + a two-note pizzicato 'bloop-bloop'" if j == 0 else None)
S(riser(r_(), F(12), 400, 5000), F(608), 0.05, 0, "608-619: a short riser into the cut")
# 4 FOLLOW + THE LOOP (620-708)
for j, (o, m) in enumerate(((0, 72), (0.11, 77), (0.22, 81))):
    K(pan(add(nrm(brass(m2f(m - 12), 0.1 if j < 2 else 0.45, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), 0.1), F(620) + 0.004 + o, 0.2, 0,
      "'follow' 620: a bright proud 'ta-ta-DAA' sting (brass + glock, F major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(621), 0.06, 0.4, "... + the sign 'bloop'")
for j, fr_ in enumerate((645, 655)):
    D(lp(G.woodblock(r_(), 900 + 120 * j, 1.0, 0.06), 3000), F(fr_), 0.06, -0.3, "the smug nod 640-660: two soft woodblock taps" if j == 0 else None)
D(shk(r_()), F(652) - SHK_OFF, 0.14, 0, "blink 652: a soft 'shk'")
for j, fr_ in enumerate((676, 680)):
    S(poof(r_()), F(fr_), 0.06, 0.4, "THE POOF 676-684: two soft 'pff' puffs" if j == 0 else None)
S(G.whoosh(F(22), r_(), F(12), 250, 1400, 0.9, 0.2, 0.15), F(676), 0.03, 0, "the glide back 676-698: a soft whoosh")
S(swhistle(r_(), [(0, 520), (F(16), 1250)], F(16), breath_=0.04), F(684), 0.035, -0.3, "the whoa returns 684-700: a tiny rising 'whoop'")
ev(F(690), "THE BUILD INTO THE LOOP 690-708: riser + string swell + a pizzicato run up the F scale, landing ON frame 0's HIT + downbeat")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.7, 31, pre=0.012, hf=0.6), 0.08), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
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
ev(F(TOTAL) - 0.001, "THE LOOP 708 -> 0: no fade; the promenade score + sea (circular) and the pizz run land on frame 0's HIT + downbeat")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -17.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 1.0)); AMB_T = float(os.environ.get("AMB_T", -30.0))
STING_REL = float(os.environ.get("STING_REL", 0.0))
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
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.5 * duck) / 20), 4.0)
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
for a_, b_, lab_ in [(0, 175, "PROM"), (175, 357, "CLOCK"), (357, 407, "PAUSE"), (407, 508, "EDIT"), (508, 620, "MEME"), (620, 709, "OUTRO")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("SHK 11", 9, 15), ("TICKS 26", 26, 51), ("THUNK 138", 138, 144), ("DING 239", 239, 245), ("OWL 340", 340, 356),
                     ("PROJ 407", 407, 413), ("SNIP 523", 523, 529), ("BONK 536", 536, 542), ("RIP 558", 558, 566), ("STAMP 586", 586, 592), ("WINK 604", 604, 612), ("FOLLOW 620", 620, 626)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
