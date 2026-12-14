// GENERATED from /home/user/itch-short/voice/words.json (54 words, last word "facts." ends 23.11 s = frame 693; voice.wav 23.28 s,
// the 0.8 s pause is already in it before "Now the weird part" (brain. ends 391 -> Now 445). Do not edit by hand (regenerate: src/videos/itch/genwords.py).
// WORDS feeds the captions (common/Captions.tsx: the words AS SPOKEN; Itch.tsx CAP_WORDS snaps the cut / switch words + trims hangs at caption-Y
// changes); W = word start times in SECONDS, keyed by the lower-cased ASCII-folded word (punctuation + apostrophes dropped: "cant"); repeats get a
// numeric suffix in order (you2, ...). WF = the same cues as FRAMES (round(s*30)), WE = word ENDS (s), WEF = word END frames.
// Repeats: scratch2, scratch3, feel2, just2, scratch4, the2, no2, your2, brain2, the3, itch2, up2, weird2
export const WORDS: { w: string; s: number; e: number }[] = [{"w": "You're", "s": 0.0, "e": 0.255}, {"w": "about", "s": 0.279, "e": 0.476}, {"w": "to", "s": 0.511, "e": 0.557}, {"w": "feel", "s": 0.615, "e": 0.801}, {"w": "itchy.", "s": 0.882, "e": 1.382}, {"w": "Just", "s": 1.672, "e": 1.869}, {"w": "watch.", "s": 1.927, "e": 2.368}, {"w": "Scratch,", "s": 3.007, "e": 3.553}, {"w": "scratch,", "s": 3.715, "e": 4.191}, {"w": "scratch.", "s": 4.331, "e": 4.899}, {"w": "Feel", "s": 5.642, "e": 5.851}, {"w": "it", "s": 5.898, "e": 5.956}, {"w": "yet?", "s": 5.991, "e": 6.293}, {"w": "Itching", "s": 6.931, "e": 7.326}, {"w": "is", "s": 7.396, "e": 7.5}, {"w": "contagious,", "s": 7.558, "e": 8.208}, {"w": "like", "s": 8.243, "e": 8.429}, {"w": "yawning.", "s": 8.499, "e": 9.044}, {"w": "Just", "s": 9.683, "e": 9.857}, {"w": "seeing", "s": 9.892, "e": 10.147}, {"w": "someone", "s": 10.205, "e": 10.53}, {"w": "scratch", "s": 10.588, "e": 10.971}, {"w": "lights", "s": 11.041, "e": 11.296}, {"w": "up", "s": 11.343, "e": 11.436}, {"w": "the", "s": 11.482, "e": 11.552}, {"w": "itch", "s": 11.622, "e": 11.854}, {"w": "parts", "s": 12.04, "e": 12.307}, {"w": "of", "s": 12.341, "e": 12.388}, {"w": "your", "s": 12.434, "e": 12.539}, {"w": "brain.", "s": 12.585, "e": 13.026}, {"w": "Now", "s": 14.836, "e": 14.999}, {"w": "the", "s": 15.057, "e": 15.127}, {"w": "weird", "s": 15.173, "e": 15.394}, {"w": "part.", "s": 15.429, "e": 15.788}, {"w": "There's", "s": 16.079, "e": 16.323}, {"w": "no", "s": 16.369, "e": 16.45}, {"w": "bug.", "s": 16.52, "e": 16.903000000000002}, {"w": "No", "s": 17.066, "e": 17.193}, {"w": "rash.", "s": 17.263, "e": 17.681}, {"w": "Nothing", "s": 18.029, "e": 18.284000000000002}, {"w": "touched", "s": 18.331, "e": 18.598}, {"w": "you.", "s": 18.633, "e": 18.934}, {"w": "Your", "s": 19.573, "e": 19.736}, {"w": "brain", "s": 19.794, "e": 20.061}, {"w": "made", "s": 20.119, "e": 20.304000000000002}, {"w": "the", "s": 20.328, "e": 20.397000000000002}, {"w": "itch", "s": 20.455000000000002, "e": 20.641000000000002}, {"w": "up.", "s": 20.699, "e": 20.931}, {"w": "Follow", "s": 21.28, "e": 21.57}, {"w": "for", "s": 21.616, "e": 21.721}, {"w": "more", "s": 21.779, "e": 21.953}, {"w": "weird", "s": 22.011, "e": 22.267}, {"w": "body", "s": 22.325, "e": 22.580000000000002}, {"w": "facts.", "s": 22.638, "e": 23.114}];
/** word start times (s) */
export const W = {
  youre: 0.0, about: 0.279, to: 0.511, feel: 0.615, itchy: 0.882, just: 1.672, watch: 1.927, scratch: 3.007, scratch2: 3.715,
  scratch3: 4.331, feel2: 5.642, it: 5.898, yet: 5.991, itching: 6.931, is: 7.396, contagious: 7.558, like: 8.243, yawning: 8.499,
  just2: 9.683, seeing: 9.892, someone: 10.205, scratch4: 10.588, lights: 11.041, up: 11.343, the: 11.482, itch: 11.622, parts: 12.04,
  of: 12.341, your: 12.434, brain: 12.585, now: 14.836, the2: 15.057, weird: 15.173, part: 15.429, theres: 16.079, no: 16.369, bug: 16.52,
  no2: 17.066, rash: 17.263, nothing: 18.029, touched: 18.331, you: 18.633, your2: 19.573, brain2: 19.794, made: 20.119, the3: 20.328,
  itch2: 20.455000000000002, up2: 20.699, follow: 21.28, for: 21.616, more: 21.779, weird2: 22.011, body: 22.325, facts: 22.638,
} as const;
export type WordKey = keyof typeof W;
/** word start FRAMES (30 fps) */
export const WF = {
  youre: 0, about: 8, to: 15, feel: 18, itchy: 26, just: 50, watch: 58, scratch: 90, scratch2: 111, scratch3: 130, feel2: 169, it: 177,
  yet: 180, itching: 208, is: 222, contagious: 227, like: 247, yawning: 255, just2: 290, seeing: 297, someone: 306, scratch4: 318,
  lights: 331, up: 340, the: 344, itch: 349, parts: 361, of: 370, your: 373, brain: 378, now: 445, the2: 452, weird: 455, part: 463,
  theres: 482, no: 491, bug: 496, no2: 512, rash: 518, nothing: 541, touched: 550, you: 559, your2: 587, brain2: 594, made: 604, the3: 610,
  itch2: 614, up2: 621, follow: 638, for: 648, more: 653, weird2: 660, body: 670, facts: 679,
} as const;
/** word end times (s) */
export const WE = {
  youre: 0.255, about: 0.476, to: 0.557, feel: 0.801, itchy: 1.382, just: 1.869, watch: 2.368, scratch: 3.553, scratch2: 4.191,
  scratch3: 4.899, feel2: 5.851, it: 5.956, yet: 6.293, itching: 7.326, is: 7.5, contagious: 8.208, like: 8.429, yawning: 9.044,
  just2: 9.857, seeing: 10.147, someone: 10.53, scratch4: 10.971, lights: 11.296, up: 11.436, the: 11.552, itch: 11.854, parts: 12.307,
  of: 12.388, your: 12.539, brain: 13.026, now: 14.999, the2: 15.127, weird: 15.394, part: 15.788, theres: 16.323, no: 16.45,
  bug: 16.903000000000002, no2: 17.193, rash: 17.681, nothing: 18.284000000000002, touched: 18.598, you: 18.934, your2: 19.736,
  brain2: 20.061, made: 20.304000000000002, the3: 20.397000000000002, itch2: 20.641000000000002, up2: 20.931, follow: 21.57, for: 21.721,
  more: 21.953, weird2: 22.267, body: 22.580000000000002, facts: 23.114,
} as const;
/** word END frames */
export const WEF = {
  youre: 8, about: 14, to: 17, feel: 24, itchy: 41, just: 56, watch: 71, scratch: 107, scratch2: 126, scratch3: 147, feel2: 176, it: 179,
  yet: 189, itching: 220, is: 225, contagious: 246, like: 253, yawning: 271, just2: 296, seeing: 304, someone: 316, scratch4: 329,
  lights: 339, up: 343, the: 347, itch: 356, parts: 369, of: 372, your: 376, brain: 391, now: 450, the2: 454, weird: 462, part: 474,
  theres: 490, no: 494, bug: 507, no2: 516, rash: 530, nothing: 549, touched: 558, you: 568, your2: 592, brain2: 602, made: 609, the3: 612,
  itch2: 619, up2: 628, follow: 647, for: 652, more: 659, weird2: 668, body: 677, facts: 693,
} as const;
