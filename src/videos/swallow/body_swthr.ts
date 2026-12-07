// OWNER: agent b (interior). THE THROAT's machines (shot 3), world coordinates, frustumCulled = false:
//   THE TRAPDOOR: a chunky pink plank flap (painted planks on its broad faces, a red/white STRIPED front edge that faces the cameras so
//     the SLAM reads in PROFILE like a crossing barrier, an ink rim from the ink pass, a brass hinge barrel with big bolt caps). Its
//     thickness hangs on the HOLE side of the hinge: open = standing up beside the hole (clear of the waiting juice blob), shut = lying
//     flush in the hole's mouth (the blob slides over its top). Anticipation lift, the SLAM (accelerating), a squash + a damped bounce on
//     the hit, held, springs back open.
//   THE CROSSING SIGNAL: a HANGING level-crossing signal on a striped bracket from the nose-tunnel floor (kept above the blob's slide and
//     the guard's head: no prop crosses a face): the white X crossbuck (no words) over the two hooded red lamps (lampsAt: 4-frame steps,
//     glow); it drops down out of its mount with a spring overshoot at 352-362.
//   THE LANES: the AIR lane (blue) + the FOOD lane (orange) painted on the back wall (z -1.17) along AIR_PATH + FOOD_PATH: they DRAW in
//     on "air" (298-312) and "food" (322-336), their chevrons scroll the way the traffic goes, and where they CROSS a white crossing
//     diamond pops + flashes on "cross" (352-362, flash 360). NOINK, painted ink edges.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { V3, FPS, THROAT, AIR_PATH, FOOD_PATH, TRAP_LEN, throatAt, polyLen3, along3, smooth, clamp01 } from "./story";
import { Batch, cylZ, sph, srgb, GLSL_S2L } from "./body_mat";
import { rbox } from "./body_kit";
import { stripeTex, plankTex, crossbuck, LampHead, INK } from "./body_swkit";

export const TRAP_T = 0.11, TRAP_D = 0.62;

/** a lane ribbon in the plane z = zp following a polyline's xy: position + (u along, v across) uvs */
const ribbon = (P: V3[], w: number, zp: number, n = 160) => {
  const L = polyLen3(P), pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, A = along3(P, Math.max(0, u - 0.004)), B = along3(P, Math.min(1, u + 0.004)), C = along3(P, u);
    let tx = B[0] - A[0], ty = B[1] - A[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
    pos.push(C[0] - ty * w / 2, C[1] + tx * w / 2, zp, C[0] + ty * w / 2, C[1] - tx * w / 2, zp);
    uv.push(u * L, 0, u * L, 1);
    if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return { g, L };
};
const laneMat = (col: string, chev: string, L: number) => new THREE.ShaderMaterial({
  uniforms: { uDraw: { value: 0 }, uScroll: { value: 0 }, uChev: { value: 0 }, uCol: { value: srgb(col) }, uChevC: { value: srgb(chev) }, uInk: { value: srgb(INK) }, uL: { value: L } },
  transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform float uDraw, uScroll, uChev, uL; uniform vec3 uCol, uChevC, uInk; varying vec2 vUv;
    ${GLSL_S2L}
    void main(){
      float head = uDraw * uL;
      if (vUv.x > head) discard;
      float e = abs(vUv.y - 0.5) * 2.0;
      vec3 c = uCol;
      // chevrons pointing along the flow, scrolling
      float x = vUv.x - uScroll; float ph = fract(x / 0.42); float chev = ph - (1.0 - e) * 0.18;
      float on = smoothstep(0.0, 0.04, chev) * (1.0 - smoothstep(0.16, 0.2, chev)) * step(e, 0.74) * uChev;
      c = mix(c, uChevC, on);
      c = mix(c, uInk, smoothstep(0.82, 0.88, e));                       // the painted ink edges
      c = mix(c, c * 1.12, 1.0 - smoothstep(0.0, 0.5, e) * 0.5);
      // the round brush-tip at the drawing head
      float tip = smoothstep(head - 0.02, head, vUv.x);
      if (tip > 0.0 && uDraw < 0.999 && length(vec2((vUv.x - head + 0.13) / 0.13, (vUv.y - 0.5) * 2.0)) > 1.0) discard;
      gl_FragColor = vec4(s2l(c), 0.96);
      #include <colorspace_fragment>
    }`,
});
const diamondTex = () => ctex("sw_crossdiamond", 512, 512, (g) => {
  g.translate(256, 256); g.rotate(Math.PI / 4);
  g.fillStyle = INK; g.fillRect(-150, -150, 300, 300);
  g.fillStyle = "#fff8e8"; g.fillRect(-134, -134, 268, 268);
  g.fillStyle = "#7ab8f0"; g.fillRect(-134, -22, 268, 44);
  g.fillStyle = "#ff9a6a"; g.fillRect(-22, -134, 44, 268);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-134, -22, 268, 44); g.strokeRect(-22, -134, 44, 268);
});

export class ThroatMachines {
  root = new THREE.Group();
  private door = new THREE.Group(); private doorBody: THREE.Group;
  private sig = new THREE.Group(); private lamps: LampHead;
  private airLane: THREE.Mesh; private foodLane: THREE.Mesh; private diamond: THREE.Mesh;
  constructor(hinge: V3, sigMount: V3, sigLamps: V3) {
    // ---- THE TRAPDOOR ----
    this.door.position.set(...hinge); this.root.add(this.door);
    this.doorBody = new THREE.Group(); this.door.add(this.doorBody);
    const stripes = stripeTex("trap", 1024, 170, 9), planks = plankTex();
    const edge = new THREE.MeshLambertMaterial({ map: stripes, emissive: new THREE.Color(0.28, 0.28, 0.28), emissiveMap: stripes });
    const face = new THREE.MeshLambertMaterial({ map: planks, emissive: new THREE.Color(0.22, 0.2, 0.2), emissiveMap: planks });
    const endc = new THREE.MeshLambertMaterial({ color: "#c86a7a" });
    // box faces: +x, -x, +y, -y, +z (the camera edge), -z
    const slab = new THREE.Mesh(new THREE.BoxGeometry(TRAP_LEN - 0.04, TRAP_T, TRAP_D), [endc, endc, face, face, edge, endc]);
    slab.position.set(-(TRAP_LEN - 0.04) / 2 - 0.04, -TRAP_T / 2, -0.35 + 0.35);
    slab.castShadow = true; slab.receiveShadow = true; this.doorBody.add(slab);
    const hb = new Batch(0.3);
    hb.add(cylZ(0.062, TRAP_D + 0.06, 0, -0.01, 0, 24), "#d8a83a", "brass");                                    // the hinge barrel
    for (const z of [TRAP_D / 2 + 0.035, -TRAP_D / 2 - 0.035]) hb.add(cylZ(0.045, 0.03, 0, -0.01, z, 6), "#8a6a2a", "brass"); // hex bolt caps
    hb.add(sph(0.022, 0, -0.01, TRAP_D / 2 + 0.055, 1, 1, 0.6, 10), "#f0d070", "brass");
    for (const x of [-0.16, -0.5]) hb.add(sph(0.028, x, -0.01, TRAP_D / 2 + 0.004, 1, 1, 0.45, 12), "#c8b8c0", "chrome");   // big rivets on the edge
    hb.build(this.doorBody, true);
    // ---- THE CROSSING SIGNAL (hanging) ----
    this.sig.position.set(...sigMount); this.root.add(this.sig);
    const drop = sigMount[1] - sigLamps[1];
    const sb = new Batch(0.25);
    sb.add(rbox(0.3, 0.05, 0.22, 0.02).translate(0, -0.015, 0), "#3a3440");                                      // the mount plate
    const pole = new THREE.CylinderGeometry(0.03, 0.03, drop - 0.12, 14); pole.translate(0, -(drop - 0.12) / 2 - 0.02, 0);
    sb.build(this.sig, true);
    const poleMat = new THREE.MeshLambertMaterial({ map: stripeTex("pole", 256, 1024, 3), emissive: new THREE.Color(0.25, 0.25, 0.25) });
    const pm = new THREE.Mesh(pole, poleMat); pm.castShadow = true; this.sig.add(pm);
    const X = crossbuck(0.46); X.position.set(0, -drop * 0.42, 0.06); this.sig.add(X);
    this.lamps = new LampHead(0.07, "thr", 6); this.lamps.root.position.set(0, -drop, 0.05); this.sig.add(this.lamps.root);
    // ---- THE LANES (back wall) ----
    const lz = -1.17;
    const A = ribbon(AIR_PATH.map((p) => [p[0], p[1] + 0.02, 0] as V3), 0.3, THROAT[2] + lz), Fd = ribbon(FOOD_PATH.map((p) => [p[0], p[1] - 0.02, 0] as V3), 0.3, THROAT[2] + lz + 0.006);
    this.airLane = new THREE.Mesh(A.g, laneMat("#7ab8f0", "#ffffff", A.L)); this.foodLane = new THREE.Mesh(Fd.g, laneMat("#ff9a6a", "#fff4dc", Fd.L));
    for (const m of [this.airLane, this.foodLane]) { m.layers.set(NOINK); m.renderOrder = 1; this.root.add(m); }
    this.diamond = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: diamondTex(), transparent: true, depthWrite: false, toneMapped: false }));
    this.diamond.layers.set(NOINK); this.diamond.renderOrder = 2; this.root.add(this.diamond);
    const X0 = laneCross(); this.diamond.position.set(X0[0], X0[1], THROAT[2] + lz + 0.014);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, ang: number, hit: number, lampRed: number, pop: number) {
    const f = t * FPS, S = throatAt(id, t);
    // ---- the trapdoor ----
    this.door.rotation.z = -ang;
    const sq = 1 - 0.28 * hit;
    this.doorBody.scale.set(1 + 0.06 * hit, sq, 1);
    // ---- the signal: drops out of its mount on pop ----
    this.sig.visible = pop > 0.002; this.sig.scale.setScalar(Math.max(0.001, pop));
    this.sig.rotation.z = 0.05 * Math.sin(f * 0.9) * Math.exp(-Math.max(0, f - 360) / 5) * (f >= 360 ? 1 : 0);
    this.lamps.set(lampRed, 0);
    // ---- the lanes ----
    const aD = clamp01((f - 298) / 14), fD = clamp01((f - 322) / 14);
    const aU = (this.airLane.material as THREE.ShaderMaterial).uniforms, fU = (this.foodLane.material as THREE.ShaderMaterial).uniforms;
    aU.uDraw.value = smooth(aD); fU.uDraw.value = smooth(fD);
    const chev = smooth((f - 300) / 10);
    aU.uChev.value = chev; fU.uChev.value = smooth((f - 324) / 10);
    aU.uScroll.value = f * 0.012; fU.uScroll.value = f * 0.009;
    this.airLane.visible = aD > 0; this.foodLane.visible = fD > 0;
    const dp = S.cross; this.diamond.visible = dp > 0.002;
    this.diamond.scale.setScalar(Math.max(0.001, dp * (1 + 0.22 * S.crossHit)));
    (this.diamond.material as THREE.MeshBasicMaterial).color.setScalar(1 + 0.6 * S.crossHit);
  }
}
/** where the two lanes cross on screen (xy; the AIR lane's (stop line -> hole) segment x the FOOD lane's (tongue -> food pipe) run) */
export const laneCross = (): [number, number] => {
  const a0 = AIR_PATH[4], a1 = AIR_PATH[5];
  let best: [number, number] = [a0[0], a0[1]], bd = 1e9;
  for (let i = 0; i < FOOD_PATH.length - 1; i++) {
    const b0 = FOOD_PATH[i], b1 = FOOD_PATH[i + 1];
    const d = (a1[0] - a0[0]) * (b1[1] - b0[1]) - (a1[1] - a0[1]) * (b1[0] - b0[0]); if (Math.abs(d) < 1e-9) continue;
    const u = ((b0[0] - a0[0]) * (b1[1] - b0[1]) - (b0[1] - a0[1]) * (b1[0] - b0[0])) / d, v = ((b0[0] - a0[0]) * (a1[1] - a0[1]) - (b0[1] - a0[1]) * (a1[0] - a0[0])) / d;
    if (u >= 0 && u <= 1 && v >= 0 && v <= 1) { const x = a0[0] + u * (a1[0] - a0[0]), y = a0[1] + u * (a1[1] - a0[1]); if (Math.abs(u - 0.5) < bd) { bd = Math.abs(u - 0.5); best = [x, y]; } }
  }
  return best;
};
