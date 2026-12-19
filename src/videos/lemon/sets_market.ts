// OWNER: agent a (sets). THE MARKET STREET (local to MARKET; every shot): a sunny OUTDOOR cartoon old-town market street at golden hour lit by
// the world rig + lightfx (see sets_layout MARKETD). It must NOT look like the Eyetwitch cafe (no interior, no window frames round the view):
//   THE COBBLES   warm rounded cobbles from frontZ (behind every camera) down to the far end (soft rounded stones, warm mortar, a sunlit
//                 sheen toward the sun; long shadows toward the lens).
//   THE HOUSES    pastel 2-3 storey house fronts on BOTH sides (x0 / x1) all the way down the street: pitched roofs, framed windows with green
//                 shutters + flower boxes, shop fronts with SCALLOPED STRIPED AWNINGS (wall-mounted: NO poles), round trees in round planters;
//                 blue shade on the fronts facing away from the sun, warm sun catching the upper floors. No text, no signs on poles, no brands.
//   THE FAR END   the street opens onto a hazy little square + low far roofs; THE SUN DISC (MARKETD.sun = story sunDiscPt(): low, a hot cream
//                 core + a crisp warm rim + a soft halo; the visible light source, behind BEAN's LEFT shoulder in C1hook, below the hook band).
//                 DUSK (story dusk(t)): the far end + the house fronts cool to a soft BLUE, house windows light up warm (litWin), the disc sinks
//                 a touch + reddens but stays visible.
//   THE STRING LIGHTS  (MARKETD.rows: [a, b, sag] per string; the FIRST = along THE STALL's awning edge, in frame at THE TURN) round bulbs
//                 (bulbN per string, radius bulbR) on a FINE ink garland (thin, high overhead, never near a face, never a tube): cream glass
//                 OFF -> warm glowing ON per bulb (story bulbOn(t, u)): they POP ON along each string 359-365 (THE TURN's cause, with THE POOF)
//                 and OFF 632-638 (THE LOOP). Their glow + pools are lightfx's.
// THE STALL, THE CRATE + barrel, BEAN's stool are props'; the characters cast's. The watermark corner (inWatermark) = plain sky / a plain
// house front.
// BUILT (agent a): 3D gabled house fronts (sets_lm_street: painted canvases, real verges / sills / cornices / awnings for ink lines), the
// street opening onto a painted little square at ROW_END, THE SUN DISC as its own crisp mesh, bulbs + a fine garland ribbon.
import * as THREE from "three";
import { MARKET, LM_PAL, dusk, bulbOn, bulbPt, LIGHT_ROWS, BULB_N, cycSin } from "./story";
import { MARKETD, inWatermarkOf, bulbNearK, NEAR_A, NEAR_B } from "./sets_layout";
import { hm } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { Batch } from "../bridge/build";
import { houseList, buildHouses, buildPlants, cobbleTex, farTex, sunTex, Lit, ROW_END } from "./sets_lm_street";

const H = MARKETD, P = LM_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** THE SUN DISC's radius (m, on the far end plane) */
const SUN_R = 1.0;

export class MarketShell {
  root = new THREE.Group();
  private farD: THREE.MeshBasicMaterial;
  private lits: Lit[] = [];
  private sun: THREE.Mesh; private sunMat: THREE.MeshBasicMaterial; private sun0 = new THREE.Vector3();
  private bulbMats: { m: THREE.MeshBasicMaterial; u: number; i: number; s: THREE.Mesh; c: THREE.Mesh; w: THREE.Vector3 }[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...MARKET);
    const cz = (H.frontZ + H.endZ) / 2, D = H.frontZ - H.endZ;
    // ---- the cobbles (wide enough for the little square past ROW_END) ----
    const GW = 16, ct = cobbleTex().clone(); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(GW / 1.7, D / 1.7); ct.needsUpdate = true;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(GW, D), hm("lmCobbles2", { color: "#ffffff", map: ct }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, H.groundY, cz); ground.receiveShadow = true; R.add(ground);
    // a kerb-less gutter strip along each house row (warm stone flags: the cobbles meet the houses cleanly)
    const flag = hm("lmFlags", { color: "#d8b898" });
    for (const x of [H.x0 + 0.35, H.x1 - 0.35]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, ROW_END * -1 + H.frontZ), flag); f.position.set(x, 0.0, (H.frontZ + ROW_END) / 2); f.receiveShadow = true; R.add(f); }
    // ---- the houses (both rows) + awnings + planters + trees ----
    const b = new Batch();
    this.lits = buildHouses(R, houseList(), b, () => false);
    buildPlants(b, [
      { x: H.x0 + 0.6, z: -3.4, kind: "pot", seed: 1 }, { x: H.x0 + 0.6, z: -9.2, kind: "pot", seed: 2 }, { x: H.x0 + 0.6, z: -15.1, kind: "pot", seed: 3 },
      { x: H.x0 + 0.6, z: -20.6, kind: "pot", seed: 4 }, { x: H.x1 - 0.6, z: -2.3, kind: "pot", seed: 5 }, { x: H.x1 - 0.6, z: -9.3, kind: "pot", seed: 6 },
      { x: H.x1 - 0.6, z: -19.6, kind: "pot", seed: 7 },
    ]);
    b.build(R, true);
    // ---- THE FAR END: the painted little square (golden + its dusk copy fading in just in front; the sky fades out into world's dome) ----
    const EW = 40, EH = 20, sun = V(H.sun[0] - MARKET[0], H.sun[1] - MARKET[1], H.sun[2] - MARKET[2]);
    const su = 0.5 + sun.x / EW, sv = sun.y / EH;
    const mk = (dk: boolean) => {
      const m = new THREE.MeshBasicMaterial({ map: farTex("lmFar" + (dk ? "D" : "G"), su, sv, dk), fog: false, transparent: true, opacity: dk ? 0 : 1, depthWrite: false });
      const v = new THREE.Mesh(new THREE.PlaneGeometry(EW, EH), m); v.position.set(0, EH / 2, H.endZ + (dk ? 0.02 : 0)); v.layers.set(NOINK); v.renderOrder = dk ? -2 : -3; R.add(v);
      return m;
    };
    mk(false); this.farD = mk(true);
    // ---- THE SUN DISC (crisp, its own mesh just in front of the far end) ----
    this.sunMat = new THREE.MeshBasicMaterial({ map: sunTex(), fog: false, transparent: true, depthWrite: false, toneMapped: false });
    const S = (2 * SUN_R * 256) / 150;
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(S, S), this.sunMat); this.sun0.set(sun.x, sun.y, H.endZ + 0.05); this.sun.position.copy(this.sun0);
    this.sun.layers.set(NOINK); this.sun.renderOrder = -1; R.add(this.sun);
    // ---- THE STRING LIGHTS: round bulbs (a tiny dark cap) on a FINE garland ribbon high overhead ----
    // the garland fades out (and the bulbs shrink away) within NEAR_A..NEAR_B m of the lens: a bulb right over a close camera would read as a
    // big blurred disc at the frame top (row 0 crosses just above the C2sour / C3stall / C4meme / C5ask lenses)
    const gc = new THREE.Color(P.garland);
    const garM = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(gc.r, gc.g, gc.b) } }, side: THREE.DoubleSide, transparent: true, depthWrite: false,
      vertexShader: `varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vD = length(w.xyz - cameraPosition); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform vec3 uC; varying float vD; void main(){ gl_FragColor = vec4(uC, smoothstep(${NEAR_A.toFixed(2)}, ${NEAR_B.toFixed(2)}, vD)); }`,
    });
    const capM = new THREE.MeshBasicMaterial({ color: "#4a3a3a" });
    const bulbG = new THREE.SphereGeometry(H.bulbR, 18, 14), capG = new THREE.CylinderGeometry(H.bulbR * 0.42, H.bulbR * 0.5, H.bulbR * 0.7, 10);
    const loc = (p: [number, number, number]) => V(p[0] - MARKET[0], p[1] - MARKET[1], p[2] - MARKET[2]);
    LIGHT_ROWS.forEach((_, i) => {
      const N = 48, pos: number[] = [], idx: number[] = [], hw = 0.007;
      for (let k = 0; k <= N; k++) { const p = loc(bulbPt(i, k / N)); pos.push(p.x, p.y + hw, p.z, p.x, p.y - hw, p.z); if (k < N) { const a = k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setIndex(idx);
      const line = new THREE.Mesh(gg, garM); line.layers.set(NOINK); R.add(line);
      for (let j = 0; j < BULB_N; j++) {
        const u = (j + 0.5) / BULB_N, bw = V(...bulbPt(i, u));
        if (inWatermarkOf([1, 2, 3, 4, 5], bw, H.bulbR * 2, true)) continue;
        const b2 = loc(bulbPt(i, u));
        const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.bulbOff) });
        const s = new THREE.Mesh(bulbG, m); s.position.set(b2.x, b2.y - H.bulbR * 1.25, b2.z); s.layers.set(NOINK); R.add(s);
        const c = new THREE.Mesh(capG, capM); c.position.set(b2.x, b2.y - H.bulbR * 0.2, b2.z); c.layers.set(NOINK); R.add(c);
        this.bulbMats.push({ m, u, i, s, c, w: bw });
      }
    });
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, f: number, cam?: THREE.Camera) {
    const ON = new THREE.Color("#ffb030").multiplyScalar(1.45), OFF = new THREE.Color("#d8cebe");
    for (const { m, u, i, s, c, w } of this.bulbMats) {
      m.color.copy(OFF).lerp(ON, bulbOn(t, u, i));
      const nk = cam ? bulbNearK(cam.position, w) : 1;
      s.visible = c.visible = nk > 0.01; s.scale.setScalar(Math.max(0.01, nk)); c.scale.setScalar(Math.max(0.01, nk));
    }
    const k = dusk(t);
    this.farD.opacity = k; this.farD.visible = k > 0.002;
    // lit windows: on with THE STRING LIGHTS (the dusk), a slow loop-safe flicker-free breathing
    for (const l of this.lits) l.mat.emissiveIntensity = 2.6 * k * (0.97 + 0.03 * cycSin(f, 1 / 20));
    // the disc sinks a touch + reddens at dusk (stays visible)
    this.sun.position.copy(this.sun0); this.sun.position.y -= 0.55 * k;
    this.sunMat.color.set("#ffffff").lerp(new THREE.Color("#ff9a80"), k);
  }
}
