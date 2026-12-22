// OWNER: agent b (props). THE: the three giant letters (small + far on the hill from frame 0, then the leap + THE SLAM), the 26 copies stacking up to 27, the wobble, and THE FALL (props_fall.ts).
import * as THREE from "three";
import { Ch, wordLay } from "./glyphs";
import { Letter3D, CopySet } from "./props_letter";
import { fallNow, FALL_LEN } from "./props_fall";
import { ShadePool } from "./lightfx_kit";
import { LETTERS, COPIES, COPY_H, itemAt, fallen, BEAT, shotAt } from "./story";
import { groundAt } from "./sets_layout";
const LAY = wordLay("THE"), CH: Ch[] = ["T", "H", "E"], GIANT = LETTERS.filter((q) => q.id.startsWith("the")), SHC = new THREE.Color("#2a1860"), NX = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), PS = new THREE.Vector3();
export class TheWall {
  private big: Letter3D[]; private set: CopySet; private rain: CopySet; private sh: ShadePool[];
  constructor(parent: THREE.Object3D) { this.big = GIANT.map((q) => new Letter3D(parent, q.ch as Ch, q.h, q.col)); this.set = new CopySet(parent, 26); this.rain = new CopySet(parent, 26, true); this.sh = Array.from({ length: 27 }, () => new ShadePool(parent)); }
  update(f: number) {
    const on = shotAt(f).place !== "school", C = this.set, N = this.rain; C.begin(); N.begin(); for (const s of this.sh) s.mesh.visible = false;
    if (on && fallen(f)) { const i = Math.max(0, Math.min(FALL_LEN, f - BEAT.fall - 3)), a = Math.floor(i), u = i - a; let k = 0;
      for (const p of fallNow().pieces) { const A = p.tr[a], B = p.tr[Math.min(p.tr.length - 1, a + 1)], m = (x: number, y: number) => x + (y - x) * u, c = A.c.map((v, j) => m(v, B.c[j])), r = A.r.map((v, j) => m(v, B.r[j])), s = m(A.s, B.s), sq = m(A.sq, B.sq); if (s < 0.02) continue;
        if (p.giant) this.big[GIANT.findIndex((q) => q.id === p.id)].piece(c, r, s, sq, f < 716 ? 0.8 : 0); else if (s > 0.56) N.tumble(p.ch, c, r, s, sq, p.col); else C.tumble(p.ch, c, r, s, sq, p.col);
        // a soft contact shadow that gathers under every piece as it comes down (lies along the slope)
        if (p.h > 0.45 && k < this.sh.length) { const g = groundAt(c[0], c[2]), up = Math.max(0, c[1] - g - 0.45 * s), q = Math.max(0, 1 - up / (1.1 + s)), S = this.sh[k++]; S.set(PS.set(c[0], g + 0.03, c[2] + 0.1 * s), 0.62 * s, 0.4 * s, SHC, 0.7 * q * q); NX.set(groundAt(c[0] - 0.2, c[2]) - groundAt(c[0] + 0.2, c[2]), 0.4, groundAt(c[0], c[2] - 0.2) - groundAt(c[0], c[2] + 0.2)).normalize(); S.mesh.quaternion.setFromUnitVectors(Z, NX); } } }
    else {
      GIANT.forEach((q, i) => { if (on) this.big[i].set(itemAt(q, f), f, false); else this.big[i].g.visible = false; });
      if (on) for (const q of COPIES) { const S = itemAt(q, f); if (!S.on) continue; CH.forEach((c, i) => { const x = LAY.xs[i] * COPY_H, cs = Math.cos(S.rz), sn = Math.sin(S.rz); C.add(c, [S.p[0] + x * cs, S.p[1] + x * sn, S.p[2]], S.rz, COPY_H, S.sx, S.sy, q.col); }); }
    }
    C.end(); N.end();
  }
}
