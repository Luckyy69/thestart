# Sound for "Tiny Bomb" (why onions make you cry), Bean Stories #20: 34.8 s (1044 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples); kit adapted from ear-short/audio (dsp.py with the smooth limiter,
# instruments.py + theremin/organ/celesta/kazoo/bassoon, sfx_gen.py + the onion section).
# Cues keyed off the brief's cue FRAMES (F(frame), /home/user/lookmatch/ONION_BRIEF.md) and ../voice/words.json (at()).
# Music map (changes with the story):
#  A  HOOK      playful F-major kitchen pizzicato + glock (suspicious bassoon "hmm"), the tick joins the beat on "tiny",
#               tritone brass stab on "bomb" -> fuse suspense tremolo -> glock/harp dive gliss into the lens
#  B  CELL      cosy sitcom bassoon + pizz in C (the two flats) -> sad solo violin on "they never meet"
#  C  CUT       low tremolo + timp creeping in under the knife's shadow, brass cluster stab on CHOP (325) + KRAK (346),
#               chromatic pizz scramble (running feet) -> MIX swirl (harp/glock spin) -> snare roll + reverse cymbal
#  -  PEAK      music OUT on the hard cut (418): the BOOM alone + ear ring
#  D  GAS       sneaky A-minor bassoon tiptoe, pizz climbing chromatically up BEAN's face, chokes on the POKE
#  E  EYE       retro control-room vibes blips -> tense pulse under the bells -> D-minor PANIC chase (brass, snare)
#               -> D-major "washed out!" fanfare -> underwater harp gliss (music muffled through the portal)
#  F  THE TURN  celesta sting on "Now the weird part", THEREMIN + night strings (E minor, cello tremolo), rabbit pizz
#               hops -> stop-time on CHOMP -> sad muted "wah-wah" on the bawling run-off
#  G  HORROR    onion POV: organ + low strings horror sting on the eyelids, drone + theremin wail, rising tremolo,
#               full organ/brass/timp STAB on "monster" (thunder + shing) -> STOPS DEAD on the light switch (1004)
#  H  BUTTON    small warm pizz reprise of the hook motif, kazoo surrender, pizz + glock "ta-dum" at 1036
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import (m2f, glock, vibes, pluck, pad, cymbal, timpani, snare, brass, cello, theremin, organ, celesta,
                         kazoo, bassoon)
import sfx_gen as G
from sfx_gen import woodblock, bassdrum, thump, squeak, blip, harp, ubass, mute_tpt, rev_cymbal, bloop, ding, nrm

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1044
DUR = TOTAL / FPS; N = 1670400
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261129 + 20)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def _k(w): return w.strip('.,?!:"').replace("'", "").lower()
def at(word, n=0): return [w["s"] for w in words if _k(w["w"]) == word][n]
def at_end(word, n=0): return [w["e"] for w in words if _k(w["w"]) == word][n]
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
def gate(t0, t1, a=0.02, b=0.02, lo=0.0): return env([(0, lo), (max(0, t0 - a), lo), (t0, 1), (t1, 1), (t1 + b, lo), (DUR + 1, lo)])
mus, musN, hit, sfx, sfxC, sfxE, sfxN, sfxH, amb = (bus() for _ in range(9))
EV = []
def _n(x): return x / (np.abs(x).max() + 1e-12)
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, _n(x), t, g, p)
    if name: EV.append((t, name))
def SC(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxC)   # inside the onion cell
def SE(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxE)   # inside the eye
def SN(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxN)   # night garden
def SH(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxH)   # horror kitchen
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)

# ---------------------------------------------------------------- key times (brief cue frames)
T_PEAK = F(418); T_CHOP = F(325); T_KRAK = F(346); T_MIX = F(396); T_POKE = F(525); T_ZAP = F(550)
T_PANIC = F(602); T_HOSE = F(629); T_WASH = F(668); T_TURN = at("now") - 0.02; T_CHOMP = F(875)
T_LIDS = F(905); T_SCREAM = F(941); T_MONSTER = F(986); T_SWITCH = F(1004); T_BUTTON = F(1029.5)

# ======================= MUSIC =======================
# A) HOOK: playful kitchen pizz in F (4/4, quarter 0.5 s = the 2 Hz onion tick), beat 4 lands on "tiny" (63)
QA = 0.5; EA = QA / 2; TA0 = F(63) - 4 * QA
gA = bus()
BASS_A = [41, 48, 41, 48, 48, 49]
for q, m in enumerate(BASS_A): M(ubass(m2f(m), 0.8, r_(), 0.45), TA0 + q * QA, 0.5, 0, gA)
for q in range(6):
    ch = [65, 69, 72] if q < 4 else [64, 70, 72]
    for i, m in enumerate(ch): M(pluck(m2f(m), 0.45, r_(), 0.22, 0.6), TA0 + q * QA + EA + 0.004 * i, 0.12, -0.3 + 0.3 * i, gA)
MEL_A = [(0, 72), (1, 74), (2, 72), (3, 69), (4, 70), (5, 72), (6, 65), (8, 76), (9, 77), (10, 76), (11, 73)]
for k, m in MEL_A:
    M(pluck(m2f(m), 0.55, r_(), 0.35, 0.75), TA0 + k * EA + (0.025 if k % 2 else 0), 0.2, 0.25, gA)
    M(glock(m2f(m + 12), 0.4, r_(), 0.5), TA0 + k * EA, 0.05, 0.35, gA)
for q in range(4, 6): M(woodblock(r_(), 1500, 0.4, 0.08), TA0 + q * QA + EA, 0.06, 0.4, gA)
mus += gA * gate(max(0.0, TA0 - 0.01), at("bomb") - 0.004, 0.0, 0.006)[None, :]
EV.append((max(0.0, TA0), "MUSIC A: playful F-major kitchen pizzicato + glock"))
# suspicious bassoon "hmm" under the squint (2-37)
M(bassoon(m2f(46), 0.35, 0.6, r_()), F(4), 0.32, -0.15, name="suspicious bassoon 'hmm' (B-flat... A, under the squint)")
M(bassoon(m2f(45), 0.6, 0.55, r_(), rel=0.12), F(16), 0.3, -0.15)
# "bomb": tritone brass stab + timp, then fuse suspense tremolo until the dive
TBO = at("bomb") - 0.01
for i, m in enumerate([48, 54, 60, 66]): M(brass(m2f(m), 0.22, 0.95, r_(), "stab", scoop=-15, rel=0.1), TBO + 0.003 * i, 0.16, -0.3 + 0.2 * i, name="'bomb' tritone brass stab + timp" if i == 0 else None)
M(timpani(m2f(36), 0.9, r_(), 1.4), TBO, 0.32); M(cymbal(0.5, r_(), 1.5, 0.9), TBO, 0.06, 0.3)
dFS = F(118) - TBO
for m, p in [(48, -0.3), (54, 0.3)]: M(cello(m2f(m), dFS, 0.6, r_(), att=0.08, rel=0.3, vib=6, trem=14, swell=[(0, 0.4), (dFS, 0.9), (dFS + 1, 0.9)]), TBO + 0.1, 0.28, p)
# dive gliss into the lens (92-140)
for i, m in enumerate([96, 93, 91, 88, 84, 81, 79, 76, 72, 69, 67, 64]): M(glock(m2f(m), 0.45, r_(), 0.6), F(93) + i * 0.065, 0.07, 0.4 - 0.07 * i, name="dive gliss (glock + harp) into the lens" if i == 0 else None)
for i, m in enumerate([84, 81, 79, 76, 72, 69, 67, 64, 60, 57, 55, 52]): M(harp(m2f(m), 0.5, r_(), 1.2), F(94) + i * 0.07, 0.12, -0.3)
M(pad([m2f(m) for m in (60, 64, 67, 72)], 1.2, 0.3, r_(), att=0.5, rel=0.6, warm=1400, detune=7), F(100), 0.25)

# B) CELL: cosy sitcom bassoon + pizz in C, 2 bars of 4 from the landing to "they"
TB0 = F(125); QB = (at("they") - 0.05 - TB0) / 8; EB = QB / 2
gB = bus()
BASS_B = [48, 55, 48, 55, 45, 52, 41, 43]
CH_B = [[64, 67, 72]] * 4 + [[64, 69, 72], [64, 69, 72], [65, 69, 72], [65, 67, 71]]
for q in range(8):
    M(ubass(m2f(BASS_B[q]), 0.75, r_(), 0.5), TB0 + q * QB, 0.45, 0, gB)
    for i, m in enumerate(CH_B[q]): M(pluck(m2f(m), 0.4, r_(), 0.25, 0.55), TB0 + q * QB + EB + 0.004 * i, 0.1, -0.3 + 0.3 * i, gB)
MEL_B = [(0, 60, 1), (1, 62, 1), (2, 64, 1), (3, 65, 1), (4, 67, 2), (6, 64, 2), (8, 69, 1), (9, 67, 1), (10, 65, 1), (11, 64, 1), (12, 65, 2), (14, 62, 2)]
for k, m, d in MEL_B: M(bassoon(m2f(m - 12), EB * d * 0.8, 0.65, r_()), TB0 + k * EB, 0.3, -0.2, gB)
for k, m in [(0, 84), (4, 88), (8, 81), (12, 83)]: M(vibes(m2f(m), 0.4, r_(), 1.2, trem=4.5, trem_depth=0.3), TB0 + k * EB, 0.06, 0.3, gB)
mus += gB * gate(TB0, at("they") - 0.02, 0.3, 0.25)[None, :]
EV.append((TB0, "MUSIC B: cosy sitcom bassoon + pizz in C (the two flats)"))
# sad solo violin on "they never meet" (267-300)
TV = F(266)
for t0, m, d in [(0.0, 79, 0.45), (0.45, 76, 0.4), (0.85, 74, 0.35), (1.2, 72, 1.0)]:
    M(cello(m2f(m), d, 0.7, r_(), att=0.08, rel=0.3, vib=26, bright=1.6, glide=-0.3 if t0 > 1 else 0.0), TV + t0, 0.22, 0.15, name="sad solo violin sting ('they never meet')" if t0 == 0 else None)
M(pad([m2f(m) for m in (57, 60, 64)], 2.0, 0.25, r_(), att=0.4, rel=0.6, warm=900, detune=6), TV, 0.2)

# C) CUT: the knife's shadow -> CHOP -> walls break -> scramble -> MIX swirl -> roll into the hard cut
gC = bus(); TC0 = F(312)
for m, p in [(36, -0.2), (37, 0.2)]:
    M(cello(m2f(m), T_CHOP - TC0, 0.7, r_(), att=0.15, rel=0.02, vib=5, trem=14, swell=[(0, 0.3), (T_CHOP - TC0, 1.0), (9, 1)]), TC0, 0.42, p, gC)
for tr in np.arange(TC0, T_CHOP - 0.03, 1 / 16):
    M(timpani(m2f(36), 0.12 + 0.45 * ((tr - TC0) / (T_CHOP - TC0)) ** 1.5, r_(), 0.35), tr, 0.2, 0, gC)
EV.append((TC0, "MUSIC C: low tremolo + timp roll under the knife's shadow"))
for i, m in enumerate([36, 42, 48, 49, 55]): M(brass(m2f(m), 0.35, 1.0, r_(), "stab", scoop=-20, rel=0.15), T_CHOP + 0.003 * i, 0.2, -0.3 + 0.15 * i, gC, "CHOP brass cluster stab + timp" if i == 0 else None)
M(timpani(m2f(31), 1.0, r_(), 1.8), T_CHOP, 0.4, 0, gC); M(cymbal(0.7, r_(), 1.8, 0.9), T_CHOP, 0.07, -0.3, gC)
dS = T_KRAK - T_CHOP - 0.3
for m, p in [(37, -0.2), (43, 0.2)]: M(cello(m2f(m), dS + 0.3, 0.6, r_(), att=0.3, rel=0.03, vib=5, trem=16), T_CHOP + 0.3, 0.4, p, gC)
for i, m in enumerate([38, 44, 50, 51]): M(brass(m2f(m), 0.25, 0.95, r_(), "stab", scoop=-15, rel=0.1), T_KRAK + 0.003 * i, 0.15, -0.2 + 0.15 * i, gC, "KRAK brass stab" if i == 0 else None)
M(timpani(m2f(33), 0.9, r_(), 1.2), T_KRAK, 0.3, 0, gC)
for m, p in [(38, -0.2), (44, 0.2)]: M(cello(m2f(m), F(374) - T_KRAK, 0.55, r_(), att=0.2, rel=0.05, vib=5, trem=16), T_KRAK + 0.2, 0.35, p, gC)
# scramble (374-394): chromatic pizz 16ths rising + snare
TS0, TS1 = F(374), T_MIX; E16 = (TS1 - TS0) / 20
for i in range(20):
    tq = TS0 + i * E16
    M(pluck(m2f(50 + i), 0.55, r_(), 0.15, 0.7), tq, 0.16, 0.3 * (-1) ** i, gC)
    if i % 2 == 0: M(ubass(m2f(38 + i // 2), 0.7, r_(), 0.2), tq, 0.35, 0, gC)
    M(snare(0.25 + 0.5 * i / 19, r_(), 0.12), tq, 0.08, 0.15, gC)
EV.append((TS0, "MUSIC: chromatic pizz scramble (running feet)"))
# MIX swirl: harp + glock spin up and round, magic chord, waltz spin, then snare roll + reverse cymbal into the cut
for i, m in enumerate([62, 66, 69, 73, 76, 81, 85, 88, 93, 88, 85, 81, 76, 81, 85, 88]):
    M(harp(m2f(m), 0.5, r_(), 0.8), T_MIX + i * 0.035, 0.12, np.sin(i * 0.8) * 0.6, gC); M(glock(m2f(m + 12), 0.4, r_(), 0.4), T_MIX + i * 0.035, 0.035, -np.sin(i * 0.8) * 0.6, gC)
M(pad([m2f(m) for m in (62, 66, 69, 73, 76)], 0.9, 0.35, r_(), att=0.05, rel=0.4, warm=2200, detune=10), T_MIX, 0.3, 0, gC, "MIX: harp/glock swirl + chemical waltz spin")
TR0 = T_MIX + 0.22
from instruments import snare_roll
for tq, vv in snare_roll(TR0, T_PEAK - 0.02, 0.15, 0.85, r_()): M(snare(vv, r_(), 0.12, buzz=True), tq, 0.1, 0.1, gC)
M(rev_cymbal(r_(), T_PEAK - TR0 + 0.05), TR0 - 0.05, 0.12, -0.2, gC)
mus += gC * gate(TC0, T_PEAK - 0.004, 0.02, 0.004)[None, :]   # chokes on the ONE hard cut
EV.append((T_PEAK, "MUSIC OUT on the hard cut (BOOM alone)"))

# D) GAS: sneaky A-minor bassoon tiptoe (Q 0.4) from the halves, pizz creeping up BEAN's face, chokes on the poke
QD = 0.4; ED = QD / 2; TD0 = F(445)
gD = bus()
nD = int((T_POKE - TD0) / QD) + 1
for q in range(nD):
    M(bassoon(m2f(45 if q % 2 == 0 else 40), ED * 0.55, 0.7, r_()), TD0 + q * QD, 0.35, -0.1, gD)
    M(woodblock(r_(), 1700 if q % 2 else 1300, 0.3, 0.06), TD0 + q * QD + ED, 0.05, 0.35, gD)
MEL_D = [(0, 69), (1, 68), (2, 69), (3, 72), (4, 71), (6, 68), (8, 69), (9, 68), (10, 69), (11, 74), (12, 72), (14, 71)]
for k, m in MEL_D: M(bassoon(m2f(m - 12), ED * 0.5, 0.7, r_()), TD0 + k * ED + (0.03 if k % 2 else 0), 0.28, 0.2, gD)
TT0 = F(484); kT = int((T_POKE - 0.08 - TT0) / ED)
for i in range(kT):
    M(pluck(m2f(64 + i), 0.5, r_(), 0.15, 0.7), TT0 + i * ED + (0.03 if i % 2 else 0), 0.18, 0.35 - 0.1 * (i % 2), gD)
EV.append((TT0, "MUSIC: tiptoe pizz creeping chromatically up BEAN's face"))
mus += 1.6 * gD * gate(TD0, T_POKE - 0.01, 0.3, 0.01)[None, :]
EV.append((TD0, "MUSIC D: sneaky A-minor bassoon tiptoe (the gas cloud)"))
M(brass(m2f(57), 0.15, 0.9, r_(), "stab", scoop=-10, rel=0.08), T_POKE, 0.12, 0.1); M(brass(m2f(56), 0.15, 0.9, r_(), "stab", scoop=-10, rel=0.08), T_POKE + 0.14, 0.12, -0.1)
# portal into the eye: glock gliss down
for i, m in enumerate([93, 89, 86, 81, 77, 74, 69, 65]): M(glock(m2f(m), 0.4, r_(), 0.5), F(528) + i * 0.07, 0.05, 0.3 - 0.08 * i)

# E) EYE: control-room vibes blips -> pulse under the alarm -> PANIC chase -> fanfare -> underwater gliss
gE = bus(); TE0 = F(540); QE = 0.3
for i in range(int((T_PANIC - TE0) / (QE / 2))):
    tq = TE0 + i * QE / 2; u = (tq - TE0) / (T_PANIC - TE0)
    m = [76, 83, 79, 83][i % 4] if tq < T_ZAP else [76, 77, 76, 82][i % 4]
    M(vibes(m2f(m), 0.35, r_(), 0.4, trem=0, trem_depth=0), tq, 0.05 + 0.03 * u, 0.3 * (-1) ** i, gE)
    if i % 2 == 0 and tq > T_ZAP: M(ubass(m2f(40 if (i // 2) % 2 == 0 else 41), 0.75, r_(), 0.25), tq, 0.35, 0, gE)
M(cello(m2f(52), T_PANIC - F(556), 0.5, r_(), att=0.3, rel=0.03, vib=5, trem=14, glide=2, swell=[(0, 0.4), (T_PANIC - F(556), 1.0), (9, 1)]), F(556), 0.35, -0.2, gE)
EV.append((TE0, "MUSIC E: retro control-room vibes blips -> alarm pulse"))
M(brass(m2f(52), 0.12, 0.9, r_(), "stab", rel=0.06), T_ZAP, 0.1, 0.2, gE)
# PANIC chase in D minor (Q 0.3)
nP = int((F(680) - T_PANIC) / QE)
CH_P = [[62, 65, 69], [62, 65, 69], [61, 64, 70], [61, 64, 70]]
for k in range(nP):
    tq = T_PANIC + k * QE; v = 0.75 + 0.25 * min(1, k / 6)
    M(brass(m2f(38 if k % 2 == 0 else 45), QE * 0.4, v, r_(), "tuba", scoop=-12, rel=0.04), tq, 0.4, 0, gE)
    for i, m in enumerate(CH_P[(k // 2) % 4]): M(brass(m2f(m), QE * 0.22, 0.75, r_(), "stab", scoop=-8, rel=0.03), tq + QE / 2 + 0.003 * i, 0.07, -0.35 + 0.35 * i, gE)
    M(bassdrum(r_(), 0.7), tq, 0.3, 0, gE)
    for j in range(2): M(snare(0.35 + 0.25 * j, r_(), 0.13), tq + j * QE / 2, 0.11, 0.15, gE)
    for j, m in enumerate([74, 73, 74, 77] if k % 2 == 0 else [76, 74, 73, 69]):
        M(pluck(m2f(m), 0.5, r_(), 0.12, 0.8), tq + j * QE / 4, 0.1, 0.3, gE); M(glock(m2f(m + 12), 0.35, r_(), 0.3), tq + j * QE / 4, 0.03, -0.3, gE)
M(cymbal(0.8, r_(), 1.8, 1.1), T_PANIC, 0.12, 0.3, gE, "PANIC: D-minor brass + snare chase")
M(cymbal(0.9, r_(), 2.0, 1.1), T_HOSE, 0.13, -0.3, gE)
for i, m in enumerate(range(50, 75, 2)): M(brass(m2f(m), 0.04, 0.7, r_(), "stab", scoop=0, rel=0.02), T_HOSE - 0.25 + i * 0.019, 0.05, 0.2, gE)
TF = F(680)
for i, m in enumerate([50, 57, 62, 66, 69, 74]): M(brass(m2f(m), 0.45, 0.95, r_(), "horn", scoop=-15, rel=0.25), TF + 0.004 * i, 0.12, -0.3 + 0.12 * i, gE, "'washed out!' D-major brass fanfare" if i == 0 else None)
M(timpani(m2f(38), 0.8, r_(), 1.2), TF, 0.3, 0, gE); M(cymbal(0.6, r_(), 1.6, 1.0), TF, 0.08, 0.2, gE)
for i, m in enumerate([86, 81, 78, 74, 69, 66, 62, 57, 54, 50]): M(harp(m2f(m), 0.5, r_(), 1.4), F(690) + i * 0.09, 0.13, 0.3 - 0.06 * i, gE)
M(pad([m2f(m) for m in (50, 57, 62, 66)], 0.9, 0.3, r_(), att=0.3, rel=0.6, warm=900, detune=8), F(690), 0.25, 0, gE)
mus += gE * gate(TE0, F(718), 0.3, 0.3)[None, :] * env([(0, 1), (T_PANIC, 1), (T_PANIC + 0.4, 0.78), (F(676), 0.78), (F(680), 1), (DUR, 1)])[None, :]
EV.append((F(690), "MUSIC: underwater harp gliss down through the portal"))

# F) THE TURN: night garden, E minor. celesta sting + theremin + night strings (cello tremolo)
gF = bus()
for i, m in enumerate([64, 67, 71, 75, 79, 83]): M(celesta(m2f(m + 12), 0.6, r_(), 2.2), T_TURN + 0.07 * i, 0.16, -0.3 + 0.12 * i, gF)
M(celesta(m2f(88), 0.5, r_(), 2.0), at("part") - 0.01, 0.12, 0.3, gF); M(celesta(m2f(87), 0.5, r_(), 2.0), at("part") + 0.2, 0.1, -0.2, gF)
EV.append((T_TURN, "MUSIC F: THE TURN celesta sting ('Now the weird part')"))
dN = T_CHOMP - T_TURN
for m, p, gg in [(40, -0.3, 0.42), (47, 0.3, 0.32), (55, 0.0, 0.18)]:
    M(cello(m2f(m), dN, 0.5, r_(), att=0.9, rel=0.08, vib=4, trem=11, swell=[(0, 0.5), (dN * 0.7, 0.7), (dN, 0.9), (dN + 1, 0.9)]), T_TURN, gg, p, gF)
M(pad([m2f(m) for m in (52, 59, 64, 67)], dN, 0.2, r_(), att=1.5, rel=0.1, warm=700, detune=9), T_TURN, 0.25, 0, gF)
TH0 = at("weird") - 0.1
th = theremin([(0, 71), (0.5, 76), (1.1, 75), (1.6, 71), (2.0, 71), (2.4, 70), (2.8, 67), (3.3, 67), (3.7, 71), (4.2, 79), (4.6, 78), (5.4, 76),
               (6.0, 75), (6.5, 72), (7.0, 71), (7.6, 74), (8.2, 72)], 8.4, 0.6, r_(), att=0.4, rel=0.5)
M(th, TH0, 0.2, 0.15, gF, "theremin wail + night strings (E minor)")
for t0, m in [(F(760), 83), (F(800), 86), (F(830), 81)]: M(celesta(m2f(m), 0.4, r_(), 1.6), t0, 0.06, 0.5, gF)
# rabbit hops: pizz hop motif (853-875)
for i, tq in enumerate(np.arange(F(853), T_CHOMP - 0.1, 0.18)):
    M(pluck(m2f([59, 64, 59, 66, 59, 67][i % 6]), 0.55, r_(), 0.2, 0.75), tq, 0.15, -0.4 + 0.12 * i, gF, "rabbit pizz hop motif" if i == 0 else None)
mus += 1.2 * gF * gate(T_TURN - 0.01, T_CHOMP - 0.01, 0.01, 0.015)[None, :]   # stop-time on CHOMP
# the crying run-off: sad muted trumpet "wah wah wah waaah"
TW = F(885)
for i, (m, d) in enumerate([(64, 0.17), (63, 0.17), (62, 0.17), (61, 0.42)]):
    M(mute_tpt(m2f(m), d, 0.65, r_(), fall=-3 if i == 3 else 0), TW + i * 0.2, 0.3, 0.25, name="sad muted 'wah-wah' on the bawling run-off" if i == 0 else None)
M(cello(m2f(40), 0.6, 0.4, r_(), att=0.2, rel=0.3, vib=4, trem=10), F(893), 0.2, 0)

# G) HORROR: the onion's POV. organ + strings sting, drone, theremin, rising tremolo, STAB on "monster", dead stop 1004
gG = bus()
M(organ([m2f(m) for m in (26, 38, 45, 50, 53, 61)], 1.6, 0.8, r_(), att=0.02, rel=0.6), T_LIDS + 0.03, 0.55, 0, gG, "HORROR organ + strings sting (the onion's eyelids open)")
for i, m in enumerate([38, 44, 50, 56]): M(cello(m2f(m), 1.2, 0.8, r_(), att=0.02, rel=0.4, vib=8, accent=0.9), T_LIDS + 0.03, 0.35, -0.3 + 0.2 * i, gG)
M(timpani(m2f(26), 1.0, r_(), 2.0), T_LIDS + 0.03, 0.4, 0, gG); M(cymbal(0.6, r_(), 2.2, 0.8), T_LIDS + 0.03, 0.05, 0, gG)
dH = T_MONSTER - F(918)
M(organ([m2f(m) for m in (26, 38, 45)], dH, 0.5, r_(), att=0.8, rel=0.1, leslie=1.2), F(918), 0.28, 0, gG)
M(cello(m2f(50), dH, 0.5, r_(), att=0.5, rel=0.05, vib=5, trem=13, glide=7, swell=[(0, 0.3), (dH * 0.5, 0.45), (dH, 1.0), (dH + 1, 1)]), F(918), 0.24, -0.25, gG)
M(cello(m2f(51), dH, 0.5, r_(), att=0.5, rel=0.05, vib=5, trem=13, glide=7, swell=[(0, 0.3), (dH * 0.5, 0.45), (dH, 1.0), (dH + 1, 1)]), F(918), 0.22, 0.25, gG)
thG = theremin([(0, 74), (0.8, 81), (1.4, 80), (2.0, 74), (2.6, 73), (3.2, 85), (3.6, 84), (4.4, 86)], 4.4, 0.6, r_(), vib=6.5, vib_c=45, att=0.6, rel=0.1)
M(thG, F(920), 0.13, 0.2, gG)
TMo = T_MONSTER - 0.01
og = organ([m2f(m) for m in (26, 38, 50, 53, 56, 62, 65, 68)], T_SWITCH - TMo, 1.0, r_(), att=0.01, rel=0.02)
og *= np.interp(np.arange(og.shape[1]) / SR, [0, 0.12, 0.5, 9], [1.0, 0.75, 0.42, 0.42])[None, :]
M(og, TMo, 0.45, 0, gG, "'monster' full organ + brass + timp STAB")
for i, m in enumerate([38, 44, 50, 53, 56, 62]): M(brass(m2f(m), 0.5, 1.0, r_(), "stab", scoop=-25, rel=0.3), TMo + 0.003 * i, 0.1, -0.3 + 0.12 * i, gG)
M(timpani(m2f(26), 1.0, r_(), 2.0), TMo, 0.45, 0, gG); M(cymbal(0.8, r_(), 2.0, 0.9), TMo, 0.1, 0.2, gG)
M(cello(m2f(38), T_SWITCH - TMo, 0.8, r_(), att=0.02, rel=0.02, vib=8, trem=15, swell=[(0, 1), (0.15, 0.6), (9, 0.6)]), TMo, 0.4, 0, gG)
mus += gG * gate(T_LIDS, T_SWITCH - 0.006, 0.02, 0.006)[None, :]   # STOPS DEAD on the light switch
EV.append((T_SWITCH, "MUSIC: horror STOPS DEAD on the light switch"))

# H) BUTTON: warm pizz reprise of the hook motif, kazoo surrender, "ta-dum"
gH = bus(); TH = F(1007); QH = 0.25
for k, m in [(0, 72), (1, 74), (2, 72), (3, 69)]:
    M(pluck(m2f(m), 0.45, r_(), 0.3, 0.6), TH + k * 0.15, 0.13, 0.25, gH)
M(ubass(m2f(41), 0.6, r_(), 0.5), TH, 0.3, 0, gH)
M(pad([m2f(m) for m in (53, 60, 65, 69)], 0.9, 0.2, r_(), att=0.3, rel=0.3, warm=1100, detune=6), TH, 0.2, 0, gH)
mus += gH * gate(TH, DUR, 0.1, 0.1)[None, :]
EV.append((TH, "MUSIC H: warm pizz reprise of the hook motif (button)"))
kz = kazoo([(0, 67), (0.1, 67), (0.12, 65.6), (0.17, 66.2), (0.22, 65.8), (0.25, 64), (0.28, 64.4), (0.32, 63.6)], 0.32, 0.7, r_())
M(kz, F(1018.5), 0.13, 0.2, name="white flag: wavering kazoo 'surrender' toot")
TB1 = F(1027)
M(pluck(m2f(72), 0.7, r_(), 0.2, 0.7), TB1, 0.2, 0.1); M(ubass(m2f(48), 0.7, r_(), 0.15), TB1, 0.35)
for i, m in enumerate([53, 60, 65, 69]): M(pluck(m2f(m), 0.75, r_(), 0.28, 0.7), T_BUTTON + 0.005 * i, 0.15, -0.2 + 0.13 * i)
M(ubass(m2f(41), 0.85, r_(), 0.28), T_BUTTON, 0.4); M(glock(m2f(89), 0.5, r_(), 0.3), T_BUTTON, 0.06, 0.25)
EV.append((TB1, "MUSIC: button sting (pizz + glock 'ta-dum')"))

# ======================= HIT BUS (the big physical gags) =======================
H(G.big_boom(r_()), T_PEAK, 1.0, 0, "THE PEAK: hard cut, HUGE cartoon BOOM!")
H(G.shhnk(r_()), T_CHOP - 0.03, 0.55, 0.05, "the BLADE: SHHNK! + deep thud")
H(G.wood_crack(r_()), T_KRAK, 0.4, -0.1, "the wall cracks: KRAK!")
H(G.chomp(r_()), T_CHOMP, 0.4, 0.1, "rabbit CHOMP!")
hit = hit + 0.18 * convolve_st(hit, make_ir(0.9, 66, hf=1.2, early=[(0.015, 0.3, -0.5), (0.03, 0.25, 0.5)]))
hc = 0.4 * np.abs(hit).max(); hit = hc * np.tanh(hit / hc)

# ======================= SFX: shot 1 HOOK (kitchen) =======================
S(woodblock(r_(), 620, 0.8, 0.15), F(3), 0.35, -0.2, "BEAN's suspicious squint: slow 'hmm' woodblock (tok... tok)")
S(woodblock(r_(), 540, 0.8, 0.15), F(21), 0.3, -0.2)
tq, k = F(63), 0
while tq < F(122):
    u = max(0, (tq - F(85)) / (F(118) - F(85)))
    S(G.clock_tick(r_(), k % 2 == 1), tq, 0.3 * (1 - 0.5 * max(0, (tq - F(110)) / 0.4)), 0.05, "the onion starts TICKING (tick-tock, tomato timer in sync)" if k == 0 else None)
    S(G.timer_tick(r_()), tq + 0.004, 0.13, 0.45)
    tq += 0.25 / (1 + 0.6 * u); k += 1
S(G.match_strike(r_()), F(84), 0.4, 0.05, "the FUSE lights: match strike + fizzing fuse (to 118)")
S(G.fuse_fizz(F(120) - F(87), r_()), F(87), 0.3, 0.05)
S(G.creak(0.45, r_(), 60, 110, G.SMALLMETAL, rough=0.1, scale=1.0), F(88), 0.1, 0.25, "'BOMB' tag swings (little creak)")
S(G.gulp(r_(), 1.0), F(88), 0.25, -0.15, "BEAN's gulp")
S(ding(r_(), m2f(98), 1.0, 1.4), F(92), 0.12, 0.1, "magnifier lens swings in (glass ding)"); S(G.clink(r_(), 4500, 0.2), F(92) + 0.005, 0.1, 0.1)
S(G.whoosh(F(140) - F(92), r_(), 0.95, 200, 4000, width=0.9, tail=0.3, air=0.35), F(92), 0.4, 0, "dive whoosh into the lens")

# ======================= SFX: shot 2 CELL (inside the onion; small-room bus) =======================
SC(G.airline_chime(r_(), 1318.5, 1046.5), F(170), 0.22, -0.4, "nameplates light: doorbell 'ding-dong' x2")
SC(G.airline_chime(r_(), 1174.7, 932.3), F(170) + 0.12, 0.16, 0.4)
SC(bloop(300, 900, 0.25, 0.8, 0.08, 0.2), F(246), 0.3, 0.1, "STATUS 'WHOLE': smug green bloop")
SC(blip(1320, 1320, 0.12, 0.4, harm=0.1), F(246) + 0.18, 0.12, 0.1)
for i, tq in enumerate([F(275), F(277.5), F(281)]):
    SC(G.knock(r_()), tq, 0.4, -0.15 + 0.3 * (i == 2), "knock-knock on the wall (275-281)" if i == 0 else None)
SC(G.sigh(r_(), 170, 0.9), F(286), 0.12, -0.4, "sitcom sigh (both sides)"); SC(G.sigh(r_(), 230, 0.8), F(292), 0.1, 0.4)
SC(G.whoosh(T_CHOP - F(312) + 0.1, r_(), T_CHOP - F(312) - 0.05, 150, 1500, width=1.0, tail=0.1, air=0.15), F(312), 0.28, 0, "knife shadow: low rumble + whoosh (312-325)")
SC(lp(colored(ns(T_CHOP - F(312)), r_(), 2.0), 120) * np.linspace(0.2, 1, ns(T_CHOP - F(312))) ** 2, F(312), 0.24, 0)
t_al = tt(1.6); al = np.sign(np.sin(TAU * 2 * t_al)) * 0.5 + 0.5
alarm = lp(np.sin(phase(np.where(al > 0.5, 880.0, 660.0))) * 0.6 + 0.2 * np.sin(phase(np.where(al > 0.5, 1760.0, 1320.0))), 3000)
SC(fades(alarm * np.clip((1.6 - t_al) / 0.4, 0, 1), 0.01, 0.05), T_CHOP + 0.1, 0.08, 0.35, "red alarm tone (cut)")
SC(G.rubble(r_(), 1.2), T_KRAK + 0.05, 0.35, 0.05, "rubble crumbles + dust (346-367)")
SC(G.rubble(r_(), 0.6), F(360), 0.22, -0.2)
SC(G.powder_puff(r_()), F(352), 0.14, 0.1)
SC(G.scurry(T_MIX - F(374), r_(), 15, (900, 1500)), F(374), 0.25, -0.35, "running feet (cartoon scramble, both sides)")
SC(G.scurry(T_MIX - F(374), r_(), 15, (1200, 1900)), F(374) + 0.03, 0.22, 0.35)
SC(G.thump(r_(), 200, 60, 1.0, 0.4), T_MIX, 0.5, 0, "the MIX: fizzing chemical crash + sparkly swirl")
SC(G.chem_fizz(r_(), 1.2), T_MIX + 0.02, 0.35, 0)
SC(G.whoosh(0.7, r_(), 0.12, 900, 5000, width=0.7, tail=0.25, air=0.5), T_MIX + 0.05, 0.25, 0.3)

# ======================= SFX: shot 3 PEAK + GAS (kitchen) =======================
t = tt(1.0)
S(fades(np.sin(TAU * 3950 * t) * np.exp(-t / 0.35) * (1 - np.exp(-t / 0.05)), 0.01, 0.1), T_PEAK + 0.12, 0.05, 0.1, "ringing ear whine (to 440)")
S(G.hehe(r_(), 560), F(459), 0.22, 0.2, "the gas cloud: sneaky 'hehe'")
S(G.hehe(r_(), 600), F(498), 0.12, 0.25)
S(G.boink(r_(), 380), T_POKE, 0.4, -0.2, "the eye POKE: two 'boink's + BEAN's 'OW!'"); S(G.boink(r_(), 440), T_POKE + 0.09, 0.4, 0.2)
S(G.ow(r_(), 430), T_POKE + 0.2, 0.3, 0)
S(G.whoosh(F(556) - F(526), r_(), 0.7, 250, 3500, width=0.9, tail=0.3, air=0.3), F(526), 0.35, 0, "portal whoosh into the eye")

# ======================= SFX: shot 4 EYE (control room bus) =======================
SE(G.creak(0.6, r_(), 40, 90, G.RUBBER, rough=0.2), F(536), 0.08, 0.0, "wisps seep through the window seal (squeaky hiss)")
SE(bp(colored(ns(0.6), r_(), 0.3), 2000, 8000) * np.sin(np.pi * tt(0.6) / 0.6), F(538), 0.08, 0.1)
for i, p in enumerate([-0.5, 0.0, 0.5]):
    SE(G.zap(r_(), 0.3), T_ZAP + i * 0.09, 0.4, p, "ZAP x3 (electric sting) + nerve yelps" if i == 0 else None)
    SE(G.yelp(r_(), 650 + 90 * i), T_ZAP + i * 0.09 + 0.08, 0.2, p)
SE(G.clink(r_(), 2500, 0.2), T_ZAP + 0.25, 0.12, 0.3)
SE(G.alarm_bell(F(600) - F(556), r_(), 1850), F(556), 0.12, -0.45, "ALARM BELLS ringing (556-600)")
SE(G.alarm_bell(F(600) - F(560), r_(), 2200), F(560), 0.09, 0.45)
SE(G.slam(r_()), T_PANIC, 0.6, 0.2, "PANIC: big red button SLAM + klaxon + scurrying feet")
for i in range(2): SE(G.klaxon(r_(), 0.85), T_PANIC + 0.05 + i * 0.95, 0.17, 0.3)
SE(G.scurry(F(628) - T_PANIC, r_(), 14, (800, 1500)), T_PANIC + 0.1, 0.18, -0.4)
SE(G.scurry(F(628) - T_PANIC, r_(), 13, (1100, 1800)), T_PANIC + 0.15, 0.15, 0.4)
SE(G.creak(0.32, r_(), 120, 200, G.SMALLMETAL, rough=0.08, scale=1.0), F(624), 0.25, -0.5, "valve wheel squeaks, then SPRINKLERS + FIREHOSES blast")
SE(squeak(r_(), 800, 1200, 0.18, 0.5), F(627), 0.12, -0.5)
d_w = F(686) - T_HOSE
wr = G.water_roar(d_w, r_()) * env([(0, 0), (0.08, 1), (d_w - 0.5, 1), (d_w, 0)])[:ns(d_w)][None, :]
SE(wr, T_HOSE, 0.26, 0)
SE(G.splash_big(r_()), T_HOSE, 0.25, 0)
SE(G.water_bed(F(690) - F(650), r_(), 1.0, 2.0), F(650), 0.22, 0, "room floods: sloshing + rubber-duck squeak")
SE(G.duck_squeak(r_()), F(655), 0.25, 0.4)
SE(G.whoosh(0.9, r_(), 0.35, 300, 3500, width=1.0, tail=0.3, air=0.5), T_WASH - 0.1, 0.5, -0.1, "gas washed out: big wave WHOOSH + tiny angry 'hey!'")
SE(G.tiny_hey(r_(), 640), F(675), 0.2, -0.5)
SE(G.underwater(F(726) - F(686), r_()), F(686), 0.4, 0, "portal whoosh into the water (underwater bubbles)")

# ======================= SFX: shot 5 GARDEN (night bus) =======================
SN(G.drip(r_(), 950), F(728), 0.35, -0.2, "water drip + ripple in the puddle (728)")
SN(G.owl(r_(), 380), F(745), 0.09, 0.6, "distant owl")
SN(squeak(r_(), 1100, 1700, 0.18, 0.5, wob=30), F(786), 0.2, 0.0, "the onion's innocent 'who, me?' squeak")
SN(G.clank(r_(), 820), F(823), 0.25, -0.1, "helmet clank + shield 'tink'"); SN(G.clink(r_(), 5200, 0.25), F(829), 0.18, 0.1)
for i, tq in enumerate([F(853), F(859), F(865), F(870)]):
    SN(G.boing(r_(), 300 + 20 * i, 0.4), tq, 0.12, -0.6 + 0.15 * i, "rabbit hops (soft boing boing) + sniff sniff (864)" if i == 0 else None)
for i in range(3): SN(G.sniff(r_()), F(864) + i * 0.15, 0.2, 0.0)
SN(G.powder_puff(r_()), F(880), 0.22, 0.05, "the onion's gas POOF (pfff)")
wl = G.wail(r_(), 0.95, 520) ; wl2 = G.wail(r_(), 0.75, 470)
SN(wl, F(884), 0.3, 0.2, "the rabbit bawls 'WAAAH', running off (fading right)"); SN(wl2, F(884) + 0.95, 0.18, 0.6)
SN(G.gulp(r_(), 0.6), F(893), 0.18, 0.0, "the onion's eyes squeeze shut (nervous gulp)")

# ======================= SFX: shot 6 HORROR + BUTTON (kitchen at night) =======================
SH(G.heartbeat(F(958) - F(931), r_(), 92) * 3, F(931), 0.5, 0, "POV trembling: heartbeat (933-956)")
for i, (b, p) in enumerate([(900, -0.5), (1050, 0.4), (800, 0.0), (1200, 0.6)]):
    SH(G.scream_tiny(r_(), b, 0.8 + 0.1 * i), T_SCREAM + 0.03 * i, 0.12, p, "basket onions SCREAM 'AAAH!' (941)" if i == 0 else None)
SH(G.flump(r_()), T_SCREAM + 0.7, 0.18, 0.5)
SH(G.thunder(r_(), 3.5), T_MONSTER - 0.01, 0.32, 0, "'monster': thunder crack + knife glint 'shing!'")
SH(G.shing(r_()), T_MONSTER + 0.05, 0.22, -0.2)
S(G.switch_click(r_()), T_SWITCH - 0.01, 0.5, 0.3, "light switch CLICK: the horror stops dead")
S(G.sob(r_(), F(1026) - F(1006), 290), F(1006), 0.22, -0.1, "BEAN sobbing (comic wail + sniffles)")
S(G.tissue(r_()), F(1007), 0.22, -0.2, "tissue pluck + big honking nose-blow")
S(G.nose_blow(r_(), 0.32), F(1008.5), 0.24, -0.1)

# ======================= AMBIENCE =======================
kit = bus()
place(kit, widen(G.kettle(DUR, r_()), r_(), 9, 0.8), 0, 0.5)
place(kit, widen(G.bird_chirps(DUR, r_(), 0.6, "sparrow"), r_(), 11, 1.0), 0, 0.08)
place(kit, widen(lp(G.bird_chirps(DUR, r_(), 0.3, "blackbird"), 5000), r_(), 13, 1.0), 0, 0.06)
place(kit, G.breeze(DUR, r_(), 0.15, 0.2, 700), 0)
amb += kit * env([(0, 0), (0.05, 1), (F(108), 1), (F(128), 0), (T_PEAK - 0.004, 0), (T_PEAK, 0.7), (F(528), 0.7), (F(548), 0),
                  (T_SWITCH - 0.004, 0), (T_SWITCH + 0.02, 1.0), (DUR, 1.0)])[None, :]
EV.append((0.0, "AMB: warm kitchen (kettle simmering, birds outside)"))
cellr = bus()
place(cellr, widen(G.fridge_hum(F(420) - F(122), r_()), r_(), 7, 0.6), F(122), 0.5)
for i, tq in enumerate(np.arange(F(126), F(418), 1.0)): place(cellr, pan(lp(G.clock_tick(r_(), i % 2 == 1), 4000), -0.6), tq, 0.08)
place(cellr, st(lp(colored(N, r_(), 1.3), 600)) * 0.08, 0)
amb += cellr * env([(0, 0), (F(122), 0), (F(132), 1), (T_PEAK - 0.004, 1), (T_PEAK, 0), (DUR, 0)])[None, :]
EV.append((F(125), "AMB: muffled 'inside a building' room tone (fridge hum, clock)"))
eyer = bus(); place(eyer, G.control_hum(F(714) - F(536), r_()), F(536))
amb += eyer * env([(0, 0), (F(538), 0), (F(548), 1), (F(686), 1), (F(712), 0), (DUR, 0)])[None, :]
EV.append((F(540), "AMB: electronic control-room hum + blips"))
night = bus()
d_n = F(910) - F(712)
place(night, np.stack([G.crickets(d_n, r_(), 3), G.crickets(d_n, r_(), 3)]), F(712), 0.15)
place(night, np.stack([lp(G.crickets(d_n, r_(), 2), 4000), lp(G.crickets(d_n, r_(), 2), 4000)]) * 0.5, F(712), 0.15)
place(night, G.breeze(d_n, r_(), 0.35, 0.12, 500), F(712))
amb += night * env([(0, 0), (F(714), 0), (F(728), 1), (F(897), 1), (F(912), 0), (DUR, 0)])[None, :]
EV.append((T_TURN, "AMB: THE TURN: night garden (crickets, breeze)"))
hor = bus(); d_h = T_SWITCH - F(900)
place(hor, G.rain_window(d_h + 0.1, r_()), F(900), 0.6)
for i, tq in enumerate(np.arange(F(909), T_SWITCH - 0.02, 0.5)): place(hor, pan(G.clock_tick(r_(), i % 2 == 1), -0.4), tq, 0.25)
amb += hor * env([(0, 0), (F(900), 0), (F(913), 1), (T_SWITCH - 0.004, 1), (T_SWITCH, 0), (DUR, 0)])[None, :]
EV.append((T_LIDS, "AMB: the kitchen at night (clock ticking, rain on the window)"))

# ======================= ROOMS =======================
IR_MUS = make_ir(1.0, 41, hf=1.3)
IR_KIT = make_ir(0.4, 13, hf=1.6)
IR_CELL = make_ir(0.45, 11, hf=1.4, early=[(0.009, 0.3, -0.5), (0.017, 0.25, 0.5)])
IR_EYE = make_ir(0.8, 12, hf=0.9, early=[(0.012, 0.35, -0.6), (0.021, 0.3, 0.6)])
IR_NIGHT = make_ir(1.6, 14, hf=1.5)
IR_HOR = make_ir(2.2, 15, hf=1.1, early=[(0.023, 0.3, -0.5), (0.041, 0.25, 0.5)])
mus = mus + 0.13 * convolve_st(mus, IR_MUS)
# spooky parts get a bigger, darker hall (garden + horror sections already summed in mus: extra send by time)
spook = env([(0, 0), (T_TURN - 0.1, 0), (T_TURN, 1), (T_SWITCH - 0.005, 1), (T_SWITCH, 0), (DUR, 0)])
mus = mus + 0.22 * convolve_st(mus * spook[None, :], IR_HOR) * env([(0, 0), (T_TURN - 0.1, 0), (T_TURN, 1), (T_SWITCH - 0.005, 1), (T_SWITCH + 0.03, 0), (DUR, 0)])[None, :]
sfx = sfx + 0.1 * convolve_st(sfx, IR_KIT)
sfxC = sfxC + 0.18 * convolve_st(sfxC, IR_CELL)
sfxE = sfxE + 0.2 * convolve_st(sfxE, IR_EYE)
sfxN = sfxN + 0.15 * convolve_st(sfxN, IR_NIGHT)
sfxH = sfxH + 0.25 * convolve_st(sfxH, IR_HOR)
sfxH = sfxH * gate(0.0, T_SWITCH - 0.006, 0.0, 0.006)[None, :]   # the horror (thunder + its hall) stops dead on the switch
amb = amb + 0.08 * convolve_st(amb, IR_KIT)

# underwater portal (686-726): music + eye bus + ambience muffle down to ~700 Hz and open on the moon puddle
FC = [(0, 1e5), (F(684), 1e5), (F(700), 900), (F(712), 700), (F(724), 1e5), (DUR + 1, 1e5)]
def muffle(x):
    lf = lambda T: np.exp(np.interp(T, [p[0] for p in FC], [np.log(p[1]) for p in FC]))
    gain = lambda T, Fq: (1 + (Fq[:, None] / lf(T)[None, :]) ** 4) ** -0.5
    return np.stack([shape(x[c], gain, 2048, 256) for c in range(2)])
EV.append((F(686), "MUFFLE: music + eye room go underwater through portal 3, open on the moon puddle"))
mus = muffle(mus); sfxE = muffle(sfxE)
music = fades(mus, 0.002, 0.15)
sfx_all = sfx + sfxC + sfxE + sfxN + sfxH

# ======================= MIX =======================
vx, _ = read_wav(os.path.join(ROOT, "voice", "voice.wav"))
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -18.5)); SFX_T = float(os.environ.get("SFX_T", -22.0))
HIT_T = float(os.environ.get("HIT_T", -9.0)); AMB_T = float(os.environ.get("AMB_T", -31.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
# presence carve: while BEAN speaks, dip the bed ~1-4 kHz (where the consonants live) on top of the broadband duck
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
mix = fades(mix, 0.002, 0.12)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.12), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
