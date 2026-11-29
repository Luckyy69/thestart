# Sound for "Off and On Again" (why your foot falls asleep), Bean Stories #21: 36.2 s (1086 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples, no downloads). Kit adapted from onion-short/audio (dsp.py with the smooth
# limiter, instruments.py + chip/tri/noise/FM bell/sub bass/synth lead, sfx_gen.py + the "asleep" section).
# Cues keyed off the brief's cue FRAMES (F(frame), /home/user/lookmatch/ASLEEP_BRIEF.md) and ../voice/words.json.
# Music map (changes with the story):
#  A  HOOK     the TV game's chiptune (diegetic, small-speaker filter) + pew-pews; ducks for "hm?" (70-84);
#              x-ray celesta sparkle (87) -> harp/glock dive gliss into the leg
#  B  LINE     bouncy C-major cartoon pizz + glock "messenger" tune (124-244), skate woodblocks, "ding" at BRAIN HQ (212)
#  C  CRUSH    the shadow: chromatic tuba descent + cello tremolo + timp roll (244-293) -> low brass stab on SQUISH,
#              stop-time -> grumpy D-minor traffic-jam oom-pah + muted "wah-wah" (318-362) -> pizz climb up the hill
#  -  NOTHING  music OUT in BRAIN HQ (silence gag), a lone western whistle on the tumbleweed (417)
#  D  SAD      sad bassoon "you don't have a foot" + harp erase gliss (447-500)
#  E  UP       cello glide + brass swell (504-557) -> C-major "ta-da" on BOING (557)
#  F  CHAOS    200 bpm cartoon panic (571-786): tritone tuba ostinato + xylo runs -> random-pitch glocks ->
#              galloping stampede rising by semitones -> bit-crushed into the static -> OUT on the hard cut (786)
#  -  PEAK     the BZZZT + EEEE alone, then pizz/tuba "boing" hops (801-837) -> RECORD SCRATCH on "Now" (848)
#  G  TURN/IT  cool Am9 synth pad (evening) -> lo-fi chiptune IT groove (890-1004), boot-up arpeggio on "rebooting"
#              (963) -> soft hold-music under the video call -> DEAD STOP on the light switch (1023)
#  H  BUTTON   warm room, original startup chime (1038), warm G-major pad + toe pizz, chiptune "CONTINUE?" jingle
#              (1068) + button sting (1074), fully decayed before 1086
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, timpani, snare, brass, cello, celesta, kazoo, bassoon,
                         whistle, chip, chip_tri, chip_noise, fm_bell, sub_bass, synth_lead, snare_roll)
import sfx_gen as G
from sfx_gen import woodblock, bassdrum, thump, squeak, blip, harp, ubass, mute_tpt, rev_cymbal, bloop, ding, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1086
DUR = TOTAL / FPS; N = 1737600
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261129 + 21)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def gate(t0, t1, a=0.02, b=0.02, lo=0.0): return env([(0, lo), (max(0, t0 - a), lo), (t0, 1), (t1, 1), (t1 + b, lo), (DUR + 1, lo)])
mus, hit, sfx, sfxL, sfxB, sfxI, sfxX, amb = (bus() for _ in range(8))
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, nrm(x), t, g, p)
    if name: EV.append((t, name))
def SL(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxL)   # inside the leg (outdoor meadow)
def SB(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxB)   # BRAIN HQ switchboard office
def SI(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxI)   # IT help desk
def SX(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxX)   # exempt from the lights-off gate (clicks, chime)
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)
def tvfilt(x):   # the TV's small speaker
    return np.tanh(1.2 * peq(bp(x, 380, 6000, 2), 2600, 4, 1.0)) / 1.2

# ---------------------------------------------------------------- key times (brief cue frames)
T_SQUISH = F(293); T_NOTHING = F(417); T_BOING = F(557); T_PEAK = F(786); T_TURN = F(848) - 0.03
T_OFF = F(1023) - 0.01; T_ON = F(1031) - 0.01; T_CHIME = F(1038); T_STING = F(1074)

# ======================= MUSIC =======================
# A) HOOK: the TV game's chiptune (C major, 150 bpm), small-speaker filtered, ducks for "hm?" and fades by 100
gTV = bus(); QG = 0.4; EG = QG / 2
MEL_G = [84, 79, 76, 79, 84, 86, 88, 86, 84, 81, 77, 81, 84, 79, 76, 74, 84, 79, 76, 79]
for k, m in enumerate(MEL_G):
    M(chip(m2f(m), EG * 0.8, 0.5, 0.25, rel=0.02, vib=8 if k % 4 == 3 else 0), 0.02 + k * EG, 0.32, 0.0, gTV)
BASS_G = [48, 60, 48, 60, 53, 65, 55, 67, 48, 60]
for k, m in enumerate(BASS_G): M(chip_tri(m2f(m), EG * 0.7, 0.8), 0.02 + k * EG * 2, 0.45, 0, gTV); M(chip_tri(m2f(m), EG * 0.6, 0.6), 0.02 + k * EG * 2 + EG, 0.35, 0, gTV)
for k in range(40):
    tq = 0.02 + k * EG / 2
    M(chip(m2f([72, 76, 79, 84][k % 4] + (5 if 8 <= k // 4 % 16 < 12 else 0)), EG / 2 * 0.6, 0.3, 0.125, rel=0.01), tq, 0.12, 0, gTV)
    if k % 2 == 0: M(chip_noise(r_(), 0.05, 0.4, 12000, 0.012, 5000), tq, 0.1, 0, gTV)
    if k % 8 == 4: M(chip_noise(r_(), 0.14, 0.8, 5000, 0.05, 900), tq, 0.25, 0, gTV)
mus += tvfilt(gTV) * env([(0, 1), (F(68), 1), (F(73), 0.28), (F(86), 0.28), (F(100), 0), (DUR, 0)])[None, :]
EV.append((0.0, "MUSIC A: the TV game's chiptune (small speaker), ducks 70-84"))
# x-ray sparkle (87) + mysterious pad, then the dive gliss into the leg (102-124)
for i, m in enumerate([69, 76, 81, 83, 88]): M(celesta(m2f(m + 12), 0.55, r_(), 1.6), F(87) + 0.05 * i, 0.12, -0.3 + 0.15 * i, name="x-ray celesta sparkle (A minor add9)" if i == 0 else None)
M(pad([m2f(m) for m in (57, 64, 69, 71)], F(104) - F(87), 0.3, r_(), att=0.3, rel=0.5, warm=1500, detune=8), F(87), 0.18)
for i, m in enumerate([60, 64, 67, 72, 76, 79, 84, 88, 91, 96]): M(harp(m2f(m), 0.5, r_(), 1.0), F(103) + i * 0.065, 0.12, -0.4 + 0.08 * i, name="dive gliss (harp + glock) into the leg" if i == 0 else None)
for i, m in enumerate([84, 88, 91, 96, 100]): M(glock(m2f(m), 0.4, r_(), 0.6), F(110) + i * 0.07, 0.05, 0.3)

# B) LINE: bouncy C-major messenger tune, Q 0.5 from the FOOT HQ sign (124) to the shadow (244)
TB0 = F(124); QB = (F(244) - TB0) / 8; EB = QB / 2
gB = bus()
BASS_B = [48, 43, 45, 40, 41, 43, 48, 43]
CH_B = [[64, 67, 72], [64, 67, 72], [64, 69, 72], [64, 67, 71], [65, 69, 72], [65, 71, 74], [64, 67, 72], [65, 71, 74]]
for q in range(8):
    M(ubass(m2f(BASS_B[q]), 0.8, r_(), 0.4), TB0 + q * QB, 0.5, 0, gB)
    for i, m in enumerate(CH_B[q]): M(pluck(m2f(m), 0.45, r_(), 0.2, 0.6), TB0 + q * QB + EB + 0.004 * i, 0.12, -0.3 + 0.3 * i, gB)
MEL_B = [(0, 76), (1, 79), (2, 84), (3, 83), (4, 81), (6, 79), (8, 77), (9, 81), (10, 84), (11, 86), (12, 88), (13, 86), (14, 84), (15, 79)]
for k, m in MEL_B:
    M(pluck(m2f(m), 0.6, r_(), 0.3, 0.8), TB0 + k * EB + (0.02 if k % 2 else 0), 0.2, 0.25, gB)
    M(glock(m2f(m + 12), 0.4, r_(), 0.5), TB0 + k * EB, 0.045, 0.35, gB)
for k in range(int((F(244) - F(156)) / EB)): M(woodblock(r_(), 1500 if k % 2 else 1150, 0.4, 0.06), F(156) + k * EB, 0.05, -0.4, gB)
for i, m in enumerate([79, 81, 83, 84, 86, 88, 89, 91]): M(pluck(m2f(m), 0.5, r_(), 0.15, 0.8), F(178) + i * 0.05, 0.1, 0.3, gB)   # ride run-up
M(glock(m2f(96), 0.6, r_(), 1.2), F(212), 0.08, 0.3, gB, "'ding' accent at BRAIN HQ (212)"); M(vibes(m2f(84), 0.5, r_(), 1.2), F(212), 0.08, -0.2, gB)
mus += gB * gate(TB0 - 0.05, F(243), 0.05, 0.08)[None, :]
EV.append((TB0, "MUSIC B: bouncy C-major pizz + glock messenger tune"))

# C) CRUSH: the giant shadow -> SQUISH stab -> stop-time -> traffic-jam oom-pah -> pizz climb
gC = bus(); TC0 = F(244); dC = T_SQUISH - TC0
for i, m in enumerate([40, 39, 38, 37, 36, 35]):
    M(brass(m2f(m), dC / 6 * 0.9, 0.75 + 0.04 * i, r_(), "tuba", scoop=-20, rel=0.06), TC0 + i * dC / 6, 0.45, 0, gC, "the shadow: chromatic tuba descent + cello tremolo + timp roll" if i == 0 else None)
for m, p in [(36, -0.25), (37, 0.25)]:
    M(cello(m2f(m), dC, 0.6, r_(), att=0.2, rel=0.02, vib=4, trem=14, swell=[(0, 0.3), (dC, 1.0), (9, 1)]), TC0, 0.35, p, gC)
for tr in np.arange(TC0 + 0.4, T_SQUISH - 0.03, 1 / 18): M(timpani(m2f(33), 0.1 + 0.45 * ((tr - TC0) / dC) ** 1.6, r_(), 0.3), tr, 0.2, 0, gC)
for i, m in enumerate([28, 35, 40, 41]): M(brass(m2f(m), 0.4, 1.0, r_(), "stab", scoop=-30, rel=0.3, fall=-2), T_SQUISH + 0.003 * i, 0.22, -0.2 + 0.13 * i, gC, "SQUISH: low brass stab + timp, then stop-time" if i == 0 else None)
M(timpani(m2f(28), 1.0, r_(), 1.6), T_SQUISH, 0.4, 0, gC)
mus += gC * gate(TC0 - 0.02, F(318), 0.02, 0.3)[None, :]
# jam: grumpy D-minor oom-pah (318-362) with a muted "wah-wah" on "stop"
gJ = bus(); TJ0 = F(318); QJ = 0.36
for k in range(int((F(362) - TJ0) / QJ)):
    tq = TJ0 + k * QJ
    M(brass(m2f(38 if k % 2 == 0 else 33), QJ * 0.45, 0.8, r_(), "tuba", scoop=-15, rel=0.05), tq, 0.4, 0, gJ)
    for i, m in enumerate([62, 65, 69] if k % 4 < 2 else [61, 64, 70]): M(mute_tpt(m2f(m), QJ * 0.25, 0.6, r_()), tq + QJ / 2 + 0.004 * i, 0.08, -0.3 + 0.3 * i, gJ)
    M(snare(0.25, r_(), 0.1), tq + QJ / 2, 0.06, 0.2, gJ)
for i, (m, d) in enumerate([(62, 0.16), (61, 0.16), (60, 0.16), (59, 0.45)]):
    M(mute_tpt(m2f(m), d, 0.7, r_(), fall=-2 if i == 3 else 0), F(346) + i * 0.18, 0.22, 0.25, gJ, "jam: grumpy oom-pah + muted 'wah-wah-wah-waah' on 'stop'" if i == 0 else None)
mus += gJ * gate(TJ0, F(362), 0.15, 0.05)[None, :]
# ride up the dark hill (362-398): pizz climb + snare crescendo, out on arrival (silence gag)
gU = bus(); E16 = (F(397) - F(362)) / 18
for i in range(18):
    tq = F(362) + i * E16
    M(pluck(m2f(50 + i), 0.55, r_(), 0.15, 0.7), tq, 0.15, 0.3 * (-1) ** i, gU)
    if i % 2 == 0: M(ubass(m2f(38 + i // 2), 0.7, r_(), 0.2), tq, 0.3, 0, gU)
    M(snare(0.2 + 0.4 * i / 17, r_(), 0.1, buzz=True), tq, 0.06, 0.1, gU)
mus += gU * gate(F(362), F(397), 0.05, 0.08)[None, :]
EV.append((F(362), "MUSIC: pizz climb up the dark hill, then OUT (silence in BRAIN HQ)"))
# "nothing": a lone western whistle on the tumbleweed
t0w, yw = whistle([(0.0, 0.55, 81, 0.8), (0.6, 0.95, 76, 0.7)], r_(), vib_depth=22, breath=0.08)
M(yw, F(420) + t0w, 0.09, 0.45, name="lone western whistle on the tumbleweed ('nothing')")

# D) SAD: "you don't have a foot" bassoon + pizz + harp erase gliss
gD = bus(); TD0 = F(447)
for i, (m, d) in enumerate([(67, 0.4), (66, 0.4), (65, 0.4), (64, 0.9)]):
    M(bassoon(m2f(m - 12), d, 0.65, r_(), rel=0.1), TD0 + i * 0.45, 0.32, -0.15, gD, "sad bassoon ('you don't have a foot')" if i == 0 else None)
for i, m in enumerate([43, 42, 41, 40]): M(pluck(m2f(m), 0.6, r_(), 0.4, 0.4), TD0 + i * 0.45, 0.3, 0, gD)
for i, m in enumerate([88, 84, 79, 76, 72, 67, 64, 60]): M(harp(m2f(m), 0.45, r_(), 0.9), F(484) + i * 0.05, 0.1, 0.4 - 0.1 * i, gD)
mus += gD * gate(TD0 - 0.02, F(503), 0.02, 0.2)[None, :]

# E) UP: cello glide + brass swell (504-557) -> C-major "ta-da" on BOING
gE = bus(); TE0 = F(504); dE = T_BOING - TE0
for m, p in [(43, -0.25), (50, 0.25)]:
    M(cello(m2f(m), dE, 0.55, r_(), att=0.3, rel=0.02, vib=6, trem=12, glide=5, swell=[(0, 0.3), (dE, 1.0), (9, 1)]), TE0, 0.3, p, gE, "stand up: rising cello glide + snare roll" if m == 43 else None)
for tq, vv in snare_roll(F(540), T_BOING - 0.02, 0.15, 0.7, r_()): M(snare(vv, r_(), 0.1, buzz=True), tq, 0.08, 0.1, gE)
for i, m in enumerate([48, 55, 60, 64, 67, 72]): M(brass(m2f(m), 0.5, 0.95, r_(), "horn", scoop=-25, rel=0.3), T_BOING + 0.004 * i, 0.13, -0.3 + 0.12 * i, gE, "BOING: C-major brass 'ta-da'" if i == 0 else None)
M(timpani(m2f(36), 0.9, r_(), 1.2), T_BOING, 0.3, 0, gE); M(cymbal(0.6, r_(), 1.5, 1.0), T_BOING, 0.08, 0.2, gE)
mus += gE * gate(TE0 - 0.02, F(575), 0.02, 0.1)[None, :]

# F) CHAOS (571-786) at 200 bpm: ostinato -> random -> gallop stampede -> bit-crushed into the static
gF = bus(); QF = 0.3; TF0 = F(571)
nF = int((T_PEAK - TF0) / (QF / 2)) + 1
for k in range(nF):
    tq = TF0 + k * QF / 2
    if tq >= T_PEAK: break
    if tq < F(678):   # tritone tuba ostinato + snare
        M(brass(m2f([38, 44][k % 2]), QF * 0.3, 0.8, r_(), "tuba", scoop=-10, rel=0.03), tq, 0.36, 0, gF)
        if k % 2 == 1: M(snare(0.4, r_(), 0.1), tq, 0.07, 0.15, gF)
    if tq < F(625) and k % 4 == 0:   # xylo chromatic runs up/down
        for j in range(4): M(pluck(m2f((74 + j) if (k // 4) % 2 == 0 else (80 - j)), 0.5, r_(), 0.12, 0.9), tq + j * QF / 8, 0.1, 0.4 * (-1) ** j, gF)
    if tq < F(625) and k % 6 == 3:
        for i, m in enumerate([62, 68, 74]): M(brass(m2f(m), 0.1, 0.85, r_(), "stab", scoop=-8, rel=0.04), tq + 0.003 * i, 0.06, -0.3 + 0.3 * i, gF)
    if F(625) <= tq < F(678):   # random signals: random-pitch glocks / vibes
        rr = r_(); M(glock(m2f(int(rr.integers(72, 100))), 0.5, rr, 0.4), tq + rr.uniform(0, 0.05), 0.06, rr.uniform(-0.7, 0.7), gF)
        if k % 3 == 0: M(vibes(m2f(int(rr.integers(60, 84))), 0.5, rr, 0.4, trem=0, trem_depth=0), tq, 0.05, rr.uniform(-0.6, 0.6), gF)
EV.append((TF0, "MUSIC F: CHAOS: tritone tuba ostinato + xylo runs (freaks out)"))
EV.append((F(625), "MUSIC: random-pitch glock/vibes scatter (random signals)"))
# gallop stampede (678-786): da-da-DUM, up a semitone every bar
TG0 = F(678); QG2 = 0.3
k = 0
while True:
    tb = TG0 + k * QG2
    if tb >= T_PEAK: break
    key = min(k // 4, 5)
    root = 38 + key
    for off, vel in [(0, 0.6), (QG2 / 4, 0.6), (QG2 / 2, 0.95)]:
        if tb + off < T_PEAK:
            M(snare(vel * 0.6, r_(), 0.1), tb + off, 0.07, 0.15, gF)
    M(brass(m2f(root if k % 2 == 0 else root + 7), QG2 * 0.35, 0.85, r_(), "tuba", scoop=-12, rel=0.03), tb + QG2 / 2, 0.4, 0, gF)
    M(bassdrum(r_(), 0.7), tb + QG2 / 2, 0.25, 0, gF)
    for i, m in enumerate([root + 24, root + 27, root + 31]): M(brass(m2f(m), QG2 * 0.18, 0.8, r_(), "stab", scoop=-6, rel=0.03), tb + QG2 / 2 + 0.003 * i, 0.06, -0.3 + 0.3 * i, gF)
    mm = [root + 36, root + 38, root + 39, root + 43][k % 4]
    M(pluck(m2f(mm), 0.6, r_(), 0.14, 0.9), tb, 0.12, 0.3, gF); M(glock(m2f(mm + 12), 0.4, r_(), 0.3), tb, 0.03, -0.3, gF)
    k += 1
M(cymbal(0.8, r_(), 1.6, 1.1), TG0, 0.1, 0.3, gF, "stampede gallop, rising a semitone per bar")
# bit-crush the chaos into the static (728 -> 786)
def crush(x, hold=7, bits=5):
    y = np.repeat(x[:, ::hold], hold, axis=1)[:, : x.shape[1]]
    q = 2 ** (bits - 1); return np.round(y * q / (np.abs(y).max() + 1e-9)) / q * (np.abs(y).max() + 1e-9)
cm = env([(0, 0), (F(728), 0), (F(770), 1), (DUR, 1)])[None, :]
gF = gF * (1 - cm) + lp(crush(gF), 5000) * cm * 1.1
mus += gF * gate(TF0, T_PEAK - 0.004, 0.05, 0.004)[None, :] * env([(0, 1), (F(756), 1), (F(785), 0.6), (DUR, 0.6)])[None, :]
EV.append((F(728), "MUSIC: the gallop gets bit-crushed into the static"))
EV.append((T_PEAK, "MUSIC OUT on the hard cut (the BZZZT alone)"))

# PEAK hops (801-837): pizz + tuba "boing" on each hop
for i, (tq, m) in enumerate([(F(801), 48), (F(813), 52), (F(825), 55), (F(837), 60)]):
    M(pluck(m2f(m + 12), 0.7, r_(), 0.3, 0.7), tq, 0.2, 0.2 - 0.13 * i, name="peak hops: pizz + tuba boings" if i == 0 else None)
    M(brass(m2f(m - 12), 0.12, 0.8, r_(), "tuba", scoop=-40, rel=0.05), tq, 0.3, 0)
    M(glock(m2f(m + 24), 0.4, r_(), 0.4), tq, 0.04, 0.3)

# G) THE TURN (848): record scratch (SFX) kills it; cool Am9 synth pad (evening) -> lo-fi chiptune IT groove
gT = bus(); dT = F(898) - T_TURN
M(pad([m2f(m) for m in (45, 52, 55, 59, 60, 64)], dT, 0.45, r_(), att=0.5, rel=0.8, warm=700, detune=10), T_TURN + 0.1, 0.4, 0, gT, "THE TURN: cool, mysterious Am9 synth pad (evening)")
for i, (dt, m, d) in enumerate([(0.3, 76, 0.5), (0.85, 74, 0.35), (1.25, 71, 1.0)]):
    M(synth_lead(m2f(m), d, 0.6, r_(), cutoff=1400, att=0.06, rel=0.4, vib=14), F(857) - 0.3 + dt, 0.14, 0.2, gT)
for tq, m in [(F(853), 88), (F(866), 83), (F(880), 86)]: M(fm_bell(m2f(m), 1.4, 0.5, 3.5, 1.5, 0.2, 0.6), tq, 0.06, -0.4, gT)
mus += gT * gate(T_TURN, F(900), 0.005, 0.3)[None, :]
# IT groove: 120 bpm, A minor (Am9 - Fmaj7 - C - G), from the spinner landing (890) to the power-button portal
gI = bus(); TI0 = F(890); QI = 0.5; EI = QI / 2
CH_I = [(33, [69, 72, 76, 79, 83]), (29, [65, 69, 72, 76, 79]), (36, [67, 72, 76, 79, 84]), (31, [67, 71, 74, 79, 83])]
TIend = T_OFF
nI = int((TIend - TI0) / EI) + 1
for k in range(nI):
    tq = TI0 + k * EI
    if tq >= TIend: break
    bar = (k // 8) % 4; root, notes = CH_I[bar]
    if k % 4 == 0: M(sub_bass(m2f(root + 12), QI * 1.6, 0.8), tq, 0.45, 0, gI)
    if k % 4 == 3: M(sub_bass(m2f(root + 19), EI * 0.6, 0.6), tq, 0.3, 0, gI)
    M(lp(chip(m2f(notes[[0, 2, 4, 3, 1, 3, 2, 4][k % 8]]), EI * 0.7, 0.5, 0.25, rel=0.05, decay=0.08, sus=0.4), 3200), tq, 0.14, 0.35 * (-1) ** k, gI)
    M(chip_noise(r_(), 0.04, 0.4, 14000, 0.01, 6000), tq + EI / 2, 0.06, 0.25, gI)
    if k % 4 == 0: M(bassdrum(r_(), 0.6), tq, 0.25, 0, gI)
    if k % 4 == 2: M(chip_noise(r_(), 0.12, 0.6, 6000, 0.04, 1200), tq, 0.1, 0, gI)
    if k % 8 == 0: M(fm_bell(m2f(notes[-1] + 12), 1.0, 0.4, 2.0, 1.2, 0.15, 0.4), tq + 0.01, 0.05, -0.3, gI)
EV.append((TI0, "MUSIC G: lo-fi chiptune IT groove (A minor, 120 bpm)"))
# boot-up loading tone on "rebooting" (963): rising chip arpeggio + progress beeps
for i, m in enumerate([60, 64, 67, 72, 76, 79, 84, 88, 91, 96]):
    M(chip(m2f(m), 0.07, 0.55, 0.5 if i % 2 else 0.25, rel=0.02), F(963) + i * 0.055, 0.2, -0.4 + 0.08 * i, name="'rebooting': retro boot-up loading arpeggio" if i == 0 else None)
for i in range(4): M(chip(m2f(84), 0.05, 0.5, 0.5, rel=0.01), F(985) - 0.6 + i * 0.15, 0.08, 0.3)
# portal into the button (980-1004): the groove closes down to a soft "hold music" under the video call
cut_I = lambda T: np.exp(np.interp(T, [0, F(978), F(1000), DUR + 1], [np.log(20000), np.log(20000), np.log(1500), np.log(1500)]))
gI = np.stack([shape(gI[c], lambda T, Fq: (1 + (Fq[:, None] / cut_I(T)[None, :]) ** 4) ** -0.5, 2048, 256) for c in range(2)])
mus += gI * gate(TI0, T_OFF - 0.004, 0.25, 0.004)[None, :] * env([(0, 1), (F(985), 1), (F(1002), 0.55), (DUR, 0.55)])[None, :]
EV.append((F(999), "MUSIC: groove closes down to soft hold music under the video call"))
EV.append((T_OFF, "MUSIC DEAD STOP on the light switch (off)"))

# H) BUTTON: original startup chime (1038), warm pad + toe pizz, CONTINUE? jingle (1068), button sting (1074)
gH = bus()
M(pad([m2f(m) for m in (55, 62, 67, 71, 74)], F(1068) - F(1040), 0.3, r_(), att=0.6, rel=0.4, warm=1100, detune=6), F(1040), 0.22, 0, gH, "H: warm G-major pad + toe pizz (the foot wakes; V -> I into the C sting)")
for i, (tq, m) in enumerate([(F(1047), 79), (F(1053), 83), (F(1059), 86), (F(1063), 83)]): M(pluck(m2f(m), 0.5, r_(), 0.3, 0.7), tq, 0.1, 0.3 - 0.2 * i, gH)
M(glock(m2f(96), 0.55, r_(), 1.0), F(1060), 0.06, 0.25, gH)
# chiptune "CONTINUE?" jingle (back to the game) + the button sting
for i, m in enumerate([79, 84, 88, 86]): M(tvfilt(chip(m2f(m), 0.08, 0.6, 0.25, rel=0.02)), F(1068) + i * 0.09, 0.3, 0.1, gH, "chiptune 'CONTINUE?' jingle" if i == 0 else None)
for i, m in enumerate([72, 76, 79, 84]): M(chip(m2f(m), 0.13, 0.55, 0.25, rel=0.06, decay=0.06, sus=0.3), T_STING + 0.004 * i, 0.16, -0.2 + 0.13 * i, gH, "button sting (chip chord + pizz + glock 'ta-dum')" if i == 0 else None)
M(chip_tri(m2f(48), 0.14, 0.8, rel=0.05), T_STING, 0.5, 0, gH); M(pluck(m2f(72), 0.7, r_(), 0.2, 0.7), T_STING, 0.2, 0.1, gH)
M(glock(m2f(96), 0.6, r_(), 0.22), T_STING, 0.07, 0.25, gH); M(chip(m2f(67), 0.05, 0.5, 0.25, rel=0.01), T_STING - 0.12, 0.14, 0, gH)
mus += gH * gate(F(1039), DUR - 0.05, 0.05, 0.0)[None, :] * env([(0, 1), (F(1081), 1), (F(1085), 0), (DUR, 0)])[None, :]
# the startup chime (exempt bus: plays right after the lights come back)
ch = np.zeros((2, ns(2.0)))
for i, m in enumerate([67, 74, 71, 79]):
    b = fm_bell(m2f(m + 12), 1.6 - 0.12 * i, 0.6, 1.0 if i % 2 else 2.0, 1.8, 0.12, 0.5 + 0.1 * i) + 0.6 * celesta(m2f(m), 0.6, r_(), 1.6 - 0.12 * i)
    place(ch, pan(b, -0.3 + 0.2 * i), 0.11 * i, 1.0)
place(ch, pad([m2f(m) for m in (55, 62, 67, 71, 74)], 0.7, 0.5, r_(), att=0.08, rel=0.9, warm=2500, detune=6), 0.0, 1.0)
ch = fades(ch[:, : ns(1.8)], 0.002, 0.3)
place(sfxX, ch / (np.abs(ch).max() + 1e-9), T_CHIME, 0.5)
EV.append((T_CHIME, "the foot's ORIGINAL startup chime (4 FM-bell notes G-D-B-G over a soft pad)"))

# ======================= HIT BUS (the big physical gags) =======================
H(G.giant_squish(r_()), T_SQUISH - 0.01, 1.0, 0, "SQUISH: giant rubbery thump + hose kink + dust + trestle rattle")
H(G.boing(r_(), 105, 1.3), T_BOING - 0.01, 0.75, 0.05, "BOING: the cable springs back")
H(G.bzzzt(r_(), 0.75), T_PEAK, 0.9, 0, "THE PEAK: hard cut, big electric BZZZZT!")
H(G.eeee(r_(), 560, 0.85), T_PEAK + 0.05, 0.55, 0.05, "cartoon pain yelp 'EEEE!'")
hit = hit + 0.15 * convolve_st(hit, make_ir(0.8, 66, hf=1.2, early=[(0.015, 0.3, -0.5), (0.03, 0.25, 0.5)]))
hc = 0.4 * np.abs(hit).max(); hit = hc * np.tanh(hit / hc)

# ======================= SFX: shot 1 HOOK (living room) =======================
rr = r_(); tm = 0.05
while tm < F(70):   # BEAN mashing the controller buttons
    L = 0.04; tl = tt(L)
    c = modal(L, [(rr.uniform(1500, 2300), 1.0, 0.004), (rr.uniform(3300, 4500), 0.5, 0.002)], rr) + lp(rr.standard_normal(len(tl)), 1500) * np.exp(-tl / 0.003)
    S(c, tm, 0.12 * rr.uniform(0.6, 1.0), 0.1, "button mashing (controller clicks, 0-70)" if tm == 0.05 else None)
    tm += rr.uniform(0.07, 0.16)
for i, tq in enumerate([0.15, 0.55, 0.8, 1.3, 1.55, 1.95]):   # pew pew from the TV
    S(tvfilt(blip(1900, 350, 0.16, 0.6, harm=0.4)), tq, 0.13, 0.35, "TV game 'pew pew' bleeps" if i == 0 else None)
S(tvfilt(chip(m2f(60), 0.15, 0.5, 0.5, slide=(12, 0.04))), 2.15, 0.1, 0.35)
S(G.snore(r_(), F(48) - F(27), 30, 0.5, whistle_f=1500), F(27), 0.13, 0.05, "the foot snoring softly (27-48), whistly exhale")
S(G.snore(r_(), F(59) - F(49), 26, 1.0), F(49), 0.24, 0.05, "the BIG SNORE (inhale to 59)")
S(G.plip(r_()), F(59), 0.28, 0.1, "snot bubble POP 'plip' (59)")
S(G.snore(r_(), F(76) - F(61), 32, 0.4, whistle_f=1300), F(61), 0.1, 0.05)
S(G.hm(r_(), 150, 0.45), F(72), 0.25, -0.1, "BEAN's puzzled 'hm?'")
S(G.xray_vwoom(r_(), 0.85), F(86), 0.3, 0.0, "X-RAY circle opens: 'vwoom'")
S(G.hose_squish(r_(), 0.6), F(87), 0.3, 0.05, "squeaky rubber-hose squish (squished 87)")
S(ding(r_(), m2f(93), 1.0, 1.0), F(100), 0.08, 0.3, "'cable' label ping")
S(G.whoosh(F(126) - F(102), r_(), 0.6, 200, 4000, width=0.9, tail=0.25, air=0.35), F(102), 0.4, 0, "dive whoosh into the x-ray")

# ======================= SFX: shot 2 LINE (inside the leg, meadow bus) =======================
SL(G.zhoom(r_(), 0.7), F(142) - 0.4, 0.22, -0.2, "the cable powers up: rising electric 'zhoom' (142)")
SL(G.shop_bell(r_()), F(156), 0.18, -0.45, "FOOT HQ door bell")
for i, tq in enumerate([F(160), F(163), F(166), F(170)]):
    SL(G.hup(r_(), 780 + 60 * i), tq, 0.16, -0.5 + 0.2 * i, "messengers pop out: 'hup hup'" if i == 0 else None)
SL(G.skates(F(208) - F(162), r_(), 10), F(162), 0.2, -0.2, "roller-skate rattle")
SL(G.zing(r_(), 0.45), F(167), 0.17, -0.1, "zipline 'zing' onto the cable (167)")
SL(G.doppler_zing(r_(), F(208) - F(176)), F(176), 0.3, 0, "RIDE 1 doppler zing with the lead messenger")
SL(G.airline_chime(r_(), 1567.98, 2093.0)[: ns(1.2)], F(212), 0.16, 0.4, "BRAIN HQ lamp lights: cheerful 'ding' (212)")
SL(G.rumble(F(293) - F(244), r_()), F(244), 0.35, 0, "the huge shadow: deep rumble (244-293)")
SL(G.slide_whistle(r_(), [(0, 1500), (0.3, 1400), (1.3, 500), (1.5, 420)], 1.5), F(248), 0.14, 0.2, "descending slide whistle (the butt comes down)")
for i, (tq, b) in enumerate([(F(262), 0.55), (F(264.5), 0.5), (F(267), 0.6)]):
    SL(G.gulp(r_(), b), tq, 0.14, -0.4 + 0.4 * i, "the messengers' 'gulp' (262)" if i == 0 else None)
SL(G.power_down(r_(), 0.9), F(304), 0.28, 0.15, "electric hum CUTS out downstream: 'wuuu' (304)")
for i, (tq, f, p) in enumerate([(F(331), 560, -0.5), (F(336), 470, 0.3), (F(341), 620, -0.2), (F(347), 520, 0.5), (F(351), 440, -0.4), (F(356), 600, 0.2)]):
    SL(G.car_horn(r_(), f, 0.2 if i % 2 else 0.3), tq, 0.2, p, "the JAM: tiny car horns HONK HONK (331-362)" if i == 0 else None)
SL(G.grumble(F(362) - F(328), r_(), 430), F(328), 0.1, -0.3, "grumbling messengers")
SL(G.grumble(F(362) - F(333), r_(), 520), F(333), 0.08, 0.35)
SL(G.whoosh(F(402) - F(362), r_(), 0.9, 300, 2500, width=0.9, tail=0.25, air=0.2), F(362), 0.3, 0, "whoosh up the hill (362-402)")
# BRAIN HQ "nothing" (386-494)
SB(G.dial_tone(F(445) - F(392), r_()), F(392), 0.07, 0.35, "dead line: a dial tone (392-445)")
SB(G.hello(r_(), 230, 0.5), F(395), 0.2, -0.3, "operator: 'hello? hello?' (395)")
SB(G.hello(r_(), 245, 0.45), F(405), 0.17, -0.3)
SB(G.western_wind(3.0, r_()), F(410), 0.16, 0.3, "'nothing': western wind + TUMBLEWEED + a lone cricket (417)")
twb = G.tumbleweed(1.9, r_()); tw = np.stack([twb * np.linspace(1.2, 0.2, len(twb)), twb * np.linspace(0.2, 1.2, len(twb))])
SB(tw, F(414), 0.22)
SB(G.cricket(2.4, r_(), 4300, 0.8), F(422), 0.08, -0.5)
SB(G.chalk(r_(), 0.3), F(474), 0.14, -0.3, "chalk squeak + sponge wipe on the chalkboard (474-490)")
SB(G.sponge_wipe(r_(), 3, 0.2), F(479), 0.22, -0.3)
SB(G.whoosh(F(522) - F(494), r_(), 0.5, 300, 2600, width=0.9, tail=0.3, air=0.25), F(494), 0.3, 0, "whoosh back down the hill (494-520)")
# stand up -> pressure's gone -> freaks out -> random -> stampede
SL(G.shloop(r_(), 0.7), F(514), 0.32, 0.0, "the butt lifts off: big suction 'SHLOOP!' (514)")
SL(G.slide_whistle(r_(), [(0, 400), (0.7, 1700)], 0.75), F(521), 0.08, 0.1)
SL(ding(r_(), m2f(88), 1.0, 1.0), F(525), 0.1, 0.5, "elevator 'going up' ding-ding"); SL(ding(r_(), m2f(84), 1.0, 1.0), F(525) + 0.2, 0.08, 0.5)
SL(G.zhoom(r_(), 0.8, 40, 260), T_BOING + 0.05, 0.25, -0.1, "the hum surges back down the line")
for i, tq in enumerate(np.arange(F(580), F(615), 0.17)):
    SL(G.wire_whip(r_(), 0.14), tq, 0.22, 0.6 * (-1) ** i, "the nerve freaks out: hose WHIP-WHIP + sparks + rattling (580-615)" if i == 0 else None)
SL(G.sparks(F(620) - F(578), r_(), 90), F(578), 0.18, 0.1)
SL(G.rattle(F(615) - F(582), r_(), 40, None, heavy=True), F(582), 0.08, -0.3)
rr = r_(); tm = F(625)
while tm < F(675):   # random signals
    kind = int(rr.integers(4)); p = float(rr.uniform(-0.7, 0.7))
    if kind == 0: SL(G.zap(rr, 0.15), tm, 0.12, p)
    elif kind == 1:
        f0 = float(rr.uniform(64, 80)); SL(kazoo([(0, f0), (0.18, f0 + rr.uniform(-7, 7))], 0.2, 0.7, rr), tm, 0.12, p)
    elif kind == 2: SL(G.boing(rr, float(rr.uniform(160, 420)), 0.4), tm, 0.12, p)
    else: SL(G.boink(rr, float(rr.uniform(300, 700))), tm, 0.12, p)
    tm += float(rr.uniform(0.11, 0.2))
EV.append((F(625), "random signals: zaps, kazoo squeaks, random-pitch boings"))
SL(G.honk(r_(), 380, 0.35) * np.linspace(0.8, 1, ns(0.35)), F(662), 0.14, 0.2, "the '?' honk")
SL(G.squeak(r_(), 700, 1300, 0.12, 0.8), F(662) + 0.3, 0.1, 0.2)
for i in range(3): SL(G.scurry(F(728) - F(678), r_(), 22, (900 + 200 * i, 1600 + 300 * i)), F(678) + 0.02 * i, 0.12, -0.5 + 0.5 * i, "the STAMPEDE: rushing tiny skates" if i == 0 else None)
SL(G.skates(F(728) - F(678), r_(), 14), F(678), 0.2, 0)
SL(G.whoosh(F(730) - F(680), r_(), 1.4, 250, 3500, width=0.9, tail=0.15, air=0.35), F(680), 0.32, 0, "rising whoosh up the hill (680-728)")
# BRAIN HQ chaos (722-786): buzzers + ringing phones, then the TV static
rr = r_(); tm = F(722)
while tm < T_PEAK - 0.2:
    if rr.uniform() < 0.5: SB(G.buzzer(rr, 0.25, float(rr.choice([100, 120, 140]))), tm, 0.08, float(rr.uniform(-0.7, 0.7)))
    else: SB(G.phone_ring(rr, 0.5, 440 * rr.uniform(0.9, 1.2), 480 * rr.uniform(0.9, 1.2)), tm, 0.08, float(rr.uniform(-0.7, 0.7)))
    tm += float(rr.uniform(0.09, 0.2))
EV.append((F(722), "BRAIN HQ chaos: switchboard buzzers + ringing phones"))
st_ = G.tv_static(T_PEAK - F(741), r_()) * env([(0, 0), (0.4, 0.45), (F(752) - F(741), 0.55), (F(765) - F(741), 1.0), (9, 1.0)])[: ns(T_PEAK - F(741))][None, :]
st_[:, -ns(0.004):] *= np.linspace(1, 0, ns(0.004))[None, :]
SB(st_, F(741), 0.42, 0, "TV STATIC hiss (741-786), dead on the hard cut")
# ======================= SFX: shot 3 PEAK + THE TURN (room) =======================
S(G.sparks(F(848) - F(788), r_(), 70), F(788), 0.1, 0.1, "crackling sizzle on the pincushion foot (788-848)")
for i, tq in enumerate([F(801), F(813), F(825), F(837)]):
    S(G.boing(r_(), 230 + 25 * i, 0.4), tq, 0.15, 0.2 - 0.13 * i, "hop hop hop (boing boing)" if i == 0 else None)
    S(thump(r_(), 150, 60, 1.0, 0.25), tq - 0.02, 0.12, 0)
for i in range(3): S(G.ow_small(r_(), 470 + 30 * i), F(828) + i * 0.17, 0.1, 0.05, "'ow ow ow' wobble" if i == 0 else None)
src = sum(pluck(m2f(m), 0.7, r_(), 1.0, 0.7) for m in (48, 55, 64, 72)) + glock(m2f(84), 0.5, r_(), 1.0)
H(G.record_scratch(r_(), np.concatenate([src, src]), 0.42), T_TURN - 0.02, 0.5, 0, "THE TURN: RECORD SCRATCH, the music drops (848)")
S(G.xray_vwoom(r_(), 0.8), F(858), 0.22, 0.05, "x-ray 2 'vwoom' (858)")
S(G.whoosh(F(892) - F(862), r_(), 0.65, 200, 3800, width=0.9, tail=0.25, air=0.3), F(862), 0.35, 0, "dive whoosh into x-ray 2")
# ======================= SFX: shot 4 IT DESK =======================
SI(G.keyboard(F(1000) - F(884), r_(), 10), F(884), 0.07, 0.45, "soft keyboard clicks (from 883)")
SI(G.sparkler(F(918) - F(896), r_()), F(896), 0.16, -0.2, "gentle tidy tingles: soft sparkler fizz (898-915)")
SI(bloop(330, 990, 0.25, 0.8, 0.08, 0.2), F(924), 0.2, 0.4, "diagnostic 'bloop' + stamp THUNK (924)")
SI(blip(1320, 1320, 0.12, 0.5, harm=0.1), F(924) + 0.15, 0.1, 0.4)
SI(G.stamp(r_()), F(927), 0.32, 0.35)
SI(G.creak(0.35, r_(), 60, 90, G.SMALLMETAL, rough=0.1), F(929), 0.04, 0.3)
SI(G.slurp(r_(), 0.55), F(970), 0.17, 0.3, "coffee slurp (970)")
SI(G.whoosh(F(1006) - F(980), r_(), 0.6, 250, 3200, width=0.9, tail=0.25, air=0.3), F(980), 0.32, 0, "whoosh into the power button (980-1004)")
# ======================= SFX: shot 5 BUTTON (room at dusk) =======================
S(tvfilt(G.ringtone(r_())), F(986), 0.17, 0.35, "video-call ringtone (two short rings) + call-connect blip")
S(tvfilt(G.ringtone(r_())), F(993), 0.17, 0.35)
S(tvfilt(blip(880, 1760, 0.12, 0.6, harm=0.2)), F(997.5), 0.13, 0.35)
SX(G.switch_click(r_()), T_OFF - 0.005, 0.45, 0.3, "light switch CLICK: OFF, everything drops to near-silence (1023)")
SX(G.switch_click(r_()), T_ON - 0.005, 0.45, 0.3, "CLICK: lights back ON, warm room tone (1031)")
for i, (tq, f, up) in enumerate([(F(1046), 1500, True), (F(1050), 1700, False), (F(1055), 1600, True), (F(1062), 1850, True), (F(1066), 1550, False), (F(1072), 1750, True)]):
    S(G.nyik(r_(), f, up), tq, 0.12, 0.1 + 0.05 * (i % 3), "toe-wiggle squeaks 'nyik nyik' (1046-1075)" if i == 0 else None)
S(G.yawn(r_(), 0.7, 1.6, 1.8), F(1048), 0.1, 0.1, "contented little foot yawn (1048)")
S(ding(r_(), m2f(93), 1.0, 0.8), F(1060), 0.1, -0.2, "thumbs-up 'ding!' + the IT guy's mug clink (1060)")
S(tvfilt(G.mug_clink(r_())), F(1062), 0.1, 0.35)

# ======================= AMBIENCE =======================
room = bus()
place(room, G.room_tone(DUR, r_()), 0, 0.6)
place(room, widen(G.bird_chirps(DUR, r_(), 0.6, "sparrow"), r_(), 11, 1.0), 0, 0.07)
place(room, widen(lp(G.bird_chirps(DUR, r_(), 0.3, "blackbird"), 5000), r_(), 13, 1.0), 0, 0.05)
for i, tq in enumerate(np.arange(0.3, DUR, 1.0)): place(room, pan(lp(G.clock_tick(r_(), i % 2 == 1), 5000), -0.6), tq, 0.1)
eve = bus()
place(eve, G.room_tone(DUR, r_(), 0.7), 0, 0.6)
place(eve, np.stack([lp(G.crickets(DUR, r_(), 2), 5000), lp(G.crickets(DUR, r_(), 2), 5000)]) * 0.35, 0, 0.08)
for i, tq in enumerate(np.arange(0.3, DUR, 1.0)): place(eve, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), -0.6), tq, 0.1)
amb += room * env([(0, 0), (0.05, 1), (F(108), 1), (F(124), 0), (T_PEAK - 0.003, 0), (T_PEAK, 1), (F(846), 1), (F(860), 0), (DUR, 0)])[None, :]
amb += eve * env([(0, 0), (F(846), 0), (F(860), 1), (F(872), 1), (F(884), 0), (F(990), 0), (F(1002), 1), (T_OFF, 1), (T_OFF + 0.02, 0.06), (T_ON, 0.06), (DUR, 0.06)])[None, :]
amb += room * env([(0, 0), (T_ON, 0), (T_ON + 0.02, 0.9), (DUR, 0.9)])[None, :] * 0.85
EV.append((0.0, "AMB: golden living room (clock, birds outside)"))
EV.append((F(999), "AMB: the living room at dusk (clock, distant crickets)"))
mead = bus()
place(mead, G.breeze(DUR, r_(), 0.4, 0.2, 900), 0)
place(mead, widen(G.lark(DUR, r_(), 0.35), r_(), 9, 1.0), 0, 0.06)
amb += mead * env([(0, 0), (F(114), 0), (F(126), 1), (F(380), 1), (F(392), 0), (F(496), 0), (F(512), 1), (F(714), 1), (F(726), 0), (DUR, 0)])[None, :]
EV.append((F(118), "AMB: bright meadow inside the leg (breeze, cartoon lark)"))
hum = bus(); hph = phase(np.full(N, 100.0) * (1 + 0.002 * smooth_noise(N, r_(), 0.5)))
hy = sum(np.sin(k * hph + k) / k ** 1.3 for k in range(1, 9)) * (0.85 + 0.15 * smooth_noise(N, r_(), 2)) + bp(colored(N, r_(), 0.5), 2000, 6000, 1) * 0.03
place(hum, widen(lp(hy, 3000), r_(), 7, 0.6), 0)
amb += hum * 0.5 * env([(0, 0), (F(118), 0), (F(130), 1), (F(304), 1), (F(326), 0), (T_BOING, 0), (T_BOING + 0.4, 1.3), (F(712), 1.2), (F(726), 0), (DUR, 0)])[None, :]
EV.append((F(118), "AMB: warm electric hum of the cable (cuts at 304, surges back at 557)"))
off = bus(); place(off, G.office_hum(DUR, r_()), 0)
amb += off * env([(0, 0), (F(384), 0), (F(396), 1), (F(490), 1), (F(500), 0), (F(720), 0), (F(728), 1), (T_PEAK - 0.003, 1), (T_PEAK, 0), (DUR, 0)])[None, :]
EV.append((F(386), "AMB: BRAIN HQ stale office hum"))
srv = bus(); place(srv, G.server_hum(DUR, r_()), 0)
amb += srv * env([(0, 0), (F(872), 0), (F(886), 1), (F(988), 1), (F(1002), 0), (DUR, 0)])[None, :]
EV.append((F(883), "AMB: IT room server hum"))

# ======================= ROOMS =======================
IR_MUS = make_ir(1.0, 41, hf=1.3)
IR_ROOM = make_ir(0.4, 13, hf=1.6)
IR_OUT = make_ir(0.9, 17, hf=1.4)
IR_OFF = make_ir(0.5, 11, hf=1.3, early=[(0.009, 0.3, -0.5), (0.017, 0.25, 0.5)])
IR_IT = make_ir(0.6, 12, hf=1.0, early=[(0.012, 0.35, -0.6), (0.021, 0.3, 0.6)])
mus = mus + 0.12 * convolve_st(mus, IR_MUS)
sfx = sfx + 0.1 * convolve_st(sfx, IR_ROOM)
sfxL = sfxL + 0.12 * convolve_st(sfxL, IR_OUT)
sfxB = sfxB + 0.16 * convolve_st(sfxB, IR_OFF)
sfxI = sfxI + 0.16 * convolve_st(sfxI, IR_IT)
sfxX = sfxX + 0.12 * convolve_st(sfxX, IR_ROOM)
amb = amb + 0.06 * convolve_st(amb, IR_ROOM)
# lights OFF (1023-1031): music, ambience and room sfx drop to near-silence (the clicks + voice are exempt)
OFFG = env([(0, 1), (T_OFF - 0.002, 1), (T_OFF + 0.01, 0.0), (T_ON, 0.0), (T_ON + 0.01, 1), (DUR, 1)])[None, :]
music = fades(mus * OFFG, 0.002, 0.05)
sfx_all = (sfx + sfxL + sfxB + sfxI) * OFFG + sfxX
amb = amb * env([(0, 1), (T_OFF - 0.002, 1), (T_OFF + 0.01, 1), (DUR, 1)])[None, :]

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
mix = fades(mix, 0.002, 0.1)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.1), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
tail = mix[:, -ns(0.12):]; print("last 120 ms peak dBFS", round(20 * np.log10(np.abs(tail).max() + 1e-12), 1))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
