// OWNER: agent b (props). The six cheese letters on the bank (letterAt), the golden word in the cave (wordAt), the nonsense shapes (noiseAt), the thought cloud (cloudAt). Everything is posed by story.ts THE TABLE.
import * as THREE from "three";
import { Ch } from "./glyphs";
import { CheeseLetter, WordLetter } from "./props_letter";
import { NoiseSet } from "./props_noise";
import { ThoughtCloud } from "./props_cloud";
import { LETTERS, letterAt, wordAt } from "./story";
export class Props {
  root = new THREE.Group(); private L = LETTERS.map((q) => new CheeseLetter(this.root, q)); private W = ([..."CHEESE"] as Ch[]).map((c) => new WordLetter(this.root, c)); private N = new NoiseSet(this.root); private C = new ThoughtCloud(this.root);
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) { this.L.forEach((l) => l.set(letterAt(l.q, f))); this.W.forEach((w, i) => w.set(wordAt(i, f), f)); this.N.update(f); this.C.update(f, cam); }
}
