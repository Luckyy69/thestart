# Sound for "Contagious Itch" (ItchShort), Bean Stories: 24.3 s (729 frames @ 30 fps), 48 kHz stereo, N = 1166400.
# Adapted from name-short/audio/build.py; all own synthesis (numpy/scipy, no samples, no downloads, no voice cloning, no real voices,
# no real scratching / yawning recording, no human voice for the yawn or the whistle, no OS / app notification sound). No sfx_gen
# voice functions are used (no vox / yawn / oof / hehe ...): the "yawn" and Brainy's whistle are SLIDE WHISTLES (sine + breath noise).
# Every melody is ORIGINAL. Cues keyed off /home/user/lookmatch/ITCH_BRIEF.md (AUDIO) + src/videos/itch/story.ts (BEAT, CUTS,
# SCRATCH_F, rippleAt (hop 6 f), itchAt, DOMINO_F, BOARD_F, LEVER_F, lampAt, STAMP_F, CLAP_F, memeAt, endAt) + ../voice/words.json.
# THE BED: an original twitchy, playful, slightly suspenseful groove in D minor at 88.89 BPM, EXACTLY 36 beats per loop (beat b at
#   b * 32400 samples), rendered CIRCULAR: pizzicato motif + muted plucks + upright-bass plucks + brushed kit + tense 16th ticks +
#   "tickle" trills (Dm | Gm | A7 | Dm | Bb | Gm | E7 | A7 | A7 -> frame 0's Dm downbeat). Park -> the row (staccato) -> HQ (bleepy
#   arps + tick-tock bass) -> THE PAUSE (thin) -> THE TURN (noir vamp: walking bass, brushes, muted trumpet) -> park (deadpan meme, bed
#   OUT under the claps) -> proud FOLLOW -> A7 landing ON frame 0's Dm + THE HIT (THE LOOP).
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, limiter, reson, modal)
from instruments import (m2f, glock, pluck, pad, brass, chip, fm_bell, cello, celesta, timpani, brush, bassoon, vibes)
import sfx_gen as G
from sfx_gen import thump, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 729
DUR = TOTAL / FPS; N = 1166400
assert TOTAL * SR // FPS == N == 1166400 and abs(DUR - 729 / 30) < 1e-6 and SR == 48000 and ns(DUR) == N
NB = 36
assert N % NB == 0 and N // NB == 32400
BEAT_P = TOTAL / NB; BPM = 60 * FPS / BEAT_P
def bs(b): return int(round(b * N / NB))       # beat -> sample (sample-exact loop grid)
def bf(b): return b * TOTAL / NB               # beat -> frame
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261214 + 729)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS

# ---------------- sections between the hard cuts
CUTS = [0, 208, 290, 587, 729]
LAST = len(CUTS) - 2
WRAP = ns(3.0)
KINDS = ("m", "s", "d", "h", "a", "k", "x")  # music, sfx (room), sfx dry-ish, frame-0 hit, ambience, stingers, bone-dry (claps)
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
def X(x, t, g=1.0, p=0.0, name=None): put("x", x, t, g, p, name)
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
def pan_move(x, p):
    """constant-power pan with a per-sample pan curve p (-1..1)"""
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)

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
def rustle(r, d=0.3, lo=1200, hi=4500):
    n = ns(d); t = np.arange(n) / SR
    env = np.clip(smooth_noise(n, r, 30) * 0.7 + 0.5, 0, 1.4) * np.sin(np.pi * t / d) ** 0.7
    return fades(nrm(bp(r.standard_normal(n), lo, hi, 2)) * env, 0.004, 0.03)
def lamp_hum(n, r):
    t = np.arange(n) / SR
    y = sum(np.sin(TAU * 100 * k * t + k) / k ** 1.2 for k in range(1, 14))
    return lp(y, 2200) * (0.85 + 0.15 * np.sin(TAU * 3.1 * t))
def step(r, f=650):
    y = fit(nrm(G.woodblock(r, f, 1.0, 0.05)), ns(0.06)) * 0.6 + 0.5 * fit(nrm(lp(r.standard_normal(ns(0.03)), 1500) * np.exp(-tt(0.03) / 0.006)), ns(0.06))
    return fades(nrm(y), 0.0003, 0.015)
def zzip(r, d=0.12, f0=1800, f1=5200, rough=True):
    n = ns(d); t = np.arange(n) / SR
    z = band(n, r, lambda T: np.geomspace(f0, f1, len(T)), 0.4, 0.2)
    if rough: z *= 0.55 + 0.45 * np.sign(np.sin(TAU * 140 * t))
    return fades(nrm(z) * np.sin(np.pi * t / d) ** 0.5, 0.002, 0.02)

def scritch(r, d=0.55, strokes=2, f0=2600, rasp=15.0, crisp=1.0, rise=0.0):
    """THE SCRATCH: band-passed noise strokes ("scritch-scritch") with a 12-18 Hz fingernail RASP amplitude comb and a little pitch
       movement per stroke, + sparse nail ticks + a soft skin body. Synthesized; no recording."""
    n = ns(d); t = np.arange(n) / SR; u = t / d
    sph = np.pi * (strokes / d) * t
    stroke = np.abs(np.sin(sph)) ** 0.55
    mv = np.sin(2 * sph) * np.sign(np.sin(sph) + 1e-9)
    fct = f0 * (1 + rise * u) * (1 + 0.18 * mv)
    fc = lambda T: np.interp(T, t, fct)
    z = band(n, r, fc, 0.55 / crisp ** 0.5, 0.1)
    rr = rasp * (1 + 0.12 * smooth_noise(n, r, 3))
    comb = 0.35 + 0.65 * np.abs(np.sin(np.pi * np.cumsum(rr) / SR)) ** 3
    y = nrm(z) * comb * stroke
    y += 0.35 * crisp * nrm(fit(G.crackle(r, d, 90, (f0 * 1.2, min(f0 * 3.5, 14000)), None, 1.0), n)) * stroke ** 2
    y += 0.25 * nrm(lp(r.standard_normal(n), 600)) * stroke * comb
    env = np.clip(u / 0.06, 0, 1) * np.clip((1 - u) / 0.12, 0, 1)
    return fades(nrm(y) * env, 0.004, 0.03)

def ripple(r, d=F(6) + 0.35, m0=84, k=1.0, p0=0.45, p1=-0.4):
    """THE ITCH RIPPLE SHIMMER: a rising glassy chime run + a wobbly tremolo sine that hops (p0 -> p1) and lands with a 'zing' + a
       twitch blip (landing at F(6))"""
    hop = F(6); n = ns(d); t = np.arange(n) / SR
    mono = np.zeros(n)
    for j, m in enumerate((m0, m0 + 3, m0 + 7, m0 + 10, m0 + 12)):
        G._place_mono(mono, celesta(m2f(m), 0.5 + 0.1 * j, r, 0.5) * (0.6 + 0.1 * j), hop * j / 5)
    f = m2f(m0 + 12) * 2 ** (np.clip(t / hop, 0, 1) * 7 / 12) * (1 + 0.03 * np.sin(TAU * 9 * t))
    wob = np.sin(phase(f)) * (0.55 + 0.45 * np.sin(TAU * 11 * t)) * np.interp(t, [0, hop * 0.3, hop, hop + 0.25, d], [0, 0.5, 0.8, 0.0, 0])
    y = nrm(mono) * 0.8 + 0.35 * wob
    land = add(nrm(G.zing(r, 0.32, 3400 * k ** 0.3, 2500)) * 0.35 * k, nrm(G.blip(1500 * (0.9 + 0.2 * k), 2300, 0.07, 1.0, 0.0, 0.2)) * 0.3 * k)
    G._place_mono(y, land, hop)
    p = np.interp(t, [0, hop, d], [p0, p1, p1])
    return fades(pan_move(nrm(y), p), 0.002, 0.06)

def swhistle(r, pts, d, wob=0.0, wob_rate=5.0, breath_=0.08, falter=None):
    """a SLIDE WHISTLE (sine piston whistle + breath hiss; not a voice). pts = [(t, Hz)]; wob = vibrato depth (ratio);
       falter = (t0, t1): from t0 the tune wobbles harder, sags in pitch and breaks into gaps"""
    n = ns(d); t = np.arange(n) / SR
    f = np.interp(t, [p[0] for p in pts], [p[1] for p in pts]) * (1 + wob * np.sin(TAU * wob_rate * t))
    amp = np.ones(n)
    if falter:
        a0, a1 = falter; v = np.clip((t - a0) / (a1 - a0), 0, 1)
        f = f * (1 - 0.18 * v ** 1.5) * (1 + 0.05 * v * np.sin(TAU * 7.5 * t))
        gate = 1 - np.clip(v * 1.6, 0, 1) * (np.sin(TAU * 4.2 * t) < -0.2)
        amp = ndimage.uniform_filter1d(gate.astype(float), ns(0.015))
    ph = phase(f); y = np.sin(ph) + 0.07 * np.sin(2 * ph + 0.3) + 0.025 * np.sin(3 * ph)
    y += bp(r.standard_normal(n), 1500, 7000, 1) * breath_
    env = np.clip(t / 0.03, 0, 1) * np.clip((d - t) / 0.08, 0, 1) * amp
    return fades(y * env, 0.004, 0.03)

def relay(r, f=1400):
    """a chunky relay CLICK"""
    y = fit(nrm(G.switch_click(r)), ns(0.12)) + 0.8 * fit(nrm(G.woodblock(r, f, 1.0, 0.05)), ns(0.12))
    y += 0.5 * fit(at(nrm(G.switch_click(r)), 0.022), ns(0.12))
    return fades(nrm(y), 0.0003, 0.02)
def bwom(r, f):
    """a warm 'bwom' (panel lights up)"""
    t = tt(0.55)
    fr = f * (1 + 0.5 * np.exp(-t / 0.03))
    y = np.sin(phase(fr)) * (1 - np.exp(-t / 0.006)) * np.exp(-t / 0.18) + 0.3 * np.sin(phase(2 * fr)) * np.exp(-t / 0.08)
    return fades(lp(y, 2500), 0.001, 0.08)
def kachunk(r, k=1.0):
    """a heavy mechanical lever 'ka-CHUNK'"""
    y = np.zeros(ns(0.6))
    G._place_mono(y, nrm(add(nrm(G.switch_click(r)), 0.6 * nrm(G.woodblock(r, 1100, 1.0, 0.04)))) * 0.45, 0.0)
    G._place_mono(y, nrm(add(nrm(G.clank(r, 300 * k)), 1.3 * nrm(thump(r, 150, 55, 1.0, 0.25, 0.05)), 0.4 * nrm(G.rattle(0.18, r, 70, None, True)))), 0.055)
    return fades(np.tanh(1.4 * nrm(y)), 0.0003, 0.05)
def clap(r):
    """a DRY, flat, deadpan palm clap: one short noise burst + a low palm body (no reverb, no crowd)"""
    t = tt(0.16)
    z = bp(r.standard_normal(len(t)), 800, 3200, 2) * (1 - np.exp(-t / 0.0008)) * np.exp(-t / 0.014)
    z += 0.25 * bp(r.standard_normal(len(t)), 900, 2600, 1) * np.exp(-t / 0.05) * (t > 0.004)
    body = np.sin(phase(np.geomspace(240, 150, len(t)))) * np.exp(-t / 0.022) * 0.6
    return fades(nrm(z + body), 0.0003, 0.03)
def brass_stab(r, ms, d=0.18, scoop=-12, kind="horn"):
    y = np.zeros(ns(d + 0.3))
    for m in ms: G._place_mono(y, brass(m2f(m), d, 0.85, r, kind, scoop=scoop), 0.0)
    return fades(nrm(y), 0.001, 0.05)
def mute(f, d, vel=0.7, r=None, fall=0.0, wah=0.0):
    """a muted-trumpet-ish synth (horn through a cup-mute formant); wah = 'wah' filter sweep depth"""
    y = G.mute_tpt(f, d, vel, r, fall)
    if wah:
        n = len(y); t = np.arange(n) / SR
        cur = 700 + 1600 * wah * np.clip(t / 0.12, 0, 1) * np.exp(-np.maximum(t - 0.12, 0) / (d * 0.6))
        y = shape(y, lambda T, Fq: 0.25 + np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / np.interp(T, t, cur)[None, :]) / 0.5) ** 2), 1024, 256)[:n]
    return y

# ============================ THE FRAME-0 HIT ============================
def hit0(r):
    """THE FRAME-0 HIT: a tight kick + a comic 'itch' stab (a bright detuned pizzicato cluster) + a crackly 'zzzt' buzz; peak < 40 ms"""
    y = np.zeros((2, ns(0.7)))
    place(y, pan(nrm(thump(r, 170, 45, 1.0, 0.32, 0.07)), 0), 0.0, 1.0)
    cl = np.zeros(ns(0.5))
    for j, (m, dt) in enumerate(((74, -9), (77, 7), (81, -4), (86, 11), (75, 0))):
        G._place_mono(cl, pluck(m2f(m) * 2 ** (dt / 1200), 0.9, r, 0.4, 0.8, 0.12) * (0.5 if m == 75 else 1.0), 0.002 * j)
    place(y, pan(nrm(cl), 0.1), 0.002, 0.6)
    n = ns(0.2); t = np.arange(n) / SR
    zz = np.sign(np.sin(phase(np.interp(t, [0, 0.2], [95, 70])))) * (0.6 + 0.4 * (r.uniform(size=n) > 0.6))
    zz = bp(zz, 600, 7000, 1) * np.exp(-t / 0.06) + 0.4 * nrm(fit(G.crackle(r, 0.2, 200, (2500, 9000), None, 1.0), n)) * np.exp(-t / 0.08)
    place(y, pan(nrm(zz), -0.2), 0.001, 0.4)
    return fades(y / np.abs(y).max(), 0.0003, 0.1)

# ============================ THE BED (ORIGINAL; 36 beats per loop, 4 per bar, 9 bars) ============================
CH = {"Dm": (38, (62, 65, 69)), "Gm": (43, (62, 67, 70)), "A7": (45, (61, 64, 67)), "Bb": (46, (62, 65, 70)), "E7": (40, (62, 64, 68))}
PROG = ["Dm", "Gm", "A7", "Dm", "Bb", "Gm", "E7", "A7", "A7"]
# the twitchy pizzicato motif (beat offset in bar, midi): ORIGINAL
MOT = {0: [(0.5, 74), (0.75, 77), (1.5, 81), (2.0, 79), (2.5, 77), (2.75, 76), (3.5, 74)],
       1: [(0.5, 74), (0.75, 79), (1.5, 82), (2.0, 81), (2.5, 79), (3.25, 74), (3.5, 77)],
       2: [(0.5, 73), (0.75, 76), (1.5, 79), (2.0, 81), (2.5, 79), (3.0, 76), (3.5, 73)],
       3: [(0.5, 77), (0.75, 81), (1.25, 86), (2.0, 84), (2.5, 81), (3.0, 77), (3.5, 74)],
       4: [(0.5, 74), (1.0, 77), (1.25, 82), (2.0, 81), (2.5, 77), (3.0, 74), (3.5, 70)],
       5: [(0.5, 70), (1.0, 74), (1.5, 79), (2.25, 77), (2.5, 74), (3.5, 79)],
       6: [(0.5, 76), (0.75, 80), (1.5, 83), (2.0, 80), (2.5, 76), (3.0, 74), (3.5, 71)],
       7: [(0.5, 73), (1.0, 76), (1.5, 79), (2.0, 82), (2.5, 81), (3.0, 79), (3.5, 76)],
       8: [(0.5, 76), (0.75, 79), (1.5, 81), (2.0, 79), (2.5, 76), (2.75, 73), (3.0, 69), (3.5, 73)]}
TRILL = {1: (81, 82), 4: (77, 79), 8: (73, 74)}     # 'tickle' trills on beat 3.75 -> 4
BEAT_SEC = N / NB / SR
def cadd(buf, x, i0):
    n = x.shape[1]; i0 %= N; e = min(N, i0 + n)
    buf[:, i0:e] += x[:, :e - i0]
    if i0 + n > N: buf[:, :i0 + n - N] += x[:, e - i0:]
def bed_var(b):
    fr = bf(b)
    if fr < 207.5: return "park"
    if fr < 289.5: return "row"
    if fr < 390: return "hq"
    if fr < 444.5: return "pause"
    if fr < 586.5: return "noir"
    if 598 <= fr < 637: return None      # the bed DROPS OUT under the slow claps
    return "park"
def pz(r, m, vel=0.75, short=False):
    return pluck(m2f(m), vel, r, 0.22 if short else 0.42, 0.45, 0.14)
def render_bed(want):
    buf = np.zeros((2, N))
    for bar in range(9):
        root, vo = CH[PROG[bar]]
        for o in np.arange(0, 4, 0.25):
            b = 4 * bar + o
            if bed_var(b) != want: continue
            if want in ("park", "row", "hq"):
                if o in (0.0, 2.0):   # upright-bass pluck (root / fifth) + soft kick
                    m = root + (7 if o == 2.0 else 0)
                    cadd(buf, pan(G.ubass(m2f(m if m >= 36 else m + 12), 0.85, r_(), 0.7), -0.05) * 0.30, bs(b))
                    cadd(buf, pan(nrm(thump(r_(), 110, 46, 1.0, 0.25, 0.05)), 0) * 0.18, bs(b))
                if o == 3.5:          # bass pickup (chromatic approach)
                    nxt = CH[PROG[(bar + 1) % 9]][0]
                    cadd(buf, pan(G.ubass(m2f(nxt - 1 if nxt - 1 >= 36 else nxt + 11), 0.6, r_(), 0.35), -0.05) * 0.17, bs(b))
                if o in (1.0, 3.0):   # brushed snare
                    cadd(buf, pan(fades(brush(0.9, r_(), 0.26, True), 0.003, 0.03), 0.2) * 0.11, bs(b) - ns(0.05))
                    cadd(buf, pan(brush(0.9, r_(), 0.22), 0.2) * 0.09, bs(b))
                acc = (o % 1) in (0.25, 0.75)   # tense 16th ticks (accent on the 'e' and 'a': twitchy)
                cadd(buf, pan(tik(r_(), 3400 if acc else 2900, 1.0), 0.35 if acc else -0.35) * (0.028 if acc else 0.014), bs(b))
                if o in (0.75, 2.75):   # muted-pluck chord stabs (off-beat, sneaky)
                    y = sum(pluck(m2f(m), 0.55, r_(), 0.18, 0.7, 0.3) for m in vo)
                    cadd(buf, pan(fades(lp(y, 3000), 0.0005, 0.03), 0.25) * 0.07, bs(b))
                short = want == "row"
                for fo, m in MOT[bar]:
                    if abs(fo - o) < 1e-6:
                        cadd(buf, pan(pz(r_(), m, 0.8, short), -0.3) * (0.19 if short else 0.16), bs(b))
                if bar in TRILL and abs(o - 3.75) < 1e-6:
                    a, c = TRILL[bar]
                    for j in range(4):
                        cadd(buf, pan(pz(r_(), a if j % 2 == 0 else c, 0.5, True), -0.2) * 0.07, bs(b) + int(j * BEAT_SEC / 16 * SR))
                if want == "hq":     # bleepy synth arp + tick-tock
                    arp = [vo[0] + 12, vo[1] + 12, vo[2] + 12, vo[1] + 12]
                    m = arp[int(round(o * 4)) % 4]
                    cadd(buf, pan(chip(m2f(m), 0.07, 0.5, 0.25, 0.002, 0.03), 0.45 if int(round(o * 4)) % 2 else -0.45) * 0.05, bs(b))
                    if o % 0.5 == 0:
                        cadd(buf, pan(G.woodblock(r_(), 1500 if o % 1 == 0 else 1050, 1.0, 0.05), 0.1) * 0.06, bs(b))
            elif want == "pause":
                if o % 1 == 0:   # thin: tick-tock + a soft bass on 1
                    cadd(buf, pan(G.woodblock(r_(), 1500 if int(b) % 2 == 0 else 1050, 1.0, 0.05), 0.1) * 0.07, bs(b))
                if o == 0.0:
                    cadd(buf, pan(G.ubass(m2f(root + 12 if root < 36 else root), 0.7, r_(), 0.9), 0) * 0.22, bs(b))
            elif want == "noir":
                if o % 1 == 0:   # walking upright bass
                    m = root + {0: 0, 1: 3, 2: 7, 3: 6}[int(o)]
                    cadd(buf, pan(G.ubass(m2f(m if m >= 36 else m + 12), 0.9, r_(), 0.6), -0.05) * 0.32, bs(b))
                if o in (1.0, 3.0):
                    cadd(buf, pan(fades(brush(0.9, r_(), 0.32, True), 0.003, 0.03), 0.25) * 0.12, bs(b) - ns(0.07))
                    cadd(buf, pan(brush(0.9, r_(), 0.25), 0.25) * 0.10, bs(b))
                if o in (0.0, 1.5, 2.0, 3.5):   # swung hat
                    cadd(buf, pan(nrm(G.hat(r_(), 1.0, 0.09, 0.03)), 0.4) * 0.025, bs(b) + (ns(0.1) if o % 1 else 0))
    return buf
BEDS = {k: render_bed(k) for k in ("park", "row", "hq", "pause", "noir")}
tN = np.arange(N) / SR; FR = tN * FPS
gM = np.interp(FR, [0, 88, 92, 140, 160, 590, 597, 600, 637, 640, 729],
               [1, 1, 0.8, 0.8, 1, 1, 0.9, 0.0, 0.0, 1.15, 1.0])
BED = sum(BEDS.values()) * gM[None, :]
ev(0, f"MUSIC: THE BED (original twitchy, playful, suspenseful groove, D minor, {BPM:.2f} BPM, 36 beats / loop: pizzicato motif + muted-pluck stabs + upright-bass plucks + brushed kit + tense 16th ticks + 'tickle' trills) ON its downbeat at frame 0, circular")
ev(F(208), "MUSIC: HARD CUT 208: the same groove, chain-reaction staccato (shorter pizz)")
ev(F(290), "MUSIC: HARD CUT 290: 'control room' variant: bleepy chip arps + tick-tock woodblock")
ev(F(390), "MUSIC: THE PAUSE ~390-444: the bed thins to tick-tock + one bass note per bar")
ev(F(445), "MUSIC: 445-586: THE NOIR VAMP (walking upright bass, brushed snare, swung hat) under the scan")
ev(F(598), "MUSIC: 598-637: the bed DROPS OUT under the slow claps (deadpan); back proud on 'follow' 638; A7 bar 648-728 lands ON frame 0's Dm (THE LOOP)")

SP = np.zeros((2, N))
for m, pn, g in ((62, -0.3, 0.10), (69, 0.3, 0.08)):   # THE STRAIN 166-208: trembling string tremolo, rising
    L = ns(F(208 - 166))
    tr = fit(cello(m2f(m), F(208 - 166), 0.7, r_(), att=0.6, rel=0.05, vib=8.0, trem=13.0, glide=3.0, bright=0.8), L)
    tr = tr * np.interp(np.arange(L) / SR, [0, 0.4, 1.4], [0.3, 0.7, 1.0])
    cadd(SP, pan(fades(tr, 0.02, 0.004), pn) * g, ns(F(166)))
ev(F(166), "MUSIC: 'Feel it yet?' 166-208: THE STRAIN: a trembling string tremolo (D + A, 13 Hz bow tremolo), rising")
for j, m in enumerate((62, 64, 65, 67, 69, 70)):
    cadd(SP, pan(pz(r_(), m, 0.55 + 0.06 * j, True), -0.2) * 0.12, ns(F(200 + 1.3 * j)))
ev(F(200), "MUSIC: the creep 200-208: a sneaky rising pizzicato run -> cut")
for (fr_, m, d, fall) in ((465, 69, 0.45, 0), (480, 70, 0.3, 0), (488, 69, 0.8, -1.0), (525, 65, 0.35, 0), (533, 64, 0.35, 0), (544, 62, 1.0, -2.0)):
    cadd(SP, pan(mute(m2f(m), d, 0.7, r_(), fall), 0.3) * 0.10, ns(F(fr_)))
ev(F(465), "MUSIC: the noir muted-trumpet synth line (original: A-Bb-A fall, F-E-D fall) 465-575")
MUS = BED + SP
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "m")], MUS[:, a_:b_], 0.0, 1.0)

# ============================ AMBIENCE ============================
XL = ns(1.0); nB = N + XL
def circ(x, L):
    y = x[..., :N].copy(); w = np.linspace(0, 1, L)
    y[..., :L] = x[..., :L] * np.sqrt(w) + x[..., N:N + L] * np.sqrt(1 - w); return y
ra = rng(729)
brz = norm2(G.breeze(nB / SR, ra, 1.0, 0.15, 800))
birds = np.stack([fit(G.bird_chirps(nB / SR, ra, 0.35, "sparrow"), nB), fit(G.bird_chirps(nB / SR, ra, 0.25, "sparrow"), nB)])
lark = fit(G.lark(nB / SR, ra, 0.25), nB)
traffic = np.stack([lp(colored(nB, ra, 1.2), 350) for _ in range(2)]) * (0.8 + 0.2 * smooth_noise(nB, ra, 0.2))[None, :]
leaves = np.stack([hp(bp(ra.standard_normal(nB), 2500, 8000, 1), 2000) * np.clip(smooth_noise(nB, ra, 1.2) + 0.2, 0, None) ** 2 for _ in range(2)])
park = 0.55 * brz + 0.16 * norm2(birds) + 0.05 * pan(nrm(lark), 0.5) + 0.25 * norm2(traffic) + 0.10 * norm2(leaves)
park = circ(park, XL)
itch_lvl = np.interp(FR, [0, 90, 96, 111, 117, 130, 136, 165, 172, 208, 587, 700, 724, 729],
                     [0.35, 0.35, 0.5, 0.5, 0.7, 0.7, 0.85, 0.85, 1.0, 1.0, 0.05, 0.05, 0.35, 0.35])
tss = fit(G.crackle(ra, nB / SR, 140, (3000, 9000), None, 1.0), nB)
tss = norm2(tss) + 0.3 * norm2(bp(ra.standard_normal(nB), 4000, 9000, 1)) * (0.5 + 0.5 * np.abs(np.sin(TAU * 6 * np.arange(nB) / SR)))
tss = circ(np.stack([tss, np.roll(tss, ns(0.013))]), XL)
hqa = circ(norm2(G.control_hum(nB / SR, ra)) * 0.7, XL)
relays = np.zeros((2, N)); tm = 0.2
while tm < DUR - 0.1:
    place(relays, pan(G.clock_tick(ra, bool(ra.uniform() < 0.5), 1.0), float(ra.uniform(-0.7, 0.7))), tm, float(ra.uniform(0.2, 0.5))); tm += float(ra.uniform(0.25, 0.9))
room = circ(norm2(G.room_tone(nB / SR, ra, 0.7)), XL)
humL = lamp_hum(N, ra)
gp = ((FR < 290) | (FR >= 587)).astype(float); ghq = ((FR >= 290) & (FR < 445)).astype(float); gpr = ((FR >= 445) & (FR < 587)).astype(float)
lamp_g = np.interp(FR, [0, 447, 449, 451, 470, 729], [0, 0, 0.6, 1.3, 0.8, 0.8]) * gpr
amb = (park * gp + (hqa + 0.25 * norm2(relays)) * ghq + 0.7 * room * gpr + 0.18 * pan(norm2(humL), 0.4) * lamp_g
       + 0.16 * tss * (itch_lvl * gp)[None, :])
for i in range(LAST + 1):
    a_, b_ = ns(F(CUTS[i])), ns(F(CUTS[i + 1]))
    place(B[(i, "a")], amb[:, a_:b_], 0.0, 1.0)
ev(0, "AMB: the park at golden hour (shots 1/2/4, CIRCULAR 728 -> 0): a breeze, synthesized bird chirp tones (sparrow chips + a lark warble), far traffic hush, leaf rustle")
ev(0, "AMB: + the ITCH-LINE crackle (soft filtered 'tsss' zigzag), level = itchAt (0.35 -> 1.0 by 172; 0.05 in shot 4; creeps back 700-724)")
ev(F(290), "AMB: ITCH HQ 290-444: a warm control-room hum + soft relay ticks")
ev(F(445), "AMB: 445-586: a lower, quieter room tone + the lamp's electric hum (swells 447-451)")

# ============================ SFX ============================
# 1 THE PARK (0-207)
H(hit0(r_()), 0.0, 1.0, 0, "THE FRAME-0 HIT under the hook text: tight kick + a bright detuned pizzicato 'itch' cluster + a crackly 'zzzt' buzz (peak < 40 ms), ON the bed downbeat")
D(G.blip(1700, 2600, 0.06, 1.0, 0.0, 0.2), F(26), 0.06, -0.05, "'itchy' 26: the eye-twitch 'blip' ...")
S(G.crackle(r_(), 0.35, 220, (2500, 9000), [(0, 1), (1, 0)], 1.0), F(26), 0.06, 0, "... + an itch-line crackle spike")
S(rustle(r_(), F(12), 1000, 4000), F(51), 0.04, -0.1, "the arm fold 52-62: a cloth rustle")
D(add(nrm(bassoon(m2f(57), 0.16, 0.6, r_())), at(nrm(bassoon(m2f(62), 0.3, 0.6, r_())), 0.17)), F(58), 0.06, 0.25, "'watch' 58: a sly two-note woodwind (A -> D, eyes slide right)")
S(G.whoosh(F(24), r_(), F(11), 300, 1500, 0.9, 0.22, 0.15), F(62), 0.03, 0, "the glide 62-86: a soft whoosh")
for j, (fr_, d, f0, rs, cr) in enumerate(((90, 0.5, 2000, 13.0, 0.6), (111, 0.5, 2900, 16.0, 1.0), (130, 0.85, 2400, 14.5, 1.0))):
    lab = ("head (soft)", "elbow (crisper)", "over the shoulder (longest, most satisfying)")[j]
    S(scritch(r_(), d, (2, 3, 4)[j], f0, rs, cr, 0.1 * j), F(fr_), (0.8, 0.95, 1.1)[j], 0.45,
      f"SCRATCH {fr_}: the stranger's {lab}: band-passed noise 'scritch-scritch' strokes with a {rs:.0f} Hz fingernail rasp comb")
    S(ripple(r_(), m0=79 + 2 * j, k=0.6 + 0.2 * j, p0=0.45, p1=-0.4), F(fr_) + 0.03, (0.16, 0.20, 0.26)[j], 0,
      f"... + an ITCH RIPPLE SHIMMER (rising glassy celesta run + wobbly tremolo) hopping R -> L, landing on BEAN {fr_ + 6} with a 'zing' + twitch blip (louder each time)")
pd = pad([m2f(m) for m in (62, 65, 69, 74)], F(170 - 132), 0.5, r_(), att=0.35, rel=0.5, warm=1400, detune=6)
M(fades(pd, 0.02, 0.2) * 0.06, F(132), 1.0, 0, "130-170: a contented synth 'ahh' pad swell (Dm add-octave, not a voice)")
S(G.whoosh(F(20), r_(), F(9), 300, 1500, 0.9, 0.2, 0.15), F(140), 0.03, 0, "the glide 140-160: a soft whoosh")
for k_ in range(7):
    for o in (0.0, 0.06):
        D(G.blip(1600, 2300, 0.045, 1.0, 0.0, 0.2), F(172) + 0.25 * k_ + o, 0.03, -0.1, "172-200: the eye-twitch 'blip' pairs (4 Hz)" if (k_ == 0 and o == 0) else None)
D(G.drip(r_(), 1400), F(188), 0.05, 0.2, "188: a sweat-drop 'plink'")
# 2 THE DOMINO ROW (208-289)
for j, fr_ in enumerate((210, 222, 227, 238)):
    pn = 0.85 - 0.5 * j
    S(scritch(r_(), 0.32, 2, 2300 + 250 * j, 15.0, 0.9), F(fr_), (0.28, 0.3, 0.42, 0.34)[j], pn,
      "THE DOMINO SCRATCH CHAIN 210 / 222 / 227 / 238: short scratches panned far-right -> near-left ('contagious' 227 the clearest)" if j == 0 else None)
    S(ripple(r_(), m0=81 + 3 * j, k=0.7 + 0.1 * j, p0=pn, p1=pn - 0.4), F(fr_) + 0.05, 0.14 + 0.02 * j, 0,
      "... each with its ripple 'zing' hopping toward the lens (rising pitch)" if j == 0 else None)
yw = swhistle(r_(), [(0, 520), (0.4, 1100), (0.6, 1180), (1.0, 900), (1.5, 420), (1.7, 380)], 1.75, wob=0.025, wob_rate=4.5, breath_=0.12)
S(yw, F(255), 0.20, -0.35, "'yawning' 255: THE YAWN: a synthesized slide-whistle 'yawn' (slow rise, long wobbly fall, breathy; NOT a voice) ...")
M(pan(brass(m2f(50), 0.9, 0.6, r_(), "soft", scoop=-20, fall=-5.0), -0.1) * 0.10, F(262), 1.0, 0, "... + a lazy trombone-ish synth droop under it")
S(swhistle(r_(), [(0, 640), (0.25, 980), (0.4, 1000), (0.8, 520)], 0.85, wob=0.02, breath_=0.12), F(270), 0.10, 0.25, "the caught yawn 270-286: a smaller slide-whistle echo")
# 3 ITCH HQ (290-586)
pw = np.zeros(ns(0.5)); t5 = tt(0.5)
G._place_mono(pw, nrm(thump(r_(), 130, 50, 1.0, 0.25, 0.05)), 0.0)
G._place_mono(pw, np.sin(phase(np.geomspace(1500, 7000, len(t5)))) * np.interp(t5, [0, 0.1, 0.45, 0.5], [0, 0.18, 0.12, 0]), 0.0)
G._place_mono(pw, nrm(G.buzzer(r_(), 0.2, 60)) * 0.3 * ndimage.uniform_filter1d((np.sin(TAU * 18 * tt(0.2)) > 0).astype(float), ns(0.002)), 0.03)
D(fades(pw, 0.0005, 0.04), F(290) + 0.004, 0.14, 0.3, "290-296: the monitor POWER-ON: a CRT 'thunk' + a rising whine + a flicker buzz")
for j, fr_ in enumerate((300, 309)):
    S(lp(hp(scritch(r_(), 0.3, 2, 2000, 15), 900), 3200), F(fr_), 0.05, 0.3, "the replay's tiny scratch sounds 'through the screen' (300, 309)" if j == 0 else None)
D(zzip(r_(), 0.12, 800, 4500, False), F(317), 0.08, 0.3, "'scratch' 318: the ZOOM 'zwip'")
for j, fr_ in enumerate((331, 340, 349, 361, 370, 378)):
    D(relay(r_(), 1200 + 80 * j), F(fr_), 0.10, -0.5 + 0.2 * j, "THE SWITCHBOARD 331 / 340 / 349 / 361 / 370 / 378: a chunky relay CLICK + a warm 'bwom' per panel, rising" if j == 0 else None)
    S(bwom(r_(), m2f(50 + 2 * j)), F(fr_) + 0.005, 0.10, -0.5 + 0.2 * j)
K(G.ding(r_(), m2f(93), 1.0, 1.2), F(349), 0.30, 0, "'ITCH' 349: a brighter 'ding'")
for j, b in enumerate(np.arange(18.75, 22.0, 0.5)):
    fr_ = bf(b)
    if fr_ > 440: break
    f_ = 880 if j % 2 == 0 else 659
    S(G.blip(f_, f_, 0.18, 1.0, 0.0, 0.35), F(fr_), 0.045 * (1 if fr_ < 405 else 0.7), 0.0, "378-440: the ALARM PULSE: a soft two-tone 'bee-boo' synth on the beat" if j == 0 else None)
for j, (fr_, lv) in enumerate([(384, 0), (393, 2), (401, 1), (409, 0), (416, 2), (423, 1), (430, 0), (437, 2)]):
    D(kachunk(r_(), 1 + 0.08 * lv), F(fr_), 0.16, -0.25 + 0.2 * lv, "LEVER PULLS 384-437 (LEVER_F): a heavy 'ka-CHUNK' each ..." if j == 0 else None)
    S(G.boing(r_(), 260 + 30 * lv, 0.4), F(fr_ + 4), 0.035, -0.25 + 0.2 * lv, "... + a spring 'boing' back" if j == 0 else None)
S(riser(r_(), F(20), 400, 5000), F(425), 0.06, 0, "a riser 425-445 into THE TURN")
cr = G.creak(F(3) + 0.1, r_(), 160, 320, rough=0.1, noise=0.04)
S(add(nrm(cr), 0.5 * nrm(swhistle(r_(), [(0, 900), (0.05, 1050), (0.16, 620)], 0.17, breath_=0.02))), F(445), 0.11, -0.3, "'Now' 445: THE LAMP SWING: a creaky swing-arm 'wheee-ooh' 445-447 ...")
kl = np.zeros(ns(0.7))
G._place_mono(kl, nrm(G.switch_click(r_())) * 0.6, 0.0)
G._place_mono(kl, nrm(add(nrm(G.clank(r_(), 210)), 1.4 * nrm(thump(r_(), 120, 40, 1.0, 0.5, 0.11)))), 0.03)
H(fades(np.tanh(1.5 * nrm(kl)), 0.0003, 0.08), F(447), 0.33, -0.2, "447: ... + the LAMP SWING-ON 'KLUNK' thunk (+ hum swell on amb 447-451)")
dun = add(nrm(brass_stab(r_(), [38, 45, 50, 53], 0.55, -15, "tuba")), 0.8 * nrm(timpani(m2f(38), 0.9, r_(), 1.6)), 0.6 * nrm(G.ubass(m2f(38), 1.0, r_(), 1.2)))
nst = np.zeros(ns(2.2))
G._place_mono(nst, nrm(dun), 0.0)
G._place_mono(nst, nrm(mute(m2f(70), 0.25, 0.8, r_())) * 0.4, 0.42)
G._place_mono(nst, nrm(mute(m2f(69), 0.9, 0.8, r_(), fall=-1.0)) * 0.45, 0.62)
K(fades(nst, 0.0005, 0.2), F(449), 0.65, 0, "449: THE NOIR DETECTIVE STING: a low 'dun' (D-minor tuba stab + timpani + bass) then a muted-trumpet Bb -> A fall")
D(G.squeak(r_(), 1500, 2100, 0.1, 1.0, 40), F(452), 0.025, 0.4, "the operator's freeze: a tiny squeak (452)")
for j, fr_ in enumerate(range(455, 479, 3)):
    D(step(r_(), 700 + 70 * (j % 2)), F(fr_), 0.025, 0.4 - 0.05 * j, "the trot 455-478: patter footsteps" if j == 0 else None)
for j, (a_, b_, f0, f1) in enumerate(((482, 494, 520, 380), (506, 516, 430, 330))):
    d = F(b_ - a_); t_ = tt(d); fq = np.geomspace(f0, f1, len(t_)) * (1 + 0.01 * np.sin(TAU * 5 * t_))
    hm_ = np.sin(phase(fq)) + 0.3 * np.sin(phase(fq * 4.01))
    S(fades(hm_ * np.sin(np.pi * t_ / d) ** 0.7, 0.02, 0.05), F(a_), 0.035, -0.2, "the magnifier sweeps 482-494, 506-516: a soft glassy 'hmmm' glide" if j == 0 else None)
for j, (fr_, nm) in enumerate(((496, "NO BUG"), (518, "NO RASH"), (541, "NOTHING"))):
    big = j == 2
    parts = [nrm(G.stamp(r_())), 0.7 * nrm(G.flap(r_(), 0.12, 1.0, 600, 6000)), 0.9 * nrm(thump(r_(), 150, 45, 1.0, 0.35, 0.07))]
    if big: parts += [1.3 * nrm(thump(r_(), 70, 28, 1.0, 1.2, 0.35)), 0.5 * nrm(timpani(m2f(38), 0.9, r_(), 1.4))]
    K(fades(np.tanh(1.4 * nrm(add(*parts))), 0.0003, 0.08), F(fr_), (0.70, 0.75, 0.95)[j], 0.25,
      f"'{nm}' {fr_}: STAMP THUNK: a heavy rubber 'THUNK' + a paper slap + a KICK" + (" + a low boom (the BIGGEST)" if big else ""))
for j, (fr_, m) in enumerate(((560, 69), (567, 64))):
    D(pz(r_(), m, 0.8), F(fr_), 0.07, 0.1, "the shrug 560-567: a two-note 'dunno' pizzicato" if j == 0 else None)
# 4 THE MEME + FOLLOW + THE LOOP (587-728)
S(G.whoosh(F(8), r_(), F(4), 500, 2500, 0.8, 0.1, 0.2), F(589), 0.04, 0.2, "the head turn 589-597: a small whoosh")
wh = [(0, 1175), (0.12, 1175), (0.2, 1480), (0.32, 1320), (0.42, 1175), (0.55, 988), (0.62, 1109), (0.78, 1320), (0.88, 1175),
      (1.0, 1480), (1.1, 1568), (1.3, 1320), (1.57, 1100)]
S(swhistle(r_(), wh, F(637 - 590), wob=0.012, wob_rate=6.0, breath_=0.06, falter=(F(621 - 590), F(637 - 590))), F(590), 0.07, 0.4,
  "590-637: BRAINY's INNOCENT WHISTLE: a synthesized slide whistle (NOT a voice), a breezy wandering original tune, faltering 621-637")
for j, fr_ in enumerate((604, 614, 621)):
    X(clap(r_()), F(fr_), 0.40, -0.05, "THE SLOW CLAPS 604 / 614 / 621: dry, flat, deadpan synth palm claps (noise burst + low body, NO reverb), bed out" if j == 0 else None)
K(fades(mute(m2f(62), 0.25, 0.6, r_(), fall=-0.5, wah=0.6), 0.002, 0.05), F(604) + 0.03, 0.18, 0.3, "604: a small deadpan 'wah'")
wah_ = mute(m2f(63), 1.0, 0.8, r_(), fall=-4.0, wah=1.0)
K(fades(add(nrm(wah_), 0.5 * nrm(brass(m2f(51), 1.0, 0.6, r_(), "tuba", scoop=-10, fall=-4.0))), 0.002, 0.1), F(621) + 0.03, 0.42, 0.25,
  "621: THE BETRAYED DEADPAN STING: a sour 'wah-wahhh' muted-brass synth droop (Eb, falling a major third) as Brainy sweats")
for j, (o, m) in enumerate(((0, 74), (0.12, 78), (0.24, 81))):
    K(pan(add(nrm(brass(m2f(m - 12), 0.1 if j < 2 else 0.5, 0.8, r_(), "horn", scoop=-15)), 0.55 * nrm(glock(m2f(m + 12), 0.7, r_(), 0.8))), 0.1), F(638) + o, 0.34, 0,
      "'follow' 638: a bright proud 'ta-ta-DAA' sting (brass + glock, D major) ..." if j == 0 else None)
S(G.bloop(330, 1300, 0.18, 1.0, 0.06, 0.2), F(639), 0.06, -0.4, "... + the FOLLOW sign 'bloop'")
for j, (fr_, m) in enumerate(((650, 88), (654, 91))):
    D(pluck(m2f(m), 0.6, r_(), 0.25, 0.7, 0.12), F(fr_), 0.04, 0.4, "Brainy's sheepish wave 646-664: a tiny 'tee-hee' pluck pair" if j == 0 else None)
S(G.boing(r_(), 300, 0.6), F(684), 0.06, 0.35, "the hop-in 684-694: a springy 'boing' ...")
D(G.bloop(500, 180, 0.15, 1.0, 0.04, 0.2), F(692), 0.05, 0.1, "... + a soft POP as he sinks into the hair (692)")
for j, fr_ in enumerate((690, 694)):
    S(poof(r_()), F(fr_), 0.05, -0.4, "THE POOF 690-698: two soft 'pff' puffs" if j == 0 else None)
S(rustle(r_(), F(10), 1200, 4500), F(698), 0.03, 0.3, "the arm settles 698-708: a rustle")
S(G.whoosh(F(24), r_(), F(12), 250, 1400, 0.9, 0.25, 0.15), F(694), 0.03, 0, "the glide back 694-718: a soft whoosh")
cb = np.zeros(ns(F(729 - 700)))
for j in range(8):
    G._place_mono(cb, celesta(m2f(74 + [0, 3, 7, 10, 12, 15, 19, 22][j]), 0.3 + 0.07 * j, r_(), 0.4) * (0.3 + 0.1 * j), F(3.4 * j))
tcb = tt(F(29)); tcb = tcb[:len(cb)]
cb[:len(tcb)] += 0.25 * np.sin(phase(np.geomspace(700, 2400, len(tcb)))) * (0.6 + 0.4 * np.sin(TAU * 10 * tcb)) * (tcb / tcb[-1]) ** 2
S(nrm(cb), F(700), 0.12, -0.2, "THE ITCH CREEPS BACK 700-728: a rising ripple shimmer (+ the crackle fading up on amb) building INTO frame 0's HIT (THE LOOP)")

# ============================ ROOMS + CUTS ============================
IR = {"m": (make_ir(0.8, 31, pre=0.012, hf=0.6), 0.10), "s": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.08),
      "d": (make_ir(0.45, 47, pre=0.005, hf=0.6), 0.03), "h": (make_ir(0.6, 17, pre=0.01, hf=0.85), 0.06),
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
for fr_ in CUTS[1:-1]: ev(F(fr_), f"HARD CUT {fr_}: every bus gated (4 ms ramp)")
ev(F(TOTAL) - 0.001, "THE LOOP 728 -> 0: no fade; bed (circular, A7 -> Dm on the grid), park amb + itch crackle (circular) and the creep-back shimmer land on frame 0's HIT + downbeat")
# ============================ MIX ============================
vx, vsr = read_wav(os.path.join(ROOT, "voice", "voice.wav")); assert vsr == SR
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv  # mono voice -> centre, no reverb
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25), mode="wrap"), ns(0.15), mode="wrap")
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.5)); SFX_T = float(os.environ.get("SFX_T", -21.0))
HIT_REL = float(os.environ.get("HIT_REL", 2.0)); AMB_T = float(os.environ.get("AMB_T", -30.0))
STING_REL = float(os.environ.get("STING_REL", 1.5)); CLAP_REL = float(os.environ.get("CLAP_REL", -3.5))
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
hit = rel(BUS["h"], HIT_REL); sting = rel(BUS["k"], STING_REL); clp = rel(BUS["x"], CLAP_REL)
m = carve(to_lufs(BUS["m"], MUS_T) * 10 ** ((-8.0 * duck) / 20))
s = carve(to_lufs(BUS["s"] + BUS["d"], SFX_T) * 10 ** ((-6.0 * duck) / 20))
a = carve(to_lufs(BUS["a"], AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = carve(hit * 10 ** ((-3.0 * duck) / 20), 4.0)
mk = carve(sting * 10 ** ((-3.5 * duck) / 20), 4.0)
cx = clp * 10 ** ((-3.0 * duck) / 20)
m, s, a, hm, mk, cx = (regate(m, BUS["m"]), regate(s, BUS["s"] + BUS["d"]), regate(a, BUS["a"]), regate(hm, BUS["h"]),
                       regate(mk, BUS["k"]), regate(cx, BUS["x"]))
s = s + mk + cx   # stem_sfx = room/dry sfx + stingers + the dry claps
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
for nm, x in stems + [("stings", mk), ("claps", cx)]: print(nm, "max momentary", round(float(np.max(momentary(x * g_, 0.1))), 1), "integrated", round(integrated(x * g_), 1))
for a_, b_, lab_ in [(0, 208, "PARK"), (208, 290, "ROW"), (290, 391, "HQ"), (391, 445, "PAUSE"), (445, 587, "NOIR"), (587, 638, "MEME"), (638, 729, "FOLLOW")]:
    i0, i1 = ns(F(a_)), ns(F(b_))
    print(f"{lab_:8s}", *[f"{nm} {round(integrated(x[:, i0:i1] * g_), 1)}" for nm, x in stems], "mix", round(integrated(mix[:, i0:i1]), 1))
mm = momentary(mix, 0.1); print("mix momentary max", round(float(mm.max()), 1), "at frame", int(np.argmax(mm)) * 3)
mv = momentary(v * g_, 0.1); mo = momentary((hm + s) * g_, 0.1)
for lab_, a_, b_ in (("HIT 0", 0, 6), ("SCR 130", 130, 150), ("YAWN 255", 255, 280), ("ITCH 349", 349, 356), ("LAMP 447", 447, 460),
                     ("BUG 496", 496, 502), ("NOTHING 541", 541, 548), ("CLAP 604", 604, 608), ("WAH 621", 621, 636), ("FOLLOW 638", 638, 645)):
    sl = slice(int(F(a_) / 0.1), int(F(b_) / 0.1) + 1)
    print(lab_, "sfx+hit momentary", round(float(mo[sl].max()), 1), "| voice", round(float(mv[sl].max()), 1))
for t_, nm in sorted(EV, key=lambda e: e[0]): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
