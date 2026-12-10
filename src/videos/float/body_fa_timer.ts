// OWNER: agent b (interior / props). THE PUSH TIMER (shots 1 + 3, THE HALLWAY): a big round tomato-red kitchen-timer dial on a floor stand.
//   - the DIAL: a red body + a fat red rim torus, the cream face (body_fa_tex timerFaceTex: ticks + "PUSH" at 0.62 R cap), the ring TRACK
//     round the face; the ORANGE FILL is drawn LIVE in the face shader from uK (= timerAt.k, a continuous float: no stepping), clockwise
//     from 12 o'clock, with an anti-aliased leading edge + a cream pointer dot riding its end; the DING flash (uFlash) washes the fill
//     white-gold once (eased in over 2 frames, out over ~8).
//   - a chunky brass BELL on top (a dome on a post + a little striker): it wiggles on the ding; a brass wind-up key on the dial's LEFT
//     (screen-left: away from BEAN).
//   - the STAND: a chrome pole into a collar under the dial, a weighted round red FOOT with a dark rubber ring ON the floor (y 0).
//   Pop-up 138-146 (timerAt.on, overshoot): the foot scales in, the pole telescopes up, the dial springs open (scale = on). Shot 3: there
//   from the cut, STILL in THE HOLD apart from the ring; after the ding + the hop out it ducks away (606-620, a little lift then down)
//   so C3float never shows a half-cropped dial at its left edge (`timerShow`).
import * as THREE from "three";
import { HOME, FPS, FA_PAL, TIMER_L, TIMER_R, timerAt } from "./story";
import { Batch, cylY, cylZ, cylX, sph, torusZ, glowSprite } from "./body_mat";
import { rbox } from "./body_kit";
import { xPhong, kz, ring, cl, sm } from "./body_fa_kit";
import { timerFaceTex, TF } from "./body_fa_tex";

const R = TIMER_R;
/** outer radius of the whole dial (rim) */
export const TIMER_ROUT = R * 1.36;
const RIM_R = R * 1.27, RIM_T = R * 0.095, BELL_Y = TIMER_ROUT + 0.035;
/** the dial's show factor (0 = gone, 1 = up; overshoot allowed): story timerAt.on + the shot-3 duck-away after the hop out */
export const timerShow = (id: number, t: number) => {
  const f = t * FPS, on = timerAt(id, t).on;
  if (id === 3) return f < 597 ? 1 : kz(f, [[597, 1], [600, 1.07], [608, 0]]);   // (QA B8) folds away before the glide carries it to the edge
  return on;
};

export class Timer {
  root = new THREE.Group();
  private foot = new THREE.Group(); private pole = new THREE.Group(); private dial = new THREE.Group(); private bell = new THREE.Group();
  private U = { uK: { value: 0 }, uFlash: { value: 0 }, uSelf: { value: 0.32 } };
  private glow = glowSprite("fa_timerglow", "rgba(255,246,214,0.9)", "rgba(255,178,80,0.35)");
  constructor() {
    this.root.position.set(HOME[0] + TIMER_L[0], HOME[1], HOME[2] + TIMER_L[2]);
    // ---- the weighted FOOT (on the floor) ----
    const bf = new Batch(0.18);
    bf.add(cylY(0.175, 0.018, 0, 0.009, 0, 40), "#2a2230", "rubber");
    bf.add(cylY(0.165, 0.05, 0, 0.043, 0, 40, 0.13), FA_PAL.timerBody, "gloss");
    bf.add(sph(0.13, 0, 0.068, 0, 1, 0.28, 1, 36), FA_PAL.timerBody, "gloss");
    bf.add(cylY(0.04, 0.04, 0, 0.09, 0, 20), "#d8dce4", "chrome");
    bf.build(this.foot); this.root.add(this.foot);
    // ---- the POLE (unit height, scaled) ----
    const bp = new Batch(0.15);
    bp.add(cylY(0.021, 1, 0, 0.5, 0, 16), "#d8dce4", "chrome");
    bp.build(this.pole); this.pole.position.y = 0.1; this.root.add(this.pole);
    // ---- the DIAL (local origin = the dial centre) ----
    const bd = new Batch(0.22);
    bd.add(cylZ(R * 1.3, 0.1, 0, 0, -0.04, 64), FA_PAL.timerBody, "gloss");                    // the body (front cap at z +0.01)
    bd.add(torusZ(RIM_R, RIM_T, 0, 0, 0.022, 72, 16), FA_PAL.timerBody, "gloss");               // the fat front rim
    bd.add(torusZ(R * 1.3, R * 0.06, 0, 0, -0.09, 64, 10), "#a8202a", "gloss");                  // the back lip
    bd.add(cylY(0.045, 0.07, 0, -TIMER_ROUT + 0.01, -0.03, 20), "#d8dce4", "chrome");            // the collar under the dial
    bd.add(cylX(0.026, 0.06, -TIMER_ROUT - 0.015, 0.02, -0.03, 14), "#c8962e", "brass");         // the wind-up key stem (screen-left)
    const key = rbox(0.022, 0.1, 0.07, 0.01); key.translate(-TIMER_ROUT - 0.055, 0.02, -0.03); bd.add(key, "#d8a83a", "brass");
    bd.build(this.dial);
    const face = new THREE.Mesh(new THREE.CircleGeometry(R * TF.disc, 128), xPhong("timerface", { map: timerFaceTex(), specular: new THREE.Color(0.12, 0.12, 0.12), shininess: 30 }, this.U, {
      fDecl: "uniform float uK; uniform float uFlash; uniform float uSelf; float xBand = 0.0;",
      fColor: /* glsl */ `{
        vec2 q = (vXuv - 0.5) * 2.0 * ${TF.disc.toFixed(3)};                    // in units of R, x right, y up
        float r = length(q);
        float a = atan(q.x, q.y); a = a < 0.0 ? a + 6.2831853 : a; float a01 = a / 6.2831853;   // 0 at 12 o'clock, clockwise
        float aw = fwidth(a01) * 1.2 + 1e-5, rw = fwidth(r) * 1.2 + 1e-5;
        float inBand = smoothstep(${TF.band0.toFixed(3)} - rw, ${TF.band0.toFixed(3)} + rw, r) * (1.0 - smoothstep(${(TF.band1 - 0.035).toFixed(3)} - rw, ${(TF.band1 - 0.035).toFixed(3)} + rw, r));
        float fill = uK >= 0.9995 ? 1.0 : smoothstep(a01 - aw, a01 + aw, uK) * step(0.0005, uK);
        float mid = (${TF.band0.toFixed(3)} + ${(TF.band1 - 0.035).toFixed(3)}) * 0.5;
        vec3 orng = mix(vec3(1.0, 0.3, 0.02), vec3(1.0, 0.52, 0.1), smoothstep(${TF.band0.toFixed(3)}, ${(TF.band1 - 0.035).toFixed(3)}, r));
        orng = mix(orng, vec3(1.0, 0.66, 0.2), 0.6 * uFlash);   // (QA C7) the FULL ring stays orange through the ding
        diffuseColor.rgb = mix(diffuseColor.rgb, orng, inBand * fill); xBand = inBand * fill;
        // the leading edge: a thin ink tick + a cream pointer dot riding the fill's end
        if (uK > 0.0005 && uK < 0.9995) {
          float ea = uK * 6.2831853; vec2 e = vec2(sin(ea), cos(ea));
          float dl = abs(dot(q, vec2(e.y, -e.x)));                              // distance from the end radius line
          float onSeg = step(0.0, dot(q, e)) * inBand;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.09, 0.15), onSeg * (1.0 - smoothstep(0.012 - rw, 0.012 + rw, dl)));
          float dd = length(q - e * mid);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.14, 0.09, 0.15), 1.0 - smoothstep(0.105 - rw, 0.105 + rw, dd));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.97, 0.88), 1.0 - smoothstep(0.072 - rw, 0.072 + rw, dd));
        }
      }`,
      fEmit: "totalEmissiveRadiance += diffuseColor.rgb * (uSelf + 0.32 * xBand + 0.35 * uFlash * xBand);",
    }));
    face.position.z = 0.034; face.receiveShadow = true; face.castShadow = false; this.dial.add(face);
    // ---- the BELL (pivot at its post's foot on top of the rim) ----
    const bb = new Batch(0.2);
    bb.add(cylY(0.016, 0.05, 0, 0.025, 0, 12), "#c8962e", "brass");
    const dome = new THREE.SphereGeometry(0.078, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1, 0.92, 1); dome.translate(0, 0.045, 0); bb.add(dome, "#ffd23a", "brass");
    bb.add(torusZ(0.076, 0.009, 0, 0, 0, 40, 8).rotateX(Math.PI / 2).translate(0, 0.047, 0), "#d8a83a", "brass");
    bb.add(sph(0.017, 0, 0.122, 0, 1, 1, 1, 12), "#ffd23a", "brass");
    bb.build(this.bell);
    const strk = new Batch(0.2);                                                                 // the striker (fixed to the dial, beside the bell)
    strk.add(cylY(0.008, 0.07, 0.098, TIMER_ROUT + 0.03, 0, 8), "#8a6a2a", "brass");
    strk.add(sph(0.018, 0.098, TIMER_ROUT + 0.07, 0, 1, 1, 1, 12), "#8a6a2a", "brass");
    strk.build(this.dial);
    this.bell.position.set(0, TIMER_ROUT - 0.012, -0.02); this.dial.add(this.bell);
    this.glow.position.set(0, BELL_Y + 0.05, 0.02); this.glow.visible = false; this.dial.add(this.glow);
    this.root.add(this.dial);
    this.root.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
    face.castShadow = false;
  }
  update(id: number, t: number) {
    const f = t * FPS, T = timerAt(id, t), on = timerShow(id, t);
    this.root.visible = on > 0.001;
    if (!this.root.visible) return;
    const e = Math.max(0.001, on);
    this.foot.scale.setScalar(Math.max(0.001, sm(cl(on * 2.2))));
    const top = TIMER_L[1] - TIMER_ROUT + 0.01, H = Math.max(0.001, (top - 0.1) * Math.min(1, e));   // only the dial overshoots (keeps the bell clear of the watermark)
    this.pole.scale.set(1, H, 1);
    this.dial.scale.setScalar(e);
    this.dial.position.y = 0.1 + H + (TIMER_ROUT - 0.01) * e;
    this.U.uK.value = T.k;
    // THE DING (588): an eased white-gold flash + the bell wiggle + a tiny dial jiggle
    const flash = f < 587 ? 0 : sm((f - 587) / 2) * Math.exp(-Math.max(0, f - 589) / 7);
    this.U.uFlash.value = id === 3 || id === 1 ? flash : 0;
    this.bell.rotation.z = 0.42 * ring(f, 588, 1.9, 7);
    // (QA B9) shot 1: a tiny mechanical TICK of the dial every 15 frames while the ring fills (still in THE HOLD apart from the ring)
    const tk = id === 1 && f >= 152 ? Math.exp(-(((f - 152) % 15) / 2.2)) * Math.sin((((f - 152) % 15) / 15) * Math.PI * 6) : 0;
    this.dial.rotation.z = 0.035 * ring(f, 588, 1.4, 6) + 0.012 * tk;
    this.glow.visible = flash > 0.01; this.glow.scale.setScalar(0.4 * (0.7 + 0.3 * flash)); (this.glow.material as THREE.SpriteMaterial).opacity = 0.7 * flash;
    void T.ding;
  }
}
