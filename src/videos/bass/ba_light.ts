// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everybody, the glow of the button and the BASS desk, the glow behind the music lights, the glow of the sinking sun. No beams.
import * as THREE from "three";
import { hookSide, placeOf, inShot, hippoAt, buttonAt, lightsAt, sunAt, pulse, STAGE, DESK, HIP, WL, ROOM, DEEP, rollAt, SIZE, Who, V3, shotAt } from "./story";
import { actAt } from "./ba_act";
import { Glows, ShadePool, Pool } from "./ba_glow";
import { SUNP } from "./ba_lagoon";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h), NG = 10;
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows;
  constructor() { this.sh = Array.from({ length: 12 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 2 }, () => new Pool(this.root)); this.gl = new Glows(this.root, Array.from({ length: NG }, () => ({ p: V(0, 0, 0), s: 1 })), 0.2, true); }
  update(id: number, t: number, f: number) {
    const s0 = shotAt(f), night = !hookSide(f) && s0.look === "night"; let n = 0, g = 0; const sc = C(night ? "#3a2a90" : s0.place === "room" ? "#5a2a80" : "#6a5aa0"), put = (x: number, y: number, z: number, rx: number, rz: number, k: number) => { if (n < this.sh.length) this.sh[n++].set(V(x, y, z), rx, rz, sc, k); }, glow = (p: V3, s: number, c: string, k: number) => { if (g < NG && k > 0.002) { this.gl.pos(g, V(...p), s); this.gl.col(g++, C(c), k); } };
    for (const w of inShot(id)) { if (w === "hippo") continue; const p = placeOf(w as Who, f); if (!p) continue; const a = actAt(w, t), k = SIZE[w]; put(a.p[0], p[1] + 0.014, p[2] + 0.03, 0.36 * k, 0.19 * k, 0.75 * Math.max(0.15, 1 - 3 * a.hop)); }
    if (s0.place === "lagoon") {
      const b = buttonAt(f), h = hippoAt(f), l = lightsAt(f), q = night ? 1 : 0.6; if (h.on) { glow([HIP.x, WL + h.p[1] + 0.1, HIP.z + 0.95], 1.6, "#ff4a7a", 0.3 * b.lamp * q); glow([DESK.x, WL + 1.0, DESK.z + 0.7], 3.4, "#ffc23a", 0.26 * b.lamp * q); }
      const u = 0.6 + 0.4 * pulse(f); for (const sd of [-1, 1]) glow([sd * STAGE.spk, 3.6, STAGE.z + 3.6], 11, night ? "#4ad8ff" : "#ffb04a", 0.2 * l * u * q); glow([0, 3.2, STAGE.z + 3], 13, night ? "#ff5ac8" : "#ffd23a", 0.16 * l * u * q);
      if (id === 6 && !hookSide(f)) { const p = SUNP(sunAt(f)); glow([p[0], Math.max(p[1], -4), p[2]], 95, "#ff9a3a", 0.42 * Math.max(0, Math.min(1, (sunAt(f) + 3) / 6))); }
    } else if (s0.place === "room") { glow([ROOM[0], -1.0, -0.4], 4.4, "#3ad8ff", 0.2 + 0.14 * pulse(f)); void rollAt; }
    else if (s0.place === "deep") { glow([DEEP[0], -60, -8], 60, "#5af0ff", 0.16 + 0.12 * pulse(f)); }
    for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0); for (const p of this.po) p.set(V(0, -90, 0), 1, 1, sc, 0); for (let i = g; i < NG; i++) this.gl.col(i, sc, 0); this.gl.commit(g > 0);
  }
}
