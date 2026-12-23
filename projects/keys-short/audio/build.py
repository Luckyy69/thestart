# Sound for "Keys" (SAY THIS WHEN YOU LOSE YOUR KEYS), Bean Stories: 828 frames @ 30 fps, 1324800 samples, 48 kHz stereo, a LOOP.
# All own synthesis (numpy / scipy; no samples, no voice-like sounds, original music). Kit: dsp.py, instruments.py, sfx_gen.py.
# Times come LIVE from the picture on every build: `node out/keys/cues.mjs` (beats, events, windows, echoes, bars ...) + moves.mjs (every swing of the hat, hops, flights, slow blinks) + ../voice/words.json.
# MUSIC: a sneaky winter band in D minor, straight, 139 BPM, a 3-3-2 limp (plucked bass, a barrel drum, boots in dry snow, a hammered-string chop, a low hollow reed with a glass marimba on top: "look left ... look right").
#   the red panda's flat look = the band stops dead. KEYS! = the whole band on one bare chord, and THE MOUNTAINS answer three times with the same instruments (darker, further, wetter).
#   THE WINDOWS = one note each. "Now the weird part" = no band, no beat: glass tones that glide, a third of the way round the circle (F#). THE STUDY = a clock that ticks faster and faster until FASTER!
#   THE BRAIN = a small music box in F, the word bounces on its notes. FOUND (SMART!) = the tune's chord turns to D MAJOR, everybody at once: the peak. The end = the tune in major.
#   THE LAST LAUGH = no music, cold air, two hops, and one dry door creak. The loop's pick-up answers it.
# THE HIDDEN JOKE: the keys hang on his hat, so every swing of the hat has a very small, light jingle.
# BALANCE: the script finds its own gains (balance() below): when an event moves and drowns, it is lifted, then its neighbours and the band make room for it.
# Everything is built on a CIRCULAR time line (827 -> 0). mix.wav is replaced only when every check passes. Tests: JITTER=<seed> moves the picture's events by up to 2 frames (writes nothing). -v = details.
import json, os, re, subprocess, sys, tempfile, time
import numpy as np
from scipy import ndimage, signal
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, shelf, colored, fades, pan, st, integrated, read_wav, write_wav, phase,
                 shape, make_ir, convolve_st, true_peak, momentary, widen, limiter, modal)
from instruments import m2f, pluck, pad, cymbal, celesta, musicbox, fm_bell, sub_bass
import sfx_gen as G
from sfx_gen import thump, bloop, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("OUT_DIR", "/home/user/keys-short/audio"); os.makedirs(OUT, exist_ok=True)
CUES = os.environ.get("CUES_MJS", "/home/user/thestart/out/keys/cues.mjs")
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
    if JIT:                                           # a test: the same events, up to 2 frames elsewhere (everything on one frame moves together)
        rj = rng(int(JIT)); mp = {f: int(rj.integers(-2, 3)) for f in range(1, 816)}; keep = {c["beats"][k] for k in ("okay", "shout", "study", "brain", "smart", "end", "weird")}; mv = lambda f: f + mp.get(f, 0) if f not in keep else f
        for l_ in (c["events"], c["plops"], c["shout"]["echoes"], c["bounces"], c["sweep"], m["hats"], m["people"]):
            for q in l_: q["f"] = mv(q["f"])
        for q in m["people"]: q["land"] = q["land"] and mv(q["land"])
        for q in m["flights"]: q["f"], q["land"] = mv(q["f"]), mv(q["land"])
        c["windows"] = [mv(f) for f in c["windows"]]; c["beats"] = {k: mv(f) for k, f in c["beats"].items()}; m["blinks"] = [mv(f) for f in m["blinks"]]; c["laugh"]["hop1"] = [mv(f) for f in c["laugh"]["hop1"]]; c["laugh"]["hop2"] = [mv(f) for f in c["laugh"]["hop2"]]; m["lean"] = mv(m["lean"]); b_ = c["beats"]; c["duck"]["land"], c["duck"]["fly"], c["duck"]["bubble"], c["keyFlight"]["hat"], c["laugh"]["open"], c["laugh"]["creak"] = b_["full"], b_["full"] - 11, b_["name"] - 5, b_["hatLand"], b_["open"], b_["creak"]
    return c, m
C, MV = timing()
VOICE = os.environ.get("VOICE_DIR", "/home/user/keys-short/voice")
words = json.load(open(os.path.join(VOICE, "words.json")))
FPS, TOTAL, N, BT, WF, WE, NB = 30, C["total"], C["samples"], C["beats"], C["words"], C["wordEnds"], C["beatsN"]
assert (TOTAL, N, NB, SR) == (828, 1324800, 64, 48000)
R = np.random.default_rng(20270121); r_ = lambda: rng(int(R.integers(1 << 30)))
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
PLOP, FLAT, OKAY, BREATH, SHOUT, LOUD, SOUNDS, BUT, WORK, WEIRD, SKY, STUDY, GLIDE, NAME0, NAME, SPOT, FASTER, FULL, BRAIN, WAKE, PICT, EYES, KEYE, LOOK, UP, SO, DROP, SEE, JOY, SMART, HATL, END, BUB, TELL, LAB, LAUGH, LEAN, CREAK, OPEN, LENS, LC = (BT[k] for k in
    ("plop", "flat", "okay", "breath", "shout", "loud", "sounds", "but", "nod", "weird", "sky", "study", "glide", "name0", "name", "spot", "faster", "full", "brain", "wake", "picture", "eyes", "keyEyes", "look", "up", "so", "drop", "see", "joy", "smart", "hatLand", "end", "bubble", "tell", "labelsOff", "laugh", "lean", "creak", "open", "lens", "loopCut"))
EV = C["events"]; WINS = C["windows"]; ECH = C["shout"]["echoes"]; BNC = C["bounces"]; SWP = C["sweep"]; LGH = C["laugh"]; SHEND = C["shout"]["end"]
AF = min(max(HATL, WE["smart"] + .4), END - 3)       # the keys land on his hat, the word is over: the whole band once more

# ============================ HARMONY ============================
CH = {"Dm": (38, (2, 5, 9)), "Gm6": (43, (7, 10, 4)), "A7": (45, (9, 1, 7)), "Bb7": (46, (10, 2, 8)), "Bb": (46, (10, 2, 5)), "Gm": (43, (7, 10, 2)), "F#": (42, (6, 10, 1)), "E": (40, (4, 8, 11)), "Am": (45, (9, 0, 4)), "F": (41, (5, 9, 0)), "Dm7": (38, (2, 5, 0)), "E7": (40, (4, 8, 2)),
      "C": (36, (0, 4, 7)), "G": (43, (7, 11, 2)), "G7": (43, (7, 11, 5)), "F#o": (42, (6, 9, 0)), "D": (38, (2, 6, 9)), "Asus": (45, (9, 2, 4)), "Bm": (47, (11, 2, 6))}
TB = np.ceil(fb(WORK) - .3)                          # the beat on which the tune comes back after WORK!
HARM = sorted([(0, "Dm"), (Bf(1.5) - 1, "Gm6"), (Bf(2.5) - 1, "A7"), (Bf(3) - 1, "Dm"), (Bf(5) - 1, "Bb7"), (OKAY - 1, "Dm"), (WF["this"] - 1, "Gm6"), (BREATH, "A7"), (SHOUT - 1, "Dm"), (SOUNDS - 1, "Gm"), (WINS[4] - 1, "Bb7"), (BUT - 1, "A7"), (WORK - 1, "Dm"), (Bf(TB + 1.5) - 1, "Gm6"),
        (WEIRD - 1, "F#"), (WF["part"] - 1, "E"), (STUDY - 1, "Am"), (WF["people"] - 1, "F"), (GLIDE - 1, "Dm7"), (WF["picture"] - 1, "E7"), (NAME0 - 1, "Am"), (NAME - 1, "F"), (SPOT - 1, "Dm7"), (FASTER - 1, "G7"), (FULL - 1, "C"), (WE["faster"] - 6, "F#o"),
        (BRAIN - 1, "F"), (WAKE - 1, "Gm"), (PICT - 1, "F"), (WF["brain"] - 1, "Bb"), (EYES - 1, "Gm6"), (LOOK - 1, "Dm"), (UP - 1, "A7"), (SO - 1, "Bb"), (DROP - 1, "Gm"), (SEE - 1, "Asus"), (JOY - 1, "A7"), (SMART - 1, "D"), (AF - 1, "D"), (END - 1, "D"), (Bf(55.5) - 1, "G"), (Bf(56.5) - 1, "A7"), (Bf(57) - 1, "D"), (Bf(58) - 1, "Bm"), (Bf(59) - 1, "A7"), (Bf(59.5) - 1, "D"), (LC - 1, "A7")], key=lambda q: q[0])
def chordf(f): f = (f + .01) % TOTAL; return CH[[c for a, c in HARM if f >= a][-1]]
def near(pcs, lo): return [m for m in range(lo, lo + 26) if m % 12 in pcs][:6]

# ============================ THE WINTER BAND ============================
def drum(): return fades(modal(0.4, [(82, 1.0, 0.11), (149, .35, .045), (228, .14, .025)], None, 0.4, 0.014) + 0.25 * lp(r_().standard_normal(ns(0.4)), 900) * np.exp(-tt(0.4) / 0.006), 0.0008, 0.05)      # an empty barrel
def boot(d=.15): return fades(add(nrm(lp(G.crackle(r_(), d, 380, (700, 2600), [(0, 1), (.4, .7), (1, 0)], 1), 3800)), .45 * nrm(thump(r_(), 130, 70, 1, .12, .025))), .001, .03)      # a step in dry snow: krk
def rimt(f=640): return add(nrm(G.woodblock(r_(), f, 1, .09)), .4 * nrm(G.tick(r_(), 1800, .002, 1)))
def hammer(m, d=.4, br=.75): x = nrm(pluck(m2f(m), .8, r_(), d, br, .11)); y = nrm(pluck(m2f(m + .06), .8, r_(), d, br, .13)); return add(x, .8 * y)      # hammered double strings
def chop(ms, d=.16):
    y = np.zeros(ns(d + .04))
    for i, m in enumerate(ms): G._place_mono(y, nrm(hammer(m, d, .6)) * np.interp(tt(d), [0, d * .4, d], [1, .6, 0]), i * .006)
    return y
def bassp(m, d=.34): return lp(add(nrm(sub_bass(m2f(m), max(d - .08, .05), .8)), .7 * nrm(pluck(m2f(m), .7, r_(), d, .35))), 1400)
def reed(m, d, bright=1900, scoop=-.5, breath=.03):   # a low hollow reed: odd partials, a little scoop into the note
    t = tt(d + .05); e = (1 - np.exp(-t / .012)) * np.interp(t, [0, d * .75, d + .05], [1, .8, 0]); f0 = m2f(m); ph = phase(m2f(m + scoop * np.exp(-t / .022) + .06 * np.sin(TAU * 5.6 * t) * np.clip(t / .25, 0, 1)))
    y = sum(a * np.sin(k * ph + .3 * k) for k, a in ((1, 1), (2, .08), (3, .52), (4, .06), (5, .34), (7, .20), (9, .11), (11, .06)) if f0 * k < 9000); return fades(lp((y + breath * bp(r_().standard_normal(len(t)), 900, 4000, 1)) * e, bright), .002, .02)
def ice(m, d=.6, v=.6): f = m2f(m); return fades(add(modal(d, [(f, 1, .16 * (900 / f) ** .3), (f * 3.93, .28 * v, .05), (f * 9.1, .08 * v, .015)], r_()), .15 * v * nrm(G.tick(r_(), 3500, .001, 1))), .0005, .05)      # glass marimba
def glass(m, d, m1=None):                             # a rubbed glass: slow in, slow out, it may glide
    t = tt(d); u = t / d; ph = phase(m2f(m + ((m1 or m) - m) * (3 * u ** 2 - 2 * u ** 3) + .05 * np.sin(TAU * 4.1 * t))); return fades((np.sin(ph) + .16 * np.sin(2.01 * ph) + .06 * np.sin(3.98 * ph)) * np.sin(np.pi * np.clip(u, 0, 1)) ** .7, .01, .05)

# ---- the tune (beat, midi, beats), straight: look left (down a fourth), a peek (up a tritone), look right; tested below against well-known ones and the last films
HOOK = [(-.5, 73, .25), (-.25, 76, .25), (0, 74, .6), (.75, 69, .25), (1, 70, .45), (1.5, 76, .8), (2.5, 73, .45), (3, 74, .8), (4, 77, .6), (4.75, 73, .25), (5, 74, .45), (5.5, 80, .8), (6.5, 79, .4)]
BACK = [(TB, 74, .6), (TB + .75, 69, .25), (TB + 1, 70, .45), (TB + 1.5, 76, .7), (TB + 2.25, 73, .25)]
FANF = [(fb(SMART), 74, .4), (fb(SMART) + .5, 78, .25), (fb(SMART) + .75, 81, .25), (fb(SMART) + 1, 86, .5)]
OUTRO = [(54.5, 69, .25), (54.75, 71, .25), (55, 76, .45), (55.5, 79, .8), (56.5, 73, .45), (57, 74, .8), (58, 78, .6), (58.75, 73, .25), (59, 76, .45), (59.5, 74, .3)]
MEL = [q for q in HOOK if Bf(q[0]) < FLAT - 3] + [q for q in BACK if WORK - 2 <= Bf(q[0]) < WEIRD - 4] + [q for q in OUTRO if END < Bf(q[0]) < LAUGH - 2]
SEC = [(0, (1, 1, 1, 1, 1)), (FLAT - 1, (0,) * 5), (OKAY - 1, (.55, 0, .5, .85, .5)), (BREATH - 1, (0,) * 5), (SOUNDS - 1, (0, .5, .5, .6, 0)), (BUT - 1, (0, 0, .4, .6, .3)), (WORK - 1, (1, .9, .9, 1, .9)), (WEIRD - 1, (0,) * 5),
       (STUDY - 1, (.3, 0, 0, .55, 0)), (NAME0 - 1, (.5, 0, .3, .7, .3)), (FASTER - 1, (.8, .3, .8, .85, .8)), (FULL - 1, (1, .8, 1, 1, 1)), (BRAIN - 1, (0, 0, .25, .4, 0)), (EYES - 1, (0,) * 5), (LOOK - 1, (0, .5, 0, .6, 0)), (UP - 1, (0,) * 5), (SMART - 1, (1.2, 1, 1.1, 1.1, 1.2)), (LAUGH - 1, (0,) * 5), (LC - 1, (1, 1, 1, 1, 1))]      # drum, boots, brushed ice, bass, chops
def section(f): f = f % TOTAL; return [s for a, s in SEC if f >= a - .01][-1]
DR, SH, BS, UK, LD = (bus() for _ in range(5))
for q in range(NB * 4):                               # a straight grid of sixteenths, a bar of two beats: 3 + 3 + 2
    b = q / 4; s = q % 8; f = Bf(b); K, T, H, B, A = section(f); ro, pcs = chordf(f); tm = Bt(b); odd = (q // 8) % 2
    if K and s in (0, 6): P(DR, drum(), tm, (.44 if s == 0 else .24) * K)
    if K and s == 3: P(DR, nrm(rimt()), tm, .060 * K, .25)
    if T and s == 4: P(DR, nrm(boot()), tm, .13 * T, -.15)
    if T and s == 0 and odd: P(DR, nrm(boot(.1)), tm, .05 * T, .2)
    if B and s in (0, 3, 6): m = ro + (0, 0, 0, 7 if ro < 43 else -5, 0, 0, 12 if odd and ro < 43 else 0)[s]; P(BS, nrm(bassp(m, .30 if s != 6 else .2)), tm, .25 * B * (1, 0, 0, .75, 0, 0, .8)[s])
    if A and s in (2, 4, 7): P(UK, nrm(chop(near(pcs, 57)[:3])), tm, (.085 if s != 4 else .125) * A, -.35)
    if H and q % 2 == 0: P(SH, lp(G.hat(r_(), 1.0, .06, .008 if s % 4 else .014), 9500), tm, H * (.045 if s % 4 else .028), .4)
def sing(q, lead, g=1.0, up=12):
    b, m, d = q; P(lead, nrm(reed(m - 12, Bt(d) * .92)), Bt(b), .150 * g, .10); P(lead, nrm(reed(m, Bt(d) * .85, 2600)), Bt(b), .055 * g, .10); P(lead, nrm(ice(m + up)), Bt(b), .070 * g, .35); P(lead, nrm(hammer(m, .35)), Bt(b), .045 * g, -.15)
    if d >= .55: P(lead, nrm(reed(near(chordf(Bf(b))[1], m - 21)[0], Bt(d) * .7, 1300)), Bt(b), .05 * g, -.25)
for q in MEL: sing(q, LD)
WET = make_ir(.7, 411, hf=1.5); HALL = make_ir(1.8, 423, hf=1.0, pre=.03); VALLEY = make_ir(2.6, 437, hf=1.8, pre=.02)
dry = DR + SH + BS + UK + LD; mus = dry + .08 * circ(lambda z: convolve_st(z, WET), hp(.4 * DR + SH + UK + 1.2 * LD, 300))
full = np.concatenate([mus[:, :ns(F(FLAT - 2))], mus[:, ns(F(END)):ns(F(LAUGH - 2))]], 1); g0 = 10 ** ((-17.0 - integrated(full)) / 20); mus *= g0
play = np.array([float(any(section((f + .5) % TOTAL))) for f in range(TOTAL)]); mus *= ndimage.uniform_filter1d(np.repeat(play, int(SPF)), ns(.03), mode="wrap")      # (it stops dead)

# ============================ COLOURS ============================
mus2, big = bus(), bus()
def M(x, f, g, p=0.0, buf=None): P(mus2 if buf is None else buf, nrm(x), F(f), g, p)
def cpad(ms, f0, f1, g, warm=900, att=.4, rel=.4, buf=None):
    x = pad([m2f(m) for m in ms], max(F(f1 - f0) - rel, .1), .6, r_(), min(att, max(F(f1 - f0), .1) * .4), rel, warm); P(mus2 if buf is None else buf, x / np.abs(x).max(), F(f0), g)
def grid(a, b, st_, off=0.0): return np.arange(np.ceil((fb(a) - off) / st_ - .15) * st_ + off, fb(b) - .12, st_)
cpad((50, 57, 62, 65), LC, TOTAL + FLAT, .030, 700, .3, .1)
# "Okay, do this": a secret: the glass tiptoes
for i, b in enumerate(grid(OKAY, BREATH, .5)): M(ice(near(chordf(Bf(b))[1], 74)[(0, 2, 1, 3)[i % 4]], .3), Bf(b), .055, (-.5, .3)[i % 2])
# the breath: everything is sucked upward ... KEYS!: one bare chord of the whole band (D, no third)
d = F(SHOUT - BREATH) - .05; t = tt(d); u = t / d; M(fades(sum(np.sin(phase(m2f(m + 12 * u ** 2)) + i) for i, m in enumerate((45, 52, 57, 64))) * u ** 1.5, .01, .008), BREATH, .11)
def stab(top=1.0, d=.9, sh=0, ms=(26, 38, 45, 50, 57, 62, 69, 74, 81, 86)):       # the shout of the band: hammered strings + reeds + glass, never a voice
    y = np.zeros(ns(d + .3))
    for i, m in enumerate(ms): G._place_mono(y, add(nrm(hammer(m + sh, d, .8)), .8 * nrm(reed(m + sh, d * .55, 3800 * top, -1.2))) if 40 < m < 80 else nrm(hammer(m + sh, d, .8)), i * .003)
    return y
SHX = nrm(stab()); P(big, widen(SHX, r_(), 11, .5), F(SHOUT), .85); P(big, nrm(add(nrm(drum()), .9 * nrm(thump(r_(), 130, 36, 1, .8, .2)))), F(SHOUT), .50); P(big, widen(lp(nrm(cymbal(.9, r_(), 1.4, .7)), 8500), r_(), 11, .7), F(SHOUT), .16)
# "Sounds crazy": a crooked little pad under the windows
cpad((43, 55, 58, 62), SOUNDS, WINS[4], .035, 700, .1, .2); cpad((46, 56, 62, 65), WINS[4], BUT, .035, 700, .1, .15); cpad((45, 55, 61, 64), BUT, WORK, .05, 1100, .2, .05)
# THE WEIRD PART: no beat. Rubbed glass, F# major over a low hum, sliding into E; everything floats
cpad((30, 42, 54, 61), WEIRD - 1, WF["part"] + 4, .12, 420, .05, .5); cpad((28, 40, 52, 59), WF["part"], STUDY, .11, 420, .3, .15)
for i, (m, m1) in enumerate(((66, 66), (73, 71), (77, 75), (82, 80), (85, 87), (89, 92))): M(glass(m, F(STUDY - WEIRD) - .06 * i - .05, m1), WEIRD + 1 + 2 * i, .060 - .005 * i, -.75 + .3 * i)
for i, b in enumerate(grid(SKY, STUDY - 3, .75)): M(fm_bell(m2f((90, 85, 94, 89, 97)[i % 5]), 1.3, .5, 3.5, .8, .1, .45), Bf(b), .035, (-1) ** i * .7)
# THE STUDY: a clock. It ticks on every beat, then on every half, then on every quarter ... FASTER!
for a, b_, st_ in ((STUDY, GLIDE, .5), (GLIDE, NAME0, .5), (NAME0, SPOT, .5), (SPOT, FASTER, .25), (FASTER, FULL - 1, .25)):
    for b in grid(a, b_, st_): i = int(round(b / st_)); lv = .095 + .05 * np.clip((Bf(b) - STUDY) / (FULL - STUDY), 0, 1); M(add(nrm(G.woodblock(r_(), 2050 if i % 2 else 1560, 1, .05)), .3 * nrm(G.tick(r_(), 4200, .0015, 1))), Bf(b), lv, (-.3, .3)[i % 2])
for i, b in enumerate(grid(STUDY, FASTER, .5)): f = Bf(b); M(hammer(near(chordf(f)[1], 57 if f < NAME0 else 60)[(0, 2, 1, 2, 0, 3, 1, 4)[i % 8]], .22, .4), f, .050 + .02 * (f > NAME0), (-.45, .15, .45, -.1)[i % 4])
cpad((45, 57, 60, 64), STUDY, WF["people"], .03, 700, .1, .3); cpad((41, 57, 60, 65), WF["people"], GLIDE + 1, .03, 700, .1, .3); cpad((38, 57, 60, 65), GLIDE, WF["picture"] + 1, .032, 700, .1, .2); cpad((40, 56, 62, 64), WF["picture"], NAME0, .036, 900, .1, .1)
cpad((45, 57, 60, 64), NAME0, NAME, .035, 700, .1, .05); cpad((41, 57, 60, 65, 69), NAME, SPOT + 1, .045, 1200, .02, .2); cpad((38, 57, 60, 65, 72), SPOT, FASTER + 1, .045, 1300, .1, .1); cpad((43, 59, 62, 65, 71), FASTER, FULL, .055, 1700, .1, .03)
for i, b in enumerate(grid(FASTER, FULL, .25)): M(ice(near(chordf(Bf(b))[1], 67)[min(i, 5)], .25), Bf(b), .06 + .012 * i, .2)
cpad((36, 55, 60, 64, 67), FULL, WE["faster"] - 4, .07, 1700, .01, .2)
for i in range(3): M(reed(48 - 2 * i, .28, 700, .6), WE["faster"] - 6 + 4 * i, .04, .4)                                   # (PAL: a tired reed goes down the stairs)
# THE BRAIN: a small music box
cpad((41, 57, 60, 65), BRAIN, WAKE + 1, .035, 600, .1, .2); cpad((43, 58, 62, 65), WAKE, PICT + 1, .04, 800, .1, .1); cpad((41, 57, 60, 65, 69, 72), PICT, WF["brain"] + 1, .06, 1500, .01, .3); cpad((46, 58, 62, 65), WF["brain"], EYES, .045, 1000, .1, .1)
for i, b in enumerate(grid(BRAIN, EYES, .5)): f = Bf(b); M(musicbox(m2f(near(chordf(f)[1], 77)[(0, 1, 2, 1, 3, 2, 1, 2)[i % 8]]), .5, r_(), .7) * np.exp(-tt(.7) / .25), f, .045 if f < PICT else .065, (-.4, .4)[i % 2])
# LOOK: on tiptoe through the snow; up ... what is that?
cpad((43, 58, 62, 64), EYES, LOOK, .045, 800, .1, .08)
for i, b in enumerate(grid(LOOK, UP, .5)): M(hammer(near(CH["Dm"][1], 50)[(0, 1, 2, 1)[i % 4]], .2, .4), Bf(b), .06, (-.3, .3)[i % 2])
cpad((45, 55, 61, 64), UP, SO, .04, 900, .1, .08); cpad((46, 58, 62, 65), SO, DROP, .085, 900, .15, .03); cpad((43, 58, 62, 67), DROP + 3, SEE + 1, .035, 900, .1, .15); cpad((45, 57, 62, 64), SEE, JOY + 1, .05, 1100, .2, .1); cpad((45, 55, 61, 64, 67), JOY, SMART - 1.5, .07, 1900, .05, .03)
rl = np.arange(fb(SEE), fb(SMART) - .2, .25)
for i, b in enumerate(rl): M(drum(), Bf(b), .05 + .16 * i / len(rl)); M(ice((69, 71, 73, 74, 76, 78, 79, 81, 83, 85)[min(9, i * 10 // len(rl))], .25), Bf(b), .04 + .05 * i / len(rl), .3)
# FOUND!: D major, everybody (THE PEAK), and once more when the keys land on his hat
MAJ = (26, 38, 45, 50, 57, 62, 66, 69, 74, 78, 81, 86, 90, 93)
def tutti(f, g, d=1.0, low=1.0):
    for i, m in enumerate(MAJ):
        x = add(nrm(hammer(m, d, .8)), .75 * nrm(reed(m, d * .6, 4200)) if 40 < m < 80 else np.zeros(9), .7 * nrm(ice(m + 12, .8)) if m > 65 else np.zeros(9)); P(big, nrm(x), F(f) + .003 * i, .28 * g, -.65 + .1 * i)
    P(big, nrm(add(nrm(drum()), .8 * nrm(thump(r_(), 130, 38, 1, .7, .18)))), F(f), .95 * g * low); P(big, widen(lp(nrm(cymbal(.9, r_(), 1.6, .8)), 8500), r_(), 11, .7), F(f), .24 * g)
tutti(SMART, 1.0); cpad((38, 50, 57, 62, 66, 69), SMART, END + 3, .50, 2200, .006, .2, big); tutti(AF, 1.25, .5)
for q in FANF: sing(q, big, 1.5)
for i in range(16): P(big, G.tick(r_(), 4200, .004, 1), F(SMART + 2 + 1.2 * i), .05, float(np.sin(i * 2.4)) * .8)      # gold chips
big = circ(lambda z: lp(z, 6500, 1), big); BIGC = big.copy()
cpad((50, 57, 62, 66), END, LAUGH, .035, 1000, .1, .05)

# ============================ SFX: every visible event ============================
def slide(m0, m1, d, h=.18, curve=1.0, vib=0.0): t = tt(d); u = t / d; ph = phase(m2f(m0 + (m1 - m0) * u ** curve + vib * np.sin(TAU * 7 * t))); return fades((np.sin(ph) + h * np.sin(2 * ph) + .3 * h * np.sin(3 * ph)) * (1 - np.exp(-t / .006)) * np.interp(u, [0, .6, 1], [1, .85, 0]), .002, .02)
def puff(d=.2, f=1500, tau=.05): t = tt(d); return fades(lp(colored(len(t), r_(), .5), f) * np.exp(-t / tau) * (1 - np.exp(-t / .003)), .001, .03)
def tock(f=900): return G.woodblock(r_(), f, 1, .1)
def snow(k=1.0): return add(nrm(thump(r_(), 170 * k, 62 * k, 1, .22, .045)), .55 * nrm(puff(.2, 1300, .04)), at(.35 * nrm(lp(G.crackle(r_(), .11, 300, (600, 2200), [(0, 1), (1, 0)], 1), 3000)), .012))      # fumph: into soft snow
def jingle(k=0, n=4, d=.14):                          # the keys on the red tag: a few tiny clinks of thin metal
    q = r_(); return fades(add(*(at(modal(d, [(f * q.uniform(.97, 1.03), a, tau) for f, a, tau in ((3350 + 180 * (k % 3), .8, .030), (5230, 1, .024), (7480, .7, .016), (9300, .22, .008))], q) * (1, .7, .8, .5, .4)[i % 5], .019 * i + (q.uniform(0, .006) if i else 0)) for i in range(n))), .0004, .02)
def spring(m=62, d=.32): t = tt(d); ph = phase(m2f(m + 5 * np.sin(TAU * 15 * t) * np.exp(-t / .11))); return fades((np.sin(ph) + .4 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.exp(-t / .1), .0008, .04)
def spark(ms, st_=.03): return add(*(at(nrm(ice(m, .7, .9)) * (1 - .1 * i), st_ * i) for i, m in enumerate(ms)))
def tink(): return modal(.3, [(2090, 1, .06), (3470, .6, .04), (5210, .35, .025)], r_())
def squeak(a=78, b=84): return slide(a, b, .09, .5, .7)
def creak(d, f0, f1, g1=1.0):                         # a dry hinge: stick and slip, a train of tiny wooden knocks whose rate climbs and sags
    n = ns(d); x = np.zeros(n); q = r_(); t = 0.0
    while t < d: x[min(n - 1, ns(t))] += q.uniform(.6, 1); u = t / d; t += 1 / ((f0 + (f1 - f0) * np.sin(np.pi * min(1, u * 1.15)) ** 1.2) * q.uniform(.93, 1.07))
    y = sum(g * signal.lfilter(*signal.iirpeak(f, f / bw, fs=SR), x) for f, bw, g in ((390, 60, 1), (735, 80, 1.1), (1180, 110, .9), (1960, 170, .6), (3050, 260, .3))); y = lp(y, 5200, 4); return fades(nrm(y) * np.interp(np.arange(n) / n, [0, .08, .7, 1], [.7, 1, .8, 0]) * g1, .001, .03)
THING = {"shoe": lambda: thump(r_(), 250, 120, 1, .14, .03), "teapot": tink, "duck": lambda: at(squeak(), .01), "cap": lambda: lp(G.flap(r_(), .1, 1, 500, 2600), 3000), "fish": lambda: at(.8 * nrm(bloop(620, 260, .1, 1, .03)), .008), "cup": tink, "sock": lambda: puff(.12, 1200, .03), "book": lambda: add(nrm(tock(330)), .6 * nrm(G.page(r_()))), "clock": lambda: tock(1900)}
thing = lambda k: nrm(THING.get(k, lambda: tock(700))())

# ---- things fly out of his coat and plop into the snow
for i, q in enumerate(MV["flights"]):
    p = float(np.clip(1.4 * q["x"], -.7, .7)); S(add(nrm(puff(.1, 2600, .025)), .8 * nrm(slide(60, 74, .11, .1))), q["f"] % TOTAL, .12, p, f"the {q['kind']} flies out of the coat")
    S(add(nrm(snow()), .6 * thing(q["kind"]), .35 * nrm(ice((74, 69, 70, 73, 77)[i % 5] + 12, .4))), q["land"], .40, p, f"PLOP: the {q['kind']} lands in the snow")
# ---- the hidden clue: every swing of the hat
for i, h in enumerate(MV["hats"]): S(jingle(i, 2 + min(3, int(h["v"] / .03))), h["f"], .030 + .30 * min(h["v"], .12), .12, "jingle: the hat swings")
# ---- the events of the picture, by name
gi = 0
for q in EV:
    f, i = q["f"], q["id"]
    if i == "plop": continue                          # (above)
    elif i == "do": S(add(nrm(tock(620)), .5 * nrm(ice(81, .4))), f, .18, 0, "do: he comes closer")
    elif i == "KEYS": S(nrm(add(nrm(thump(r_(), 150, 40, 1, .7, .2)), .7 * nrm(drum()))), f, .58, 0, "KEYS!: the shout"); S(spark((86, 93, 98), .02), f, .12, .2)
    elif i == "loud": S(add(nrm(drum()), .6 * nrm(hammer(50, .5)), .5 * nrm(ice(86))), f, .34, 0, "LOUD: the word shakes")
    elif i == "work": S(add(nrm(drum()), .8 * nrm(chop((57, 62, 65, 69), .2)), .5 * nrm(ice(86))), f, .34, 0, "WORK!: a very sure nod")
    elif i == "name": S(add(nrm(bloop(330, 760, .15, 1, .05)), .9 * nrm(spark((77, 84, 89))), .6 * nrm(drum())), f, .32, -.2, "NAME: she says it")
    elif i == "spot": S(add(nrm(spark((84, 88, 91, 96), .025)), .6 * nrm(squeak(80, 87))), f, .26, .15, "the duck wakes up in the mess")
    elif i == "faster": S(add(nrm(drum()), .8 * nrm(snow(1.2)), .8 * nrm(spark((84, 88, 91, 96), .02)), .5 * nrm(squeak())), f, .42, -.1, "FASTER!: the bar is full, the duck lands")
    elif i == "boing": S(add(nrm(spring(65 + 4 * gi)), .6 * nrm(tock(500)), .7 * nrm(musicbox(m2f(77 + 4 * gi), .6, r_(), .5))), f, .28, (-.45, .45)[gi % 2], "BOING: the word bounces off a picture"); gi += 1
    elif i == "wake": S(add(nrm(spring(70)), .7 * nrm(tock(420)), .8 * nrm(spark((77, 82, 86)))), f, .30, 0, "the word lands on the sleeping picture")
    elif i == "picture": S(add(nrm(drum()), *(.6 * nrm(ice(m, .9)) for m in (77, 81, 84, 89, 93)), .5 * nrm(fm_bell(m2f(89), .8, .6, 2.0, .8, .1, .25))), f, .42, 0, "THE PICTURE WAKES UP")
    elif i == "eyes": S(add(nrm(jingle(0, 3)), nrm(ice(94, .6)), at(.8 * nrm(ice(98, .6)), .045)), f, .20, 0, "two little gold keys in his eyes: ting-ting")
    elif i == "drop": S(add(nrm(spring(57, .4)), .6 * nrm(jingle(1, 5, .2))), f, .34, .15, "BOING: the keys drop beside his nose")
    elif i == "smart": S(nrm(add(nrm(thump(r_(), 140, 36, 1, .9, .24)), .8 * nrm(drum()))), f, 1.05, 0, "FOUND!: the whole band"); S(add(nrm(jingle(2, 5, .25)), .9 * nrm(spark((86, 90, 93, 98), .024))), f, .20, .2)
    elif i == "hatland": S(add(nrm(jingle(1, 5, .2)), .8 * nrm(snow(1.3))), f, .32, 0, "the keys land on his hat")
    elif i == "happened": S(add(nrm(bloop(380, 900, .12, 1, .035)), .4 * nrm(tock(880))), f, .24, 0, "the bubble pops on 'happened'")
    elif i == "creak": S(creak(max(F(OPEN - f) + .03, .12), 34, 75), f, .24, .3, "CREAK: a crack of light")
    else: S(add(nrm(thump(r_(), 170, 72, 1, .25, .05)), .4 * nrm(tock(600))), f, .10 + .15 * q["kick"], 0, "event " + i)      # (a new one from the picture)
# ---- the red panda looks: tk
for f in MV["blinks"]:
    if min(abs(f - x) for x in (LENS, *(q["f"] for q in EV))) > 1 or f > LAUGH: S(add(nrm(tock(1500)), .4 * nrm(tock(2150))), f, .10 if FLAT < f < OKAY or f > LAUGH else .055, .35, "the red panda blinks: tk")
# ---- KEYS!: the snow flies off the bushes; THE MOUNTAINS answer, three times, the same chord by the same instruments
woosh(SHOUT + 3, SHOUT - 2, SHOUT + 14, .20, 500, 3800, -.2, "the shout blows the snow off the bushes"); S(add(nrm(snow(.8)), at(.7 * nrm(snow(1.1)), .07), at(.5 * nrm(snow(.95)), .16)), SHOUT + 9, .18, -.5, "the snow comes down again: fumph")
for i, q in enumerate(ECH):
    x = lp(hp(nrm(stab(.8, .55, 0, (45, 50, 57, 62, 69, 74, 81))), 140), (3000, 2100, 1500)[min(i, 2)]); n_ = len(x) + ns(.7); w_ = signal.fftconvolve(x, VALLEY.mean(0))[:n_] ; S(fades(add(nrm(x), .55 * nrm(w_)) * np.interp(np.arange(n_) / SR, [0, .3, n_ / SR], [1, .55, 0]), .001, .1), q["f"], (.34, .27, .23)[min(i, 2)], float(np.clip(q["x"] / 2.6, -.85, .85)), f"the mountain answers ({i + 1})")
# ---- the neighbours' windows: click + one note each, then two eyes peep out
WN_ = (79, 82, 86, 85, 91, 92, 98, 97)
for i, f in enumerate(WINS): S(add(nrm(lp(G.switch_click(r_()), 5000)), .9 * nrm(ice(WN_[i % 8], .35)), at(.18 * nrm(bloop(700, 1200, .06, 1, .02)), F(3))), f, .20, -.75 + 1.5 * ((i * 3) % 8) / 7, f"window {i + 1} lights up")
# ---- the northern lights unfold
d = F(STUDY - SKY); t = tt(d); u = t / d; SKYX = shape(colored(len(t), r_(), .3), lambda T_, Fq: sum(np.exp(-.5 * (np.log2(np.maximum(Fq[:, None], 20) / (c0 * 2 ** (.45 * np.sin(TAU * (.35 * T_ / d + p_))))[None, :]) / .07) ** 2) for c0, p_ in ((1480, 0), (2217, .3), (2960, .6), (4435, .8))), 2048, 512)
S(add(nrm(fades(SKYX, .004, .3) * np.interp(u, [0, .02, .35, 1], [.5, .7, 1, .3])), .8 * nrm(slide(54, 78, min(.7, d), .1, .7)), .5 * nrm(glass(85, min(d, 1.2)))), SKY + 1, .16, 0, "the northern lights unfold", "start")
# ---- the study: the bars fill (each step a click, hers climbs, his crawls), the bubble, the duck, PAL falls asleep on his feet
bA, bP = np.array(C["frames"]["barAda"]), np.array(C["frames"]["barPal"]); SC = [m for m in range(69, 110) if m % 12 in (9, 11, 0, 2, 4, 5, 7)]
def step(y, v, a, b): z = [f for f in range(max(a, 1), b) if y[f] >= v > y[f - 1]]; return z[0] if z else None
for k in range(1, 10):
    f = step(bA, k / 10, STUDY, FULL - 1)
    if f: S(add(nrm(tock(1000 + 90 * k)), .9 * nrm(ice(SC[k], .25))), f, .13 + .006 * k, -.45, f"ADA's bar: {k * 10} %")
for k in range(1, 6):
    f = step(bP, k / 20, STUDY, BRAIN)
    if f: S(add(nrm(tock(420)), .7 * nrm(reed(45, .06, 700))), f, .13, .45, "PAL's bar crawls")
S(add(nrm(bloop(420, 980, .12, 1, .035)), .4 * nrm(tock(900))), C["duck"]["bubble"] + 1, .24, -.35, "ADA's bubble pops up"); S(add(nrm(bloop(700, 330, .09, 1, .03)), .4 * nrm(puff(.1, 2200, .03))), FASTER, .15, -.3, "the bubble is gone")
S(slide(69, 86, F(FULL - C["duck"]["fly"]) - .02, .2, .8), C["duck"]["fly"], .13, .1, "the duck hops down", "start")
for f in MV["doze"]: S(add(nrm(slide(52, 43, .16, .5, .9)), .5 * nrm(puff(.18, 700, .06))), f, .20, .45, "PAL tips over in his sleep")
# ---- inside the brain
woosh(BRAIN, BRAIN - 7, BRAIN + 5, .15, 400, 3000, -.5, "the word flies in"); S(slide(74, 93, F(PICT - WAKE - 7) * .7, .1, 1.2), WAKE + 8, .10, 0, "the word melts into the picture", "start")
for i in range(9): P(mus2, G.tick(r_(), 4200, .004, 1), F(PICT + 2 + 1.5 * i), .035, float(np.sin(i * 2.4)) * .8); P(mus2, G.tick(r_(), 3800, .004, 1), F(FULL + 2 + 1.5 * i), .04, float(np.cos(i * 2.4)) * .8)      # confetti
# ---- his look: cup ... sock ... book ... shoe ... no ... no ... up!
for i, q in enumerate(SWP): S(add(thing(q["kind"]), .7 * nrm(reed((57, 56, 55, 53)[i % 4], .075, 1500, .8))), q["f"], .22, (-.45, -.15, .2, .5)[i % 4], f"his look: the {q['kind']}: no")
S(slide(57, 76, F(SO - UP) * .85, .3, 1.3), UP, .13, .1, "... up?", "start"); S(slide(62, 70, .2, .3, .7, .3), SEE - 4, .10, .1, "his eyes cross: huh?!")
woosh(SMART - 1, SMART - 13, SMART + 2, .14, 400, 5000, 0, "everybody holds the breath")
# ---- people hop and land
PX = {"bean": 0, "panda": .4, "ada": -.35, "pal": .35, "mini": 0}; evs = [q["f"] for q in EV]; seen = []
for h in sorted(MV["people"], key=lambda q: q["f"]):
    f, z, w, k = h["f"], h["land"], h["who"], {"mini": 1.5, "panda": 1.35}.get(h["who"], 1.0)
    if min(abs(f - x) for x in evs + seen) > 1: S(bloop(210 * k, 440 * k, .11, 1, .04), f, .17, PX[w], f"{w} hops"); seen.append(f)
    if z and min(abs(z - x) for x in evs + seen) > 1: S(add(nrm(snow(k)), .4 * nrm(tock(380 * k))), z, .22 + 1.2 * h["high"], PX[w], f"{w} lands"); seen.append(z)
# ---- the end: TELL ME, the labels leave
S(add(nrm(bloop(520, 1240, .11, 1, .03)), .4 * nrm(tock(1100))), TELL, .26, 0, "TELL ME pops on 'Tell'"); S(bloop(820, 380, .1, 1, .03), LAB, .13, 0, "the labels leave")
# ---- THE LAST LAUGH: dry. The keys hop to the lock, a soft head leans on the door ... creak ... it was never locked
for n_, (a, b_) in enumerate((LGH["hop1"], LGH["hop2"])):
    S(add(nrm(jingle(n_, 3)), .5 * nrm(bloop(520, 900, .07, 1, .02))), a, .13, .1 + .15 * n_, "the keys hop"); S(add(nrm(jingle(n_ + 1, 4)), .8 * nrm(snow(1.6))), b_, .17, .15 + .15 * n_, "the keys land in the snow")
S(add(nrm(lp(thump(r_(), 150, 80, 1, .16, .035), 500)), .4 * nrm(puff(.12, 800, .03))), LEAN + 2, .13, .45, "a furry head leans on the door")
S(creak(F(LENS + 4 - OPEN), 46, 104, .9), OPEN, .24, .35, "CREEEAK: it was never locked"); S(add(nrm(thump(r_(), 120, 65, 1, .2, .04)), .5 * nrm(tock(260))), OPEN + 11, .13, .5, "the door is wide open: tock")
# ---- THE LOOP: the next thing is already in the air (its flight is above): the band's pick-up
# ---- soft air on the cuts that have no sound of their own (never on the red panda's look or the last laugh: dry)
S(add(nrm(drum()), .6 * nrm(ice(86)), .6 * nrm(ice(90)), .5 * nrm(chop((62, 66, 69), .2))), END, .30, 0, "the next picture: a soft downbeat")
QUIET = (C["cuts"][0], LAUGH); own_ = [s_[0] for s_ in SY if s_[1] and not s_[1].startswith("jingle")]; nc = 0
for a in C["cuts"]:
    if a in QUIET or a == LC or min(abs(a - x) for x in own_) <= 1: continue
    woosh(a, a - 6, a + 7, .11, 900, 4600, (-1) ** nc * .25, f"cut {a}"); nc += 1

# ============================ AMBIENCE + ROOMS ============================
place = C["frames"]["place"]; sm = lambda x: ndimage.uniform_filter1d(np.interp(FR, np.arange(TOTAL), x), ns(.03), mode="wrap")
porch, stud, brn = (sm([1.0 if p == q else 0.0 for p in place]) for q in ("porch", "study", "brain")); door = sm(C["frames"]["door"])
dryk = envf([(0, 1), (LAUGH - .5, 1), (LAUGH + .5, 0), (LC - 1, 0), (LC, 1), (TOTAL, 1)])
def noise2(slope, lo, hi, lev): x = circ(lambda z: bp(z, lo, hi, 1), np.stack([colored(N, r_(), slope), colored(N, r_(), slope)])); return x * lev / x.std()
gust = 1 + .35 * np.sin(TAU * 3 * TIME * SR / N + 1) + .25 * np.sin(TAU * 7 * TIME * SR / N)
amb = noise2(1.0, 60, 500, .0050) * (.7 + .3 * dryk) + noise2(.8, 350, 900, .0030) * porch * gust * (.4 + .6 * dryk) + noise2(.5, 1500, 5000, .0010) * stud + noise2(1.0, 120, 300, .0040) * brn + noise2(.9, 90, 400, .0025) * door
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
wl = np.array([rms(v1[ns(w["s"]):ns(w["e"])]) for w in words]); wr = (np.median(wl) - wl) * np.where(wl < np.median(wl), 0.65, 0.5); wr = np.clip(wr, -3.5, 9.0)
wr[[i for i, w in enumerate(words) if w["w"] == "SMART!"]] += 3.0; xs, ys = [], []
for w, g in zip(words, wr): xs += [w["s"], w["e"]]; ys += [g, g]
v1 *= 10 ** (ndimage.uniform_filter1d(np.interp(TIME, xs, ys), ns(0.05)) / 20)
def to_lufs(x, target): return x * 10 ** ((target - integrated(x)) / 20)
v = to_lufs(st(fades(v1, 0.002, 0.02)), -16.0); vl = limiter(v, -6.0, 0.003, 0.08, 0.003); VGR = 20 * np.log10([np.abs(vl[0, ns(w["s"]):ns(w["e"])]).max() / np.abs(v[0, ns(w["s"]):ns(w["e"])]).max() for w in words]); v = to_lufs(vl, -16.0)
lv2 = np.array([loud(v[0, ns(words[a_]["s"]):ns(words[b_e]["e"])]) for a_, b_e in PH])

# ============================ MIX ============================
MARGIN, FIRST_ = 9.8, 12.0; FULL_ = np.array([2.5 if w["w"] in ("KEYS", "SMART!") else 6.5 for w in words]);      # (all frequencies: only under KEYS and SMART! the drum and the bass may come closer)
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.04)):ns(w["e"] + 0.05)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.06), mode="wrap"), ns(0.07), mode="wrap")
gG, gD, gS = (10 ** (float(os.environ.get(k, d)) / 20) for k, d in (("GROOVE", -3.5), ("COLOR", -1.0), ("SFX", 0.0)))
BENV = envf([(0, 0), (SHOUT - 1, 0), (SHOUT - .5, 1), (WE["keys2"], .8), (LOUD, .5), (SHEND - 1, .25), (SHEND + 2, 0), (SMART - 2, 0), (SMART - 1, 1), (SMART + 3, 1), (SMART + 5, .35), (AF - 2, .35), (AF - .8, .9), (AF + .2, 1), (END - 1, 1), (END + 3, .12), (END + 8, 0), (TOTAL, 0)])
bigm = big * BENV; NOLAUGH = envf([(0, 1), (FLAT - 1, 1), (FLAT + 1, .1), (OKAY - 1, .1), (OKAY, 1), (LAUGH - .5, 1), (LAUGH + 2, 0), (LC - 1.5, 0), (LC - .5, 1), (TOTAL, 1)])
wetc = (mus2 + bigm) * (1 - .6 * brn) * (1 - .5 * stud); col = (mus2 + bigm + .18 * circ(lambda z: convolve_st(z, HALL), wetc)) * NOLAUGH
mus = mus * gG; col = col * gD; SFXR = .35 + .65 * dryk; DIP = [0.0] * len(SY); PKG = 1.0      # DIP: dB the band gives way for one effect, for four frames
def musk():                                          # the band, making room where an effect needs it
    e = np.zeros(TOTAL * 4)
    for (f, *_), d_ in zip(SY, DIP):
        if d_: i0 = int(round((f - .75) * 4)); k = np.arange(i0, i0 + 18) % len(e); e[k] = np.minimum(e[k], -d_)
    return 10 ** (ndimage.gaussian_filter1d(np.interp(FR * 4, np.arange(len(e)), e, period=len(e)), ns(.006), mode="wrap") / 20)
def render():
    x = bus()
    for f, nm, y, gg, p, how in SY: P(x, y, F(how[1] if isinstance(how, tuple) else f), gg * gS, p)
    return x, x + .08 * circ(lambda z: convolve_st(z, WET), x * SFXR)      # (nearly no room in the last laugh: dry)
SOS = signal.butter(2, 180, "lowpass", fs=SR, output="sos")
IW = [(ns(w["s"]), ns(w["e"])) for w in words]
def curve_g(g):                                      # per-word gains (dB) -> a curve; short pauses are bridged, long ones open up
    xs, ys = [], []
    for i, w in enumerate(words):
        nx = words[i + 1]["s"] if i + 1 < len(words) else words[0]["s"] + N / SR; xs += [w["s"], w["e"]]; ys += [g[i], g[i]]; gap = nx - w["e"]
        if gap > 0.16: r = min(0.12, gap * 0.4); xs += [w["e"] + r, nx - r * 0.7]; ys += [0, 0]
    xs, ys = np.array(xs), np.array(ys); o = np.argsort(xs, kind="stable"); return np.interp(TIME, xs[o], ys[o], period=N / SR)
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
    BL = circ(lambda z: signal.sosfiltfilt(SOS, z, axis=-1), bed); BH = bed - BL      # bass + the rest (zero phase): under a word the bass gives way only half as much
    g = np.zeros(len(words))
    for _ in range(80):
        c = curve_g(g); B = BL * 10 ** (0.45 * c / 20) + BH * 10 ** (c / 20); d = np.minimum(ratios(B) - want, (ratiosF(B) - FULL_))
        if (d > -0.05).all(): break
        g = np.minimum(0, g + np.minimum(d, 0) * 0.6)
        for a_, b_e in [*zip(range(len(g) - 1), range(1, len(g))), *zip(range(len(g) - 1, 0, -1), range(len(g) - 2, -1, -1))]:       # no pumping: neighbours inside a phrase differ by 9 dB at most
            if words[min(a_, b_e)]["w"][-1] not in ".!?" and max(words[a_]["s"], words[b_e]["s"]) - min(words[a_]["e"], words[b_e]["e"]) < 0.16: g[b_e] = min(g[b_e], g[a_] + 9)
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
        idx = (np.arange(L2) + a0_) % N; own = own * CV[idx] + (CB[:, idx] if min(abs(f - SMART), abs(f - SHOUT), abs(f - AF)) <= 1.5 else 0); rest = B[:, idx] - own
        aud.append((max(rms(bp(own, *q)) - rms(bp(rest, *q)) for q in BANDS), nm, f, k))
    return aud
WIN12 = 12
def peakof(B):                                       # the loudest 12 frames of the bed: around FOUND!, and anywhere else
    e = np.mean(B[:, :N // 1600 * 1600].reshape(2, -1, 1600) ** 2, axis=(0, 2)); w = np.convolve(np.concatenate([e, e[:WIN12]]), np.ones(WIN12) / WIN12, "valid")[:TOTAL]; w = 10 * np.log10(w + EPS)
    ins = np.zeros(TOTAL, bool); ins[SMART - WIN12:END + 1] = True; return float(w[ins].max()), float(w[~ins].max()), int(np.argmax(np.where(ins, -99, w))), int(np.argmax(np.where(ins, w, -99)))
def balance(steps=26, floor=1.0, aim=2.0, cap=7.0): # THE SCRIPT FINDS ITS OWN GAINS: a drowned effect is lifted first; near its cap (or if lifting did not help) the band dips for it and its louder neighbours step back
    global col, BIGC, PKG
    G0 = [s_[3] for s_ in SY]; prev = {}; best = None
    for it in range(steps):
        DRYSFX, sfx, bed, g, B = make_bed(); aud = audible(B, g); low = [(a_, k) for a_, nm, f, k in aud if a_ < floor]; inn, out, wo, wi = peakof(B); pk = inn >= out + 2.2
        sc = (len([1 for a_, _ in low if a_ < 0]) + (not pk), -min(a_ for a_, *_ in aud))
        if best is None or sc < best[0]: best = (sc, [s_[3] for s_ in SY], list(DIP), PKG)
        if not low and pk: break
        if it == steps - 2: _, gs_, dp_, pk_ = best; [s_.__setitem__(3, q) for s_, q in zip(SY, gs_)]; DIP[:] = dp_; r = pk_ / PKG; col += (r - 1) * bigm * PKG * gD * NOLAUGH * (FR > SMART - 5); PKG = pk_; continue      # (the best one found, once more, for the checks)
        for a_, k in low:
            f = SY[k][0]; need = min(aim - a_, 4); same_f = [j for j in range(len(SY)) if abs(SY[j][0] - f) <= 1.5]; stuck = k in prev and a_ < prev[k] + .4
            SY[k][3] = min(SY[k][3] * 10 ** (need / 20), G0[k] * 10 ** (cap / 20))
            if stuck or SY[k][3] >= G0[k] * 10 ** (3 / 20): DIP[k] = max(DIP[k], min(DIP[k] + 1.5 * need, 5 if it < 9 else 14))      # (a deep dip only when nothing else helps)
            if stuck and it > 3:
                for j in range(len(SY)):              # louder neighbours that ring into it (or a sweep over it): a step back, at most 4 dB
                    if j not in same_f and -9 <= SY[j][0] - f <= 5: SY[j][3] = max(SY[j][3] * 10 ** (-1.0 / 20), G0[j] * 10 ** (-4 / 20))
        prev = {k: a_ for a_, _, _, k in aud}
        if not pk:                                    # FOUND! stays the loudest moment: a louder band there, a softer rival elsewhere
            r = 10 ** (.7 / 20); col += (r - 1) * bigm * PKG * gD * NOLAUGH * (FR > SMART - 5) if PKG < 2 else 0; PKG *= r if PKG < 2 else 1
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
chk("length 1324800 stereo", mx.shape == (2, N), mx.shape)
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
chk("voice >= 9 dB over the bed in the speech band (300-5000 Hz), every word", rs.min() >= 9, f"worst {rs.min():.1f} ({words[i]['w']}), median {np.median(rs):.1f}"); chk("  full band (bass included) >= 6 dB (KEYS, SMART! >= 2)", (rf >= FULL_ - .5).all(), f"worst {rf.min():.1f} ({words[j]['w']})")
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
cr = float(chroma(0, FLAT) @ chroma(WEIRD, STUDY)); chk("'Now the weird part' changes the harmony (pitch-class likeness to the opening < 0.75)", cr < .75, f"{cr:.2f}")
gr = lvb(WEIRD + 1, STUDY - 2, mus * g_); go_ = lvb(0, FLAT - 4, mus * g_); chk("... and the band is gone there (>= 30 dB under the opening)", gr < go_ - 30, f"{gr:.0f} vs {go_:.0f} dB")
gr = lvb(FLAT + 1, OKAY - 2, (mus + col) * g_); chk("the red panda's flat look: the band stops (>= 12 dB down)", gr < go_ - 12, f"{gr:.0f} dB")
inn, out, wo, wi = peakof(b1); chk("FOUND! is the loudest moment of the bed (12-frame level, >= 2 dB over all others)", inn >= out + 2, f"frames {wi}-{wi + 12}: {inn:.1f} dB, next best elsewhere {out:.1f} dB at {wo}")
W1 = [lvb(f, f + 6) for f in range(0, SMART - 12)]; k = int(np.argmax(W1)); chk("KEYS! is the biggest moment before that", SHOUT - 6 <= k <= SHEND, f"frames {k}-{k + 6}: {W1[k]:.1f} dB"); 
eL = [lvb(q["f"], q["f"] + 4, (sfx - 0) * g_) for q in ECH]; print("  mountain echoes, effects level:", np.round(eL, 1).tolist())
mL = lvb(LAUGH + 4, LC - 3, (mus + col) * g_); chk("no music in the last laugh", mL < -60, f"{mL:.0f} dB")
nearS = float(np.percentile([lvb(x, x + 2) for x in range(LAUGH + 3, LC - 2)], 10)); oL = lvb(END + 10, LAB); chk("the last laugh is nearly silent (its pauses >= 15 dB under the outro)", nearS < oL - 15, f"{nearS:.1f} vs {oL:.1f} dB")
cL = max(lvb(f, f + 3) for f in range(CREAK, LENS)); chk("the door creak stands alone in it (>= 12 dB over the pauses)", cL > nearS + 12, f"{cL:.1f} dB")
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
need = {("event " + q["id"], q["f"]) for q in EV} | {("cut", a) for a in C["cuts"] if a not in QUIET} | {(f"window {i + 1}", f) for i, f in enumerate(WINS)} | {("plop " + q["kind"], q["f"]) for q in C["plops"]} | {("flies out: " + q["kind"], q["f"] % TOTAL) for q in MV["flights"]} | {("echo", q["f"]) for q in ECH} | {("look at " + q["kind"], q["f"]) for q in SWP}
need |= {("hat swings", h["f"]) for h in MV["hats"]} | {("bounce", q["f"]) for q in BNC if q["f"] >= BRAIN} | {("PAL dozes", f) for f in MV["doze"]} | {("panda blinks", f) for f in MV["blinks"]} | {("key hop", f) for f in LGH["hop1"] + LGH["hop2"]} | {("bubble", C["duck"]["bubble"] + 1), ("duck hops", C["duck"]["fly"]), ("duck lands", C["duck"]["land"]), ("door opens", LGH["open"]), ("keys land", C["keyFlight"]["hat"])}
need |= {("ADA bar 50 %", step(bA, .5, STUDY, FULL - 1) or FULL), ("PAL bar 10 %", step(bP, .1, STUDY, BRAIN) or FULL)} | {("beat " + k_, BT[k_]) for k_ in ("sky", "up", "tell", "labelsOff", "shout", "smart", "wake", "picture")} | {("landing " + h["who"], h["land"]) for h in MV["people"] if h["land"]} | {("take-off " + h["who"], h["f"]) for h in MV["people"]}
have = np.array([s_[0] for s_ in SY]); miss = [q for q in sorted(need, key=lambda q: q[1]) if np.abs(have - q[1]).min() > 1]; chk(f"every listed picture event has a sound within 1 frame ({len(need)} checked)", not miss, miss or "none missing")
C2, MV2 = timing(); same_ = lambda a_, b_: all(a_[k] == b_[k] for k in a_ if k != "frames"); SAME = same_(C, C2) and MV == MV2; chk("the picture's timing did not change during this build", SAME, "same" if SAME else "changed")
# --- the tune against well-known ones and our last three (intervals in semitones, any key): longest shared run
mel = [q[1] for q in sorted(MEL, key=lambda q: q[0])]; iv = np.diff(mel).tolist()
def notes(s): return np.diff([int(x) for x in s.split()]).tolist()
KNOWN = {k_: notes(s) for k_, s in {
    "(own film) Moon": "69 74 78 76 81 79 78 74 76 72 79 78 76 69 71 74", "(own film) Queue": "72 76 79 77 81 84 82 81 77 74 74 77 82 81 79 76 72 77 81 84 86 82 79 76", "(own film) Sandwich": "64 69 76 73 81 78 76 73 71 74 78 83", "Carol of the Bells": "70 69 70 67 70 69 70 67", "Deck the Halls": "67 65 64 62 60 62 64 60 62 64 65 62 64 62 60 59 60", "Let it Snow": "60 60 72 72 70 69 67 65 60", "Winter Wonderland": "67 67 67 64 67 67 64 67", "Rudolph": "67 69 67 64 72 69 67 67 69 67 69 67 72 71", "God Rest Ye": "62 62 69 69 67 65 64 62 60 62 64 65 67 69", "In the Hall of the Mountain King": "59 61 62 64 66 62 66 65 61 65 64 60 64", "Fuer Elise": "76 75 76 75 76 71 74 72 69", "Pink Panther": "63 64 66 67 63 64 66 67 72 71 64 67 71 70", "Sugar Plum Fairy": "79 76 79 78 75 77 77 77 76 72 76 75 71", "Skaters Waltz": "69 74 78 74 69 66", "Edelweiss": "64 67 74 72 67 65 64 64 64 65 67 69 67", "Do-Re-Mi": "60 62 64 60 64 60 64 62 64 65 65 64 62 65", "Chicken Dance": "67 67 69 69 64 64 67 67 67 69 69 64 64 67 67 67 69 69 72 72 71 71", "Blue Danube": "60 60 64 67 67 79 79 76 76",
    "O du lieber Augustin": "67 69 67 65 64 60 60 62 55 55 64 60 60", "Haenschen klein": "67 64 64 65 62 62 60 62 64 65 67 67 67", "Axel F": "65 68 65 65 70 65 63 65 72 65 65 73 72 68 65 72 77 65 63 63 60 67 65", "Happy Birthday": "60 60 62 60 65 64 60 60 62 60 67 65 60 60 72 69 65 64 62",
    "Twinkle": "60 60 67 67 69 69 67 65 65 64 64 62 62 60", "Ode to Joy": "64 64 65 67 67 65 64 62 60 60 62 64 64 62 62", "Jingle Bells": "64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64", "La Cucaracha": "60 60 60 65 69 60 60 60 65 69 65 65 64 64 62 62 60",
    "La Bamba riff": "60 64 67 65 65 69 72 67 65 62", "Popcorn": "71 69 71 66 62 66 59 71 69 71 66 62 66 59 71 73 74 73 74 71 73 71 73 69 71 69 71 67 71", "Funkytown": "72 72 70 72 67 67 72 77 76 72", "Baby Shark": "62 64 67 67 67 67 67 67 67", "When the Saints": "60 64 65 67 60 64 65 67 60 64 65 67 64 60 64 62",
    "Old MacDonald": "67 67 67 62 64 64 62 71 71 69 69 67", "Yankee Doodle": "67 67 69 71 67 71 69 62 67 67 69 71 67 66", "Can-can": "67 69 72 71 69 74 74 74 76 71 72 69 69 69 72 71 69 67 79 76", "Pop Goes the Weasel": "60 60 62 62 64 67 64 60 60 60 62 62 64 60",
    "Super Mario": "76 76 76 72 76 79 67 72 67 64 69 71 70 69 67 76 79 81 77 79 76 72 74 71", "Frere Jacques": "60 62 64 60 60 62 64 60 64 65 67 64 65 67 67 69 67 65 64 60", "London Bridge": "67 69 67 65 64 65 67 62 64 65 64 65 67", "Oh Susanna": "60 62 64 67 67 69 67 64 60 62 64 64 62 60 62",
    "Eine kleine Nachtmusik": "67 62 67 62 67 62 67 71 74 72 69 72 69 72 69 66 69 62", "Entertainer": "62 63 64 72 64 72 64 72 72 74 75 76 72 74 76 71 74 72", "Mary had a Little Lamb": "64 62 60 62 64 64 64 62 62 62 64 67 67", "We Wish You (Xmas)": "62 67 67 69 67 66 64 64 64 69 69 71 69 67 66 62",
    "Korobeiniki": "76 71 72 74 72 71 69 69 72 76 74 72 71 72 74 76 72 69 69", "Levan Polkka": "64 69 69 69 71 72 69 69 72 71 67 67 71 72 69 69", "It's a Small World": "64 65 67 76 72 74 72 72 71 71 62 64 65 74 71 72 71 69 67 67", "Star Wars": "55 55 55 60 67 65 64 62 72 67 65 64 62 72 67", "Star Trek TOS": "59 64 69 68 64 61 66 71 71 74"}.items()}
def run(a_, b_e): return max((next((q for q in range(min(len(a_) - i, len(b_e) - j)) if a_[i + q] != b_e[j + q]), min(len(a_) - i, len(b_e) - j)) for i in range(len(a_)) for j in range(len(b_e))), default=0)
sims = sorted(((run(iv, x), n_) for n_, x in KNOWN.items()), reverse=True); chk("the tune matches no well-known one and none of the last films (shared interval run < 5)", sims[0][0] < 5, f"{len(KNOWN)} tunes, longest: {sims[:3]}")
if "-v" in sys.argv:
    for s_ in sorted(SY, key=lambda q: q[0]): print(f"  f{s_[0]:6.1f}  {s_[1]}  ({20 * np.log10(s_[3]):.0f} dB)") if s_[1] else None
    print("voice words (speech band, dB):", [(w["w"], int(round(rms(vS[:, p:q] * g_)))) for w, (p, q) in zip(words, IW)])
    print("bed gains:", [(w["w"], int(round(x))) for w, x in zip(words, g)])
    E_ = sorted({0, 28, PLOP, FLAT, OKAY, BREATH, SHOUT, LOUD, SOUNDS, BUT, WORK, WEIRD, WF['part'], STUDY, GLIDE, NAME0, NAME, FASTER, FULL, BRAIN, WAKE, PICT, EYES, LOOK, UP, SO, DROP, SEE, SMART, AF, END, TELL, LAUGH, CREAK, LC, TOTAL})
    for a_, b_e in zip(E_, E_[1:]): f3 = lambda x: f"{lvb(a_, b_e, x):6.1f}"; print(f"  {a_:3d}-{b_e:3d} voice {f3(v * g_)} bed {f3(b1)} band {f3(mus * g_)} colours {f3(col * g_)} sfx {f3(sfx * g_)} air {f3(amb * g_)} mix {f3(mx)}")
    pre = np.abs(raw * g_).max(0); gr = 20 * np.log10((ndimage.maximum_filter1d(np.abs(mix).max(0), 480) + 1e-9) / (ndimage.maximum_filter1d(pre, 480) + 1e-9)); gr[pre < 0.05] = 0; print("max limiter GR", round(float(gr.min()), 1), "at frame", round(float(FR[int(np.argmin(gr))])))
if os.environ.get("BED"): write_wav(os.environ["BED"], b1)
if JIT: os.remove(tmpw); print(f"JITTER {JIT}: {len(OK) - sum(OK)} check(s) failed (a test: nothing written)"); sys.exit(0 if all(OK) else 1)
if not SAME and int(os.environ.get("AGAIN", 0)) < 4: os.remove(tmpw); print("the picture moved: building again"); sys.stdout.flush(); time.sleep(5); os.execve(sys.executable, [sys.executable, *sys.argv], {**os.environ, "AGAIN": str(int(os.environ.get("AGAIN", 0)) + 1)})
if all(OK): os.replace(tmpw, os.path.join(OUT, "mix.wav")); print("ALL PASS -> " + os.path.join(OUT, "mix.wav"))
else: os.remove(tmpw); print("NOT WRITTEN: " + f"{len(OK) - sum(OK)} check(s) failed"); sys.exit(1)
