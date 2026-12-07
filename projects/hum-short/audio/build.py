# Sound for "Nose Hum" (HumShort), Bean Stories: 31.2 s (936 frames @ 30 fps), 48 kHz stereo, N = 1497600.
# Adapted from blind-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real
# voices: BEAN's hums, the singer, the "mm!" / "nn!", the vowel blips, the "hrk" are a synth glottal saw through NASAL FORMANTS
# (the `nasal` engine below), never a voice; the formant 'vox' engine is NOT used). All melodies are original.
# Cues keyed off /home/user/lookmatch/HUM_BRIEF.md (AUDIO) + BEAT / SHOTS in src/videos/hum/story.ts + ../voice/words.json.
# THE CONCEPT: A HUMMING MUSIC BOX + A LITTLE RADIO STATION. (1) THE HUM tune (synth nasal "mmm", a cheeky 6-note phrase in D, with
# a rising A-C# pickup) = the hook, the singer in the head house and THE LOOP; (2) a bouncy ukulele + pizzicato + glock bed (D major,
# 150 bpm, beat = 12 frames = the nose-note spawn period) that turns into a jaunty swung "radio shuffle" after THE TURN.
# Every hard cut (251, 538, 572, 803, 852) is a per-section buffer with 4 ms ramps; 74, 194, 697 are seamless; the push-in
# whoosh 233-255 is ungated ACROSS 251.
# THE LOOP: the free hum is ONE continuous synth line from 894 through 936 into frame 32 (wrapped onto the start: same pitch, same
# phase); the balcony bed is circular; every filter / ducker / limiter runs circularly; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, reson, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, short_term, modal, widen, limiter)
from instruments import (m2f, glock, pluck, pad, brass, celesta, musicbox)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 936
DUR = TOTAL / FPS; N = 1497600
assert N == ns(DUR) and SR == 48000 and abs(DUR - 31.2) < 1e-6 and TOTAL * SR // FPS == N == 1497600
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261207 + 41)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 251, 538, 572, 803, 852, 936]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "u")  # music, sfx (room), sfx dry, the peak, ambience, THE HUMS (synth nasal)
B = {(i, k): np.zeros((2, ns(F(CUTS[i + 1]) - F(CUTS[i])) + (WRAP if i == LAST else 0))) for i in range(LAST + 1) for k in KINDS}
POST = []  # ungated (across a cut): (kind, stereo, t)
EV = []
def sec_of(t):
    fr = max(0.0, t * FPS + 0.5)
    return max(i for i in range(LAST + 1) if CUTS[i] <= fr)
def put(kind, x, t, g=1.0, p=0.0, name=None, norm=True, span=False):
    x = np.asarray(x, float)
    if norm: x = nrm(x)
    x = pan(x, p) if x.ndim == 1 else x
    if span:  # a bed crossing a hard cut: each section gets its part (gated at the cut)
        for i in range(LAST + 1): place(B[(i, kind)], x, t - F(CUTS[i]), g)
    else:
        i = sec_of(t); place(B[(i, kind)], x, t - F(CUTS[i]), g)
    if name: EV.append((t, name))
def M(x, t, g=1.0, p=0.0, name=None): put("m", x, t, g, p, ("MUSIC: " + name) if name else None, norm=False)
def S(x, t, g=1.0, p=0.0, name=None): put("s", x, t, g, p, name)
def D(x, t, g=1.0, p=0.0, name=None): put("d", x, t, g, p, name)
def H(x, t, g=1.0, p=0.0, name=None): put("h", x, t, g, p, ("PEAK: " + name) if name else None)
def U(x, t, g=1.0, p=0.0, name=None): put("u", x, t, g, p, ("HUM: " + name) if name else None, norm=False)
def A(x, t, g=1.0, p=0.0, name=None, span=False): put("a", x, t, g, p, ("AMB: " + name) if name else None, norm=False, span=span)
def ev(t, n): EV.append((t, n))
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def fit(x, n): x = np.asarray(x); return np.pad(x, (0, max(0, n - len(x))))[:n]
def sstep(x): u = np.clip(x, 0, 1); return u * u * (3 - 2 * u)

# ============================ THE HUM ENGINE (synth nasal "mmm", never a voice) ============================
def tune(fr0, fr1, notes, glide=0.035):
    """per-sample f0 (Hz) for frames fr0..fr1 from [(frame, midi)] steps, portamento `glide` s (smoothed in pitch)"""
    n = ns(F(fr1) - F(fr0)); T = fr0 + np.arange(n) / SR * FPS
    nf = np.array([a for a, _ in notes], float); mm = np.array([b for _, b in notes], float)
    mid = mm[np.clip(np.searchsorted(nf, T, side="right") - 1, 0, len(mm) - 1)]
    mid = ndimage.uniform_filter1d(mid, max(1, ns(glide)), mode="nearest")
    return m2f(mid)
def frames_curve(fr0, n, pts):
    """per-sample automation over frames: pts = [(frame, value)]"""
    T = fr0 + np.arange(n) / SR * FPS
    return np.interp(T, [p[0] for p in pts], [p[1] for p in pts])
def nasal(f0, amp, r, seal=0.0, vib=0.015, vrate=5.0, nf=270.0, notch=1000.0, upper=(2200.0, 3300.0), strain=0.0, air=0.02, ph0=0.0):
    """a warm nasal 'mmm': a soft saw glottal source (vibrato 5 Hz) -> a strong low nasal resonance, an anti-resonance, soft upper
    formants, lips closed (no bright mouth formants). seal (0..1, scalar or per-sample): the nose sealed = muffled (lp ~500 Hz, no
    nasal radiation). strain (0..1): a squeezed whine leaking out (narrow 1.1-2 kHz band)."""
    f0 = np.asarray(f0, float); n = len(f0); t = np.arange(n) / SR
    f = f0 * (1 + vib * np.sin(TAU * vrate * t + 0.4)) * (1 + 0.004 * smooth_noise(n, r, 3))
    ph = phase(f) + ph0
    K = int(max(2, min(40, 5200 / f0.max())))
    src = np.zeros(n)
    for k in range(1, K + 1): src += np.sin(k * ph + 0.25 * k) / k ** 1.15
    y = peq(src, nf, 14, 1.8); y = peq(y, notch, -22, 1.3); y = peq(y, upper[0], 5, 4); y = peq(y, upper[1], 4, 4)
    y = lp(y, 4200, 2); y = y / (np.abs(y).max() + 1e-9)
    y = y + air * bp(r.standard_normal(n), 250, 3000, 1)
    s = np.broadcast_to(np.asarray(seal, float), (n,))
    if s.max() > 0:
        ys = lp(peq(src, 300, 6, 1.2), 500, 4); ys = ys / (np.abs(ys).max() + 1e-9) * 0.9
        y = (1 - s) * y + s * ys
    w = np.broadcast_to(np.asarray(strain, float), (n,))
    if w.max() > 0:
        wh = bp(src, 1100, 2000, 2); wh = wh / (np.abs(wh).max() + 1e-9)
        y = y + 0.6 * w * wh
    return y * amp

# ---- THE HUM TUNE (own): pickup B-A-C# (frames -36, -24, -12) -> D F# E D B D (0, 6, 12, 18, 24, 30), in D around 110-185 Hz
HUM_PICK = [(-36, 47), (-24, 45), (-12, 49)]
HUM_PHR = [(0, 50), (6, 54), (12, 52), (18, 50), (24, 47), (30, 50)]

# ============================ KIT (own synthesis) ============================
def woodclack(r, f=900, big=1.0):
    y = add(nrm(G.woodblock(r, f, 1.0, 0.2)), 0.7 * nrm(G.knock(r, 1.0)), 0.5 * big * nrm(thump(r, 150, 70, 1.0, 0.25, 0.04)))
    return fades(np.tanh(1.4 * nrm(y)), 0.0004, 0.04)
def spring(r, f0=300, d=0.45): return fades(nrm(G.boing(r, f0, d)), 0.0005, 0.06)
def mmp(r):
    """the hum chopped into a muffled 'mmp!': a 30 ms pressure bump, then the sealed silence"""
    d = 0.09; n = ns(d); t = np.arange(n) / SR
    bump = np.sin(np.pi * np.clip(t / 0.03, 0, 1)) * (t < 0.03) * np.sin(phase(np.full(n, 95.0)))
    pres = lp(r.standard_normal(n), 300) * np.exp(-t / 0.012) * 0.3
    return fades(lp(nrm(bump + pres), 600), 0.001, 0.02)
def mnk(r, f=180, d=0.16):
    """a jammed note squished: a tiny muffled nasal blip bending down + a squish"""
    n = ns(d); t = np.arange(n) / SR
    y = nasal(f * np.interp(t, [0, d], [1.0, 0.7]), np.sin(np.pi * t / d) ** 0.7, r, seal=0.85, vib=0.0, air=0.0)
    return fades(nrm(y) + 0.4 * nrm(fit(G.squeak(r, 380, 260, 0.1, 1.0, 23), n)), 0.003, 0.03)
def popk(r, f0=500, f1=1400, d=0.12):
    """a cartoon 'pop' (a cork-ish click + a rising bloop)"""
    y = add(0.6 * hp(r.standard_normal(ns(0.01)), 2500) * np.exp(-tt(0.01) / 0.0009), G.bloop(f0, f1, d, 1.0, 0.03, 0.15))
    return fades(y, 0.0005, 0.02)
def puff(r, d=0.3, lo=500, hi=3000, down=True):
    """a breathy synth puff (filtered noise, band sweeping), not a voice"""
    n = ns(d); t = np.arange(n) / SR
    fc = lambda T: np.interp(T, [0, d], [hi, lo] if down else [lo, hi])
    z = shape(colored(n, r, 0.4), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.8) ** 2), 512, 128)
    env = (1 - np.exp(-t / 0.006)) * np.exp(-t / (d * 0.35))
    return fades(nrm(z * env), 0.002, 0.04)
def pah(r):
    """the exhale 'PAH': a lip-pop click + a breathy synth puff falling"""
    return fades(add(0.5 * nrm(hp(r.standard_normal(ns(0.012)), 1500) * np.exp(-tt(0.012) / 0.0015)), nrm(puff(r, 0.42, 400, 2600))), 0.0005, 0.05)
def chalk_tok(r, g=1.0):
    return fades(add(nrm(G.woodblock(r, 620, 1.0, 0.12)), 0.25 * nrm(bp(r.standard_normal(ns(0.06)), 2000, 8000, 1) * np.exp(-tt(0.06) / 0.015))) * g, 0.0005, 0.02)
def zip_(r, d=0.09):
    """a rope 'zzip' (yank): a fast rising band of rough friction"""
    n = ns(d); t = np.arange(n) / SR
    imp = G.stick_slip(d, np.linspace(250, 900, 64), r, 0.3, np.sin(np.pi * t / d) ** 0.6)
    y = bp(add(imp, 0.3 * r.standard_normal(n))[:n], 900, 6000, 1)
    return fades(nrm(y), 0.002, 0.015)
def bang(r, f=180):
    """a wooden shutter 'BANG'"""
    y = add(nrm(G.knock(r, 1.0)), 0.8 * nrm(thump(r, f, 55, 1.0, 0.35, 0.07)), 0.5 * nrm(G.woodblock(r, 420, 1.0, 0.2)),
            0.3 * nrm(bp(r.standard_normal(ns(0.08)), 600, 5000, 1) * np.exp(-tt(0.08) / 0.01)))
    return fades(np.tanh(1.6 * nrm(y)), 0.0004, 0.06)
def onair_ding(r):
    y = add(modal(1.4, [(1318.5, 1.0, 0.5), (2637, 0.25, 0.2), (3956, 0.08, 0.08)], r), 0.6 * at(modal(1.2, [(1760, 1.0, 0.45), (3520, 0.2, 0.15)], r), 0.11))
    return fades(y, 0.001, 0.2)
def squonk(r, f=260):
    """a squishy air-bean 'squonk' (a rubbery squeeze + a low bloop)"""
    y = add(nrm(G.squeak(r, f * 1.4, f, 0.11, 1.0, 19)), 0.7 * nrm(G.bloop(f * 0.6, f * 0.4, 0.12, 1.0, 0.04, 0.3)))
    return fades(lp(y, 3500), 0.002, 0.03)
def bellows(d, r, period=0.9):
    """the lung bellows: leathery 'fwoo-fwoo' (breath noise swelling in/out, band up on the in, down on the out) + a soft leather creak"""
    n = ns(d); t = np.arange(n) / SR
    ph = (t / period) % 1.0
    env = np.sin(np.pi * ph) ** 2
    fc = lambda T: 350 + 500 * np.sin(np.pi * ((T / period) % 1.0))
    z = shape(colored(n, r, 0.8), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.9) ** 2), 1024, 256)
    y = nrm(z) * env
    k = 0
    while k * period < d - 0.3:
        G._place_mono(y, 0.12 * nrm(G.creak(0.22, r, 40, 55, G.WOOD, [(0, 0), (0.3, 1), (1, 0)], 0.2, 0.02, 0.6)), k * period + 0.1); k += 1
    return fades(y, 0.05, 0.05)
def vowel_blip(r, kind, f=330, d=0.16):
    """cartoon mouth-letter blips (formant-swept noise + tone), NOT speech"""
    n = ns(d); t = np.arange(n) / SR
    if kind == "ss":
        y = hp(r.standard_normal(n), 4500) * np.sin(np.pi * t / d) ** 1.5
        return fades(nrm(y), 0.004, 0.03)
    lo, hi = {"ah": (700, 1150), "eh": (520, 1800), "oh": (420, 800)}[kind]
    tone = nasal(np.full(n, f) * np.interp(t, [0, d], [1.0, 1.12]), 1.0, r, vib=0.0, nf=lo, notch=4000, upper=(hi, 2600), air=0.0)
    tone = peq(peq(tone, lo, 10, 2), hi, 8, 2)
    nz = bp(r.standard_normal(n), lo, hi * 1.4, 1) * 0.25
    return fades(nrm(tone + nz) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5, 0.004, 0.03)
def nasal_blip(r, kind="mm", f=330, d=0.22):
    """the bright nasal 'mm!' / 'nn!' blips (nasal formants)"""
    n = ns(d); t = np.arange(n) / SR
    ff = f * np.interp(t, [0, 0.05, d], [0.85, 1.05, 1.12])
    nf, notch = (270, 1000) if kind == "mm" else (340, 1700)
    y = nasal(ff, np.interp(t, [0, 0.012, 0.6 * d, d], [0, 1, 0.8, 0]), r, vib=0.0, nf=nf, notch=notch, upper=(2400, 3500), air=0.01)
    return fades(nrm(peq(y, 2400, 4, 2)), 0.002, 0.03)
def plosive(r, kind="b"):
    """a blunt stopped plosive blip "b'!" / "d'!": a click + a short muffled tone"""
    d = 0.12; n = ns(d); t = np.arange(n) / SR
    cl = (lp if kind == "b" else hp)(r.standard_normal(n), 900 if kind == "b" else 2500) * np.exp(-t / 0.002)
    f = (125 if kind == "b" else 165) * np.interp(t, [0, d], [1.1, 0.9])
    tone = lp(nasal(f, np.exp(-t / 0.04) * (1 - np.exp(-t / 0.004)), r, vib=0.0, air=0.0), 700 if kind == "b" else 1100)
    return fades(nrm(0.6 * nrm(cl) + nrm(tone)), 0.0005, 0.03)
def bonk(r, f=230):
    """a hollow cartoon 'BONK' (a woody knock + a dropping hollow bloop)"""
    y = add(nrm(G.knock(r, 1.0)), 0.9 * nrm(G.bloop(f * 2.2, f, 0.18, 1.0, 0.05, 0.3)), 0.5 * nrm(modal(0.3, [(f * 3.1, 1.0, 0.06), (f * 5.3, 0.5, 0.03)], r)))
    return fades(np.tanh(1.3 * nrm(y)), 0.0004, 0.05)
def squiggle(r, d):
    """the megaphone 'blah-blah' squiggle: a squeaky synth line wiggling in syllable bursts through a megaphone band (no formants)"""
    n = ns(d); t = np.arange(n) / SR
    f = 950 * 2 ** (0.45 * smooth_noise(n, r, 9)) * (1 + 0.03 * np.sin(TAU * 23 * t))
    ph = phase(f); y = np.tanh(2.5 * np.sin(ph)) + 0.3 * np.sin(2 * ph)
    syl = np.clip(np.sin(TAU * 6.3 * t + 0.6 * smooth_noise(n, r, 2)), 0, 1) ** 0.7
    y = bp(y * syl, 600, 3200, 2)
    return fades(nrm(np.tanh(2 * nrm(y))), 0.01, 0.04)
def cackle(r):
    """the germ's sniffly cackle: generic, synth (squeaky chip 'heh's falling + sniffs), no voice"""
    y = np.zeros(ns(0.9))
    for j in range(5):
        f = 760 * 0.93 ** j; tl = tt(0.07)
        b = np.tanh(2 * np.sin(phase(f * np.interp(tl, [0, 0.07], [1.08, 0.92])))) * np.sin(np.pi * tl / 0.07)
        G._place_mono(y, bp(b, 500, 3000, 1) * (1 - 0.1 * j), 0.1 * j)
    G._place_mono(y, 0.5 * nrm(G.sniff(r, 1.0)), 0.55)
    return fades(y, 0.002, 0.05)
def big_honk(r, d=0.55):
    """THE PEAK: a wet, nasal comedy 'HONK' (a stuffy-nose blow: a buzzy band-passed tone + noise, a low tone, wet bubbles)"""
    n = ns(d); t = np.arange(n) / SR
    f = 205 * np.interp(t, [0, 0.04, 0.3, d], [0.8, 1.05, 1.0, 0.82]) * (1 + 0.02 * smooth_noise(n, r, 25))
    ph = phase(f)
    buzz = np.tanh(4 * np.sin(ph)) + 0.5 * np.tanh(3 * np.sin(2 * ph + 0.4))
    buzz = peq(peq(bp(buzz, 250, 5000, 1), 1200, 9, 1.4), 2500, 4, 2)
    nz = bp(r.standard_normal(n), 400, 4000, 1) * (0.5 + 0.5 * np.sin(ph) ** 2)
    low = np.sin(phase(f * 0.5)) * 0.7
    wet = fit(G.bubbles(d, r, 90, 300, 1800, (0.004, 0.015), np.exp(-t / 0.25), rise=(4, 10)), n)
    env = np.interp(t, [0, 0.01, 0.06, 0.7 * d, d], [0, 1, 0.9, 0.7, 0])
    y = (nrm(buzz) + 0.5 * nrm(nz) + 0.6 * low) * env + 0.35 * nrm(wet)
    return fades(np.tanh(1.5 * nrm(y)), 0.001, 0.05)
def wahwah(r):
    """the sad trombone-like synth 'wah-wah' (own, 2 notes: Eb3 -> D3 with a fall), a wah mute opening + closing"""
    a = brass(m2f(51), 0.28, 0.9, r, "horn", scoop=-60, rel=0.08)
    b = brass(m2f(50), 0.62, 0.9, r, "horn", scoop=-60, rel=0.15, fall=-1.6)
    y = add(nrm(a), at(nrm(b), 0.33)); n = len(y); T = np.arange(n) / SR
    op = np.interp(T, [0, 0.05, 0.25, 0.33, 0.4, 0.8, 1.1], [0.1, 1.0, 0.3, 0.1, 1.0, 0.6, 0.1])
    fc = lambda Ts: 350 + 2200 * np.interp(Ts, T, op)
    y = shape(y, lambda Ts, Fq: 1 / (1 + (Fq[:, None] / fc(Ts)[None, :]) ** 4) * (1 + 1.5 * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(Ts)[None, :]) / 0.35) ** 2)), 1024, 256)
    return fades(nrm(y), 0.003, 0.08)
def wet_sniff(r, d=0.24):
    """a wet SNIFF: filtered noise swept up + a few wet clicks"""
    n = ns(d); t = np.arange(n) / SR
    y = nrm(puff(r, d, 700, 5000, down=False)) + 0.3 * nrm(fit(G.bubbles(d, r, 120, 1500, 4000, (0.002, 0.006), rise=(8, 20)), n))
    return fades(nrm(y) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.8, 0.005, 0.03)
def shimmer(d, r, rise=0.4):
    """the sun pouring in: a warm rising shimmer / choir-like pad swell (own synth: detuned pads + glassy tremolo partials)"""
    p = pad([m2f(m) for m in (62, 66, 69, 74, 78)], d, 0.8, r, rise, 0.6, 2400, 9)
    n = p.shape[1]; T = np.arange(n) / SR
    gl = sum(np.sin(TAU * m2f(m) * T + r.uniform(0, TAU)) for m in (86, 90, 93)) * (0.6 + 0.4 * np.sin(TAU * 7 * T)) * 0.15
    gl = gl * np.clip(T / rise, 0, 1) ** 2 * np.exp(-np.maximum(T - rise, 0) / 0.8)
    return p + np.stack([gl, np.roll(gl, 200)])
def sparkle(ms, gap=0.05, p0=-0.3, dp=0.2, g0=0.6, dur=1.0):
    sh = np.zeros((2, ns(dur + gap * len(ms))))
    for i, m in enumerate(ms): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), p0 + dp * i), gap * i, g0)
    return sh
def uke(ch, r, vel=0.6, spread=0.012, dur=0.35, up=False):
    """a ukulele strum (bright short plucks, spread)"""
    y = np.zeros(ns(dur + spread * len(ch) + 0.05))
    for j, m in enumerate(ch[::-1] if up else ch):
        G._place_mono(y, pluck(m2f(m), vel * (0.9 if j else 1.0), r, dur, 0.85, 0.12), spread * j)
    return fades(y, 0.001, 0.04)

# ============================ MUSIC ============================
# a global beat grid: beat = 12 frames (150 bpm), bar = 48 frames; frame 0 == 936 is a downbeat of a D bar (THE LOOP)
CH = {"D": (38, [62, 66, 69, 74]), "Bm": (35, [62, 66, 71, 74]), "G": (43, [62, 67, 71, 74]), "A": (45, [61, 64, 69, 73]),
      "A7": (45, [61, 64, 67, 73])}
PROG = ["D", "Bm", "G", "A"]
def bed(f0, f1, bar0_fr, vol=1.0, glk=None, fade=None):
    """the bouncy bed: pizz bass on 1 + 3, uke strums on 2 + 4 (+ an 'and' pickup), soft glock tune notes [(frame, midi)]"""
    k = 0
    while bar0_fr + 48 * k < f1:
        fb = bar0_fr + 48 * k; nm = PROG[((fb - 936) // 48) % 4] if (936 - fb) % 48 == 0 else PROG[k % 4]
        bm, ch = CH[nm]
        for b_, off, ty in ((0, 0, "p"), (12, 0, "u"), (24, 7, "p"), (36, 0, "u"), (42, 0, "uu")):
            fr_ = fb + b_
            if f0 - 0.01 <= fr_ < f1:
                vv = vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
                if ty == "p": M(pan(pluck(m2f(bm + off), 0.8, r_(), 0.7, 0.35, 0.2), -0.2), F(fr_), 0.22 * vv)
                else: M(pan(uke(ch, r_(), 0.6 if ty == "u" else 0.4, up=(ty == "uu")), 0.25), F(fr_), (0.10 if ty == "u" else 0.06) * vv)
        k += 1
    for fr_, m in (glk or []):
        if f0 - 0.01 <= fr_ < f1:
            vv = vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
            M(pan(glock(m2f(m), 0.55, r_(), 0.9), 0.1), F(fr_), 0.07 * vv); M(pan(celesta(m2f(m - 12), 0.5, r_(), 0.8), -0.1), F(fr_) + 0.003, 0.03 * vv)
# A THE HOOK: the bed under the free hum (0-32, chopped dead WITH the snap), back for the point (54-120)
bed(0, 32, 0, 0.8)
ev(0, "MUSIC: the bouncy bed (pizz bass + ukulele strums, D major 150 bpm, beat = the 12-frame note spawn) under THE FREE HUM, chopped with the snap (32)")
bed(56, 122, 0, 0.7, [(58, 86), (64, 90), (70, 88), (96, 83), (102, 86)], fade=([56, 100, 122], [1.0, 0.8, 0.0]))
ev(F(56), "MUSIC: the bed back for 'Try it' + the pinch (56-122; thins to nothing before the pause)")
ev(F(128), "THE PAUSE 128-188: NO music, NO sfx: only the soft room tone + far birds + BEAN's pinched hum, very low")
M(pan(uke([62, 66, 69], r_(), 0.6), 0.1), F(194), 0.13, 0, "'See?' lands on a tiny 'ta-da?' ukulele pluck (194: D, then a questioning E-G# 197)")
M(pan(uke([64, 68, 71], r_(), 0.5, up=True), 0.1), F(197), 0.10)
# B THE HEAD HOUSE (251-538): the bed (softer, cosy) with the singer 257-365; a muffled tension pad 368-500; silence 518-538
bed(257, 365, 257, 0.6)
ev(F(257), "MUSIC: the head house: the cosy bed softly under THE SINGER's hum (257-365, stops under the CLAMP)")
tp = pad([m2f(m) for m in (45, 52, 57, 61, 64)], F(500) - F(368), 0.5, r_(), 1.2, 0.25, 600, 6)
tn = tp.shape[1]; tp = tp * np.interp(np.arange(tn) / SR, [0, F(440) - F(368), F(500) - F(368), tn / SR], [0.4, 0.7, 1.0, 0.0])[None, :]
M(tp, F(368), 0.10, 0, "a muffled A-major tension pad swelling under the pile-up + the cheeks (368-500, gone with the choke)")
# C THE TURN (538-572) + THE TALK + THE COLD (572-803): the jaunty swung RADIO SHUFFLE (beat 12 frames, swung 8 + 4)
RIFF = [(0, 74), (8, 78), (12, 76), (20, 74), (24, 71), (32, 74), (36, 69), (44, 73)]  # the hum tune, swung, an octave up (glock)
def shuffle(f0, f1, vol=1.0, fade=None, riff_every=2):
    k = 0; fb0 = 548
    while fb0 + 48 * k < f1:
        fb = fb0 + 48 * k; nm = ["D", "G", "A7", "D"][k % 4]; bm, ch = CH[nm]
        walk = [0, 4, 7, 9] if nm != "A7" else [0, 4, 7, 4]
        for j in range(4):
            fr_ = fb + 12 * j
            if f0 - 0.01 <= fr_ < f1:
                vv = vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
                M(pan(pluck(m2f(bm + walk[j]), 0.8, r_(), 0.6, 0.4, 0.2), -0.25), F(fr_), 0.22 * vv)
                if j % 2 == 1: M(pan(uke(ch, r_(), 0.65, 0.008, 0.18), 0.3), F(fr_), 0.10 * vv)
                M(pan(G.hat(r_(), 1.0, 0.05, 0.01), 0.4), F(fr_), 0.025 * vv)
                M(pan(G.hat(r_(), 0.7, 0.04, 0.008), 0.4), F(fr_ + 8), 0.02 * vv)
                if j == 3: M(pan(uke(ch, r_(), 0.45, 0.006, 0.12, up=True), 0.3), F(fr_ + 8), 0.07 * vv)
        if k % riff_every == 0:
            for o, m in RIFF:
                fr_ = fb + o
                if f0 - 0.01 <= fr_ < f1:
                    vv = vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
                    M(pan(glock(m2f(m + 12), 0.55, r_(), 0.7), 0.15), F(fr_), 0.06 * vv)
                    M(pan(musicbox(m2f(m), 0.5, r_(), 0.6), -0.15), F(fr_) + 0.004, 0.03 * vv)
        k += 1
shuffle(548, 572, 0.55, fade=([548, 560, 572], [0.3, 0.7, 0.8]))
ev(F(548), "MUSIC: THE TURN: the bed turns into the jaunty swung RADIO SHUFFLE under 'the weird part' (548-570, low)")
shuffle(572, 803, 0.75, fade=([572, 700, 760, 800], [1.0, 1.0, 0.6, 0.2]))
ev(F(572), "MUSIC: the radio shuffle (walking pizz, uke chops, hat, glock riff = the hum tune swung) ducked under the talk (572-803, thinning 760-803)")
# D THE PEAK (803-852): no music (only the wah-wah on the peak bus)
# E FOLLOW + THE LOOP (852-936): the hook bed's warm reprise (uke + glock = the hum tune), landing on its pickup into frame 0
GLK_END = [(852 + 4 + o, m + 24) for o, m in HUM_PHR] + [(900, 71), (912, 69), (924, 73)]
bed(852, 936, 840, 0.75, GLK_END, fade=([852, 900, 936], [1.0, 0.9, 0.8]))
ev(F(852), "MUSIC: FOLLOW: the hook's warm reprise (uke + pizz + glock playing the hum tune), its glock pickup B-A-C# (900-924) doubling the hum's pickup into frame 0")

# ============================ THE HUMS (synth nasal, own melody) ============================
r = r_()
# 1 THE FREE HUM: ONE continuous line 894 -> 936 -> (0) -> 32 (wrapped): fades in 906-930, full at 0, chopped at 32 into "mmp!"
fr0, fr1 = 894, 936 + 40
notes = [(936 + a, m) for a, m in HUM_PICK] + [(936 + a, m) for a, m in HUM_PHR]
f0 = tune(fr0, fr1, [(fr0, 47)] + notes, 0.03)
n_ = len(f0)
amp = frames_curve(fr0, n_, [(906, 0), (930, 1), (968, 1)]) ** 1.0
Tf = fr0 + np.arange(n_) / SR * FPS
amp = sstep(amp) * np.clip((968 - Tf) / (0.006 * FPS), 0, 1)  # chopped dead at 32 (6 ms)
art = 1 - 0.12 * np.exp(-((Tf[:, None] - np.array([936 + a for a, _ in HUM_PICK + HUM_PHR])[None, :]) / 0.6) ** 2).max(1)  # soft "m-m" re-articulation
free = nasal(f0, amp * art, r)
U(free, F(fr0), 1.0, 0.0)
ev(F(906), "HUM: THE FREE HUM fades IN (906-930): the pickup B-A-C# into frame 0 (same synth line, phase-continuous: THE LOOP)")
ev(0.0, "HUM: THE FREE HUM already sounding on frame 0 (the loop's landing): D F# E D B D, warm nasal synth 'mmm' (110-185 Hz, vib 5 Hz +-1.5 %)")
U(pan(mmp(r_()), 0.0), F(32), 0.9, 0, "THE PEG SNAP (32): the hum chopped instantly into a muffled 'mmp!' (30 ms pressure bump, then the sealed silence)")
# 3 THE PINCHED HUM (111-206): sealed, level dropping, pitch creeping up ~1 semitone, pressure fullness, fading to a strangled whine
fr0, fr1 = 111, 207
n_ = ns(F(fr1) - F(fr0)); Tp = fr0 + np.arange(n_) / SR * FPS
f0 = m2f(50 + np.interp(Tp, [111, 128, 188, 206], [0, 0.2, 0.9, 1.4]) + 0.08 * smooth_noise(n_, r, 0.7))
amp = np.interp(Tp, [111, 113, 124, 136, 186, 196, 206, 207], [0, 0.55, 0.42, 0.085, 0.065, 0.07, 0.04, 0])
strain = np.interp(Tp, [111, 170, 188, 200, 206], [0, 0.05, 0.25, 0.7, 0.8])
ph_ = nasal(f0, amp * (1 + 0.05 * np.sin(TAU * 1.3 * Tp / FPS)), r, seal=0.92, vib=0.01, strain=strain, air=0.0)
U(fades(ph_, 0.01, 0.03), F(fr0), 1.0, 0, "THE PINCHED HUM (111-206): the same tone SEALED (muffled lp 500 Hz), level dropping, strain rising (+1.4 st), a strangled whine by ~200")
# 4 THE DYING NOTE (198-232): a tiny squeezed note, sputters (pfft-pfft puffs), a sad slide down ~an octave
fr0, fr1 = 198, 233
n_ = ns(F(fr1) - F(fr0)); Td = fr0 + np.arange(n_) / SR * FPS
f0 = m2f(np.interp(Td, [198, 206, 220, 232], [62, 63, 61, 49]))
amp = np.interp(Td, [198, 202, 206, 220, 228, 232, 233], [0, 0.5, 0.55, 0.5, 0.35, 0.15, 0])
sp = np.where(Td < 206, 1.0, np.where(Td < 222, 0.5 + 0.5 * np.cos(TAU * 9 * (Td - 206) / FPS), 1.0))
sp = ndimage.uniform_filter1d(np.where((Td >= 206) & (Td < 222), sp ** 1.5, sp), ns(0.012), mode="nearest")  # the 'pfft-pfft' sputter, no clicks
dn = nasal(f0, amp * sp, r, seal=0.35, vib=0.02, vrate=7, strain=np.interp(Td, [198, 206, 210], [0.5, 0.5, 0.1]), air=0.0)
pf = np.zeros(n_); tm = F(207) - F(198)
while tm < F(221) - F(198):
    G._place_mono(pf, 0.10 * nrm(puff(r, 0.07, 700, 2500)), tm); tm += 1 / 9
U(fades(add(dn, pf), 0.004, 0.02), F(198), 1.0, 0.05, "THE DYING NOTE: squeezed out (198-206), sputters 'pfft-pfft' (206-220), a sad slide DOWN an octave (220-232)")
# 5 THE SINGER'S HUM (257-500) + 6 THE CHOKE (500-516)
SING = [(0, 50), (6, 54), (12, 52), (18, 50), (24, 47), (30, 50), (36, 45), (42, 49),
        (48, 50), (54, 54), (60, 57), (66, 54), (72, 52), (78, 50), (84, 49), (90, 45)]
fr0, fr1 = 257, 517
nts = []
for k in range(0, 260, 96):
    for o, m in SING: nts.append((fr0 + k + o, m))
nts = [(a, m) for a, m in nts if a < 488] + [(488, 52), (500, 54)]
n_ = ns(F(fr1) - F(fr0)); Ts = fr0 + np.arange(n_) / SR * FPS
cents = np.interp(Ts, [257, 368, 440, 488, 500, 510, 516], [0, 0, 0.6, 1.2, 3.0, 5.0, 6.0])
f0 = tune(fr0, fr1, nts, 0.04) * 2 ** (cents / 12)
amp = np.interp(Ts, [257, 262, 364, 366, 372, 440, 488, 500, 508, 512, 513], [0, 0.8, 0.8, 0.55, 0.5, 0.6, 0.65, 0.6, 0.45, 0.3, 0])
seal = np.interp(Ts, [257, 365, 368, 488, 500], [0, 0, 0.75, 0.85, 0.7])
strain = np.interp(Ts, [257, 440, 488, 500, 512], [0, 0.05, 0.3, 0.8, 1.0])
sq = np.where(Ts >= 488, 0.75 + 0.25 * np.sin(TAU * 13 * (Ts - 488) / FPS), 1.0)
sg = nasal(f0, amp * sq, r, seal=seal, vib=0.025, vrate=5.5, strain=strain, air=0.015)
U(fades(sg, 0.02, 0.006), F(fr0), 1.0, -0.1, "THE SINGER'S HUM (257-365): the same nasal 'mmm' + the tune with a pitch wobble, a touch 'inside' (the house room)")
ev(F(365), "HUM: the singer MUFFLES under the clamp (365); straining up under the pile-up + cheeks (368-488)")
ev(F(488), "HUM: the squash 'hnnng' (488-500: squeezed, pulsing, pitch up)")
d_ = 0.07; n2 = ns(d_); t2 = np.arange(n2) / SR
hk = bp(r.standard_normal(n2), 500, 2500, 1) * (np.exp(-t2 / 0.02) * (1 - np.exp(-t2 / 0.002)))
hk = peq(peq(hk, 750, 10, 3), 1500, 8, 3) + 0.5 * np.sin(phase(np.full(n2, 260.0))) * np.exp(-t2 / 0.015)
U(pan(fades(nrm(hk) * 0.55, 0.001, 0.02), -0.1), F(512), 1.0, 0, "THE CHOKE (500-516): strangled, pitch up + squeezed, CUT to a 'hrk' (512: a short noisy formant burst)")
ev(F(518), "a held silence + the house room tone only (518-538: comic pause)")

# ============================ SFX ============================
# A THE HOOK (0-74)
for j, fr_ in enumerate((14, 16, 18)):
    S(G.woodblock(r_(), 1500 + 200 * (j % 2), 1.0, 0.08), F(fr_), 0.07, 0.55, "the peg jiggles on the line: 'tk-tk-tk' (14-18)" if j == 0 else None)
S(G.swish(r_(), 0.12), F(20), 0.10, 0.5, "the peg launches: a 'fwip' (20) ...")
tw = np.zeros(ns(0.42)); tm = 0.0; k = 0
while tm < 0.38: G._place_mono(tw, G.flap(r_(), 0.04, 0.5 + 0.5 * tm / 0.38, 900, 4500), tm); tm += 0.05 - 0.02 * tm / 0.38; k += 1
S(fades(tw, 0.005, 0.03), F(20) + 0.02, 0.07, 0.3, "... + a tumbling 'whirr-whirr' as it flies (20-32)")
D(woodclack(r_(), 950, 0.6), F(32), 0.34, 0.1, "SNAP! (32): a wooden clack ...")
S(spring(r_(), 330, 0.45), F(32) + 0.005, 0.16, 0.1, "... + a spring 'boing' (the hum chopped 'mmp!' on the HUM bus)")
for j, fr_ in enumerate((34, 37)):
    S(mnk(r_(), 190 - 20 * j), F(fr_), 0.10, 0.15, "the jammed notes: squished 'mnk'-'mnk' (34, 37)" if j == 0 else None)
ev(F(40), "a deadpan beat (40-50): silence + birds")
S(G.whoosh(F(54) - F(40), r_(), F(48) - F(40), 280, 1800, 0.8, 0.15, 0.15), F(40), 0.07, -0.2, "the glide to the front: a soft whoosh (40-54)")
S(add(nrm(G.boink(r_(), 420, 1.0)), 0.6 * nrm(pluck(m2f(81), 0.8, r_(), 0.35, 0.7, 0.12))), F(58), 0.10, 0.2, "the POINT at the viewer: a playful 'you!' boing-pluck (58)")
# B TRY IT (74-194)
S(popk(r_(), 380, 900, 0.1), F(77), 0.14, 0.15, "the pluck: a 'pok' (77) ...")
S(G.swish(r_(), 0.16), F(78), 0.09, 0.45, "... + a flick whoosh (78-83)")
S(G.squeak(r_(), 820, 1050, 0.12, 1.0, 41), F(88), 0.07, 0.0, "the pinch: a squeaky rubbery 'squeak' (88)")
S(G.woodblock(r_(), 1900, 1.0, 0.08), F(92), 0.05, 0.6, "the peg 'tick's back onto the line (92)")
S(chalk_tok(r_()), F(108), 0.11, 0.35, "the PINCH + HUM slate pops in: a chalky 'tok' (108)")
S(puff(r_(), 0.22, 600, 2400), F(186), 0.035, -0.5, "the pigeon's tiny 'pff' as it deflates (186) (the only sound added in the pause)")
# C SEE? IT DIES (194-251)
S(chalk_tok(r_(), 0.6), F(190), 0.05, 0.35, "the slate pops away: a soft 'tok' (190)")
S(G.plip(r_()), F(232), 0.12, 0.1, "the dying note flops on the deck: a little 'plip' (232)")
S(pah(r_()), F(226), 0.12, 0.0, "the exhale 'PAH' (226-238: a lip pop + a breathy synth puff)")
pw = G.whoosh(F(256) - F(233), r_(), F(250) - F(233), 220, 2600, 0.8, 0.08, 0.3)
POST.append(("s", pan(nrm(pw), 0.0) * 0.12, F(233))); ev(F(233), "the push-in whoosh (233-255), carried ACROSS the match cut 251 (ungated), landing 255")
# D THE HEAD HOUSE (251-538)
for j, fr_ in enumerate((262, 276, 298, 318)):
    S(G.creak(0.2, r_(), 70, 110, G.WOOD, [(0, 0), (0.3, 1), (1, 0)], 0.15, 0.03), F(fr_), 0.05, -0.4 + 0.25 * j, "creaky stairs under the air beans (262-318)" if j == 0 else None)
tp_ = np.zeros((2, ns(F(366) - F(279)))); tm = 0.0; k = 0; rr = r_()
while tm < F(365) - F(279):
    place(tp_, pan(G.tick(rr, 2600 + 500 * (k % 2), 0.0018, 1.0), 0.3 * (1 if k % 2 else -1)), tm, float(rr.uniform(0.5, 1.0))); tm += F(5) * float(rr.uniform(0.85, 1.15)); k += 1
S(fades(tp_, 0.004, 0.004), F(279), 0.05, 0, "the air beans' tiptoe ticks (279-365)")
gpl = [(290, 86), (302, 90), (314, 88), (326, 86), (338, 83), (350, 86), (362, 90)]
for j, (fr_, m) in enumerate(gpl):
    S(glock(m2f(m), 0.6, r_(), 0.7), F(fr_), 0.05, 0.45, "notes popping out of the nostrils: little glock 'plinks' (290-362, the hum tune)" if j == 0 else None)
for j, fr_ in enumerate((330, 332, 334)):
    S(G.knock(r_(), 1.0), F(fr_), 0.07, -0.35, "the mouth door rattles (330-334, frame pairs) ..." if j == 0 else None)
S(G.clink(r_(), 2300), F(333), 0.06, -0.35, "... + the padlock 'clink' (333)")
n_ = ns(0.3); t_ = np.arange(n_) / SR
hmm = nasal(np.interp(t_, [0, 0.1, 0.3], [235, 225, 300]), np.interp(t_, [0, 0.03, 0.22, 0.3], [0, 1, 0.8, 0]), r_(), vib=0.0, air=0.0)
S(hmm, F(340), 0.06, -0.3, "the air bean's shrug: a tiny synth nasal 'hm?' (340)")
S(G.whoosh(F(364) - F(352), r_(), F(362) - F(352), 150, 1100, 0.9, 0.06, 0.1), F(352), 0.14, 0.4, "the giant peg's swing whoosh (352-363)")
D(woodclack(r_(), 520, 1.0), F(365), 0.44, 0.1, "CLAMP! (365): a huge wooden clack ...")
S(spring(r_(), 170, 0.7), F(365) + 0.006, 0.18, 0.1, "... + a spring ...")
D(thump(r_(), 110, 40, 1.0, 0.5, 0.12), F(365), 0.30, 0, "... + a muffled thud (the hum muffles)")
tm = F(368); k = 0; rr = r_()
while tm < F(440):
    u = (tm - F(368)) / (F(440) - F(368))
    S(squonk(rr, 230 + 120 * float(rr.uniform())), tm, 0.035 + 0.04 * u, float(rr.uniform(-0.5, 0.5)), "the pile-up: squishy 'squonk's rising in density (368-440: only grows)" if k == 0 else None)
    tm += 0.32 - 0.24 * u; k += 1
for j, fr_ in enumerate(range(402, 440, 4)):
    S(G.knock(r_(), 1.0), F(fr_), 0.06 + 0.002 * j, 0.25, "the air beans bang on the nostril doors (frame pairs 402-438)" if j == 0 else None)
S(G.balloon_stretch(F(478) - F(448), r_()), F(448), 0.10, -0.25, "the cheek balloon inflating: a rubbery rising squeak-stretch (448-478) ...")
S(G.squeak(r_(), 1900, 2300, 0.09, 1.0, 43), F(478), 0.07, -0.25, "... + a taut 'eek' (478)")
S(G.creak(F(500) - F(488), r_(), 30, 60, G.RUBBER, [(0, 0), (0.3, 1), (1, 0.5)], 0.2, 0.02), F(488), 0.08, 0, "the squash: a rubbery squeeze under the 'hnnng' (488-500)")
# E THE TURN (538-572)
S(G.creak(0.1, r_(), 90, 140, G.WOOD, [(0, 0), (0.3, 1), (1, 0)], 0.15, 0.03), F(538), 0.06, 0.3, "HARD CUT THE TURN: the cord grab (538) ...")
D(zip_(r_()), F(541), 0.22, 0.3, "... the YANK: a rope 'zzip' (541) ...")
D(bang(r_(), 190), F(542), 0.36, -0.35, "... the SHUTTERS flung open: 'BANG' (542) ...")
D(bang(r_(), 160), F(544), 0.34, 0.35, "... '-BANG' (544) = the audible cause of the light change")
M(shimmer(F(560) - F(542), r_(), 0.4), F(542), 0.09, 0, "THE SUN POURS IN: a warm rising shimmer / choir-like pad swell (own synth, 542-554, ringing out)")
S(onair_ding(r_()), F(546), 0.07, 0.2, "the ON AIR lamp: a soft two-tone 'ding' (546)")
# F THE TALK (572-697)
S(squiggle(r_(), F(610) - F(587)), F(587), 0.045, 0.2, "the megaphone talk: a squeaky 'blah-blah' synth squiggle out of the nostrils (587-610)")
for fr_, kd, f in ((618, "eh", 360), (635, "ah", 330), (640, "eh", 380), (658, "oh", 300), (664, "ss", 0)):
    S(vowel_blip(r_(), kd, f), F(fr_), 0.06, -0.25, f"a mouth letter blip '{kd}' ({fr_})")
for fr_, kd in ((628, "mm"), (649, "nn")):
    S(nasal_blip(r_(), kd, 330 if kd == "mm" else 370), F(fr_), 0.12, 0.2, f"the {kd[0].upper()} out of the nostrils: a bright nasal '{kd}!' blip ({fr_}) ...")
    S(popk(r_(), 600, 1700, 0.1), F(fr_), 0.10, 0.2, f"... + a 'pop' as it bursts out ({fr_})")
# G THE COLD (697-803)
for j, fr_ in enumerate((704, 709, 714)):
    S(G.boing(r_(), 260 + 30 * j, 0.25), F(fr_), 0.07, 0.5 - 0.1 * j, "the germ's hops 'boing-boing-boing' (704, 709, 714)" if j == 0 else None)
S(G.squeak(r_(), 650, 480, 0.12, 1.0, 29), F(716), 0.06, 0.2, "the cold germ's gooey cork squeaks into the nostril doors (716) ...")
S(fades(lp(nrm(G.splort(r_(), 0.3)), 2400), 0.001, 0.05), F(720), 0.12, 0.15, "... SPLOT! (720: a gooey squelch, low-mid, kept short under 'cold')")
for j, fr_ in enumerate((724, 727, 730)):
    S(add(G.swish(r_(), 0.06), 0.6 * G.flap(r_(), 0.05, 1.0, 1200, 6000)), F(fr_), 0.05, 0.3, "the germ dusts its hands: 'pat-pat-pat' (724-730)" if j == 0 else None)
S(cackle(r_()), F(736), 0.06, 0.35, "a sniffly cackle (synth, generic, 736-750: in the gap before 'my')")
D(bonk(r_(), 230), F(758), 0.28, 0, "BONK! (758: the M slams into the cork) ...")
S(plosive(r_(), "b"), F(764), 0.13, -0.15, "... + a blunt stopped \"b'!\" (764)")
D(bonk(r_(), 260), F(770), 0.28, 0, "BONK! (770: the N) ...")
S(plosive(r_(), "d"), F(776), 0.13, -0.15, "... + a blunt stopped \"d'!\" (776)")
tw_ = np.zeros((2, ns(1.5)))
for j, m in enumerate([93, 98, 95, 100, 97, 93]):
    place(tw_, pan(celesta(m2f(m), 0.5, r_(), 0.6), 0.6 * np.sin(1.3 * j)), 0.2 * j, 0.6 - 0.07 * j)
S(tw_, F(762), 0.05, 0, "dizzy 'twirl' chimes circling (762-800, thinning out before the cut)")
# H THE PEAK (803-852): LOUD + COMEDIC (deadpan); cut dead at 852
H(widen(big_honk(r_(), 0.55), r_(), 11, 0.6), F(803), 1.0, 0, "HARD CUT 803: everything cuts dead: a wet, nasal comedy 'HONK' (a synth stuffy-nose blow) ...")
H(widen(nrm(thump(r_(), 120, 45, 1.0, 0.35, 0.08)), r_(), 9, 0.3), F(803), 0.55, 0, "... + a low 'bwomp' punch under it")
H(widen(wahwah(r_()), r_(), 13, 0.5), F(815), 0.75, 0, "a sad trombone-like synth 'wah-wah' (own, 2 notes Eb -> D with a fall) under 'dose' (815-850)")
H(widen(wet_sniff(r_()), r_(), 7, 0.4), F(836), 0.6, 0, "a wet SNIFF (836: filtered noise swept up)")
H(pan(fades(nrm(add(G.tissue(r_()), at(G.tissue(r_()), 0.12))), 0.002, 0.03), 0.3), F(840), 0.25, 0, "a tiny tissue rustle (840-850); CUT DEAD at 852")
# I FOLLOW + THE LOOP (852-936)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.5 * nrm(G.tick(r_(), 4000, 0.002, 1.0))), F(854), 0.16, 0.1, "HARD CUT FOLLOW: the sign up: a 'bloop' (854) ...")
S(sparkle([93, 98, 101, 105], 0.045, -0.1, 0.15, 0.6), F(858), 0.08, 0.2, "... + a sparkle (858-866)")
S(add(glock(m2f(100), 0.6, r_(), 0.9), at(glock(m2f(105), 0.5, r_(), 0.9), 0.05)), F(884), 0.08, 0.35, "the wink 'ting' (884)")
S(G.whoosh(F(909) - F(898), r_(), F(902) - F(898), 900, 250, 0.8, 0.1, 0.2), F(898), 0.08, 0, "the sign whoosh down (898-908)")

# ============================ AMBIENCE ============================
def circ(x, L):
    """make a (2, N + L) bed circular: its last L samples crossfade into its head (equal power)"""
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
XL = ns(1.0); dlen = DUR + 1.0; nB = N + XL
r = r_()
bal = G.breeze(dlen, r, 0.7, 0.15, 700)[:, :nB]; bal = bal / (np.abs(bal).max() + 1e-9)
town = np.stack([lp(colored(nB, r, 1.5), 260) for _ in range(2)]); town = town / (np.abs(town).max() + 1e-9)
sw = fit(G.bird_chirps(dlen, r, 0.45, "sparrow"), nB); far = fit(G.bird_chirps(dlen, r, 0.25, "blackbird"), nB)
towel = G.flag_flutter(dlen, r); towel = fit(towel.mean(0) if towel.ndim == 2 else towel, nB)
bal = bal * 0.8 + town * 0.35 + pan(lp(nrm(sw), 6000), -0.5) * 0.35 + pan(nrm(far), 0.55) * 0.22 + pan(nrm(towel), 0.6) * 0.08
bal = circ(bal, XL)
TT = np.arange(N) / SR
calm = np.interp(TT, [0, F(112), F(134), F(188), F(205), DUR], [1.0, 1.0, 0.33, 0.33, 1.0, 1.0])
bal = bal * calm[None, :]
A(bal[:, :ns(F(251))], 0.0, 1.0, 0, "the balcony: a light breeze, swifts + far birds, a distant town hum, the towel flapping; ONE CIRCULAR bed (0-251 + 852-936 = THE LOOP); dipped to a soft room tone + far birds in THE PAUSE (128-188)")
A(bal[:, ns(F(803)):ns(F(852))] * 0.45, F(803), 1.0, 0, "the balcony, low, under the meme (803-852)")
A(bal[:, ns(F(852)):], F(852), 1.0, 0, "the balcony again (852-936, continuous into frame 0)")
# the head house: a cosy wooden house tone + the bellows "fwoo-fwoo" (251-500)
d_ = F(538) - F(251); n_ = ns(d_)
house = np.stack([lp(colored(n_, r, 1.3), 500) for _ in range(2)]) * (0.85 + 0.15 * smooth_noise(n_, r, 0.3))[None, :]
house = house / (np.abs(house).max() + 1e-9)
bw = bellows(F(500) - F(251), r, 0.9)
A(fades(house * 0.7, 0.003, 0.003), F(251), 1.0, 0, "THE HEAD HOUSE: a cosy wooden house tone (251-538)")
A(pan(nrm(bw), -0.15) * 0.45, F(251), 1.0, 0, "the lung bellows' leathery 'fwoo-fwoo' (251-500)")
# the nose studio: a dim radio hiss (538-803) + the sun's warm shimmer after the turn (from 548)
d_ = F(803) - F(538); n_ = ns(d_)
hiss = np.stack([bp(colored(n_, r, 0.3), 1500, 9000, 1) for _ in range(2)]); hiss = hiss / (np.abs(hiss).max() + 1e-9)
crk = fit(G.crackle(r, d_, 6, (2000, 8000), None, 1.0), n_)
roomt = np.stack([lp(colored(n_, r, 1.3), 450) for _ in range(2)]); roomt = roomt / (np.abs(roomt).max() + 1e-9)
warm = pad([m2f(m) for m in (50, 57, 62, 66)], d_ - F(10), 0.5, r, 1.2, 0.4, 900, 8)[:, :n_]
warm = np.stack([fit(warm[0], n_), fit(warm[1], n_)])
studio = hiss * 0.18 + st(crk) * 0.06 + roomt * 0.5 + np.pad(warm, ((0, 0), (ns(F(10)), 0)))[:, :n_] / (np.abs(warm).max() + 1e-9) * 0.25
A(fades(studio, 0.003, 0.003), F(538), 1.0, 0, "THE NOSE STUDIO: a dim radio hiss + room tone (538-803) + the sun's warm shimmer bed after the turn (from 548)", span=True)

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.16), "s": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.12),
      "d": (make_ir(0.5, 47, pre=0.006, hf=0.5), 0.06), "h": (make_ir(0.8, 17, pre=0.015, hf=0.85), 0.08)}
HOUSE_IR = make_ir(0.7, 53, pre=0.01, hf=0.6)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    if k in IR: b = b + IR[k][1] * convolve_st(b, IR[k][0])[:, :b.shape[1]]
    if i == 1 and k in ("u", "s", "d"): b = b + (0.22 if k == "u" else 0.12) * convolve_st(b, HOUSE_IR)[:, :b.shape[1]]  # the singer "inside"
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 936 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for k, x, t in POST: place(BUS[k], x, t, 1.0)
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp){' (the push-in whoosh carries across)' if fr_ == 251 else ''}")
ev(F(936) - 0.001, "THE LOOP 935 -> 0: no fade; the free hum is one phase-continuous synth line wrapped onto frame 0; the balcony bed is circular")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")  # circular (THE LOOP)
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
def win_lufs(x, target, a, b): l = integrated(x[:, ns(F(a)):ns(F(b))]); return x * 10 ** ((target - l) / 20)
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.0)); SFX_T = float(os.environ.get("SFX_T", -21.5))
HIT_T = float(os.environ.get("HIT_T", -10.0)); AMB_T = float(os.environ.get("AMB_T", -33.0)); HUM_T = float(os.environ.get("HUM_T", -18.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
PAD = ns(0.5)
def ext(x): return np.concatenate([x[..., -PAD:], x, x[..., :PAD]], axis=-1)
def crop(y): return y[..., PAD:PAD + N]
TIME_E = np.arange(N + 2 * PAD) / SR; duck_e = ext(duck)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME_E[::256], duck_e[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    xe = ext(x); return crop(np.stack([shape(xe[c], g, 2048, 256)[:xe.shape[1]] for c in range(2)]))
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-7.5 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
u = carve(win_lufs(BUS["u"], HUM_T, 0, 30) * 10 ** ((-4.0 * duck) / 20), 4.0)
hit = BUS["h"]
hm = carve(win_lufs(hit, HIT_T, 803, 852) * 10 ** ((-1.5 * duck) / 20), 3.0)
raw = v + crop(hp(ext(m + s + hm + a + u), 25))
def limit(x): return crop(limiter(ext(x), -1.5, 0.003, 0.05, 0.002))
gain = 0.0
for _ in range(14):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
assert mix.shape == (2, N)
write_wav(os.path.join(HERE, "mix.wav"), mix)  # no file-end fades: THE LOOP is sample-continuous (sample N-1 flows into 0)
g_ = 10 ** (gain / 20)
stems = [("voice", v), ("music", m), ("sfx", s + u), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), x * g_, 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
print("loop seam: last / first samples", np.round(mix[:, -1], 4), np.round(mix[:, 0], 4), "| typical step", np.round(np.abs(np.diff(mix[:, -200:], axis=1)).max(), 4))
pre = raw * g_; e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at frame", round(k / SR * FPS))
for nm, x in stems + [("hum", u)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 32, "FREE HUM"), (0, 128, "HOOK+TRY"), (136, 186, "PAUSE"), (188, 251, "DIES"), (251, 538, "HOUSE"), (538, 572, "TURN"),
                     (572, 697, "TALK"), (697, 803, "COLD"), (803, 852, "PEAK"), (803, 815, "HONK"), (815, 834, "WAH"), (852, 936, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:9s}", "voice", round(integrated(v[:, i0:i1] * g_), 1), "hum", round(integrated(u[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm_ = momentary(mix, 0.05); print("PAUSE (136-186): momentary max", round(float(mm_[int(F(136) / 0.05):int((F(186) - 0.4) / 0.05)].max()), 1), "integrated", round(integrated(mix[:, ns(F(136)):ns(F(186))]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
print("peak: honk momentary max", round(float(mh[int(F(803) / 0.1):int(F(815) / 0.1)].max()), 1), "vs voice momentary max (800-852)", round(float(mv[int(F(800) / 0.1):int(F(852) / 0.1)].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
