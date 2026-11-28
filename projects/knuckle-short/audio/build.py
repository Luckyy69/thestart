# Sound for "Bubble Pop" (why knuckles crack), Bean Stories #18: 37.0667 s (1112 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples); kit copied from funny-short/audio (dsp.py, instruments.py, sfx_gen.py).
# Cues keyed off the brief's cue FRAMES (F(frame)) and ../voice/words.json (at("word", n)).
# Music map (changes with the story):
#  A  HOOK      sneaky pizzicato "tiptoe" in F after the librarian's SHHH, glock gliss DOWN into the lens
#  B  SPA       lazy harp waltz in Bb (vibes, warm pad) -> PULL: chromatic pizz climb + tremolo + timp heartbeat
#               -> DROP: band deflates (tuba falls), hush -> BIRTH: music-box sparkle + Bb add9 glow -> inhale
#  -  PEAK      music OUT for the one hard cut: HUGE "POP!" alone
#  C  REFILL    party stab on the banner, then a sleepy music-box lullaby (Eb, ritardando) under the timer ticks
#  D  THE TURN  noir sting on "Now" (muted trumpet, upright bass, vibes, timp) -> sneaky swing walk in D minor
#  E  MONTAGE   time-lapse oom-pah in F (fife + glock) with the clock racing; button stop after "left hand."
#  F  SULK      stop-time; "hmph" + sad muted trombone wah-wah
#  G  RESULT?   suspense: snare roll + dark pad under the lightbox hum
#  H  CHECKS    C major stab on check 1, D major (a step up) on check 2, bouncy pizz, glock gliss into the glow
#  I  PRIZE     D major march under the applause -> fanfare -> stop-time for BEAN's POP -> thumbs-up button
import json, os
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, reson, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import m2f, glock, vibes, musicbox, triangle, pluck, pad, cymbal, timpani, snare, brush, brass, fife
import sfx_gen as G

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1112
DUR = TOTAL / FPS; N = 1779200
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261128 + 18)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def at(word, n=0):
    return [w["s"] for w in words if w["w"].strip('.,?!:"').replace("'", "").lower() == word][n]
def at_end(word, n=0):
    return [w["e"] for w in words if w["w"].strip('.,?!:"').replace("'", "").lower() == word][n]
def bus(): return np.zeros((2, N))
mus, hit, sfx, amb = bus(), bus(), bus(), bus(); EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None): P(mus if buf is None else buf, x, t, g, p)
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, x, t, g, p)
    if name: EV.append((t, name))
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def A(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, amb)
def mask(spans, sm=0.3):
    m = np.zeros(N)
    for a, b in spans: m[max(0, ns(a)):min(N, ns(b))] = 1
    return ndimage.uniform_filter1d(m, max(1, ns(sm)))
def panc(x, pc):
    th = (np.clip(pc, -1, 1) + 1) * np.pi / 4; return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def nrm(y): return y / (np.abs(y).max() + 1e-12)

# ---------------- key times (brief cue frames) ----------------
T_CRACK, T_RUSTLE, T_SHH, T_PANEL, T_SNAP, T_STAMP, T_LENS, T_EYES = F(24), F(26), F(30), F(36), F(57), F(67), F(81), F(106)
T_DIVE0, T_SPA = F(108), F(134)
T_SKID, T_PULL0, T_PULL1, T_WHINE, T_DROP, T_DROP1, T_TINK = F(164), F(209), F(229), F(255), F(266), F(283), F(285)
T_BIRTH, T_COO, T_HUSH, T_PEAK, T_PEAKEND = F(324), F(350), F(365), F(378), F(404)
T_RBLOOP, T_BANNER, T_SIGN, T_WIND, T_TICK0, T_YAWN, T_SNORE = F(400), F(414), F(445), F(462), F(470), F(481), F(500)
T_PORT0, T_STUDY, T_PORT1, T_TURN = F(506), F(530), F(538), F(533)
T_WAG, T_DOCCRACK, T_CAL0, T_CAL1 = F(601), F(700), F(740), F(800)
T_POPS = [F(798), F(808), F(814), F(822)]
T_HMPH = max(F(864), at_end("right") + 0.01)  # just after "right." so the word stays clear
T_LIGHT, T_CHK1, T_CHK2, T_FIST = F(891), F(934), F(970), F(976)
T_PORT2, T_STAGE, T_APPL, T_TROPHY, T_RAISE, T_TAG, T_THUMB = F(978), F(988), F(990), F(1012), F(1059), F(1084), F(1094)

# ======================= ATOMS =======================
def tick(r, f=3000, tau=0.004, g=0.4): t = tt(0.03); return fades(bp(r.standard_normal(len(t)), f, min(f * 3, 20000), 1) * np.exp(-t / tau) * g, 0.0005, 0.005)
def woodblock(r, f=1100, g=0.5, d=0.15):
    y = modal(d, [(f, 1.0, 0.025), (f * 2.7, 0.35, 0.012), (f * 4.1, 0.15, 0.006)], r)
    t = tt(d); y += bp(r.standard_normal(len(t)), 1500, 6000, 1) * np.exp(-t / 0.0015) * 0.4
    return fades(y * g, 0.0003, 0.02)
def kick(r, g=1.0): t = tt(0.4); return fades(np.sin(phase(np.geomspace(120, 45, len(t)))) * np.exp(-t / 0.12) * g + lp(r.standard_normal(len(t)), 1200) * np.exp(-t / 0.004) * 0.15 * g, 0.0005, 0.05)
def bassdrum(r, g=1.0):
    t = tt(0.6); y = modal(0.6, [(62, 1.0, 0.16), (98, 0.4, 0.08), (141, 0.2, 0.05)], r, glide=0.04, glide_tau=0.03)
    return fades((y + lp(r.standard_normal(len(t)), 600) * np.exp(-t / 0.01) * 0.4) * g, 0.0005, 0.06)
def hat(r, g=0.2, d=0.06, tau=0.012): t = tt(d); return fades(hp(r.standard_normal(len(t)), 7500) * np.exp(-t / tau) * g, 0.0005, 0.01)
def thump(r, f0=140, f1=50, g=1.0, d=0.4, tau=0.1):
    t = tt(d); return fades((lp(r.standard_normal(len(t)), 350) * np.exp(-t / 0.035) + np.sin(phase(np.geomspace(f0, f1, len(t)))) * np.exp(-t / tau)) * g, 0.001, 0.05)
def squeak(r, f0=900, f1=1500, d=0.22, g=0.3, wob=31):
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + 0.04 * np.sin(TAU * wob * t)); ph = phase(f)
    y = sum(np.sin(k * ph + k) / k ** 0.8 for k in range(1, 7)); y = bp(y, 700, 6000, 1)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.6 * (0.75 + 0.25 * np.sin(TAU * 47 * t))
    return fades(y * env * g, 0.004, 0.03)
def blip(f0, f1, d=0.15, g=0.3, vib=0.0, harm=0.0):
    t = tt(d); f = np.geomspace(f0, f1, len(t)) * (1 + vib * np.sin(TAU * 7 * t)); ph = phase(f)
    return fades((np.sin(ph) + harm * np.sin(2 * ph) + harm * 0.5 * np.sin(3 * ph)) * g * np.minimum(1, t / 0.008), 0.003, 0.04)
def crackle(r, d=0.8, rate=60, f=(2500, 9000), env=None, g=0.5):
    n = ns(d); y = np.zeros(n + ns(0.03)); tm = 0.0
    while tm < d:
        u = tm / d; e = 1.0 if env is None else float(np.interp(u, [p[0] for p in env], [p[1] for p in env]))
        c = tick(r, float(r.uniform(*f)), float(r.uniform(0.0006, 0.0025)), float(r.uniform(0.4, 1.0)) * e)
        k = ns(tm); y[k:k + len(c)] += c
        tm += r.exponential(1 / (rate * max(e, 0.15)))
    return fades(y[:n] * g, 0.001, 0.02)
def flap(r, d=0.12, g=0.5, lo=700, hi=5000):  # card / paper flap
    t = tt(d); y = bp(r.standard_normal(len(t)), lo, hi, 1) * np.exp(-t / 0.02) * (1 - np.exp(-t / 0.002))
    y += lp(r.standard_normal(len(t)), 500) * np.exp(-t / 0.01) * 0.5
    return fades(y * g, 0.0005, 0.02)
def page(r, g=0.5):  # one calendar page / book page: papery flick + crinkle
    d = 0.11; t = tt(d); nz = r.standard_normal(len(t))
    e = np.sin(np.pi * np.clip(t / 0.07, 0, 1)) ** 1.5 * (t < 0.07)
    y = bp(nz, 1500, 9000, 1) * e * 0.6 + flap(r, d, 0.6, 900, 6000)
    y += crackle(r, d, 300, (3000, 9000), [(0, 1), (0.6, 0.4), (1, 0)], 0.15)
    return fades(y * g, 0.001, 0.02)
def mains(d, r, f=60.0, bright=4000):
    n = ns(d); ph = phase(f * (1 + 0.002 * smooth_noise(n, r, 1)))
    return sum((1.0 if k % 2 else 0.55) / k ** 0.9 * np.sin(k * ph + 0.7 * k) for k in range(1, int(bright / f)))
def harp(f, vel=0.6, r=None, dur=1.8):
    r = r or rng(0); t = tt(dur); y = np.zeros(len(t)); tau0 = 1.5 * (220 / f) ** 0.35
    for k in range(1, 9):
        if k * f > 12000: break
        y += abs(np.sin(np.pi * k * 0.28)) / k ** 1.4 * np.exp(-t / (tau0 / (1 + 0.5 * (k - 1)))) * np.sin(TAU * k * f * t + r.uniform(0, TAU))
    y += bp(r.standard_normal(len(t)), 1000, 5000, 1) * np.exp(-t / 0.002) * 0.05
    return fades(y * vel * (1 - np.exp(-t / 0.002)), 0.0005, 0.08)
def ubass(f, vel=0.8, r=None, dur=0.7):  # upright bass pizz
    y = pluck(f, vel, r, dur, 0.25, 0.22); t = tt(dur)
    return fades(lp(y, 2500) + 0.15 * vel * np.sin(TAU * f * t) * np.exp(-t / 0.35), 0.0005, 0.05)
def mute_tpt(f, d, vel=0.7, r=None, fall=0.0):  # harmon-muted trumpet / trombone
    y = brass(f, d, vel, r, "horn", scoop=-35, rel=0.06, fall=fall)
    return lp(peq(hp(y, 450, 2), 1700, 9, 1.6), 5000)
def rev_cymbal(r, d=1.2):
    c = cymbal(0.9, r, d + 0.3, 1.2)[: ns(d)]; c = c[::-1].copy(); u = np.linspace(0, 1, len(c)); c *= u ** 1.5
    return fades(c, 0.02, 0.004)

def knuckle_crack(r, size=1.0, pops=5, spread=0.055, body=1.0):
    """knuckle crack: a quick ragged burst of sharp cavitation pops (bony knocks) + a low joint 'pok' + crunch"""
    d = 0.45; n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    times = [0.0] + sorted(r.uniform(0.006, spread, pops - 1))
    for i, t0 in enumerate(times):
        L = ns(0.05); tl = np.arange(L) / SR; a = 1.0 if i == 0 else r.uniform(0.3, 0.75)
        c = hp(r.standard_normal(L), 1500, 2) * np.exp(-tl / r.uniform(0.0005, 0.0012))
        c += reson(r.standard_normal(L), r.uniform(1300, 3000), 7) * np.exp(-tl / 0.004) * 1.5
        c += np.sin(TAU * r.uniform(450, 800) * tl) * np.exp(-tl / 0.007) * 0.35
        k = ns(t0); y[k:k + L] += c * a
    y += np.sin(phase(np.geomspace(230, 85, n))) * np.exp(-t / 0.035) * 0.45 * body
    y[:ns(0.12)] += crackle(r, 0.12, 220, (2500, 9000), [(0, 1), (1, 0)], 0.35)
    y = np.tanh(1.8 * nrm(y)) / np.tanh(1.8)
    return fades(y * size, 0.0003, 0.05)
def cartoon_crack(r):
    """THE big hook crack: crunchy multi-pop + woody 'KRAK' body + sub thump"""
    n = ns(0.7); t = np.arange(n) / SR; y = np.zeros(n)
    c = knuckle_crack(r, 1.0, 7, 0.075); y[:len(c)] += c
    c2 = knuckle_crack(r, 0.6, 3, 0.02); k = ns(0.09); y[k:k + len(c2)] += c2[: n - k]
    y += modal(0.7, [(310, 0.6, 0.05), (720, 0.4, 0.03), (1450, 0.25, 0.015)], r)
    y += np.sin(phase(np.geomspace(140, 45, n))) * np.exp(-t / 0.09) * 0.7
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.08)
def bloop(f0=200, f1=700, d=0.22, g=0.5, tau=0.09, harm=0.12):
    """bubble 'bloop': fast upward glide, round sine, quick decay"""
    t = tt(d); u = np.clip(t / (d * 0.55), 0, 1)
    f = f0 * (f1 / f0) ** (u ** 0.55); ph = phase(f)
    env = (1 - np.exp(-t / 0.004)) * np.exp(-np.maximum(t - 0.03, 0) / tau)
    return fades((np.sin(ph) + harm * np.sin(2 * ph + 0.4)) * env * g, 0.002, 0.03)
def big_pop(r):
    """THE peak POP!: cork 'thoonk' + bright bubble burst + air blast + sub drop"""
    d = 1.1; n = ns(d); t = np.arange(n) / SR
    click = hp(r.standard_normal(n), 2000, 2) * np.exp(-t / 0.0009) * 1.2
    cork = np.sin(phase(np.geomspace(1300, 260, n) ** 1.0)) * np.exp(-t / 0.045) * (1 - np.exp(-t / 0.0005)) * 0.9
    burst = bp(r.standard_normal(n), 500, 4000, 2) * np.exp(-t / 0.012) * 0.8
    pling = np.sin(phase(1700 * (1 + 0.6 * (1 - np.exp(-t / 0.03))))) * np.exp(-t / 0.05) * 0.35
    sub = np.sin(phase(np.geomspace(95, 33, n))) * np.exp(-t / 0.17) * 1.0
    air = G.whoosh(d, r, 0.012, 3000, 400, width=1.1, tail=0.12, air=0.5) * 0.5
    y = click + cork + burst + pling + sub + air
    sp = bubbles_small(r, 0.6, 50) * 0.25; y[ns(0.04):ns(0.04) + len(sp)] += sp
    return fades(np.tanh(1.6 * nrm(y)) * 1.0, 0.0003, 0.1)
def bubbles_small(r, d, rate):
    return G.bubbles(d, r, rate, 900, 3500, (0.004, 0.015), np.exp(-tt(d) / (d / 3)), rise=(8, 20))
def coo(r, d=0.62, base=400):
    """baby coo 'ooh-oo' (child formants, warm, a little vibrato)"""
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.1, 0.3, 0.45, d], [base * 0.92, base * 1.18, base * 1.32, base * 1.15, base * 0.95]) * (1 + 0.025 * np.sin(TAU * 6 * t))
    amp = np.clip(t / 0.05, 0, 1) * np.clip((d - t) / 0.18, 0, 1) * (0.8 + 0.2 * np.sin(np.pi * np.clip(t / d, 0, 1)))
    y = G.vox(f0, G.vowel_track(n, [(0, "u"), (0.16, "o"), (0.38, "U"), (d, "u")]), amp, r, 1.8, tilt=1.25, breath=0.1, fmax=7000, jitter=0.01)
    return fades(lp(y, 6000), 0.005, 0.03)
def slide_whistle(r, pts, d):
    """slide whistle: pure tone with breath and vibrato along a pitch path [(t, Hz)]"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + 0.012 * np.sin(TAU * 6 * t))
    ph = phase(f); y = np.sin(ph) + 0.08 * np.sin(2 * ph + 0.3) + 0.03 * np.sin(3 * ph)
    y += bp(r.standard_normal(n), 1500, 7000, 1) * 0.04
    env = np.clip(t / 0.02, 0, 1) * np.clip((d - t) / 0.06, 0, 1)
    return fades(y * env, 0.003, 0.02)
def shhh(r, d=0.48):
    n = ns(d); t = np.arange(n) / SR; nz = r.standard_normal(n)
    y = peq(bp(nz, 1700, 7500, 2), 3200, 7, 1.2)
    env = np.clip(t / 0.05, 0, 1) * np.clip((d - t) / 0.16, 0, 1) * (1 + 0.15 * np.sin(TAU * 5 * t))
    return fades(y * env, 0.005, 0.03)
def stamp(r, g=1.0):
    """rubber stamp: wooden handle knock + rubber thud on the pad + paper slap"""
    y = thump(r, 170, 70, 1.0, 0.35, 0.05); w = woodblock(r, 520, 0.6, 0.15); y[:len(w)] += w
    fl = flap(r, 0.08, 0.7, 500, 4000); y[:len(fl)] += fl
    return fades(nrm(y) * g, 0.0005, 0.04)
def stick_snap(r):
    """cartoon bone snap: dry splintery crack + woody ring + a tiny high tink"""
    n = ns(0.3); t = np.arange(n) / SR
    y = crackle(r, 0.05, 900, (2000, 9000), [(0, 1), (1, 0.2)], 1.0)
    y = np.pad(y, (0, n - len(y)))
    y += hp(r.standard_normal(n), 1000) * np.exp(-t / 0.003) * 0.8
    y += modal(0.3, [(880, 0.6, 0.03), (1960, 0.4, 0.018), (3300, 0.25, 0.01)], r)
    return fades(nrm(y), 0.0003, 0.03)
def party_horn(r, d=0.55):
    """party blower: buzzy reed unrolling (pitch rises) with a raspy start"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [0, 0.08, 0.3, d], [330, 420, 455, 445]) * (1 + 0.01 * smooth_noise(n, r, 12))
    ph = phase(f); y = np.tanh(3.5 * np.sin(ph)) + 0.4 * np.tanh(2 * np.sin(2 * ph + 1))
    y = peq(bp(y, 350, 5000, 1), 1800, 6, 1.0)
    y += bp(r.standard_normal(n), 800, 5000, 1) * np.exp(-t / 0.05) * 0.4
    env = np.clip(t / 0.015, 0, 1) * np.clip((d - t) / 0.08, 0, 1) * (0.85 + 0.15 * np.sin(TAU * 9 * t))
    return fades(nrm(y) * env, 0.002, 0.03)
def yay(r, base=330):
    n = ns(0.42); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.08, 0.25, 0.42], [base, base * 1.35, base * 1.45, base * 1.1])
    amp = np.clip(t / 0.03, 0, 1) * np.clip((0.42 - t) / 0.12, 0, 1)
    y = G.vox(f0, G.vowel_track(n, [(0, "i"), (0.07, "ae"), (0.25, "ei"), (0.42, "i")]), amp, r, 1.7, tilt=1.1, breath=0.15, fmax=8000)
    return fades(y, 0.003, 0.02)
def yawn(r, d=1.0):
    n = ns(d); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.15, 0.4, 0.75, d], [300, 420, 450, 330, 250])
    amp = np.interp(t, [0, 0.1, 0.5, 0.8, d], [0, 0.7, 1.0, 0.6, 0])
    y = G.vox(f0, G.vowel_track(n, [(0, "a"), (0.3, "A"), (0.6, "o"), (d, "u")]), amp, r, 1.6, tilt=1.2, breath=0.5, fmax=6000)
    y += bp(r.standard_normal(n), 400, 3000, 1) * np.interp(t, [0, 0.08, 0.2, d], [0, 0.4, 0.1, 0]) * 0.5
    return fades(y, 0.01, 0.05)
def snore(r, d=1.0):
    """cute snore: snorty inhale + whistly exhale, a tiny snore-bubble plink"""
    n = ns(d); t = np.arange(n) / SR
    ina = bp(r.standard_normal(n), 250, 1600, 1) * (0.6 + 0.4 * np.sign(np.sin(TAU * 28 * t))) * np.interp(t, [0, 0.1, 0.4, 0.45, d], [0, 0.8, 0.9, 0, 0])
    ina = lp(ina, 1800)
    ex = np.sin(phase(np.interp(t, [0, 0.5, d], [1400, 1400, 900]))) * np.interp(t, [0, 0.5, 0.6, d - 0.05, d], [0, 0, 0.2, 0.05, 0])
    y = ina * 0.8 + ex
    b = bloop(700, 1500, 0.12, 0.3, 0.03); k = ns(0.47); y[k:k + len(b)] += b
    return fades(y, 0.01, 0.05)
def hmph(r):
    n = ns(0.38); t = np.arange(n) / SR
    f0 = np.interp(t, [0, 0.05, 0.38], [170, 185, 120])
    amp = np.clip(t / 0.02, 0, 1) * np.clip((0.3 - t) / 0.12, 0, 1)
    y = G.vox(f0, G.vowel_track(n, [(0, "U"), (0.38, "u")]), amp, r, 1.5, tilt=1.4, breath=0.2, fmax=4000)
    y = lp(y, 1600)
    nose = bp(r.standard_normal(n), 600, 3500, 1) * np.interp(t, [0, 0.22, 0.26, 0.38], [0, 0, 0.9, 0])
    return fades(y + nose * 0.8, 0.003, 0.03)
def tsk(r):
    n = ns(0.12); t = np.arange(n) / SR
    c = reson(r.standard_normal(n), 2600, 6) * np.exp(-t / 0.002) * 2 + hp(r.standard_normal(n), 3000) * np.exp(-t / 0.0006)
    s = hp(r.standard_normal(n), 4500, 2) * np.interp(t, [0, 0.01, 0.06, 0.1, 0.12], [0, 0, 0.5, 0, 0])
    return fades(c + s, 0.0003, 0.02)
def swish(r, d=0.16, g=1.0): return G.whoosh(d, r, d * 0.45, 800, 4500, width=0.7, tail=d * 0.3, air=0.3) * g
def ding(r, f, g=1.0, dur=1.6):
    """bright bell 'ding' (glock + bell partials)"""
    y = glock(f, 0.9, r, dur) + modal(dur, [(f * 2.0, 0.25, 0.6), (f * 3.01, 0.12, 0.3), (f * 0.5, 0.15, 0.7)], r)
    return fades(nrm(y) * g, 0.0005, 0.1)
def glass_tok(r):
    y = modal(0.25, [(2350, 1.0, 0.035), (5100, 0.5, 0.02), (1250, 0.5, 0.03), (7600, 0.2, 0.01)], r)
    t = tt(0.25); y += hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.0008) * 0.6
    y += thump(r, 260, 140, 0.4, 0.25, 0.02)
    return fades(nrm(y), 0.0003, 0.03)
def clap(r, g=1.0):
    L = ns(0.06); tl = np.arange(L) / SR
    c = reson(r.standard_normal(L), r.uniform(1000, 1600), 1.4) * np.exp(-tl / 0.007) + reson(r.standard_normal(L), 550, 4) * np.exp(-tl / 0.012) * 0.4
    return fades(c * g, 0.0003, 0.01)
def laugh(r, base, scale=1.0, n_ha=6, rate=5.2, vowel="a", fall=0.72, breath=0.35, slow=0.06, d_tail=0.25):
    ts = [0.0]
    for i in range(1, n_ha): ts.append(ts[-1] + (1 / rate) * (1 + slow * i) * r.uniform(0.92, 1.08))
    d = ts[-1] + 1 / rate + d_tail; n = ns(d); t = np.arange(n) / SR
    fpts, apts, hpts = [], [(0, 0.0)], [(0, 0.0)]
    for i, t0 in enumerate(ts):
        L = (1 / rate) * (1 + slow * i); fi = base * np.interp(i, [0, n_ha - 1], [1.35, fall]) * r.uniform(0.95, 1.05)
        fpts += [(t0 + 0.03, fi * 1.04), (t0 + L * 0.7, fi * 0.93)]
        a = 1.0 if i < n_ha - 1 else 0.8
        apts += [(t0 + 0.025, 0.0), (t0 + 0.045, a), (t0 + L * 0.55, a * 0.75), (t0 + L * 0.8, 0.0)]
        hpts += [(t0, 0.0), (t0 + 0.012, 1.0), (t0 + 0.04, 0.3), (t0 + 0.06, 0.0)]
    apts += [(d, 0.0)]; hpts += [(d, 0.0)]
    f0 = np.interp(t, [p[0] for p in fpts], [p[1] for p in fpts])
    amp = np.interp(t, [p[0] for p in apts], [p[1] for p in apts]) * np.interp(t, [0, d], [1, 0.7])
    hh = np.interp(t, [p[0] for p in hpts], [p[1] for p in hpts])
    y = G.vox(f0, G.vowel_track(n, [(0, vowel), (d, vowel)]), amp, r, scale, tilt=1.05, breath=breath, fmax=6000, jitter=0.03)
    y += bp(r.standard_normal(n), 700, 4500, 1) * hh * 0.7
    return fades(y, 0.003, 0.05)

# ======================= MUSIC =======================
# A) HOOK: sneaky pizzicato tiptoe in F (cut time, quarter 0.3 s), 2 bars from the thought panel to the dive
TA0, QA = T_PANEL, (T_DIVE0 - T_PANEL) / 8; EA = QA / 2
gA = bus()
BASS_A = [(0, 41), (2, 36), (4, 46), (6, 36)]
CH_A = [(1, [65, 69, 72]), (3, [64, 67, 70]), (5, [65, 70, 74]), (7, [64, 67, 70])]
MEL_A = [(0, 72), (1, 69), (2, 72), (3, 77), (4, 76), (6, 74), (7, 72), (8, 70), (9, 74), (10, 77), (11, 82), (12, 81), (13, 79), (14, 77), (15, 76)]
for q, m in BASS_A: M(ubass(m2f(m), 0.8, r_(), 0.5), TA0 + q * QA, 0.5, 0, gA)
for q, ch in CH_A:
    for i, m in enumerate(ch): M(pluck(m2f(m), 0.4, r_(), 0.2, 0.6), TA0 + q * QA + 0.004 * i, 0.12, -0.3 + 0.3 * i, gA)
for k, m in MEL_A:
    M(pluck(m2f(m), 0.5, r_(), 0.22, 0.75), TA0 + k * EA + (0.05 * EA if k % 2 else 0), 0.2, 0.25, gA)
    if k % 4 == 3: M(glock(m2f(m + 12), 0.4, r_(), 0.6), TA0 + k * EA, 0.06, 0.3, gA)
for q in range(8): M(woodblock(r_(), 1500 if q % 2 == 0 else 1150, 0.4, 0.08), TA0 + q * QA, 0.1, -0.4 if q % 2 else 0.4, gA)
M(brass(m2f(41), QA * 1.6, 0.4, r_(), "soft", scoop=-30, rel=0.1), TA0, 0.12, -0.2, gA)
M(brass(m2f(46), QA * 1.6, 0.4, r_(), "soft", scoop=-30, rel=0.1), TA0 + 4 * QA, 0.12, -0.2, gA)
mus += gA * mask([(TA0 - 0.02, T_DIVE0 + 0.5)], 0.02)[None, :]
# "born": glock twinkle; dive: glock + harp gliss DOWN into the lens
M(glock(m2f(88), 0.5, r_(), 0.8), T_EYES, 0.1, 0.2); M(glock(m2f(93), 0.4, r_(), 0.8), T_EYES + 0.07, 0.08, 0.25)
for i, m in enumerate([96, 93, 89, 86, 84, 81, 77, 74, 72, 69]): M(glock(m2f(m), 0.45, r_(), 0.6), T_DIVE0 + 0.05 + i * 0.065, 0.09, 0.4 - 0.08 * i)
for i, m in enumerate([86, 82, 79, 77, 74, 70, 67, 65, 62, 58, 55]): M(harp(m2f(m), 0.5, r_(), 1.2), T_DIVE0 + 0.08 + i * 0.06, 0.12, -0.3)

# B) SPA: lazy harp waltz in Bb (3/4, beat 0.42 s); bar 2 = "Pull" (6.99 s)
TB0, QB = T_SPA, 0.42; EB = QB / 2
gB = bus()
ARP_B = [(46, [58, 62, 65, 69, 70, 74], [58, 62, 65, 69]), (39, [55, 58, 62, 63, 67, 70], [55, 58, 63, 67])]
for bi, (bs, arp, pd) in enumerate(ARP_B):
    tb = TB0 + bi * 3 * QB
    M(ubass(m2f(bs), 0.6, r_(), 1.0), tb, 0.45, 0, gB)
    for k, m in enumerate(arp): M(harp(m2f(m), 0.55, r_(), 1.6), tb + k * EB, 0.2, -0.35 + 0.12 * k, gB)
    M(pad([m2f(m) for m in pd], 3 * QB, 0.3, r_(), att=0.4 if bi == 0 else 0.2, rel=0.4, warm=1200, detune=6), tb, 0.35, 0, gB)
    for k, m in [(0, 77), (2, 74)] if bi == 0 else [(0, 75), (1, 74), (2, 70)]:
        M(vibes(m2f(m), 0.5, r_(), 1.4, trem=4.0, trem_depth=0.3), tb + k * QB, 0.16, 0.3, gB)
mus += gB * mask([(TB0 - 0.02, TB0 + 6 * QB + 0.25)], 0.08)[None, :]
# PULL: chromatic pizz climb (8ths) + tremolo pad + timp heartbeat, until the pressure DROP
TP0 = TB0 + 6 * QB; gP = bus(); nP = int(round((T_DROP - TP0) / EB))
for i in range(nP):
    M(ubass(m2f(43 + i), 0.55 + 0.35 * i / nP, r_(), 0.35), TP0 + i * EB, 0.5, 0, gP)
    M(pluck(m2f(74 + (i % 2)), 0.35, r_(), 0.15, 0.7), TP0 + i * EB + EB / 2, 0.08 + 0.08 * i / nP, 0.3, gP)
for i in range(int((T_DROP - TP0) / QB) + 1):
    M(timpani(m2f(43), 0.3 + 0.4 * i / 5, r_(), 0.6), TP0 + i * QB, 0.22, 0, gP)
trem = lambda t: 1 - 0.55 * (0.5 + 0.5 * np.sin(TAU * 9 * t))
half = (T_DROP - TP0) / 2
M(pad([m2f(m) for m in (55, 58, 62)], half, 0.3, r_(), att=0.15, rel=0.1, warm=1600, detune=5, trem=trem), TP0, 0.4, 0, gP)
M(pad([m2f(m) for m in (55, 59, 63, 67)], half, 0.32, r_(), att=0.05, rel=0.05, warm=2000, detune=5, trem=trem), TP0 + half, 0.42, 0, gP)
mus += gP * mask([(TP0 - 0.02, T_DROP + 0.01)], 0.01)[None, :]
# DROP: the band deflates (timp + tuba falling a fifth); then a held hush
M(timpani(m2f(43), 0.8, r_(), 1.2), T_DROP, 0.3); M(brass(m2f(43), 0.5, 0.6, r_(), "tuba", scoop=-10, rel=0.15, fall=-7), T_DROP, 0.3, 0)
M(pad([m2f(m) for m in (70, 77, 82)], T_BIRTH - T_DROP1, 0.25, r_(), att=0.6, rel=0.3, warm=3000, detune=8), T_DROP1, 0.3)
for tq, m in [(9.6, 82), (9.95, 86), (10.3, 89)]: M(harp(m2f(m), 0.4, r_(), 1.2), tq, 0.08, 0.4)
for i, m in enumerate([77, 81, 84]): M(vibes(m2f(m), 0.45, r_(), 1.0), T_BIRTH - 0.39 + i * 0.13, 0.12, 0.2)
# BIRTH: music-box sparkle + warm Bb add9 glow, a lullaby blink phrase on the coo; fades before the hush
gBi = bus()
for i, m in enumerate([70, 74, 77, 82, 86, 89, 94, 89, 86]): M(musicbox(m2f(m), 0.6, r_(), 1.4), T_BIRTH + i * 0.11, 0.2, -0.3 + 0.07 * i, gBi)
M(glock(m2f(98), 0.5, r_(), 1.2), T_BIRTH, 0.08, 0.3, gBi)
M(pad([m2f(m) for m in (58, 65, 70, 72, 74)], T_HUSH - T_BIRTH - 0.1, 0.3, r_(), att=0.25, rel=0.3, warm=2500, detune=8), T_BIRTH, 0.5, 0, gBi)
M(harp(m2f(46), 0.6, r_(), 1.6), T_BIRTH, 0.3, 0, gBi)
for i, m in enumerate([82, 81, 77, 74]): M(musicbox(m2f(m), 0.5, r_(), 1.2), T_COO + 0.25 + i * 0.2, 0.14, 0.2, gBi)
mus += gBi * mask([(T_BIRTH - 0.02, T_HUSH + 0.05)], 0.12)[None, :]
# inhale into the cut: reverse cymbal + rising "suck"
d_in = T_PEAK - T_HUSH; t = tt(d_in); u = t / d_in
M(rev_cymbal(r_(), d_in), T_HUSH, 0.2, 0.0)
M(fades(np.sin(phase(np.geomspace(250, 1400, len(t)))) * u ** 2.2 * 0.12, 0.03, 0.002), T_HUSH, 1.0)

# C) REFILL: party stab on the banner, then a sleepy music-box lullaby in Eb (3/4, ritardando)
for i, m in enumerate([58, 62, 65, 70]): M(brass(m2f(m), 0.22, 0.9, r_(), "stab", scoop=-20, rel=0.08), T_BANNER + 0.003 * i, 0.07, -0.35 + 0.23 * i)
M(brass(m2f(34), 0.25, 0.9, r_(), "tuba", scoop=-12, rel=0.08), T_BANNER, 0.25)
M(cymbal(0.5, r_(), 1.2, 1.0), T_BANNER, 0.12, 0.3); M(snare(0.5, r_(), 0.2), T_BANNER - 0.025, 0.15); M(snare(0.8, r_(), 0.3), T_BANNER, 0.2)
for i, m in enumerate([82, 86, 89, 94]): M(glock(m2f(m), 0.5, r_(), 0.7), T_BANNER + 0.1 + i * 0.06, 0.07, 0.3)
TC0, QC = at_end("crack") + 0.12, 0.42
beats_C = [TC0]
for k in range(1, 8): beats_C.append(beats_C[-1] + QC * (1 + 0.08 * (k - 1)))
gC = bus()
MEL_C = [(0, 79), (1, 82), (2, 87), (3, 86), (4, 82), (5, 79), (6, 75)]
for k, m in MEL_C: M(musicbox(m2f(m), 0.6, r_(), 2.0 if k == 6 else 1.2), beats_C[k], 0.28, 0.15, gC)
for k, bs, ch in [(0, 39, [63, 67, 70]), (3, 46, [62, 65, 68]), (6, 39, [63, 67, 70])]:
    M(brass(m2f(bs), (beats_C[min(k + 3, 7)] - beats_C[k]) * 0.85, 0.4, r_(), "soft", scoop=-30, rel=0.2), beats_C[k], 0.2, -0.15, gC)
    for j in (1, 2):
        if k + j < 8:
            for i, m in enumerate(ch): M(vibes(m2f(m), 0.3, r_(), 0.9, trem=3.5, trem_depth=0.3), beats_C[k + j] + 0.005 * i, 0.04, -0.2 + 0.2 * i, gC)
M(pad([m2f(m) for m in (63, 67, 70, 75)], 1.2, 0.2, r_(), att=0.4, rel=0.4, warm=1400, detune=6), beats_C[6], 0.3, 0, gC)
mus += gC * (mask([(TC0 - 0.02, T_STUDY - 0.1)], 0.3) * np.interp(np.arange(N) / SR, [0, T_PORT0, T_STUDY, DUR], [1, 1, 0.3, 0.3]))[None, :]
# portal into the dial: glock gliss up -> the timer DING resolves it
T_TDING = (at_end("again") + at("now")) / 2 - 0.05
for i, m in enumerate([75, 79, 82, 87, 91, 94]): M(glock(m2f(m), 0.4, r_(), 0.6), T_TDING - 0.42 + i * 0.065, 0.08, -0.3 + 0.1 * i)

# D) THE TURN: noir sting on "Now" (D minor) -> sneaky swing walk
TS = T_TURN - 0.02
M(ubass(m2f(38), 1.0, r_(), 1.6), TS, 0.45, 0); M(ubass(m2f(26), 0.8, r_(), 1.6), TS, 0.3, 0)
M(mute_tpt(m2f(69), 0.28, 0.65, r_()), TS + 0.02, 0.5, -0.25); M(mute_tpt(m2f(70), 0.6, 0.6, r_(), fall=-1), TS + 0.32, 0.5, -0.25)
for i, m in enumerate([62, 65, 69, 76]): M(vibes(m2f(m), 0.5, r_(), 1.6, trem=5.5, trem_depth=0.45), TS + 0.004 * i, 0.13, 0.3)
for i in range(14): M(timpani(m2f(38), 0.35 * (1 - i / 14) + 0.05, r_(), 0.5), TS + i / 20, 0.18)
TD0 = at_end("part") + 0.02; QD = (T_CAL0 - TD0) / 10
gD = bus()
WALK = [38, 41, 45, 44, 43, 46, 45, 49, 50, 45]
for k, m in enumerate(WALK):
    tq = TD0 + k * QD
    M(ubass(m2f(m), 0.75 if k % 2 == 0 else 0.6, r_(), QD * 1.1), tq, 0.55, 0, gD)
    M(brush(0.55, r_(), QD * 0.9, swish=True), tq, 0.18, 0.3, gD)
    if k % 2 == 1: M(brush(0.8, r_(), 0.2), tq, 0.25, -0.2, gD)
    M(hat(r_(), 0.3, 0.06, 0.02), tq, 0.15, 0.4, gD); M(hat(r_(), 0.2, 0.05, 0.012), tq + QD * 2 / 3, 0.12, 0.4, gD)
for k, ch in [(0, [65, 69, 72, 76]), (4, [65, 70, 74]), (6, [67, 73, 76]), (8, [65, 69, 74])]:
    for i, m in enumerate(ch): M(vibes(m2f(m), 0.35, r_(), 1.4, trem=5.0, trem_depth=0.35), TD0 + k * QD + 0.004 * i, 0.08, 0.25, gD)
# sly muted-trumpet licks in the narration gaps ("that..." pause, after "himself.")
for tq, m, dd in [(at_end("that", 1) + 0.03, 69, 0.12), (at_end("that", 1) + 0.2, 72, 0.12), (at_end("that", 1) + 0.37, 73, 0.12), (at_end("that", 1) + 0.5, 74, 0.28)]:
    M(mute_tpt(m2f(m), dd, 0.6, r_()), tq, 0.4, -0.25, gD)
for tq, m, dd in [(at_end("himself") + 0.04, 77, 0.12), (at_end("himself") + 0.2, 76, 0.12), (at_end("himself") + 0.36, 74, 0.25)]:
    M(mute_tpt(m2f(m), dd, 0.55, r_()), tq, 0.35, -0.25, gD)
mus += gD * mask([(TD0 - 0.02, T_CAL0 + 0.25)], 0.05)[None, :]

# E) MONTAGE: time-lapse oom-pah in F (2/4, beat 0.4 s) -> button stop after "left hand."
TE0, QE = T_CAL0, 0.4; EE = QE / 2
gE = bus()
BASS_E = [41, 48, 36, 43, 41, 48, 46, 43]
CH_E = [[65, 69, 72], [65, 69, 72], [64, 67, 70], [64, 67, 70], [65, 69, 72], [65, 69, 72], [65, 70, 74], [64, 67, 70]]
for k in range(8):
    tq = TE0 + k * QE
    M(brass(m2f(BASS_E[k]), QE * 0.45, 0.8, r_(), "tuba", scoop=-15, rel=0.05), tq, 0.4, 0, gE)
    for i, m in enumerate(CH_E[k]): M(brass(m2f(m), EE * 0.45, 0.6, r_(), "stab", scoop=-8, rel=0.03), tq + EE + 0.003 * i, 0.07, -0.35 + 0.35 * i, gE)
    M(bassdrum(r_(), 0.7), tq, 0.35, 0, gE); M(snare(0.35, r_(), 0.15), tq + EE, 0.15, 0.15, gE)
MEL_E = [(0, 72), (1, 77), (2, 81), (3, 84), (4, 82), (5, 81), (6, 79), (7, 76), (8, 77), (9, 79), (10, 81), (11, 77), (12, 74), (13, 77), (14, 82), (15, 79)]
for k, m in MEL_E:
    M(fife(m2f(m), EE * 0.6, 0.6, r_()), TE0 + k * EE, 0.09, -0.15, gE); M(glock(m2f(m + 12), 0.45, r_(), 0.5), TE0 + k * EE, 0.06, 0.2, gE)
for i, m in enumerate([65, 69, 72, 77, 81, 84, 89]): M(harp(m2f(m), 0.5, r_(), 1.0), TE0 - 0.25 + i * 0.035, 0.12, -0.3 + 0.1 * i, gE)
M(cymbal(0.4, r_(), 1.0, 1.0), TE0, 0.1, -0.3, gE)
T_BTN = TE0 + 8 * QE
for i, m in enumerate([65, 69, 72, 77]): M(brass(m2f(m), 0.14, 0.85, r_(), "stab", scoop=-12, rel=0.06), T_BTN + 0.003 * i, 0.1, -0.3 + 0.2 * i, gE)
M(brass(m2f(29), 0.16, 0.85, r_(), "tuba", scoop=-12, rel=0.06), T_BTN, 0.4, 0, gE); M(glock(m2f(89), 0.5, r_(), 0.8), T_BTN, 0.08, 0.2, gE)
M(cymbal(0.5, r_(), 0.3, 1.0), T_BTN, 0.1, 0.3, gE); M(bassdrum(r_(), 0.8), T_BTN, 0.35, 0, gE)
mus += gE * mask([(TE0 - 0.3, T_BTN + 0.45)], 0.03)[None, :]
# F) SULK: sad muted trombone wah-wah after "hmph"
M(mute_tpt(m2f(57), 0.16, 0.6, r_()), T_HMPH + 0.1, 0.45, -0.3)
M(mute_tpt(m2f(56), 0.3, 0.55, r_(), fall=-1.5), T_HMPH + 0.3, 0.45, -0.3)
# G) "The result?": suspense roll + dark pad (stops dead for check 1)
TG0 = T_LIGHT + 0.05
gG = bus()
for i, tr in enumerate(np.arange(TG0, T_CHK1 - 0.04, 1 / 22)):
    M(snare(0.06 + 0.42 * (i / ((T_CHK1 - TG0) * 22)) ** 1.6, r_(), 0.12), tr, 0.2, 0.05, gG)
for i, tr in enumerate(np.arange(TG0, T_CHK1 - 0.05, 1 / 14)): M(timpani(m2f(38), 0.15 + 0.2 * i / ((T_CHK1 - TG0) * 14), r_(), 0.4), tr, 0.12, 0, gG)
M(pad([m2f(m) for m in (50, 57, 63)], T_CHK1 - TG0, 0.3, r_(), att=0.5, rel=0.03, warm=700, detune=6), TG0, 0.4, 0, gG)
mus += gG * mask([(TG0, T_CHK1 - 0.01)], 0.01)[None, :]
# H) CHECKS: C major stab, then D major (a step up), bouncy pizz in between, gliss into the glow
QH = (T_CHK2 - T_CHK1) / 2
for tq, ch, bs, gl in [(T_CHK1, [60, 64, 67, 72], 36, 84), (T_CHK2, [62, 66, 69, 74], 38, 86)]:
    for i, m in enumerate(ch): M(brass(m2f(m), 0.2, 0.85, r_(), "stab", scoop=-15, rel=0.1), tq + 0.003 * i, 0.1, -0.3 + 0.2 * i)
    M(brass(m2f(bs), 0.22, 0.85, r_(), "tuba", scoop=-12, rel=0.08), tq, 0.35); M(cymbal(0.35, r_(), 1.0, 1.1), tq, 0.08, 0.3)
    M(glock(m2f(gl + 12), 0.5, r_(), 0.8), tq, 0.06, 0.2)
for k, m in [(0.5, 43), (1, 36), (1.5, 43), (2.5, 45), (3, 38)]: M(ubass(m2f(m), 0.7, r_(), 0.4), T_CHK1 + k * QH, 0.45)
for k, m in [(0.5, 76), (0.75, 79), (1, 84), (1.25, 79), (1.5, 76), (1.75, 79), (2.5, 78), (2.75, 81)]: M(pluck(m2f(m), 0.5, r_(), 0.25, 0.7), T_CHK1 + k * QH, 0.16, 0.25)
for k in (0.5, 1, 1.5, 2.5): M(woodblock(r_(), 1500, 0.4, 0.08), T_CHK1 + k * QH, 0.1, -0.3)
for i, m in enumerate([74, 78, 81, 86, 90, 93, 98]): M(glock(m2f(m), 0.4, r_(), 0.8), T_PORT2 + i * 0.06, 0.08, -0.4 + 0.12 * i)
for i, m in enumerate([62, 66, 69, 74, 78, 81, 86, 90]): M(harp(m2f(m), 0.5, r_(), 1.2), T_PORT2 + 0.02 + i * 0.05, 0.12, 0.3)
M(pad([m2f(m) for m in (74, 81, 86)], 0.5, 0.2, r_(), att=0.3, rel=0.3, warm=3000, detune=12), T_PORT2, 0.35)

# I) PRIZE: D major march (2/4) under the applause -> fanfare on "Ig" -> stop for BEAN's POP -> button
QI = (T_RAISE - (T_STAGE + 0.2)) / 4; TI0 = T_RAISE - 4 * QI; EI = QI / 2
gI = bus()
for k, (bs, ch) in enumerate([(38, [62, 66, 69]), (45, [62, 66, 69]), (33, [61, 64, 67]), (40, [61, 64, 67])]):
    tq = TI0 + k * QI
    M(brass(m2f(bs), QI * 0.45, 0.85, r_(), "tuba", scoop=-15, rel=0.05), tq, 0.45, 0, gI)
    for i, m in enumerate(ch): M(brass(m2f(m), EI * 0.45, 0.6, r_(), "stab", scoop=-8, rel=0.03), tq + EI + 0.003 * i, 0.08, -0.35 + 0.35 * i, gI)
    M(bassdrum(r_(), 0.8 if k % 2 == 0 else 0.6), tq, 0.4, 0, gI)
    for j in range(2): M(snare(0.5 if j == 1 else 0.3, r_(), 0.18), tq + j * EI, 0.18, 0.15, gI)
M(cymbal(0.5, r_(), 1.2, 1.0), TI0, 0.12, -0.3, gI)
for k, m in enumerate([74, 78, 81, 86, 85, 81, 76, 79]):
    M(fife(m2f(m), EI * 0.6, 0.6, r_()), TI0 + k * EI, 0.09, -0.15, gI); M(glock(m2f(m + 12), 0.45, r_(), 0.6), TI0 + k * EI, 0.06, 0.2, gI)
# fanfare: trumpet triplet pickups on "Ig", a D held under "Nobel", the big D major chord as the word ends
for i, tq in enumerate([T_RAISE, T_RAISE + 0.1, T_RAISE + 0.2]): M(brass(m2f(69), 0.07, 0.8, r_(), "horn", scoop=-10, rel=0.03), tq, 0.2, -0.2, gI)
M(brass(m2f(74), 0.32, 0.75, r_(), "horn", scoop=-15, rel=0.06), T_RAISE + 0.3, 0.2, -0.2, gI)
M(snare(0.4, r_(), 0.15), T_RAISE, 0.12, 0, gI)
T_FAN = at_end("nobel") + 0.02; T_CHOKE = T_TAG - 0.03
for i, m in enumerate([62, 66, 69, 74, 78, 81]): M(brass(m2f(m), T_CHOKE - T_FAN - 0.04, 0.95, r_(), "horn" if m > 70 else "stab", scoop=-18, rel=0.03), T_FAN + 0.003 * i, 0.13, -0.4 + 0.16 * i, gI)
M(brass(m2f(38), T_CHOKE - T_FAN - 0.04, 0.9, r_(), "tuba", scoop=-12, rel=0.03), T_FAN, 0.45, 0, gI); M(timpani(m2f(38), 0.9, r_(), 1.0), T_FAN, 0.3, 0, gI)
M(cymbal(0.8, r_(), 1.5, 1.2), T_FAN, 0.16, 0.2, gI); M(bassdrum(r_(), 1.0), T_FAN, 0.45, 0, gI)
for i, m in enumerate([86, 90, 93, 98]): M(glock(m2f(m), 0.5, r_(), 0.6), T_FAN + i * 0.035, 0.07, 0.3, gI)
mus += gI * mask([(TI0 - 0.05, T_CHOKE)], 0.012)[None, :]  # stop-time: band chokes just before BEAN's POP
# thumbs-up button: soft D major + glock + pizz, rings to the end
for i, m in enumerate([62, 66, 69, 74]): M(brass(m2f(m), 0.25, 0.5, r_(), "soft", scoop=-20, rel=0.4), T_THUMB + 0.05 + 0.004 * i, 0.09, -0.3 + 0.2 * i)
M(ubass(m2f(38), 0.8, r_(), 0.9), T_THUMB + 0.05, 0.5); M(glock(m2f(98), 0.5, r_(), 1.0), T_THUMB + 0.05, 0.08, 0.3)
M(vibes(m2f(86), 0.5, r_(), 1.0), T_THUMB + 0.05, 0.12, 0.2); M(cymbal(0.3, r_(), 0.9, 1.2), T_THUMB + 0.05, 0.06, 0.3)

LIBIR = make_ir(1.1, 41, hf=1.3)
mus = mus + 0.13 * convolve_st(mus, LIBIR)
# the ONE hard cut: music fully out for the POP and its hold (ramps, no clicks)
cutm = 1 - mask([(T_PEAK - 0.006, T_PEAKEND - 0.2)], 0.006) * np.interp(np.arange(N) / SR, [0, T_PEAKEND - 0.4, T_PEAKEND, DUR], [1, 1, 0, 0])
mus *= cutm[None, :]
mus = fades(mus, 0.002, 0.3)

# ======================= HIT BUS (the big physical gags) =======================
cr = cartoon_crack(r_()); H(widen(cr, r_(), 6, 0.4), T_CRACK, 1.15, 0, "THE CRACK: big crunchy knuckle crack")
H(big_pop(r_()), T_PEAK, 1.25, 0, "THE PEAK: hard cut, HUGE cartoon POP!")
H(knuckle_crack(r_(), 1.0, 4, 0.045), T_DOCCRACK, 0.55, 0.2, "doctor's left-hand CRACK")
H(knuckle_crack(r_(), 1.0, 6, 0.06), T_TAG, 0.8, 0.25, "BEAN's front-row knuckle POP (callback)")
H(bloop(260, 900, 0.2, 0.5, 0.05), T_TAG + 0.015, 0.35, 0.25)
hit = hit + 0.22 * convolve_st(hit, make_ir(0.9, 66, hf=1.2, early=[(0.015, 0.3, -0.5), (0.03, 0.25, 0.5)]))
hc = 0.35 * np.abs(hit).max(); hit = hc * np.tanh(hit / hc)

# ======================= SFX =======================
# hook: finger interlace + arm stretch (cloth creak, tiny knuckle creaks)
S(G.whoosh(0.5, r_(), 0.3, 500, 2500, width=0.7, tail=0.15, air=0.2), F(2), 0.18, 0, "finger interlace + arm stretch (cloth, creaks)")
S(G.creak(0.35, r_(), 60, 110, G.WOOD, rough=0.2, scale=2.5), F(8), 0.22, 0.1)
for tq in (F(12), F(17), F(21)): S(crackle(r_(), 0.03, 400, (2500, 7000), None, 0.6), tq, 0.25, 0.1)
for i in range(4): S(page(r_(), 0.5), T_RUSTLE + i * 0.05 + 0.02 * i * i, 0.14, -0.5 + 0.3 * i, "page rustle (readers look up)" if i == 0 else None)
S(shhh(r_(), 0.45), T_SHH, 0.16, -0.45, "librarian SHHH!")
S(flap(r_(), 0.12, 0.8), T_PANEL, 0.4, 0.3, "thought panel pops open (card flap)"); S(bloop(500, 900, 0.1, 0.4, 0.03), T_PANEL, 0.2, 0.3)
S(stick_snap(r_()), T_SNAP, 0.5, 0.3, "cartoon bone SNAP")
S(stamp(r_(), 1.0), T_STAMP, 0.55, 0.3, "red X STAMP (rubber-stamp thunk)")
S(G.whoosh(0.32, r_(), 0.28, 500, 4000, tail=0.06, air=0.3), T_LENS - 0.28, 0.3, -0.1, "magnifier lens opens (whoosh + glass ding)")
S(ding(r_(), m2f(93), 1.0, 1.4), T_LENS, 0.12, -0.1)
S(blip(1700, 2700, 0.08, 0.3, harm=0.2), T_EYES, 0.35, 0.1, "baby bubble opens its eyes (tiny squeak)")
S(G.whoosh(T_SPA - T_DIVE0 + 0.25, r_(), 0.7, 200, 3800, width=0.9, tail=0.2, air=0.35), T_DIVE0, 0.6, 0, "dive whoosh into the lens")
S(blip(1300, 220, 0.7, 0.08, harm=0.3), T_DIVE0 + 0.05, 0.4)
# spa
S(squeak(r_(), 1400, 750, 0.38, 0.5, wob=40), T_SKID, 0.4, -0.4, "duck SKID (rubber squeak)")
S(squeak(r_(), 1600, 1900, 0.1, 0.4), T_SKID + 0.42, 0.2, 0.3)
S(G.creak(0.8, r_(), 35, 70, G.TIMBER, rough=0.2, scale=1.4), T_PULL0 - 0.05, 0.28, -0.35, "tendon ropes taut (rope creak, ratchet), stone slide")
S(G.creak(0.6, r_(), 45, 90, G.TIMBER, rough=0.2, scale=1.6), T_PULL0 + 0.45, 0.24, 0.35)
for i in range(10): S(woodblock(r_(), 2100 + 60 * i, 0.4, 0.04) + 0, T_PULL0 + 0.05 + i * 0.065, 0.1, -0.2)
d_sl = T_PULL1 - T_PULL0 + 0.3; t = tt(d_sl)
stone = lp(colored(len(t), r_(), 1.8), 320) * (0.6 + 0.4 * np.abs(smooth_noise(len(t), r_(), 25))) * np.sin(np.pi * t / d_sl) ** 0.8
S(fades(stone, 0.05, 0.1), T_PULL0 + 0.1, 0.35, 0)
# pressure-gauge whine -> needle plunge (slide whistle) -> whistle falls (tink)
d_w = T_DROP - T_WHINE + 0.05; t = tt(d_w)
wh = np.sin(phase(np.geomspace(1500, 2300, len(t)) * (1 + 0.006 * np.sin(TAU * 14 * t)))) * (t / d_w) ** 1.2
S(fades(wh * 0.25, 0.05, 0.02), T_WHINE, 0.5, -0.4, "pressure-gauge whine")
d_d = T_DROP1 - T_DROP + 0.25
S(slide_whistle(r_(), [(0, 2300), (0.05, 2200), (d_d - 0.3, 330), (d_d - 0.2, 380), (d_d - 0.1, 320), (d_d, 340)], d_d), T_DROP, 0.35, -0.4, "pressure DROP: needle plunge slide whistle")
S(G.clink(r_(), 3200, 0.2), T_TINK, 0.35, -0.5, "whistle falls (tink)"); S(G.clink(r_(), 3500, 0.12), T_TINK + 0.12, 0.18, -0.5)
# birth
d_sh = 0.55; t = tt(d_sh)
S(G.whoosh(d_sh, r_(), d_sh - 0.02, 2500, 9000, width=0.6, tail=0.05, air=0.6) * 0.6, T_BIRTH - d_sh + 0.02, 0.4, 0, "BUBBLE BIRTH: shimmer rise + bloop")
for i, m in enumerate([86, 89, 93, 96, 98, 101]): S(glock(m2f(m), 0.35, r_(), 0.5), T_BIRTH - 0.45 + i * 0.075, 0.05, -0.3 + 0.12 * i)
S(bloop(170, 620, 0.3, 0.8, 0.12), T_BIRTH, 0.55, 0); S(bubbles_small(r_(), 0.5, 30), T_BIRTH + 0.06, 0.12, 0.2)
S(coo(r_(), 0.62, 410), T_COO, 0.13, 0.05, "baby coo")
# peak: book flutter
for i, tf in enumerate(np.sort(T_PEAK + 0.03 + R.exponential(0.25, 22).cumsum() * 0.12)):
    if tf < T_PEAKEND: S(page(r_(), 0.5), tf, 0.25 * (1 - 0.6 * (tf - T_PEAK) / (T_PEAKEND - T_PEAK)), float(R.uniform(-0.8, 0.8)), "book flutter" if i == 0 else None)
S(G.whoosh(0.6, r_(), 0.08, 1500, 6000, width=0.8, tail=0.25, air=0.5), T_PEAK + 0.02, 0.2)
S(bloop(950, 230, 0.28, 0.5, 0.12), T_RBLOOP, 0.3, 0, "pop dissolve (reverse bloop)")
# refill
S(G.whoosh(0.35, r_(), 0.2, 600, 5000, tail=0.1, air=0.4), T_BANNER - 0.15, 0.25, 0.2, "banner unfurl: party horn + tiny yay + confetti")
S(party_horn(r_()), T_BANNER, 0.22, 0.35)
S(yay(r_(), 360), T_BANNER + 0.12, 0.13, -0.3); S(yay(r_(), 420), T_BANNER + 0.2, 0.1, 0.4)
S(crackle(r_(), 1.4, 40, (3000, 9000), [(0, 1), (1, 0)], 0.25), T_BANNER + 0.05, 0.25)
for i in range(4): S(clap(r_(), 1.0), T_BANNER + 0.55 + i * 0.17, 0.25, -0.55)
S(G.creak(0.45, r_(), 40, 75, G.TIMBER, rough=0.2, scale=1.5), T_SIGN, 0.22, 0, "CLOSED sign swings in (rope creak, wood knock)")
S(woodblock(r_(), 620, 0.9, 0.12), T_SIGN + 0.42, 0.35); S(woodblock(r_(), 600, 0.7, 0.12), T_SIGN + 0.56, 0.2)
for i in range(16): S(tick(r_(), 3200 + 300 * (i % 3), 0.0015, 1.0), T_WIND + i * 0.03, 0.2, 0.1, "kitchen-timer ratchet" if i == 0 else None)
T_TICKEND = T_TDING - 0.12
for i, tq in enumerate(np.arange(T_TICK0, T_TICKEND, 0.2)): S(tick(r_(), 3600 if i % 2 == 0 else 3100, 0.0012, 1.0), tq, 0.12, 0.1, "timer ticking" if i == 0 else None)
S(ding(r_(), m2f(94), 1.0, 1.8), T_TDING, 0.18, 0.05, "timer DING")
S(yawn(r_(), 1.0), T_YAWN, 0.16, 0.2, "bubble YAWN")
S(snore(r_(), 1.0), T_SNORE, 0.15, 0.2, "snore bubbles"); S(snore(r_(), 0.9), T_SNORE + 1.05, 0.1, 0.2)
S(G.whoosh(T_PORT1 - T_PORT0 + 0.2, r_(), 0.65, 200, 4500, width=0.9, tail=0.2, air=0.35), T_PORT0, 0.35, 0, "portal whoosh into the dial")
# study
for i, tq in enumerate([T_WAG, T_WAG + 0.17, T_WAG + 0.34]): S(swish(r_(), 0.15), tq, 0.3, 0.5 - 0.3 * (i % 2), "finger WAG swish x3 + tsk tsk" if i == 0 else None)
S(tsk(r_()), at_end("arthritis") + 0.02, 0.18, -0.4); S(tsk(r_()), at_end("arthritis") + 0.16, 0.14, -0.4)
# calendar flip montage: pages accelerate then settle, with a montage whoosh swirl
tc, tf = [], T_CAL0
while tf < T_CAL1:
    u = (tf - T_CAL0) / (T_CAL1 - T_CAL0); rate = 4 + 16 * np.sin(np.pi * u) ** 0.7
    tc.append(tf); tf += 1 / rate
for i, tf in enumerate(tc): S(page(r_(), 0.6), tf, 0.2, 0.35 + float(R.uniform(-0.1, 0.1)), "calendar page flips (1938 -> 1998)" if i == 0 else None)
S(G.whoosh(T_CAL1 - T_CAL0 + 0.3, r_(), (T_CAL1 - T_CAL0) / 2, 300, 3500, width=1.0, tail=0.5, air=0.3), T_CAL0, 0.22, 0.1, "montage whoosh")
for i, (tp, f0) in enumerate(zip(T_POPS, [520, 640, 780, 960])):
    S(bloop(f0 * 0.5, f0, 0.14, 0.6, 0.04), tp, 0.65, 0.35, "happy left-hand pops (rising)" if i == 0 else None)
    S(knuckle_crack(r_(), 1.0, 2, 0.01, 0.3), tp, 0.12, 0.35)
S(hmph(r_()), T_HMPH, 0.3, -0.35, "right hand's sulky hmph")
# lightbox: tink-tink flicker + fluorescent hum
for i, tq in enumerate([T_LIGHT, T_LIGHT + 0.09, T_LIGHT + 0.25]): S(tick(r_(), 4200, 0.002, 1.0), tq, 0.25, 0, "lightbox flicker-on (tink-tink-hum)" if i == 0 else None)
d_h = T_PORT2 - T_LIGHT + 0.3; t = tt(d_h)
fl = np.interp(t, [0, 0.05, 0.06, 0.09, 0.1, 0.17, 0.25, 0.3, d_h - 0.4, d_h], [0, 1, 0, 0, 1, 0.2, 0.2, 1, 1, 0])
S(fades(hp(mains(d_h, r_(), 120, 3000), 150) / 8 * fl, 0.005, 0.1), T_LIGHT, 0.12, 0)
S(stamp(r_(), 1.0), T_CHK1, 0.3, -0.2, "green CHECK 1 (stamp + bright ding)"); S(ding(r_(), m2f(84), 1.0), T_CHK1 + 0.01, 0.38, -0.2)
S(stamp(r_(), 1.0), T_CHK2, 0.3, 0.2, "green CHECK 2 (stamp + ding a step higher)"); S(ding(r_(), m2f(86), 1.0), T_CHK2 + 0.01, 0.38, 0.2)
S(glass_tok(r_()), T_FIST, 0.35, 0, "fist-bump through glass (glass tok)"); S(glock(m2f(98), 0.4, r_(), 0.6), T_FIST + 0.02, 0.06, 0)
S(G.whoosh(F(996) - T_PORT2 + 0.25, r_(), 0.4, 250, 6000, width=0.9, tail=0.2, air=0.5), T_PORT2, 0.35, 0, "portal whoosh into the lightbox glow")
# stage: applause swells from 990, peak at the handover, dips under the voice, swell with the fanfare, out for the POP
d_a = T_TAG - T_APPL + 0.2
env_a = np.interp(tt(d_a) + T_APPL, [T_APPL, T_TROPHY, T_TROPHY + 0.5, at_end("it", 3) + 0.05, at("an") - 0.05, at("ig"), T_FAN, T_FAN + 0.1, T_CHOKE - 0.03, T_CHOKE + 0.08],
                  [0.0, 1.0, 0.65, 0.6, 0.85, 0.45, 0.45, 1.0, 0.7, 0.0])
ap = G.applause(d_a, r_(), 44, env_a)
S(ap + 0.3 * convolve_st(ap, make_ir(1.6, 77, hf=1.2)), T_APPL, 0.5, 0, "theatre applause swells (peak at the trophy handover)")
for i in range(5): S(G.hurrah(r_(), float(R.uniform(140, 260)), float(R.uniform(1.0, 1.3))), T_TROPHY - 0.1 + 0.07 * i, 0.04, float(R.uniform(-0.8, 0.8)))
S(G.clink(r_(), 2600, 0.3) + 0, T_TROPHY, 0.3, -0.1, "trophy handover clink + glint"); S(triangle(0.4, r_(), 1.0, 2640), T_TROPHY + 0.05, 0.2, 0.1)
S(triangle(0.5, r_(), 1.2, 3000), T_RAISE, 0.18, 0.1, "trophy raised: glint (fanfare in music)")
for i in range(5):
    lg = laugh(r_(), float(R.uniform(130, 240)), float(R.uniform(1.0, 1.25)), int(R.integers(3, 6)), float(R.uniform(4.8, 6.2)), ["a", "A", "E"][int(R.integers(3))])
    S(lg, T_TAG + 0.18 + 0.05 * i, 0.035, float(R.uniform(-0.8, 0.8)), "audience chuckles at the callback" if i == 0 else None)
S(ding(r_(), m2f(93), 1.0, 1.2), T_THUMB, 0.18, -0.25, "doctor's thumbs up (tiny ding)")
S(triangle(0.4, r_(), 1.0, 4200), T_THUMB + 0.04, 0.1, -0.25)
sfx = sfx + 0.12 * convolve_st(sfx, make_ir(0.8, 47, hf=1.4))

# ======================= AMBIENCE =======================
lib_m = mask([(0, T_SPA - 0.2), (T_PEAK, T_PEAKEND + 0.1)], 0.15)
A(st(lp(colored(N, r_(), 1.1), 1600) * 0.06) * lib_m[None, :], 0, 1.0, name="library room tone")
spa_m = mask([(T_SPA - 0.3, T_PEAK - 0.005), (T_PEAKEND - 0.3, T_STUDY)], 0.25) * cutm
d_spa = T_STUDY - T_SPA + 0.5
wb = G.water_bed(d_spa, r_(), 0.35, 0.6); wb = lp(wb, 5000) * 0.25
sp = bus(); P(sp, wb, T_SPA - 0.3); A(sp * spa_m[None, :], 0, 1.0, name="spa ambience (warm water lapping)")
study_m = mask([(T_STUDY - 0.2, T_STAGE)], 0.3)
A(st(bp(colored(N, r_(), 1.0), 90, 2400) * 0.07) * study_m[None, :], 0, 1.0, name="study room tone")
# clock tick-tock from 530 (races during the calendar montage)
tks, tq, i = [], T_STUDY + 0.05, 0
while tq < T_STAGE - 0.2:
    tks.append((tq, i)); u = np.clip((tq - T_CAL0) / (T_CAL1 - T_CAL0), 0, 1)
    tq += 0.5 / (1 + 7 * np.sin(np.pi * u) ** 0.8 if 0 < u < 1 else 1); i += 1
for k, (tq, i) in enumerate(tks): A(woodblock(r_(), 2300 if i % 2 == 0 else 1850, 0.5, 0.06), tq, 0.05, -0.45, "clock TICK-TOCK (races in the montage)" if k == 0 else None)
stg_m = mask([(T_STAGE - 0.1, DUR)], 0.3)
A(st(bp(colored(N, r_(), 1.2), 60, 3000) * 0.08) * stg_m[None, :], 0, 1.0, name="theatre air")
amb = amb + 0.15 * convolve_st(amb, make_ir(1.0, 23, hf=1.3))

# ======================= MIX =======================
vx, _ = read_wav(os.path.join(ROOT, "voice", "voice.wav"))
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.5)); SFX_T = float(os.environ.get("SFX_T", -22.5))
HIT_T = float(os.environ.get("HIT_T", -8.5)); AMB_T = float(os.environ.get("AMB_T", -32.0))
# voice: gentle peak control (TTS peaks sit ~14 dB over its loudness) so the master limiter barely touches it
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
m = to_lufs(mus, MUS_T) * 10 ** ((-7.0 * duck) / 20)
s = to_lufs(sfx, SFX_T) * 10 ** ((-2.5 * duck) / 20)
a = to_lufs(amb, AMB_T)
hm = hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-2.0 * duck) / 20)
raw = hp(v + m + s + hm + a, 25)
def limit(x): return limiter(x, -1.35, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(12):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
mix = fades(mix, 0.002, 0.08)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
for nm, x in [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.08), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], mix.shape[1] / SR, "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.1):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
