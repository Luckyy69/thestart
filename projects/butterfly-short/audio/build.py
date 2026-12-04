# Sound for "Gut Texts" (ButterflyShort), Bean Stories: 29.333 s (880 frames @ 30 fps), 48 kHz stereo, N = 1408000.
# Adapted from deja-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning,
# no real voices: the audience murmur and the "ooh" are filtered noise, the applause is synthesized noise-burst claps,
# the stomach's "HEY!" is a synth HONK). All melodies are original.
# Cues keyed off /home/user/lookmatch/BUTTERFLY_BRIEF.md (AUDIO), BEAT in src/videos/butterfly/story.ts and ../voice/words.json.
# THE CONCEPT: a fluttery celesta/pizzicato "jitters" score with a 4-note FLUTTER MOTIF (grace-note trills + tremolo) = the
# butterflies; it explodes into a wing swarm at the peak, is switched OFF at the turn, and the gut's voice becomes message PINGS.
# Every hard cut (82, 131, 173, 400, 440, 712) is a per-section buffer with 4 ms ramps. The narration gets NO reverb.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter, reson)
from instruments import (m2f, glock, vibes, musicbox, pluck, pad, cymbal, brush, brass, timpani, celesta, chip, snare,
                         snare_roll, sub_bass, bassoon, fm_bell, church_bell)
import sfx_gen as G
from sfx_gen import thump, nrm, blip

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 880
DUR = TOTAL / FPS; N = 1408000
assert N == ns(DUR) and SR == 48000 and abs(DUR - 29.3333) < 1e-3 and TOTAL * SR // FPS == N == 1408000
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261204 + 33)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
TIME = np.arange(N) / SR

# ---------------- sections between the hard cuts: each is its own buffer (cut DEAD at its end with a 4 ms ramp)
CUTS = [0, 82, 131, 173, 400, 440, 712, 880]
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
def pansweep(x, p0, p1):
    n = len(x); p = np.linspace(p0, p1, n); th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

# ============================ KIT (own synthesis) ============================
def murmur(dur, r, voices=16, muffle=750):
    """a muffled audience murmur through the curtain: band-passed NOISE streams with random 'chatter' amplitude
    wobbles (no formants, no voices), low-passed hard as if behind a heavy curtain"""
    n = ns(dur); out = np.zeros((2, n))
    for _ in range(voices):
        fc = float(r.uniform(260, 1100))
        x = bp(r.standard_normal(n), fc / 1.6, fc * 1.6, 1)
        chat = np.clip(smooth_noise(n, r, float(r.uniform(3.0, 5.5))), 0, None) ** 1.3
        phr = np.clip(0.55 + 0.6 * smooth_noise(n, r, 0.25), 0, 1)
        out += pan(x * chat * phr, float(r.uniform(-0.8, 0.8)))
    out = np.stack([lp(c, muffle, 2) for c in out]) + 0.4 * np.stack([lp(colored(n, r, 1.6), 260) for _ in range(2)])
    return fades(out / (np.abs(out).max() + 1e-9), 0.3, 0.3)
def wings(dur, r, count=30, rate=(9, 15), life=(0.35, 1.1), g_lo=0.3, spread=0.95):
    """a swarm of butterfly wing-flaps: each butterfly = a train of soft papery noise puffs at its own wing rate, wandering pan"""
    n = ns(dur); out = np.zeros((2, n))
    for _ in range(count):
        t0 = float(r.uniform(0, max(0.01, dur - 0.25))); L = min(float(r.uniform(*life)), dur - t0)
        if L < 0.12: continue
        rt = float(r.uniform(*rate)); y = np.zeros(ns(L) + ns(0.06)); tm = 0.0
        lo, hi = float(r.uniform(500, 1100)), float(r.uniform(3000, 6500))
        while tm < L:
            u = tm / L; e = np.sin(np.pi * u) ** 0.7
            k = ns(0.045); tl = np.arange(k) / SR
            puff = bp(r.standard_normal(k), lo, hi, 1) * np.exp(-tl / 0.011) * (1 - np.exp(-tl / 0.003))
            puff += lp(r.standard_normal(k), 450) * np.exp(-tl / 0.008) * 0.35
            G._place_mono(y, puff * e * float(r.uniform(0.6, 1.0)), tm); tm += 1 / rt * float(r.uniform(0.9, 1.1))
        p0 = float(r.uniform(-spread, spread)); p1 = float(np.clip(p0 + r.uniform(-0.6, 0.6), -1, 1))
        s = pansweep(y, p0, p1) * float(r.uniform(g_lo, 1.0)); i = ns(t0); j = min(n, i + s.shape[1]); out[:, i:j] += s[:, :j - i]
    return fades(out, 0.004, 0.02)
def flut_note(m, vel, r, inst=celesta, dur=1.0, grace=True):
    """one 'butterfly' note: a quick grace-note trill (upper neighbour) INTO the note"""
    y = np.zeros(ns(dur + 0.12))
    if grace:
        for k, mm in enumerate((m + 2, m, m + 2)): G._place_mono(y, inst(m2f(mm), vel * 0.45, r, 0.15), 0.026 * k)
    G._place_mono(y, inst(m2f(m), vel, r, dur), 0.078 if grace else 0.0)
    return y
def trem(rate=11.0, depth=0.35): return lambda t: (1 - depth) + depth * (0.5 + 0.5 * np.sin(TAU * rate * t))
def tink(r, f=4200, g=1.0):
    return fades(modal(0.14, [(f, 1.0, 0.03), (f * 1.53, 0.5, 0.017), (f * 2.4, 0.3, 0.009)], r) * g, 0.0003, 0.01)
def boom(r, f=41.0, d=1.0):
    t = tt(d); fr_ = f * (1 + 0.6 * np.exp(-t / 0.035)); ph = phase(fr_)
    y = np.sin(ph) * np.exp(-t / 0.5) + 0.45 * np.sin(2 * ph) * np.exp(-t / 0.35) + 0.25 * np.sin(3 * ph) * np.exp(-t / 0.2)
    y += lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.03) * 0.3
    return fades(np.tanh(1.4 * y) * (1 - np.exp(-t / 0.003)), 0.001, 0.12)
def honk(r, notes=((350, 0.10), (470, 0.30)), bend=0.10):
    """the stomach's 'HEY!' as a comedic synth HONK (a blat that scoops up) — not a voice"""
    def one(f, d):
        n = ns(d); t = np.arange(n) / SR
        ph = phase(f * (1 - bend * np.exp(-t / 0.04)) * (1 + 0.015 * np.sin(TAU * 8 * t)))
        y = sum(np.sin(k * ph + 0.3 * k) / k ** 0.7 for k in range(1, 22))
        y = np.tanh(2.0 * nrm(peq(bp(y, 220, 4500, 1), 1100, 8, 1.3)))
        return y * np.interp(t, [0, 0.012, d - 0.05, d], [0, 1, 0.85, 0])
    y = np.zeros(1); t0 = 0.0
    for f, d in notes: y = add(y, at(one(f, d), t0)); t0 += d + 0.035
    return fades(y, 0.002, 0.03)
def handbell(r, f=1180.0, d=1.6):
    """a big brass handbell CLANG: bell partials + a clapper knock"""
    y = church_bell(f, r, d, 1.0) + modal(d, [(f * 5.4, 0.25, 0.15), (f * 6.8, 0.15, 0.1)], r)
    t = tt(d); y += hp(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.002) * 0.6
    return fades(y, 0.0004, 0.2)
def ratchet(d, r, r0=9, r1=26):
    n = ns(d); y = np.zeros(n + ns(0.05)); tm = 0.0
    while tm < d:
        u = tm / d; c = modal(0.04, [(float(r.uniform(2300, 2700)), 1.0, 0.005), (float(r.uniform(4200, 5200)), 0.5, 0.003), (900, 0.4, 0.006)], r)
        G._place_mono(y, c * (0.6 + 0.4 * u), tm); tm += 1 / (r0 + (r1 - r0) * u ** 1.5)
    return fades(y[:n], 0.001, 0.01)
def whoop(r, d=0.45):
    t = tt(d); f = np.interp(t, [0, d * 0.7, d], [420, 1150, 1050]); ph = phase(f)
    y = np.tanh(2.2 * (np.sin(ph) + 0.3 * np.sin(2 * ph))); y = bp(y, 300, 5000, 1)
    return fades(y * np.interp(t, [0, 0.02, d * 0.75, d], [0, 1, 0.9, 0]), 0.003, 0.03)
def putt(d, r, rate=17.0, f=480):
    """a little toy-car 'putt-putt' engine"""
    n = ns(d); y = np.zeros(n + ns(0.05)); tm = 0.0
    while tm < d:
        k = ns(0.04); tl = np.arange(k) / SR
        c = lp(r.standard_normal(k), f) * np.exp(-tl / 0.012) + np.sin(TAU * 95 * tl) * np.exp(-tl / 0.01) * 0.6
        G._place_mono(y, c * float(r.uniform(0.6, 1.0)), tm); tm += 1 / rate * float(r.uniform(0.9, 1.1))
    return fades(y[:n] * env_t(n, [(0, 0), (0.08, 1), (d - 0.15, 1), (d, 0)]), 0.003, 0.02)
def pass_by(r, d=0.7, p0=-0.9, p1=0.9, lo=300, hi=2600):
    """a traffic whoosh passing across the stereo field"""
    w = nrm(G.whoosh(d, r, d * 0.5, lo, hi, 0.8, d * 0.35, 0.2)); return pansweep(w, p0, p1)
def ping2(r, f=1568.0, g2=0.85, d=0.9):
    """a generic soft two-tone message PING (sine bells, not any maker's sound)"""
    def one(ff):
        t = tt(d); return (np.sin(TAU * ff * t) + 0.18 * np.sin(TAU * 2 * ff * t) * np.exp(-t / 0.1)) * np.exp(-t / 0.22) * (1 - np.exp(-t / 0.002))
    return fades(add(one(f), at(one(f * 1.5) * g2, 0.075)), 0.0005, 0.05)
def msg_pop(r, f):
    """a chat bubble 'pop + ding': a tiny wet pop then a bright little ding"""
    pop = G.bloop(f * 0.25, f * 0.6, 0.06, 1.0, 0.02, 0.2)
    t = tt(0.35); dg = np.sin(TAU * f * t) * np.exp(-t / 0.09) * (1 - np.exp(-t / 0.0015)) + 0.2 * np.sin(TAU * 2.76 * f * t) * np.exp(-t / 0.03)
    return fades(add(0.6 * nrm(pop), at(0.9 * dg, 0.018)), 0.0005, 0.03)
def k_blip(r):
    """the brain's single tiny dull 'k': a small low muffled blip"""
    t = tt(0.16); y = np.sin(phase(np.geomspace(380, 300, len(t)))) * np.exp(-t / 0.045) * (1 - np.exp(-t / 0.002))
    return fades(lp(y + 0.15 * np.sin(TAU * 760 * t) * np.exp(-t / 0.02), 1500), 0.001, 0.03)
def vibrate(r, pulses=((0.0, 0.32), (0.45, 0.32))):
    """a generic phone vibrate rattle (two buzz pulses on a table)"""
    tot = pulses[-1][0] + pulses[-1][1] + 0.05; n = ns(tot); t = np.arange(n) / SR; y = np.zeros(n)
    for t0, d in pulses:
        k = ns(d); tl = np.arange(k) / SR
        ph = phase(np.full(k, 168.0) * (1 + 0.02 * np.sin(TAU * 3 * tl)))
        motor = np.tanh(3 * np.sin(ph)) + 0.3 * np.sin(2 * ph)
        rattle = bp(r.standard_normal(k), 1500, 6000, 1) * (np.sin(ph) > 0.85) * 1.2
        e = np.interp(tl, [0, 0.015, d - 0.03, d], [0, 1, 1, 0])
        G._place_mono(y, (lp(motor, 2500) * 0.7 + rattle) * e, t0)
    return fades(y, 0.002, 0.02)
def breath_swell(d, r):
    """a calm breath-in / breath-out: airy band-passed noise swelling up and down (no voice)"""
    n = ns(d); t = np.arange(n) / SR
    x = np.stack([bp(colored(n, r, 0.6), 350, 3200, 1) for _ in range(2)])
    x[0] = peq(x[0], 1400, 4, 1.0); x[1] = peq(x[1], 1100, 4, 1.0)
    e = env_t(n, [(0, 0), (d * 0.42, 1.0), (d * 0.52, 0.35), (d * 0.62, 0.8), (d, 0)]) ** 1.5
    return fades(x * e[None, :], 0.05, 0.1)
def claps(dur, r, people=22, env=None):
    """soft synthesized applause: noise-burst claps (resonant noise bursts), no recordings"""
    return G.applause(dur, r, people, env)

# ============================ MUSIC ============================
# the jitters tune: F major, celesta melody with grace-note flutters over pizzicato + a tremolo string pad (original)
JPROG = [(41, [65, 69, 72]), (38, [65, 69, 74]), (46, [65, 70, 74]), (36, [64, 67, 72])]
JMEL = [[(0, 72, 1), (0.5, 77, 0), (1, 76, 0), (1.5, 77, 0), (2, 81, 1), (3, 79, 0)],
        [(0, 77, 1), (0.5, 74, 0), (1, 76, 0), (2, 77, 0), (2.5, 74, 0), (3, 72, 1)],
        [(0, 74, 0), (0.5, 77, 0), (1, 82, 1), (2, 81, 0), (2.5, 79, 0), (3, 77, 0)],
        [(0, 76, 1), (1, 79, 0), (1.5, 76, 0), (2, 72, 0), (3, 74, 1), (3.5, 76, 0)]]
MOTIF = [81, 84, 82, 77]  # THE FLUTTER MOTIF (original)
def jitters(t0, t1, bpm=124, vol=1.0, mel=True, motif_every=0, race=False, padvol=1.0, bar0=0):
    bt = 60 / bpm; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = JPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb), 0.5, r_(), 0.06, 0.25, 1500, 6, trem(12 if not race else 16, 0.45)), tb, 0.10 * vol * padvol)
        for b_, off in ((0, 0), (2, 7)) if not race else ((0, 0), (1, 12), (2, 7), (3, 12)):
            if tb + b_ * bt < t1: M(pluck(m2f(bm + off), 0.8, r_(), 0.5, 0.3, 0.2), tb + b_ * bt, 0.30 * vol, -0.15)
        for b_ in (0.5, 1.5, 2.5, 3.5):
            if tb + b_ * bt < t1:
                for j, m in enumerate(ch): M(pluck(m2f(m), 0.5, r_(), 0.3, 0.6, 0.15), tb + b_ * bt + 0.008 * j, 0.06 * vol, 0.3)
        for b_ in ((1, 3) if not race else (0.5, 1, 1.5, 2.5, 3, 3.5)):
            if tb + b_ * bt < t1: M(brush(0.5, r_(), 0.3), tb + b_ * bt, 0.10 * vol, 0.25)
        if mel:
            for b_, m, fl in JMEL[(k + bar0) % 4]:
                if tb + b_ * bt < t1: M(flut_note(m, 0.7, r_(), celesta, 0.9, bool(fl)), tb + b_ * bt - (0.078 if fl else 0), 0.16 * vol, 0.1)
        if motif_every and k % motif_every == motif_every - 1:
            for j, m in enumerate(MOTIF):
                if tb + j * bt * 0.5 < t1: M(flut_note(m + 12, 0.6, r_(), glock, 0.7), tb + j * bt * 0.5, 0.07 * vol, -0.4 + 0.25 * j)
        k += 1
def motif(t, step, vol, inst=celesta, trans=0, p=0.0, grace=True):
    for j, m in enumerate(MOTIF): M(flut_note(m + trans, 0.6, r_(), inst, 1.2, grace), t + j * step, vol, p + (0.15 if j % 2 else -0.15))

# A HOOK (0-40): backstage jitters + the flutter motif
jitters(0.0, F(40), 124, 1.0, motif_every=2)
ev(0, "MUSIC: A HOOK: nervous-but-cute backstage jitters, F major (celesta melody w/ grace-note flutters, pizzicato, tremolo string pad, brushes) (0-40)")
motif(F(8), 0.11, 0.08, glock, 12, 0.3); ev(F(8), "MUSIC: the FLUTTER MOTIF on glock (8-20)")
# B STRESS ALARM (40-82): the motif races
jitters(F(40), F(82), 152, 0.95, mel=True, motif_every=1, race=True, bar0=2)
ev(F(40), "MUSIC: B gut town: the jitters RACE (152 bpm, double-time pizz + brushes, the motif every bar) (40-82)")

# C HQ (82-131): a tense office pulse: ticking hats, a nervous bassoon line (original)
bt = 60 / 140
for k in range(int((F(131) - F(82)) / (bt / 2)) + 1):
    tq = F(82) + k * bt / 2
    if tq < F(131) - 0.03: M(G.hat(r_(), 0.5 if k % 2 == 0 else 0.25), tq, 0.10, 0.4)
BSN = [(0, 41, 0.3), (1, 44, 0.3), (2, 43, 0.3), (3, 41, 0.2), (3.5, 40, 0.2), (4, 41, 0.3), (5, 44, 0.3), (6, 46, 0.3), (7, 47, 0.4)]
for b_, m, L in BSN: M(bassoon(m2f(m), L, 0.8, r_()), F(82) + 0.05 + b_ * bt, 0.30, -0.1)
M(pad([m2f(m) for m in (53, 56, 60)], F(131) - F(82), 0.4, r_(), 0.3, 0.2, 900, 9, trem(7, 0.3)), F(82), 0.08)
ev(F(82), "MUSIC: C Brain HQ: tense office pulse (ticking hats 140 bpm, a nervous bassoon line, an uneasy pad) (82-131)")
# D READY (131-173): a drum-roll tension + a low tremolo string
M(pad([m2f(m) for m in (41, 48, 53)], F(173) - F(131), 0.5, r_(), 0.6, 0.1, 700, 8, trem(14, 0.5)), F(131), 0.12)
ev(F(131), "MUSIC: D tension pad, tremolo strings (131-173)")

# E BLOOD RUSHES (173-298): a jaunty road-trip bounce in Bb (tuba, banjo-ish pluck, woodblock) (original)
RPROG = [(46, [62, 65, 70]), (51, [63, 67, 70]), (41, [60, 65, 69]), (46, [62, 65, 70])]
RMEL = [[(0, 70), (0.5, 72), (1, 74), (1.5, 77), (2, 74), (3, 70)], [(0, 75), (1, 74), (1.5, 72), (2, 70), (3, 67)],
        [(0, 69), (0.5, 70), (1, 72), (2, 77), (2.5, 76), (3, 72)], [(0, 74), (1, 70), (2, 65), (2.5, 67), (3, 70)]]
bt = 60 / 134; bar = 4 * bt; t1 = F(297)
for k in range(12):
    tb = F(173) + k * bar
    if tb >= t1: break
    bm, ch = RPROG[k % 4]
    for b_, off in ((0, 0), (2, 7)):
        if tb + b_ * bt < t1: M(brass(m2f(bm - 12 + off), 0.28, 0.75, r_(), "tuba", rel=0.08), tb + b_ * bt, 0.20, -0.1)
    for b_ in (1, 3, 3.5):
        if tb + b_ * bt < t1:
            for j, m in enumerate(ch): M(pluck(m2f(m), 0.7, r_(), 0.35, 0.95, 0.08), tb + b_ * bt + 0.012 * j, 0.07, 0.35)
    for b_ in np.arange(0, 4, 0.5):
        if tb + b_ * bt < t1: M(G.woodblock(r_(), 1250 if b_ % 1 else 950, 0.5, 0.12), tb + b_ * bt, 0.09 if b_ % 1 else 0.14, -0.35)
    for b_, m in RMEL[k % 4]:
        if tb + b_ * bt < t1: M(pluck(m2f(m), 0.7, r_(), 0.5, 0.8, 0.12) + 0.4 * glock(m2f(m + 12), 0.3, r_(), 0.5)[:ns(0.5)], tb + b_ * bt, 0.11, 0.05)
ev(F(173), "MUSIC: E a jaunty road-trip bounce in Bb (tuba, banjo-ish pluck, woodblock, pluck+glock tune) (173-297)")
# F HEY! (298-400): the music drops out; a faint synth '...ey ...ey' echo tail; the shake builds into the peak
for k, (fr_, g) in enumerate([(338, 0.05), (348, 0.03)]):
    M(lp(honk(r_(), ((350, 0.08), (470, 0.2))), 1400 - 300 * k), F(fr_), g, 0.5 * (-1) ** k)
ev(F(338), "MUSIC: a faint synth '...ey ...ey' echo tail of the honk (338-352, music bed only; the voice dry)")
n_ = ns(F(400) - F(382)); tq = np.arange(n_) / SR; u = tq / tq[-1]
shk = np.zeros(n_)
for m in (65, 69, 72, 77):
    f = m2f(m) * 2 ** (2 * u / 12); ph = phase(f)
    shk += lp(sum(np.sin(k * ph + k) / k for k in range(1, 10)), 3000)
shk *= (0.55 + 0.45 * np.sin(phase(14 + 14 * u))) * u ** 1.4
M(fades(shk, 0.05, 0.004), F(382), 0.10, 0)
ev(F(382), "MUSIC: the shake: a rising nervous tremolo (14->28 Hz, +2 st) building INTO the peak (382-400)")

# H THE TURN (440-712): the night city: a cool glowing synth-pad bed, then a pulsing groove (original)
NPROG = [(38, [62, 65, 69, 72, 76]), (34, [62, 65, 69, 74]), (41, [60, 64, 69, 72]), (36, [60, 64, 67, 71])]
M(pad([m2f(m) for m in (50, 57, 62, 65, 69, 76)], F(486) - F(452), 0.55, r_(), 0.8, 0.4, 2200, 10, trem(0.4, 0.2)), F(452), 0.12)
ev(F(452), "MUSIC: the night city: a cool glowing synth-pad Dm9 swells in (452-486)")
def night(t0, t1, bpm, vol, bar0=0, fast=False):
    bt = 60 / bpm; bar = 4 * bt; k = 0
    while t0 + k * bar < t1 - 0.02:
        tb = t0 + k * bar; bm, ch = NPROG[(k + bar0) % 4]
        M(pad([m2f(m) for m in ch], min(bar, t1 - tb) + 0.05, 0.5, r_(), 0.15, 0.4, 2000, 10, trem(0.5, 0.15)), tb, 0.10 * vol)
        for b_ in ((0, 1.5, 2.5) if not fast else (0, 0.5, 1.5, 2, 2.5, 3.5)):
            if tb + b_ * bt < t1: M(sub_bass(m2f(bm), 0.28 if not fast else 0.18, 0.9), tb + b_ * bt, 0.22 * vol)
        arp = [ch[i % len(ch)] + 12 * (i // len(ch)) for i in range(8)]
        for j in range(16):
            tq = tb + j * bt / 4
            if tq < t1: M(fm_bell(m2f(arp[(j * 3) % 8]), 0.5, 0.6, 3.0, 1.2, 0.05, 0.2, r_()), tq, 0.045 * vol * (1.2 if j % 4 == 0 else 0.8), -0.5 + (j % 4) / 3)
        for b_ in (1, 3) if not fast else (0.5, 1, 1.5, 2.5, 3, 3.5):
            if tb + b_ * bt < t1: M(tink(r_(), float(R.choice([3800, 4500, 5200, 6100]))), tb + b_ * bt, 0.05 * vol, float(R.uniform(-0.8, 0.8)))
        if fast:
            for b_ in (0, 1, 2, 3):
                if tb + b_ * bt < t1: M(G.bassdrum(r_(), 0.8), tb + b_ * bt, 0.10 * vol)
        k += 1
night(F(486), F(616), 112, 1.0)
ev(F(486), "MUSIC: I THE SECOND BRAIN: wondrous pulsing synth groove (FM mallet arps, soft electric sub bass, synapse tinks) 112 bpm (486-616)")
night(F(616), F(711.5), 140, 1.05, bar0=0, fast=True)
ev(F(616), "MUSIC: J TEXTING: the groove speeds up to 140 bpm (+ soft kick, double tinks) (616-712)")

# K THE BUTTON (712-880)
jitters(F(712), F(776), 120, 0.65, motif_every=0)
ev(F(712), "MUSIC: K backstage again: the jitters tune, softer (712-776)")
motif(F(785), 0.27, 0.10, musicbox, 0, 0.0, grace=False)
ev(F(785), "MUSIC: the flutter motif returns SLOW and gentle, in tune (music box, 785-800)")
WALK = [(804, 41, [53, 60, 65, 69, 72]), (818, 40, [52, 60, 64, 69, 72]), (830, 46, [53, 58, 62, 65, 70, 74]), (840, 48, [52, 55, 60, 64, 67, 72])]
for i, (fr_, bm, ch) in enumerate(WALK):
    L = F(WALK[i + 1][0] if i + 1 < len(WALK) else 848) - F(fr_)
    M(pad([m2f(m) for m in ch], L + 0.1, 0.6, r_(), 0.12, 0.35, 1300, 7), F(fr_), 0.17)
    M(sub_bass(m2f(bm), L, 0.8), F(fr_), 0.16)
    for j, m in enumerate(ch[1:]): M(pluck(m2f(m), 0.6, r_(), 1.2, 0.4, 0.13), F(fr_) + 0.03 * j, 0.06, -0.3 + 0.15 * j)
for b_, m in [(804, 72), (809, 74), (813, 77), (818, 76), (826, 72), (830, 77), (835, 81)]: M(glock(m2f(m), 0.6, r_(), 0.9), F(b_), 0.06, 0.2)
ev(F(804), "MUSIC: the warm, confident walk-out: stage-light chords (strings pad + piano pluck + sub), a glock line (804-848)")
fin = [41, 53, 60, 65, 67, 69, 72, 77]
M(pad([m2f(m) for m in fin], F(876) - F(848), 0.65, r_(), 0.15, 0.06, 1500, 7), F(848), 0.18)
for j, m in enumerate(fin[1:]): M(pluck(m2f(m), 0.6, r_(), 1.0, 0.4, 0.13), F(848) + 0.035 * j, 0.06, -0.3 + 0.1 * j)
M(glock(m2f(84), 0.5, r_(), 1.0), F(850), 0.05, 0.3)
ev(F(848), "MUSIC: a warm final chord, Fadd9 (848-878)")

# ============================ SFX ============================
# A HOOK + IRIS
S(G.gulp(r_(), 1.0), F(14), 0.30, 0.0, "BEAN's gulp (a cartoon 'glk', 14)")
S(G.whoosh(F(14), r_(), F(10), 300, 3800, 0.8, F(4), 0.25), F(26), 0.45, 0.0, "the TUMMY IRIS: a soft rising whoosh (26-40)")
S(add(G.bloop(160, 520, 0.22, 1.0, 0.07, 0.2), at(G.bloop(220, 640, 0.14, 0.5, 0.05), 0.11)), F(27), 0.40, 0.0, "... + a soft wet 'blup' (27)")
sh = np.zeros((2, ns(1.2)))
for i, m in enumerate([77, 81, 84, 86, 89, 93, 96]): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.6), -0.6 + 0.2 * i), 0.055 * i, 0.5 + 0.08 * i)
S(sh, F(29), 0.30, 0, "... + a rising glock shimmer into the tummy (29-40)")
# B STRESS ALARM
for k, (fr_, g) in enumerate([(55, 1.0), (61, 0.7), (67, 0.5), (73, 0.33), (78, 0.22)]):
    S(handbell(r_(), 1180 if k % 2 == 0 else 1050, 1.4), F(fr_), 0.62 * g, 0.15 * (-1) ** k, "STRESS ALARM: a big brass handbell CLANG (55) + decaying swing clangs (61, 67, 73, 78)" if k == 0 else None)
S(G.alarm_bell(0.55, r_(), 1850), F(55), 0.16, -0.3, "... + a short electric alarm ring (55-71)")
S(G.squeak(r_(), 1100, 1700, 0.14, 1.0), F(58), 0.18, 0.3, "a tiny 'eep' squeak from the stomach (58)")
# C HQ
S(G.gulp(r_(), 1.3), F(95), 0.30, 0.1, "the officer's GULP (95)")
S(G.slide_whistle(r_(), [(0, 420), (0.25, 300), (0.4, 260)], 0.4), F(99), 0.07, -0.2, "... + a little nervous slide (99)")
S(ratchet(F(124) - F(110), r_()), F(110), 0.28, 0.2, "the RUN! lever: a ratchet click-click-click accelerating (110-124)")
S(G.whoosh(F(5), r_(), F(4.2), 200, 2400, 0.8, 0.05, 0.2), F(122), 0.35, 0.0, "... the lever swings (122-127)")
clunk = add(G.slam(r_()), 0.9 * boom(r_(), 46, 0.6), 0.5 * G.clank(r_(), 380), 0.4 * G.stamp(r_()))
D(np.tanh(1.3 * nrm(clunk)), F(127), 0.95, 0.0, "a huge 'KA-CHUNK' lever CLUNK (127)")
D(whoop(r_()), F(128), 0.18, 0.2, "... + a short alarm 'WHOOP' (128-131)")
# D READY
nroll = np.zeros(ns(F(173) - F(131)) + ns(0.3))
for tq, v in snare_roll(0.0, F(172) - F(131), 0.15, 0.75, r_(), 26):
    G._place_mono(nroll, snare(v, r_(), 0.12, 1.05, 1.0, True), max(0.0, tq))
D(nroll, F(131), 0.42, 0.15, "the sprinter 'ready' DRUM ROLL, building (131-173)")
tro = np.zeros(ns(1.4) + 1)
for tq, v in snare_roll(0.0, 1.35, 0.2, 0.6, r_(), 18): G._place_mono(tro, timpani(m2f(29), v, r_(), 0.3), max(0.0, tq))
D(tro, F(131), 0.28, -0.15, "... + a low timpani roll under it (131-173)")
S(G.squeak(r_(), 1400, 2300, 0.13, 1.0, 45), F(133), 0.17, -0.3, "a sneaker squeak into the crouch (133)")
kn = np.zeros(ns(F(172) - F(143)))
for j in range(int(len(kn) / SR * 16)):
    G._place_mono(kn, chip(m2f(76 if j % 2 else 77), 0.05, 0.5, 0.5, rel=0.015), j / 16)
S(kn * env_t(len(kn), [(0, 0), (0.15, 1), (0.9, 1), (len(kn) / SR, 0)]), F(143), 0.06, 0.3, "the quivering knees: a tiny wobble trill (143-172)")
# E BLOOD RUSHES: putts, horns, traffic whooshes, sign pings
cars = [(176, -0.6), (183, 0.4), (192, -0.2), (205, 0.7), (214, -0.5), (226, 0.2), (238, -0.7), (252, 0.6), (266, -0.4), (279, 0.5)]
for k, (fr_, p) in enumerate(cars): S(putt(0.9, r_(), float(R.uniform(14, 20)), float(R.uniform(380, 600))), F(fr_), 0.09, p, "the blood-cell cars drive out: little putt-putt engines (176-297)" if k == 0 else None)
horns = [(178, 560, -0.5, 1.0), (188, 660, 0.5, 0.7), (225, 500, -0.3, 1.0), (231, 720, 0.6, 0.9), (279, 600, 0.4, 1.0), (285, 470, -0.6, 0.8), (292, 760, 0.2, 0.7)]
for k, (fr_, f, p, g) in enumerate(horns): S(G.car_horn(r_(), f, 0.16 if k % 2 else 0.22, k % 3 != 2), F(fr_), 0.14 * g, p, "little toy-car 'meep-meep' horns (178-292)" if k == 0 else None)
for k, (fr_, p0, p1) in enumerate([(184, -0.9, 0.7), (199, 0.8, -0.6), (216, -0.7, 0.9), (240, 0.2, -0.95), (255, 0.1, 0.95), (271, -0.9, 0.6), (287, 0.9, -0.8)]):
    S(pass_by(r_(), 0.6, p0, p1), F(fr_), 0.17, 0, "traffic whooshes passing (184-297)" if k == 0 else None)
S(ping2(r_(), 1318.5, 0.8, 0.8), F(248), 0.22, -0.7, "the ARMS sign: a bright 'ping' panned LEFT (248)")
S(ping2(r_(), 1568.0, 0.8, 0.8), F(261), 0.22, 0.7, "the LEGS sign: a 'ping' panned RIGHT (261)")
S(pass_by(r_(), 0.7, 0.0, -1.0, 400, 3000), F(247), 0.20, 0, "... doppler whooshes split at the fork: ARMS left (247), LEGS right (260)")
S(pass_by(r_(), 0.7, 0.0, 1.0, 400, 3000), F(260), 0.20, 0)
# F HEY!
S(G.tumbleweed(F(345) - F(300), r_()), F(300), 0.16, 0.0, "a tumbleweed rustles through the empty square (300-345)")
D(honk(r_()), F(324), 0.42, 0.2, "the stomach's 'HEY!' as a comedic synth HONK (324; not a voice)")
S(wings(F(400) - F(386), r_(), 8, (10, 14), (0.3, 0.45), 0.4, 0.6), F(386), 0.20, 0, "the shake: the first wing-flutters lift off the stomach (386-400)")
S(G.rattle(F(400) - F(385), r_(), 30, np.linspace(0.2, 1, ns(F(400) - F(385)))), F(385), 0.07, 0, "... + a shaking rattle (385-400)")

# ============================ THE PEAK 400-440 (hit section) ============================
def brass_chord(ms, d, cents=0.0, fall=0.0):
    y = np.zeros(ns(d + 0.5))
    for m in ms:
        b = brass(m2f(m + cents / 100), d, 0.98, r_(), "tuba" if m < 45 else "horn", scoop=-70, rel=0.25, fall=fall)[:len(y)]
        y[:len(b)] += nrm(b) * (1.0 if m < 50 else 0.7)
    return y
wa = add(brass_chord([40, 52, 59, 64, 67], 0.15), brass_chord([40, 52, 59, 64, 67], 0.15, 38))
waa = add(brass_chord([39, 51, 58, 63, 66], 0.9, 0, -3.0), brass_chord([39, 51, 58, 63, 66], 0.9, -42, -3.0))
waa *= 1 - 0.35 * (0.5 + 0.5 * np.sin(TAU * 6.5 * np.arange(len(waa)) / SR))
orch = add(thump(r_(), 110, 36, 1.0, 1.0, 0.25), 0.8 * timpani(m2f(28), 0.95, r_(), 1.0))
sting = add(nrm(add(wa, at(waa, 0.2))), 0.9 * nrm(orch), 0.5 * nrm(cymbal(1.0, r_(), 1.4, 1.3)))
H(widen(np.tanh(1.5 * nrm(sting)), r_(), 13, 0.9), F(400), 1.0, 0, "THE PEAK (hard cut 400): a wobbly detuned brass 'WAH-WAAH' + orchestra hit + cymbal")
H(wings(F(439) - F(400), r_(), 70, (9, 17), (0.35, 1.2), 0.35, 0.98), F(400), 0.85, 0, "a frantic SWARM of butterfly wing-flaps, wide stereo (400-439)")
H(wings(F(439) - F(401), r_(), 24, (18, 26), (0.2, 0.5), 0.3, 0.98), F(401), 0.35, 0)
H(add(brass(m2f(31), 0.28, 1.0, r_(), "tuba", scoop=-120, rel=0.08, fall=-5.0), 0.3 * G.bloop(160, 80, 0.25, 1.0)), F(402), 0.55, -0.1, "a cartoon 'URP' cheek-puff blort (402)")
tw = np.arange(0, 1.0, 0.02); sw_pts = [(x, 820 * 2 ** (-0.5 * x) * (1 + 0.22 * np.sin(TAU * 2.2 * x))) for x in tw]
H(G.slide_whistle(r_(), sw_pts, 1.0), F(405), 0.30, 0.25, "a seasick slide-whistle wobble (405-435)")

# ============================ THE TURN + THE SECOND BRAIN + TEXTING ============================
D(G.switch_click(r_()), F(446), 0.40, 0.2, "the light-switch CLICK (446)")
D(G.power_down(r_(), F(458) - F(446) + 0.05, 260, 40), F(446), 0.30, 0, "the sun lamp's power-down 'vmmm' (446-458)")
D(ping2(r_(), 1760.0, 0.7, 0.7), F(452), 0.16, -0.25, "ONE soft ping as the streets glow (452)")
S(G.crackle(r_(), F(486) - F(452), 25, (2500, 8000), [(0, 0), (0.3, 1), (1, 0.7)], 1.0), F(452), 0.07, 0.3, "first network crackles (452-486)")
S(G.whoosh(F(16), r_(), F(14), 150, 4200, 0.9, F(2), 0.3), F(470), 0.40, 0, "the dive: a rising whoosh down the manhole (470-486)")
zz = add(nrm(G.zhoom(r_(), F(10), 60, 300)), 0.5 * nrm(G.sparks(F(10), r_(), 120)) if hasattr(G, "sparks") else np.zeros(1))
S(zz, F(476), 0.50, 0, "the NERVE WIPE: a glassy electric 'ZZHHWOOMP' (476-486)")
sh = np.zeros((2, ns(0.9)))
for i, m in enumerate([86, 89, 93, 96, 98, 101, 105]): place(sh, pan(glock(m2f(m), 0.5, r_(), 0.5), 0.6 - 0.2 * i), 0.05 * i, 0.4 + 0.1 * i)
S(sh, F(486), 0.25, 0, "a sparkling opening shimmer (486-498)")
D(add(G.clank(r_(), 520), at(G.ding(r_(), m2f(88), 0.8, 1.0), 0.08)), F(519), 0.20, 0.3, "the SECOND BRAIN sign 'clank-ding' (519)")
# the rising shimmer on "hundreds of millions" (555-610)
nsh = ns(F(612) - F(555)); shm = np.zeros((2, nsh + ns(0.8))); tq = 0.0; k = 0
while tq < F(610) - F(555):
    u = tq / (F(610) - F(555)); m = 74 + int(u * 26) + int(R.choice([0, 3, 5, 7]))
    place(shm, pan(glock(m2f(m), 0.5, r_(), 0.5), float(R.uniform(-0.9, 0.9))), tq, 0.35 + 0.65 * u); tq += 0.085 - 0.05 * u; k += 1
air = G.whoosh(F(612) - F(555), r_(), (F(612) - F(555)) * 0.9, 1500, 9000, 0.6, 0.15, 0.6)
shm[:, :len(air)] += pan(nrm(air), 0) * 0.5
M(shm / np.abs(shm).max(), F(555), 0.16, 0, "a big rising glittering SHIMMER on 'hundreds of millions' (555-610)")
M(pad([m2f(m) for m in (74, 77, 81, 86)], F(608) - F(555), 0.5, r_(), 1.2, 0.2, 3500, 12), F(555), 0.06)
# TEXTING: typing clatter + the FLOOD of message pops/dings rising up the cable, vs ONE tiny 'k' (680)
S(G.keyboard(F(704) - F(620), r_(), 16), F(620), 0.16, -0.4, "a frantic typing clatter (620-704)")
tq = F(618); k = 0
while tq < F(709):
    if F(676) <= tq < F(686): tq = F(686); continue
    u = (tq - F(618)) / (F(709) - F(618)); f = 900 * 2 ** (1.6 * u + float(R.uniform(-0.15, 0.15)))
    S(msg_pop(r_(), f), tq, 0.20 + 0.10 * u, float(R.uniform(-0.85, 0.85)), "the FLOOD of message 'pop/ding' bubbles rising up the cable (618-709, gap 676-686)" if k == 0 else None)
    tq += max(0.028, 0.11 - 0.085 * u) * float(R.uniform(0.7, 1.3)); k += 1
ev(F(618), f"... {k} message bubbles")
D(k_blip(r_()), F(680), 0.30, 0.0, "the brain's reply: ONE tiny dull 'k' blip back down (680)")

# K THE BUTTON
D(vibrate(r_()), F(735), 0.30, 0.2, "the phone BUZZ: a generic vibrate rattle (735-760)")
D(ping2(r_(), 1396.9, 0.9, 1.2), F(748), 0.22, 0.15, "ONE warm clear ping: the gut's 'u got this' (748)")
S(breath_swell(F(806) - F(780), r_()), F(780), 0.30, 0, "'listen': a calm breath-in/out airy swell (780-806)")
M(pad([m2f(m) for m in (53, 60, 65, 69)], F(804) - F(780), 0.4, r_(), 0.4, 0.3, 900, 6), F(780), 0.08)
D(ping2(r_(), 1568.0, 0.8, 0.9), F(837), 0.12, 0.3, "the last soft ping (837)")
S(wings(0.45, r_(), 1, (10, 11), (0.4, 0.42), 1.0, 0.4), F(839), 0.12, 0, "... + one gentle butterfly flutter (839-846)")

# ============================ AMBIENCE ============================
n0 = ns(F(82))
mu = murmur(F(82), r_()); mu *= env_t(n0, [(0, 1), (F(26), 1), (F(40), 0.2), (F(50), 0), (F(82), 0)])[None, :]
A(mu, 0.0, 0.30, 0, "backstage: a muffled audience murmur through the curtain (filtered noise, no voices) (0-40)")
gt = np.zeros((2, n0)); gt += G.breeze(F(82), r_(), 0.7)[:, :n0] * 0.5
gt += pan(G.bird_chirps(F(82), r_(), 0.6), 0.4)[:, :n0] * 0.35
gg = lp(G.bubbles(F(82), r_(), 5, 120, 500, (0.02, 0.06)), 900); gt += pan(gg, -0.2)[:, :n0] * 0.5
gt *= env_t(n0, [(0, 0), (F(26), 0), (F(40), 1), (F(82), 1)])[None, :]
A(gt, 0.0, 0.25, 0, "gut town: a breeze, little birds, a soft tummy-gurgle bed (26-82)")
A(G.server_hum(F(131) - F(82), r_()), F(82), 0.35, 0, "Brain HQ: a warm machine hum, LED blips (82-131)")
A(murmur(F(173) - F(131), r_()), F(131), 0.30, 0, "backstage: the murmur again (131-173)")
n3 = ns(F(400) - F(173)); tw3 = np.zeros((2, n3))
tw3 += G.breeze(F(400) - F(173), r_(), 0.6)[:, :n3] * 0.4 + pan(G.bird_chirps(F(400) - F(173), r_(), 0.4), -0.3)[:, :n3] * 0.25
tw3 *= env_t(n3, [(0, 1), (F(296) - F(173), 1), (F(300) - F(173), 0.4), (F(400) - F(173), 0.4)])[None, :]
ww = G.western_wind(F(400) - F(296), r_()); wwp = np.zeros((2, n3)); place(wwp, pan(ww, 0.2), F(296) - F(173))
A(tw3 + wwp * 0.8, F(173), 0.30, 0, "gut town breeze + birds (173-298), then the empty square: a lonely wind whistle (296-400)")
n5 = ns(F(712) - F(446)); hum = np.zeros((2, n5)); tq5 = np.arange(n5) / SR
for c in range(2):
    ph = phase(np.full(n5, 50.0 + 0.2 * c)); hum[c] = sum(np.sin(k * ph + k + c) / k ** 1.2 for k in range(1, 9)) * 0.3 + lp(colored(n5, r_(), 1.0), 600) * 0.1
hum *= np.clip((tq5 - 0.25) / 0.8, 0, 1)[None, :]
hum[0] += G.crackle(r_(), F(712) - F(446), 8, (2000, 7000))[:n5] * 0.3; hum[1] += G.crackle(r_(), F(712) - F(446), 8, (2000, 7000))[:n5] * 0.3
A(hum, F(446), 0.22, 0, "the nerve city: a deep electric hum swells + soft crackles (446-712)")
A(G.room_tone(F(446) - F(440), r_()), F(440), 0.05, 0)
n6 = ns(F(880) - F(712)); mu6 = murmur(F(880) - F(712), r_())
mu6 *= env_t(n6, [(0, 1), (F(776) - F(712), 1), (F(784) - F(712), 0.35), (F(804) - F(712), 0.35), (F(812) - F(712), 0.9), (F(830) - F(712), 1.5), (F(846) - F(712), 0.9), (F(876) - F(712), 0)])[None, :]
A(mu6, F(712), 0.30, 0, "backstage murmur; hushes on 'listen', then a soft crowd 'ooh' swell as BEAN walks out (filtered noise, no words) (712-876)")
ap = claps(F(877) - F(846), r_(), 24, env_t(ns(F(877) - F(846)), [(0, 0), (0.25, 1), (0.6, 0.8), (F(877) - F(846), 0)]))
A(nrm(ap), F(846), 0.10, 0, "a final soft applause: synthesized noise-burst claps (846-877)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(1.4, 31, pre=0.015, hf=0.6), 0.30), "s": (make_ir(0.7, 47, pre=0.006, hf=0.5), 0.25),
      "d": (make_ir(0.7, 47, pre=0.006, hf=0.5), 0.10), "h": (make_ir(1.8, 17, pre=0.02, hf=0.85), 0.35)}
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
    b_ = BUS[k]; b_[:, ns(F(878)):] = 0.0; i0, i1 = ns(F(866)), ns(F(878)); b_[:, i0:i1] *= np.linspace(1, 0, i1 - i0)[None, :] ** 2

# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.5)); SFX_T = float(os.environ.get("SFX_T", -21.5))
HIT_T = float(os.environ.get("HIT_T", -8.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.5 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hit = BUS["h"]
hm = carve(hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-3.5 * duck) / 20), 5.0)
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
for a_, b_, lab_ in [(400, 414, "flutter 400-414"), (400, 440, "PEAK 400-440"), (616, 712, "TEXTING"), (320, 340, "HEY")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(lab_, "integrated: voice", round(integrated(v[:, i0:i1] * g_), 1), "hit", round(integrated(hm[:, i0:i1] * g_), 1),
          "sfx", round(integrated(s[:, i0:i1] * g_), 1), "music", round(integrated(m[:, i0:i1] * g_), 1), "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
