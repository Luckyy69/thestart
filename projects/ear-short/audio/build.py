# Sound for "Secret Tunnel" (why ears pop on planes), Bean Stories #19: 36.5333 s (1096 frames @ 30 fps), 48 kHz stereo.
# All own synthesis (numpy/scipy, no samples); kit adapted from knuckle-short/audio (dsp.py, instruments.py, sfx_gen.py).
# Cues keyed off the brief's cue FRAMES (F(frame)) and ../voice/words.json (at("word", n)).
# Music map (changes with the story):
#  A  HOOK      bouncy "travel" pizz + glock in C under the cabin chime -> sneaky A-minor tiptoe on "secret" -> glock dive
#  B  EAR       cosy harp/vibes waltz in F (the little attic room)
#     CLIMB     chromatic pizz climb with altimeter glock pings ("But as the plane climbs")
#     BULGE     cello tremolo cluster + timp roll crescendo -> BOING -> stop-time (lazy trombone yawn, tuba gulp)
#     RUSH      SNAP -> bright A-major gallop (water slide) that chokes on the hard cut
#  -  PEAK      music OUT: the cork POP alone, then a tiny relieved ring
#     BALANCED  calm two-note vibes chime + warm F pad, harp gliss down the tunnel
#  C  THE TURN  baroque sting (harpsichord + cello) on "Now the weird part" -> D-minor harpsichord minuet (1704 Bologna)
#     REVEAL    one candle: string tremolo suspense, eureka harpsichord ding -> stop-time for SPLORT / SPLAT ->
#               deadpan harpsichord cadence
#  D  BUTTON    soft cabin lounge (vibes, pad) -> harpsichord "ta-dum" button sting at 1088
# Muffled hearing: music / ambience (fully) and ear SFX (half depth) run through a time-varying low-pass that closes
# from the climb to the bulge, opens a little on the rush and snaps fully clear on the POP hard cut.
import json, os
import numpy as np
from scipy import ndimage
from dsp import (SR, TAU, ns, tt, rng, lp, hp, bp, peq, colored, smooth_noise, fades, pan, st, place, integrated,
                 read_wav, write_wav, phase, shape, make_ir, convolve_st, true_peak, momentary, modal, widen, limiter)
from instruments import m2f, glock, vibes, triangle, pluck, pad, cymbal, timpani, snare, brass, harpsichord, cello, church_bell
import sfx_gen as G
from sfx_gen import (tick, woodblock, bassdrum, thump, squeak, blip, crackle, flap, page, harp, ubass, mute_tpt,
                     rev_cymbal, bloop, big_pop, slide_whistle, ding, yawn, nrm)

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1096
DUR = TOTAL / FPS; N = 1753600
assert N == ns(DUR)
words = json.load(open(os.path.join(ROOT, "voice", "words.json")))
R = np.random.default_rng(20261128 + 19)
r_ = lambda: rng(int(R.integers(1 << 30)))
def F(fr): return fr / FPS
def _k(w): return w.strip('.,?!:"').replace("'", "").lower()
def at(word, n=0): return [w["s"] for w in words if _k(w["w"]) == word][n]
def at_end(word, n=0): return [w["e"] for w in words if _k(w["w"]) == word][n]
def bus(): return np.zeros((2, N))
TIME = np.arange(N) / SR
def env(pts): return np.interp(TIME, [p[0] for p in pts], [p[1] for p in pts])
mus, musB, hit, sfx, sfxE, sfxB, press, amb, ambE = bus(), bus(), bus(), bus(), bus(), bus(), bus(), bus(), bus()
EV = []
def P(buf, x, t, g=1.0, p=0.0): place(buf, pan(x, p) if np.ndim(x) == 1 else x, t, g)
def M(x, t, g=1.0, p=0.0, buf=None, name=None):
    P(mus if buf is None else buf, x, t, g, p)
    if name: EV.append((t, "MUSIC: " + name))
def S(x, t, g=1.0, p=0.0, name=None, buf=None):
    P(sfx if buf is None else buf, x, t, g, p)
    if name: EV.append((t, name))
def SE(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxE)
def SB(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, sfxB)
def H(x, t, g=1.0, p=0.0, name=None): S(x, t, g, p, name, hit)

# ---------------- key times (brief cue frames + words) ----------------
T_CHIME, T_WINCE, T_SHIFTY, T_XRAY, T_TUN0, T_TUN1 = F(4), F(2), F(56), F(58), F(66), F(90)
T_DIVE0, T_DIVE1, T_EARAMB = F(90), F(142), F(125)
T_MAP0, T_THROAT, T_SQUEEZE, T_SIGN = F(151), F(170), F(228), F(239)
T_ALT0, T_TILT, T_ALT1 = F(270), F(290), F(500)
T_BYE0, T_BYE1, T_PLANT, T_PROTEST = F(323), F(355), F(406), F(416)
T_STRETCH, T_BOING, T_YAWN, T_GULP, T_SNAP = F(455), F(492), F(527), F(548), F(584)
T_RUSH, T_SLIDE, T_PEAK, T_PEAKEND = F(612), F(626), F(654), F(676)
T_DISS, T_BAL, T_LEVEL, T_PORT1, T_BOL = F(676), F(686), F(692), F(698), F(720)
T_TURN, T_PINCH, T_BLOW, T_WIG, T_FLOP, T_BOW = F(727), F(798), F(822), F(826), F(850), F(857)
T_GLINT, T_REVEAL, T_EUREKA, T_PINCH2, T_PUFF2, T_PUS, T_SPLAT = F(907), F(946), F(954), F(978), F(983), F(990), F(999)
T_PORT2, T_CABIN2, T_ATT0, T_ATT1, T_LOOK, T_SLIDEAWAY, T_BUTTON = F(1002), F(1020), F(1035), F(1060), F(1064), F(1078), F(1088)

# ======================= MUSIC =======================
# A) HOOK: bouncy travel tune in C (2/4, quarter 0.4 s) -> sneaky A-minor tiptoe from "secret"
TA0, QA = 0.30, 0.40; EA = QA / 2
gA = bus()
for q, m in [(0, 48), (1, 43), (2, 45), (3, 43)]: M(ubass(m2f(m), 0.75, r_(), 0.4), TA0 + q * QA, 0.5, 0, gA)
for q, ch in [(0.5, [64, 67, 72]), (1.5, [62, 67, 71]), (2.5, [64, 69, 72]), (3.5, [62, 65, 71])]:
    for i, m in enumerate(ch): M(pluck(m2f(m), 0.45, r_(), 0.2, 0.65), TA0 + q * QA + 0.004 * i, 0.12, -0.3 + 0.3 * i, gA)
for k, m in [(0, 79), (1, 76), (2, 77), (3, 79), (4, 81), (5, 79), (6, 76), (7, 74)]:
    M(glock(m2f(m + 12), 0.45, r_(), 0.6), TA0 + k * EA, 0.07, 0.3, gA); M(pluck(m2f(m), 0.5, r_(), 0.2, 0.8), TA0 + k * EA, 0.16, 0.2, gA)
for q in range(4): M(woodblock(r_(), 1500 if q % 2 == 0 else 1200, 0.4, 0.08), TA0 + q * QA + EA, 0.08, 0.4, gA)
EV.append((TA0, "MUSIC A: bouncy travel tune (C, pizz + glock)"))
# sneaky tiptoe (A minor) from beat 4 = "secret"
TS0 = TA0 + 4 * QA
for q, m in [(0, 45), (1, 52), (2, 45), (3, 52)]: M(ubass(m2f(m), 0.7, r_(), 0.25), TS0 + q * QA, 0.45, 0, gA)
for k, m in [(0, 76), (1, 75), (2, 76), (3, 72), (4, 74), (5, 73), (6, 74), (7, 71)]:
    M(pluck(m2f(m), 0.5, r_(), 0.16, 0.75), TS0 + k * EA + (0.03 if k % 2 else 0), 0.2, 0.25, gA)
for i, m in enumerate([57, 60, 64, 69]): M(vibes(m2f(m), 0.4, r_(), 1.2, trem=5.5, trem_depth=0.4), TS0 + 0.004 * i, 0.07, -0.2, gA)
mus += gA * env([(0, 0), (TA0 - 0.03, 0), (TA0 - 0.01, 1), (3.15, 1), (3.35, 0), (DUR, 0)])[None, :]
EV.append((TS0, "MUSIC A2: sneaky A-minor tiptoe on 'secret'"))
# dive: glock + harp gliss DOWN into the cutaway
for i, m in enumerate([96, 93, 91, 88, 84, 81, 79, 76, 72, 69]): M(glock(m2f(m), 0.45, r_(), 0.6), T_DIVE0 + 0.05 + i * 0.07, 0.08, 0.4 - 0.08 * i)
for i, m in enumerate([84, 81, 79, 76, 72, 69, 67, 64, 60, 57, 53]): M(harp(m2f(m), 0.5, r_(), 1.2), T_DIVE0 + 0.08 + i * 0.065, 0.12, -0.3)

# B) EAR: cosy harp/vibes waltz in F (3/4) from the portal to "But"
TB0 = F(120); QB = (at("but") - TB0) / 12; EB = QB / 2
gB = bus()
BARS_B = [(41, [65, 69, 72, 77, 81, 84], [(0, 81), (2, 79)]), (38, [62, 65, 69, 74, 77, 81], [(0, 77), (1, 76), (2, 74)]),
          (46, [58, 62, 65, 70, 74, 77], [(0, 74), (2, 77)]), (36, [60, 64, 67, 70, 72, 76], [(0, 76), (1, 79), (2, 82)])]
for bi, (bs, arp, mel) in enumerate(BARS_B):
    tb = TB0 + bi * 3 * QB
    M(ubass(m2f(bs), 0.65, r_(), 1.0), tb, 0.45, 0, gB)
    for k, m in enumerate(arp): M(harp(m2f(m), 0.5, r_(), 1.5), tb + k * EB, 0.18, -0.35 + 0.12 * k, gB)
    M(pad([m2f(m) for m in arp[:4]], 3 * QB, 0.3, r_(), att=0.5 if bi == 0 else 0.2, rel=0.4, warm=1100, detune=6), tb, 0.3, 0, gB)
    for k, m in mel: M(vibes(m2f(m), 0.5, r_(), 1.4, trem=4.0, trem_depth=0.3), tb + k * QB, 0.15, 0.3, gB)
mus += gB * env([(0, 0), (TB0 - 0.4, 0), (TB0, 1), (at("but") - 0.1, 1), (at("but") + 0.25, 0), (DUR, 0)])[None, :]
EV.append((TB0, "MUSIC B: cosy harp/vibes waltz in F (the ear room)"))

# CLIMB: chromatic pizz climb in 2-beat units, altimeter glock pings, soft timp
TC0 = at("but"); U = 2 * QB; nC = int(round((at("so") - TC0) / U)); TBU = TC0 + nC * U
gC = bus()
for i in range(nC):
    tu = TC0 + i * U; v = 0.55 + 0.35 * i / nC
    M(ubass(m2f(41 + i), v, r_(), 0.4), tu, 0.5, 0, gC); M(ubass(m2f(53 + i), v * 0.7, r_(), 0.3), tu + QB, 0.35, 0, gC)
    M(pluck(m2f(65 + i), 0.4, r_(), 0.15, 0.7), tu + EB, 0.1, 0.3, gC); M(pluck(m2f(69 + i), 0.4, r_(), 0.15, 0.7), tu + QB + EB, 0.1, -0.3, gC)
    M(glock(m2f(84 + i), 0.45, r_(), 0.6), tu, 0.06, 0.25, gC)
    M(timpani(m2f(41 + i), 0.25 + 0.3 * i / nC, r_(), 0.6), tu, 0.16, 0, gC)
    M(pad([m2f(53 + i), m2f(57 + i), m2f(60 + i)], U, 0.25, r_(), att=0.1, rel=0.1, warm=1400, detune=6), tu, 0.22, 0, gC)
# the crowd plants itself: two stubborn tuba stomps on "stays" / "put"
for tq in (at("stays"), at("put")): M(brass(m2f(34), 0.18, 0.85, r_(), "tuba", scoop=-12, rel=0.06), tq, 0.35, 0, gC)
mus += gC * env([(0, 0), (TC0 - 0.02, 0), (TC0, 1), (TBU, 1), (TBU + 0.15, 0), (DUR, 0)])[None, :]
EV.append((TC0, "MUSIC B2: chromatic climb + altimeter pings"))

# BULGE: cello tremolo cluster gliding up, tremolo pad, timp roll crescendo -> BOING accent
gU = bus(); dU = T_BOING - TBU
for m, gl, p in [(48, 3, -0.3), (54, 4, 0.1), (59, 5, 0.35)]:
    M(cello(m2f(m), dU, 0.7, r_(), att=0.3, rel=0.05, vib=8, trem=12, glide=gl, swell=[(0, 0.35), (dU, 1.0), (dU + 1, 1.0)]), TBU, 0.5, p, gU)
for i, tr in enumerate(np.arange(TBU, T_BOING - 0.03, 1 / 16)):
    M(timpani(m2f(41), 0.12 + 0.5 * ((tr - TBU) / dU) ** 1.5, r_(), 0.35), tr, 0.22, 0, gU)
mus += gU * env([(0, 0), (TBU - 0.02, 0), (TBU + 0.05, 1), (T_BOING - 0.01, 1), (T_BOING + 0.04, 0), (DUR, 0)])[None, :]
M(timpani(m2f(41), 0.9, r_(), 1.2), T_BOING, 0.3); M(pluck(m2f(77), 0.7, r_(), 0.5, 0.8), T_BOING, 0.2, 0.2)
M(pad([m2f(53), m2f(60), m2f(65)], at("tunnel", 1) - T_BOING - 0.5, 0.22, r_(), att=0.4, rel=0.5, warm=900, detune=8), T_BOING + 0.1, 0.3)
EV.append((TBU, "MUSIC B3: bulge (cello tremolo + timp roll crescendo)"))
# stop-time: lazy trombone yawn, tuba gulp
M(mute_tpt(m2f(60), 0.25, 0.6, r_()), T_YAWN + 0.05, 0.35, -0.3); M(mute_tpt(m2f(58), 0.7, 0.55, r_(), fall=-5), T_YAWN + 0.32, 0.35, -0.3)
M(brass(m2f(29), 0.18, 0.8, r_(), "tuba", scoop=-8, rel=0.08, fall=-3), T_GULP + 0.03, 0.4)
EV.append((T_YAWN, "MUSIC: stop-time, lazy trombone yawn + tuba gulp"))

# RUSH: SNAP -> bright A-major gallop (2/4) into the hard cut
QR = (T_PEAK - T_SNAP) / 8; ER = QR / 2
gR = bus()
CH_R = [[57, 61, 64]] * 4 + [[57, 62, 66]] * 2 + [[56, 59, 64]] * 2
RT_R = [69] * 4 + [74] * 2 + [76] * 2
for k in range(8):
    tq = T_SNAP + k * QR; v = 0.7 + 0.3 * k / 7
    M(brass(m2f(33 if k % 2 == 0 else 40), QR * 0.45, v, r_(), "tuba", scoop=-12, rel=0.04), tq, 0.4, 0, gR)
    for i, m in enumerate(CH_R[k]): M(brass(m2f(m), ER * 0.5, 0.6 + 0.2 * k / 7, r_(), "stab", scoop=-8, rel=0.03), tq + ER + 0.003 * i, 0.07, -0.35 + 0.35 * i, gR)
    M(bassdrum(r_(), 0.7), tq, 0.35, 0, gR)
    for j in range(2): M(snare(0.3 + 0.4 * k / 7, r_(), 0.15), tq + j * ER, 0.14, 0.15, gR)
    rt = RT_R[k] + (12 if k >= 6 else 0)
    for j, m in enumerate([rt, rt + 4 if k < 4 else rt + 3 + (k < 6), rt + 7, rt + 12]):
        M(glock(m2f(m), 0.45, r_(), 0.4), tq + j * QR / 4, 0.05, 0.3, gR); M(pluck(m2f(m - 12), 0.45, r_(), 0.15, 0.8), tq + j * QR / 4, 0.1, -0.2, gR)
M(cymbal(0.6, r_(), 1.2, 1.1), T_SNAP, 0.12, 0.3, gR)
for i, m in enumerate([69, 73, 76, 81, 85, 88, 93]): M(harp(m2f(m), 0.5, r_(), 0.8), T_SNAP + 0.02 + i * 0.03, 0.1, -0.3 + 0.1 * i, gR)
mus += gR * env([(0, 0), (T_SNAP - 0.01, 0), (T_SNAP, 1), (T_PEAK - 0.006, 1), (T_PEAK, 0), (DUR, 0)])[None, :]
EV.append((T_SNAP, "MUSIC B4: SNAP -> A-major water-slide gallop (chokes on the cut)"))

# BALANCED: calm two-note chime + warm F add9 pad; harp gliss down the open tunnel (portal 1)
M(vibes(m2f(84), 0.55, r_(), 1.8, trem=3.5, trem_depth=0.2), at("balanced") - 0.01, 0.2, 0.2, name="'Balanced.' calm two-note vibes chime + F pad")
M(vibes(m2f(77), 0.55, r_(), 2.0, trem=3.5, trem_depth=0.2), at("balanced") + 0.27, 0.2, -0.1)
M(pad([m2f(m) for m in (53, 60, 65, 67, 69)], 1.1, 0.3, r_(), att=0.35, rel=0.6, warm=1400, detune=6), at("balanced") - 0.1, 0.35)
for i, m in enumerate([89, 86, 84, 81, 77, 74, 72, 69, 65, 62, 60, 57]): M(harp(m2f(m), 0.45, r_(), 1.0), F(700) + i * 0.06, 0.1, 0.3 - 0.05 * i)

# C) THE TURN: baroque sting (Bologna bus, stone room)
TS = at("now") - 0.015
for i, m in enumerate([50, 57, 62, 65, 69, 74]): M(harpsichord(m2f(m), 0.9, r_(), 0.9, four=0.4), TS + 0.016 * i, 0.3, -0.3 + 0.12 * i, musB)
M(cello(m2f(38), 1.0, 0.9, r_(), att=0.02, rel=0.3, vib=10, accent=0.8), TS, 0.9, -0.1, musB)
M(cello(m2f(50), 0.9, 0.7, r_(), att=0.02, rel=0.3, vib=12, accent=0.6), TS, 0.5, 0.2, musB)
M(timpani(m2f(38), 0.8, r_(), 1.5), TS, 0.25, 0, musB)
T2 = at("part") - 0.03
for i, m in enumerate([49, 55, 58, 64, 67, 70]): M(harpsichord(m2f(m), 0.8, r_(), 0.45, four=0.3), T2 + 0.014 * i, 0.26, -0.3 + 0.12 * i, musB)
M(cello(m2f(37), 0.45, 0.8, r_(), att=0.02, rel=0.15, vib=10, accent=0.5), T2, 0.7, -0.1, musB)
EV.append((TS, "MUSIC C: THE TURN baroque sting (harpsichord Dm arpeggio + cello + timp)"))
# minuet in D minor (3/4), 5 bars, lands on the reveal
TM0 = at_end("part") + 0.04; QM = (T_REVEAL - TM0) / 15; EM = QM / 2
BARS_M = [(50, [62, 65, 69], [62, 65, 69], [74, 77, 81, 77, 74, 69], [(38, 3)]),
          (48, [60, 64, 67], [60, 65, 69], [76, 79, 84, 79, 77, 81], [(36, 3)]),
          (46, [62, 65, 70], [62, 67, 70], [74, 77, 82, 77, 79, 82], [(34, 3)]),
          (45, [61, 64, 67], [61, 64, 67], [73, 76, 81, 79, 77, 76], [(33, 3)]),
          (50, [62, 65, 69], [61, 64, 69], [74, 69, 77, 74, 76, 73], [(38, 2), (33, 1)])]
gM = bus()
for bi, (bs, c2, c3, rh, cl) in enumerate(BARS_M):
    tb = TM0 + bi * 3 * QM
    M(harpsichord(m2f(bs), 0.8, r_(), QM * 0.9, four=0.35), tb, 0.3, -0.25, gM)
    for beat, ch in ((1, c2), (2, c3)):
        for i, m in enumerate(ch): M(harpsichord(m2f(m), 0.55, r_(), QM * 0.5), tb + beat * QM + 0.006 * i, 0.12, -0.2 + 0.1 * i, gM)
    for k, m in enumerate(rh): M(harpsichord(m2f(m), 0.7 if k % 2 == 0 else 0.55, r_(), EM * 0.85, four=0.25), tb + k * EM + (0.012 if k % 2 else 0), 0.22, 0.25, gM)
    tq = tb
    for m, nb in cl:
        M(cello(m2f(m), nb * QM * 0.95, 0.6, r_(), att=0.06, rel=0.15, vib=12, accent=0.3), tq, 0.45, -0.1, gM); tq += nb * QM
# the doctor's bow: harpsichord flourish (fast run up + mordent)
for i, m in enumerate([62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 81, 82]):
    M(harpsichord(m2f(m), 0.65, r_(), 0.06 if i < 14 else 0.4), T_BOW + i * 0.028, 0.16, 0.35, gM)
EV.append((T_BOW, "MUSIC: harpsichord flourish on the bow"))
musB += gM * env([(0, 0), (TM0 - 0.02, 0), (TM0, 1), (T_REVEAL + 0.05, 1), (T_REVEAL + 0.25, 0), (DUR, 0)])[None, :]
EV.append((TM0, "MUSIC C2: D-minor harpsichord minuet + cello (1704 Bologna)"))
# REVEAL: one candle. low harpsichord 'dong', string tremolo suspense (crescendo) -> stop-time for the PUS
gT = bus(); dT = T_PUS - T_REVEAL
M(harpsichord(m2f(33), 0.9, r_(), 1.2, four=0.5), T_REVEAL, 0.3, 0, gT)
for m, p in [(45, -0.2), (57, 0.1), (58, 0.3)]:
    M(cello(m2f(m), dT, 0.7, r_(), att=0.25, rel=0.03, vib=6, trem=13, swell=[(0, 0.35), (dT * 0.6, 0.6), (dT, 1.0), (dT + 1, 1)]), T_REVEAL, 0.45, p, gT)
musB += gT * env([(0, 0), (T_REVEAL - 0.02, 0), (T_REVEAL, 1), (T_PUS - 0.015, 1), (T_PUS, 0), (DUR, 0)])[None, :]
EV.append((T_REVEAL, "MUSIC C3: reveal suspense (string tremolo)"))
M(harpsichord(m2f(93), 0.8, r_(), 0.5), T_EUREKA, 0.22, 0.3, musB, "eureka harpsichord 'ding!'"); M(glock(m2f(93), 0.5, r_(), 0.8), T_EUREKA, 0.06, 0.3, musB)
# deadpan harpsichord cadence after the SPLAT: plink (A) ... plonk (Dm)
TC1, TC2 = T_SPLAT + 0.16, T_SPLAT + 0.46
for i, m in enumerate([45, 57, 61, 64, 69]): M(harpsichord(m2f(m), 0.75, r_(), 0.22, four=0.3), TC1 + 0.008 * i, 0.22, -0.2 + 0.1 * i, musB)
for i, m in enumerate([38, 50, 57, 62, 65]): M(harpsichord(m2f(m), 0.75, r_(), 0.5, four=0.3), TC2 + 0.008 * i, 0.22, -0.2 + 0.1 * i, musB)
M(ubass(m2f(45), 0.7, r_(), 0.3), TC1, 0.3, 0, musB); M(ubass(m2f(38), 0.8, r_(), 0.6), TC2, 0.35, 0, musB)
EV.append((TC1, "MUSIC: deadpan harpsichord cadence (plink... plonk)"))

# D) BUTTON: soft cabin lounge (vibes + pad in F), harpsichord "ta-dum" sting on 1088
gD = bus()
M(pad([m2f(m) for m in (53, 60, 64, 69)], T_BUTTON - T_CABIN2 - 0.1, 0.25, r_(), att=0.6, rel=0.3, warm=1200, detune=7), T_CABIN2, 0.3, 0, gD)
for i, m in enumerate([65, 69, 72, 76]): M(vibes(m2f(m), 0.4, r_(), 1.8, trem=4.0, trem_depth=0.3), T_CABIN2 + 0.1 + 0.04 * i, 0.08, -0.2 + 0.15 * i, gD)
for tq, m in [(at_end("flight") + 0.05, 81), (at_end("flight") + 0.3, 79)]: M(vibes(m2f(m), 0.4, r_(), 1.2, trem=4.0, trem_depth=0.3), tq, 0.09, 0.25, gD)
mus += gD * env([(0, 0), (T_CABIN2 - 0.05, 0), (T_CABIN2 + 0.2, 1), (T_BUTTON - 0.15, 1), (T_BUTTON, 0.2), (DUR, 0.2)])[None, :]
EV.append((T_CABIN2, "MUSIC D: soft cabin lounge (vibes + pad)"))
TB1 = T_BUTTON - 0.16
M(harpsichord(m2f(72), 0.8, r_(), 0.1), TB1, 0.24, 0.1); M(ubass(m2f(48), 0.7, r_(), 0.15), TB1, 0.35)
for i, m in enumerate([53, 60, 65, 69]): M(harpsichord(m2f(m), 0.8, r_(), 0.2, four=0.3), T_BUTTON + 0.006 * i, 0.22, -0.1 + 0.1 * i)
M(ubass(m2f(41), 0.85, r_(), 0.25), T_BUTTON, 0.4); M(glock(m2f(89), 0.5, r_(), 0.5), T_BUTTON, 0.06, 0.25)
EV.append((T_BUTTON, "MUSIC: button sting (harpsichord ta-dum + pizz + glock)"))

# ======================= HIT BUS (the big physical gags) =======================
H(widen(G.rubber_snap(r_()), r_(), 6, 0.4), T_SNAP - 0.004, 0.75, 0, "tunnel mouth SNAPS open (big rubbery SNAP)")
H(big_pop(r_()), T_PEAK, 1.25, 0, "THE PEAK: hard cut, HUGE cartoon ear POP! (cork)")
H(G.bubble_wrap(r_()), T_PEAK + 0.02, 0.45, 0.15, "bubble-wrap snaps on the POP")
H(G.splat(r_()), T_SPLAT, 0.6, 0.05, "SPLAT on the book")
hit = hit + 0.2 * convolve_st(hit, make_ir(0.7, 66, hf=1.2, early=[(0.015, 0.3, -0.5), (0.03, 0.25, 0.5)]))
hc = 0.35 * np.abs(hit).max(); hit = hc * np.tanh(hit / hc)

# ======================= SFX: shot 1 (cabin hook) =======================
S(G.airline_chime(r_()), T_CHIME, 0.22, -0.2, "seat-belt chime 'bing-bong'")
S(G.eek(r_(), 0.32, 640), T_WINCE + 0.03, 0.12, 0.2, "BEAN's wince: muffled 'eek' + ear whine")
d_wh = F(30) - T_WINCE; t = tt(d_wh)
P(press, fades(np.sin(TAU * 4400 * t) * np.sin(np.pi * t / d_wh) ** 1.5 * 0.02, 0.05, 0.05), T_WINCE)
S(woodblock(r_(), 1800, 0.5, 0.08), T_SHIFTY - 0.03, 0.22, -0.3, "shifty eyes (tik-tok woodblock)"); S(woodblock(r_(), 1400, 0.5, 0.08), T_SHIFTY + 0.06, 0.2, 0.3)
S(G.whoosh(0.36, r_(), 0.3, 600, 4500, tail=0.06, air=0.35), T_XRAY - 0.3, 0.3, 0.2, "x-ray cutaway opens (whoosh + glass ding)")
S(ding(r_(), m2f(96), 1.0, 1.4), T_XRAY, 0.1, 0.2); S(G.clink(r_(), 4200, 0.2), T_XRAY + 0.005, 0.1, 0.2)
for i, tq in enumerate(np.linspace(T_TUN0, T_TUN1 - 0.1, 7)):
    f0 = 2200 * 0.86 ** i; S(blip(f0, f0 * 0.95, 0.07, 0.3, harm=0.15), tq, 0.2, 0.2 - 0.05 * i, "dotted tunnel traces ear -> throat (blips descending)" if i == 0 else None)
S(G.whoosh(T_DIVE1 - T_DIVE0 + 0.3, r_(), 1.15, 200, 3800, width=0.9, tail=0.25, air=0.35), T_DIVE0, 0.45, 0, "dive whoosh into the cutaway")
S(blip(1400, 240, 0.7, 0.07, harm=0.3), T_DIVE0 + 0.1, 0.4)

# ======================= SFX: shot 2 (inside the ear; muffled bus) =======================
for i, tq in enumerate(np.linspace(T_MAP0, T_THROAT - 0.12, 5)):
    SE(blip(1500 - 120 * i, 1450 - 120 * i, 0.06, 0.3, harm=0.2), tq, 0.18, -0.4, "YOU ARE HERE route traces (map blips)" if i == 0 else None)
SE(ding(r_(), m2f(88), 1.0, 1.4), T_THROAT, 0.14, -0.4, "'ding' on THROAT")
SE(squeak(r_(), 900, 620, 0.3, 0.6, wob=38), T_SQUEEZE - 0.05, 0.3, 0.4, "tunnel mouth squeezes (rubber squeak) + guard grunt")
SE(G.grunt(r_(), 110, 0.32), T_SQUEEZE, 0.14, 0.45)
SE(woodblock(r_(), 640, 0.9, 0.12), T_SIGN, 0.4, 0.35, "sign flips CLOSED (wooden clack)"); SE(woodblock(r_(), 610, 0.6, 0.1), T_SIGN + 0.09, 0.2, 0.35)
SE(G.whirr(T_ALT1 - T_ALT0, r_()), T_ALT0, 0.06, 0.05, "altimeter winds up (rising whirr + counter ticks)")
tq, i = T_ALT0 + 0.05, 0
while tq < T_ALT1 - 0.1:
    u = (tq - T_ALT0) / (T_ALT1 - T_ALT0); SE(tick(r_(), 3400 if i % 2 else 2900, 0.0015, 1.0), tq, 0.07, 0.05); tq += 1 / (5 + 11 * u); i += 1
SE(G.creak(0.7, r_(), 40, 85, G.TIMBER, rough=0.2, scale=1.3), T_TILT - 0.05, 0.3, -0.3, "room tilts (timber creak, picture frames squeak)")
SE(squeak(r_(), 1300, 1150, 0.25, 0.3, wob=25), T_TILT + 0.25, 0.08, 0.4); SE(squeak(r_(), 1200, 1350, 0.22, 0.3, wob=25), T_TILT + 0.55, 0.06, -0.4)
for i, (tq, b, p) in enumerate([(T_BYE0, 760, -0.4), (F(331), 880, 0.3), (F(341), 700, -0.1), (F(350), 960, 0.5)]):
    SE(G.bye(r_(), b, 0.3), tq, 0.09, p, "outside molecules float away ('bye!' chirps, thin wind whistle)" if i == 0 else None)
d_ww = T_BYE1 - T_BYE0 + 0.6; t = tt(d_ww); nz = colored(len(t), r_(), 0.5)
ww = shape(nz, lambda T, Fq: np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / (1700 * (1 + 0.15 * np.sin(TAU * 0.7 * T[None, :])))) / 0.08) ** 2), 2048, 256)
SE(fades(ww / (np.abs(ww).max() + 1e-9) * np.sin(np.pi * t / d_ww) ** 1.5, 0.05, 0.1), T_BYE0 - 0.2, 0.07, 0.3)
for i, tq in enumerate([T_PLANT - 0.02, T_PLANT + 0.13, F(411)]):
    SE(thump(r_(), 170, 60, 1.0, 0.3, 0.05), tq, 0.35, -0.2 + 0.2 * i, "crowd plants itself (thump thump)" if i == 0 else None)
SE(flap(r_(), 0.14, 0.9, 400, 4000), T_PROTEST, 0.45, 0.2, "protest sign pops up (cardboard flap)"); SE(bloop(400, 800, 0.1, 0.4, 0.03), T_PROTEST, 0.15, 0.2)
SE(G.balloon_stretch(T_BOING - T_STRETCH, r_()), T_STRETCH, 0.22, 0, "eardrum STRETCHES (rubber balloon creak, rising)")
SE(G.boing(r_(), 150, 1.0), T_BOING - 0.01, 0.45, 0, "BOING! on 'balloon'")
SE(G.giant_yawn(r_(), 1.5), T_YAWN - 0.05, 0.19, 0.3, "giant YAWN rumbles up the tunnel + the guard's yawn")
SE(lp(yawn(r_(), 0.75, 0.45, 1.05), 1800), T_YAWN + 0.12, 0.08, 0.45)
SE(G.gulp(r_(), 1.3), T_GULP, 0.26, 0, "GULP (deep cartoon swallow), room bounces"); SE(thump(r_(), 90, 40, 1.0, 0.4, 0.12), T_GULP + 0.05, 0.16, 0)
SE(slide_whistle(r_(), [(0, 320), (0.06, 330), (0.5, 1500), (0.58, 1650), (0.62, 1600)], 0.65), T_SNAP + 0.08, 0.11, 0.3, "slide-whistle up after the SNAP")
SE(G.whoosh(T_PEAK - T_RUSH + 0.1, r_(), T_PEAK - T_RUSH - 0.1, 300, 3200, width=1.0, tail=0.3, air=0.35), T_RUSH, 0.35, -0.1, "air RUSHES (wind whoosh) + 'WHEEE!' voices")
for i, (tq, b, p) in enumerate([(F(616), 560, -0.5), (F(624), 650, 0.4), (F(633), 520, -0.2), (F(641), 700, 0.55)]):
    SE(G.wheee(r_(), b, 0.7), tq, 0.08, p)
d_sl = T_PEAK - T_SLIDE + 0.05; t = tt(d_sl)
wb = G.water_bed(d_sl, r_(), 1.0, 3.0) * (t / d_sl)[None, :] ** 1.3
ws = G.whoosh(d_sl, r_(), d_sl - 0.05, 400, 5000, width=0.9, tail=0.2, air=0.5)
SE(fades(wb * 0.25 + st(ws) * 0.5, 0.05, 0.003), T_SLIDE, 0.5, 0, "water-slide splash-whoosh on the camera ride")
# pressure whine (faint) through the bulge, cut by the POP
d_pw = T_PEAK - F(444); t = tt(d_pw)
P(press, fades(np.sin(phase(3000 + 600 * t / d_pw)) * (t / d_pw) ** 1.5 * 0.012, 0.3, 0.004), F(444))

# ======================= SFX: shot 3 PEAK + shot 4 =======================
t = tt(0.8)
S(fades((np.sin(TAU * 2637 * t) + 0.4 * np.sin(TAU * 3951 * t + 1)) * np.exp(-t / 0.3) * 0.5 * (1 - np.exp(-t / 0.04)), 0.01, 0.1), T_PEAK + 0.1, 0.07, 0.1, "tiny relieved ringing")
rw = G.whoosh(0.4, r_(), 0.1, 3000, 500, width=0.8, tail=0.2, air=0.2)[::-1].copy()
S(fades(rw, 0.05, 0.01), T_DISS - 0.1, 0.22, 0, "dissolve back (soft reverse whoosh)")
S(tick(r_(), 3800, 0.002, 1.0), T_LEVEL, 0.25, 0.3, "spirit level 'tick'"); S(G.clink(r_(), 3000, 0.1), T_LEVEL + 0.01, 0.06, 0.3)
S(G.whoosh(F(742) - T_PORT1 + 0.1, r_(), 0.95, 250, 3000, width=0.9, tail=0.3, air=0.3), T_PORT1, 0.35, 0, "portal whoosh into the tunnel")

# ======================= SFX: shot 5 BOLOGNA (stone-room bus) =======================
for i, (tq, f, g, p) in enumerate([(T_BOL + 0.1, 293.7, 1.0, -0.6), (T_BOL + 1.35, 246.9, 0.8, 0.6), (T_BOL + 2.9, 293.7, 0.7, -0.6)]):
    SB(lp(church_bell(f, r_(), 4.0), 2600), tq, 0.045 * g, p, "distant evening church bells" if i == 0 else None)
SB(G.honk(r_(), 430, 0.26), T_PINCH, 0.3, -0.15, "nose pinch (rubber honk)")
SB(squeak(r_(), 500, 1500, 0.4, 0.5, wob=30), T_BLOW - 0.05, 0.3, -0.15, "the BLOW: cheeks inflate (balloon squeak)")
SB(bloop(250, 900, 0.18, 0.7, 0.05), T_WIG, 0.4, -0.1, "WIG pops up (pop + powder puff)"); SB(G.powder_puff(r_()), T_WIG + 0.02, 0.3, -0.1)
SB(G.flump(r_()), T_FLOP, 0.35, -0.1, "wig flops back on (soft flump)")
SB(ding(r_(), m2f(100), 1.0, 1.2), T_GLINT, 0.08, 0.1, "date stone glint (ding) + paper note flutters in")
for i in range(5): SB(page(r_(), 0.5), T_GLINT + 0.05 + i * 0.09, 0.14, 0.15 - 0.05 * i)
for i, tq in enumerate([T_REVEAL, T_REVEAL + 0.17, T_REVEAL + 0.33, T_REVEAL + 0.52]):
    SB(G.snuff(r_(), 0.28), tq, 0.2, [-0.6, 0.6, -0.3, 0.35][i], "candles snuffed (fff fff)" if i == 0 else None)
SB(G.honk(r_(), 370, 0.3), T_PINCH2, 0.28, 0.15, "patient's nose pinched (honk) + puffs up (balloon squeak)")
SB(squeak(r_(), 450, 1300, 0.3, 0.5, wob=28), T_PUFF2, 0.28, 0.15)
SB(G.splort(r_()), T_PUS, 0.6, 0.15, "the PUS: comic wet SPLORT! + whoosh over the ducking doctor")
SB(G.whoosh(T_SPLAT - T_PUS + 0.05, r_(), T_SPLAT - T_PUS - 0.05, 600, 3500, width=0.7, tail=0.08, air=0.3), T_PUS + 0.02, 0.3, -0.2)
SB(G.whoosh(F(1036) - T_PORT2 + 0.1, r_(), 0.75, 250, 3500, width=0.9, tail=0.3, air=0.3), T_PORT2, 0.35, 0, "portal whoosh down into the splat")

# ======================= SFX: shot 6 BUTTON (cabin) =======================
S(G.airline_chime(r_(), 1174.7, 932.3), T_CABIN2 + 0.05, 0.12, -0.2, "soft cabin chime")
S(G.trolley(T_ATT1 - T_ATT0 + 0.3, r_()), T_ATT0, 0.1, 0.35, "trolley rattle under the attendant's line")
S(G.gulp(r_(), 0.55), T_LOOK, 0.16, -0.1, "BEAN looks down (tiny gulp)")
S(G.scrape(r_(), 0.38), T_SLIDEAWAY, 0.22, -0.1, "pudding cup slid away (small scrape)")

# ======================= AMBIENCE =======================
ec = G.engine(DUR, r_(), 0.0)
eng_climb = G.engine(F(160), r_(), 0.05, [(0, 0.8), (F(118), 1.15), (F(160), 1.15)])
c1 = bus(); place(c1, eng_climb, 0.0)
amb += c1 * env([(0, 1), (F(108), 1), (F(130), 0), (DUR, 0)])[None, :]
amb += ec * env([(0, 0), (T_PEAK - 0.004, 0), (T_PEAK, 1.1), (F(678), 1.1), (F(686), 0), (T_PORT2 + 0.3, 0), (F(1028), 0.9), (DUR, 0.9)])[None, :]
EV.append((0.0, "AMB: cabin engine drone rising (the climb)"))
hb = bus(); place(hb, st(G.heartbeat(F(735) - T_EARAMB, r_())), T_EARAMB)
tone = st(lp(colored(N, r_(), 1.6), 500)) * 0.25
ambE += (hb * 1.0 + tone) * env([(0, 0), (T_EARAMB - 0.2, 0), (F(140), 1), (T_PEAK - 0.004, 1), (T_PEAK, 0), (F(680), 0), (F(688), 0.8), (F(712), 0.8), (F(728), 0), (DUR, 0)])[None, :]
EV.append((T_EARAMB, "AMB: muffled heartbeat + cosy ear room tone"))
cb = bus(); place(cb, G.candle_bed(F(1030) - F(712), r_()), F(712))
cb += st(bp(colored(N, r_(), 1.0), 80, 2000)) * 0.12
ambB = cb * env([(0, 0), (F(712), 0), (F(730), 1), (T_REVEAL, 1), (T_REVEAL + 0.6, 0.55), (F(1012), 0.55), (F(1028), 0), (DUR, 0)])[None, :]
EV.append((T_BOL, "AMB: candle crackle + stone room (1704 Bologna)"))

# ======================= ROOMS, MUFFLE, CUT =======================
IR_EAR = make_ir(0.55, 11, hf=1.3)
IR_BOL = make_ir(1.7, 12, hf=1.1, early=[(0.019, 0.35, -0.6), (0.031, 0.3, 0.6), (0.047, 0.2, -0.2)])
IR_CAB = make_ir(0.35, 13, hf=1.6)
IR_MUS = make_ir(1.0, 41, hf=1.3)
mus = mus + 0.13 * convolve_st(mus, IR_MUS)
musB = musB + 0.24 * convolve_st(musB, IR_BOL)
sfx = sfx + 0.1 * convolve_st(sfx, IR_CAB)
sfxE = sfxE + 0.16 * convolve_st(sfxE, IR_EAR)
sfxB = sfxB + 0.25 * convolve_st(sfxB, IR_BOL)
ambE = ambE + 0.15 * convolve_st(ambE, IR_EAR)
ambB = ambB + 0.2 * convolve_st(ambB, IR_BOL)

# muffled hearing: cutoff (Hz) per time; 1e5 = fully clear. Log-interpolated, STFT-applied (smooth, click-free)
FC = [(0, 1e5), (8.9, 1e5), (10.3, 8000), (12.0, 4500), (14.7, 2400), (T_BOING, 1150), (T_SNAP - 0.03, 1050), (T_SNAP + 0.15, 1500),
      (T_PEAK - 0.05, 3300), (T_PEAK - 0.006, 3400), (T_PEAK + 0.004, 1e5), (DUR + 1, 1e5)]
def muffle(x, mult=1.0):
    lf = lambda T: np.exp(np.interp(T, [p[0] for p in FC], [np.log(min(1e5, p[1] * mult)) for p in FC]))
    def gain(T, Fq):
        fc = lf(T)[None, :]; a = np.clip(np.log(1e5 / fc) / np.log(1e5 / 1050), 0, 1)
        g = (1 + (Fq[:, None] / fc) ** 6) ** -0.5
        return g * (1 + (10 ** (3.5 * a / 20) - 1) * np.exp(-0.5 * (np.log2(np.maximum(Fq[:, None], 20) / 220) / 0.8) ** 2))
    return np.stack([shape(x[c], gain, 2048, 256) for c in range(2)])
EV.append((8.9, "MUFFLE: hearing closes from the climb (LPF to ~1.1 kHz at the bulge), opens a little on the rush"))
EV.append((T_PEAK, "MUFFLE: snaps fully clear on the POP"))
cutE = env([(0, 1), (T_PEAK - 0.006, 1), (T_PEAK, 0), (F(684), 0), (F(686), 1), (DUR, 1)])  # the ONE hard cut
mus = muffle(mus) * cutE[None, :]
sfxE = muffle(sfxE, 2.3) * cutE[None, :]
ambE = muffle(ambE) * cutE[None, :]
music = fades(mus + musB, 0.002, 0.3)
sfx_all = sfx + sfxE + sfxB + press
amb_all = amb + ambE + ambB

# ======================= MIX =======================
vx, _ = read_wav(os.path.join(ROOT, "voice", "voice.wav"))
v = np.zeros((2, N)); vv = fades(st(vx)[:, :N], 0.002, 0.02); v[:, :vv.shape[1]] = vv
duck = np.zeros(N)
for w in words: duck[max(0, ns(w["s"] - 0.08)):ns(w["e"] + 0.12)] = 1
duck = ndimage.uniform_filter1d(ndimage.maximum_filter1d(duck, ns(0.25)), ns(0.15))
def to_lufs(x, target): l = integrated(x); return x * 10 ** ((target - l) / 20) if np.isfinite(l) else x
V_T = -16.0; MUS_T = float(os.environ.get("MUS_T", -19.0)); SFX_T = float(os.environ.get("SFX_T", -22.5))
HIT_T = float(os.environ.get("HIT_T", -9.0)); AMB_T = float(os.environ.get("AMB_T", -30.0))
v = to_lufs(v, V_T); v = limiter(v, -9.0, 0.003, 0.08, 0.003); v = to_lufs(v, V_T)
m = to_lufs(music, MUS_T) * 10 ** ((-7.0 * duck) / 20)
s = to_lufs(sfx_all, SFX_T) * 10 ** ((-2.5 * duck) / 20)
a = to_lufs(amb_all, AMB_T) * 10 ** ((-1.5 * duck) / 20)
hm = hit * 10 ** ((HIT_T - float(momentary(hit, 0.05).max())) / 20) * 10 ** ((-4.0 * duck) / 20)
raw = hp(v + m + s + hm + a, 25)
def limit(x): return limiter(x, -1.35, 0.003, 0.05, 0.002)
gain = 0.0
for _ in range(12):
    mix = limit(raw * 10 ** (gain / 20)); l = integrated(mix); gain += -15.0 - l
    if abs(l + 15.0) < 0.02: break
mix = fades(mix, 0.002, 0.15)
assert mix.shape[1] == N
write_wav(os.path.join(HERE, "mix.wav"), mix)
stems = [("voice", v), ("music", m), ("sfx", s), ("hit", hm), ("amb", a)]
for nm, x in stems: write_wav(os.path.join(HERE, f"stem_{nm}.wav"), fades(x * 10 ** (gain / 20), 0.002, 0.15), 24)
print("mix LUFS", round(integrated(mix), 2), "TP", round(true_peak(mix), 2), "len", mix.shape[1], round(mix.shape[1] / SR, 4), "gain", round(gain, 2))
pre = raw * 10 ** (gain / 20); e1 = ndimage.maximum_filter1d(np.abs(mix).max(0), ns(0.01)); e0 = ndimage.maximum_filter1d(np.abs(pre).max(0), ns(0.01))
gr_ = 20 * np.log10((e1 + 1e-9) / (e0 + 1e-9)); gr_[e0 < 0.05] = 0; gr_[-ns(0.2):] = 0; k = int(np.argmin(gr_)); print("max limiter GR dB", round(float(gr_[k]), 2), "at", round(k / SR, 2))
for nm, x in stems:
    mm = momentary(x * 10 ** (gain / 20), 0.1); print(nm, "max momentary", round(float(np.max(mm)), 1), "integrated", round(integrated(x * 10 ** (gain / 20)), 1))
for t_, nm in sorted(EV): print(f"{t_:6.2f}  f{t_ * FPS:6.1f}  {nm}")
