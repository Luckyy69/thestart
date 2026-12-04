# Sound for "Deja Vu" (DejaShort), Bean Stories: 29.5 s (885 frames @ 30 fps), 48 kHz stereo, N = 1416000.
# Adapted from shower-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: the clerk's yell is a synth HONK, the hums/whistles are synth tones). All melodies are original.
# Cues keyed off /home/user/lookmatch/DEJA_BRIEF.md (AUDIO), BEAT in src/videos/deja/story.ts and ../voice/words.json.
# THE CONCEPT: a 4-note music-box "familiar" motif that REPEATS ITSELF (a rewind swish + a detuned, darker echo copy = a musical
# deja vu) whenever the brain misfires; gone in the clinical lab; chopped off by the ERROR stamp; at dusk it tries and FIZZLES.
# The narration voice gets NO reverb.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter, reson)
from instruments import (m2f, glock, vibes, musicbox, pluck, pad, cymbal, brush, brass, timpani, celesta, chip,
                         sub_bass, bassoon, whistle)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 885
DUR = TOTAL / FPS; N = 1416000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 29.5) < 1e-9 and TOTAL * SR // FPS == N == 1416000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261203 + 77)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
# buses: music (dreamy room), sfx wet (room), sfx dry, the peak, ambience; + the dusk buses (after the hard cut 743)
mW, sW, sD, hit, amb, mH, sH, aH = (bus() for _ in range(8))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mW if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sW if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def D(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sD)
def DH(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sH)
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def ev(t, n): EV.append((t, n))
def gate(b, t0, t1, ramp=0.004):
    """silence b in [t0, t1) with short ramps on both sides (no clicks)"""
    i0, i1, k = ns(t0), min(ns(t1), b.shape[1]), ns(ramp)
    b[:, i0 - k:i0] *= np.linspace(1, 0, k)[None, :]; b[:, i0:i1] = 0.0
    if i1 + k <= b.shape[1]: b[:, i1:i1 + k] *= np.linspace(0, 1, k)[None, :]
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))

# ---------------- kit (own synthesis)
def marimba(f, vel=0.7, r=None, dur=0.9):
    r = r or rng(0); t = tt(dur)
    y = modal(dur, [(f, 1.0, 0.45 * (300 / f) ** 0.3), (f * 3.93, 0.25 * vel, 0.06), (f * 9.2, 0.06 * vel, 0.015)], r)
    y += lp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.12 * vel
    return fades(y * vel * (1 - np.exp(-t / 0.002)), 0.0005, 0.05)
def snap(r, g=1.0):
    d = 0.12; t = tt(d)
    y = bp(r.standard_normal(len(t)), 1800, 7000, 1) * np.exp(-t / 0.006) + 0.5 * modal(d, [(2300, 1.0, 0.012), (3400, 0.4, 0.008)], r)
    return fades(y * g * (1 - np.exp(-t / 0.0004)), 0.0003, 0.02)
def tink(r, f=4200, g=1.0):
    return fades(modal(0.14, [(f, 1.0, 0.03), (f * 1.53, 0.5, 0.017), (f * 2.4, 0.3, 0.009)], r) * g, 0.0003, 0.01)
def ring_rattle(d, r, rate=26, f=(1800, 3600)):
    n = ns(d); y = np.zeros(n); tm = 0.0
    while tm < d - 0.05:
        G._place_mono(y, modal(0.09, [(float(r.uniform(*f)), 1.0, 0.02), (float(r.uniform(*f)) * 1.6, 0.4, 0.01)], r) * float(r.uniform(0.4, 1.0)), tm)
        tm += float(r.exponential(1 / rate))
    t = np.arange(n) / SR
    return fades(y * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5, 0.003, 0.03)
def boom(r, f=41.0, d=1.3):
    t = tt(d); fr_ = f * (1 + 0.6 * np.exp(-t / 0.035)); ph = phase(fr_)
    y = np.sin(ph) * np.exp(-t / 0.5) + 0.45 * np.sin(2 * ph) * np.exp(-t / 0.35) + 0.25 * np.sin(3 * ph) * np.exp(-t / 0.2)
    y += lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.03) * 0.3
    return fades(np.tanh(1.4 * y) * (1 - np.exp(-t / 0.003)), 0.001, 0.12)
def fwoom(d, r, f0=70):
    n = ns(d); t = np.arange(n) / SR; u = t / d
    w = G.whoosh(d, r, d * 0.35, 150, 1500, 0.9, d * 0.4, 0.2)
    sub = np.sin(phase(f0 * 2 ** (np.interp(u, [0, 0.35, 1], [0, 1, 0.5])))) * np.interp(u, [0, 0.35, 1], [0, 1, 0]) ** 1.5
    return fades(nrm(w) + 0.5 * sub, 0.01, 0.06)
def shimmer(r, notes, step, d=0.6):
    """a rising glock/celesta shimmer (stereo)"""
    out = np.zeros((2, ns(step * len(notes) + d + 0.1)))
    for i, m in enumerate(notes):
        place(out, pan(glock(m2f(m), 0.5, r, d) + 0.5 * celesta(m2f(m - 12), 0.4, r, d), -0.7 + 1.4 * i / max(1, len(notes) - 1)), step * i, 0.5 + 0.5 * i / len(notes))
    return out
def boop(r, f0=330, f1=160, d=0.42):
    """the big WRONG-BUTTON 'BOOP': a round square-ish tone dropping in pitch, with a rubbery body"""
    n = ns(d); t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** np.clip(t / (d * 0.8), 0, 1) ** 0.7
    ph = phase(f); y = np.sin(ph) + 0.33 * np.sin(3 * ph) + 0.15 * np.sin(5 * ph) + 0.4 * np.sin(2 * ph + 0.5)
    y = lp(np.tanh(1.3 * y), 2400)
    e = np.interp(t, [0, 0.008, 0.1, d * 0.8, d], [0, 1, 0.85, 0.5, 0])
    return fades(y * e, 0.002, 0.03)
def glitch(r, src, d=0.5):
    """record-scratch-like synth GLITCH: scrub the motif back and forth, then a bit-crushed stutter"""
    sc = G.record_scratch(r, src, d * 0.7)
    k = ns(0.035); seg = src[ns(0.05):ns(0.05) + k] * np.hanning(k)
    stut = np.concatenate([seg * (1 - 0.15 * i) for i in range(6)])
    stut = np.round(stut / (np.abs(stut).max() + 1e-9) * 6) / 6
    return fades(add(nrm(sc), at(0.6 * nrm(lp(stut, 4500)), d * 0.62)), 0.002, 0.02)
def thwip(r, f=900, g=1.0):
    """a card flip 'thwip': a short paper swish + a pitched flick"""
    w = G.whoosh(0.12, r, 0.04, 1200, 6000, 0.6, 0.04, 0.4)
    b = blip(f, f * 1.6, 0.07, 0.6)
    return fades(add(nrm(w), 0.35 * nrm(b), 0.4 * nrm(G.flap(r, 0.08, 0.6, 1500, 7000))) * g, 0.001, 0.015)
def moth(d, r):
    """a tiny moth flutter: soft wing-beat noise puffs at ~22 Hz in a breathy band, wandering"""
    n = ns(d)
    rate = 22 + 3 * smooth_noise(n, r, 1.5)
    wing = np.maximum(0, np.sin(phase(rate))) ** 3
    y = bp(r.standard_normal(n), 350, 2600, 1) * wing
    return fades(y * np.clip(0.55 + 0.6 * smooth_noise(n, r, 0.8), 0, 1), 0.2, 0.3)
def siren_deflate(r, d):
    """a sad wheezing 'wee-ooo' alarm that DEFLATES: the wail slows, droops in pitch and gets breathy"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    wob = np.sin(phase(1.6 * (1 - 0.55 * u)) - np.pi / 2)
    f = 900 * (0.45 ** (u ** 1.2)) * (1 + 0.22 * wob)
    ph = phase(f)
    y = (np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.1 * np.sin(3 * ph)) * (1 - 0.6 * u) + bp(r.standard_normal(n), 600, 3000, 1) * 0.35 * u ** 1.5
    return fades(y * np.interp(u, [0, 0.04, 0.6, 1], [0, 1, 0.75, 0]), 0.01, 0.1)
def chime2(r, f1=1318.5, f2=1046.5, g2=0.9):
    """a doorbell-ish 'ding-dong' (generic two-tone)"""
    a = modal(1.5, [(f1, 1.0, 0.6), (f1 * 2.0, 0.2, 0.3), (f1 * 3.0, 0.08, 0.15)], r)
    b = modal(1.8, [(f2, 1.0, 0.7), (f2 * 2.0, 0.2, 0.35), (f2 * 3.0, 0.08, 0.15)], r)
    return fades(add(a, at(b * g2, 0.32)), 0.0005, 0.2)
def honk2(r):
    """the clerk's YELL as a synth HONK (two blats, the 2nd longer and higher) — not a voice"""
    def one(f, d):
        n = ns(d); t = np.arange(n) / SR
        ph = phase(f * (1 + 0.06 * np.exp(-t / 0.03)) * (1 + 0.012 * np.sin(TAU * 7 * t)))
        y = sum(np.sin(k * ph + 0.3 * k) / k ** 0.7 for k in range(1, 24))
        y = np.tanh(2.2 * nrm(peq(bp(y, 250, 5000, 1), 1300, 8, 1.3)))
        return y * np.interp(t, [0, 0.012, d - 0.05, d], [0, 1, 0.85, 0])
    return fades(add(one(370, 0.14), at(one(440, 0.34), 0.17)), 0.002, 0.03)
def beep(f, d=0.09, g=1.0):
    t = tt(d); return fades(np.sin(TAU * f * t) * g, 0.004, 0.03)
def zzz_drone(d, r, f=55.0):
    """the memory area's soft comic 'zzz': a buzzy low drone with slow snore swells"""
    n = ns(d); t = np.arange(n) / SR
    ph = phase(f * (1 + 0.01 * np.sin(TAU * 0.4 * t)))
    y = lp(sum(np.sin(k * ph + k) / k for k in range(1, 30)), 900) * (1 + 0.5 * np.sin(TAU * 31 * t))
    sw = 0.45 + 0.55 * np.sin(np.pi * ((t / 1.4) % 1.0)) ** 2
    return fades(nrm(y) * sw * np.interp(t, [0, 0.4, d - 0.5, d], [0, 1, 1, 0]), 0.05, 0.1)
def bassoon_bend(m0, m1, d, r):
    """a little bassoon 'oops'/'huh?' bend: two slurred notes"""
    return fades(add(bassoon(m2f(m0), d * 0.4, 0.7, r), at(bassoon(m2f(m1), d * 0.6, 0.7, r), d * 0.38)), 0.003, 0.03)

# ---------------- THE FAMILIAR MOTIF (original: A5 F#5 B5 E5 over D major) + its musical deja vu
MOTIF = [81, 78, 83, 76]
def motif_clip(step, trans=0.0, cents=0.0, vel=0.75, ring=1.1):
    y = np.zeros(ns(step * len(MOTIF) + ring + 0.05))
    for i, m in enumerate(MOTIF):
        G._place_mono(y, musicbox(m2f(m + trans + cents / 100), vel, r_(), ring), step * i)
    return y
def rewind(src, d=0.28):
    """the 'rewind': the motif played backwards, fast, swelling in (a reverse swish)"""
    y = src[: ns(0.9)][::-1]
    y = np.interp(np.linspace(0, len(y) - 1, ns(d)), np.arange(len(y)), y)
    t = np.arange(len(y)) / SR
    return fades(y * (t / d) ** 2, 0.002, 0.01)
def dejavu(buf, t, step, g=1.0, trans=0.0, cents=-30.0, taps=2, fizzle=False, first=True, p=0.0, name=None):
    """the motif, then a REWIND swish, then its detuned, darker ECHO copy (the musical deja vu)"""
    src = motif_clip(step, trans)
    if first: M(src, t, g, p, buf, name); t1 = t + step * len(MOTIF)
    else:
        t1 = t
        if name: EV.append((t, "MUSIC: " + name))
    M(rewind(src, 0.22), t1, 0.5 * g, -p, buf); t2 = t1 + 0.2
    for k in range(taps):
        c = lp(motif_clip(step * (1.0 + 0.04 * k), trans, cents * (k + 1), 0.7), 3600 / (1 + 0.6 * k))
        if fizzle:
            tc = np.arange(len(c)) / SR
            c = c * np.interp(tc, [0, step * 1.5, step * 2.6, step * 3.2], [1, 0.8, 0.25, 0]) ** 1.5
            G._place_mono(c, nrm(G.crackle(r_(), 0.6, 90, (2000, 7000), None, 0.6)) * 0.25, step * 1.8)
        M(c, t2 + k * (step * len(MOTIF) + 0.12), g * 0.65 / (1 + 0.8 * k), (0.5 if k % 2 == 0 else -0.5), buf)
        if fizzle: break

# ============================ MUSIC ============================
# A HOOK (0-43): the low-sun street: soft D-major pad, pizzicato, brushed snare + the familiar motif & its deja-vu echo
M(pad([m2f(m) for m in (50, 57, 62, 66, 69, 73)], F(60), 0.45, r_(), 0.08, 0.6, 1800, 7), 0.0, 0.10, 0, None, "A HOOK: curious, dreamy low-sun street score, D major (soft pad Dmaj9, pizzicato, brushes) (0-43)")
for fr_, m in ((0, 38), (10, 45), (20, 50), (30, 45)):
    M(pluck(m2f(m), 0.7, r_(), 0.6, 0.35, 0.2), F(fr_), 0.20, 0)
    M(pluck(m2f(m + 24), 0.5, r_(), 0.4, 0.6), F(fr_ + 5), 0.05, 0.3)
for fr_ in (10, 30): M(brush(0.4, r_(), 0.3, True), F(fr_), 0.06, 0.25)
dejavu(mW, 0.0, F(5), 0.30, name="the FAMILIAR MOTIF (music box, 0-20) -> REWIND swish -> detuned echo copy repeats it (20-42): a musical deja vu")
# B HQ (38-186): bouncy bureaucratic office groove 112 bpm (bassoon bass, marimba, typewriter-tick hats), original tune
HPROG = [(38, [62, 66, 69]), (35, [62, 66, 71]), (43, [62, 67, 71]), (45, [61, 64, 69])]
HMEL = [[(0, 74), (0.5, 78), (1, 81), (2, 79), (2.5, 78), (3, 76)], [(0, 74), (0.75, 73), (1, 71), (2, 74), (3, 78), (3.5, 76)],
        [(0, 79), (0.5, 78), (1, 76), (1.5, 74), (2, 71), (3, 74)], [(0, 76), (0.5, 73), (1, 69), (2, 71), (2.5, 73), (3, 76)]]
def office_groove(buf, t0, t1, bpm=112, vol=1.0):
    bt = 60 / bpm; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = HPROG[k % 4]
        for b_, off, L in ((0, 0, 0.35), (1, 7, 0.2), (1.5, 0, 0.2), (2, 12, 0.3), (3, 7, 0.2), (3.5, 0, 0.18)):
            if tb + b_ * bt < t1: M(bassoon(m2f(bm + off), L, 0.8, r_()), tb + b_ * bt, 0.20 * vol, -0.05, buf)
        for b_ in (0.5, 1.5, 2.5, 3.5):
            if tb + b_ * bt < t1:
                for i, m in enumerate(ch): M(marimba(m2f(m), 0.5, r_(), 0.35), tb + b_ * bt + 0.005 * i, 0.05 * vol, -0.35 + 0.3 * i, buf)
        for e in range(8):
            if tb + e * bt / 2 < t1: M(G.tick(r_(), 3800, 0.003, 0.4), tb + e * bt / 2, (0.05 if e % 2 else 0.035) * vol, 0.4, buf)
        for b_ in (1, 3):
            if tb + b_ * bt < t1: M(brush(0.6, r_(), 0.25), tb + b_ * bt, 0.07 * vol, 0.15, buf)
        for b_, m in HMEL[k % 4]:
            if tb + b_ * bt < t1 - 0.05:
                M(marimba(m2f(m), 0.7, r_(), 0.8), tb + b_ * bt, 0.13 * vol, 0.15, buf); M(glock(m2f(m + 12), 0.35, r_(), 0.5), tb + b_ * bt, 0.025 * vol, -0.2, buf)
        k += 1
gB = bus(); office_groove(gB, F(38), F(190))
mW += gB * envf([(0, 0), (36, 0), (44, 0.9), (54, 0.9), (57, 0.45), (75, 0.45), (88, 0.9), (885, 0.9)])[None, :]
ev(F(40), "MUSIC B (iris -> HQ): a bouncy bureaucratic office groove 112 bpm (bassoon bass, marimba, typewriter-tick hats) (40-186)")
dejavu(mW, F(57) + 0.05, 0.11, 0.24, cents=-40, taps=1, first=False, p=0.3, name="the SEEN IT! press: the motif's detuned deja-vu ECHO (57-70)")
dejavu(mW, F(173), 0.10, 0.22, cents=-45, taps=1, first=False, p=-0.3, name="the yell: the motif echoes AGAIN (173-185)")
# E THE LAB (308-433): a clean, curious science groove 120 bpm (pizzicato arps, glock, soft pulse); cuts at the turn
LPROG = [(38, [62, 66, 69, 73]), (40, [62, 64, 67, 71]), (42, [61, 64, 66, 69]), (43, [62, 66, 67, 71])]
LMEL = [[(0, 86), (1, 88), (1.5, 90), (2.5, 85)], [(0, 83), (1, 86), (2, 88), (3, 86)], [(0, 85), (0.5, 88), (1.5, 90), (2.5, 88)], [(0, 86), (1, 83), (2, 81), (3, 83)]]
gL = bus(); bt = 0.5; bar = 2.0; t0l = F(308)
for k in range(int((F(440) - t0l) / bar) + 1):
    tb = t0l + k * bar; bm, ch = LPROG[k % 4]
    for s16 in range(16):
        m = ch[[0, 1, 2, 3, 2, 1, 2, 3][s16 % 8]] + 12
        M(pluck(m2f(m), 0.45, r_(), 0.22, 0.7, 0.12), tb + s16 * bt / 4, 0.045 if s16 % 4 else 0.065, -0.35 + 0.05 * (s16 % 8), gL)
    for b_ in (0, 2, 2.5):
        M(sub_bass(m2f(bm), 0.4, 0.8), tb + b_ * bt, 0.20, 0, gL); M(G.bassdrum(r_(), 0.5), tb + b_ * bt, 0.10, 0, gL)
    for b_ in (1, 3): M(G.hat(r_(), 0.25, 0.05, 0.01), tb + b_ * bt, 0.06, 0.3, gL)
    for b_, m in LMEL[k % 4]: M(glock(m2f(m), 0.5, r_(), 0.9), tb + b_ * bt, 0.06, 0.2, gL)
mW += gL * envf([(0, 0), (308, 0), (309, 0.9), (375, 0.9), (380, 0.7), (431, 0.7), (436, 0), (885, 0)])[None, :]
ev(F(308), "MUSIC E (hard cut 308): THE LAB: a clean curious science groove 120 bpm (pizzicato arps, glock, soft pulse) (308-433)")
# F THE TURN (433-586): the groove CUTS; dark scanner world: D-minor pads, slow scanner knocks + soft beeps
M(pad([m2f(m) for m in (26, 38, 45, 50, 53)], F(586) - F(436), 0.55, r_(), 1.2, 0.8, 700, 5), F(436), 0.20, 0, None, "MUSIC F (THE TURN 433): the music changes to a DARK SCANNER pad, D minor (436-586)")
M(pad([m2f(m) for m in (62, 65, 69, 72)], F(560) - F(470), 0.3, r_(), 1.5, 1.2, 1400, 9), F(470), 0.05, 0)
for k, fr_ in enumerate(range(470, 572, 24)):
    M(add(thump(r_(), 90, 45, 1.0, 0.35, 0.08), 0.3 * nrm(G.woodblock(r_(), 420, 0.5, 0.12))), F(fr_), 0.20, 0, None, "slow rhythmic SCANNER KNOCKS (470-570)" if k == 0 else None)
    M(beep(1760 if k % 2 == 0 else 1568, 0.08), F(fr_ + 12), 0.035, 0.5, None, "soft scanner BEEPs (482-566)" if k == 0 else None)
# G THE FACT-CHECKER (586-743): a tidy, satisfied detective-ish groove 100 bpm (walking bass, muted-trumpet synth, finger snaps)
FPROG = [[38, 41, 45, 48], [36, 40, 43, 45], [34, 38, 41, 45], [33, 37, 40, 43]]
FCH = [[62, 65, 69], [60, 64, 67], [62, 65, 70], [61, 64, 67]]
FMEL = [[(0.5, 69, 0.4), (1, 72, 0.4), (1.5, 74, 0.9)], [(2.5, 72, 0.3), (3, 69, 0.6)], [(0.5, 70, 0.4), (1, 74, 0.4), (1.5, 77, 0.9)], [(2.5, 76, 0.3), (3, 73, 0.6)]]
gF = bus(); bt = 0.6; bar = 2.4; t0f = F(588)
for k in range(int((F(745) - t0f) / bar) + 1):
    tb = t0f + k * bar
    for b_, m in enumerate(FPROG[k % 4]): M(G.ubass(m2f(m), 0.8, r_(), 0.55), tb + b_ * bt, 0.30, 0, gF)
    for b_ in (1, 3): M(snap(r_()), tb + b_ * bt, 0.12, 0.35, gF)
    for e in range(4): M(G.hat(r_(), 0.15, 0.05, 0.012), tb + e * bt + 0.2, 0.05, -0.3, gF)
    for i, m in enumerate(FCH[k % 4]): M(vibes(m2f(m), 0.4, r_(), 1.0), tb + 0.01 * i, 0.04, -0.3 + 0.3 * i, gF)
    for b_, m, d in FMEL[k % 4]: M(G.mute_tpt(m2f(m), d * bt, 0.6, r_()), tb + b_ * bt, 0.09, 0.2, gF)
mW += gF * envf([(0, 0), (586, 0), (590, 0.85), (645.8, 0.85), (646, 0), (652, 0), (660, 0.85), (700, 0.85), (712, 0.4), (885, 0.4)])[None, :]
ev(F(588), "MUSIC G (scan wipe 586): THE FACT-CHECKER: a tidy detective-ish groove 100 bpm (walking bass, muted trumpet synth, snaps, vibes)")
ev(F(646), "MUSIC: the groove is CHOPPED by the stamp (646-652), returns after the ta-da")
cm = bus(); dejavu(cm, F(634), 0.11, 0.22, cents=-35, taps=1)
gate(cm, F(646), DUR + 1, 0.003); mW += cm; ev(F(634), "MUSIC: the motif starts its echo again (634) ... CHOPPED OFF by the ERROR stamp (646)")
M(pad([m2f(m) for m in (38, 50, 57, 62, 66, 69, 74)], F(742) - F(704), 0.55, r_(), 0.6, 0.35, 2600, 6), F(704), 0.16, 0, None, "'your brain is working': a warm resolved D-major chord swell (704-742)")
for i, m in enumerate([74, 78, 81, 86, 90]): M(glock(m2f(m), 0.6, r_(), 1.2), F(725) + 0.07 * i, 0.07, -0.5 + 0.25 * i, None, "a HAPPY RESOLVE glock arpeggio on 'working' (725)" if i == 0 else None)
# H THE BUTTON (743-885): dusk: a gentle slow version (pad + music box), grandpa's calm whistle (NO echo), BEAN's motif fizzles
M(pad([m2f(m) for m in (38, 50, 57, 64, 66, 69)], F(878) - F(743), 0.4, r_(), 0.25, 1.0, 1300, 6), F(743), 0.10, 0, mH, "MUSIC H (hard cut 743): DUSK: a gentle slow version of the street score (soft pad + music box)")
for fr_, m in ((746, 38), (776, 43), (806, 45)): M(pluck(m2f(m), 0.6, r_(), 1.2, 0.3, 0.2), F(fr_), 0.16, 0, mH)
for i, (fr_, m) in enumerate(((750, 81), (762, 78), (786, 79), (798, 76))): M(musicbox(m2f(m), 0.5, r_(), 1.4), F(fr_), 0.08, 0.3 - 0.2 * i, mH)
gpa = [(F(760), 0.45, 74, 0.7), (F(774), 0.45, 76, 0.7), (F(788), 0.9, 78, 0.8), (F(818), 0.45, 76, 0.6), (F(832), 0.7, 74, 0.6)]
gs, gw = whistle(gpa, r_(), vib_depth=10.0, breath=0.03, bright=0.02)
M(lp(gw, 3500), gs, 0.07, -0.35, mH, "grandpa's calm whistle/hum (synth, plain, NO echo) (760-840)")
dejavu(mH, F(816), 0.12, 0.20, cents=-40, taps=1, fizzle=True, first=False, p=0.35, name="BEAN's motif tries to echo and FIZZLES (816-830)")
for j, (fr_, bm, ch) in enumerate([(846, 43, [62, 67, 71, 74]), (858, 38, [62, 66, 69, 74, 78])]):
    dd = F(880) - F(fr_)
    M(pluck(m2f(bm), 0.8, r_(), dd, 0.35, 0.2), F(fr_), 0.20, 0, mH, "the gentle two-chord BUTTON (846 G -> 858 D) (tails faded by 883)" if j == 0 else None)
    for i, m in enumerate(ch):
        M(musicbox(m2f(m + 12), 0.6, r_(), dd), F(fr_) + 0.02 * i, 0.05, -0.4 + 0.2 * i, mH)
        M(vibes(m2f(m), 0.4, r_(), dd), F(fr_) + 0.015 * i, 0.04, 0.4 - 0.2 * i, mH)
last = musicbox(m2f(90), 0.55, r_(), 0.8)
M(rewind(motif_clip(0.08), 0.18), F(864), 0.07, -0.3, mH, "the final REWIND-ECHO button: a tiny rewind swish + soft echoes of the top note (864-876)")
M(lp(last, 3000), F(864) + 0.18, 0.06, 0.4, mH); M(lp(last, 2000), F(864) + 0.45, 0.03, -0.4, mH)

# ============================ SFX ============================
# A HOOK + the BRAIN IRIS
S(fwoom(F(43) - F(29) + 0.25, r_(), 60), F(29), 0.22, 0, "the BRAIN IRIS: a soft wet 'FWUMP' whoosh into the head (29-43)")
S(add(thump(r_(), 120, 50, 1.0, 0.35, 0.09), 0.4 * nrm(G.bloop(180, 420, 0.25, 1.0, 0.07, 0.1))), F(31), 0.16, 0)
P(sW, shimmer(r_(), [74, 78, 81, 85, 86, 90, 93], 0.055, 0.5), F(32), 0.10); ev(F(32), "a rising SHIMMER as we dive into the brain (32-43)")
# B HQ
S(G.slurp(r_(), 0.45), F(48), 0.07, -0.4, "a coffee SLURP (synth) (48-54)")
D(add(thump(r_(), 160, 60, 1.0, 0.3, 0.06), 0.6 * nrm(G.switch_click(r_()))), F(56), 0.30, 0.0, "the button CLUNK (56)")
D(boop(r_()), F(57), 0.34, 0.0, "the big WRONG-BUTTON 'BOOP' (57)")
D(G.ding(r_(), m2f(88), 1.0, 1.0), F(59), 0.10, 0.25, "a 'SEEN IT!' DING (59)")
D(glitch(r_(), motif_clip(0.09, 0, 0, 0.9), 0.5), F(62), 0.20, -0.2, "RECORD-SCRATCH-like synth GLITCH (62-77)")
D(add(*[at(nrm(G.buzzer(r_(), 0.06, 95 + 8 * k)) * (0.8 - 0.1 * k), 0.07 * k) for k in range(6)]), F(68), 0.05, 0.45, "the printer 'brrrt-zzt' (68-80)")
D(bassoon_bend(47, 43, 0.45, r_()), F(76), 0.08, -0.1, "an 'oops' bassoon bend (76)")
# the NEW MOMENT: footsteps + a doorbell-ish chime, a 'hi!' chirp
for k, fr_ in enumerate([116, 122, 128, 134]):
    S(G.stroll_step(r_(), 0.4), F(fr_), 0.13 - 0.005 * k, -0.35 + 0.2 * k, "the NEW MOMENT walks in: FOOTSTEPS (116-134)" if k == 0 else None)
S(chime2(r_(), m2f(88), m2f(84)), F(124), 0.10, 0.2, "a doorbell-ish 'ding-DONG' chime for the NEW MOMENT (124-135)")
S(add(blip(1400, 2300, 0.07, 1.0), at(blip(1900, 2900, 0.09, 1.0), 0.08)), F(140), 0.05, 0.3, "a little 'hi!' chirp (140)")
# the clerk's yell: slide whistle up + synth HONK + BOING
S(G.slide_whistle(r_(), [(0, 600), (0.13, 1500)], 0.15), F(165), 0.07, -0.2, "slide-whistle UP (165-169)")
D(honk2(r_()), F(169), 0.26, 0.1, "the clerk's YELL as a synth HONK (169) - not a voice")
S(G.boing(r_(), 200, 0.5), F(172), 0.08, 0.2, "a 'BOING' jump (172)")
# D FALSE ALARM (224-308): deadpan
D(G.switch_click(r_()), F(224) + 0.06, 0.12, 0.2, "HARD CUT 224: dead silence + one dry relay CLICK (deadpan)")
D(G.creak(F(232) - F(226), r_(), 260, 160, rough=0.2, noise=0.1, scale=1.6), F(226), 0.10, -0.15, "the empty-drawer CREAK / screech (226-232)")
D(add(thump(r_(), 130, 55, 1.0, 0.3, 0.07), 0.4 * nrm(G.clank(r_(), 520, 0.6))), F(232), 0.17, -0.15, "... drawer THUNK (232)")
D(moth(F(268) - F(236), r_()), F(236), 0.035, 0.3, "a tiny MOTH flutter (236-268)")
D(add(nrm(G.flap(r_(), 0.12, 0.8, 500, 4000)), at(nrm(G.woodblock(r_(), 900, 0.6, 0.1)), 0.18)), F(271), 0.12, -0.2, "the sign 'flap-CLACK' (271-277)")
D(siren_deflate(r_(), F(304) - F(274)), F(274), 0.09, 0.1, "the sheepish DEFLATING alarm 'wee-ooo' (pitch falls, wheezes out) on 'False alarm' (274-304)")
D(add(brass(m2f(50), 0.35, 0.55, r_(), "horn", scoop=-30, rel=0.1), at(brass(m2f(49), 0.6, 0.5, r_(), "horn", scoop=-20, rel=0.2, fall=-1.5), 0.42)), F(288), 0.09, -0.1, "a sad trombone-ish 2-note (synth) (288-302)")
# E THE LAB
D(G.switch_click(r_()), F(338), 0.10, 0.4, "the clicker 'click' (338)")
for k, fr_ in enumerate([381, 387, 393, 399, 405]):
    D(thwip(r_(), 800 * 2 ** (k * 3 / 12)), F(fr_), 0.13, -0.4 + 0.2 * k, "word-card FLIP 'thwip's stepping up in pitch (381, 387, 393, 399, 405)" if k == 0 else None)
D(add(glock(m2f(88), 0.7, r_(), 0.6), at(glock(m2f(87.4), 0.6, r_(), 0.8), 0.12)), F(412), 0.10, 0.2, "a proud 'ding?' that goes SOUR (412-418)")
D(G.slide_whistle(r_(), [(0, 1500), (0.05, 1450), (0.16, 2300)], 0.18), F(415), 0.05, 0.25, "the '?' PLINK (rising) (415)")
D(add(chip(m2f(76), 0.07, 0.7, 0.5), at(chip(m2f(71), 0.12, 0.7, 0.5, rel=0.04), 0.1)), F(421), 0.05, -0.1, "a tiny 'nope' two-note (421)")
# F THE TURN
D(add(nrm(ring_rattle(F(439) - F(432), r_(), 40)), at(nrm(G.woodblock(r_(), 600, 0.8, 0.12)), F(439) - F(432) - 0.04)), F(432), 0.15, -0.3, "the BLINDS DROP: rattle-CLACK (432-440)")
D(G.power_down(r_(), 0.7, 220, 40), F(434), 0.12, 0, "a deep power-down 'vmmm' (434-455)")
D(G.xray_vwoom(r_(), 0.9), F(441), 0.08, 0.1, "the scanner POWER-UP whine (441-468)")
D(G.whirr(F(472) - F(448), r_(), 70, 160), F(448), 0.05, 0.25, "the bed's servo slide (448-472)")
for k, fr_ in enumerate([519, 542]):
    D(G.snore(r_(), 1.1, 32.0, 0.6), F(fr_), 0.05, -0.2, "a quiet comic SNORE on the memory area (519, 542)" if k == 0 else None)
D(zzz_drone(F(562) - F(516), r_()), F(516), 0.06, -0.15, "a low buzzing 'zzz' DRONE on the memory area (516-562)")
P(sD, shimmer(r_(), [62, 66, 69, 74, 78, 81, 86, 90, 93], 0.09, 0.6), F(560), 0.10); ev(F(560), "the frontal lobe IGNITES: a rising shimmer (560-584)")
D(G.heartbeat(F(584) - F(562), r_(), 110), F(562), 0.12, 0, "a heartbeat-like pulse (562-584)")
D(add(fwoom(F(586) - F(571) + 0.3, r_(), 60), 0.6 * nrm(boom(r_(), 46, 1.0))), F(571), 0.30, 0, "the SCAN WIPE 'WHOOMPH' (571-586)")
D(add(G.ding(r_(), m2f(96), 1.0, 1.5), 0.5 * G.ding(r_(), m2f(91), 1.0, 1.5)), F(586), 0.13, 0.2, "a BRIGHT PING as the front lights up (586)")
P(sD, shimmer(r_(), [86, 90, 93, 98, 102], 0.06, 0.8), F(588), 0.08); ev(F(588), "a glassy opening shimmer (588-599)")
# G THE FACT-CHECKER
for k in range(4): D(G.page(r_(), 0.8), F(591) + k * 0.12 + float(R.uniform(0, 0.03)), 0.08, 0.3, "paper rustle (591-604)" if k == 0 else None)
D(G.whoosh(0.35, r_(), 0.15, 700, 5000, 0.7, 0.12, 0.35), F(612), 0.12, -0.3, "the MAGNIFIER SWOOSH (612-622)")
D(tink(r_(), 5200), F(621), 0.09, 0.3, "... + a magnifier glint 'ting' (621)")
D(add(G.mute_tpt(m2f(67), 0.15, 0.7, r_()), at(G.mute_tpt(m2f(73), 0.3, 0.8, r_()), 0.17)), F(628), 0.10, 0.1, "a 'hmm?!' two-note sting on 'catching' (628)")
D(G.stamp(r_()), F(646), 0.38, 0, "the big ERROR STAMP 'KA-THUNK' (646)")
D(boom(r_(), 44, 1.0), F(646), 0.28, 0, "... + a low THUMP under the stamp (646)")
D(G.buzzer(r_(), 0.28, 98), F(647), 0.05, -0.2, "... + a short 'ERROR' buzz (647)")
D(add(brass(m2f(69), 0.14, 0.7, r_(), "stab", rel=0.05), at(brass(m2f(74), 0.5, 0.8, r_(), "stab", rel=0.2), 0.16)), F(652), 0.12, 0.1, "a proud little 'ta-da' (652)")
D(G.ding(r_(), m2f(93), 1.0, 1.4), F(712), 0.11, 0.2, "a cheerful 'DING' on the thumbs-up (712)")
# H THE BUTTON (dusk sfx bus)
for k, fr_ in enumerate([796, 806, 814]):
    DH(add(blip(900, 1500, 0.05, 1.0), at(blip(1000, 1700, 0.06, 1.0), 0.07)), F(fr_), 0.05, 0.3, "BEAN's double-take 'bwip-bwip's (796, 806, 814)" if k == 0 else None)
DH(bassoon_bend(43, 47, 0.45, r_()), F(820), 0.06, 0.1, "a soft 'huh?' bassoon bend (820)")
DH(tink(r_(), 4800, 0.8), F(840), 0.06, -0.2, "the cap tip: a tiny 'ting' (840)")

# ============================ AMBIENCE ============================
st1 = bus(); place(st1, G.breeze(F(48), r_(), 1.0), 0)
place(st1, pan(G.bird_chirps(F(48), r_(), 0.6), 0.4), 0, 0.25); amb += st1 * envf([(0, 1), (36, 1), (44, 0), (885, 0)])[None, :]
ev(0, "AMB: the street: a soft breeze + birds (0-43)")
hq = bus(); place(hq, G.server_hum(F(310) - F(30), r_()), F(30))
amb += hq * envf([(0, 0), (30, 0), (44, 0.7), (307.8, 0.7), (308, 0), (885, 0)])[None, :]
ev(F(40), "AMB: Brain HQ: a warm machine hum, soft relay ticks (40-308)")
lb = bus(); place(lb, G.office_hum(F(440) - F(306), r_()), F(306)); amb += lb * 0.7 * envf([(0, 0), (307.8, 0), (308, 1), (434, 1), (440, 0), (885, 0)])[None, :]
for k, tq in enumerate(np.arange(F(310), F(432), 1.0)): P(amb, G.clock_tick(r_(), k % 2 == 1, 1.0), tq, 0.25, -0.5)
ev(F(308), "AMB: the lab: a fluorescent buzz + a clock tick (308-433)")
sc = bus(); nsc = ns(F(590) - F(436)); place(sc, G.control_hum(F(590) - F(436), r_()), F(436))
place(sc, pan(np.sin(TAU * 49 * np.arange(nsc) / SR) * fades(np.ones(nsc), 1.0, 0.3), 0), F(436), 0.25)
amb += sc * 0.8; ev(F(436), "AMB: the deep SCANNER HUM (436-586)")
fr = bus(); place(fr, G.room_tone(F(745) - F(586), r_()), F(586)); amb += fr * 0.6
nd = ns(F(885) - F(743))
place(aH, pan(G.crickets(F(885) - F(743), r_(), 3), -0.3), F(743))
lamp = np.sin(TAU * 120 * np.arange(nd) / SR) * 0.04 + G.breeze(F(885) - F(743), r_(), 0.5)[0][:nd] * 0.5
place(aH, pan(fades(lamp, 0.01, 0.3), 0.4), F(743))
ev(F(743), "AMB: dusk: crickets, a far-off street-lamp buzz, a breeze (743-885)")

# ============================ THE PEAK 186-224 (hit stem) ============================
def brass_chord(ms, d, kind="stab"):
    y = np.zeros(ns(d + 0.5))
    for m in ms:
        b = brass(m2f(m), d, 0.98, r_(), "tuba" if m < 45 else kind, scoop=-60, rel=0.3)[:len(y)]; y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return y
ta = brass_chord([38, 50, 57, 62, 66, 69], 0.14); daa = brass_chord([38, 50, 57, 62, 66, 69, 74], 0.95)
orch = add(thump(r_(), 110, 36, 1.0, 1.2, 0.25), 0.8 * timpani(m2f(26), 0.95, r_(), 1.3))
sting = add(nrm(add(ta, at(daa, 0.2))), 0.9 * nrm(orch), 0.5 * nrm(cymbal(1.0, r_(), 2.4, 1.3)))
sting = fades(np.tanh(1.5 * nrm(sting)), 0.0003, 0.1)
H(widen(sting, r_(), 13, 0.9), F(186), 1.0, 0, "THE PEAK (hard cut 186): an over-confident brass 'TA-DAA!' + orchestra hit + cymbal")
for k, m in enumerate([88, 88, 93]):
    H(add(chip(m2f(m), 0.1, 0.8, 0.5, rel=0.06), 0.6 * glock(m2f(m), 0.7, r_(), 0.5)), F(193) + 0.14 * k, 0.40, 0.2, "game-show 'correct!' DING-DING-DING (193-201)" if k == 0 else None)
spk = np.zeros((2, ns(1.0)))
for k in range(24):
    m = int(R.choice([89, 93, 96, 101, 105])); place(spk, pan(glock(m2f(m), 0.5, r_(), 0.5), float(R.uniform(-0.9, 0.9))), k * 0.03 + float(R.uniform(0, 0.02)), 0.5 + 0.5 * k / 24)
H(spk, F(188), 0.28, 0, "a sparkle shimmer (188-205)")
H(add(G.stamp(r_()), 0.5 * boom(r_(), 50, 0.6)), F(198), 0.55, 0, "'100% SURE': a rubber-stamp 'KA-CHUNK' (198)")
for k, (fr_, m, d) in enumerate([(204, 62, 0.25), (210, 64, 0.25), (215, 69, 0.7)]):
    H(G.mute_tpt(m2f(m), d, 0.8, r_()), F(fr_), 0.40, -0.1, "a smug synth 'wah-wah-WAH' rise (204-223)" if k == 0 else None)

# ============================ ROOMS ============================
IR_DREAM = make_ir(1.8, 31, pre=0.015, hf=0.6)
IR_ROOM = make_ir(0.8, 47, pre=0.006, hf=0.5)
IR_BIG = make_ir(2.2, 17, pre=0.03, hf=0.85)
mW = mW + 0.35 * convolve_st(mW, IR_DREAM)[:, :N]
mH = mH + 0.35 * convolve_st(mH, IR_DREAM)[:, :N]
sW = sW + 0.3 * convolve_st(sW, IR_ROOM)[:, :N]
sD = sD + 0.12 * convolve_st(sD, IR_ROOM)[:, :N]
sH = sH + 0.2 * convolve_st(sH, IR_ROOM)[:, :N]
hit = hit + 0.45 * convolve_st(hit, IR_BIG)[:, :N]
# hard cuts: 186 (everything -> the peak), 224 (the peak cuts DEAD), 308 (into the lab), 743 (into dusk)
for b_ in (mW, sW, sD, amb): gate(b_, F(186), F(224))
hit[:, :ns(F(186)) - ns(0.004)] = 0.0; gate(hit, F(224), DUR + 1, 0.004)
gate(mW, F(224), F(308)); gate(sW, F(224), F(308))
for b_ in (mW, sW, sD, amb): gate(b_, F(743), DUR + 1, 0.004)
mW += mH; sD += sH; amb += aH
ev(F(186), "HARD CUT 186: everything cuts dead; the PEAK alone (186-224)")
ev(F(224), "HARD CUT 224: the peak CUTS DEAD into silence")
ev(F(743), "HARD CUT 743: the fact-checker cuts; dusk")
for b_ in (mW, sW, sD, hit, amb):
    b_[:, ns(F(883)):] = 0.0; i0, i1 = ns(F(868)), ns(F(883)); b_[:, i0:i1] *= np.linspace(1, 0, i1 - i0)[None, :] ** 2

# ============================ MIX ============================
mus = mW; sfx = sW + sD
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_T = float(os.environ.get("HIT_T", -5.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-2.0 * duck) / 20), 4.0)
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
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
g_ = 10 ** (gain / 20)
for a_, b_, lab_ in [(186, 196, "sting 186-196"), (186, 224, "PEAK 186-224"), (40, 90, "HQ 40-90")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at", round(int(np.argmax(mm)) * 0.1, 1), "s (frame", int(np.argmax(mm)) * 3, ")")
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
