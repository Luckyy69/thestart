# Sound for "Red Alert" (BlushShort, why we blush), Bean Stories #27: 33.833 s (1015 frames @ 30 fps), 48 kHz stereo.
# Adapted from floaters-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: every "voice-like" sound is formant-filtered synthesized tones). All melodies are original.
# Cues keyed off /home/user/lookmatch/BLUSH_BRIEF.md (AUDIO), BEAT in src/videos/blush/story.ts and ../voice/words.json.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, brush, brass, cello, celesta, musicbox, harpsichord,
                         bassoon, snare, snare_roll, fm_bell, sub_bass, kazoo, timpani)
import sfx_gen as G
from sfx_gen import thump, bloop, nrm, harp, ubass, mute_tpt, rev_cymbal, vox, vowel_track, squeak, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1015
DUR = TOTAL / FPS; N = 1624000
assert N == ns(DUR) and SR == 48000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261201 + 27)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def envf(pts): return env([(F(a), b) for a, b in pts])
mus, sfx, hit, amb = (bus() for _ in range(4))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def ev(t, n): EV.append((t, n))
def cut_window(b, t0, t1, ramp=0.004):
    i0, i1 = ns(t0), ns(t1); b[:, i0 - ns(ramp):i0] *= np.linspace(1, 0, ns(ramp))[None, :]; b[:, i0:i1] = 0.0
def add(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y
def at(x, sec): return np.pad(x, (ns(sec), 0))
def mono(x): return x if np.ndim(x) == 1 else x[0]
def sweep_pan(x, p0, p1):
    x = mono(x); n = len(x); p = np.linspace(p0, p1, n); th = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)
def nz_burst(r, d, lo, hi, att, tau):
    t = tt(d); return bp(r.standard_normal(len(t)), lo, hi, 1) * np.clip(t / att, 0, 1) * np.exp(-np.maximum(t - att, 0) / tau)
def soft_whoosh(a, b, g=0.1, p=0.0, name=None, lo=300, hi=1800):
    S(G.whoosh(F(b) - F(a), r_(), (F(b) - F(a)) * 0.55, lo, hi, 0.8, 0.15, 0.1), F(a), g, p, name)

# ---------------- the blush sound kit (own synthesis)
def choir(midis, dur, r, vowel="a", att=0.5, rel=0.6):
    """soft synthetic 'aah/ooh' chord: formant-filtered harmonic tones (no recorded voices)"""
    n = ns(dur); t = np.arange(n) / SR; y = np.zeros(n)
    va = np.interp(t, [0, att, dur - rel, dur], [0, 1, 0.85, 0])
    for m in midis:
        f0 = m2f(m) * (1 + 0.006 * np.sin(TAU * 5.1 * t + m)) * (1 + 0.004 * smooth_noise(n, r, 4))
        y += nrm(vox(f0, vowel_track(n, [(0, "o"), (att, vowel), (dur, vowel)]), va, r, 1.0 + (m - 60) / 60, tilt=1.4, breath=0.2, fmax=5000))
    return fades(lp(y, 4500), 0.01, 0.05)
def crowd_ooh(r, d=1.1, voices=9, base=62, rise=5):
    """'ooOOOH!': a cluster of detuned formant tone-voices gliding up u -> o (synthesized tones)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d; y = np.zeros(n)
    for j in range(voices):
        m = base + float(r.uniform(-3, 9)); dl = float(r.uniform(0, 0.08))
        f0 = m2f(m) * 2 ** (rise / 12 * np.interp(u, [0, 0.55, 1], [0, 1, 0.8])) * (1 + 0.012 * np.sin(TAU * float(r.uniform(4.5, 6)) * t))
        amp = np.interp(t, [0, dl + 0.12, 0.6 * d, d], [0, 0.6, 1.0, 0])
        y += nrm(vox(f0, vowel_track(n, [(0, "u"), (0.5 * d, "o"), (d, "o")]), amp, r, 1.0 + (m - 60) / 50, tilt=1.3, breath=0.25, fmax=5000))
    return fades(lp(y, 5000), 0.01, 0.08)
def recorder(notes, r, wob=1.0):
    """a breathy, wobbly school recorder: near-sine pipe + breath; notes = [(t, dur, midi)]"""
    d = max(a + b for a, b, _ in notes) + 0.15; n = ns(d); t = np.arange(n) / SR
    pts_t, pts_f, amp = [], [], np.zeros(n)
    for a, b, m in notes:
        pts_t += [a, a + 0.03, a + b]; pts_f += [m2f(m) * 0.97, m2f(m), m2f(m) * 0.995]
        amp += np.interp(t, [a, a + 0.04, a + b - 0.05, a + b], [0, 1, 0.85, 0], left=0, right=0)
    f = np.interp(t, pts_t, pts_f) * (1 + wob * (0.012 * smooth_noise(n, r, 3) + 0.006 * np.sin(TAU * 5.2 * t)))
    ph = phase(f); y = np.sin(ph) + 0.12 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)
    br = bp(r.standard_normal(n), 1200, 6000, 1) * 0.12
    return fades((y + br) * amp, 0.005, 0.05)
def recorder_squeak(r, d=0.55):
    """THE SQUEAK: the pipe overblows, bends up and cracks between registers (comic, not ear-splitting)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    f = np.interp(u, [0, 0.12, 0.5, 1], [880, 2100, 2550, 2300]) * (1 + 0.02 * np.sin(TAU * 9 * t))
    crack = (np.sin(TAU * 13 * t) > 0.35).astype(float); crack = ndimage.uniform_filter1d(crack, ns(0.006))
    f = f * (1 + 0.5 * crack * (u > 0.15))
    ph = phase(f); y = np.tanh(2.2 * (np.sin(ph) + 0.25 * np.sin(2 * ph))) + bp(r.standard_normal(n), 2000, 8000, 1) * 0.25
    return fades(lp(y, 7000) * np.interp(u, [0, 0.05, 0.8, 1], [0, 1, 0.9, 0]), 0.004, 0.05)
def kettle_whistle(r, d, f0, f1, scream_at=None):
    """two-ear kettle whistle: flutey sine with beating + flutter, sliding f0 -> f1, steam hiss under it (stereo)"""
    n = ns(d); t = np.arange(n) / SR; u = t / d; out = np.zeros((2, n))
    for ch, det in ((0, 0.997), (1, 1.006)):
        f = (f0 * (f1 / f0) ** (u ** 1.3)) * det * (1 + 0.006 * smooth_noise(n, r, 14))
        ph = phase(f); y = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph)
        a = np.interp(u, [0, 0.12, 1], [0, 0.6, 1.0])
        if scream_at is not None: a = a * (1 + 0.6 * np.exp(-0.5 * ((t - scream_at) / 0.25) ** 2))
        hiss = bp(r.standard_normal(n), 2500, 9000, 2) * 0.5 * (0.6 + 0.4 * smooth_noise(n, r, 8))
        out[ch] = (y + hiss) * a
    return fades(out, 0.02, 0.06)
def steam_release(r, d=0.9):
    """steam-valve 'PSSSHHT': a hard hiss burst decaying, slight downward band sweep"""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    nz = r.standard_normal(n)
    y = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, [0, d], [5200, 2600])[None, :]) / 0.9) ** 2), 1024, 256)
    y = y * np.interp(u, [0, 0.03, 0.25, 1], [0, 1, 0.7, 0]) * (0.85 + 0.15 * np.sin(TAU * 31 * t))
    return fades(y, 0.002, 0.05)
def quill(r, strokes=6, d=0.85):
    """quill scratching on paper: stick-slip nib squeal bursts + paper rasp"""
    n = ns(d); y = np.zeros(n); t = np.arange(n) / SR
    for k in range(strokes):
        a = k * d / strokes + float(r.uniform(0, 0.03)); L = float(r.uniform(0.06, 0.11))
        e = np.interp(t, [a, a + 0.01, a + L * 0.7, a + L], [0, 1, 0.7, 0], left=0, right=0)
        rasp = bp(r.standard_normal(n), 2500, 9000, 1) * (0.6 + 0.4 * np.sin(TAU * float(r.uniform(90, 160)) * t))
        nib = np.sin(phase(np.full(n, float(r.uniform(2600, 3600))) * (1 + 0.05 * smooth_noise(n, r, 30)))) * 0.15
        y += (rasp + nib) * e
    return fades(y, 0.002, 0.02)
def jolt_bee(r, d):
    """JOLT: an electric buzzing bee: jittery sawtooth buzz + crackles"""
    n = ns(d); t = np.arange(n) / SR
    f = 210 * (1 + 0.12 * smooth_noise(n, r, 6) + 0.04 * np.sin(TAU * 23 * t))
    ph = phase(f); y = sum(np.sin(k * ph) / k for k in range(1, 25))
    y = peq(bp(y, 200, 6000, 1), 1800, 6, 1.5) * (0.7 + 0.3 * np.abs(smooth_noise(n, r, 9)))
    y = nrm(y) + 0.5 * nrm(G.crackle(r, d, 40))[:n]
    return fades(y, 0.02, 0.05)
def alarm_beeps(r, d, f1=988, f2=740):
    """a soft beeping alarm (two-tone beeps, never shrill)"""
    n = ns(d); y = np.zeros(n); k = 0; tm = 0.0
    while tm < d - 0.2:
        f = f1 if k % 2 == 0 else f2; b = blip(f, f, 0.16, 1.0, 0, 0.3)
        i = ns(tm); y[i:i + len(b)] += b[:n - i]; tm += 0.22; k += 1
    return lp(y, 3500)
def valve_eek(r, f):
    """a squeaky valve wheel 'eek'"""
    return G.creak(0.22, r, 70 * f / 1000, 110 * f / 1000, [(f, 20, 1.0), (f * 2.1, 25, 0.4), (f * 3.3, 30, 0.2)],
                   [(0, 0), (0.15, 1), (0.8, 0.9), (1, 0)], rough=0.06, noise=0.05)
def sneaker(r):
    """sneaker step on a polished floor: soft heel thud + rubber chirp"""
    return add(0.7 * thump(r, 160, 90, 1.0, 0.12, 0.03), at(0.35 * squeak(r, 1700, 2300, 0.06, 1.0, 60), 0.02))
def cough(r):
    n = ns(0.5); t = np.arange(n) / SR; y = np.zeros(n)
    for a, g_ in ((0.0, 1.0), (0.22, 0.6)):
        y += bp(r.standard_normal(n), 300, 2500, 1) * np.interp(t, [a, a + 0.01, a + 0.12], [0, g_, 0], left=0, right=0)
    return fades(lp(y, 2500), 0.002, 0.03)

# ---------------- music generator (from the floaters kit, + walking bass / e-piano / mallets)
def tune(t0, t1, bpm, prog, mel, lead="cel", vol=1.0, mshift=0, swing=0.14, comp="pizz", kit="brush", lead_v=1.0):
    g = bus(); bt = 60 / bpm; bar = 4 * bt; k = 0
    sw = lambda b: b + (swing if (b % 1) else 0)
    while t0 + k * bar < t1 - 0.01:
        tb = t0 + k * bar; bm, ch = prog[k % len(prog)]
        for b_, off in ((0, 0), (2, 7)):
            if comp == "pizz": M(pluck(m2f(bm + off), 0.8, r_(), 0.6, 0.35), tb + b_ * bt, 0.35 * vol, 0, g)
            else:
                for q, o2 in ((0, 0), (1, 2)): M(ubass(m2f(bm + off + o2), 0.75, r_(), 0.5), tb + (b_ + q) * bt, 0.32 * vol, 0, g)
        for b_ in ((1, 3) if comp == "pizz" else (0, 2.5)):
            for i, m in enumerate(ch):
                tc = tb + sw(b_) * bt + 0.011 * i
                if comp == "walk": M(fm_bell(m2f(m), 1.0, 0.5, 1.0, 1.4, 0.15, 0.8), tc, 0.06 * vol, -0.3 + 0.3 * i, g)
                else: M(pluck(m2f(m), 0.6, r_(), 0.35, 0.6), tc, 0.07 * vol, -0.3 + 0.3 * i, g)
        for e in range(8):
            b_ = sw(e * 0.5)
            if kit == "brush": M(brush(0.5 if e % 2 == 0 else 0.3, r_(), 0.4 if e in (2, 6) else 0.2, e in (2, 6)), tb + b_ * bt, 0.07 * vol, 0.3, g)
            elif kit == "hat": M(G.hat(r_(), 0.2 if e % 2 else 0.12), tb + b_ * bt, 0.5 * vol, 0.35, g)
        k += 1
    nb = len(prog); rep = 0
    while t0 + rep * nb * bar < t1 - 0.01:
        for b_, m, d in mel:
            tm = t0 + rep * nb * bar + sw(b_) * bt; f = m2f(m + mshift); dd = max(0.15, d * bt * 0.92)
            if tm > t1 - 0.05: continue
            if lead == "cel":
                M(celesta(f, 0.6, r_(), max(0.9, dd * 1.4)), tm, 0.12 * vol * lead_v, 0.15, g); M(glock(f * 2, 0.3, r_(), 0.5), tm, 0.025 * vol, -0.3, g)
            elif lead == "vibes":
                M(vibes(f, 0.6, r_(), max(1.0, dd * 1.6)), tm, 0.12 * vol * lead_v, 0.2, g)
            elif lead == "mallet":
                M(vibes(f, 0.7, r_(), 0.5), tm, 0.11 * vol * lead_v, 0.25, g)
        rep += 1
    return g

# ============================ MUSIC ============================
# A HOOK: a jaunty, slightly nervous school-concert tune: pizzicato + plucks + celesta/glock, brushes (C major)
APROG = [(36, [64, 67, 72]), (41, [65, 69, 72]), (38, [62, 65, 69, 72]), (43, [62, 65, 71])]
AMEL = [(0, 72, 0.5), (0.5, 71, 0.5), (1, 72, 0.5), (1.5, 76, 1), (3, 74, 0.5), (3.5, 72, 0.5),
        (4, 69, 1), (5, 72, 0.5), (5.5, 77, 1), (7, 76, 0.5), (8, 74, 1.5), (9.5, 70, 0.5), (10, 69, 1), (11, 71, 1),
        (12, 74, 0.5), (12.5, 72, 0.5), (13, 67, 1), (14, 71, 2)]
gA = tune(F(2), F(180), 112, APROG, AMEL, "cel", 1.0, comp="pizz", kit="brush")
mus += gA * envf([(0, 0), (4, 0.55), (34, 0.75), (36, 0.0), (130, 0.0), (140, 0.6), (162, 0.6), (180, 0), (1015, 0)])[None, :]
ev(F(2), "MUSIC A: jaunty, nervous school-concert tune (pizz + plucks + celesta/glock + brushes), C major; stops DEAD at the squeak (36)")
M(brass(m2f(50), 0.42, 0.7, r_(), "soft", scoop=-60, rel=0.1, fall=-0.6), F(54), 0.2, -0.1, None, "sad trombone 'wah-wah' on 'blushes' (54-66)")
M(brass(m2f(49), 0.7, 0.7, r_(), "soft", scoop=-60, rel=0.15, fall=-1.5), F(54) + 0.42, 0.2, -0.1)
# nature-doc pastiche for the dog + chimp: soft strings + a lazy bassoon (deadpan)
for i, (a, b, ch) in enumerate([(70, 104, [50, 57, 62, 65]), (100, 140, [48, 55, 64, 67])]):
    for j, m in enumerate(ch): M(cello(m2f(m), F(b) - F(a), 0.45, r_(), att=0.5, rel=0.5, vib=6), F(a), 0.05, -0.4 + 0.25 * j, None, "DEADPAN DOG + CHIMP beat: nature-doc pastiche, soft strings + lazy bassoon (70-140)" if i == 0 and j == 0 else None)
for tq, mm_, d in [(72, 38, 0.5), (78, 45, 0.9), (98, 41, 0.5), (102, 40, 0.5), (108, 36, 1.0), (124, 43, 0.4), (128, 36, 0.8)]:
    M(bassoon(m2f(mm_), d, 0.6, r_()), F(tq), 0.09, 0.2)
# B NATURALIST: a gentle Victorian music-box / harpsichord waltz (F major, 3/4, 138 bpm)
bt = 60 / 138; t0 = F(178)
WPROG = [(41, [65, 69, 72]), (36, [64, 67, 70]), (38, [65, 69, 74]), (36, [64, 67, 72])]
WMEL = [(0, 77, 1), (1, 76, 0.5), (1.5, 77, 0.5), (2, 81, 1), (3, 79, 2), (5, 76, 1), (6, 74, 1), (7, 72, 0.5), (7.5, 74, 0.5), (8, 77, 1),
        (9, 81, 1.5), (10.5, 79, 0.5), (11, 77, 1)]
for k in range(int((F(300) - t0) / (3 * bt)) + 1):
    bm, ch = WPROG[k % 4]; tb = t0 + k * 3 * bt
    M(harpsichord(m2f(bm), 0.7, r_(), 0.5), tb, 0.09, -0.1, None, "B: Victorian music-box + harpsichord waltz, F major 3/4 (178-300)" if k == 0 else None)
    for b_ in (1, 2):
        for i, m in enumerate(ch): M(harpsichord(m2f(m), 0.5, r_(), 0.25), tb + b_ * bt + 0.006 * i, 0.04, 0.2 - 0.1 * i)
for rep in range(4):
    for b_, m, d in WMEL:
        tm = t0 + rep * 12 * bt + b_ * bt
        if tm < F(300): M(musicbox(m2f(m + 12), 0.6, r_(), 1.2), tm, 0.09, 0.25)
for i, m in enumerate([72, 77]): M(pluck(m2f(m), 0.8, r_(), 0.8, 0.7), F(229) + 0.16 * i, 0.16, 0.1, None, "'ta-da' pluck on 'most human' (229)" if i == 0 else None)
M(pad([m2f(m) for m in (53, 60, 65, 69, 74)], F(312) - F(286), 0.5, r_(), 0.7, 0.2, 3000, 9), F(286), 0.1, 0, None, "magnifier 'zoom' swell into the lens (286-312)")
# C HEAD: a busy little control-room groove (ticking hats, bass ostinato, mallets, D major, 120 bpm) -> RED ALERT (D minor)
CPROG = [(38, [62, 66, 69]), (43, [62, 67, 71]), (38, [62, 66, 69]), (45, [61, 64, 69])]
CMEL = [(0, 74, 0.5), (0.5, 78, 0.5), (1, 81, 0.5), (2, 78, 0.5), (3, 76, 0.5), (3.5, 74, 0.5), (4, 79, 1), (6, 76, 0.5), (7, 73, 0.5)]
gC = tune(F(312), F(340), 120, CPROG, CMEL, "mallet", 0.9, swing=0.0, comp="pizz", kit="hat")
mus += gC * envf([(0, 0), (312, 0), (318, 0.8), (334, 0.8), (338, 0), (1015, 0)])[None, :]
ev(F(312), "MUSIC C: busy control-room groove (hats, bass ostinato, mallets), D major (312-337)")
bt = 60 / 132; t0 = F(338)
RIFF = [62, 65, 62, 69, 62, 65, 70, 69]
for k in range(int((F(628) - t0) / (4 * bt)) + 1):
    tb = t0 + k * 4 * bt
    if tb > F(624): break
    flood = F(483) <= tb < F(532)
    for e in range(8):
        tq = tb + e * bt / 2
        if tq > F(626): break
        M(G.hat(r_(), 0.15 if e % 2 else 0.08), tq, 0.5, 0.35)
        if not flood:
            M(cello(m2f(RIFF[e] - 12 + (3 if k % 4 == 2 else 0)), bt * 0.3, 0.8, r_(), att=0.005, rel=0.06, vib=0, accent=0.8), tq, 0.06, -0.3 + 0.08 * e,
              None, "RED ALERT: tense staccato string figure, D minor (338-626)" if k == 0 and e == 0 else None)
    for b_ in (0, 1.5, 2, 3.5):
        M(sub_bass(m2f([38, 38, 41, 36][k % 4]), bt * 0.45, 0.7, 0.05), tb + b_ * bt, 0.16, 0)
for j, m in enumerate([62, 65, 69, 74, 77]):
    M(cello(m2f(m), F(532) - F(485), 0.55, r_(), att=1.0, rel=0.3, vib=10), F(485), 0.06, -0.4 + 0.2 * j, None, "the FLOOD: warm rising strings (485-532)" if j == 0 else None)
M(pad([m2f(m) for m in (50, 57, 62, 66, 69)], F(530) - F(485), 0.5, r_(), 1.0, 0.4, 1600, 9), F(485), 0.09)
# D TEASE: playground taunt motif (kazoo + xylophone) + snare roll + rising slide whistle into the cut (634-691)
bt = 60 / 132; kp = []
TMEL = [(0, 71, 0.75), (0.75, 67, 0.25), (1, 72, 0.5), (1.5, 70, 0.5), (2, 67, 1), (3.25, 71, 0.25), (3.5, 72, 0.5)]
for rep in range(4):
    for b_, m, d in TMEL:
        b2 = b_ + 4 * rep; kp += [(b2 * bt + 0.01, m - 0.5), (b2 * bt + 0.04, m), ((b2 + d) * bt - 0.03, m)]
        M(glock(m2f(m), 0.6, r_(), 0.5), F(634) + b2 * bt, 0.05, 0.4)
M(kazoo(kp, 16 * bt, 0.8, r_()), F(634), 0.07, -0.2, None, "D: playground taunt motif, kazoo + xylophone (634-691)")
for b_ in range(0, 16, 2): M(pluck(m2f([43, 38][b_ // 2 % 2]), 0.8, r_(), 0.4, 0.4), F(634) + b_ * bt, 0.25, 0)
for tq, v in snare_roll(F(676), F(691), 0.2, 0.9, r_(), 26): M(snare(v, r_(), 0.15, buzz=True), tq, 0.08, 0.1)
ev(F(676), "MUSIC: snare roll crescendo into the cut (676-691)")
M(G.slide_whistle(r_(), [(0, 500), (0.45, 1600)], F(691) - F(676)), F(676), 0.08, 0.3, None, "rising slide whistle (676-691)")
# E TURN: a cool, gentle after-school theme: mellow e-piano + soft vibes + walking bass (A minor, 92 bpm)
EPROG = [(45, [60, 64, 67, 71]), (38, [60, 65, 69, 72]), (43, [59, 62, 65, 69]), (40, [59, 64, 68, 71])]
EMEL = [(0.5, 76, 0.5), (1, 79, 1), (2.5, 76, 0.5), (3, 74, 1), (4.5, 72, 0.5), (5, 74, 0.5), (5.5, 77, 1.5),
        (8.5, 76, 0.5), (9, 71, 1), (10, 72, 0.5), (10.5, 74, 1), (12, 76, 0.5), (12.5, 68, 2)]
gE = tune(F(733), F(940), 92, EPROG, EMEL, "vibes", 0.9, swing=0.12, comp="walk", kit="brush", lead_v=0.8)
mus += gE * envf([(0, 0), (733, 0), (750, 0.85), (925, 0.85), (942, 0), (1015, 0)])[None, :]
ev(F(733), "MUSIC E (the TURN 733): cool after-school theme: e-piano + soft vibes + walking bass, A minor (733-940)")
for i, m in enumerate([72, 79, 84, 88, 91]): M(harp(m2f(m), 0.6, r_(), 1.6), F(841) + 0.06 * i, 0.09, -0.4 + 0.2 * i, None, "rising harp gliss as the needle hits MAX (841)" if i == 0 else None)
M(choir([60, 64, 67, 72], 1.6, r_(), "a", 0.25, 0.8), F(843), 0.05, 0, None, "'aww' synthetic formant-tone chord (843)")
# F BUTTON: the theme warms: a little horn + strings (C major), last warm chord out by 1013
bt = 60 / 92; FPROG = [(36, [60, 64, 67, 72]), (41, [60, 65, 69, 72]), (43, [62, 65, 67, 71])]
for k in range(3):
    bm, ch = FPROG[k]; tb = F(930) + k * 4 * bt
    if tb > F(985): break
    M(ubass(m2f(bm), 0.8, r_(), 1.2), tb, 0.3, 0, None, "F BUTTON: the theme warms: horn + strings (930-985)" if k == 0 else None)
    for j, m in enumerate(ch): M(cello(m2f(m), 4 * bt, 0.45, r_(), att=0.4, rel=0.5, vib=8), tb, 0.04, -0.4 + 0.25 * j)
    for b_ in (0, 2.5):
        for i, m in enumerate(ch): M(fm_bell(m2f(m), 1.0, 0.5, 1.0, 1.4, 0.15, 0.8), tb + b_ * bt + 0.01 * i, 0.05, -0.3 + 0.2 * i)
for tq, m, d in [(931, 67, 1.0), (963, 72, 1.0), (975, 76, 1.6)]:
    M(brass(m2f(m), d, 0.55, r_(), "horn", scoop=-30, rel=0.3), F(tq), 0.07, 0.2)
for i, m in enumerate([48, 55, 60, 64, 67, 71, 74, 79]):
    x = fm_bell(m2f(m), F(1013) - F(982) - 0.02 * i, 0.5, 1.0, 1.2, 0.25, 1.4)
    x = x * np.interp(np.arange(len(x)), [0, len(x) - ns(0.5), len(x)], [1, 1, 0])
    M(x, F(982) + 0.02 * i, 0.09, -0.45 + 0.13 * i, None, "the last warm Cmaj9 chord, out by 1013" if i == 0 else None)
for j, m in enumerate([48, 55, 64, 67]):
    M(cello(m2f(m), F(1011) - F(982), 0.45, r_(), att=0.4, rel=0.6, vib=8), F(982), 0.04, -0.3 + 0.2 * j)

# ============================ SFX 0-691 ============================
S(G.whoosh(0.5, r_(), 0.35, 400, 2200, 0.9, 0.08, 0.4), F(1), 0.12, 0, "BEAN's big nervous inhale (1-14)")
S(recorder([(0, 0.24, 72), (0.26, 0.24, 74), (0.52, 0.3, 76), (0.86, 0.08, 79)], r_()), F(14), 0.12, 0.1, "the recorder: a few wobbly hopeful notes (14-36)")
S(recorder_squeak(r_(), 0.55), F(36), 0.22, 0.1, "RECORDER SQUEAK: piercing squeal, bent up + cracked (36-52); music stops dead")
S(lp(G.whoosh(F(66) - F(44), r_(), 0.5, 150, 900, 0.9, 0.2, 0.05), 1800), F(44), 0.1, 0, "'blushes': rising warm 'fwoooomp' as the red fills his face (44-66)")
soft_whoosh(56, 78, 0.08, -0.3, "glide to the bench: soft whoosh (56-78)")
for i in range(9):
    S(nz_burst(r_(), 0.09, 1500, 7000, 0.01, 0.03), F(76) + i * 0.14, 0.05, -0.5, "the DOG: scritch-scritch ear scratch (76-92)" if i == 0 else None)
    if i % 2 == 0: S(thump(r_(), 110, 70, 1.0, 0.12, 0.03), F(76) + i * 0.14, 0.07, -0.5, "thumping hind leg (76-92)" if i == 0 else None)
S(lp(G.yawn(r_(), 0.85, 0.55, 1.2), 2200), F(98), 0.06, -0.5, "big lazy dog yawn, formant-synth (98-110)")
soft_whoosh(88, 108, 0.07, 0.0, "glide: soft whoosh (88-108)")
for i, tq in enumerate([100, 109, 118]): S(G.flap(r_(), 0.12, 1.0, 500, 3500), F(tq), 0.07, -0.2, "the CHIMP: banana peel 'fwip-fwip' (100-120)" if i == 0 else None)
S(hp(cymbal(0.4, r_(), 0.5), 4000), F(128), 0.05, 0.3, "tiny cymbal 'tsh' as he shrugs (128)")
M(bassoon(m2f(31), 0.5, 0.6, r_()), F(129), 0.08, 0.1, None, "deadpan bassoon 'bwomp' on the chimp's shrug (129)")
soft_whoosh(116, 138, 0.07, 0.3, "glide back to BEAN: soft whoosh (116-138)")
S(G.eek(r_(), 0.22, 900), F(161), 0.05, 0.1, "tiny embarrassed 'eep' (161)")
S(pluck(m2f(79), 0.7, r_(), 0.6, 0.7), F(165), 0.1, 0.2, "ukulele pluck on the wave (165)")
S(G.whoosh(F(178) - F(150), r_(), F(174) - F(150), 150, 1100, 1.0, 0.1, 0.2), F(150), 0.16, 0, "PORTAL 1: warm whoosh INTO the cheek (150-176)")
S(bloop(300, 900, 0.18, 1.0, 0.06, 0.2), F(176), 0.1, 0, "soft 'bloop' at the dissolve (176)")
S(quill(r_(), 4, 0.6), F(184), 0.04, 0.3, "pencil-scratch texture as we pull back (184)")
for i, tq in enumerate([206, 212, 218, 224]):
    S(quill(r_(), 5, 0.35), F(tq), 0.09, 0.25, "QUILL SCRATCH: 'MOST HUMAN!' scribbles in the Victorian study (206-230)" if i == 0 else None)
for i, tq in enumerate([231, 236]): S(G.whoosh(0.16, r_(), 0.06, 1500, 6000, 0.7, 0.05, 0.4), F(tq), 0.07, 0.3, "two underline 'swish-swish' (231-238)" if i == 0 else None)
for i, tq in enumerate([246, 252]): S(G.woodblock(r_(), 700, 1.0, 0.15), F(tq), 0.08, 0.2, "proud tap: wood 'tok-tok' (246-252)" if i == 0 else None)
S(G.shing(r_()), F(264), 0.06, 0.1, "magnifier rising: brass 'shing' (264)")
S(add(0.6 * G.drip(r_(), 500), at(G.switch_click(r_()), 0.05)), F(286), 0.06, 0, "the magnified wet 'blink' (286)")
S(G.whoosh(F(332) - F(288), r_(), F(328) - F(288), 120, 1500, 1.0, 0.1, 0.2), F(288), 0.15, 0, "PORTAL 2: rising 'zoom' swell into the lens (288-332)")
S(brass(m2f(45), 0.35, 0.7, r_(), "horn", scoop=-40, rel=0.15), F(322), 0.08, 0, "brassy 'doonk' passing the porthole (322)")
for i, tq in enumerate([333, 352, 371]):
    S(G.klaxon(r_(), 0.6), F(tq), 0.15 if i == 0 else 0.09, 0, "HQ RED-ALERT KLAXON 'AWOOGA' x3 (333, 352, 371)" if i == 0 else None)
S(alarm_beeps(r_(), F(372) - F(336)), F(336), 0.05, 0.4, "beeping alarm (336-372)")
for i in range(6): S(G.switch_click(r_()), F(338) + 0.17 * i * (1 + 0.3 * (i % 2)), 0.05, -0.5 + 0.2 * i, "relay clicks (338)" if i == 0 else None)
S(G.eek(r_(), 0.2, 1000), F(343), 0.04, -0.4, "operator's panicked 'eep!' (343)")
S(jolt_bee(r_(), F(368) - F(345)), F(345), 0.06, 0.3, "JOLT: electric buzzing bee, jittery (345-368)")
S(G.boing(r_(), 380, 0.45), F(363), 0.06, 0.3, "'boing' as he hops into the capsule (363)")
S(add(G.slam(r_()), at(0.6 * G.switch_click(r_()), 0.03)), F(366), 0.16, 0, "the big FIRE BUTTON 'BONK-CLACK' (366)")
S(add(thump(r_(), 120, 40, 1.0, 0.5, 0.12), 0.5 * nrm(G.whoosh(0.5, r_(), 0.08, 200, 1200, 0.9, 0.15, 0.3))), F(368), 0.15, 0, "pneumatic 'FWOOMP' (368)")
dl_ = F(412) - F(372)
dv = add(nrm(mono(G.whoosh(dl_, r_(), 0.4, 3500, 300, 1.0, 0.5, 0.3))), 0.4 * nrm(G.doppler_zing(r_(), dl_)), 0.2 * nrm(G.rattle(dl_, r_(), 25)))
S(sweep_pan(dv, -0.6, 0.6), F(372), 0.12, 0, "capsule drop: descending doppler whoosh down the tube + glassy rattle (372-412)")
S(add(thump(r_(), 140, 60, 1.0, 0.3, 0.06), at(bloop(300, 1000, 0.12, 1.0, 0.04), 0.08)), F(412), 0.13, 0, "capsule lands 'thunk-pop' (412)")
S(G.zap(r_(), 0.35), F(447), 0.12, 0.2, "the ADRENALINE ZAP: crackle + fizzy electric 'BZZT' (447)")
S(G.crackle(r_(), 0.5, 80), F(449), 0.06, -0.2)
for i in range(7):
    S(valve_eek(r_(), 1000 * 2 ** (i / 9)), F(452) + i * (F(474) - F(452)) / 7, 0.06, -0.6 + 0.2 * i, "VALVES CREAKING OPEN: 7 squeaky 'eek's rising in pitch (452-474)" if i == 0 else None)
nfl = ns(F(530) - F(484)); tfl = np.arange(nfl) / SR
surge = lp(colored(nfl, r_(), 1.2), 900) * np.interp(tfl, [0, 0.4, 1.2, tfl[-1]], [0, 1, 0.8, 0]) * (0.7 + 0.3 * np.sin(TAU * 3.2 * tfl) ** 2)
surge = nrm(surge) + 0.5 * nrm(lp(G.bubbles(nfl / SR, r_(), 10, 120, 600, (0.02, 0.06), rise=(1.5, 4)), 1200)[:nfl])
S(surge, F(484), 0.12, 0, "WARM WHOOSH OF BLOOD: rushing 'GLUG-glug' surge (484-530)")
S(lp(G.whoosh(1.0, r_(), 0.4, 150, 700, 1.0, 0.3, 0.05), 1200), F(483), 0.12, 0, "warm whoosh onset (483)")
th_ = tt(1.3); hum_ = (np.sin(TAU * 110 * th_) + 0.4 * np.sin(TAU * 220 * th_)) * np.interp(th_, [0, 0.4, 1.3], [0, 1, 0])
S(hum_, F(516), 0.03, 0, "warm 'hummm' as the window glows (516)")
soft_whoosh(529, 549, 0.07, -0.2, "glide: soft whoosh (529-549)")
for i, tq in enumerate([545, 551]):
    S(add(thump(r_(), 150, 70, 1.0, 0.25, 0.05), 0.6 * G.clank(r_(), 520, 1.0)), F(tq), 0.12, -0.5 + i, "EAR LAMPS ON: two chunky 'CLUNK's (545, 551)" if i == 0 else None)
    S(G.ding(r_(), m2f(84 + 3 * i), 1.0, 1.0), F(tq) + 0.03, 0.05, -0.5 + i, "EAR LAMPS DINGING ON: 'ding' x2 (545, 551)" if i == 0 else None)
tl_ = tt(1.2); S(lp(np.sin(TAU * 100 * tl_) + 0.5 * np.sin(TAU * 200 * tl_), 600) * np.interp(tl_, [0, 0.2, 1.2], [0, 1, 0]), F(553), 0.03, 0, "electric lamp hum (553)")
soft_whoosh(573, 593, 0.07, 0.2, "glide: soft whoosh (573-593)")
S(lp(G.grunt(r_(), 140, 0.3), 2000), F(586), 0.04, 0.3, "worker's strain grunt, formant-synth (586)")
S(G.creak(0.45, r_(), 40, 70, scale=1.2), F(592), 0.06, 0.3, "lever strains (592)")
S(add(G.rubber_snap(r_()), 0.7 * G.clank(r_(), 900, 1.0)), F(604), 0.18, 0.2, "STOP LEVER SNAPPING: metallic 'SPROING-SNAP!' (604)")
S(G.boing(r_(), 260, 0.8), F(607), 0.08, 0.3, "little spring 'boing' (607)")
M(mute_tpt(m2f(55), 0.5, 0.6, r_(), -2), F(621), 0.08, 0.2, None, "worker's tiny sad 'wah' (621)")
S(G.whoosh(F(630) - F(612), r_(), F(626) - F(612), 150, 1100, 1.0, 0.1, 0.2), F(612), 0.12, 0, "PORTAL 3: whoosh into the glowing window (612-628)")
S(bloop(300, 900, 0.18, 1.0, 0.06, 0.2), F(628), 0.09, 0, "warm 'bloop' at the dissolve (628)")
S(crowd_ooh(r_(), 1.2, 10, 60, 6), F(652), 0.12, 0, "'YOU'RE BLUSHING!' crowd 'ooOOOH!' (synthesized formant tones, 652-688)")
S(crowd_ooh(r_(), 0.9, 8, 64, 4), F(674), 0.08, 0)
S(G.hehe(r_(), 600), F(676), 0.04, -0.4, "the cackle (676)")

# ============================ AMBIENCE ============================
def hall_bed(dur, r):
    n = ns(dur); out = G.room_tone(dur, r, 1.2)[:, :n]; out = out / (np.std(out) * 4 + 1e-9)
    t = np.arange(n) / SR; out += ((np.sin(TAU * 120 * t) + 0.3 * np.sin(TAU * 240 * t)) * 0.02)[None, :]
    for k in range(5):
        bb = lp(G.babble(dur, r, float(r.uniform(110, 230)), float(r.uniform(0.95, 1.2)), 3.8, 0.5, 2500), 1800)
        bb = bb / (np.std(bb) + 1e-9) * 0.07; out[k % 2] += bb[:n]; out[1 - k % 2] += 0.4 * bb[:n]
    return fades(out, 0.2, 0.2)
hall = bus(); place(hall, hall_bed(F(180), r_()), 0); place(hall, hall_bed(F(691) - F(622), r_()), F(622))
amb += hall * envf([(0, 0.8), (8, 1), (150, 1), (178, 0), (622, 0), (640, 1), (691, 1), (1015, 1)])[None, :]
ev(0, "AMB: SCHOOL HALL: warm echoey room tone + spotlight hum + low AUDIENCE MURMUR (0-178, 628-691)")
S(lp(G.babble(1.4, r_(), 180, 1.1, 5.5, 0.9, 2500), 2000), F(66), 0.05, -0.3, "AUDIENCE MURMUR swells after the squeak (66-108)")
S(lp(G.babble(1.2, r_(), 140, 1.0, 5.0, 0.9, 2500), 2000), F(70), 0.04, 0.4)
S(cough(r_()), F(130), 0.05, 0.5, "a cough in the hall (130)")
S(G.creak(0.35, r_(), 90, 140), F(170), 0.04, -0.6, "a chair creak (170)")
study = bus(); sd = F(312) - F(172); x = np.zeros((2, ns(sd)))
for k in range(int(sd)): place(x, pan(G.clock_tick(r_(), k % 2 == 1, 1.0), -0.5), k + 0.1, 0.05)
fire = G.crackle(r_(), sd, 25, (1500, 6000)); x += np.stack([fire, np.roll(fire, 900)])[:, :x.shape[1]] * 0.12
bir = nrm(G.bird_chirps(sd, r_(), 0.4, "sparrow")); x[1] += bir[:x.shape[1]] * 0.04
place(study, x, F(172))
amb += study * envf([(0, 0), (172, 0), (182, 1), (300, 1), (312, 0), (1015, 0)])[None, :]
ev(F(176), "AMB: Victorian STUDY: ticking clock, fire crackle, a finch (176-310)")
hq = bus(); place(hq, G.control_hum(F(420) - F(308), r_()), F(308))
amb += hq * envf([(0, 0), (308, 0), (320, 1), (408, 1), (420, 0), (1015, 0)])[None, :]
ev(F(312), "AMB: BRAIN HQ cosy control room: hum + computer blips (312-416)")
cheek = bus(); nc = ns(F(632) - F(410)); cb = np.zeros((2, nc))
wet = lp(colored(nc, r_(), 1.6), 500); cb += np.stack([wet, np.roll(wet, 4000)]) / (np.std(wet) * 6 + 1e-9)
cb += lp(G.heartbeat(nc / SR, r_(), 66), 300)[None, :nc] * 0.25
gl = 0.3 * lp(G.bubbles(nc / SR, r_(), 1.5, 120, 600, (0.02, 0.06), rise=(1.5, 4)), 1500)[:nc]; cb[0] += gl; cb[1] += np.roll(gl, ns(0.3))
place(cheek, fades(cb, 0.2, 0.2), F(410))
amb += cheek * envf([(0, 0), (410, 0), (420, 1), (612, 1), (632, 0), (1015, 0)])[None, :]
ev(F(416), "AMB: CHEEK ROOM: warm wet plumbing + heartbeat throb + gloops (416-628)")
corr = bus(); nd = ns(F(1015) - F(731)); cr = G.office_hum(nd / SR, r_())[:, :nd]; cr = cr / (np.std(cr) * 5 + 1e-9)
kids = lp(G.babble(nd / SR, r_(), 280, 1.4, 4.5, 0.4, 3000), 1200); cr[1] += kids[:nd] / (np.std(kids) + 1e-9) * 0.012
place(corr, fades(cr, 0.3, 0.3), F(731))
amb += corr * envf([(0, 0), (731, 0), (750, 1), (1015, 1)])[None, :]
ev(F(733), "AMB: after-school CORRIDOR: hushed echo, buzzing light, far kids (733-1015)")

# ============================ THE HARD CUT 691 + THE PEAK ============================
for b_ in (mus, amb): cut_window(b_, F(691), F(732))
for b_ in (sfx, hit): cut_window(b_, F(691), F(716))
ev(F(691), "HARD CUT 691: everything cut dead")
dP = 1.2; nP = ns(dP); tP = np.arange(nP) / SR; bw = np.zeros(nP)
for m in (34, 41, 46, 50, 53, 58, 62):
    b = brass(m2f(m), 0.8, 0.95, r_(), "tuba" if m < 45 else "horn", scoop=-90, rel=0.25, fall=-1.5)[:nP]
    bw[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
orch = add(thump(r_(), 110, 38, 1.0, 1.2, 0.25), 0.7 * timpani(m2f(34), 0.9, r_(), 1.2), 0.6 * cymbal(0.9, r_(), 1.6, 1.1))
for m in (58, 65, 70, 74): orch = add(orch, 0.25 * nrm(cello(m2f(m), 0.35, 0.9, r_(), att=0.01, rel=0.2, accent=1.0)))
bw += nrm(orch)[:nP] * 0.8
bw = np.tanh(1.5 * nrm(bw)) * np.interp(tP, [0, 0.5, 1.0, dP], [1, 0.8, 0.25, 0])
H(widen(bw, r_(), 13, 0.9), F(691), 0.6, 0, "THE PEAK STING: huge pop-art brass 'BWAAAM!' + orchestra hit + cymbal crash (691)")
H(kettle_whistle(r_(), F(714) - F(694), 1200, 2400, F(701) - F(694)), F(694), 0.3, 0, "KETTLE WHISTLE from both ears, rising 1.2 -> 2.4 kHz + steam hiss; SCREAMS on 'harder' (694-714)")
b2 = np.zeros(nP)
for m in (36, 43, 48, 52, 55, 60, 64):
    b = brass(m2f(m), 0.6, 1.0, r_(), "tuba" if m < 45 else "stab", scoop=-80, rel=0.2, fall=-2)[:nP]; b2[:len(b)] += nrm(b)
b2 = add(nrm(b2), 0.9 * nrm(add(thump(r_(), 100, 35, 1.0, 1.0, 0.2), 0.8 * cymbal(1.0, r_(), 1.5, 1.2))))[:nP]
b2 = np.tanh(1.8 * nrm(b2)) * np.interp(tP, [0, 0.4, 0.9, dP], [1, 0.7, 0.2, 0])
H(widen(b2, r_(), 11, 0.9), F(700.5), 0.7, 0, "second, BIGGER hit on 'harder' (701)")
tb_ = np.arange(ns(0.9)) / SR
fb = np.interp(tb_, [0, 0.55, 0.9], [160, 520, 560]) * (1 + 0.12 * np.exp(-np.maximum(tb_ - 0.55, 0) / 0.2) * np.sin(TAU * 13 * tb_))
ph = phase(fb); bs = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * np.interp(tb_, [0, 0.03, 0.6, 0.9], [0, 1, 0.9, 0])
H(bs, F(702), 0.16, -0.1, "cartoon 'boing-stretch' (702)")
H(steam_release(r_(), 0.95), F(714), 0.5, 0, "STEAM BLAST: valve 'PSSSHHT' release as the meme fades (714-722)")

# ============================ SFX 716-1015 (the curtain + the turn) ============================
nv = ns(F(730) - F(716))
for p0 in (-0.7, 0.7):
    S(sweep_pan(lp(G.whoosh(nv / SR, r_(), nv / SR * 0.8, 200, 1400, 1.0, 0.15, 0.15), 2500), p0, 0.0), F(716), 0.18, 0,
      "CURTAINS CLOSING: heavy velvet 'SHHHWOOP' from both sides (716-729)" if p0 < 0 else None)
S(add(thump(r_(), 110, 60, 1.0, 0.25, 0.05), 0.4 * nz_burst(r_(), 0.15, 200, 1500, 0.005, 0.04)), F(728.5), 0.12, 0, "soft thump as the curtains meet (729); near-silence 729.5-732")
S(lp(G.whoosh(F(750) - F(732), r_(), 0.3, 300, 2000, 0.9, 0.2, 0.1), 3000), F(732), 0.07, 0, "curtains opening: soft swish (732-750)")
for i in range(6): S(sneaker(r_()), F(735) + i * 0.42, 0.06, -0.2 + 0.08 * i, "BEAN's sneaker footsteps on a polished floor (735-764)" if i == 0 else None)
S(G.creak(0.5, r_(), 60, 100, scale=0.9), F(745), 0.04, 0.5, "PIP's door creak (745)")
S(G.clank(r_(), 300, 0.5), F(757), 0.015, -0.7, "distant janitor's mop bucket (757)")
S(add(G.woodblock(r_(), 420, 1.0, 0.25), 0.6 * thump(r_(), 200, 90, 1.0, 0.25, 0.05)), F(766), 0.14, 0, "THE CORRIDOR BUMP: 'bonk' (766)")
S(add(thump(r_(), 120, 50, 1.0, 0.35, 0.07), G.flap(r_(), 0.2, 0.7, 300, 3000)), F(776), 0.12, 0.2, "papier-mache 'thud' (776)")
S(add(G.chem_fizz(r_(), 0.85), 0.4 * G.bubbles(0.85, r_(), 30, 600, 2500)), F(776), 0.08, 0.3, "fizzy foamy 'FSSHHHH' eruption (776-800)")
S(G.hm(r_(), 210, 0.35), F(772), 0.025, 0.4, "PIP's grumpy 'hmph' (772)")
for i, tq in enumerate([782, 800, 818, 838, 858]): S(G.woodblock(r_(), 900, 0.6, 0.1), F(tq), 0.025, 0.4, "PIP's foot-tap, slow wood block (782-858)" if i == 0 else None)
S(G.boing(r_(), 330, 0.4), F(786), 0.05, -0.2, "TRUST METER pops up: springy 'boing' (786)")
for i in range(10): S(G.clock_tick(r_(), True, 1.0), F(790) + i * 0.16 * (1 + i * 0.02), 0.025, -0.2, "TRUST METER RISING: mechanical 'tick-tick' (790-840)" if i == 0 else None)
S(lp(G.whoosh(0.7, r_(), 0.35, 150, 900, 0.9, 0.2, 0.05), 1800), F(836), 0.05, 0, "BEAN's flush 'fwoomp' (836)")
S(G.ding(r_(), m2f(88), 1.0, 1.6), F(840), 0.1, -0.2, "bright meter 'DING!' as the needle swings to MAX (840)")
for i, tq in enumerate([862, 868]): S(thump(r_(), 220, 160, 1.0, 0.08, 0.015), F(tq), 0.04, 0.1, "two soft 'pat-pat's (862)" if i == 0 else None)
S(squeak(r_(), 1600, 2400, 0.12, 1.0, 50), F(880), 0.025, 0.6, "sneaky sneaker squeak, the teaser slides in (880)")
for i, tq in enumerate([890, 895]): S(squeak(r_(), 2100, 2700, 0.13, 1.0, 45), F(tq), 0.035, 0.4, "smarmy marker 'squeak-squeak' (890-900)" if i == 0 else None)
for j in range(5): S(glock(m2f(96 + 2 * j), 0.5, r_(), 0.4), F(897) + 0.045 * j, 0.015, 0.4, "eyelash flutter twinkles (897)" if j == 0 else None)
S(G.bzzzt(r_(), 0.3), F(902), 0.07, 0, "game-show 'BZZZT' wrong buzzer (902)")
S(G.stamp(r_()), F(905), 0.09, 0, "stamp 'THUNK' on 'fake' (905)")
S(nz_burst(r_(), 0.2, 800, 4000, 0.01, 0.05), F(918), 0.04, -0.2, "BEAN's snicker 'pfft' (918)")
soft_whoosh(918, 940, 0.06, 0.0, "glide: soft whoosh (918-940)")
for i, m in enumerate([67, 64]): S(pluck(m2f(m), 0.7, r_(), 0.5, 0.6), F(951) + 0.2 * i, 0.06, 0.2, "the shrug: two-note 'hm-hm' pluck (951)" if i == 0 else None)
S(G.xray_vwoom(r_(), 0.6), F(958), 0.05, 0, "'Turn red.': warm 'VWOOOM' like a lamp switching on (958)")
for j in range(10): S(glock(m2f(84 + j * 2), 0.4, r_(), 0.5), F(962) + 0.08 * j, 0.012, -0.3 + 0.06 * j, "rising sparkle (962-972)" if j == 0 else None)
S(G.switch_click(r_()), F(973), 0.05, 0.3, "sunglasses 'click' (973)")
for i, m in enumerate([84, 79]): S(fm_bell(m2f(m), 1.4, 0.6, 2.0, 1.2, 0.2, 0.9), F(981) + 0.2 * i, 0.08, 0.1, "WARM BUTTON CHIME (981)" if i == 0 else None)
S(glock(m2f(100), 0.6, r_(), 0.7), F(994), 0.04, 0.3, "the wink 'ting' (994)")

# ============================ ROOMS ============================
IR_MUS = make_ir(0.9, 41, hf=1.3); IR_ROOM = make_ir(0.35, 13, hf=1.6); IR_HALL = make_ir(1.6, 29, hf=1.0)
hallw = envf([(0, 1), (172, 1), (182, 0), (622, 0), (632, 1), (690.9, 1), (691, 0), (731, 0), (750, 0.6), (1015, 0.6)])[None, :]
mus = mus + 0.1 * convolve_st(mus, IR_MUS)[:, :N] + 0.1 * convolve_st(mus * hallw, IR_HALL)[:, :N]
sfx = sfx + 0.08 * convolve_st(sfx, IR_ROOM)[:, :N] + 0.18 * convolve_st(sfx * hallw, IR_HALL)[:, :N]
hit = hit + 0.08 * convolve_st(hit, IR_MUS)[:, :N]
amb = amb + 0.15 * convolve_st(amb * hallw, IR_HALL)[:, :N]
def trim(x): return x[:, :N]
mus, sfx, hit, amb = trim(mus), trim(sfx), trim(hit), trim(amb)
for b_ in (mus, amb): b_[:, ns(F(691)):ns(F(732))] = 0.0                       # no tails across the 691 hard cut
sfx[:, ns(F(691)):ns(F(716))] = 0.0
for b_ in (mus, sfx, amb, hit):                                               # the curtain: near silence 729.5-732
    i0, i1 = ns(F(729.5)), ns(F(732)); b_[:, i0 - ns(0.03):i0] *= np.linspace(1, 0, ns(0.03))[None, :]; b_[:, i0:i1] = 0.0
for b_ in (mus, sfx, amb, hit): b_[:, -ns(0.15):] *= np.linspace(1, 0, ns(0.15))[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -20.0)); SFX_T = float(os.environ.get("SFX_T", -23.0))
HIT_T = float(os.environ.get("HIT_T", -5.0)); AMB_T = float(os.environ.get("AMB_T", -29.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(mus, MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(sfx, SFX_T) * 10 ** ((-7.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-6.0 * duck) / 20))
raw = v + hp(m + s + hm + a, 25)
def limit(x): return limiter(x, -1.4, 0.003, 0.05, 0.002)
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
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at idx", int(np.argmax(mm)))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
