# Sound for "The Door Did It" (the doorway effect), Bean Stories #22: 36.2 s (1086 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples, no downloads); kit copied from asleep-short/audio (dsp, instruments, sfx_gen).
# Cues keyed off the brief's cue FRAMES (/home/user/lookmatch/DOOR_BRIEF.md) and ../voice/words.json.
# Music map:
#  A  MARCH   jaunty tuba/bassoon "doo-doo-doo" (0-37), cut dead on the POP
#  -  (silence, clock tick; clarinet sting 102-112, wink ting 112)
#  B  EDIT    cartoon pizz/vibes groove in the brain's editing room (124-228), stop-time on SNIP, bouncier (245-405)
#  -  dead stop on the SAVE button slam (405); chime 411; sad slide whistle at the tab close (467); music-box (489-535)
#  -  HARD CUT 545: kitchen room tone only, tiptoe pizz (575-625), BWAAMP sting on the peak (637)
#  C  LAB     quirky xylophone/pizz science tune (690-812, stops for the falling door frame, nibbles 828-840)
#  D  TURN    (877) cool Am9 pad -> chiptune game loop from the TV (886-1028) + 8-bit door jingle (984)
#  -  glitch + pause on BEAN's bubble pop (1028), clarinet "hmm" (1040), 8-bit wink ting (1056), button sting (1074)
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, timpani, snare, brass, cello, celesta, kazoo, bassoon,
                         whistle, chip, chip_tri, chip_noise, fm_bell, sub_bass, synth_lead, snare_roll)
import sfx_gen as G
from sfx_gen import woodblock, bassdrum, thump, squeak, blip, harp, ubass, mute_tpt, bloop, ding, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1086          # TOTAL confirmed = DOOR_FRAMES in remotion-demo/src/videos/door/story.ts
DUR = TOTAL / FPS; N = 1737600
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261129 + 22)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def gate(t0, t1, a=0.02, b=0.02, lo=0.0): return env([(0, lo), (max(0, t0 - a), lo), (t0, 1), (t1, 1), (t1 + b, lo), (DUR + 1, lo)])
mus, hit, sfx, sfxB, sfxD, amb = (bus() for _ in range(6))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def SB(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxB)   # inside the brain (bigger room)
def SD(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxD)   # dry / digital (TV, 8-bit)
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def tvfilt(x): return np.tanh(1.2 * peq(bp(x, 380, 6000, 2), 2600, 4, 1.0)) / 1.2
def ev(t, n): EV.append((t, n))

# ---- small custom atoms
def clap(r, f=1500, d=0.4):   # clapperboard: two wooden sticks CRACK
    n = ns(d); t = np.arange(n) / SR
    y = hp(r.standard_normal(n), 1800) * np.exp(-t / 0.004) * 1.2 + modal(d, [(f, 1.0, 0.035), (f * 2.4, 0.6, 0.02), (f * 0.5, 0.5, 0.05)], r)
    y += np.sin(phase(np.geomspace(300, 90, n))) * np.exp(-t / 0.03) * 0.5
    return fades(y, 0.0003, 0.05)
def snip(r):                  # giant scissors: "shhk" metal scrape sweep + "CHK" clunk
    d = 0.5; n = ns(d); t = np.arange(n) / SR; y = np.zeros(n)
    sc = shape(r.standard_normal(n), lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (2200 + 5500 * np.clip(T[None, :] / 0.1, 0, 1))) / 0.4) ** 2), 512, 128)
    y += sc * np.clip(t / 0.005, 0, 1) * np.exp(-((t - 0.07) / 0.05) ** 2) * 1.3
    t2 = ns(0.11)
    y[t2:] += (modal(d - 0.11, [(3100, 1.0, 0.09), (4700, 0.7, 0.06), (2300, 0.5, 0.1)], r) + hp(r.standard_normal(n - t2), 2500) * np.exp(-t[: n - t2] / 0.003)) * 1.2
    y[t2:] += np.sin(phase(np.geomspace(260, 70, n - t2))) * np.exp(-t[: n - t2] / 0.05) * 0.8
    return fades(y, 0.0005, 0.05)
def ratchet(r, t0, t1, rate0, rate1, f=3000, g=0.5):   # accelerating click train (tape measure / zip)
    d = t1 - t0; y = np.zeros(ns(d) + ns(0.05)); tm = 0.0
    while tm < d:
        u = tm / d; y[ns(tm):ns(tm) + ns(0.03)] += tick(r, f * (0.8 + 0.6 * u), 0.003, g)[: ns(0.03)]
        tm += 1 / (rate0 + (rate1 - rate0) * u)
    return y
tick = G.tick
def echoed(x, reps=((0.18, 0.5), (0.37, 0.28), (0.58, 0.14))):
    y = np.zeros(len(x) + ns(0.8)); y[:len(x)] += x
    for dl, gg in reps: y[ns(dl):ns(dl) + len(x)] += lp(x, 3500) * gg
    return y
def fabric(r): d = 0.12; t = tt(d); return fades(lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.025) * (1 - np.exp(-t / 0.003)), 0.001, 0.03)
def skip_in(buf): return buf

# ---- key times
T_POP = F(37); T_CUT = F(545); T_PEAK = F(637); T_TURN = F(877); T_BEAN = F(1028)
T_SNIP = F(228); T_SAVE = F(411); T_BTN = F(405)

# ======================= MUSIC =======================
# A) MARCH 0-37: C major, q = 0.4 s
gA = bus(); QA = 0.4
for k, m in enumerate([36, 40, 43, 36, 43, 40]):
    M(brass(m2f(m), 0.17, 0.85, r_(), "tuba", scoop=-12, rel=0.03), k * QA / 2, 0.5, 0, gA, "jaunty marching tuba 'doo-doo-doo' + bassoon oom-pah (0-37)" if k == 0 else None)
for k in range(4):
    for i, m in enumerate([55, 60, 64] if k % 2 == 0 else [55, 59, 62]): M(bassoon(m2f(m - 12), 0.14, 0.7, r_(), rel=0.03), k * QA + QA / 2 + 0.003 * i, 0.12, -0.2 + 0.2 * i, gA)
for k, m in enumerate([72, 72, 76, 79, 76, 72]): M(whistle([(0, 0.15, m + 12, 0.8)], r_(), vib_depth=8)[1] if False else pluck(m2f(m + 12), 0.5, r_(), 0.3, 0.8), k * QA / 2 + 0.01, 0.1, 0.3, gA)
for k in range(8): M(snare(0.35 if k % 2 else 0.2, r_(), 0.08), k * QA / 2, 0.06, 0.15, gA)
mus += gA * gate(0.0, T_POP - 0.004, 0.0, 0.004)[None, :]
ev(T_POP, "music cuts dead on the POP (37)")

# clarinet sting at the door's creak (102-112) -> wink
for i, (m, d, tq) in enumerate([(70, 0.12, 105), (74, 0.12, 107), (73, 0.1, 109), (77, 0.5, 110)]):
    M(bassoon(m2f(m), d, 0.7, r_(), rel=0.06), F(tq), 0.2, 0.2, None, "sneaky clarinet sting (105-112)" if i == 0 else None)

# B) EDIT: jazzy cartoon groove (C major, 124 bpm), 124-228 then 245-405
QB = 60 / 124; EB = QB / 2
def edit_bars(t0, t1, busy):
    g = bus(); k = 0
    prog = [(36, [64, 67, 71]), (41, [65, 69, 72]), (43, [62, 67, 71]), (36, [64, 67, 72])]
    while t0 + k * QB < t1 - 0.01:
        tq = t0 + k * QB; bm, ch = prog[(k // 2) % 4]
        M(ubass(m2f(bm + (7 if k % 2 else 0)), 0.8, r_(), 0.35), tq, 0.45, 0, g)
        for i, m in enumerate(ch): M(vibes(m2f(m), 0.45, r_(), 0.5, trem=0, trem_depth=0), tq + EB + 0.004 * i, 0.07, -0.3 + 0.3 * i, g)
        M(woodblock(r_(), 1300 if k % 2 else 1000, 0.4, 0.06), tq + EB, 0.05, -0.4, g)
        if busy:
            M(snare(0.3, r_(), 0.08, buzz=True), tq + EB, 0.05, 0.1, g)
            M(bassdrum(r_(), 0.5), tq, 0.1, 0, g)
        k += 1
    return g
MEL1 = [(0, 76), (1, 79), (2, 84), (4, 83), (5, 79), (6, 76), (8, 77), (9, 81), (10, 84), (12, 86), (14, 84), (15, 83)]
def edit_mel(t0, nbars, g, shift=0):
    for rep in range(nbars // 4):
        for k, m in MEL1:
            tt_ = t0 + rep * 16 * EB + k * EB
            M(pluck(m2f(m + shift), 0.6, r_(), 0.3, 0.8), tt_ + (0.015 if k % 2 else 0), 0.14, 0.25, g)
            M(glock(m2f(m + shift + 12), 0.4, r_(), 0.5), tt_, 0.035, 0.35, g)
gB1 = edit_bars(F(124), T_SNIP - 0.05, False); edit_mel(F(124), 8, gB1)
mus += gB1 * gate(F(124), T_SNIP - 0.04, 0.02, 0.05)[None, :] * env([(0, 0), (F(124), 0), (F(140), 1), (DUR, 1)])[None, :]
ev(F(124), "MUSIC B: cartoon pizz/vibes groove in the brain's editing room (stop-time on the SNIP)")
M(pluck(m2f(40), 0.9, r_(), 0.5, 0.5), T_SNIP - 0.04, 0.2, 0, None)
gB2 = edit_bars(F(245), T_BTN - 0.02, True); edit_mel(F(245), 20, gB2, 2)
mus += gB2 * gate(F(245), T_BTN - 0.02, 0.02, 0.02)[None, :]
for i, m in enumerate([60, 64, 67, 72, 76]): M(pluck(m2f(m), 0.8, r_(), 0.4, 0.8), F(245) - 0.02 + i * 0.04, 0.12, -0.4 + 0.2 * i)
ev(F(245), "MUSIC B2: bouncier groove with snare + kick (scene pieces fly up)")

# SAVE chime 411 + sad tab-close + music box (489-535)
for i, m in enumerate([84, 88, 91, 96]): M(glock(m2f(m), 0.7, r_(), 1.4), T_SAVE + 0.1 + i * 0.07, 0.13, -0.3 + 0.2 * i, None, "SAVE chime (C major, bright) 411" if i == 0 else None)
for i, m in enumerate([76, 71, 67, 64]): M(bassoon(m2f(m - 12), 0.35, 0.6, r_(), rel=0.1), F(467) + 0.3 + i * 0.3, 0.2, -0.1, None, "sad descending bassoon after the poof" if i == 0 else None)
MB = [(0, 79), (1, 76), (2, 72), (3, 76), (5, 74), (6, 71), (7, 67), (9, 72)]
for k, m in MB:
    M(glock(m2f(m + 12), 0.35 * (1 - 0.06 * k), r_(), 1.5), F(489) + k * 0.28, 0.08, 0.3, None, "music-box note (ghostly bye) 489-535" if k == 0 else None)

# tiptoe pizz in the kitchen (575-625) -> BWAAMP
for i in range(8):
    M(pluck(m2f([48, 51][i % 2] + (i // 2)), 0.5, r_(), 0.2, 0.5), F(575) + i * 0.24 + 0.02 * (i % 3), 0.1, 0.3 * (-1) ** i)
ev(F(575), "MUSIC: tiptoe pizz, creeping up on the peak")
# THE PEAK: orchestral BWAAMP (hit bus)
for i, m in enumerate([34, 41, 46, 50, 53, 58]): H(brass(m2f(m), 0.7, 1.0, r_(), "stab", scoop=-30, rel=0.35, fall=-3), T_PEAK + 0.004 * i, 0.2, -0.3 + 0.12 * i, "PEAK: orchestral 'BWAAAMP' sting + timpani + cymbal" if i == 0 else None)
H(timpani(m2f(31), 1.0, r_(), 1.6), T_PEAK, 0.4, 0); H(cymbal(0.8, r_(), 1.6, 1.0), T_PEAK, 0.1, 0.2)
src = sum(pluck(m2f(m), 0.7, r_(), 1.0, 0.7) for m in (48, 55, 64)) + glock(m2f(76), 0.5, r_(), 1.0)
H(G.record_scratch(r_(), np.concatenate([src, src]), 0.45), T_PEAK + 0.45, 0.4, 0, "record scratch after the BWAAMP")

# C) LAB: quirky D-major xylophone/pizz science tune (690-812), 138 bpm
QL = 60 / 138; EL = QL / 2
def lab(t0, t1, g):
    k = 0
    BASS = [38, 45, 43, 45]; MEL = [(0, 74), (1, 78), (2, 81), (4, 79), (5, 78), (6, 74), (8, 76), (9, 79), (10, 83), (12, 81), (14, 79), (15, 78)]
    while t0 + k * QL < t1:
        tq = t0 + k * QL
        M(ubass(m2f(BASS[k % 4]), 0.8, r_(), 0.3), tq, 0.4, 0, g)
        if k % 2: M(woodblock(r_(), 1700, 0.4, 0.05), tq, 0.05, -0.4, g)
        for i, m in enumerate([62 + (k % 2) * 2, 66, 69]): M(pluck(m2f(m), 0.4, r_(), 0.15, 0.5), tq + EL + 0.004 * i, 0.07, -0.3 + 0.3 * i, g)
        k += 1
    for rep in range(int((t1 - t0) / (16 * EL)) + 1):
        for kk, m in MEL:
            tm = t0 + rep * 16 * EL + kk * EL
            if tm < t1 - 0.1: M(pluck(m2f(m), 0.8, r_(), 0.2, 0.95), tm, 0.16, 0.3, g); M(glock(m2f(m + 12), 0.3, r_(), 0.3), tm, 0.03, 0.3, g)
gL1 = bus(); lab(F(690), F(812), gL1); mus += gL1 * gate(F(690), F(811), 0.02, 0.05)[None, :] * env([(0, 0), (F(690), 0), (F(705), 1), (DUR, 1)])[None, :]
gL2 = bus(); lab(F(828), F(840), gL2); mus += gL2 * gate(F(828), F(839.5), 0.01, 0.02)[None, :]
ev(F(690), "MUSIC C: quirky xylophone/pizz lab tune (stops for the falling door frame)")
# quiz stings
for i, m in enumerate([84, 88, 91, 96]): M(glock(m2f(m), 0.7, r_(), 1.2), F(780) + i * 0.05, 0.14, -0.3 + 0.2 * i, None, "correct! quiz ding (check) 780" if i == 0 else None)
for i, m in enumerate([55, 52, 49, 43]): H(brass(m2f(m), 0.18, 0.8, r_(), "tuba", scoop=-15, rel=0.05, fall=-1), F(846) + i * 0.17, 0.2, 0, "wrong! sad tuba 'wah-wah-wah-waaah' (X) 846" if i == 0 else None)

# warp arpeggio (852-886) + D) TURN pad + chiptune
for i in range(24):
    m = [57, 60, 64, 69, 72, 76][i % 6] + 12 * (i // 6)
    M(tvfilt(chip(m2f(m), 0.055, 0.5, 0.25, rel=0.01)), F(852) + i * 0.052, 0.14, 0.2 * (-1) ** i, None, "8-bit 'warp' arpeggio (852-877)" if i == 0 else None)
gP = bus()
M(pad([m2f(m) for m in (45, 52, 57, 59, 64)], F(950) - T_TURN, 0.45, r_(), att=0.5, rel=1.2, warm=1100, detune=9), T_TURN, 0.2, 0, gP)
mus += gP * env([(0, 0), (T_TURN, 1), (F(900), 0.7), (F(950), 0.0), (DUR, 0)])[None, :]
ev(T_TURN, "THE TURN: cool mysterious Am9 synth pad, the light drops")
# chiptune game loop 886-1028 (A minor, 144 bpm, TV small speaker), soft
gC = bus(); QC = 60 / 144; EC = QC / 2; T0C = F(886)
BASSC = [45, 41, 36, 43]; ARPC = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
MELC = [[(0, 81), (2, 84), (3, 88), (4, 86), (6, 84)], [(0, 81), (2, 84), (4, 81), (6, 79)], [(0, 84), (2, 88), (3, 91), (4, 88), (6, 84)], [(0, 83), (2, 79), (4, 83), (6, 86)]]
nb = int((T_BEAN - T0C) / (2 * QC)) + 1
for b in range(nb):
    tb = T0C + b * 2 * QC; c = b % 4
    for k in range(4): M(chip_tri(m2f(BASSC[c] + (12 if k % 2 else 0)), EC * 0.8, 0.8), tb + k * QC / 2 * 1.0, 0.4, 0, gC)
    for k in range(8):
        M(chip(m2f(ARPC[c][k % 3] + 12), EC * 0.5, 0.3, 0.125, rel=0.01), tb + k * EC / 1.0 * 0.5 * 2 / 2 * 1.0, 0.09, 0, gC)
        if k % 2 == 0: M(chip_noise(r_(), 0.04, 0.4, 12000, 0.01, 5000), tb + k * EC / 2 * 2 / 2, 0.08, 0, gC)
    if b % 2 == 1: M(chip_noise(r_(), 0.12, 0.8, 5000, 0.04, 900), tb + QC, 0.18, 0, gC)
    for off, m in MELC[c]: M(chip(m2f(m), EC * 0.9, 0.5, 0.25, rel=0.02, vib=8 if off in (4, 6) else 0), tb + off * EC / 2 * 2 / 2 * 1.0, 0.2, 0, gC)
# door jingle (984): the pixel hero enters the door
for i, m in enumerate([76, 79, 83, 88, 83, 88, 91, 95]):
    M(chip(m2f(m), 0.1, 0.6, 0.5, rel=0.02), F(984) + i * 0.09, 0.3, 0.1, gC, "8-bit 'door' jingle (pixel hero enters) 984" if i == 0 else None)
cenv = env([(0, 0), (F(884), 0), (F(892), 1), (F(984), 1), (F(990), 0.4), (F(1020), 0.3), (T_BEAN - 0.01, 0.3), (T_BEAN, 0), (DUR, 0)])[None, :]
cenv = np.maximum(cenv, env([(0, 0), (F(984) - 0.01, 0), (F(984), 1), (F(984) + 0.8, 1), (F(984) + 0.9, 0), (DUR, 0)])[None, :] * 0.0)
gC2 = gC * cenv
# door jingle sits on top (not ducked down by the bed envelope)
jin = bus()
for i, m in enumerate([76, 79, 83, 88, 83, 88, 91, 95]): M(chip(m2f(m), 0.1, 0.6, 0.5, rel=0.02), F(984) + i * 0.09, 0.3, 0.1, jin)
gC2 = (gC - jin) * cenv + jin * gate(F(984), F(984) + 0.9, 0.0, 0.1)[None, :] * 0.0 + jin * 1.0
# glitch + pause on BEAN's pop: stutter the last 55 ms
i0 = ns(T_BEAN) - ns(0.055); sl = gC2[:, i0:i0 + ns(0.055)] * 0 + (gC * env([(0, 0), (F(884), 0), (F(892), 1), (DUR, 1)])[None, :] * 0.3)[:, i0:i0 + ns(0.055)]
for j in range(5):
    seg = sl * (0.7 ** j); a = ns(T_BEAN) + j * ns(0.055)
    if a + seg.shape[1] <= N: gC2[:, a:a + seg.shape[1]] += fades(seg[0], 0.002, 0.004)[None, :] * 0.0 + np.stack([fades(seg[0], 0.002, 0.004), fades(seg[1], 0.002, 0.004)])
mus += tvfilt(gC2)
ev(F(886), "MUSIC D: chiptune game loop from the TV (A minor), soft")
ev(T_BEAN, "chiptune glitch-stutters and pauses on BEAN's pop (1028)")

# E) end: suspicious clarinet "hmm", 8-bit wink, button sting
for i, (m, d, tq) in enumerate([(64, 0.35, 1040), (63, 0.45, 1046), (61, 0.5, 1050)]):
    M(bassoon(m2f(m), d, 0.7, r_(), rel=0.1), F(tq), 0.2, 0.2, None, "suspicious clarinet 'hmm' (1040-1055)" if i == 0 else None)
for i, (m, tq) in enumerate([(91, 1056), (96, 1056.8)]): M(tvfilt(chip(m2f(m), 0.09 if i == 0 else 0.16, 0.7, 0.5, rel=0.03)), F(tq), 0.3, 0.2, None, "pixel door WINK: 8-bit 'ting!' (1056)" if i == 0 else None)
for i, (m, tq) in enumerate([(72, 1068.5), (76, 1069.5), (79, 1070.5), (84, 1071.5)]):
    M(chip(m2f(m), 0.06, 0.7, 0.25, rel=0.02), F(tq), 0.22, 0.0, None, "button sting: 8-bit 'ba-da-ba-DING' (1068-1072), decays before the end" if i == 0 else None)
M(chip(m2f(96), 0.16, 0.7, 0.5, rel=0.07), F(1072.5), 0.2, 0.1); M(glock(m2f(96), 0.5, r_(), 0.3), F(1072.5), 0.08, 0.1); M(pluck(m2f(48), 0.8, r_(), 0.2, 0.5), F(1072.5), 0.2, 0)

# ======================= SFX =======================
# --- shot 1: hall (0-37)
for k in range(6):
    S(G.stroll_step(r_(), 0.7), k * 0.2 + 0.03, 0.2, 0.15 * (-1) ** k, "brisk footsteps on floorboards (0-34)" if k == 0 else None)
    S(woodblock(r_(), 220, 0.5, 0.08), k * 0.2 + 0.03, 0.1, 0.15 * (-1) ** k)
S(ding(r_(), m2f(100), 0.6, 0.6), F(20), 0.07, 0.1, "tiny 'ding' at the doorway (20)")
S(G.boink(r_(), 320), F(35), 0.35, 0.1, "BONK: rubbery 'boink' as the bubble hits the lintel (35)")
S(thump(r_(), 200, 80, 1.0, 0.2), F(35), 0.2, 0.1)
S(G.big_pop(r_()), T_POP, 0.55, 0, "POP: big bubble pop (37)")
for i in range(7): S(G.clink(r_(), None, 0.2, 1.4), T_POP + 0.02 + i * 0.035 + (i * i % 3) * 0.01, 0.07, -0.6 + 0.2 * i, "glassy shard tinkle (37-42)" if i == 0 else None)
S(ding(r_(), m2f(98), 0.6, 0.5) * 0.8, F(40), 0.12, 0.3, "the little spoon's 'plink' (40)")
S(G.clink(r_(), 3200, 0.3, 1.0), F(40) + 0.1, 0.1, 0.3)
S(squeak(r_(), 2400, 700, F(57) - F(44), 0.5, 40) if False else G.squeak(r_(), 1800, 600, 0.35, 0.5, 40), F(44), 0.18, 0, "sneaker skid squeak to a stop (44-57)")
S(G.squeak(r_(), 1500, 900, 0.2, 0.5, 30), F(50), 0.12, 0)
S(thump(r_(), 150, 70, 0.8, 0.12), F(57), 0.12, 0)
# 71-90: "hm?" + pocket pats
S(G.hm(r_(), 160, 0.5), F(71), 0.22, 0.1, "tiny confused 'hm?' (71)")
for i, tq in enumerate([76, 80, 83, 87]): S(fabric(r_()), F(tq), 0.3, -0.3 + 0.2 * i, "pocket pats (fabric) 76-87" if i == 0 else None)
# 102-112: door wakes
S(G.creak(0.6, r_(), 70, 110, G.WOOD, [(0, 0), (0.3, 1), (0.8, 0.9), (1, 0)], rough=0.1), F(102), 0.22, 0.2, "sly door creak (the door 'wakes') 102-110")
S(ding(r_(), m2f(105), 1.0, 1.4), F(112), 0.2, 0.2, "THE WINK: bright 'ting!' (112)")
S(G.shing(r_()), F(112) + 0.01, 0.06, 0.2)
# 116-152: bubble bloop + whoosh into it + projector fades up from 140
S(bloop(300, 900, 0.22, 0.8, 0.08, 0.2), F(116), 0.2, 0, "soft empty-bubble 'bloop' (116)")
SB(G.whoosh(F(152) - F(124), r_(), 0.6, 250, 3800, width=0.9, tail=0.25, air=0.3), F(124), 0.35, 0, "whoosh INTO the bubble (124-152)")
SB(G.zhoom(r_(), 0.6, 80, 300), F(138), 0.12, 0, "projector whirr fades up from 140")
# 146-215 the projector clatter loop + reel
def projector(dur, r):
    n = ns(dur); y = np.zeros(n); t = np.arange(n) / SR
    for tm in np.arange(0, dur, 1 / 20.0):
        k = ns(tm); L = ns(0.02); w = tick(r, 1800, 0.003, 0.8)[:L]; y[k:k + len(w)] += w[: n - k]
    y += lp(np.sin(phase(np.full(n, 48.0)) * 1) + 0.5 * np.sin(phase(np.full(n, 96.0))), 400) * 0.5
    return y * (0.8 + 0.2 * smooth_noise(n, r, 3))
proj = projector(F(467) - F(146), r_()) * env([(0, 0), (0.4, 1), (F(467) - F(146) - 0.1, 1), (F(467) - F(146), 0.0)])[: ns(F(467) - F(146))]
SB(proj, F(146), 0.16, 0, "film projector clatter loop (146-467), drops at the tab close")
SB(G.whirr(F(215) - F(187), r_(), 300, 2400), F(187), 0.15, 0, "film strip racing off: rising 'zzzip' (187-215)")
SB(G.crackle(r_(), F(215) - F(187), 200, (3000, 9000), [(0, 0.2), (1, 1.0)], 0.4), F(187), 0.15, 0)
for i in range(3): SB(G.flap(r_(), 0.1, 0.6), F(192) + i * 0.18, 0.12, 0.3 * (-1) ** i)
# 228 SNIP
SB(snip(r_()), T_SNIP, 0.55, 0, "SNIP! giant scissors 'shhk-CHK' (228)")
# 245 paper flutter + clothes-peg clicks
for i in range(7): SB(G.page(r_(), 0.5), F(245) + i * 0.06, 0.12, -0.6 + 0.2 * i, "paper flutter, scene pieces fly onto the rail (245)" if i == 0 else None)
for i in range(3): SB(woodblock(r_(), 2400, 0.5, 0.03) + tick(r_(), 4000, 0.002, 0.5), F(250) + i * 0.13, 0.14, 0.3 + 0.15 * i, "clothes-peg 'click click click' (250)" if i == 0 else None)
SB(G.whoosh(F(310) - F(288), r_(), 0.7, 400, 4500, width=0.8, tail=0.2, air=0.3), F(288), 0.3, 0.2, "whoosh as the door clapperboard swings round (288)")
# claps
SB(clap(r_()), F(310), 0.55, 0, "CLAP! clapperboard crack on 'scene change' (310)")
SB(G.hello(r_(), 140, 0.7), F(311), 0.08, -0.2, "director's 'and... scene!' murmur")
SB(G.chalk(r_(), 0.45), F(331), 0.14, 0.3, "chalk scribble: the slate rewrites (331)")
SB(G.chalk(r_(), 0.35), F(336), 0.1, -0.3)
SB(clap(r_(), 1700), F(356), 0.55, 0, "CLAP! again (356)")
# 405 big button slam, 411 floppy drive + chime, 444 mouse click, 467 poof
SB(G.slam(r_()), T_BTN, 0.5, 0, "BUTTON SLAM thump (405)")
n_ = ns(0.3); t_ = np.arange(n_) / SR
fl = np.sin(phase(80 + 900 * (np.sin(TAU * 11 * t_) > 0))) * 0.4 * np.clip(t_ / 0.02, 0, 1) + bp(r_().standard_normal(n_), 600, 3000, 1) * 0.5 * (0.5 + 0.5 * np.sin(TAU * 38 * t_))
fl = fl * np.clip((0.3 - t_) / 0.02, 0, 1)
SB(np.concatenate([fl, tick(r_(), 1800, 0.006, 1.0), woodblock(r_(), 900, 0.8, 0.06)]), T_SAVE - 0.3, 0.2, 0, "floppy-disk drive 'grrr-chk' (411)")
for i, m in enumerate([79, 84, 88]): SB(ding(r_(), m2f(m), 1.0, 1.4), T_SAVE + 0.02 + i * 0.1, 0.1, -0.2 + 0.2 * i, "cheerful SAVE chime (411)" if i == 0 else None)
SB(echoed(tick(r_(), 2200, 0.004, 1.0) + woodblock(r_(), 2000, 0.6, 0.03)), F(444), 0.35, 0, "giant echoing mouse CLICK (444)")
S(G.powder_puff(r_()), F(467), 0.4, 0, "POOF soft smoke puff (467)")
S(G.slide_whistle(r_(), [(0, 1500), (0.2, 1100), (0.7, 280)], 0.85), F(467) + 0.05, 0.22, 0, "sad descending slide-whistle (467)")
S(G.power_down(r_(), 0.9, 200, 35), F(467), 0.1, 0, "projector hum drops, the light drains")
# 489-535 ghostly wooo + wee wave bye
S(kazoo([(0, 79), (0.4, 84), (0.9, 81), (1.4, 76)], 1.4, 0.4, r_(), 4.0) * 0.35, F(489), 0.1, 0.4, "tiny ghostly 'wooo' (489)")
S(G.bye(r_(), 800, 0.3), F(520), 0.2, -0.3, "wee wave 'bye!' (520)")
# --- shot: kitchen
for i, tq in enumerate([563, 585, 604, 618]): S(tick(r_(), 800, 0.006, 0.6) + tick(r_(), 600, 0.01, 0.4), F(tq), 0.1, 0.2 * (-1) ** i, "soft blink clicks (563-618)" if i == 0 else None)
S(G.creak(1.0, r_(), 60, 100, G.SMALLMETAL, [(0, 0), (0.3, 1), (0.8, 0.7), (1, 0)], rough=0.12), F(590), 0.1, -0.3, "cupboard-hinge creak (590-625)")
S(G.creak(0.8, r_(), 70, 120, G.WOOD, [(0, 0), (0.5, 1), (1, 0)], rough=0.1), F(612), 0.1, -0.3)
S(kazoo([(0, 62), (0.12, 69), (0.3, 66), (0.5, 72), (0.7, 64)], 0.75, 0.6, r_(), 9.0), F(647), 0.2, 0.2, "cartoon 'huh?!' warble (645-672)")
S(G.honk(r_(), 380, 0.35), F(664), 0.12, 0.2)
S(knock(r_()) if False else thump(r_(), 140, 60, 1.0, 0.25), F(670), 0.3, -0.3, "cupboard doors SHUT: two wooden clunks (670, 676)")
S(G.knock(r_()), F(670), 0.3, -0.3)
S(thump(r_(), 120, 55, 1.0, 0.3), F(676), 0.3, 0.3); S(G.knock(r_()), F(676), 0.3, 0.3)
# --- lab
S(G.whoosh(F(706) - F(676), r_(), 0.5, 250, 3500, width=0.9, tail=0.25, air=0.3), F(676), 0.3, 0, "whoosh to the lab (676-706)")
S(G.clink(r_(), 3600, 0.25, 1.2), F(700), 0.12, 0.4, "beaker clink (700)")
for i, tq in enumerate([693, 697]): S(G.timer_tick(r_()), F(tq), 0.3, 0.2, "two stopwatch clicks (693, 697)" if i == 0 else None)
for i, tq in enumerate([726, 732]): S(ratchet(r_(), 0, 0.22, 40, 90, 3000, 0.5), F(tq), 0.25, -0.3 + 0.6 * i, "tape measures zip out 'zzzip-zzzip' (726, 732)" if i == 0 else None)
S(G.scurry(F(775) - F(743), r_(), 12, (1500, 2400)), F(743), 0.12, 0.2, "little test-bean footsteps (743-775)")
S(G.hm(r_(), 210, 0.3), F(782), 0.15, -0.3, "scientist's approving 'mm!' (782)")
S(G.slide_whistle(r_(), [(0, 1800), (1, 300)], F(823) - F(812)), F(812), 0.22, 0, "falling whistle (812-823)")
S(thump(r_(), 100, 38, 1.4, 0.5), F(823), 0.7, 0, "THUNK, the door frame lands (823) + dust")
S(G.powder_puff(r_()), F(823) + 0.03, 0.3, 0, None)
S(G.knock(r_()), F(823), 0.3, 0)
S(G.scurry(F(840) - F(833), r_(), 12, (1500, 2400)), F(833), 0.12, 0.2, "pitter-patter through the door (833-840)")
S(G.big_pop(r_()), F(840), 0.45, 0, "POP the bubble (840)")
S(G.buzzer(r_(), 0.55, 110), F(846), 0.25, 0, "'wrong!' buzzer (846)")
S(G.hup(r_(), 700, 0.2), F(849), 0.15, 0.3, "scientist's gasp (849)")
S(G.sniff(r_()), F(848), 0.12, -0.3)
SB(G.whoosh(F(886) - F(852), r_(), 0.6, 250, 4200, width=0.9, tail=0.25, air=0.3), F(852), 0.3, 0, "whoosh into the doorway (852-886)")
# --- dusk / game
SD(tvfilt(G.zhoom(r_(), 0.6, 60, 400)), T_TURN - 0.1, 0.12, 0, "TV glow powers up (877)")
rr = r_()
for i, tq in enumerate(np.arange(F(890), F(980), 0.34)):
    SD(tvfilt(chip(m2f(60 + (i % 4)), 0.05, 0.6, 0.5, rel=0.01)), tq, 0.1, 0.3, "8-bit footstep blips (890-980)" if i == 0 else None)
for i, tq in enumerate([896, 913, 931, 944, 958, 972, 996, 1006, 1016]):
    SD(woodblock(r_(), 2000, 0.5, 0.03) + tick(r_(), 3500, 0.002, 0.5), F(tq), 0.1, 0.4 * (-1) ** i, "controller button clacks" if i == 0 else None)
S(G.big_pop(r_()), T_BEAN, 0.45, 0, "POP: BEAN's bubble (1028)")
S(G.clink(r_(), 3400, 0.3, 1.3), T_BEAN + 0.03, 0.07, 0.3)
S(G.slide_whistle(r_(), [(0, 700), (0.15, 1500), (0.3, 1500)], 0.3), F(1063), 0.1, 0.2, "slow side-eye 'zwip' (tiny slide whistle) 1066-1075")
S(G.whoosh(0.3, r_(), 0.5, 1500, 6000, width=0.7, tail=0.1, air=0.4), F(1063) + 0.05, 0.05, 0.2)

# ======================= AMBIENCE =======================
room = bus()
place(room, G.room_tone(DUR, r_()), 0, 0.6)
bird = widen(G.bird_chirps(DUR, r_(), 0.6, "sparrow"), r_(), 11, 1.0)
for i, tq in enumerate(np.arange(0.3, DUR, 1.0)): place(room, pan(lp(G.clock_tick(r_(), i % 2 == 1), 5000), -0.6), tq, 0.1)
amb += room * env([(0, 0), (0.03, 1), (F(116), 1), (F(130), 0), (DUR, 0)])[None, :] * 0.0
hallamb = bus(); place(hallamb, G.room_tone(DUR, r_()), 0, 0.6); place(hallamb, bird, 0, 0.08)
amb += hallamb * env([(0, 0), (0.02, 1), (T_POP - 0.01, 1), (T_POP, 0.55), (F(110), 0.55), (F(122), 0), (DUR, 0)])[None, :]
ev(0.0, "AMB: warm house (clock, birds outside)")
ticks = bus()
for i, tq in enumerate(np.arange(F(44), F(116), 1.0)): place(ticks, pan(lp(G.clock_tick(r_(), i % 2 == 1), 5000), -0.4), tq, 0.35)
amb += ticks * env([(0, 0), (F(52), 0), (F(58), 1), (F(112), 1), (F(116), 0), (DUR, 0)])[None, :]
ev(F(58), "silence + a clock tick (57-112)")
# editing room: projector bed (low hum)
hum = bus(); hph = phase(np.full(N, 55.0) * (1 + 0.002 * smooth_noise(N, r_(), 0.5)))
hy = sum(np.sin(k * hph + k) / k ** 1.3 for k in range(1, 9)) * (0.85 + 0.15 * smooth_noise(N, r_(), 2)) + bp(colored(N, r_(), 0.5), 2000, 6000, 1) * 0.03
place(hum, widen(lp(hy, 2500), r_(), 7, 0.6), 0)
amb += hum * 0.5 * env([(0, 0), (F(125), 0), (F(150), 1), (F(465), 1), (F(467), 0.25), (F(470), 0.12), (F(545) - 0.004, 0.12), (F(545), 0), (DUR, 0)])[None, :]
ev(F(125), "AMB: warm projector hum in the editing room (drains at 467)")
kit = bus(); place(kit, G.room_tone(DUR, r_(), 0.8), 0, 0.5)
place(kit, G.fridge_hum(DUR, r_()) if np.ndim(G.fridge_hum(0.1, r_())) == 2 else pan(G.fridge_hum(DUR, r_()), 0), 0, 0.7)
for i, tq in enumerate(np.arange(F(550), F(676), 1.9)): place(kit, pan(G.drip(r_(), 900 + 60 * (i % 3)), 0.3), tq, 0.14)
amb += kit * env([(0, 0), (F(545), 0), (F(545) + 0.003, 1), (F(668), 1), (F(680), 0), (DUR, 0)])[None, :]
ev(F(545), "HARD CUT to the kitchen: room tone, fridge hum, tap drip (545)")
labn = bus()
for ch, (f1, f2) in enumerate([(120, 240), (120.5, 241)]):
    n_ = N; ph1 = phase(np.full(n_, f1)); ph2 = phase(np.full(n_, f2))
    labn[ch] = (lp(np.sin(ph1) + 0.6 * np.sin(ph2) + 0.3 * np.sin(3 * ph1), 3000) * 0.4 + bp(colored(n_, r_(), 0.4), 3000, 8000, 1) * 0.04) * (0.9 + 0.1 * np.sin(TAU * 0.3 * TIME))
lab2 = bus(); lab2 += labn
cen = G.whirr(12.0, r_(), 80, 110) * 0.0
for k in range(2): lab2[k] += lp(colored(N, r_(), 0.8), 600) * 0.12 * (0.5 + 0.5 * np.sin(TAU * 7 * TIME))
amb += lab2 * env([(0, 0), (F(690), 0), (F(705), 1), (F(852), 1), (F(868), 0), (DUR, 0)])[None, :]
ev(F(690), "AMB: lab (fluorescent buzz, centrifuge whirr)")
eve = bus(); place(eve, G.room_tone(DUR, r_(), 0.7), 0, 0.6)
place(eve, np.stack([lp(G.crickets(DUR, r_(), 2), 5000), lp(G.crickets(DUR, r_(), 2), 5000)]) * 0.35, 0, 0.08)
for i, tq in enumerate(np.arange(0.3, DUR, 1.0)): place(eve, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), -0.6), tq, 0.1)
tvh = bus(); place(tvh, widen(lp(colored(N, r_(), 0.5), 6000) * 0.03 * (0.8 + 0.2 * np.sin(TAU * 12 * TIME)) + hy * 0.01, r_(), 9, 0.7), 0)
amb += (eve + tvh) * env([(0, 0), (F(870), 0), (F(884), 1), (T_BEAN - 0.002, 1), (T_BEAN, 0.5), (F(1036), 0.25), (F(1050), 0.6), (DUR, 0.6)])[None, :]
ev(F(877), "AMB: the room at dusk (clock, crickets, TV glow)")

# ======================= ROOMS =======================
IR_MUS = make_ir(0.9, 41, hf=1.3)
IR_ROOM = make_ir(0.4, 13, hf=1.6)
IR_BR = make_ir(0.8, 17, hf=1.1, early=[(0.011, 0.3, -0.5), (0.023, 0.25, 0.5)])
mus = mus + 0.1 * convolve_st(mus, IR_MUS)
sfx = sfx + 0.1 * convolve_st(sfx, IR_ROOM)
sfxB = sfxB + 0.18 * convolve_st(sfxB, IR_BR)
amb = amb + 0.06 * convolve_st(amb, IR_ROOM)
# hard cut: everything from before 545 stops dead (music tail is already 0 by 545)
CUT = env([(0, 1), (T_CUT - 0.006, 1), (T_CUT - 0.001, 0), (T_CUT + 0.0, 1), (DUR, 1)])
# anything started before the cut is silenced at 545; things that start at/after survive: build per-bus masks
def cut_pre(x):  # zero the 3 ms before 545 (fade) and mask nothing else; late-ringing stuff handled by fades below
    return x
# silence sfx/music tails crossing the cut: multiply buses by a gate that is 0 in [545-0.004, 545+0.0] only for pre-cut-sourced sound
def hardcut(x):
    i = ns(T_CUT); y = x.copy(); y[:, i - ns(0.004):i] *= np.linspace(1, 0, ns(0.004))[None, :]
    # tail after the cut belongs to old content only until ~545+0.4 s of music/sfx; new content starts later (563+)
    y[:, i:i + ns(0.5)] = 0.0
    return y
music = fades(hardcut(mus), 0.002, 0.05)
sfx_all = hardcut(sfx + sfxB) + sfxD
hit = hit.copy()

# ======================= MIX =======================
vx, _ = read_wav(os.path.join(ROOT, "voice", "voice.wav"))
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -17.5)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_T = float(os.environ.get("HIT_T", -10.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
def carve(x, depth_db=5.0):
    dk = lambda T: np.interp(T, TIME[::256], duck[::256])
    g = lambda T, Fq: 10 ** (-depth_db * dk(T)[None, :] * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 2200) / 0.9) ** 2) / 20)
    return np.stack([shape(x[c], g, 2048, 256) for c in range(2)])
m = carve(to_lufs(music, MUS_T) * 10 ** ((-9.0 * duck) / 20))
s = carve(to_lufs(sfx_all, SFX_T) * 10 ** ((-4.0 * duck) / 20))
a = carve(to_lufs(amb, AMB_T) * 10 ** ((-3.0 * duck) / 20), 3.0)
hm = hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-3.0 * duck) / 20)
raw = hp(v + m + s + hm + a, 25)
def limit(x): return limiter(x, -1.35, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(12):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
mix = fades(mix, 0.002, 0.06)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.06), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
tail = mix[:, -ns(0.12):]; print("last 120 ms peak dBFS", round(20 * np.log10(np.abs(tail).max() + 1e-12), 1))
for ch in (0, 1):
    d = np.abs(np.diff(mix[ch])); print("ch", ch, "max sample step", round(float(d.max()), 3))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
