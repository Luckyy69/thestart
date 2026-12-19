// OWNER: agent a (sets + looks). Light you can SEE + the WEATHER, built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; NO HARD EDGES (soft feathered pools only, no light-shaft lines); NO dark
// halo round any head; NO haze veil over a face or the overlay labels):
//   isle    the low sun's soft BLOOM round the world disc (icy: pale gold; sunset: big orange), a twinkling GLITTER path on the sea under it,
//           FALLING SNOW (snowAt: loop-safe), THE STORE's warm glow pool on the snow in the sunset (storeGlowAt).
//   den     the WINDOW's warm sun POOLS on the floor + the desk (soft feathered pools, never a shaft), the fairy-light glows, slow dust motes.
//   miami   its own low warm SUN (a sprite over the open sea, screen-right of him) + bloom + an ocean glitter path.
//   kodiak  light snow, the low sun's bloom + sea glitter, the runway edge-light glows.
//   hangar  THE STAGE LIGHTS: soft coloured pools (pink / gold / cyan) on the stage + the floor, PULSING on the beat (stageAt.pulse), the
//           lamp-lens glows; no beams.
//   town    gentle snow, the sun bloom (the house windows glow in the set).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, PLACE_O, Place, SEA_Y, STORE_C, STORE_W, DEN_WIN, DEN_BACK_Z, DESK_H, stageAt, storeGlowAt, hash2, STAGE_C, STAGE_H, STAGE_D } from "./story";
import { SnowFx, SunSprite } from "./lightfx_pb";
import { Glows, Pool } from "./lightfx_kit";
import { viewBearing } from "./sets_pb_kit";
import { DEN_BULBS, HG_LAMPS, RUNWAY_LIGHTS } from "./sets_pb";

/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;
const W = (p: Place, x: number, y: number, z: number) => new THREE.Vector3(PLACE_O[p][0] + x, PLACE_O[p][1] + y, PLACE_O[p][2] + z);
const dirOf = (bearing: number, el: number) => { const b = (bearing * Math.PI) / 180, e = (el * Math.PI) / 180; return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const C = (h: string) => new THREE.Color(h);
const NG = 40; // glitter sparkles per sea
/** a hold-4-frames twinkle 0..1 per sparkle (never a strobe) */
const tw = (i: number, f: number) => { const s = Math.floor(f / 4); return 0.35 + 0.65 * hash2(i * 3.7 + 1, s * 1.3 + i); };
/** the Miami sun: screen-right of him over the open sea, low */
const MIA_SUN_AZ = 6, MIA_SUN_EL = 5;

export class LightFx {
  root = new THREE.Group();
  private snow = new SnowFx();
  private bloom: Glows; private glit: Glows; private miaSun: SunSprite;
  private storePool: Pool; private denPools: Pool[]; private denGlow: Glows;
  private stagePools: Pool[]; private lampGlow: Glows; private rwGlow: Glows;
  constructor() {
    const R = this.root;
    R.add(this.snow.root);
    const z = new THREE.Vector3();
    this.bloom = new Glows(R, [{ p: z, s: 1 }, { p: z, s: 1 }], 0.5, true);
    this.glit = new Glows(R, Array.from({ length: NG }, () => ({ p: z, s: 1 })), 0.5, true);
    this.miaSun = new SunSprite(R);
    this.storePool = new Pool(R);
    this.denPools = [new Pool(R), new Pool(R), new Pool(R)];
    this.denGlow = new Glows(R, [...DEN_BULBS.map((p) => ({ p: W("den", ...p), s: 0.13 })), ...Array.from({ length: 14 }, () => ({ p: z, s: 0.03 }))], 0.2, true);
    this.stagePools = Array.from({ length: 6 }, () => new Pool(R));
    this.lampGlow = new Glows(R, HG_LAMPS.map((L) => ({ p: W("hangar", L.p[0], L.p[1] - 0.05, L.p[2] + 0.12), s: 0.9, bias: 0.1 })), 0.5, true);
    this.rwGlow = new Glows(R, RUNWAY_LIGHTS.map((p) => ({ p: W("kodiak", p[0], p[1], p[2]), s: 0.9 })), 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place;
    this.snow.update(id, t, f, cam);
    // ---- the sun: bloom + glitter (the world disc in icy / sunset; Miami's own sprite)
    const mia = place === "miami";
    const outdoor = place === "isle" || place === "kodiak" || place === "town" || mia;
    const discK = mia ? 1 : look.sunDisc;
    const bearing = viewBearing(id) + (mia ? MIA_SUN_AZ : look.discAz), el = mia ? MIA_SUN_EL : look.discEl;
    this.miaSun.set(cam, bearing, el, 2.6, mia ? 1 : 0);
    const sd = dirOf(bearing, el), warm = Math.max(0, Math.min(1, (6 - el) / 4)); // low sun -> warmer, bigger
    if (outdoor && discK > 0.01) {
      const sp = cam.position.clone().addScaledVector(sd, 800);
      this.bloom.pos(0, sp, 800 * Math.tan(((7 + 6 * warm) * Math.PI) / 180)); this.bloom.col(0, C("#ffd9a0").lerp(C("#ff9a5a"), warm), 0.42 * discK);
      this.bloom.pos(1, sp, 800 * Math.tan(((13 + 9 * warm) * Math.PI) / 180)); this.bloom.col(1, C("#ffe8c8").lerp(C("#ff8a6a"), warm), (0.06 + 0.06 * warm) * discK);
      this.bloom.commit(true);
    } else this.bloom.commit(false);
    // glitter: sparkles on the sea along the sun's path (between the lens and the horizon under the sun)
    const seaY = place === "isle" ? SEA_Y : place === "kodiak" ? -1.5 : place === "miami" ? -30 : NaN;
    if (!Number.isNaN(seaY) && discK > 0.01) {
      const hz = new THREE.Vector3(sd.x, 0, sd.z).normalize(), side = new THREE.Vector3(-hz.z, 0, hz.x), y = PLACE_O[place][1] + seaY + 0.05;
      const d0 = place === "isle" ? 26 : place === "kodiak" ? 70 : 80, d1 = place === "miami" ? 420 : 260;
      for (let i = 0; i < NG; i++) {
        const u = hash2(i, 11), d = d0 * Math.pow(d1 / d0, u), w = (hash2(i, 12) - 0.5) * d * (0.3 + 0.1 * warm);
        const p = new THREE.Vector3(cam.position.x, y, cam.position.z).addScaledVector(hz, d).addScaledVector(side, w);
        this.glit.pos(i, p, d * 0.0065 * (0.7 + 0.6 * hash2(i, 13)));
        this.glit.col(i, C("#fff4d8").lerp(C("#ffb070"), warm), 0.7 * tw(i, f) * discK);
      }
      this.glit.commit(true);
    } else this.glit.commit(false);
    // ---- THE ISLE: the store's warm glow on the snow (sunset)
    const sg = place === "isle" ? storeGlowAt(t) : 0;
    this.storePool.set(W("isle", STORE_C[0], 0.04, STORE_C[2] + 2.6), STORE_W * 0.62, 3.2, C("#ffb060"), 0.55 * sg);
    // ---- THE DEN: the window's sun pools (floor + desk), the fairy lights, motes
    const den = place === "den";
    const [wx, wy] = DEN_WIN;
    this.denPools[0].set(W("den", wx + 0.9, 0.012, DEN_BACK_Z + 2.0), 1.15, 0.75, C("#ffd890"), den ? 0.32 : 0);
    this.denPools[1].set(W("den", -0.35, DESK_H + 0.012, -0.55), 0.55, 0.3, C("#ffe0a0"), den ? 0.22 : 0);
    this.denPools[2].set(W("den", wx, wy - 0.56, DEN_BACK_Z + 0.2), 0.65, 0.16, C("#fff0c0"), den ? 0.4 : 0);
    if (den) {
      DEN_BULBS.forEach((_, i) => this.denGlow.col(i, C("#ffcf70"), 0.5 + 0.12 * tw(i, f)));
      for (let i = 0; i < 14; i++) {
        const k = DEN_BULBS.length + i, ph = (f / 220 + hash2(i, 3)) % 1;
        this.denGlow.pos(k, W("den", wx + 0.2 + (hash2(i, 1) - 0.3) * 1.6 + 0.2 * Math.sin(f / 60 + i), 0.9 + 1.4 * ((hash2(i, 2) + ph * 0.4) % 1), DEN_BACK_Z + 0.8 + hash2(i, 4) * 1.6));
        this.denGlow.col(k, C("#fff0c8"), 0.35 * Math.sin(Math.PI * ((hash2(i, 5) + f / 300) % 1)));
      }
      this.denGlow.commit(true);
    } else this.denGlow.commit(false);
    // ---- THE HANGAR: coloured stage pools pulsing on the beat + the lamp glows
    const hg = place === "hangar", S = stageAt(t), pk = 0.7 + 0.3 * S.pulse;
    const cols = ["#ff4a8a", "#ffc83a", "#3ac8ff"];
    for (let i = 0; i < 3; i++) {
      const x = STAGE_C[0] - 2.3 + i * 2.3 + 0.35 * S.sweep * (i - 1);
      this.stagePools[i].set(W("hangar", x, STAGE_H + 0.012, STAGE_C[2] - STAGE_D * 0.55), 1.35, 1.0, C(cols[i]), hg ? 0.42 * pk : 0);
      this.stagePools[i + 3].set(W("hangar", (i - 1) * 4.2, 0.012, -2.2), 2.4, 1.6, C(cols[(i + 1) % 3]), hg ? 0.2 * pk : 0);
    }
    if (hg) { HG_LAMPS.forEach((L, i) => this.lampGlow.col(i, C(L.c).lerp(C("#ffffff"), 0.35), 0.7 + 0.5 * S.pulse)); this.lampGlow.commit(true); } else this.lampGlow.commit(false);
    // ---- KODIAK: the runway edge lights
    if (place === "kodiak") { RUNWAY_LIGHTS.forEach((_, i) => this.rwGlow.col(i, C("#ffd070"), 0.35)); this.rwGlow.commit(true); } else this.rwGlow.commit(false);
    this.root.visible = !DEBUG_OFF;
  }
}
