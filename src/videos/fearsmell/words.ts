// GENERATED from /home/user/fearsmell-short/voice/words.json (56 words, last word "facts." ends 23.31 s = frame 699; voice.wav 23.51 s,
// the 0.8 s pause is already in it before "Now the weird part" (it. ends 240 -> Now 283). Do not edit by hand (regenerate: python3 src/videos/fearsmell/genwords.py src/videos/fearsmell/words.ts).
// WORDS feeds the captions (common/Captions.tsx: the words AS SPOKEN; Fearsmell.tsx CAP_WORDS snaps the cut / switch words + trims hangs at caption-Y
// changes); W = word start times in SECONDS, keyed by the lower-cased ASCII-folded word (punctuation + apostrophes dropped: "cant"); repeats get a
// numeric suffix in order (you2, ...). WF = the same cues as FRAMES (round(s*30)), WE = word ENDS (s), WEF = word END frames.
// Repeats: fear2, sweat2, the2, fear3, weird2
export const WORDS: { w: string; s: number; e: number }[] = [{"w": "You", "s": 0.0, "e": 0.139}, {"w": "can", "s": 0.174, "e": 0.279}, {"w": "smell", "s": 0.313, "e": 0.522}, {"w": "fear.", "s": 0.58, "e": 0.975}, {"w": "Literally.", "s": 1.521, "e": 2.136}, {"w": "Scientists", "s": 2.775, "e": 3.274}, {"w": "collected", "s": 3.32, "e": 3.715}, {"w": "armpit", "s": 3.773, "e": 4.11}, {"w": "sweat", "s": 4.168, "e": 4.389}, {"w": "from", "s": 4.412, "e": 4.516}, {"w": "people", "s": 4.574, "e": 4.841}, {"w": "watching", "s": 4.876, "e": 5.166}, {"w": "scary", "s": 5.224, "e": 5.515}, {"w": "movies.", "s": 5.573, "e": 6.06}, {"w": "Then", "s": 6.699, "e": 6.885}, {"w": "strangers", "s": 6.943, "e": 7.396}, {"w": "sniffed", "s": 7.442, "e": 7.744}, {"w": "it.", "s": 7.779, "e": 7.988}, {"w": "Now", "s": 9.426, "e": 9.566}, {"w": "the", "s": 9.624, "e": 9.693}, {"w": "weird", "s": 9.728, "e": 9.937}, {"w": "part.", "s": 9.972, "e": 10.32}, {"w": "Just", "s": 11.063, "e": 11.237}, {"w": "smelling", "s": 11.284, "e": 11.632}, {"w": "fear", "s": 11.702, "e": 11.922}, {"w": "sweat", "s": 11.98, "e": 12.224}, {"w": "made", "s": 12.271, "e": 12.41}, {"w": "the", "s": 12.433, "e": 12.503}, {"w": "sniffers", "s": 12.549, "e": 12.956}, {"w": "make", "s": 13.002, "e": 13.153}, {"w": "a", "s": 13.176, "e": 13.211}, {"w": "scared", "s": 13.257, "e": 13.536}, {"w": "face", "s": 13.583, "e": 13.815}, {"w": "too.", "s": 13.85, "e": 14.233}, {"w": "Their", "s": 14.871, "e": 15.092}, {"w": "eyes", "s": 15.15, "e": 15.359}, {"w": "went", "s": 15.417, "e": 15.579}, {"w": "wide...", "s": 15.637, "e": 16.16}, {"w": "and", "s": 16.45, "e": 16.589}, {"w": "they", "s": 16.624, "e": 16.729}, {"w": "had", "s": 16.787, "e": 16.915}, {"w": "no", "s": 16.984, "e": 17.1}, {"w": "idea", "s": 17.158, "e": 17.402}, {"w": "why.", "s": 17.46, "e": 17.855}, {"w": "Fear", "s": 18.401, "e": 18.633}, {"w": "is", "s": 18.679, "e": 18.761}, {"w": "contagious...", "s": 18.819, "e": 19.573}, {"w": "through", "s": 19.864, "e": 20.096}, {"w": "your", "s": 20.131, "e": 20.223}, {"w": "nose.", "s": 20.281, "e": 20.723}, {"w": "Follow", "s": 21.466, "e": 21.768}, {"w": "for", "s": 21.826, "e": 21.942}, {"w": "more", "s": 22.0, "e": 22.209}, {"w": "weird", "s": 22.267, "e": 22.522}, {"w": "body", "s": 22.569, "e": 22.778}, {"w": "facts.", "s": 22.836, "e": 23.312}];
/** word start times (s) */
export const W = {
  you: 0.0, can: 0.174, smell: 0.313, fear: 0.58, literally: 1.521, scientists: 2.775, collected: 3.32, armpit: 3.773, sweat: 4.168,
  from: 4.412, people: 4.574, watching: 4.876, scary: 5.224, movies: 5.573, then: 6.699, strangers: 6.943, sniffed: 7.442, it: 7.779,
  now: 9.426, the: 9.624, weird: 9.728, part: 9.972, just: 11.063, smelling: 11.284, fear2: 11.702, sweat2: 11.98, made: 12.271,
  the2: 12.433, sniffers: 12.549, make: 13.002, a: 13.176, scared: 13.257, face: 13.583, too: 13.85, their: 14.871, eyes: 15.15,
  went: 15.417, wide: 15.637, and: 16.45, they: 16.624, had: 16.787, no: 16.984, idea: 17.158, why: 17.46, fear3: 18.401, is: 18.679,
  contagious: 18.819, through: 19.864, your: 20.131, nose: 20.281, follow: 21.466, for: 21.826, more: 22.0, weird2: 22.267, body: 22.569,
  facts: 22.836,
} as const;
export type WordKey = keyof typeof W;
/** word start FRAMES (30 fps) */
export const WF = {
  you: 0, can: 5, smell: 9, fear: 17, literally: 46, scientists: 83, collected: 100, armpit: 113, sweat: 125, from: 132, people: 137,
  watching: 146, scary: 157, movies: 167, then: 201, strangers: 208, sniffed: 223, it: 233, now: 283, the: 289, weird: 292, part: 299,
  just: 332, smelling: 339, fear2: 351, sweat2: 359, made: 368, the2: 373, sniffers: 376, make: 390, a: 395, scared: 398, face: 407,
  too: 416, their: 446, eyes: 454, went: 463, wide: 469, and: 494, they: 499, had: 504, no: 510, idea: 515, why: 524, fear3: 552, is: 560,
  contagious: 565, through: 596, your: 604, nose: 608, follow: 644, for: 655, more: 660, weird2: 668, body: 677, facts: 685,
} as const;
/** word end times (s) */
export const WE = {
  you: 0.139, can: 0.279, smell: 0.522, fear: 0.975, literally: 2.136, scientists: 3.274, collected: 3.715, armpit: 4.11, sweat: 4.389,
  from: 4.516, people: 4.841, watching: 5.166, scary: 5.515, movies: 6.06, then: 6.885, strangers: 7.396, sniffed: 7.744, it: 7.988,
  now: 9.566, the: 9.693, weird: 9.937, part: 10.32, just: 11.237, smelling: 11.632, fear2: 11.922, sweat2: 12.224, made: 12.41,
  the2: 12.503, sniffers: 12.956, make: 13.153, a: 13.211, scared: 13.536, face: 13.815, too: 14.233, their: 15.092, eyes: 15.359,
  went: 15.579, wide: 16.16, and: 16.589, they: 16.729, had: 16.915, no: 17.1, idea: 17.402, why: 17.855, fear3: 18.633, is: 18.761,
  contagious: 19.573, through: 20.096, your: 20.223, nose: 20.723, follow: 21.768, for: 21.942, more: 22.209, weird2: 22.522, body: 22.778,
  facts: 23.312,
} as const;
/** word END frames */
export const WEF = {
  you: 4, can: 8, smell: 16, fear: 29, literally: 64, scientists: 98, collected: 111, armpit: 123, sweat: 132, from: 135, people: 145,
  watching: 155, scary: 165, movies: 182, then: 207, strangers: 222, sniffed: 232, it: 240, now: 287, the: 291, weird: 298, part: 310,
  just: 337, smelling: 349, fear2: 358, sweat2: 367, made: 372, the2: 375, sniffers: 389, make: 395, a: 396, scared: 406, face: 414,
  too: 427, their: 453, eyes: 461, went: 467, wide: 485, and: 498, they: 502, had: 507, no: 513, idea: 522, why: 536, fear3: 559, is: 563,
  contagious: 587, through: 603, your: 607, nose: 622, follow: 653, for: 658, more: 666, weird2: 676, body: 683, facts: 699,
} as const;
