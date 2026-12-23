# Sound for "Mint" (WHY MINT MAKES WATER FREEZING), Bean Stories: 846 frames @ 30 fps, 1353600 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture on every build: `node out/mint/cues.mjs` (beats, events, cuts, sensors, lanterns ...) + moves.mjs (hops, steps, flashes, blinks ...) + ../voice/words.json.
# MUSIC: a lazy island band in G, 136 BPM felt as 68, swung: steel pan with a bamboo marimba below, small nylon strings on the off-beats, a round bass, hand drums, a shaker.
#   FREEZING! = the band freezes: a blast, then THE SAME TUNE on chattering ice bars over a chord that stands still. "But the water" = it melts: pitch and all, back into the hot band.
#   THE MINT = a lap steel that slides through a sly little motif (with finger snaps): the hop, TRICKED, the walk, the leaf on the box, the penguin's mint.
#   "Now the weird part" = no beat: E flat, everything sinks with the sun, one swell per lantern. THE SENSORS = a lullaby in A flat, half asleep, then every lamp is one step of a rising run of chimes: ON!
#   THE BRAIN = a mock alarm (two bells on the lamp's flashes, a panicking xylophone), cut dead: "but nothing got cold" = a room, a clock, blinks, one silly ding.
#   THE FIELD = a tiny marching band on the beetles' own steps (the tune as a march), it falls apart at BUGS!   THE BATHROOM = the bright morning version ... the leaf turns ... BUG SPRAY! = everybody, the peak.
#   THE LAST LAUGH = nearly nothing, small dry sounds ... then a snowstorm the size of a penguin: the tune on tiny bells. The loop's pick-up is the hot band again.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it.
# Everything is built on a CIRCULAR time line (845 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter, modal)
from instruments import m2f, pluck, pad, cymbal, celesta, musicbox, fm_bell, sub_bass, glock
import sfx_gen as G
from sfx_gen import thump, bloop, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/mint-short/audio"); os.makedirs(OUT, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/mint/cues.mjs")
if not os.path.exists(CUES): CUES = os.path.join(HERE, "..", "cues.mjs")
def live(script, name):                              # (the picture may be in the middle of a save: try again for a while)
    p = os.path.join(OUT, name)
    for k in range(6):
        e = subprocess.run(["node", script, p], capture_output=True, text=True)
        if e.returncode == 0: return json.load(open(p))
        time.sleep(5)
    sys.exit(f"{script} failed:\n{e.stderr}")
JIT = os.environ.get("JITTER")
def timing():
    c, m = live(CUES, "cues.json"), live(os.path.join(HERE, "moves.mjs"), "moves.json")
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together; what sits on a word stays on it)
        rj = rng(int(JIT)); keep = set(c["words"].values()) | {c["beats"][k] for k in ("still", "laugh", "loopCut", "endF")} | {s["a"] for s in c["shots"]}; mp = {f: int(rj.integers(-2, 3)) for f in range(1, 840)}
        def mv(q):
            if isinstance(q, dict): return {k: (v if k in ("n", "h", "an", "sq", "kick", "in", "r", "c", "x", "high", "who", "w", "id") else mv(v)) for k, v in q.items()}
            if isinstance(q, list): return [mv(x) for x in q]
            return q + mp.get(q, 0) if isinstance(q, int) and q not in keep else q
        for k in ("beats", "events", "hops", "sensors", "cuts", "display", "lanterns"): c[k] = mv(c[k])
        m = mv(m)
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/mint-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (846, 1353600, 64, 48000)
R = np.random.default_rng(20270209); r_ = lambda: rng(int(R.integers(1 << 30)))
SPF = N / TOTAL
def F(f): return f * SPF / SR                       # frame -> s
def Bt(b): return b * N / NB / SR                   # beat -> s
def Bf(b): return b * TOTAL / NB                    # beat -> frame
def fb(f): return f * NB / TOTAL                    # frame -> beat
TIME = np.arange(N) / SR; FR = np.arange(N) / SPF
def envf(pts): return np.interp(FR, [p[0] for p in pts], [p[1] for p in pts])
def bus(): return np.zeros((2, N))
def P(buf, x, t, g=1.0, p=0.0):                     # circular placement
    x = pan(x, p) if np.ndim(x) == 1 else x
    i = np.arange(x.shape[1]) + ns(t)
    if i[0] >= 0 and i[-1] < N: buf[:, i[0]:i[-1] + 1] += g * x
    else: np.add.at(buf, (slice(None), i % N), g * x)
PAD = 2 * SR
def circ(fn, x): return fn(np.concatenate([x[:, -PAD:], x, x[:, :PAD]], axis=1))[:, PAD:PAD + N]
def add(*xs):
    y = np.zeros(max(len(x) for x in xs))
    for x in xs: y[:len(x)] += x
    return y
def at(x, d): return np.concatenate([np.zeros(ns(d)), x])
SY = []                                              # [frame, name, sound (peak 1), gain, pan, how]: how = hit | start | ("peak", first frame): every one is placed, balanced and measured again below
def S(x, f, g, p=0.0, name="", how="hit"): SY.append([f, name, x / (np.abs(x).max() + 1e-12), g, p, how])
def woosh(peak_f, f0, f1, g, lo, hi, p=0.0, name=""):      # a soft air sweep whose loudest point sits on peak_f
    a, b = F(peak_f - f0), F(f1 - peak_f); n = ns(a + b); t = np.arange(n) / SR; e = np.where(t < a, (t / a) ** 2, np.exp(-(t - a) / (b * 0.28))); fc = lambda T: lo * (hi / lo) ** np.interp(T, t, e)
    x = shape(colored(n, r_(), 0.7), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / fc(T)[None, :]) / 0.7) ** 2), 1024, 256); x = ndimage.uniform_filter1d(e, ns(0.01)) * x / (np.sqrt(ndimage.uniform_filter1d(x ** 2, ns(0.06))) + 1e-9)
    S(fades(x, 0.01, 0.04), peak_f, g, p, name, ("peak", f0))
HOP0, GULP, GHOP, GTIP, GOFF, CLONK, STILL, FREEZE, CUBE, TEPID, THAW, THAWED, BURST, NOSNOW, TRICK, WINK, WEIRD, SINK, ROOM, SNORE, WALK, STOP, SLIDE, ON, WINTER, BRAIN, ALARM, ICEW, BUT, SUN, TIP, TIPPED, FIELD, DROP, ARMY, PUFF, BUGS, TURN, FAINT, BATH, BRUSH, BUG, SPRAY, PEEK, FLEE, DOWN, LENS, END, BUB, TELL, SLP, LAB, LAUGH, BOWL, SEEB, SEEL, EAT0, EAT, STORM, BLISS, LC = (BT[k] for k in
    ("mintHop", "mintIn", "glassHop", "glassTip", "glassOff", "glassLand", "still", "freeze", "cube", "tepid", "thaw", "thawed", "burst", "noSnow", "trick", "wink", "weird", "sink", "room", "snore", "mintWalk", "mintStop", "slide", "on", "winter", "brain", "alarm", "ice", "but", "sun", "tip", "tipped", "field", "drop", "army", "puff", "bugs", "turn", "faint", "bath", "brush", "bug", "spray", "peek", "flee", "down", "lens", "end", "bubble", "tell", "slideP", "labelsOff", "laugh", "atBowl", "seeBean", "seeLens", "eat0", "eat", "storm", "bliss", "loopCut"))
EV = C["events"]; SENS = sorted(C["sensors"], key=lambda q: q["f"]); LAMPS = C["lanterns"]; STEPS = MV["steps"]; FLASH = MV["flashes"]
BUTN = min(max(WE["spray"] + 2, SPRAY + 14), END - 3)                 # the foam wobbles, the word is over: the whole band once more

# ============================ HARMONY ============================ (key G, with a lazy flat seventh)
CH = {"G": (43, (7, 11, 2)), "C": (36, (0, 4, 7)), "F": (41, (5, 9, 0)), "D7": (38, (2, 6, 9, 0)), "Am": (45, (9, 0, 4)), "Em": (40, (4, 7, 11)), "Eb": (39, (3, 7, 10)), "Db": (37, (1, 5, 8)), "Ab": (44, (8, 0, 3)), "Fm": (41, (5, 8, 0)), "Bbm": (46, (10, 1, 5)), "E7": (40, (4, 8, 11, 2))}
IB = np.ceil(fb(FREEZE) + .45); HB = np.ceil(fb(THAWED) - .1); MB = np.round(fb(BATH) * 2) / 2       # beats: the ice tune starts, the hot band is back, the morning starts
HARM = sorted([(0, "G"), (Bf(1.5) - 1, "C"), (Bf(3) - 1, "F"), (Bf(4) - 1, "Am"), (Bf(4.75) - 1, "G"), (THAWED - 6, "G"), (Bf(HB + 1.5) - 1, "C"), (WF["you3"] - 1, "D7"), (TRICK - 1, "G"), (Bf(fb(TRICK) + 1.5) - 1, "F"), (WEIRD - 1, "Eb"), (WF["part"] - 1, "Db"), (ROOM - 1, "Ab"), (WF["tiny"] - 1, "Fm"), (WF["sensors"] - 1, "Bbm"), (WALK - 1, "Ab"), (SLIDE - 1, "Eb"), (ON - 1, "Ab"),
        (BRAIN - 1, "Fm"), (FIELD - 1, "C"), (BATH - 1, "C"), (Bf(MB + 1.5) - 1, "F"), (Bf(MB + 3) - 1, "G"), (BRUSH - 1, "Am"), (WF["teeth"] - 1, "D7"), (BUG - 1, "E7"), (SPRAY - 1, "G"), (END - 1, "G"), (Bf(55.5) - 1, "C"), (Bf(57) - 1, "D7"), (Bf(58) - 1, "G"), (LC - 1, "D7")], key=lambda q: q[0])
def chordf(f): f = (f + .01) % TOTAL; return CH[[c for a, c in HARM if f >= a][-1]]
def near(pcs, lo): return [m for m in range(lo, lo + 26) if m % 12 in pcs][:6]

# ============================ THE INSTRUMENTS ============================
def steel(m, d=.7, v=.7):                             # a steel pan: the octave blooms late, the twelfth shimmers, a soft rubber mallet
    f = m2f(m); t = tt(d); q = r_(); w = 1 + .0025 * np.exp(-t / .05); y = sum(a * (1 - np.exp(-t / on)) * np.exp(-t / tau) * np.sin(phase(f * r * w) + q.uniform(0, 6)) for r, a, on, tau in ((1, 1, .002, .30), (2.003, .75 * v, .012, .22), (3.01, .30 * v, .008, .12), (4.02, .22 * v, .004, .07), (5.4, .10 * v, .002, .03)) if f * r < 12000)
    return fades(y + .25 * nrm(lp(q.standard_normal(len(t)), 1400)) * np.exp(-t / .004), .0006, .06)
def bamboo(m, d=.35): f = m2f(m); return fades(modal(d, [(f, 1, .09), (f * 2.76, .35, .03), (f * 5.2, .12, .012)], r_()) + .3 * nrm(lp(r_().standard_normal(ns(d)), 1100)) * np.exp(-tt(d) / .006), .0006, .04)
def nylon(m, d=.5, br=.35): return nrm(pluck(m2f(m), .8, r_(), d, br, .23))
def strum(ms, d=.16, up=False, gap=.011):             # small nylon strings, damped by the hand
    y = np.zeros(ns(d + .08))
    for i, m in enumerate(ms[::-1] if up else ms): G._place_mono(y, nylon(m, d) * np.interp(tt(d), [0, d * .45, d], [1, .6, 0]), i * gap)
    return y
def bassr(m, d=.4): return lp(add(nrm(sub_bass(m2f(m), max(d - .08, .05), .8)), .5 * nrm(pluck(m2f(m), .7, r_(), d, .2))), 1100)
def conga(f=210, d=.25, slap=.3): return fades(modal(d, [(f, 1, .07), (f * 1.52, .35, .035), (f * 2.4, .15, .02)], None, .12, .015) + slap * nrm(bp(r_().standard_normal(ns(d)), 900, 3200, 1)) * np.exp(-tt(d) / .008), .0008, .04)
def lowdrum(): return fades(modal(.4, [(62, 1, .12), (121, .4, .05)], None, .5, .02) + .3 * lp(r_().standard_normal(ns(.4)), 700) * np.exp(-tt(.4) / .008), .0008, .05)
def shaker(d=.07, back=False): t = tt(d); return fades(bp(r_().standard_normal(len(t)), 3800, 8500, 1) * (np.minimum(t / (d * .45), 1) ** 1.5 * np.exp(-np.maximum(t - d * .45, 0) / .012)), .002, .01)
def snap(): return add(nrm(modal(.12, [(1750, 1, .010), (2630, .6, .007)], r_())), .7 * nrm(bp(r_().standard_normal(ns(.12)), 1200, 4200, 1) * np.exp(-tt(.12) / .009)))      # a dry finger snap
def lap(ms, d, vib=.25, br=1.0):                      # a lap steel: one plucked string, a steel bar slides over it. ms = [(share of d, midi)]
    t = tt(d + .12); m = np.interp(t / d, [q[0] for q in ms], [q[1] for q in ms]); m = ndimage.uniform_filter1d(m, ns(.03), mode="nearest") + vib * np.sin(TAU * 5.4 * t) * np.clip((t / d - .45) * 3, 0, 1); ph = phase(m2f(m))
    return fades(sum(np.sin(k * ph + .7 * k) * abs(np.sin(np.pi * k * .19)) / k ** 1.05 * np.exp(-t * k ** .7 / (1.1 * br)) for k in range(1, 13)) * np.interp(t, [0, d, d + .12], [1, .7, 0]), .002, .03)
def icebar(m, d=.7, chat=True):                       # THE FROZEN BAND: a bar of ice, thin and brittle; every note shivers (it strikes itself again and again) and leaves a small crack
    f = m2f(m); q = r_(); one = lambda a: modal(d, [(f, 1, .13), (f * 2.32, .5, .06), (f * 4.25, .28, .03), (f * 6.63, .12, .012)], q) * a; y = one(1)
    if chat:
        for i in range(1, 5): y = add(y, at(one(.55 * .72 ** i), i * .036 + q.uniform(0, .003)))[:ns(d)]
    return fades(add(nrm(y), .20 * nrm(G.crackle(q, .05, 260, (2600, 6000), [(0, 1), (1, 0)], 1))), .0004, .05)
def tine(m, d=1.1): return musicbox(m2f(m), .5, r_(), d) * np.exp(-tt(d) / .4)      # the lullaby
def flute(m, d, m1=None): t = tt(d); ph = phase(m2f(m + ((m1 if m1 is not None else m) - m) * (t / d) ** 1.4)); return fades((np.sin(ph) + .22 * np.sin(2 * ph) + .05 * np.sin(3 * ph) + .10 * nrm(bp(r_().standard_normal(len(t)), 2500, 6000, 1))) * np.minimum(t / .008, 1) * np.interp(t / d, [0, .7, 1], [1, .85, 0]), .002, .01)      # a tin whistle for beetles
def tuba(m, d, m1=None): t = tt(d); ph = phase(m2f(m + ((m1 if m1 is not None else m) - m) * (t / d) ** 1.3)); return fades(lp(np.tanh(1.6 * (np.sin(ph) + .6 * np.sin(2 * ph) + .3 * np.sin(3 * ph))) * np.minimum(t / .012, 1) * np.interp(t / d, [0, .6, 1], [1, .8, 0]), 900), .003, .015)
def snare(d=.09): return fades(add(nrm(modal(d, [(390, 1, .018), (610, .5, .012)], r_())), .8 * nrm(bp(r_().standard_normal(ns(d)), 1800, 6000, 1) * np.exp(-tt(d) / .022))), .0006, .015)
def brass(m, d, br=1.0): t = tt(d); ph = phase(m2f(m - .8 * np.exp(-t / .02))); e = np.minimum(t / .012, 1) * np.interp(t / d, [0, .15, .7, 1], [1, .75, .6, 0]); q = r_(); return fades(sum(np.sin(k * ph + q.uniform(0, 6)) / k * np.exp(-((k - 1) / (7 * br * (.4 + .6 * e))) ** 2) for k in range(1, 16) if k * m2f(m) < 7000) * e, .002, .03)

# ---- the tune (beat, midi, beats): tested below against well-known ones and the last films
HOOK = [(-.5, 67, .25), (-.25, 69, .25), (0, 74, .7), (.75, 71, .25), (1, 72, .5), (1.5, 79, .9), (2.5, 76, .5), (3, 77, .5), (3.5, 74, .7), (4.25, 69, .25), (4.5, 71, .25), (4.75, 67, .7)]
BACK = [(HB, 74, .7), (HB + .75, 71, .25), (HB + 1, 72, .5), (HB + 1.5, 79, .7)]
OUTRO = [(fb(END) + .02, 74, .45), (55, 71, .25), (55.25, 72, .25), (55.5, 79, .9), (56.5, 81, .5), (57, 78, .5), (57.5, 74, .45), (58, 76, .25), (58.25, 69, .25), (58.5, 71, .25), (58.75, 67, .6)]
MEL = [q for q in HOOK if Bf(q[0]) < STILL - 3] + [q for q in BACK if Bf(q[0]) < WF["you3"] - 2] + [q for q in OUTRO if Bf(q[0]) < LAUGH - 5]
SLY = ((0, 0), (.16, 0), (.2, 3), (.38, 3), (.42, 2), (.58, 1), (.74, 1), (.8, 5), (1, 5))      # THE MINT: up a third, sag by half steps ... and a wink up to the fourth
def sw(b): u = b % .5; return b + (.055 if abs(u - .25) < .01 else 0)      # the lazy swing
#            low drum, congas, shaker, bass, strings
SEC = [(0, (1, 1, 1, 1, 1)), (STILL - 1, (0,) * 5), (THAWED - 3, (.9, .9, 1, 1, .9)), (WF["you3"] - 1, (.3, .6, .6, .7, .4)), (TRICK - 1, (.7, .8, .9, .9, .6)), (WINK + 9, (.4, .5, .6, .6, .4)), (WEIRD - 1, (0,) * 5), (BATH - 1, (.3, .35, .8, .6, 1)), (BUG - 2, (0,) * 5), (END - 1, (1, 1, 1, 1, 1)), (LAB, (.5, .5, .5, .6, .5)), (LAUGH - 1, (0,) * 5), (LC - 1, (1, 1, 1, 1, 1))]
def section(f): f = f % TOTAL; return [s for a, s in SEC if f >= a - .01][-1]
DR, SH, BS, UK, LD = (bus() for _ in range(5))
for q in range(NB * 4):                               # a bar of eight beats felt as four slow ones; the low drum sits lazily on the third
    b = q / 4; s = q % 32; f = Bf(b); K, T, H, B, A = section(f); ro, pcs = chordf(f); tm = Bt(sw(b)); odd = (q // 32) % 2
    if K and s == 16: P(DR, lowdrum(), tm, .46 * K)
    if K and s in (0, 27): P(DR, lowdrum(), tm, .20 * K)
    if K and s == 16: P(DR, nrm(G.woodblock(r_(), 830, 1, .08)), tm, .05 * K, .3)
    if T and s in (3, 10, 13, 22, 26, 30): P(DR, nrm(conga({3: 205, 10: 290, 13: 205, 22: 290, 26: 330, 30: 205}[s], slap=.7 if s == 26 else .25)), tm, {3: .12, 10: .13, 13: .09, 22: .13, 26: .10, 30: .11}[s] * T, (-.35, .35)[s in (10, 22, 26)])
    if H: P(SH, shaker(.075 if s % 4 else .1), tm - .012, H * (.050 if s % 8 == 4 else .034 if s % 2 == 0 else .018), .45)
    if B and s in (0, 6, 11, 16, 22, 28): m = ro + {0: 0, 6: 0, 11: 7 if ro < 42 else -5, 16: 0, 22: 12 if ro < 42 else 7, 28: 7 if ro < 42 else -5}[s]; P(BS, nrm(bassr(m, .42 if s in (0, 16) else .24)), tm + .008, .27 * B * (1 if s in (0, 16) else .75))
    if A and q % 8 == 4: P(UK, nrm(strum(near(pcs, 62)[:4], .15, up=False)), tm, .135 * A, -.35)
    if A and s in (7, 23): P(UK, nrm(strum(near(pcs, 67)[:3], .09, up=True)), tm, .06 * A, -.35)
def sing(q, lead, g=1.0):
    b, m, d = q; t0 = Bt(sw(b)) + .010; P(lead, nrm(steel(m, max(Bt(d) * 1.3, .3))), t0, .155 * g, .15)
    if d >= .65:                                      # long notes roll
        for i in range(1, int(Bt(d) / .085)): P(lead, nrm(steel(m, .3, .5)), t0 + .085 * i, .155 * g * (.42 + .05 * (i % 2)), .15)
    lo = [n for n in near(chordf(Bf(b))[1], m - 24) if n <= m - 15 + 7]; P(lead, nrm(bamboo(lo[-1] if lo else m - 12)), t0, .085 * g, -.25)
for q in MEL: sing(q, LD)
WET = make_ir(.6, 511, hf=1.5); HALL = make_ir(1.9, 523, hf=.9, pre=.03); CAVE = make_ir(2.4, 537, hf=.5, pre=.015)
dry = DR + SH + BS + UK + LD; mus = dry + .07 * circ(lambda z: convolve_st(z, WET), hp(.4 * DR + SH + UK + 1.3 * LD, 300))
full = np.concatenate([mus[:, :ns(F(STILL - 2))], mus[:, ns(F(END)):ns(F(LAUGH - 2))]], 1); g0 = 10 ** ((-17.0 - integrated(full)) / 20); mus *= g0
play = np.array([float(any(section((f + .5) % TOTAL))) for f in range(TOTAL)]); mus *= ndimage.uniform_filter1d(np.repeat(play, int(SPF)), ns(.03), mode="wrap")      # (it stops dead)

# ============================ COLOURS ============================
mus2, big = bus(), bus()
def M(x, f, g, p=0.0, buf=None): P(mus2 if buf is None else buf, nrm(x), F(f), g, p)
def cpad(ms, f0, f1, g, warm=900, att=.4, rel=.4, buf=None):
    x = pad([m2f(m) for m in ms], max(F(f1 - f0) - rel, .1), .6, r_(), min(att, max(F(f1 - f0), .1) * .4), rel, warm); P(mus2 if buf is None else buf, x / np.abs(x).max(), F(f0), g)
def grid(a, b, st_, off=0.0): return np.arange(np.ceil((fb(a) - off) / st_ - .15) * st_ + off, fb(b) - .12, st_)
def slyl(f, f1, root, g, p=-.2, buf=None): M(lap([(u, root + m) for u, m in SLY], F(f1 - f)), f, g, p, buf)
cpad((43, 55, 62, 67), LC, TOTAL + STILL - 2, .026, 700, .3, .05)
# FREEZING!: the whole band hits one chord and stands still in it; the same tune on bars of ice
FRZ = (31, 43, 50, 55, 62, 67, 69, 74, 79)
for i, m in enumerate(FRZ): P(big, nrm(add(nrm(brass(m, .5)) if m > 36 else np.zeros(9), nrm(steel(m, 1.0)) if m > 60 else nrm(bassr(m, .9)))), F(FREEZE) + .003 * i, .30, -.5 + .12 * i)
for i, m in enumerate((86, 91, 93, 98, 103)): P(big, nrm(icebar(m, .9)), F(FREEZE) + .012 * i, .16, (-.7, .6, -.3, .8, 0)[i])
P(big, nrm(add(nrm(lowdrum()), .9 * nrm(thump(r_(), 120, 32, 1, 1.1, .28)))), F(FREEZE), 1.0); P(big, widen(lp(nrm(cymbal(.9, r_(), 1.6, .8)), 9000), r_(), 11, .7), F(FREEZE), .26)
d = F(THAWED - FREEZE); t = tt(d); shiv = 1 + .35 * np.sin(TAU * 13 * t); u_ = np.clip((t - F(THAW - FREEZE)) / F(THAWED - THAW), 0, 1)
for i, m in enumerate((79, 81, 86, 91, 98)): M(fades((np.sin(phase(m2f(m - 7 * u_ ** 2 + .03 * np.sin(TAU * (.7 + .2 * i) * t)))) + .1 * np.sin(phase(m2f(m + 24 - 7 * u_ ** 2)))) * shiv * (1 - u_) * np.minimum(t / .1, 1), .01, .05), FREEZE + 2, .030, (-.8, -.4, .4, .8, 0)[i])      # frozen air: a chord that does not move
ICET = [(b - HOOK[0][0], m, d_) for b, m, d_ in HOOK]
for b, m, d_ in ICET:
    f = Bf(IB + b); melt = np.clip((f - THAW + 2) / max(THAWED - THAW, 1), 0, 1)
    if f < THAWED - 5: M(icebar(m + 12, .7) if melt <= 0 else fades(steel(m + 12, .5), .001, .05), f, .175 - .06 * melt, .25); M(icebar(m + 24, .4, False), f, .075 * (1 - melt), -.4)
# it melts: a chord sags, wobbles and swims back up into the hot band
d = F(THAWED - THAW + 5); t = tt(d); u = t / d; bend = -9 * np.sin(np.pi * u ** .8) ** 2 * (1 - .3 * u) + .5 * np.sin(TAU * 6 * t) * (1 - u)
for i, m in enumerate((55, 59, 62, 67, 71)): M(fades(sum(np.sin(k * phase(m2f(m + bend)) + i) / k ** 1.6 for k in (1, 2, 3, 4)) * (.3 + .7 * u) * np.interp(u, [0, .8, 1], [1, 1, 0]), .08, .02), THAW, .050, -.5 + .25 * i)
# THE MINT: the motif
slyl(HOP0, GULP + 6, 67, .060, -.35); slyl(TRICK + 1, min(WINK + 6, WEIRD - 4), 62, .150)
for k in range(3): M(snap(), TRICK + 8 + k * TOTAL / NB, .10, .3)
cpad((43, 53, 59, 62), TRICK, WEIRD - 3, .035, 800, .05, .1)
# THE WEIRD PART: no beat. Everything sinks with the sun; one backwards swell into every lantern
def sink(m, dm, d): t = tt(d); u = t / d; return fades((lambda ph: np.sin(ph) + .25 * np.sin(2 * ph) + .08 * np.sin(3.01 * ph))(phase(m2f(m + dm * (3 * u ** 2 - 2 * u ** 3) + .12 * np.sin(TAU * 3.1 * t)))) * np.sin(np.pi * np.clip(u, 0, 1)) ** .5 * (1 + .3 * np.sin(TAU * 5.3 * t)), .02, .06)
cpad((27, 39, 51, 58), WEIRD - 1, WF["part"] + 5, .12, 420, .05, .4); cpad((25, 37, 49, 56), WF["part"], ROOM + 2, .11, 420, .3, .2)
for i, (m, dm) in enumerate(((63, -2), (70, -2), (74, -6), (77, -4), (82, -9))): M(sink(m, dm, F(ROOM - WEIRD) - .05 * i), WEIRD + 1 + 1.5 * i, .062 - .006 * i, -.7 + .35 * i)
for i, f in enumerate(LAMPS): x = nrm(steel((75, 79, 82, 86, 87)[i % 5], .5))[::-1]; M(fades(x, .05, .004), f - len(x) / SR * FPS, .045, -.6 + .3 * i)      # (backwards: the peak falls on the lantern)
# THE SENSORS: a lullaby in A flat, half asleep
cpad((44, 56, 60, 63), ROOM, WF["tiny"] + 1, .040, 480, .3, .4); cpad((41, 56, 60, 65), WF["tiny"], SNORE + 1, .040, 480, .3, .4); cpad((46, 53, 58, 61), SNORE, WALK + 1, .040, 480, .3, .4); cpad((44, 51, 60, 63), WALK, SLIDE + 1, .040, 480, .3, .3)
LULL = [(0, 80), (1, 75), (1.5, 77), (2.5, 84), (4, 82), (4.5, 80), (5, 77)]; LB = np.ceil(fb(ROOM) * 2 - .2) / 2
for b, m in LULL:
    if Bf(LB + b) < WALK - 4: M(tine(m), Bf(LB + b), .075, .2); M(tine(m - 12, .9), Bf(LB + b) + .8, .030, -.3)
for i, b in enumerate(grid(ROOM, SLIDE - 4, 1)): f = Bf(b); M(nylon(near(chordf(f)[1], 51)[(0, 2, 1, 2)[i % 4]], .8, .1), f, .040, -.3)
for f in MV["mintSteps"] + [STOP]: M(snap(), f, .055, -.3)
slyl(WALK + 1, SLIDE - 2, 63, .090, -.3)              # the smug one walks in
# the domino run: rising air under the chimes, ON! = the whole room
d = F(WINTER - SLIDE); t = tt(d); u = t / d
for i, m in enumerate((56, 63, 68, 72)): M(fades(sum(np.sin(k * phase(m2f(m + 12 * u)) + i) / k ** 1.5 for k in (1, 2, 3, 5)) * u ** 1.3 * (1 + .3 * np.sin(TAU * (6 + 8 * u) * t)), .02, .02), SLIDE, .042, -.6 + .4 * i)
for i, m in enumerate((44, 56, 63, 68, 72, 75, 80, 84, 87)): M(add(nrm(glock(m2f(m + 12), .7, r_(), 1.0)) if m > 60 else np.zeros(9), nrm(bassr(m, .8)) if m < 60 else nrm(celesta(m2f(m), .7, r_(), .9))), ON + .1 * i, .075, -.6 + .15 * i)
cpad((56, 63, 68, 72, 75, 80), ON, BRAIN, .045, 1700, .02, .1)
for i, b in enumerate(grid(WINTER, BRAIN - 1, .25)): M(glock(m2f((92, 87, 96, 99)[i % 4]), .6, r_(), .3), Bf(b), .038, (-.5, .5)[i % 2])
# THE BRAIN: the watchman dozes (a low hum, a lazy clock) ... the alarm!
cpad((41, 53, 56, 60), BRAIN, ALARM, .060, 500, .05, .05)
for i, b in enumerate(grid(BRAIN + 2, ALARM - 3, .5)): M(G.woodblock(r_(), (900, 720)[i % 2], 1, .07), Bf(b), .065, (-.2, .2)[i % 2])
XY = (77, 78, 80, 83, 84, 83, 80, 78, 77, 74, 72, 71, 72, 74)
for i, f in enumerate(np.arange(ALARM + 2, BUT - 1.5, TOTAL / NB / 4)): M(bamboo(XY[i % 14] + (1 if f > ICEW else 0) * 3, .16), f, .115, (-.4, .4)[i % 2]); M(snare(.05), f, .035 + .03 * (i % 4 == 0), .1)
for i, f in enumerate(np.arange(ALARM, BUT - 1.5, TOTAL / NB / 2)): M(bassr((41, 47)[i % 2], .16), f, .22)
for i, m in enumerate((41, 53, 59, 62, 68, 71)): M(brass(m, .30), ICEW, .090, -.4 + .16 * i)
# "but nothing got cold": NOTHING. (A room, a clock: the effects)      ... one silly little sunny chord when the display shows the sun
M(strum((67, 71, 76, 79), .22, gap=.028), SUN + 2, .055, .25)
# THE MINT FIELD: warm evening air; from far away, on their own steps: a marching band of beetles, two inches tall
cpad((48, 55, 60, 64), FIELD, ARMY + 1, .038, 600, .2, .3); cpad((43, 55, 59, 62), ARMY, PUFF, .030, 600, .2, .05)
near_ = lambda f: float(np.interp(f, [FIELD, DROP, ARMY - 1, ARMY, PUFF], [.18, .42, .55, .95, 1.1]))      # how near they are
STM = STEPS + [PUFF - .01] if STEPS and PUFF - STEPS[-1] > 3 else STEPS
MARCH = [67, 69, 74, 71, 72, 79, 76, 77, 74, 69, 71, 67, 72]; nm_ = len([f for f in STM if f >= ARMY - 1])
for i, f in enumerate(STM):
    v_ = near_(f); e_ = (STM[i + 1] - f) if i + 1 < len(STM) else 5; M(snare(), f, .090 * v_, .1); M(snare(.05), f + e_ * .5, .040 * v_, .15); M(snare(.05), f + e_ * .75, .030 * v_, .15)
    M(tuba((36, 43)[i % 2], F(e_) * .8), f, .150 * v_, -.3)
    if i % 2: M(strum((60, 64, 67), .07, gap=.003), f, .05 * v_, .4)
    k = i - (len(STM) - nm_)
    if k >= -4: g_ = .062 * v_; M(flute(MARCH[(2 * k) % 13] + 17, F(e_) * .5), f, g_, .2); M(flute(MARCH[(2 * k + 1) % 13] + 17, F(e_) * .45), f + e_ * .5, g_, .2)
cpad((28, 40, 47), PUFF + 1, BUGS, .06, 500, .1, .03)      # (uh-oh)
# THE MORNING: bright, small, clean
MORN = [(MB + b, m + 5, d_) for b, m, d_ in ((0, 74, .7), (.75, 71, .25), (1, 72, .5), (1.5, 79, .9), (2.5, 76, .5), (3, 77, .5), (3.5, 74, .5), (4, 69, .25), (4.25, 71, .25), (4.5, 67, .4))]
for b, m, d_ in MORN:
    if Bf(b) < BUG - 4: M(glock(m2f(m), .6, r_(), .9), Bf(sw(b)), .070, .25); M(nylon(m - 12, .5), Bf(sw(b)), .070, -.2)
cpad((48, 55, 60, 64), BATH, BRUSH, .035, 900, .2, .3); cpad((45, 57, 60, 64), BRUSH, WF["teeth"] + 1, .035, 900, .2, .2); cpad((50, 57, 60, 66), WF["teeth"], BUG - 1, .035, 900, .2, .05)
# the leaf turns round: the motif, slower, darker ... everything holds its breath ... BUG SPRAY!
slyl(BUG, SPRAY - .5, 52, .150, -.3); cpad((28, 40, 52, 56, 62), BUG, SPRAY - .5, .060, 700, .1, .02)
for i, f in enumerate(np.arange(BUG + 2, SPRAY - .5, 1.1)): M(conga(180 + 12 * i, .1), f, .03 + .010 * i, (-.3, .3)[i % 2])
DUN = (28, 40, 47, 52, 56, 62, 67, 68, 74, 79, 86)     # E7 with everything on it
GMA = (31, 43, 50, 55, 59, 62, 67, 71, 74, 79, 86, 91)
def tutti(ms, f, g, d=1.0, low=1.0):
    for i, m in enumerate(ms):
        x = add(nrm(brass(m, d * .6, 1.3)) if m > 36 else np.zeros(9), .8 * nrm(steel(m + (12 if f == SPRAY else 0), d)) if m > 54 else nrm(bassr(m, d * .8)), .5 * nrm(nylon(m, d, .7))); P(big, nrm(x if f == SPRAY else lp(x, 2600)), F(f) + (.002 if f == SPRAY else .004) * i, .30 * g, -.65 + .12 * i)
    P(big, nrm(add(nrm(lowdrum()), .9 * nrm(thump(r_(), 130, 36, 1, .8, .20)))), F(f), .95 * g * low); P(big, widen(lp(nrm(cymbal(.9, r_(), 1.6, .8)), 8500), r_(), 11, .7), F(f), .24 * g)
tutti(DUN, SPRAY, 1.1, 1.0); cpad((40, 47, 52, 56, 62, 67), SPRAY, BUTN, .40, 2000, .006, .1, big); tutti(GMA, BUTN, .65, .5, .7)
for i in range(7): P(big, nrm(steel(86 - 3 * i, .3)), F(SPRAY + 6 + 1.2 * i), .10, .6 - .2 * i)      # the pans tumble down the stairs
big = circ(lambda z: lp(z, 6500, 1), big); BIGC = big.copy()
# the end: the hot terrace again
cpad((43, 55, 59, 62, 67), END, LAUGH - 2, .035, 900, .1, .05)
# THE PENGUIN'S OWN WINTER: the tune on the smallest bells there are, in a very small storm
lau = bus()
STN = [(b, m) for b, m, _ in HOOK][2:9]; e_ = (LC - STORM - 4) / 8.2
for i, (b, m) in enumerate(STN): P(lau, nrm(add(nrm(tine(m + 24, .8)), .5 * nrm(celesta(m2f(m + 12), .6, r_(), .8)))), F(STORM + 2 + e_ * (b * 1.55 if b < 3.6 else 6)), .030, .3)
x = pad([m2f(m) for m in (67, 74, 79, 83)], F(LC - STORM - 5), .6, r_(), .15, .12, 1500); P(lau, nrm(x), F(STORM + 1), .015)
slyl(EAT0 - 1, EAT - 1, 79, .030, .3, lau)            # (the mint, one last time, very small)

# ============================ SFX: every visible event ============================
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(m2f(m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t))); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def puff(d=.2, f=1500, tau=.05): t = tt(d); return fades(lp(colored(len(t), r_(), .5), f) * np.exp(-t / tau) * (1 - np.exp(-t / .003)), .001, .03)
def tock(f=900): return G.woodblock(r_(), f, 1, .1)
def tink(k=1.0): return modal(.35, [(1870 * k, 1, .08), (3240 * k, .6, .05), (5020 * k, .3, .025)], r_())      # a heavy glass
def crack(f=1500, d=.16): return add(nrm(modal(d, [(f, 1, .012), (f * 1.7, .8, .008), (f * 2.9, .5, .005)], r_())), .8 * nrm(G.crackle(r_(), d, 420, (1800, 7000), [(0, 1), (.3, .5), (1, 0)], 1)), .4 * nrm(thump(r_(), 260, 120, 1, .1, .02)))
def lake(f0=4200, f1=380, d=.16): t = tt(d); return fades(np.sin(phase(f1 + (f0 - f1) * np.exp(-t / .018))) * np.exp(-t / .05), .0005, .03)      # "pew": the sound of a frozen lake, the highs arrive first
def spark(ms, st_=.03, f=None): return add(*(at(nrm(icebar(m, .4, False)) * (1 - .1 * i), st_ * i) for i, m in enumerate(ms)))
def spring(m=62, d=.32): t = tt(d); ph = phase(m2f(m + 5 * np.sin(TAU * 15 * t) * np.exp(-t / .11))); return fades((np.sin(ph) + .4 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.exp(-t / .1), .0008, .04)
def drip(f=900): return bloop(f, f * 1.9, .09, 1, .02)
def flop(k=1.0): return add(nrm(thump(r_(), 190 * k, 80 * k, 1, .18, .035)), .6 * nrm(G.flap(r_(), .1, 1, 400, 2200)))      # a small fat penguin
def bell(m, d=.38): f = m2f(m); return fades(modal(d, [(f, 1, .16), (f * 2.0, .8, .10), (f * 2.76, .6, .07), (f * 4.1, .3, .03)], r_()) * (1 + .5 * np.sin(TAU * 21 * tt(d))), .0008, .04)
def fizz(d, dens=160): return fades(lp(nrm(G.crackle(r_(), d, dens, (2200, 5200), [(0, .6), (.15, 1), (1, .2)], 1)), 7000), .002, .05)
def patter(d, r0=26, r1=34):                           # a lot of very small feet
    y = np.zeros(ns(d)); q = r_(); t0 = 0.0
    while t0 < max(d - .04, .02): G._place_mono(y, nrm(modal(.04, [(q.uniform(500, 1100), 1, .006), (q.uniform(1500, 2300), .4, .004)], q)) * q.uniform(.5, 1), t0); t0 += q.uniform(.6, 1.4) / (r0 + (r1 - r0) * t0 / d)
    return y
def chirp(m, k=2): return add(*(at(slide(m + 3 * i, m + 5 + 2 * i, .055, .05, .6), .075 * i) for i in range(k)))      # a small bird, whistled by two sines

# ---- the events of the picture, by name
nc_ = 0
for q in EV:
    f, i = q["f"], q["id"]
    if i == "gulp": S(add(nrm(puff(.2, 2600, .05)), .8 * nrm(bloop(300, 760, .12, 1, .035)), .6 * nrm(spark((91, 98), .04))), f, .30, 0, "poof: the mint is gone")
    elif i == "clonk": S(add(nrm(tink(.8)), .8 * nrm(tock(420)), .5 * nrm(thump(r_(), 200, 100, 1, .12, .03))), f, .34, .3, "clonk: the glass is back on the wall")
    elif i == "FREEZE":
        S(nrm(add(nrm(thump(r_(), 130, 30, 1, 1.2, .3)), .5 * nrm(lake(6000, 160, .5)))), f, .95, 0, "FREEZING!: the ice blast")
        d = F(CUBE + 14 - f); S(add(nrm(crack(1200, .3)), .8 * nrm(shape(colored(ns(d), r_(), .4), lambda T, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (700 * 9 ** np.clip(T / d, 0, 1))[None, :]) / .5) ** 2), 1024, 256) * np.exp(-tt(d) / .22)), .5 * nrm(G.crackle(r_(), d, 330, (2200, 7500), [(0, 1), (.5, .7), (1, 0)], 1))), f, .42, 0, "the wave of ice runs over the island", "start")
        for k in range(5): S(lake(5200 - 600 * k, 420 - 40 * k, .15), f + 5 + 3.2 * k + (k % 2), .13, (-.7, .6, -.3, .8, 0)[k], "")
    elif i == "cube": S(add(nrm(tock(300)), .9 * nrm(crack(900, .2)), .8 * nrm(thump(r_(), 180, 70, 1, .3, .06)), .5 * nrm(spark((86, 93, 98), .02))), f, .46, 0, "CLUNK: he is one block of ice")
    elif i == "crack": S(crack(1250 + 260 * nc_), f, .30 + .04 * nc_, (-.25, .25, 0)[nc_ % 3], f"crack {nc_ + 1}"); nc_ += 1
    elif i == "icefall": S(add(nrm(crack(1000, .35)), .8 * nrm(thump(r_(), 170, 60, 1, .35, .07)), *(at(.6 * nrm(tink(q_)) * (1 - .1 * k), .035 + .045 * k) for k, q_ in enumerate((.9, 1.2, .75, 1.05, .6)))), f, .46, 0, "the ice drops off")
    elif i == "TRICKED": S(add(nrm(spring(55, .4)), .8 * nrm(tock(560)), .8 * nrm(conga(150)), .6 * nrm(strum((62, 65, 71), .15))), f, .44, -.15, "TRICKED!: the mint lands")
    elif i == "stop": S(add(nrm(tock(700)), .6 * nrm(slide(84, 79, .09, .4))), f, .22, -.3, "the mint stops and looks at us")
    elif i == "ON": S(nrm(add(nrm(thump(r_(), 150, 42, 1, .6, .14)), .9 * nrm(G.switch_click(r_())), .6 * nrm(lake(5000, 300, .3)), .6 * nrm(spark((80, 87, 92, 96), .02)))), f, .55, 0, "ON!: the big switch")
    elif i == "allon": S(add(nrm(thump(r_(), 150, 60, 1, .3, .06)), .8 * nrm(spark((84, 87, 92, 96, 99), .018))), f, .25, 0, "all twelve are on")
    elif i == "alarm": S(add(nrm(tock(340)), nrm(thump(r_(), 160, 60, 1, .25, .05)), .7 * nrm(G.switch_click(r_()))), f, .40, 0, "he hits the panic button")
    elif i == "ICE": S(nrm(add(nrm(thump(r_(), 120, 34, 1, .9, .22)), .8 * nrm(crack(800, .3)), .6 * nrm(spark((79, 86, 91), .015)))), f, .75, 0, "ICE: the giant word lands")
    elif i == "tip": S(add(nrm(tock(260)), .7 * nrm(tink(.6)), .5 * nrm(thump(r_(), 190, 90, 1, .15, .03))), f, .26, -.2, "clunk: the C falls over")
    elif i == "puff": S(add(nrm(puff(.45, 1500, .13)), .5 * nrm(bloop(190, 420, .16, 1, .05)), .25 * nrm(slide(70, 82, .25, .1))), f, .36, -.3, "pfff: the leaf puffs")
    elif i == "BUGS":
        S(add(nrm(cymbal(.9, r_(), .7, .6)) * .5, nrm(lowdrum()), .8 * nrm(brass(43, .25))), f, .50, 0, "BUGS!: the little band crashes")
        d = F(BATH - f) * .62; S(add(nrm(flute(96, d, 74)), .8 * nrm(flute(91, d * .8, 71)), nrm(tuba(48, d, 29))), f + 2, .26, .1, "the march slides off the rails", "start")
        for k, (df, x) in enumerate(((5, snare()), (7.5, conga(330)), (9.5, snare()), (13, conga(240)), (15, tock(600)), (17, conga(180)))): S(x, f + df, .13, (-.5, .5, 0, .7, -.7, .3)[k], "")
    elif i == "faint": S(add(nrm(thump(r_(), 210, 90, 1, .2, .04)), .7 * nrm(tock(480)), at(.6 * nrm(tink(1.3)), .06)), f, .32, -.5, "one of them faints: plonk")
    elif i == "BUG": S(add(nrm(spring(50, .3)), .7 * nrm(tock(500)), .5 * nrm(snap())), f, .30, -.4, "the leaf on the box looks at him")
    elif i == "SPRAY": S(nrm(add(nrm(thump(r_(), 140, 34, 1, 1.0, .26)), .7 * nrm(lowdrum()))), f, 1.05, 0, "BUG SPRAY!: the biggest hit"); S(add(nrm(puff(.5, 5200, .14)), .5 * nrm(spring(64, .4))), f, .36, 0, "pssst")
    elif i == "happened": S(add(nrm(bloop(380, 900, .12, 1, .035)), .4 * nrm(tock(880))), f, .24, 0, "the bubble pops on 'happened'")
    elif i == "eat": S(add(nrm(tock(1250)), .6 * nrm(bloop(420, 760, .07, 1, .02))), f, .15, .3, "one mint: gone")
    elif i == "storm": S(add(nrm(puff(.3, 2400, .08)), .8 * nrm(spark((91, 95, 98, 103), .03)), .4 * nrm(thump(r_(), 170, 80, 1, .15, .03))), f, .085, .3, "a snowstorm, just for one")
    else: S(add(nrm(thump(r_(), 170, 72, 1, .25, .05)), .4 * nrm(tock(600))), f, .10 + .15 * q["kick"], 0, "event " + i)      # (a new one from the picture)
taken = lambda f, d=1: min(abs(f - s_[0]) for s_ in SY if s_[1]) <= d
# ---- the hook: the mint hops, the glass hops up, one sip
S(add(nrm(spring(67, .22)), .5 * nrm(tock(760))), HOP0, .22, -.35, "the mint hops up")
for f in MV["mintBounce"]:
    if not taken(f): S(add(nrm(tock(620)), .4 * nrm(bloop(330, 520, .07, 1, .02))), f, .15, -.35, "the mint bounces on the wall")
S(add(nrm(tink()), .6 * nrm(bloop(300, 640, .12, 1, .04))), GHOP, .22, .35, "the glass hops up"); 
d = F(GOFF - GTIP); n_ = 7; S(add(*(at(nrm(bloop(260 + 45 * k, 520 + 60 * k, .07, 1, .02)) * (.6 + .4 * (k % 2)), d * k / n_) for k in range(n_)), .25 * nrm(lp(colored(ns(d), r_(), .5), 1500)) * np.interp(tt(d) / d, [0, .2, 1], [0, 1, 0])), GTIP, .24, .1, "one sip: glug glug", "start")
S(slide(74, 66, .16, .3), GOFF, .13, .2, "the glass hops back")
S(at(add(nrm(slide(60, 90, max(F(FREEZE - STILL) - .06, .1), .15, 1.6))[::1], np.zeros(9)), 0) * np.linspace(.35, 1, ns(max(F(FREEZE - STILL) - .06, .1))), STILL, .085, 0, "it's ... (one held breath)", "start")
# ---- the island thaws: drips, the glass sweats, it is bored
S(add(nrm(tink(.72)), .3 * nrm(tock(500))), TEPID, .22, 0, "the glass just stands there")
dr = np.linspace(THAW, THAWED, 6)
for i, f in enumerate(dr): S(drip((760, 980, 640, 1150, 880, 1300)[i]), f, .17, (-.6, .5, -.2, .7, -.4, .2)[i], "drip: the ice melts" if i % 2 == 0 else "")
if not taken(NOSNOW): S(puff(.2, 1400, .05), NOSNOW, .16, .4, "the penguin's snow is gone")
for f in MV["mintJump"]:
    if not taken(f): S(add(nrm(spring(60, .2)), .6 * nrm(tock(620))), f, .22, -.5, "the mint hops in along the wall")
S(add(nrm(slide(79, 72, .14, .3)), .4 * nrm(tock(1500))), TRICK + 11, .13, -.2, "the sunglasses slide down"); S(add(nrm(spark((95, 102), .03)), .7 * nrm(snap())), WINK, .20, -.2, "wink: ting")
# ---- the sun goes down: every lantern clicks on
S(slide(79, 48, F(ROOM - SINK) * .8, .12, 1.1, .15), SINK, .10, .2, "the sun sinks into the sea", "start")
for i, f in enumerate(LAMPS): S(add(nrm(lp(G.switch_click(r_()), 5000)), nrm(tine((75, 79, 82, 86, 87)[i % 5], .5))), f, .17, -.7 + .35 * i, f"lantern {i + 1} lights up")
# ---- the dormitory: one of them snores (a small bellows, a small whistle), then the lamps
for f in MV["snore"]: S(add(nrm(bp(colored(ns(.42), r_(), .8), 220, 620, 1) * np.sin(np.pi * tt(.42) / .42) ** .7 * (1 + .8 * np.sin(TAU * 27 * tt(.42)))), at(.35 * slide(86, 79, .28, .05), .30)), f, .15, .2 if f < SNORE else 0, "zzz: a sleeping sensor", "start")
PENT = [68, 72, 75, 77, 80, 84, 87, 89, 92, 96, 99, 101, 104, 108]
for i, q in enumerate(SENS): S(add(nrm(glock(m2f(PENT[min(i, 13)]), .8, r_(), .9) * np.exp(-tt(.9) / .11)), .7 * nrm(lp(G.switch_click(r_()), 5200)), .4 * nrm(celesta(m2f(PENT[min(i, 13)] - 12), .6, r_(), .5))), q["f"], .19, float(np.clip(q["x"], -.8, .8)), f"sensor {i + 1} switches on")
S(slide(56, 80, F(ON - SLIDE) * .9, .3, .9), SLIDE, .09, 0, "the mint slides along the row", "start")
for f in MV["mintSteps"]: S(add(nrm(tock(880)), .4 * nrm(tock(1320))), f, .13, -.35, "tap: the mint walks in")
S(add(nrm(tock(1050)), .8 * nrm(spark((92, 99), .02))), C["display"]["snow"], .18, 0, "the display flips to a snowflake")
# ---- the brain: he wakes up, the alarm on the lamp's flashes, then the awkward silence
for i, f in enumerate(FLASH): S(add(nrm(bell((77, 71)[i % 2])), .4 * nrm(tock(1500))), f, .28, (-.35, .35)[i % 2], "RING: the alarm lamp flashes")
woosh(ICEW - 1, ICEW - 7, ICEW + 2, .16, 2600, 500, 0, "the word falls")
S(add(nrm(lp(G.switch_click(r_()), 3500)), .8 * nrm(tock(210)), .5 * nrm(slide(50, 38, .16, .4))), BUT, .26, 0, "the alarm dies")
S(add(nrm(tock(1100)), nrm(tine(91, .5)), at(nrm(tine(95, .4)), .09)), SUN, .12, .25, "ding: the display shows a cheerful sun")
S(slide(55, 49, F(TIPPED - TIP) * .8, .5, 1.5, .4), TIP, .055, -.2, "the C leans over", "start")
S(at(add(*(at(.8 ** k * nrm(tink(1.5 + .1 * k)), .11 * .78 ** k * k) for k in range(5))), 0), TIPPED + 4, .035, -.2, "")
for q in MV["blinks"]:                                # blinks are heard only when nothing else is
    f = q["f"]
    if (BUT < f < FIELD or LENS - 2 < f < BUTN - 1 or LAUGH < f < LC) and not taken(f): S(add(nrm(tock(1500)), .4 * nrm(tock(2150))), f, .10 if f < LAUGH else .07, .0, f"{q['who']} blinks: tk")
# ---- the field
for i, f in enumerate(STEPS): S(patter(.05, 60, 60) if f < ARMY else add(nrm(patter(.07, 60, 60)), .5 * nrm(thump(r_(), 220, 120, 1, .07, .015))), f, .06 + .05 * near_(f), (-.2, .2)[i % 2], "the army marches: left, right" if i % 3 == 0 else "", "start")
S(add(nrm(tine(96, .8)), .6 * nrm(drip(1300))), DROP, .17, 0, "a drop of oil glitters"); S(add(nrm(tine(91, .8)), .5 * nrm(tine(98, .7))), BT["drop"] + 15, .13, -.4, "the oil glows")
S(add(nrm(patter(F(BATH - TURN - 1))) * np.linspace(1, .35, ns(F(BATH - TURN - 1))), 0 * tt(.01)), TURN, .30, 0, "the whole army runs", "start"); S(slide(82, 60, F(6) * .9, .2, 1.4), FAINT, .11, -.5, "it swoons", "start")
# ---- the bathroom
for f, m, p in ((BATH, 96, .6), (WF["morning"], 93, -.6), (BRUSH + 9, 98, .7)): S(chirp(m, 3 if m < 95 else 2), f, .085, p, "a bird outside" )
S(fizz(.5), BRUSH, .10, 0, "the green foam fizzes", "start")
if not taken(PEEK): S(add(nrm(patter(.1, 50, 50)), .7 * nrm(bloop(500, 900, .08, 1, .02))), PEEK, .20, .6, "the army peeps in")
S(patter(F(9)), FLEE, .24, .6, "the army runs away again", "start"); S(slide(66, 57, .24, .4, 1.2), DOWN, .13, 0, "he looks down at the foam", "start")
S(add(nrm(tock(600)), .5 * nrm(tock(1500))), LENS, .20, 0, "he looks at us"); S(add(nrm(fizz(.14, 300)), .8 * nrm(bloop(330, 560, .09, 1, .025))), BUTN, .20, 0, "blop: the foam wobbles")
# ---- people hop and land
PX = {"bean": 0, "penguin": .45, "mini": 0}
for h in sorted(MV["people"], key=lambda q: q["f"]):
    f, z, w, pg_ = h["f"], h["land"], h["who"], h["who"] == "penguin"
    if not taken(f): S(add(nrm(bloop(320 if pg_ else 210, 640 if pg_ else 440, .11, 1, .04)), .4 * nrm(G.flap(r_(), .08, 1, 600, 3000)) if pg_ else np.zeros(9)), f, .08 if f > LAUGH else .17, PX[w], f"{w} hops")
    if z and not taken(z): S(flop(1.3) if pg_ else add(nrm(thump(r_(), 170, 75, 1, .2, .04)), .4 * nrm(tock(380))), z, .07 if f > LAUGH else .18 + 1.0 * h["high"], PX[w], f"{w} lands")
for f in MV["flaps"]:
    if not taken(f): S(nrm(G.flap(r_(), .1, 1, 700, 3200)), f, .07 if f > LAUGH else .13, .45, "flippers out: flap")
# ---- the end: TELL ME, the round chevron bounces, the penguin shuffles over, the labels leave
S(add(nrm(bloop(520, 1240, .11, 1, .03)), .4 * nrm(tock(1100))), TELL, .26, 0, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, 1, .03), LAB, .13, 0, "the labels leave")
for f in MV["bob"]:
    if not taken(f): S(tock(980), f, .10, 0, "the chevron bounces")
S(add(nrm(puff(.12, 1100, .035)), .5 * nrm(slide(64, 69, .1, .4))), SLP, .15, .4, "the penguin starts to slide")
for f in MV["shuffle"]:
    if not taken(f): S(add(nrm(puff(.1, 1000, .03)), .6 * nrm(slide(66, 71, .09, .4))), f, .13, .42, "shuffle")
S(add(nrm(tock(1000)), .7 * nrm(tine(91, .7)), .6 * nrm(strum((67, 71, 74), .15))), END, .26, 0, "the hot terrace again: a soft downbeat")
# ---- THE LAST LAUGH: dry and small
S(add(nrm(tock(420)), .5 * nrm(puff(.08, 900, .025))), BOWL, .12, .4, "it has arrived at the bowl"); S(add(nrm(tock(1500)), .4 * nrm(tock(2150))), SEEB, .075, .4, "it looks at BEAN: tk"); S(add(nrm(tock(1250)), .4 * nrm(tock(1900))), SEEL, .085, .4, "it looks at us: tk")
S(add(nrm(bloop(520, 900, .07, 1, .02)), .5 * nrm(tink(1.4))), EAT0, .11, .4, "one mint hops out of the bowl")
d = F(LC - STORM) - .03; t = tt(d); w_ = shape(colored(len(t), r_(), .3), lambda T_, Fq: np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (1500 * 2 ** (.5 * np.sin(TAU * 2.1 * T_)))[None, :]) / .22) ** 2), 2048, 512); S(fades(nrm(w_) * np.interp(t / d, [0, .25, .85, 1], [.25, 1, .9, 0]) + .12 * np.pad(nrm(G.crackle(r_(), d - .02, 90, (3000, 6500), None, 1)), (0, len(t) - ns(d - .02))), .01, .02), STORM + 1, .028, .35, "its own small blizzard", "start")
# ---- soft air on the cuts that have no sound of their own (never on the dead stops)
QUIET = (STILL, BUT, LAUGH); own_ = [s_[0] for s_ in SY if s_[1]]; nc = 0
for a in C["cuts"]:
    if min(abs(a - q) for q in QUIET) <= 1 or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11 if a != LC else .075, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.03), mode="wrap")
isle, room, brn, field, bath = (sm([1.0 if p == q else 0.0 for p in place]) for q in ("isle", "room", "brain", "field", "bath")); frz = sm(C["frames"]["frost"]); heat = sm(C["frames"]["heat"])
dryk = envf([(0, 1), (BUT - .5, 1), (BUT + .5, .15), (FIELD - 1, .15), (FIELD, 1), (LAUGH - .5, 1), (LAUGH + .5, .1), (STORM, .5), (LC, 1), (TOTAL, 1)])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
cyc = lambda k, a=0: np.sin(TAU * k * TIME * SR / N + a); wave_ = 1 + .55 * cyc(5) + .25 * cyc(11, 1)
cica = noise2(0, 3800, 5200, .0016) * (.5 + .5 * np.sin(TAU * 380 * TIME * SR / N) ** 2)      # the heat: a dry shimmer (13 pulses a second)
amb = noise2(1.0, 60, 500, .0050) + noise2(.9, 250, 900, .0035) * isle * wave_ * (1 - frz) + cica * heat * (.3 + .7 * dryk) + noise2(.6, 1200, 3600, .0022) * np.clip(frz + .3 * room, 0, 1) + noise2(1.0, 120, 300, .0036) * brn + noise2(.7, 1800, 4200, .0014) * field + noise2(.8, 500, 1800, .0015) * bath
CAN = HALL

# ============================ THE VOICE: the takes evened out to one ============================
vx, vsr = read_wav(os.path.join(VOICE, "voice.wav")); assert vsr == SR and vx.shape[1] == N
vx = hp(vx[0], 70); EPS = 1e-12
def rms(x): return 10 * np.log10(np.mean(np.square(x)) + EPS)
PH = []; s = 0
for e in [i for i, w in enumerate(words) if w["w"][-1] in ".!?"]: PH.append((s, e)); s = e + 1
def loud(x): L = momentary(st(x), 0.02) if len(x) > ns(0.42) else np.array([rms(x)]); return float(np.percentile(L, 80))
seg = [vx[ns(words[a_]["s"]):ns(words[b_]["e"])] for a_, b_ in PH]; lv = np.array([loud(x) for x in seg]); pg = np.clip(1.0 * (np.median(lv) - lv), -8, 8)
tilt = np.array([rms(bp(x, 2500, 7000)) - rms(bp(x, 250, 1000)) for x in seg]); tg = np.clip(0.5 * (np.median(tilt) - tilt), -2.5, 2.5); v1 = np.zeros(N)
for i, (a_, b_e) in enumerate(PH):                   # per phrase: a gentle treble match + a gain, joined in the pauses
    lo = 0 if i == 0 else (words[PH[i - 1][1]]["e"] + words[a_]["s"]) / 2; hi = N / SR if i == len(PH) - 1 else (words[b_e]["e"] + words[PH[i + 1][0]]["s"]) / 2
    w_ = np.interp(TIME, [lo - 0.004, lo + 0.004, hi - 0.004, hi + 0.004], [0 if i else 1, 1, 1, 0 if i < len(PH) - 1 else 1]); v1 += shelf(vx, 2500, tg[i], "high") * w_ * 10 ** (pg[i] / 20)
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.85, 0.5); wr = np.clip(wr, -3.5, 10.0)
wr[[i for i, w in enumerate(words) if w["w"] in ("FREEZING!", "SPRAY!")]] += 2.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; FULL_ = np.array([2.5 if w["w"] in ("FREEZING!", "ICE...", "BUG", "SPRAY!") else 6.5 for w in words]);      # (all frequencies: only under the big words the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gD, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("GROOVE", -3.5), ("COLOR", -1.0), ("SFX", 0.0)))
BENV = envf([(0, 0), (FREEZE - 1, 0), (FREEZE - .3, 1), (FREEZE + 3, 1), (FREEZE + 6, .45), (WE["freezing"], .4), (WE["freezing"] + 2, .45), (TEPID, .22), (THAW, 0), (SPRAY - 2, 0), (SPRAY - .6, 1), (SPRAY + 3, 1), (SPRAY + 6, .45), (BUTN - 2, .35), (BUTN - .6, .9), (BUTN, 1), (END - 1, 1), (END + 3, .10), (END + 8, 0), (TOTAL, 0)])
bigm = big * BENV; HITS = (FREEZE, SPRAY, BUTN)
GATE = envf([(0, 1), (STILL - 1, 1), (STILL, .02), (FREEZE - .6, .02), (FREEZE - .3, 1), (BUT - .6, 1), (BUT + .3, 0), (SUN - 1, 0), (SUN, 1), (FIELD - 3, .3), (FIELD - 1, 1), (LAUGH - .5, 1), (LAUGH + 2, 0), (LC - 1.5, 0), (LC - .5, 1), (TOTAL, 1)])      # the music is cut dead
wetc = (mus2 + bigm) * (1 - .5 * brn); ICEW_ = (mus2 + bigm) * envf([(0, 0), (FREEZE - 1, 0), (FREEZE, 1), (THAW, 1), (THAWED, 0), (SLIDE, 0), (ON, .5), (BRAIN, 0), (TOTAL, 0)])
col = (mus2 + bigm + .16 * circ(lambda z: convolve_st(z, HALL), wetc) + .16 * circ(lambda z: convolve_st(z, CAVE), ICEW_)) * GATE + lau + .10 * circ(lambda z: convolve_st(z, WET), lau)
mus = mus * gG; col = col * gD; SFXR = .25 + .75 * dryk; DIP = [0.0] * len(SY); PKG = 1.0      # DIP: dB the band gives way for one effect, for four frames
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** (ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap") / 20)
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .08 * circ(lambda z: convolve_st(z, WET), x * SFXR)      # (nearly no room in the last laugh: dry)
HK = np.zeros(N)                                     # under a big word its hit keeps its first blow (90 ms), the ringing after it makes room
for f in HITS + (ICEW, ON): HK = np.maximum(HK, np.interp(TIME - F(f), [-.03, -.008, .085, .16], [0, 8, 8, 0]))      # dB
SOS = signal.butter(2, 180, "lowpass", fs=SR, output="sos"); SOX = signal.butter(3, 6000, "highpass", fs=SR, output="sos")
IW = [(ns(w["s"]), ns(w["e"])) for w in words]
VE_ = np.sqrt(ndimage.uniform_filter1d(v[0] ** 2, ns(.03)))
def heard(p, q): k = np.nonzero(VE_[p:q] > VE_[p:q].max() * 10 ** (-20 / 20))[0]; return (p + int(k[-1])) / SR + .02      # where a word is really over (its last bit is only breath)
WEND = [min(w["e"], heard(p, q)) for w, (p, q) in zip(words, IW)]
def curve_g(g):                                      # per-word gains (dB) -> a curve; short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; we = WEND[i]; xs += [w["s"], we]; ys += [g[i], g[i]]; gap = nx - we
        if gap > 0.16: r = min(0.12, gap * 0.4); xs += [we + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); c = np.interp(TIME, xs[o], ys[o], period=N / SR); return np.minimum(c + HK, np.maximum(c, 0))
speech = lambda x: bp(x, 300, 5000)                  # THE SPEECH BAND
vS = speech(v)
def ratios(b): z = speech(b); return np.array([rms(vS[:, p:q]) - rms(z[:, p:q]) for p, q in IW])
def ratiosF(b): return np.array([rms(v[:, p:q]) - rms(b[:, p:q]) for p, q in IW])
want = np.full(len(words), MARGIN); want[0] = FIRST_
def guard(B):                                        # a click guard for the bed: where a pile-up of bright attacks gets too steep, only its highs step back, for a few ms
    HI = B - circ(lambda z: signal.sosfiltfilt(signal.butter(2, 2500, fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.abs(np.diff(B, axis=1, prepend=B[:, -1:])).max(0), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .080 / (e + 1e-9)), ns(.002), mode="wrap") ** 1.5; B = B - HI * (1 - k)
    H9 = circ(lambda z: signal.sosfiltfilt(signal.butter(3, 9000, "highpass", fs=SR, output="sos"), z, axis=-1), B); e = ndimage.maximum_filter1d(np.sqrt(ndimage.uniform_filter1d((H9 ** 2).mean(0), ns(.0005), mode="wrap")), ns(.004), mode="wrap"); k = ndimage.uniform_filter1d(np.minimum(1, .0105 / (e + 1e-9)), ns(.002), mode="wrap"); return B - H9 * (1 - k)
def make_bed():
    dry_, sfx = render(); bed = circ(lambda z: hp(z, 28), (mus + col) * musk() * 10 ** (-3.0 * duck / 20) + sfx * 10 ** (-1.5 * duck / 20) + amb)
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BX = circ(lambda z: signal.sosfiltfilt(SOX, z, axis=-1), bed); BH = bed - BL - BX      # bass + the rest (zero phase): under a word the bass gives way only half as much
    g, gb = np.zeros(len(words)), np.zeros(len(words))      # g: the whole bed under a word; gb: the bass alone (a drum must not push the tune away)
    for it_ in range(110):
        c = curve_g(g); B = BL * 10 ** ((0.45 * c + curve_g(gb)) / 20) + BH * 10 ** (c / 20) + BX * 10 ** (0.5 * c / 20); d, dF = ratios(B) - want, ratiosF(B) - FULL_
        if (d > -0.05).all() and (dF > -0.05).all(): break
        if it_ == 30:                                  # (something loud sits under the breath of this word: hold the bed down to its very end)
            for i in np.nonzero((d < -.05) | (dF < -.05) | (g < -14))[0]:
                if WEND[i] < words[i]["e"]: WEND[i] = words[i]["e"]; g[i] = gb[i] = 0
        gb = np.minimum(0, gb + np.where(d > -0.5, np.minimum(dF, 0), 0) * 0.6)
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and min(abs(F(h_) - words[max(a_, b_e)]["s"]) for h_ in HITS) > .1 and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
    return dry_, sfx, bed, g, guard(B)
BANDS = [(80, 200), (200, 450), (450, 1000), (1000, 2200), (2200, 5000), (5000, 9000)]
def audible(B, g):                                   # per effect: how far it stands out of everything else in its best octave band (dB)
    CV = 10 ** (-1.5 * duck / 20) * 10 ** (curve_g(g) / 20); aud = []; CB = BIGC * BENV * gD * 10 ** (-3.0 * duck / 20) * 10 ** (curve_g(g) / 20)
    for k, (f, nm, x, gg, p, how) in enumerate(SY):
        if isinstance(how, tuple): a0_, L2 = ns(F(f - 2)), ns(F(4))
        else: nx_ = min([f2 - f for f2, _, _, _, _, h2 in SY if f2 - f > 1.5 and not isinstance(h2, tuple)] + [9]); a0_, L2 = ns(F(f)), ns(min(.12, F(nx_)))      # (until the next effect starts)
        own = np.zeros((2, L2))                       # everything that belongs to this one moment (+-1.5 frames)
        for f2, nm2, x2, g2, p2, h2 in SY:
            if abs(f2 - f) <= 1.5:
                o2 = ns(F(h2[1] if isinstance(h2, tuple) else f2)) - a0_; k_ = np.arange(max(0, o2), min(L2, o2 + len(x2)))
                own[:, k_] += pan(x2[k_ - o2] * g2 * gS, p2)
        idx = (np.arange(L2) + a0_) % N; own = own * CV[idx] + (CB[:, idx] if min(abs(f - h_) for h_ in HITS) <= 1.5 else 0); rest = B[:, idx] - own
        aud.append((max(rms(bp(own, *q)) - rms(bp(rest, *q)) for q in BANDS), nm, f, k))
    return aud
WIN12 = 12
def peakof(B):                                       # the loudest 12 frames of the bed: around BUG SPRAY!, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[SPRAY - WIN12:END + 1] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, -99, w))), int(np.argmax(np.where(ins, w, -99)))
def balance(steps=26, floor=1.0, aim=2.0, cap=7.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    global col, BIGC, PKG
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]; inn, out, wo, wi = peakof(B); pk = inn >= out + 2.2
        sc = (len([1 for a_, _ in low if a_ < 0]) + (not pk), -min(a_ for a_, *_ in aud))
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP), PKG)
        if not low and pk: break
        if it == steps - 2: _, gs_, dp_, pk_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; r = pk_ / PKG; col += (r - 1) * bigm * PKG * gD * GATE * (FR > SPRAY - 5); PKG = pk_; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min(aim - a_, 4); same_f = [j for j in range(len(SY)) if abs(SY[j][0] - f) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 14))      # (a deep dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and -9 <= SY[j][0] - f <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        prev = {k: a_ for a_, _, _, k in aud}
        if not pk:                                    # BUG SPRAY! stays the loudest moment: a louder band there, a softer rival elsewhere
            r = 10 ** (.7 / 20); col += (r - 1) * bigm * PKG * gD * GATE * (FR > SPRAY - 5) if PKG < 2 else 0; PKG *= r if PKG < 2 else 1
            for s_, g_o in zip(SY, G0):
                if wo - 2 <= s_[0] <= wo + WIN12: s_[3] = max(s_[3] * 10 ** (-.7 / 20), g_o * 10 ** (-6 / 20))
            w_ = envf([(0, 0), (wo - 4, 0), (wo - 1, 1), (wo + WIN12 + 1, 1), (wo + WIN12 + 4, 0), (TOTAL, 0)]) if 4 < wo < TOTAL - 20 else 0
            col *= 1 - .07 * w_; mus.__imul__(1 - .07 * w_)
    lift = [(round(20 * np.log10(s_[3] / q), 1), round(d_, 1), s_[1] or "-", s_[0]) for s_, q, d_ in zip(SY, G0, DIP) if abs(20 * np.log10(s_[3] / q)) > .1 or d_]
    print(f"balance: {it + 1} rounds, {len(lift)} of {len(SY)} effects adjusted (gain dB, band dip dB):", sorted(lift, key=lambda q: -abs(q[0]))[:12], f"peak +{20 * np.log10(PKG):.1f} dB"); return DRYSFX, sfx, bed, g, B, aud
DRYSFX, sfx, bed, g, B, aud = balance()
raw = v + B; CEIL = float(os.environ.get("CEIL", -2.1))
def limit(x): return circ(lambda z: limiter(z, CEIL, 0.003, 0.06, 0.002), x)
gain = 0.0
for _ in range(16):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15) < 0.01: break
g_ = 10 ** (gain / 20)

# ============================ CHECKS (never loosened) ============================
print("phrase levels before", np.round(lv, 1), "\n              after ", np.round(lv2, 1), "\n  treble tilt fix", np.round(tg, 1))
OK = []
def chk(name, ok, val): OK.append(bool(ok)); print(("PASS " if ok else "FAIL ") + name + ": " + str(val))
tmpw = os.path.join(OUT, "mix.tmp.wav"); write_wav(tmpw, mix); mx, _ = read_wav(tmpw)
chk("length 1353600 stereo", mx.shape == (2, N), mx.shape)
def ff(path):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; e = e[e.rindex("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", e)[1]), float(re.search(r"LRA:\s+(-?[\d.]+) LU", e)[1])
fi, fp, fl = ff(tmpw); chk("ffmpeg ebur128: -15 LUFS +- 0.3", abs(fi + 15) <= 0.3, f"{fi} LUFS (own meter {integrated(mx):.2f}), LRA {fl}"); chk("ffmpeg true peak <= -1.5 dBTP", fp <= -1.5, fp)
tpc = float(true_peak(np.concatenate([mx[:, -4800:], mx, mx[:, :4800]], 1))); chk("true peak over the loop seam <= -1.5", tpc <= -1.5, round(tpc, 2))
with tempfile.TemporaryDirectory() as td:
    q = ["ffmpeg", "-loglevel", "error", "-y"]; subprocess.run(q + ["-i", tmpw, "-c:a", "aac", "-b:a", "256k", td + "/a.m4a"], check=True); subprocess.run(q + ["-i", td + "/a.m4a", "-c:a", "pcm_s24le", td + "/a.wav"], check=True); aP = ff(td + "/a.wav")[1]
chk("true peak after AAC 256k <= -1.5", aP <= -1.5, aP)
rs, rf = ratios(B), ratiosF(B); i, j = int(np.argmin(rs)), int(np.argmin(rf))
print("word margins (speech band / full band, dB): " + " ".join(f"{w['w']}{a:.0f}/{b:.0f}" for w, a, b in zip(words, rs, rf)))
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (the four big words >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']}), closest to its limit: {words[int(np.argmin(rf - FULL_))]['w']} {rf[int(np.argmin(rf - FULL_))]:.1f}")
l0 = rms(v[:, IW[0][0]:IW[0][1]]) - np.median([rms(v[:, p:q]) for p, q in IW]); chk("first word 'You' clear", rs[0] >= 11 and l0 > -4, f"{rs[0]:.1f} dB over, {l0:+.1f} dB vs the median word")
spread = lambda x: float(np.max(x) - np.min(x)); chk("the voice sounds like one take (phrase spread <= 5 dB)", spread(lv2) <= 5, f"{spread(lv):.1f} -> {spread(lv2):.1f} dB")
sj = np.abs(mx[:, 0] - mx[:, -1]).max(); typ = np.percentile(np.abs(np.diff(mx[:, -ns(0.1):])), 99); h = hp(np.concatenate([mx[:, -SR:], mx[:, :SR]], 1), 9000); e = lambda a_, b_e: rms(h[:, SR + ns(a_):SR + ns(b_e)])
chk("loop seam clean (step <= normal steps; no click in the last 1 ms)", sj <= max(typ, 0.01) and e(-0.001, 0) <= e(-0.05, 0) + 9, f"step {sj:.4f} vs p99 {typ:.4f}; >9k last ms {e(-.001, 0):.0f} vs last 50 ms {e(-.05, 0):.0f} dB")
seam = np.concatenate([B[:, -ns(.4):], B[:, :ns(.4)]], 1); lsm = [rms(seam[:, k:k + ns(.1)]) for k in range(0, seam.shape[1] - ns(.1) + 1, ns(.1))]; chk("the bed runs through the seam (no hole)", min(lsm) > max(lsm) - 20, np.round(lsm, 0).tolist())
w1 = ns(0.1); lev = np.array([rms(mx[:, k:k + w1]) for k in range(0, N - w1 + 1, w1 // 2)]); k = int(np.argmin(lev)); chk("no accidental silence (every 0.1 s > -52 dB)", lev.min() > -52, f"quietest {lev.min():.1f} dB at frame {k * w1 / 2 / SPF:.0f}")
b1 = B * g_; hB = hp(np.concatenate([b1, b1[:, :SR]], 1), 11000)[:, :N]; q = ns(0.0005); en = np.sqrt(np.mean(hB[:, :N // q * q].reshape(2, -1, q) ** 2, axis=(0, 2))); chk("no clicks in the bed (0.5 ms bursts > 11 kHz stay < -36 dB)", 20 * np.log10(en.max() + EPS) < -36, f"{20 * np.log10(en.max() + EPS):.1f} dB at frame {int(np.argmax(en)) * q / SPF:.0f}")
dB = np.abs(np.diff(b1, axis=1)).max(0); chk("no sample jumps in the bed", dB.max() < 0.12, f"{dB.max():.3f} at frame {np.argmax(dB) / SPF:.0f}")
X = np.abs(np.fft.rfft(b1.mean(0))) ** 2; fq = np.fft.rfftfreq(N, 1 / SR); hi_ = 10 * np.log10(X[(fq > 6000)].sum() / X[(fq > 200)].sum()); chk("no harsh highs (bed > 6 kHz at least 14 dB under the rest)", hi_ < -14, f"{hi_:.1f} dB")
lvb = lambda a_, b_e, x=None: rms((b1 if x is None else x)[:, ns(F(a_)):ns(F(b_e)) - 5])
def cenf(x, a_, b_e): s_ = x[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); return float((z * f_).sum() / (z.sum() + 1e-15))

# --- the story in the music
def chroma(a_, b_e):
    s_ = (mus + col)[:, ns(F(a_)):ns(F(b_e))].mean(0); z = np.abs(np.fft.rfft(s_ * np.hanning(len(s_)))) ** 2; f_ = np.fft.rfftfreq(len(s_), 1 / SR); o_ = np.zeros(12); q_ = (f_ > 100) & (f_ < 2000)
    np.add.at(o_, np.round(69 + 12 * np.log2(f_[q_] / 440)).astype(int) % 12, z[q_]); return o_ / np.linalg.norm(o_)
tot = (mus + col) * g_; go_ = lvb(0, STILL - 4, mus * g_)
gr = lvb(FREEZE, THAW, mus * g_); chk("FREEZING!: the hot band is gone (>= 30 dB under the opening)", gr < go_ - 30, f"{gr:.0f} vs {go_:.0f} dB")
ca, ci = cenf(tot, 0, STILL - 4), cenf(tot, Bf(IB) - 1, THAW); chk("  ... the same tune is ice now (spectral centre at least 1.8x higher)", ci > 1.8 * ca, f"{ca:.0f} -> {ci:.0f} Hz")
gr = lvb(HB * TOTAL / NB, WF["you3"], mus * g_); chk("'But the water': the hot band is back (within 8 dB of the opening)", gr > go_ - 8, f"{gr:.1f} vs {go_:.1f} dB")
cr = float(chroma(0, STILL) @ chroma(WEIRD, ROOM)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the opening < 0.75)", cr < .75, f"{cr:.2f}")
gr = lvb(WEIRD + 1, ROOM - 2, mus * g_); chk("... and the band is gone there (>= 30 dB under the opening)", gr < go_ - 30, f"{gr:.0f} vs {go_:.0f} dB")
lu, do = lvb(ROOM + 4, WALK), lvb(ON, WINTER + 4); chk("the lullaby is soft, ON! wakes the room (>= 6 dB up)", do > lu + 6, f"{lu:.1f} -> {do:.1f} dB")
al = lvb(ALARM, BUT - 1); qs = float(np.percentile([lvb(x, x + 2) for x in range(BUT + 3, FIELD - 3)], 25)); chk("the alarm is cut dead: an awkward silence (>= 15 dB down)", qs < al - 15, f"{al:.1f} -> {qs:.1f} dB")
ma = lvb(ARMY, PUFF - 1, tot); af_ = lvb(BUGS + 4, BATH - 3, tot); chk("the beetles' march is there, and gone after BUGS! (>= 12 dB down)", af_ < ma - 12, f"{ma:.1f} -> {af_:.1f} dB")
inn, out, wo, wi = peakof(b1); chk("BUG SPRAY! is the loudest moment of the bed (12-frame level, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 12}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
W1 = [lvb(f, f + 6) for f in range(0, BRAIN)]; k = int(np.argmax(W1)); chk("FREEZING! is the biggest moment of the first half", FREEZE - 6 <= k <= CUBE + 6, f"frames {k}-{k + 6}: {W1[k]:.1f} dB")
nearS = float(np.percentile([lvb(x, x + 2) for x in range(LAUGH + 3, STORM - 1)], 15)); oL = lvb(END + 10, LAB); chk("the last laugh starts nearly silent (its pauses >= 15 dB under the outro)", nearS < oL - 15, f"{nearS:.1f} vs {oL:.1f} dB")
sL = lvb(STORM + 2, LC - 2); chk("the private snowstorm: clearly there, clearly small (6+ dB over the pauses, 4+ dB under the outro)", nearS + 6 < sL < oL - 4, f"{sL:.1f} dB")
# --- EVENT SYNC, measured on the signal: (1) where each sound really starts / peaks, (2) where it sits in the finished effects track (cross-correlation), (3) what is left audible in the bed
STEM = DRYSFX / gS; bad, cor = [], []
def onset(x, how):
    a = np.abs(x if x.ndim == 1 else x.mean(0)); 
    if isinstance(how, tuple): return ndimage.gaussian_filter1d(a, ns(.012)).argmax() / SPF + how[1]
    e_ = ndimage.maximum_filter1d(a, ns(.004)); return np.argmax(e_ >= (.25 if how == "hit" else .05) * a.max()) / SPF
NAMED = bus()                                        # the track minus every OTHER effect at its expected place = this one alone, wherever it really is
for f, nm, x, gg, p, how in SY: P(NAMED, x, F(how[1] if isinstance(how, tuple) else f), gg, p)
REST = STEM - NAMED
for f, nm, x, gg, p, how in SY:
    o_ = onset(x, how); o_ = o_ - f if isinstance(how, tuple) else o_
    L_ = len(x) if isinstance(how, tuple) else min(len(x), ns(.15)); f0_ = how[1] if isinstance(how, tuple) else f; i0 = ns(F(f0_)); k3 = ns(F(3)); idx = (np.arange(-k3, L_ + k3) + i0) % N; pat_ = np.asarray(x[:L_]); PV = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]); pat0 = np.pad(x, (k3, L_ + k3))[:L_ + 2 * k3]; w_ = PV @ REST[:, idx]
    cc = signal.correlate(w_ + pan(pat0 * gg, p).T @ PV, pat_, "valid", "fft"); lag = (int(np.argmax(cc)) - k3) / SPF; cor.append((abs(lag), nm, f, lag))
    if abs(o_) > 1: bad.append((nm, f, round(float(o_), 2)))
worst = max(abs(onset(x, h_) - f if isinstance(h_, tuple) else onset(x, h_)) for f, nm, x, gg, p, h_ in SY); chk(f"event sync: all {len(SY)} effects start (sweeps on cuts: peak) within 1 frame", not bad, bad or f"worst {worst:.2f} frames")
cor.sort(reverse=True); chk("event sync, found again in the finished effects track by cross-correlation: within 1 frame", cor[0][0] <= 1, [(c_[1], c_[2], round(c_[3], 2)) for c_ in cor[:3]])
aud.sort(); chk("every effect stands out of the rest of the bed in at least one octave band (>= 0 dB)", aud[0][0] >= 0, [(a_[1], round(a_[2], 1), round(a_[0], 1)) for a_ in aud[:14]])
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in C["cuts"] if min(abs(a - q) for q in QUIET) > 1} | {("lantern", f) for f in LAMPS} | {("sensor", q["f"]) for q in SENS} | {("alarm flash", f) for f in FLASH} | {("army step", f) for f in STEPS} | {("snore", f) for f in MV["snore"]}
need |= {("take-off " + h["who"], h["f"]) for h in MV["people"]} | {("landing " + h["who"], h["land"]) for h in MV["people"] if h["land"]} | {("mint bounce", f) for f in MV["mintBounce"] + MV["mintSteps"] + MV["mintJump"]} | {("flippers", f) for f in MV["flaps"]} | {("shuffle", f) for f in MV["shuffle"]} | {("chevron", f) for f in MV["bob"]} | {("display", C["display"]["snow"])}
need |= {("beat " + k_, BT[k_]) for k_ in ("mintHop", "mintIn", "glassHop", "glassTip", "glassOff", "glassLand", "still", "tepid", "thaw", "thawed", "noSnow", "wink", "sink", "slide", "but", "sun", "tip", "drop", "turn", "faint", "brush", "peek", "flee", "down", "lens", "tell", "slideP", "labelsOff", "atBowl", "seeBean", "seeLens", "eat0")}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones and our last films (intervals in semitones, any key): longest shared run
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Keys": "73 76 74 69 70 76 73 74 77 73 74 80 79", "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You (Xmas)": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
TUNES = {'hook': HOOK, 'outro': OUTRO, 'lullaby': [(b, m, 0) for b, m in LULL], 'motif': [(i, m, 0) for i, m in enumerate((0, 3, 2, 1, 5))]}; IVS = [np.diff([q[1] for q in s_]).tolist() for s_ in TUNES.values()]
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((max(run(iv, x) for iv in IVS), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tunes match no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("voice words (speech band, dB):", [(w["w"], int(round(rms(vS[:, p:q] * g_)))) for w, (p, q) in zip(words, IW)])
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, HOP0, GULP, GHOP, GTIP, CLONK, STILL, FREEZE, CUBE, TEPID, THAW, THAWED, BURST, TRICK, WINK, WEIRD, WF['part'], ROOM, WF['tiny'], SNORE, WALK, SLIDE, ON, WINTER, BRAIN, ALARM, ICEW, BUT, SUN, TIP, FIELD, DROP, ARMY, PUFF, BUGS, BATH, BRUSH, BUG, SPRAY, BUTN, END, TELL, LAUGH, STORM, LC, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} band {f3(mus * g_)} colours {f3(col * g_)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
