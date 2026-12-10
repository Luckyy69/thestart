# Sound for "Ghost Colours" (GhostShort), Bean Stories: 37.6333 s (1129 frames @ 30 fps), 48 kHz stereo, N = 1806400.
# Adapted from twonose-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices).
# No sfx_gen voice functions are used (vox / babble / hurrah / yawn / hm ...): the yawn is a slide-whistle + air, the snore is a
# stick-slip buzz through resonators, the "wah" is a plunger-muted synth brass, the cheer is a synth trill + noise swell.
# All melodies are original. The 458 "ping" is an own FM / glock bell chord, not a notification sound.
# Cues keyed off /home/user/lookmatch/GHOST_BRIEF.md (AUDIO) + src/videos/ghost/story.ts (BEAT, CUTS) + ../voice/words.json.
# THE CONCEPT: A HYPNOTIC MAGIC TRICK.
#   (1) THE TRANCE: one steady detuned pad chord (D A E F#) + a slow non-pulsing low hum + soft clock tiks every 15 frames.
#   (2) An own playful "optical illusion" theme in D major (vibes lead + celesta double, pizz oom-pah, a soft muted bass; quarter = 16
#       frames, bar = 64, 8 bars = 512 frames). Hook: origin 0. FOLLOW: origin 617 so the theme's bar 0 downbeat lands on 1129 == frame 0.
# Hard cuts (458, 563, 857, 893, 938, 985, 1039) = per-section buffers with 4 ms ramps. The drone is its own bus: it fades in 104-130 and
# stops on the 458 cut under the ping with a 12 ms ramp (no click).
# THE LOOP: the beds are circular pure functions of the global time; the last section's tail wraps onto the start; no fade-out.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, short_term, modal, limiter)
from instruments import (m2f, glock, pluck, pad, celesta, vibes, bassoon, brass, theremin, fm_bell, sub_bass, synth_lead)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1129
DUR = TOTAL / FPS; N = 1806400
assert N == ns(DUR) and SR == 48000 and abs(DUR - 37.6333) < 1e-3 and TOTAL * SR // FPS == N == 1806400
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261209 + 7)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 458, 563, 857, 893, 938, 985, 1039, 1129]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a")  # music, sfx (room), sfx dry, the hits (clearly audible), ambience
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
def ratchet(r, d, rate0, rate1, f=1.0):
    """a dial crank ratchet: a metallic tick train (stick-slip) at a gliding rate"""
    x = G.stick_slip(d, np.linspace(rate0, rate1, 64), r, 0.06)
    y = G.resbank(x, [(a * f, q, g) for a, q, g in TAPE])
    return fades(nrm(y), 0.002, 0.02)
def soft_tick(r, f=3600):
    t = tt(0.03); y = bp(r.standard_normal(len(t)), f * 0.8, f * 2.5, 1) * np.exp(-t / 0.003) + 0.3 * np.sin(phase(np.full(len(t), f))) * np.exp(-t / 0.004)
    return fades(y, 0.0003, 0.008)
def pizz_chord(ms, r, vel=0.8, dur=0.6, spread=0.012):
    y = np.zeros((2, ns(dur + spread * len(ms) + 0.1)))
    for j, m in enumerate(ms): place(y, pan(pluck(m2f(m), vel, r, dur, 0.6, 0.15), 0.3 - 0.6 * j / max(1, len(ms) - 1)), spread * j)
    return y
def bassoon_blip(r, ms, d):
    """a puzzled 'hm?' woodwind blip (a synth bassoon sliding, never a voice)"""
    y = np.zeros(ns(d + 0.3)); tm = 0.0; L = d / len(ms)
    for m in ms: G._place_mono(y, bassoon(m2f(m), L * 0.9, 0.8, r), tm); tm += L
    return fades(y, 0.003, 0.05)

# ---------------- new for Ghost Colours (own synthesis)
def wahwah(x, pts, q=0.9):
    """a plunger 'wah': a moving formant band (centre Hz over time pts [(t, Hz)]) over a brass tone"""
    T_ = [p[0] for p in pts]; C_ = [p[1] for p in pts]
    g = lambda T, Fq: 0.15 + np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, T_, C_)[None, :]) / q) ** 2)
    return shape(x, g, 1024, 128)[:len(x)]
def wah_sting(r):
    """THE SHOCK 'wa-WAHH?!' (own): a muted synth brass 'wa' + a rising, questioning 'WAHH?' with a plunger formant opening"""
    a = brass(m2f(64), 0.11, 0.85, r, "horn", scoop=-30)
    a = wahwah(a, [(0, 400), (0.05, 1500), (0.18, 900)])
    n2 = ns(0.95); t2 = np.arange(n2) / SR
    f2 = m2f(67) * 2 ** ((np.interp(t2, [0, 0.12, 0.5, 0.95], [-1.5, 0, 0.3, 3.0])) / 12)
    ph = phase(f2); K = int(5000 / m2f(67))
    env = np.clip(t2 / 0.03, 0, 1) * np.interp(t2, [0, 0.1, 0.6, 0.95], [1, 0.9, 0.7, 0]) ** 1.2
    b = sum((k ** -0.8) * np.sin(k * ph + k) for k in range(1, K)) * env
    b = b + 0.5 * np.roll(b, 37) * np.sin(TAU * 5.5 * t2) * np.clip((t2 - 0.25) / 0.2, 0, 1)
    b = wahwah(b, [(0, 380), (0.18, 1800), (0.5, 1500), (0.95, 2200)], 0.8)
    y = add(0.8 * nrm(a), at(nrm(b), F(6)))
    return fades(np.tanh(1.4 * nrm(y)), 0.002, 0.08)
def doink(r):
    return fades(add(nrm(G.boink(r, 320, 1.0)), 0.4 * fit(nrm(thump(r, 200, 90, 1.0, 0.12, 0.03)), ns(0.3))), 0.0008, 0.05)
def drone(n, r):
    """THE TRANCE: one steady, warm, detuned pad chord (D3 A3 E4 F#4) + a NON-pulsing low hum (D2 + D3); no swells"""
    t = np.arange(n) / SR; out = np.zeros((2, n))
    for j, m in enumerate((50, 57, 64, 66)):
        for dc, p_ in ((-5, -0.6), (0, 0.0), (5, 0.6)):
            f = m2f(m) * 2 ** ((dc + 1.5 * np.sin(TAU * (0.05 + 0.013 * j) * t + j)) / 1200)
            ph = phase(f); K = max(1, int(min(16, 2500 / m2f(m))))
            y = sum((1 / k) / (1 + (k * m2f(m) / 700) ** 2) * np.sin(k * ph + k * j) for k in range(1, K + 1))
            th = (p_ + 1) * np.pi / 4; out[0] += y * np.cos(th); out[1] += y * np.sin(th)
    hum = np.sin(phase(np.full(n, m2f(38)))) + 0.35 * np.sin(phase(np.full(n, m2f(50))) + 0.4)
    out = out / np.abs(out).max() + 0.6 * hum[None, :]
    return np.stack([lp(c, 1600) for c in out])
def ping(r):
    """THE PING (own bell / glass chord): a bright clean glock + FM-bell + a high glass partial, with a soft sparkle shimmer"""
    y = add(nrm(glock(m2f(93), 0.9, r, 2.4)), 0.7 * nrm(fm_bell(m2f(81), 2.4, 0.8, 3.5, 1.6, 0.08, 0.9, r)),
            0.45 * nrm(modal(2.6, [(m2f(100), 1.0, 0.7), (m2f(100) * 2.76, 0.3, 0.25)], r)),
            0.25 * nrm(fit(G.sparkler(1.6, r), ns(1.6))))
    return fades(y, 0.0004, 0.2)
def air_pad(ms, d, r, vel=1.0, att=0.8, rel=0.8, bright=3000):
    """a soft airy pad (sines + breath) for the white"""
    n = ns(d); t = np.arange(n) / SR; out = np.zeros((2, n))
    for j, m in enumerate(ms):
        f = m2f(m) * (1 + 0.002 * smooth_noise(n, r, 0.6))
        y = np.sin(phase(f)) + 0.12 * np.sin(2 * phase(f) + 0.7)
        y += bp(r.standard_normal(n), min(m2f(m) * 1.5, 9000), min(m2f(m) * 4, 18000), 1) * 0.04
        place(out, pan(y, -0.6 + 1.2 * j / max(1, len(ms) - 1)), 0.0, 1.0 / len(ms))
    env = np.clip(t / att, 0, 1) ** 1.5 * np.clip((d - t) / rel, 0, 1)
    return fades(np.stack([lp(c, bright) for c in out]) * env[None, :] * vel, 0.01, 0.05)
def reed(f, dur, vel=0.7, r=None, rel=0.05):
    """an own accordion-ish reed: two slightly detuned bright reed voices (musette beat), bellows swell"""
    r = r or rng(0); n = ns(dur + rel); t = np.arange(n) / SR
    env = np.clip(t / 0.02, 0, 1) * np.clip((dur + rel - t) / rel, 0, 1) * (0.9 + 0.1 * np.sin(TAU * 1.3 * t))
    y = np.zeros(n); K = int(max(1, min(24, 6000 / f)))
    for det in (0.0, 9.0):
        ph = phase(np.full(n, f * 2 ** (det / 1200)))
        for k in range(1, K + 1): y += (k ** -1.1) * (1.0 if k % 2 else 0.6) * np.sin(k * ph + r.uniform(0, TAU))
    y = peq(lp(y / np.abs(y).max(), 3500), 1400, 4, 1.2)
    return fades(y * env * vel, 0.002, 0.015)
def yawn_whistle(r, d):
    """THE YAWN (synth, not a voice): a slide-whistle 'hwaaaaah' (up, held, sagging down) + a breathy air bed"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.18, 0.55, 0.85, 1], [420, 860, 800, 520, 380]) * (1 + 0.012 * np.sin(TAU * 5 * t) * np.clip((u - 0.2) / 0.2, 0, 1))
    ph = phase(f); y = np.sin(ph) + 0.25 * np.sin(2 * ph + 0.4) + 0.1 * np.sin(3 * ph + 1.0)
    env = np.interp(u, [0, 0.12, 0.3, 0.75, 1], [0, 1, 0.8, 0.55, 0]) ** 1.2
    air = breath(r, d, 1600, 700, False, 0.08)
    return fades(add(nrm(y * env), 0.45 * fit(air, n)), 0.005, 0.05)
def vwooom(r, d):
    """THE BLUE BLAST: a big swelling cool 'VWOOOM' wash (a detuned cold minor chord rising in brightness + a noise wash)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    out = np.zeros((2, n))
    for j, m in enumerate((45, 52, 57, 60, 64, 71)):
        f = m2f(m) * 2 ** (0.7 * np.clip(u / 0.3, 0, 1) ** 2 / 12) * (1 + 0.003 * (j - 2.5))
        ph = phase(f); y = sum(np.sin(k * ph + j * k) / k for k in range(1, 9))
        p_ = -0.7 + 1.4 * j / 5; out[0] += y * np.cos((p_ + 1) * np.pi / 4); out[1] += y * np.sin((p_ + 1) * np.pi / 4)
    fc = 300 + 3500 * np.sin(np.pi * np.clip(u / 0.9, 0, 1)) ** 1.5
    out = np.stack([shape(c, lambda T, Fq: 1 / (1 + (Fq[:, None] / np.interp(T, t[::480], fc[::480])[None, :]) ** 4), 2048, 256)[:n] for c in out])
    wh = nrm(G.whoosh(d, r, d * 0.4, 400, 5000, 0.9, d * 0.4, 0.3))
    env = np.clip(u / 0.15, 0, 1) ** 1.3 * np.interp(u, [0, 0.5, 0.85, 1], [1, 1, 0.6, 0])
    return fades((out / (np.abs(out).max() + 1e-9) + 0.5 * fit(wh, n)[None, :]) * env[None, :], 0.01, 0.05)
def needle_buzz(r, d, f=180):
    n = ns(d); t = np.arange(n) / SR
    y = np.tanh(3 * np.sin(phase(np.full(n, f) * (1 + 0.01 * np.sin(TAU * 23 * t))))) * (0.7 + 0.3 * np.sin(TAU * 13 * t))
    return fades(bp(y, 300, 4000, 1) * np.clip(t / 0.05, 0, 1), 0.01, 0.05)
def doo_woop(r):
    return fades(add(nrm(G.blip(m2f(67), m2f(62), 0.16, 1.0)), at(nrm(G.blip(m2f(60), m2f(50), 0.3, 1.0)), 0.17)), 0.002, 0.04)
def fanfare(r):
    """THE YELLOW FANFARE (own): a brass triplet pickup A-C#-E into a bright D-major 'BWAMP' chord with a thud + a sparkle"""
    y = np.zeros((2, ns(2.4)))
    for k, m in enumerate((69, 73, 76)): place(y, pan(brass(m2f(m), 0.07, 0.8, r, "stab"), 0.1), F(2.4 * k), 0.5)
    t0 = F(7.2)
    for j, m in enumerate((50, 62, 66, 69, 74)):
        place(y, pan(brass(m2f(m), 0.55, 0.95, r, "stab" if m > 55 else "tuba"), -0.4 + 0.2 * j), t0, 0.55)
    place(y, pan(thump(r, 110, 55, 1.0, 0.4, 0.1), 0), t0, 0.7)
    place(y, sparkle([86, 90, 93, 98], 0.04, -0.3, 0.2, 0.5, 1.0), t0 + 0.05, 0.6)
    return y
def lightbox_clunk(r):
    n = ns(0.9); t = np.arange(n) / SR
    hm = (np.sin(TAU * 120 * t) + 0.4 * np.sin(TAU * 240 * t)) * np.clip((t - 0.04) / 0.05, 0, 1) * np.exp(-t / 0.5) * 0.3
    return fades(add(fit(nrm(G.clank(r, 700, 1.0)), n), 0.8 * nrm(G.knock(r, 1.0)), hm), 0.0005, 0.1)
def cheer_synth(r, d):
    """a cheer-like synth (not voices): a rising synth-lead trill arpeggio over a fluttering bright noise swell"""
    n = ns(d + 0.3); t = np.arange(n) / SR; y = np.zeros(n)
    for k, m in enumerate((74, 78, 81, 86, 81, 86, 90, 86, 90, 93)):
        G._place_mono(y, synth_lead(m2f(m), 0.07, 0.6, r, 4000, 0.005, 0.05, 6, 0), 0.075 * k)
    nz = bp(r.standard_normal(n), 1200, 6000, 1) * (0.55 + 0.45 * smooth_noise(n, r, 18)) * np.interp(t, [0, 0.2, d * 0.6, d + 0.3], [0, 1, 0.8, 0])
    return fades(add(nrm(y), 0.25 * nrm(nz)), 0.004, 0.08)
def blind_rip(r):
    """the roller-blind shutter 'RRRIP-CLACK': an accelerating flapping flutter + a hard clack + a spin rattle"""
    d = F(6); n = ns(d); t = np.arange(n) / SR; u = t / d
    fl = bp(r.standard_normal(n), 600, 6000, 1) * (0.5 + 0.5 * np.sin(phase(18 + 40 * u))) ** 4 * np.clip(u / 0.2, 0, 1)
    rat_d = 0.35; tr = tt(rat_d)
    rat = bp(r.standard_normal(len(tr)), 1500, 8000, 1) * (0.5 + 0.5 * np.sin(phase(np.geomspace(45, 12, len(tr))))) ** 6 * np.exp(-tr / 0.15)
    return fades(add(nrm(fl) * 0.7, at(nrm(G.slam(r)), d), at(0.45 * nrm(rat), d + 0.05)), 0.003, 0.08)
def choir_swell(d, r):
    """THE SUNBEAM: a warm golden choir-like synth swell ('aah' formants on a pad: D major add9), rising then glowing"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    x = pad([m2f(m) for m in (50, 57, 62, 66, 69, 76)], d, 1.0, r, att=0.4, rel=0.3, warm=2500, detune=9)[:, :n]
    form = lambda T, Fq: 0.25 + np.exp(-0.5 * ((Fq[:, None] - 750) / 200) ** 2) + 0.7 * np.exp(-0.5 * ((Fq[:, None] - 1200) / 250) ** 2) + 0.3 * np.exp(-0.5 * ((Fq[:, None] - 2700) / 400) ** 2) + 0 * T[None, :]
    x = np.stack([shape(c, form, 2048, 256)[:n] for c in x])
    env = np.clip(u / 0.45, 0, 1) ** 1.6 * np.interp(u, [0, 0.6, 1], [1, 1, 0.55])
    sh = fit(nrm(G.sparkler(d, r)), n) * 0.12
    return fades(x / np.abs(x).max() * env[None, :] + sh[None, :] * env[None, :], 0.01, 0.1)
def ghost_wooo(r, d):
    """THE GHOST 'WOOO' (own theremin sting): a wobbly glide up from below, a spooky-comic 'woo-OOO-ooo' phrase with a wide vibrato,
    a faint detuned octave double (eerie), plus an airy wind bed"""
    pts = [(0, 55), (0.28, 67), (0.42, 66), (0.62, 72), (0.85, 70), (1.05, 74), (1.3, 73), (1.55, 67), (1.75, 71), (d, 62)]
    a = theremin(pts, d, 0.9, r, vib=6.3, vib_c=45, att=0.18, rel=0.15)
    b = theremin([(p[0], p[1] + 12.3) for p in pts], d, 0.18, r, vib=6.6, vib_c=40, att=0.3, rel=0.15)
    n = len(a); t = np.arange(n) / SR
    wind = bp(colored(n, r, 0.5), 500, 2500, 1) * (0.5 + 0.5 * smooth_noise(n, r, 2)) * np.clip(t / 0.3, 0, 1) * 0.12
    return fades(add(a, b, wind), 0.01, 0.06)
def horror_stab(r):
    """the comic 'AAAH' horror stab (own): a short dissonant brass cluster blat + a cartoon scream-whistle shooting up"""
    y = np.zeros(ns(0.9))
    for m in (58, 61, 64, 67, 70): G._place_mono(y, brass(m2f(m), 0.28, 0.95, r, "stab", scoop=-80), 0.0)
    sw = G.slide_whistle(r, [(0, 900), (0.12, 2400), (0.2, 2600), (0.28, 2300)], 0.3)
    return fades(add(nrm(y), at(0.4 * nrm(sw), 0.03)), 0.002, 0.08)
def splotch(r):
    d = 0.25; t = tt(d)
    wet = bp(r.standard_normal(len(t)), 300, 2500, 1) * np.exp(-t / 0.04) * (1 - np.exp(-t / 0.002))
    gl = np.sin(phase(np.geomspace(260, 520, len(t)))) * np.exp(-t / 0.06) * 0.5
    return fades(add(nrm(wet), nrm(gl) * 0.6, 0.5 * fit(nrm(thump(r, 160, 70, 1.0, 0.15, 0.04)), ns(d))), 0.001, 0.05)
def brush_swish(r, d=0.2):
    n = ns(d); t = np.arange(n) / SR
    y = bp(colored(n, r, 0.2), 1500, 9000, 1) * np.sin(np.pi * t / d) ** 1.2 * (0.7 + 0.3 * smooth_noise(n, r, 40))
    return fades(y, 0.004, 0.02)
def tada(r):
    """the painter's 'ta-DA' (own): a reed grace + a pizz/reed D-major chord with a glock sparkle"""
    y = np.zeros((2, ns(1.6)))
    place(y, pan(reed(m2f(69), 0.08, 0.8, r), 0.1), 0.0, 0.5)
    place(y, pizz_chord([62, 66, 69, 74], r, 0.9, 0.8), F(4), 0.9)
    for m in (74, 78, 81): place(y, pan(reed(m2f(m), 0.45, 0.7, r, 0.12), 0.1), F(4), 0.25)
    place(y, pan(glock(m2f(98), 0.6, r, 1.0), 0.3), F(4), 0.25)
    return y
def ripple(r, d):
    """THE RIPPLE: a rising glassy inverting shimmer (a climbing celesta arpeggio + a rising swept airy band)"""
    n = ns(d + 1.0); y = np.zeros((2, n)); t = np.arange(n) / SR
    ms = [74, 78, 81, 86, 90, 93, 98, 102, 105]
    for k, m in enumerate(ms): place(y, pan(celesta(m2f(m), 0.55, r, 0.9), -0.5 + k / len(ms)), d * k / len(ms), 0.6 + 0.04 * k)
    nz = colored(n, r, 0.3); fc = np.interp(t, [0, d, d + 1], [1500, 9000, 9000])
    sw = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t[::480], fc[::480])[None, :]) / 0.4) ** 2), 1024, 256)[:n]
    sw = sw * np.interp(t, [0, d, d + 0.6, d + 1], [0.1, 1, 0.2, 0])
    y += pan(0.12 * sw / np.abs(sw).max(), 0)
    return y

# ============================ MUSIC (own; D major; quarter = 16 frames, bar = 64) ============================
CH = {"D": (38, [62, 66, 69]), "Bm": (47, [62, 66, 71]), "G": (43, [62, 67, 71]), "A7": (45, [61, 67, 69]),
      "F#m": (42, [61, 66, 69]), "Em": (40, [59, 64, 67])}
PROG = ["D", "Bm", "G", "A7", "D", "F#m", "G", "A7"]
# the curious "optical illusion" theme (own): (eighth offset, midi, length in eighths); 8 bars = 64 eighths = 512 frames; bar 7 = pickup
THEME = [(0, 74, 2), (2, 78, 1), (3, 76, 1), (4, 74, 1), (5, 69, 1), (6, 71, 2),
         (8, 74, 1), (9, 78, 1), (10, 83, 2), (13, 81, 1), (14, 78, 1), (15, 76, 1),
         (16, 79, 3), (19, 78, 1), (20, 76, 2), (22, 71, 2),
         (24, 73, 1), (25, 76, 1), (26, 79, 2), (28, 78, 1), (29, 76, 1), (30, 73, 2),
         (32, 74, 2), (34, 81, 2), (36, 78, 1), (37, 81, 1), (38, 86, 2),
         (40, 85, 1), (41, 81, 1), (42, 78, 2), (44, 76, 1), (45, 78, 1), (46, 81, 2),
         (48, 83, 2), (50, 79, 1), (51, 76, 1), (52, 74, 2), (54, 71, 1), (55, 74, 1),
         (56, 73, 2), (58, 69, 1), (60, 73, 1), (61, 76, 1), (62, 79, 1), (63, 78, 1)]
def lvl(fr_, vol, fade): return vol * (1.0 if fade is None else float(np.interp(fr_, fade[0], fade[1])))
def theme(f0, f1, vol=1.0, fade=None, origin=0, lead="vibes"):
    """the illusion theme: pizz oom-pah + off-beat pizz chords + a soft muted sub bass on the downbeats; the tune on vibes (+ celesta)
    or on the accordion-ish reed (the painter)"""
    for j in range(int(np.ceil((f0 - origin) / 16)), 10 ** 6):
        fr_ = origin + 16 * j
        if fr_ >= f1: break
        bar = j // 4; b = j % 4; bm, ch = CH[PROG[bar % 8]]; v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        m = bm + (0, 7, 12, 7)[b]
        M(pan(pluck(m2f(m), 0.8 if b % 2 == 0 else 0.6, r_(), 0.35, 0.35, 0.2), -0.2), F(fr_), 0.12 * v)
        if b == 0: M(pan(sub_bass(m2f(bm), F(28), 0.6), 0), F(fr_), 0.06 * v)
        if b in (1, 3): M(pizz_chord(ch, r_(), 0.5, 0.25, 0.006), F(fr_), 0.035 * v)
        if f0 <= fr_ + 8 < f1 and b in (1, 3): M(pan(G.tick(r_(), 5200, 0.003, 1.0), 0.45), F(fr_ + 8), 0.01 * v)
    for c in range(int((f0 - origin) // 512) - 1, int((f1 - origin) // 512) + 2):
        for o, m, dl in THEME:
            fr_ = origin + 512 * c + 8 * o
            if f0 - 0.01 <= fr_ < f1:
                v = lvl(fr_, vol, fade)
                if v <= 0.01: continue
                L = F(8 * dl) * (0.55 if dl == 1 else 0.85)
                if lead == "vibes":
                    M(pan(vibes(m2f(m), 0.7, r_(), 1.0 + 0.3 * dl, damp=L + 0.08), 0.15), F(fr_), 0.085 * v)
                    if dl >= 2: M(pan(celesta(m2f(m + 12), 0.4, r_(), 0.8), 0.3), F(fr_), 0.025 * v)
                else:
                    M(pan(reed(m2f(m - 12), L, 0.7, r_()), 0.12), F(fr_), 0.06 * v)
ROOMPROG = ["Bm", "G", "D", "A7"]
ROOMMOT = [(0, 78), (1, 81), (2, 83), (4, 81), (5, 78), (6, 76), (8, 74), (10, 76), (11, 78), (12, 73)]  # own little 'dial' motif
def control_room(f0, f1, vol=1.0, fade=None, motif=True):
    """THE SENSOR ROOM: a busy little control-room groove: walking pizz bass on eighths, soft relay clicks on the sixteenths,
    a clock-ish tick on the quarters, a sparse vibes 'dial' motif every 2 bars"""
    CL = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0]
    for j in range(int(np.ceil(f0 / 4)), 10 ** 6):
        fr_ = 4 * j
        if fr_ >= f1: break
        v = lvl(fr_, vol, fade)
        if v <= 0.01: continue
        bar = fr_ // 64; s16 = j % 16; bm, ch = CH[ROOMPROG[bar % 4]]
        if s16 % 2 == 0:
            e = s16 // 2; m = bm + 12 + (0, 7, 12, 7, 0, 7, 10, 7)[e]
            if e not in (3, 7): M(pan(pluck(m2f(m), 0.7, r_(), 0.28, 0.4, 0.2), -0.25), F(fr_), 0.09 * v)
        if s16 % 4 == 0: M(pan(G.clock_tick(r_(), tock=(s16 % 8 == 4), g=1.0), 0.35), F(fr_), 0.016 * v)
        if CL[s16]: M(pan(G.switch_click(r_()), -0.45 + 0.06 * (s16 % 5)), F(fr_), 0.012 * v)
        if s16 == 4 and bar % 2 == 0: M(pizz_chord(ch, r_(), 0.45, 0.2, 0.004), F(fr_), 0.03 * v)
    if motif:
        for c in range(f0 // 128 - 1, f1 // 128 + 2):
            for o, m in ROOMMOT:
                fr_ = 128 * c + 8 * o
                if f0 <= fr_ < f1 and lvl(fr_, vol, fade) > 0.01:
                    M(pan(vibes(m2f(m), 0.6, r_(), 0.9, damp=0.25), 0.3), F(fr_), 0.05 * lvl(fr_, vol, fade))

theme(0, 122, 1.0, fade=([0, 104, 120, 122], [1.0, 1.0, 0.0, 0.0]))
ev(0, "MUSIC: the curious 'optical illusion' theme (own, D major: vibes + celesta lead, pizz oom-pah, muted sub bass), already sounding at 0 (bar 0)")
ev(F(106), "MUSIC: the theme fades out under 'Stare' (106-120)")
M(air_pad([81, 86, 88, 93], F(563 - 458) + 0.2, r_(), 1.0, 0.5, 0.6, 7000), F(459), 0.018, 0, "THE WHITE: a quiet airy shimmer bed (458-563)")
M(pad([m2f(m) for m in (50, 57, 62, 66, 69, 76)], F(560 - 515), 1.0, r_(), att=1.0, rel=0.4, warm=1300, detune=6), F(515), 0.05, 0,
  "THE REVEAL: a soft wondrous chord swell (D maj9) under 'In his real colours?' (515-560)")
control_room(563, 857, 1.0, fade=([563, 566, 600, 680, 690, 726, 740, 760, 780, 826, 829, 857], [0.35, 0.8, 0.8, 0.8, 0.25, 0.25, 0.7, 0.7, 0.45, 0.45, 0.0, 0.0]))
ev(F(563), "MUSIC: THE SENSOR ROOM: the control-room groove (B minor walking pizz, relay clicks, tick-tock, vibes dial motif); dips under the blue blast + the snore")
M(pad([m2f(m) for m in (47, 54, 62, 66)], F(938 - 893), 1.0, r_(), att=0.8, rel=0.3, warm=700, detune=6), F(893), 0.03, 0,
  "THE DEN: a low hushed suspense pad (Bm add9)")
theme(985, 1039, 1.0, fade=([985, 990, 1039], [0.7, 1.0, 1.0]), origin=985, lead="reed")
ev(F(985), "MUSIC: THE STUDIO: the jaunty accordion-ish reed variant of the theme")
theme(1039, 1129 + 40, 1.0, fade=([1039, 1044, 1129, 1169], [0.6, 0.95, 1.0, 1.0]), origin=617)
ev(F(1039), "MUSIC: FOLLOW: the theme's warm reprise, bars 6-7 (origin 617): its pickup lands on 1129 == frame 0 = the theme's bar 0 (THE LOOP)")

# ---------------- THE TRANCE (own bus): fades in 104-130, perfectly steady 130-457, stops on the 458 cut under the ping
i0d, i1d = ns(F(104)), ns(F(458))
DR = np.zeros((2, N)); dn = drone(i1d - i0d, rng(458))
FRd = (i0d + np.arange(i1d - i0d)) / SR * FPS
envd = np.interp(FRd, [104, 130], [0, 1]) ** 1.5
envd[-ns(0.012):] *= np.linspace(1, 0, ns(0.012)) ** 2
DR[:, i0d:i1d] = dn * envd[None, :]
ev(F(104), "MUSIC: THE TRANCE: a soft warm detuned pad drone (D A E F#) + a slow non-pulsing low hum fades in (104-130)")
ev(F(130), "MUSIC: THE TRANCE holds perfectly steady (130-457): no melody, no risers, no swells")
ev(F(458), "MUSIC: THE TRANCE stops on the 458 cut, under the ping (12 ms ramp, no click)")

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[:, :N].copy(); w = np.linspace(0, 1, L)[None, :]
    y[:, :L] = x[:, :L] * np.sqrt(w) + x[:, N:N + L] * np.sqrt(1 - w); return y
def norm2(x): return x / (np.abs(x).max() + 1e-9)
ra = rng(1129)
tn = np.arange(nB) / SR
bz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 700)[:, :nB])
brd = fit(G.bird_chirps(nB / SR, ra, 0.35, "sparrow"), nB); brd2 = fit(G.bird_chirps(nB / SR, ra, 0.12, "blackbird"), nB)
ins = bp(colored(nB, ra, 0.5), 4800, 7500, 2) * (0.6 + 0.4 * np.sin(TAU * 0.13 * tn))
gold = circ(0.5 * bz + pan(lp(nrm(brd), 7000), 0.5) * 0.16 + pan(lp(nrm(brd2), 6000), -0.5) * 0.10
            + np.stack([ins, np.roll(ins, 480)]) / (np.abs(ins).max() + 1e-9) * 0.05, XL)
t1 = np.arange(N) / SR
room = norm2(np.stack([lp(colored(N, ra, 1.4), 300) for _ in range(2)]))
mach = norm2(G.control_hum(DUR + 0.2, ra)[:, :N])
warm_air = norm2(np.stack([bp(colored(N, ra, 0.8), 200, 1200, 1) for _ in range(2)])) * (0.8 + 0.2 * smooth_noise(N, ra, 0.3))[None, :]
eyeamb = 0.5 * room + 0.35 * mach + 0.15 * warm_air
den_room = norm2(G.room_tone(DUR + 0.2, ra)[:, :N])
lamp = (np.sin(TAU * 120 * t1) + 0.3 * np.sin(TAU * 240 * t1 + 0.4) + 0.1 * np.sin(TAU * 360 * t1)) * 0.06
dclock = np.zeros((2, N)); rc = rng(77)
for k, fr_ in enumerate(range(895, 985, 15)): place(dclock, pan(G.clock_tick(rc, tock=k % 2 == 1, g=1.0), 0.6), F(fr_), 0.25)
denamb = 0.6 * den_room + pan(lamp, -0.3) + dclock
studio_room = norm2(G.room_tone(DUR + 0.2, ra, 1.4)[:, :N])
far_bird = pan(lp(fit(G.bird_chirps(DUR + 0.2, ra, 0.2, "blackbird"), N), 4500), 0.7) * 0.05
stamb = 0.6 * studio_room + far_bird
FR = np.arange(N) / SR * FPS
gk = np.interp(FR, [0, 100, 130, 1038, 1039], [1, 1, 0, 0, 1])
ek = np.interp(FR, [0, 562, 563, 856, 857, 892, 893], [0, 0, 1, 1, 1.15, 1.15, 0])
dk = np.interp(FR, [0, 892, 893, 937, 938, 984, 985], [0, 0, 1, 1, 0.35, 0.35, 0])
sk = np.interp(FR, [0, 984, 985, 1038, 1039], [0, 0, 1, 1, 0])
amb = gold * gk[None, :] + eyeamb * ek[None, :] + 0.3 * denamb * dk[None, :] + 0.25 * stamb * sk[None, :]
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    A(amb[:, a_:b_], F(CUTS[i]), 1.0, 0, "the golden garden bed: breeze + sparrows + a far blackbird + summer insects (CIRCULAR: 1128 -> 0); OFF 100-130 (no birds in the stare)" if i == 0 else None)
ev(F(563), "AMB: THE SENSOR ROOM: room tone + machine hums (transformer hum, CRT whine, soft computer blips) + the low sun's warm air")
ev(F(893), "AMB: THE DEN: a quiet room tone + a ticking wall clock + the lamp's faint buzz")
ev(F(938), "AMB: THE MEME: a dead hush (the den tone at -9 dB)")
ev(F(985), "AMB: THE STUDIO: an attic room tone + a far bird outside the window")
ev(F(1039), "AMB: FOLLOW: the golden garden bed again (= frame 0's bed, phase-continuous)")

# ============================ SFX ============================
# 1 THE HOOK (0-104): frame 0's "wah?!" + "doink" are the LOOP's sting wrapping (1112 ->), see 8
S(fwip(r_(), F(8)), F(24), 0.05, 0.1, "the hand-flip 'fwip' (24-32)")
S(pat(r_()), F(38), 0.07, -0.1, "the cheek 'pat' (38)")
S(bassoon_blip(r_(), [50, 53], F(10)), F(48), 0.05, 0.2, "a baffled 'hm?' bassoon blip (48)")
S(add(nrm(G.bloop(420, 900, 0.15, 1.0, 0.05, 0.2)), 0.6 * fit(nrm(pluck(m2f(81), 0.8, r_(), 0.3)), ns(0.15))), F(74), 0.07, 0.2, "THE POINT: a cheeky 'boop' pluck ...")
S(fwip(r_(), 0.1), F(72), 0.03, 0.2, "... + a little swish (72-75)")
S(G.slide_whistle(r_(), [(0, 1100), (F(18), 520)], F(18)) * np.sin(np.pi * np.clip(tt(F(18)) / F(18), 0, 1)) ** 0.8, F(86), 0.022, 0, "the settle: a soft descending 'whooo' glide (86-104)")
D(soft_tick(r_(), 3200), F(116), 0.012, 0, "the dot 'tik' as it scales in (116)")
for k, fr_ in enumerate(range(130, 458, 15)):
    D(G.clock_tick(rng(4000 + (k % 2)), tock=(k % 2 == 1), g=1.0), F(fr_), 0.010, 0.25 if k % 2 == 0 else -0.25,
      "THE TRANCE: soft identical clock 'tik ... tok' every 15 frames (130-450)" if k == 0 else None)
# 2 THE WHITE (458-563)
H(ping(r_()), F(458), 0.42, 0, "HARD CUT 458 THE WHITE: a bright clean magical 'PING' (own bell chord) + shimmer, exactly on the cut")
S(G.sparkler(1.8, r_()), F(460), 0.02, 0.2, "... its sparkle shimmer tail (460-510)")
# 3 THE SENSOR ROOM (563-857)
S(add(nrm(G.switch_click(r_())), at(0.6 * nrm(G.whirr(0.35, r_(), 120, 380)), 0.03)), F(565), 0.05, -0.3, "HARD CUT 563: a dial click + whirr")
for fr_, m, p_ in ((591, 86, -0.35), (596, 90, 0.0), (601, 93, 0.35)):
    S(add(nrm(pip(r_(), m2f(m), 0.07)), 0.4 * fit(nrm(G.switch_click(r_())), ns(0.07))), F(fr_), 0.05, p_, "the dials light: 'bip-bip-bip' (591, 596, 601) ..." if fr_ == 591 else None)
    S(tok(r_(), 900), F(fr_ + 3), 0.025, p_, "... + salute 'tok's" if fr_ == 591 else None)
for k, fr_ in enumerate((612, 621, 627, 668, 676)):
    S(add(nrm(G.switch_click(r_())), 0.3 * nrm(fit(G.timer_tick(r_()), ns(0.12)))), F(fr_), 0.03, -0.5 + 0.25 * k, "dial clicks (612-676)" if k == 0 else None)
S(yawn_whistle(r_(), F(664) - F(638)), F(638), 0.065, 0.25, "THE YAWN (synth): a long slide-whistle 'hwaaaaah' + air (638-664, peaking on 'tired' 644)")
H(add(nrm(G.zap(r_(), 0.4)), 0.6 * fit(nrm(thump(r_(), 120, 50, 1.0, 0.3, 0.08)), ns(0.4))), F(683), 0.5, 0.1, "THE BLUE BLAST: an electric 'ZAP' onset (683) ...")
S(vwooom(r_(), F(728) - F(684)), F(684), 0.14, 0.0, "... + a big swelling cool 'VWOOOM' wash (684-728)")
S(needle_buzz(r_(), F(726) - F(694)), F(694), 0.025, 0.35, "... + the pinned-needle buzz (694-726)")
for fr_ in (704, 712, 719): S(G.plip(r_()), F(fr_), 0.03, -0.2, "sweat 'plip's (704, 712, 719)" if fr_ == 704 else None)
S(doo_woop(r_()), F(752), 0.05, 0.3, "the needle drop 'doo-woop' (752)")
S(add(nrm(thump(r_(), 150, 60, 1.0, 0.3, 0.06)), 0.5 * nrm(fit(pat(r_()), ns(0.3)))), F(759), 0.07, 0.1, "a soft head-on-desk thump (759)")
S(G.power_down(r_(), F(776) - F(760), 260, 40), F(760), 0.035, 0.3, "the dial power-down 'wmmm' (760-776)")
for k, fr_ in enumerate(range(762, 857, 47)):
    S(G.snore(r_(), F(44), 30.0, 0.7, 950.0), F(fr_), 0.06 if k == 0 else 0.05, 0.25, "THE SNORE (synth): a slow rattly 'hnnk' inhale + whistly 'shoo' exhale, from 762, soft, low" if k == 0 else None)
S(breath(r_(), F(792) - F(785), 3000, 6000, True, 0.05), F(785), 0.03, 0, "the window turns white: a soft airy 'fff' (785-792)")
S(ratchet(r_(), F(815) - F(795), 14, 32, 1.0), F(795), 0.04, -0.35, "THE CRANK: two ratchets cranking up together, rising (795-815)")
S(ratchet(r_(), F(815) - F(795), 15, 34, 1.12), F(795), 0.035, 0.35)
H(fanfare(r_()), F(822), 0.62, 0, "'YELLOW' (829): a triumphant brass fanfare sting (own: A-C#-E pickup 822 into a bright D-major 'BWAMP' on 829)")
S(lightbox_clunk(r_()), F(827), 0.06, -0.3, "the light-box 'CLUNK-hum' (827)")
S(nrm(G.big_pop(r_()))[:ns(0.5)], F(833), 0.03, 0.4, "a tiny confetti pop (833)")
S(cheer_synth(r_(), F(856) - F(845)), F(845), 0.07, 0, "a cheer-like synth (rising trill + fluttering bright swell), after the word (845-856)")
# 4 THE TURN (857-893)
H(blind_rip(r_()), F(857), 0.55, 0, "HARD CUT 857 THE TURN: the shutter: a roller-blind 'RRRIP-CLACK' (857-864) + a spin rattle")
S(G.boing(r_(), 170, 0.6), F(866), 0.035, 0.2, "the shutter's bounce 'boing' (866)")
M(choir_swell(F(892) - F(859), r_()), F(859), 0.10, 0, "THE FLOOD: a warm golden choir-like sunbeam swell (859-893)")
for k, fr_ in enumerate((866, 870)): S(G.blip(1300 - 200 * k, 900 - 200 * k, 0.06, 1.0), F(fr_), 0.02, -0.3 + 0.6 * k, "squint 'ow' blips (866, 870)" if k == 0 else None)
S(add(nrm(G.snore(r_(), 0.25, 45.0, 1.0)), at(0.5 * nrm(G.boink(r_(), 500, 1.0)), 0.18)), F(876), 0.035, 0.35, "the jolt awake 'snrk!?' (synth, 876)")
# 5 THE DEN (893-938)
S(G.whoosh(F(926) - F(906), r_(), F(918) - F(906), 300, 1400, 0.8, 0.1, 0.2), F(906), 0.035, 0, "the push-in: a slow soft 'whoosh' (906-926)")
# 6 THE MEME (938-985): a dead hush; CUT DEAD at 985
H(ghost_wooo(r_(), F(984) - F(940)), F(940), 0.48, 0, "HARD CUT 938 THE MEME: THE GHOST 'WOOO' (own theremin sting, rising 942-952, wobbling to the cut)")
S(G.shing(r_()), F(950), 0.035, 0.3, "a glassy 'shiiing' on the see-through hands (950)")
H(horror_stab(r_()), F(955), 0.5, 0, "the HORROR: a comic 'AAAH' brass-cluster stab + a cartoon scream-whistle (955-960)")
S(G.bloop(500, 1400, 0.1, 1.0, 0.03, 0.2), F(960), 0.04, -0.3, "the bubble 'pop' (960)")
S(splotch(r_()), F(962), 0.05, 0.1, "a wet-paint 'splotch-shlup' on 'screen' (962-966)")
S(add(nrm(G.whoosh(0.25, r_(), 0.1, 1500, 400, 0.8, 0.05, 0.3)), 0.5 * fit(nrm(G.bloop(300, 180, 0.2, 1.0, 0.06, 0.1)), ns(0.25))), F(974), 0.05, 0.2,
  "the poke: a 'fwoop' passing through (974)")
# 7 THE STUDIO (985-1039)
S(brush_swish(r_(), 0.12), F(989), 0.03, 0.2, "brush swishes (989, 993-1000)")
S(brush_swish(r_(), F(7)), F(993), 0.045, 0.2)
S(G.plip(r_()), F(1000), 0.05, 0.25, "'PAINTED' (1000): a tiny satisfying paint 'plip' ...")
H(tada(r_()), F(1000), 0.45, 0, "... + a 'ta-DA' sting (own: reed grace + D-major pizz/reed chord + glock)")
S(tok(r_(), 560), F(1004), 0.04, -0.2, "proud step 'tok' (1004)")
S(G.creak(0.35, r_(), 90, 140), F(1006), 0.012, -0.3, "a creaky floorboard (1006)")
S(pluck(m2f(69), 0.8, r_(), 0.5, 0.5, 0.18), F(1022), 0.05, 0.1, "a smug 'mm-hm' pluck (1022) ...")
S(pluck(m2f(74), 0.8, r_(), 0.5, 0.5, 0.18), F(1026), 0.04, 0.1)
# 8 FOLLOW + THE LOOP (1039-1129)
S(add(nrm(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2)), 0.4 * nrm(fit(G.tick(r_(), 4000, 0.002, 1.0), ns(0.18)))), F(1041), 0.07, 0.3, "HARD CUT 1039 FOLLOW: the sign 'bloop' (1041) ...")
S(sparkle([90, 93, 98, 102], 0.045, 0.1, 0.15, 0.6), F(1045), 0.03, 0.3, "... + sparkle (1045-1051)")
S(add(glock(m2f(98), 0.6, r_(), 0.9), at(glock(m2f(102), 0.5, r_(), 0.9), 0.05)), F(1052), 0.04, -0.3, "the thumbs-up 'ting' (1052)")
S(G.whoosh(F(1096) - F(1086), r_(), F(1090) - F(1086), 1100, 250, 0.8, 0.1, 0.2), F(1086), 0.05, 0.3, "the sign 'swoosh' down (1086-1096)")
S(fwip(r_(), 0.12), F(1100), 0.04, -0.1, "a hand 'fwip' (1100)")
S(ripple(r_(), F(1124) - F(1100)), F(1100), 0.06, 0, "THE RIPPLE: a rising glassy inverting shimmer (1100-1124)")
H(wah_sting(r_()), F(1112), 0.45, 0, "THE LOOP: the shock 'wa-WAHH?!' sting (own muted brass, 1112-1120 -> ringing over the seam into frame 0)")
S(doink(r_()), F(1129), 0.06, 0, "the rubbery 'doink' on frame 0 (placed at 1129 = wraps onto 0)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.9, 31, pre=0.012, hf=0.6), 0.14), "s": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.10),
      "d": (make_ir(0.45, 47, pre=0.006, hf=0.5), 0.04), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06)}
MEME_IR = (make_ir(1.6, 71, pre=0.02, hf=0.6), 0.22)
BUS = {k: np.zeros((2, N)) for k in KINDS}
kk = ns(0.004)
for (i, k), b in B.items():
    if not np.any(b): continue
    ir_ = MEME_IR if (k == "h" and CUTS[i] == 938) else IR.get(k)
    if ir_ is not None: b = b + ir_[1] * convolve_st(b, ir_[0])[:, :b.shape[1]]
    if i > 0: b[:, :kk] *= np.linspace(0, 1, kk)[None, :]
    if i < LAST: b[:, -kk:] *= np.linspace(1, 0, kk)[None, :]
    i0 = ns(F(CUTS[i]))
    if i == LAST:  # THE LOOP: the tail past 1129 wraps onto the start
        L0 = N - i0; BUS[k][:, i0:] += b[:, :L0]; BUS[k][:, :b.shape[1] - L0] += b[:, L0:]
    else:
        BUS[k][:, i0:i0 + b.shape[1]] += b
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus cut dead (4 ms ramp)")
ev(F(1129) - 0.001, "THE LOOP 1128 -> 0: no fade; the garden bed is circular; the theme's pickup + the ripple / wah / doink tails wrap onto frame 0's bar 0")

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -21.5)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_REL = float(os.environ.get("HIT_REL", 0.5)); AMB_T = float(os.environ.get("AMB_T", -33.0)); DR_T = float(os.environ.get("DR_T", -36.5))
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
# the hits: scaled so THE MEME's max momentary = the voice's max momentary + HIT_REL dB (the ghost sting clearly audible over the voice)
mv0 = momentary(v, 0.1); mh0 = momentary(BUS["h"], 0.1)
pk = slice(int(F(938) / 0.1), int(F(985) / 0.1))
hit = BUS["h"] * 10 ** ((float(mv0.max()) + HIT_REL - float(mh0[pk].max())) / 20)
# the drone: its steady part = DR_T (before the final make-up gain); never ducked (perfectly steady)
dr = DR * 10 ** ((DR_T - integrated(DR[:, ns(F(140)):ns(F(450))])) / 20)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-1.5 * duck) / 20), 3.0)
m, s, a, hm = regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"])
m = m + dr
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
for a_, b_, lab_ in [(0, 104, "HOOK"), (106, 250, "STARE+VOICE"), (250, 457, "STARE PAUSE"), (458, 563, "WHITE"), (563, 857, "SENSORS"),
                     (857, 893, "TURN"), (893, 938, "DEN"), (938, 985, "MEME"), (985, 1039, "STUDIO"), (1039, 1129, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:12s}", "voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "amb", round(integrated(a[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
so = short_term(mix[:, ns(F(250)):ns(F(457))], 0.1)
print("STARE PAUSE 250-457 short-term min/median/max", round(float(so.min()), 1), round(float(np.median(so)), 1), round(float(so.max()), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mh = momentary(hm * g_, 0.1)
for lab_, a_, b_ in (("PING 458", 458, 470), ("ZAP 683", 683, 695), ("FANFARE 822-835", 822, 835), ("SHUTTER 857", 857, 866),
                     ("WOOO 940-984", 940, 984), ("AAAH 955", 955, 962), ("TA-DA 1000", 1000, 1008), ("WAH 1112-1129", 1112, 1129)):
    print(lab_, "hit momentary", round(float(mh[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1), "| voice momentary", round(float(mv[int(F(a_) / 0.1):int(F(b_) / 0.1)].max()), 1))
print("wah tail at frames 0-15 (wrapped) hit momentary", round(float(mh[0:5].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
