// OWNER: agent b (interior / props). THE NERVE CABLE + THE PULSES + THE SHOULDER (shots 2 + 4, THE CONTROL ROOM, local to BRAIN).
//   THE CABLE: a thick soft insulated cable (warm yellow, a CYAN core stripe on the lens side, faint insulation ribs) from the lever base's
//     brass grommet along CABLE_PTS (the floor, over the balcony lip, down the bay wall in two brass wall clips) into THE SHOULDER's socket.
//     Its centre line = story cablePt(u) sampled densely + gently rounded at the corners (<= ~3 cm off the polyline); `nerveAt(u)` is that
//     drawn centre line (the pulses ride it). Shader: each pulse BULGES the cable (a soft gaussian) and paints a glowing cyan-white comet
//     TAIL behind it (0.5 m); the whole cable hums a touch brighter once the lever is ON.
//   THE PULSES: a white-yellow glowing bead (NOINK: a soft orb, no ink ring) + an additive halo at nerveAt(u) for every u in pulsesAt.
//   THE SHOULDER: a fixed ivory SOCKET cup on a padded pedestal (standing ON the bay floor), the ivory BALL joint, BEAN's red/cream
//     striped SLEEVE beam out to +x (through the far wall), and the DELTOID "muscle pillow": three fat puffy red lobes (front + back red,
//     the middle one lighter: STRIPED) converging onto the sleeve, cream STITCH dashes along every seam. The ball + sleeve + pillow lift
//     together by deltoidAt.lift round the ball centre (rotation.z). "shoulder" (358): the pillow PUFFS (brainAt.puff) + glows warm; every
//     arriving pulse gives it a little flex + glow (shot 2 from 392, shot 4 all along).
import * as THREE from "three";
import { BRAIN, FPS, FA_PAL, SHOULDER_L, BEAM_LIFT, BAY_Y, BALC_EDGE_X, PULSE_P, PULSE_T, cablePt, pulsesAt, brainAt, V3 } from "./story";
import { Batch, cylX, sph, torusZ, glowSprite } from "./body_mat";
import { rbox } from "./body_kit";
import { xPhong, tubeAlong, smoothPts, curvePts, cl, sm, P3 } from "./body_fa_kit";

const CAB_R = 0.055, NS = 360, NP = 6;
// the drawn cable centre line (local to BRAIN), labelled by the story u (uniform in u = constant speed along the polyline)
const CAB: THREE.Vector3[] = smoothPts(Array.from({ length: NS }, (_, i) => new THREE.Vector3(...cablePt(i / (NS - 1)))), 4, 3);
/** a point on the DRAWN cable (local to BRAIN) at story u (0 the lever base .. 1 the shoulder) */
export const nerveAt = (u: number): V3 => {
  const x = cl(u) * (NS - 1), i = Math.min(NS - 2, Math.floor(x)), k = x - i, A = CAB[i], B = CAB[i + 1];
  return [A.x + (B.x - A.x) * k, A.y + (B.y - A.y) * k, A.z + (B.z - A.z) * k];
};
/** frames at which a pulse reaches the shoulder (u = 1) in shot id */
const arrivals = (id: number): number[] => {
  const out: number[] = [];
  if (id === 2) { out.push(356); for (let k = 0; k < 12; k++) out.push(372 + PULSE_T + k * PULSE_P); }
  if (id === 4) for (let k = 0; k < 8; k++) out.push(779 - PULSE_T + PULSE_T + k * PULSE_P);
  return out;
};
/** the shoulder's per-pulse flex envelope (0..1: eased in 3 frames before the arrival, decays after) */
export const pulseHitAt = (id: number, f: number) => {
  let e = 0;
  for (const a of arrivals(id)) e = Math.max(e, f < a - 3 ? 0 : f < a ? sm((f - a + 3) / 3) : Math.exp(-(f - a) / 7));
  return e;
};

export class Nerve {
  root = new THREE.Group();
  private U = { uP: { value: new Array(NP).fill(-10) }, uLen: { value: 1 }, uOn: { value: 0 } };
  private beads: THREE.Mesh[] = []; private halos: THREE.Sprite[] = [];
  private armG = new THREE.Group(); private pillow = new THREE.Group();
  private LU = { uGlow: { value: new THREE.Vector3() } };
  constructor() {
    this.root.position.set(...BRAIN);
    // ---- THE CABLE ----
    const T = tubeAlong(CAB, () => CAB_R, 20);
    const uv = T.geo.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < NS; i++) for (let j = 0; j <= 20; j++) uv.setX(i * 21 + j, i / (NS - 1));
    this.U.uLen.value = T.len;
    const cmat = xPhong("nerve", { color: "#ffffff", specular: new THREE.Color(0.35, 0.33, 0.3), shininess: 40 }, this.U, {
      vDecl: `uniform float uP[${NP}]; uniform float uLen;`,
      vBegin: `{ float bl = 0.0; for (int k = 0; k < ${NP}; k++) { float d = (uv.x - uP[k]) * uLen; bl += exp(-d * d / 0.0064); } transformed += normal * 0.024 * min(bl, 1.0); }`,
      fDecl: `uniform float uP[${NP}]; uniform float uLen; uniform float uOn;`,
      fColor: /* glsl */ `{
        float v = vXuv.y, dv = min(v, 1.0 - v), w = fwidth(v) + 1e-4;
        vec3 yel = vec3(1.0, 0.86, 0.2), cyan = vec3(0.2, 0.86, 1.0), ink = vec3(0.14, 0.09, 0.15);
        float rb = abs(fract(vXuv.x * uLen / 0.07) - 0.5) * 2.0;
        yel *= 0.9 + 0.1 * smoothstep(0.0, 0.25, rb);
        vec3 c = mix(yel, cyan, 1.0 - smoothstep(0.075 - w, 0.075 + w, dv));
        c = mix(c, ink, (1.0 - smoothstep(0.012 - w, 0.012 + w, abs(dv - 0.085))) * 0.85);
        diffuseColor.rgb = c;
      }`,
      fEmit: /* glsl */ `{
        float tr = 0.0, hd = 0.0;
        for (int k = 0; k < ${NP}; k++) { float d = (uP[k] - vXuv.x) * uLen;
          if (d >= 0.0 && d < 0.55) tr = max(tr, pow(1.0 - d / 0.55, 2.0)); hd = max(hd, exp(-d * d / 0.004)); }
        totalEmissiveRadiance += diffuseColor.rgb * (0.16 + 0.18 * uOn) + mix(vec3(0.2, 0.85, 1.0), vec3(1.0, 0.98, 0.85), hd) * (1.3 * tr + 1.6 * hd);
      }`,
    });
    const cab = new THREE.Mesh(T.geo, cmat); cab.castShadow = true; cab.receiveShadow = true; this.root.add(cab);
    // brass wall clips on the bay wall run
    const bc = new Batch(0.2);
    for (const yy of [-0.55, -1.15]) {
      const i = CAB.reduce((bi, p, k) => (Math.abs(p.y - yy) < Math.abs(CAB[bi].y - yy) ? k : bi), 0), p = CAB[i];
      bc.add(torusZ(CAB_R + 0.012, 0.012, 0, 0, 0, 20, 8).rotateX(Math.PI / 2).translate(p.x, p.y, p.z), "#d8a83a", "brass");
      bc.add(rbox(0.012, 0.09, 0.14, 0.004).translate(BALC_EDGE_X + 0.006, p.y, p.z), "#c8962e", "brass");
      bc.add(cylX(0.009, p.x - BALC_EDGE_X, (p.x + BALC_EDGE_X) / 2, p.y, p.z, 8), "#c8962e", "brass");
    }
    bc.build(this.root);
    // ---- THE PULSES ----
    for (let i = 0; i < NP; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.068, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.97, 0.8).multiplyScalar(1.6), toneMapped: false }));
      m.layers.set(3); m.visible = false; m.frustumCulled = false; this.root.add(m); this.beads.push(m);
      const h = glowSprite("fa_pulse", "rgba(255,252,220,1)", "rgba(80,220,255,0.5)"); h.scale.setScalar(0.42); h.visible = false; this.root.add(h); this.halos.push(h);
    }
    // ---- THE SHOULDER (local origin = the ball centre) ----
    const sh = new THREE.Group(); sh.position.set(...SHOULDER_L); this.root.add(sh);
    const fixed = new Batch(0.22), floorY = BAY_Y - SHOULDER_L[1];
    fixed.add(torusZ(0.25, 0.055, 0, 0, 0, 48, 14).rotateY(Math.PI / 2).translate(-0.2, 0, 0), "#d8a83a", "brass");   // (QA B4) a brass SOCKET RING round the ivory ball
    fixed.add(cylX(0.28, 0.12, -0.31, 0, 0, 40), "#5a6a9a", "gloss");
    fixed.add(rbox(0.32, -0.25 - floorY, 0.32, 0.05).translate(-0.27, (floorY - 0.25) / 2, 0), "#6a7aa8", "paint");   // (QA B4) a grey-blue pedestal, never pink
    for (const yy of [-0.42, -0.62]) fixed.add(rbox(0.335, 0.025, 0.335, 0.01).translate(-0.27, yy, 0), "#3a4a7a", "paint");
    fixed.add(rbox(0.44, 0.05, 0.44, 0.015).translate(-0.27, floorY + 0.025, 0), FA_PAL.brassDk, "brass");
    fixed.build(sh);
    // the moving arm: ball + sleeve + the pillow
    const mv = new Batch(0.22);
    mv.add(sph(0.3, 0, 0, 0, 1, 1, 1, 40), FA_PAL.joint, "gloss");
    const SW = 0.13; let k = 0;
    for (let x = 0.08; x < 3.2; x += SW, k++) mv.add(cylX(0.25, SW + 0.0005, x + SW / 2, 0, 0, 40), k % 2 ? FA_PAL.stripeCream : FA_PAL.stripeRed, "paint");
    mv.build(this.armG);
    // three fat puffy lobes: from low on the ball's back (tucked toward the socket) over the top of the ball to the apex on the sleeve
    // (cam pass: QA "tongue" read) SHORT, BLUNT, MATTE lobes that hug the ball like a quilted shoulder cap ending in a rounded seam on the
    // sleeve (never a long glossy tapered tip)
    const lobes: [P3[], number, string][] = [
      [[[-0.14, 0.06, 0.25], [0.02, 0.3, 0.25], [0.3, 0.3, 0.2], [0.52, 0.18, 0.14]], 0.19, "#a8101e"],
      [[[-0.24, 0.14, 0.0], [-0.02, 0.38, 0.0], [0.32, 0.36, 0.0], [0.56, 0.22, 0.0]], 0.22, "#d4202c"],
      [[[-0.14, 0.06, -0.25], [0.02, 0.3, -0.25], [0.3, 0.3, -0.2], [0.52, 0.18, -0.14]], 0.19, "#a8101e"],
    ];
    for (const [pts, r0, col] of lobes) {
      const G = tubeAlong(curvePts(pts, 64), (u) => r0 * Math.pow(Math.sin(Math.PI * (0.03 + 0.94 * u)), 0.22) * (1 - 0.15 * u * u), 28);
      const m = xPhong("deltoid", { color: col, specular: new THREE.Color(0.12, 0.1, 0.1), shininess: 10 }, this.LU, {
        fDecl: "uniform vec3 uGlow;",
        fColor: /* glsl */ `{
          float v = vXuv.y, dv = min(v, 1.0 - v), w = fwidth(v) + 1e-4;
          diffuseColor.rgb *= 1.0 + 0.22 * (1.0 - smoothstep(0.0, 0.16, dv));                         // the puffy ridge highlight
          float fb = abs(fract(v * 7.0) - 0.5) * 2.0, fw = fwidth(v * 7.0) * 1.5 + 1e-4;              // muscle fibre lines along the lobe
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.02, 0.06), (1.0 - smoothstep(0.3 - fw, 0.3 + fw, fb)) * 0.9 * step(0.04, vXuv.x) * step(vXuv.x, 0.94));   // (QA B4) bold dark-red muscle fibre STRIPES
          float st = (1.0 - smoothstep(0.012 - w, 0.012 + w, abs(dv - 0.2))) * step(0.45, fract(vXuv.x * 22.0)) * step(0.06, vXuv.x) * step(vXuv.x, 0.9);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.94, 0.85), st);                           // the cream stitches
        }`,
        fEmit: "totalEmissiveRadiance += diffuseColor.rgb * 0.1 + uGlow;",
      });
      const mesh = new THREE.Mesh(G.geo, m); mesh.castShadow = true; mesh.receiveShadow = true; this.pillow.add(mesh);
    }
    this.armG.add(this.pillow); sh.add(this.armG);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const f = t * FPS, B = brainAt(id, t), P = pulsesAt(id, t);
    const up = this.U.uP.value as number[];
    for (let i = 0; i < NP; i++) {
      const on = i < P.length; up[i] = on ? P[i] : -10;
      this.beads[i].visible = on; this.halos[i].visible = on;
      if (on) {
        const p = nerveAt(P[i]), fade = sm(P[i] / 0.06) * sm((1 - P[i]) / 0.05);
        this.beads[i].position.set(...p); this.beads[i].scale.setScalar(Math.max(0.001, 0.5 + 0.5 * fade));
        this.halos[i].position.set(...p); (this.halos[i].material as THREE.SpriteMaterial).opacity = 0.9 * fade;
      }
    }
    this.U.uOn.value = id === 4 ? 1 : cl((B.lever - 0.8) / 0.2);
    const hitE = pulseHitAt(id, f), puff = B.puff;
    const lift = B.beamUp * BEAM_LIFT;
    this.armG.rotation.z = lift;
    const p = cl(puff + 0.25 * hitE, 0, 1.2);
    this.pillow.scale.set(1 + 0.1 * p, 1 + 0.22 * p, 1 + 0.15 * p);
    const g = 0.5 * puff + 0.35 * hitE;
    this.LU.uGlow.value.set(0.32 * g, 0.03 * g, 0.02 * g);   // (QA B4) a RED glow (+<=15 % luminance): never washed to salmon / skin
  }
}
