// node src/videos/youtoo/yo_genwords.mjs: words.ts names the lone "..." with an EMPTY key (not valid TypeScript), so the film imports this cleaned copy instead: the same numbers, only the empty keys dropped.
import { readFileSync, writeFileSync } from "fs";
const D = new URL(".", import.meta.url).pathname, s = readFileSync(D + "words.ts", "utf8");
writeFileSync(D + "yo_words.ts", s.replace("// GENERATED from", "// DERIVED by yo_genwords.mjs from words.ts (empty keys dropped), itself GENERATED from").replace(/([{,]\s*): [\d.]+,/g, "$1").replace(/,(\s*),/g, ",$1"));
