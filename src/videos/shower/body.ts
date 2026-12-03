// OWNER: agent b (interior). THE SHOWER's machinery (local to BATH; shots 1-4 + 6; shell = sets BATHD):
//   THE CURTAIN + RAIL (the hook's star): a chrome rail across the alcove mouth (z CURTAIN_Z, y RAIL_Y, x +-ALCOVE_HW) with 13 big
//     chrome rings; a FROSTED, translucent shower curtain (body_art curtainTex: little rubber ducks + bubbles on pale aqua in a top
//     + a bottom band, a motif-free thinner MIDDLE band so BEAN's dark silhouette + his mic read through it, a header with
//     grommets, a weighted hem). A live cloth: 9 soft folds whose depth follows how bunched it is. On bathAt.curtain (46-58) BEAN
//     FLINGS it open to screen-LEFT: the rings slide + lean, the hem trails ~2 frames behind the header, the folds bunch at the left
//     end, a small overshoot (to ~64) + a hem swing that dies out. curtainEdgeAt = the leading edge at BEAN's palm height, from the
//     SAME cloth formula (cast puts his palm there 46-58). Open from 58 through shot 4 + in shot 6.
//   THE SHOWERHEAD (SHOWERHEAD_AT: a big chrome rose on a bent arm from the back wall, screen-right of his head, tilted a little
//     toward the room) + THE SPRAY (12 thin bright streaks with scrolling droplets, NOINK additive, all at z < HEAD_L.z - 0.1:
//     BEHIND his head plane, never over his face; soft in shot 1 behind the curtain).
//   THE TILE HITS: at every L / R / B key of story ECHO_KEYS the wall FLASHES on hitK(i, f): a glaze gleam decal 2 mm off the wall
//     (a white-hot bloom + light running along the grout, ~0.6 m) + a camera-facing 4-point star glint, NOINK, additive.
//   THE SHAKE (bathAt.shake on the booms): a glint SHIMMER layer over the alcove tiles jiggling 3 mm (NOT the sets' walls), the
//     curtain rings rattle, the showerhead nods, the suds wobble.
//   THE SUDS: a fluffy, ink-outlined bank of soap SUDS in the tub in front of BEAN's legs (z -0.93..-0.48, x -0.8..0.42, top
//     SUDS_Y + 0.02): it hides everything below his waist; 3 big glossy soap-film bubbles on top; it wobbles on the booms.
import * as THREE from "three";
import { SHOTS, BATH, V3, FPS, ALCOVE_HW, CURTAIN_Z, RAIL_Y, SHOWERHEAD_L, BATH_BACK, ECHO_KEYS, BOOMS, bathAt, hitK, clamp01, smooth, inBath } from "./story";
import { applyDbg, rbox, wig } from "./body_kit";
import { Batch, cylX, cylZ, sph } from "./body_mat";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { curtainTex, gleamTex, starTex, sprayTex, shimmerTex, nozzleTex, filmTex } from "./body_art";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the top of the suds bank (world y): cast keeps BEAN's waist line under it; nothing of his lower body shows */
export const SUDS_Y = BATH[1] + 0.9;
/** where the curtain's leading edge rests when open (local x) */
const OPEN_X = -0.64; // (QA A#4) bunched tighter against the left alcove wall
/** the curtain's left (fixed) end (local x) + its header / hem heights (local y) + the cloth length (m) + fold count */
const XL = -ALCOVE_HW + 0.012, Y1 = RAIL_Y - 0.06, Y0 = 0.62, CLOTH = 2.0, NF = 9;
/** the curtain's open fraction (0 closed .. 1 open) at (id, t): the story fling (46-58) + a small overshoot that settles by 64 */
export const curtainOpen = (id: number, t: number) => {
  if (!inBath(id)) return 1;
  const k = bathAt(id, t).curtain, f = t * FPS;
  return k + 0.075 * Math.sin(Math.PI * clamp01((f - 52) / 12)) * (f > 52 ? 1 : 0);
};
/** the open fraction of the cloth row at height v (0 hem .. 1 header): the hem trails the header by ~2 frames */
const rowOpen = (id: number, t: number, v: number) => curtainOpen(id, t - (2.2 / FPS) * (1 - v) * (1 - v * 0.3));
const edgeX = (op: number) => ALCOVE_HW - (ALCOVE_HW - OPEN_X) * op;
/** the curtain's leading (screen-right) edge at hand height (world): BEAN's flinging palm is HERE 46-58 */
export const curtainEdgeAt = (id: number, t: number): V3 => {
  const y = 1.5, v = (y - Y0) / (Y1 - Y0);
  return at(BATH, edgeX(rowOpen(id, t, v)), y, CURTAIN_Z + 0.03);
};
/** the showerhead rose centre (world) */
export const SHOWERHEAD_AT: V3 = at(BATH, ...SHOWERHEAD_L);

const hsh = (k: number) => { const x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
// ---------------- the live curtain cloth ----------------
const NXC = 110, NYC = 16;
class Curtain {
  mesh: THREE.Mesh; private geo = new THREE.BufferGeometry(); private pos: Float32Array; private col: Float32Array;
  rings: THREE.Group[] = [];
  constructor(parent: THREE.Group) {
    const n = (NXC + 1) * (NYC + 1);
    this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 3);
    const uv = new Float32Array(n * 2), idx: number[] = [];
    for (let j = 0; j <= NYC; j++) for (let i = 0; i <= NXC; i++) { const k = j * (NXC + 1) + i; uv[k * 2] = i / NXC; uv[k * 2 + 1] = j / NYC; }
    for (let j = 0; j < NYC; j++) for (let i = 0; i < NXC; i++) { const a = j * (NXC + 1) + i, b = a + 1, c = a + NXC + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute("color", new THREE.BufferAttribute(this.col, 3));
    this.geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); this.geo.setIndex(idx);
    const map = curtainTex();
    // it WRITES depth (it stays on the ink layer: an inked edge, and the tiles' grout lines never draw through the frosted vinyl);
    // transparent things BEHIND it must draw before it (renderOrder < 2: the spray is 1)
    // UNLIT (the toon sun term banded every fold into hard yellow/blue stripes = blinds): the folds' soft shading is the vertex colours
    const m = new THREE.MeshBasicMaterial({ map, vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: true, fog: false });
    this.mesh = new THREE.Mesh(this.geo, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.castShadow = false; this.mesh.receiveShadow = false;
    parent.add(this.mesh);
    // the rings: chrome, hung round the rail (a pivot at the rail centre: they lean + rattle)
    const ringGeo = new THREE.TorusGeometry(0.032, 0.0055, 10, 28); ringGeo.rotateY(Math.PI / 2); ringGeo.translate(0, -0.032 + 0.013, 0);
    const B = new Batch(0.3); B.add(ringGeo, "#e2e6ee", "chrome"); const tmp = new THREE.Group(); B.build(tmp); const rm = tmp.children[0] as THREE.Mesh;
    for (let i = 0; i < 13; i++) { const p = new THREE.Group(); p.position.set(0, RAIL_Y, CURTAIN_Z); const r = new THREE.Mesh(rm.geometry, rm.material); r.frustumCulled = false; r.castShadow = true; p.add(r); parent.add(p); this.rings.push(p); }
  }
  update(id: number, t: number, f: number, shake: number) {
    const P = this.pos, Cc = this.col;
    // the hem's after-swing (it keeps travelling a bit once he lets go) + the boom shiver
    const swing = inBath(id) && f > 58 ? wig((f - 58) / FPS, 9, 0.35) : 0;
    for (let j = 0; j <= NYC; j++) {
      const v = j / NYC, y = Y0 + (Y1 - Y0) * v, op = rowOpen(id, t, v), xR = edgeX(op), W = Math.max(0.12, xR - XL);
      const LW = Math.max(1, CLOTH / W), a = Math.min(0.065, (Math.sqrt(2 * (LW * LW - 1)) * W) / (2 * Math.PI * NF));
      const hang = 1 - v;   // 1 at the hem
      for (let i = 0; i <= NXC; i++) {
        const s = i / NXC, k = (j * (NXC + 1) + i) * 3;
        const ph = 2 * Math.PI * NF * s, sn = Math.sin(ph);
        P[k] = XL + W * s + 0.05 * swing * hang * hang * s;
        P[k + 1] = y + 0.012 * Math.cos(ph) * hang * hang * (a / 0.065);
        P[k + 2] = CURTAIN_Z + a * sn * (0.88 + 0.12 * Math.sin(v * 3.1 + s * 5.0)) + 0.025 * swing * hang * hang * Math.sin(s * 3.0) + 0.006 * shake * Math.sin(f * 2.3 + s * 9) * hang;
        const c = 0.8 + 0.2 * (0.5 + 0.5 * sn);
        Cc[k] = c; Cc[k + 1] = c; Cc[k + 2] = c;
      }
    }
    (this.geo.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; (this.geo.getAttribute("color") as THREE.BufferAttribute).needsUpdate = true;
    this.geo.computeVertexNormals();
    // rings ride the header row; they lean against the motion (velocity from the open fraction) + rattle on the booms
    const op = rowOpen(id, t, 1), op1 = rowOpen(id, t - 1 / FPS, 1), vel = (op - op1) * FPS, W = Math.max(0.12, edgeX(op) - XL);
    this.rings.forEach((r, i) => {
      const s = i / (this.rings.length - 1);
      r.position.x = XL + W * s;
      r.rotation.z = -0.35 * Math.tanh(vel * 0.25) * (0.4 + 0.6 * s);
      r.rotation.x = 0.22 * shake * Math.sin(f * 2.1 + i * 1.7);
    });
  }
}

export class Body {
  root = new THREE.Group();
  private bath = new THREE.Group();
  private curtain: Curtain;
  private rose = new THREE.Group();
  private spray: THREE.Mesh; private sprayMat: THREE.MeshBasicMaterial; private sprayTx: THREE.Texture;
  private gleams: { m: THREE.Mesh; s: THREE.Sprite; i: number }[] = [];
  private shimmer: THREE.Mesh[] = []; private shimMat: THREE.MeshBasicMaterial;
  private suds = new THREE.Group(); private films: THREE.Mesh[] = [];
  constructor() {
    this.root.add(this.bath);
    const g = this.bath;
    g.position.set(...BATH);
    // ---- the rail: a chrome rod wall to wall + flanged end caps ----
    const B = new Batch(0.28);
    B.add(cylX(0.013, 2 * ALCOVE_HW - 0.01, 0, RAIL_Y, CURTAIN_Z, 18), "#e6eaf0", "chrome");
    for (const sd of [-1, 1]) { B.add(cylX(0.034, 0.014, sd * (ALCOVE_HW - 0.009), RAIL_Y, CURTAIN_Z, 24), "#dfe4ec", "chrome"); B.add(cylX(0.02, 0.02, sd * (ALCOVE_HW - 0.026), RAIL_Y, CURTAIN_Z, 18), "#dfe4ec", "chrome"); }
    this.curtain = new Curtain(g);
    // ---- the showerhead: wall flange + a bent arm + a big rose (built at the rose centre, tilted 0.35 rad toward the room) ----
    const S = SHOWERHEAD_L, wz = BATH_BACK + 0.004, armY = S[1] + 0.17;
    B.add(cylZ(0.045, 0.014, S[0], armY, wz + 0.007, 28), "#e2e6ee", "chrome");
    B.add(cylZ(0.024, 0.03, S[0], armY, wz + 0.024, 20), "#e2e6ee", "chrome");
    const arm = new THREE.CatmullRomCurve3([new THREE.Vector3(S[0], armY, wz + 0.02), new THREE.Vector3(S[0], armY, S[2] - 0.07), new THREE.Vector3(S[0], armY - 0.03, S[2] - 0.025), new THREE.Vector3(S[0], S[1] + 0.07, S[2] - 0.01)]);
    B.add(new THREE.TubeGeometry(arm, 32, 0.014, 12, false), "#e6eaf0", "chrome");
    B.build(g);
    const Br = new Batch(0.3);
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16; prof.push(new THREE.Vector2(0.022 + 0.078 * Math.pow(u, 1.6), 0.07 - 0.062 * Math.pow(u, 0.7))); }
    prof.push(new THREE.Vector2(0.1, 0.0), new THREE.Vector2(0.098, -0.008), new THREE.Vector2(0.09, -0.01));
    Br.add(new THREE.LatheGeometry(prof, 48), "#e8ecf2", "chrome", THREE.DoubleSide);
    Br.add(new THREE.TorusGeometry(0.096, 0.006, 8, 48).rotateX(Math.PI / 2).translate(0, -0.004, 0), "#f4f6fa", "chrome");
    Br.build(this.rose);
    const nz = nozzleTex();
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.091, 48).rotateX(Math.PI / 2).translate(0, -0.0105, 0), twoTone(new THREE.MeshPhongMaterial({ map: nz, shininess: 90, specular: new THREE.Color(0.8, 0.8, 0.8), emissive: new THREE.Color(0.3, 0.3, 0.3), emissiveMap: nz })));
    face.frustumCulled = false; this.rose.add(face);
    this.rose.position.set(...S); this.rose.rotation.x = -0.35; g.add(this.rose);
    // ---- the spray: 12 streaks (one merged geometry, a baked phase per streak), all behind his head plane ----
    {
      const P: number[] = [], U: number[] = [], I: number[] = [];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2 + hsh(k) * 0.4, rr = 0.035 + 0.045 * hsh(k + 9);
        const x0 = S[0] + Math.cos(a) * rr, z0 = S[2] + 0.02 + Math.sin(a) * rr * 0.6, y0 = S[1] - 0.03;
        const x1 = x0 + Math.cos(a) * rr * 1.6, z1 = Math.min(-0.96, z0 + 0.09 + Math.sin(a) * rr * 0.4), y1 = 0.62;
        const w = 0.007 + 0.006 * hsh(k + 3), L = y0 - y1, ph = hsh(k + 5), rep = L / 0.55, o = P.length / 3;
        P.push(x0 - w, y0, z0, x0 + w, y0, z0, x1 - w * 1.6, y1, z1, x1 + w * 1.6, y1, z1);
        U.push(0, ph + rep, 1, ph + rep, 0, ph, 1, ph);
        I.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); sg.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); sg.setIndex(I);
      this.sprayTx = sprayTex();
      this.sprayMat = new THREE.MeshBasicMaterial({ map: this.sprayTx, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(0.75, 0.82, 0.88), toneMapped: false, fog: false });
      this.spray = new THREE.Mesh(sg, this.sprayMat); this.spray.layers.set(NOINK); this.spray.frustumCulled = false; this.spray.renderOrder = 1; g.add(this.spray);
    }
    // ---- the tile-hit gleams (decal 2 mm off the wall) + star glints (5 cm off) ----
    const gm = gleamTex(), st = starTex();
    ECHO_KEYS.forEach((k, i) => {
      if (k[2] !== "L" && k[2] !== "R" && k[2] !== "B") return;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: gm, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, color: new THREE.Color(0.95, 1, 1) }));
      m.position.set(...k[1]);
      const side = Math.abs(k[1][0]) > ALCOVE_HW - 0.05, n: V3 = side ? [k[1][0] < 0 ? 1 : -1, 0, 0] : [0, 0, 1];
      if (side && k[1][0] < 0) { m.position.x = -ALCOVE_HW + 0.002; m.rotation.y = Math.PI / 2; } else if (side) { m.position.x = ALCOVE_HW - 0.002; m.rotation.y = -Math.PI / 2; } else m.position.z = BATH_BACK + 0.002;
      m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 6; m.visible = false; g.add(m);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
      s.position.set(m.position.x + n[0] * 0.05, m.position.y, m.position.z + n[2] * 0.05); s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 7; s.visible = false; g.add(s);
      this.gleams.push({ m, s, i });
    });
    // ---- the boom shimmer over the alcove tiles ----
    this.shimMat = new THREE.MeshBasicMaterial({ map: shimmerTex(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
    const sh = (w: number, h: number, x: number, y: number, z: number, ry: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.shimMat); m.position.set(x, y, z); m.rotation.y = ry; m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 6; m.visible = false; g.add(m); this.shimmer.push(m); };
    sh(2 * ALCOVE_HW - 0.02, 1.85, 0, 1.5, BATH_BACK + 0.003, 0);
    sh(0.78, 1.85, -ALCOVE_HW + 0.003, 1.5, (BATH_BACK - 0.45) / 2, Math.PI / 2);
    sh(0.78, 1.85, ALCOVE_HW - 0.003, 1.5, (BATH_BACK - 0.45) / 2, -Math.PI / 2);
    // ---- THE SUDS: seeded foam lumps in 4 layers (front-most z <= -0.48: never through the curtain's folds) ----
    {
      const Bs = new Batch(1.05); // (QA B#16) more self-glow: the puffs' blue shade slivers are soft, not paper creases
      const top = (x: number) => (x < -0.4 ? 0.86 + 0.14 * smooth((x + 0.74) / 0.34) : x > 0.22 ? 1.0 - 0.2 * smooth((x - 0.22) / 0.16) : 1.0);
      let k = 0;
      for (let layer = 0; layer < 4; layer++) {
        const zc = [-0.62, -0.7, -0.78, -0.86][layer], rr0 = [0.11, 0.125, 0.13, 0.12][layer];
        for (let x = -0.72 + layer * 0.03; x <= 0.36; x += 0.07) {
          const xx = x + (hsh(k++) - 0.5) * 0.04, rr = rr0 * (0.7 + 0.6 * hsh(k++)), yt = top(xx) - rr * 0.9 - layer * 0.015;
          const n = Math.max(1, Math.ceil((yt - 0.6) / (rr * 0.9)) + 1);
          for (let q = 0; q < n; q++) {
            const y = n === 1 ? yt : 0.6 + ((yt - 0.6) * q) / (n - 1);
            const zz = Math.min(-0.48 - rr, zc + (hsh(k++) - 0.5) * 0.05);
            const tint = ["#ffffff", "#f4fbff", "#fbfdff", "#f2f8ff"][Math.floor(hsh(k++) * 4)];
            Bs.add(sph(rr, xx, y, zz, 1, 0.88, 0.95, 20), tint, "matte");
          }
          if (hsh(k++) < 0.55) { const br = 0.025 + 0.03 * hsh(k++); Bs.add(sph(br, xx + 0.03, top(xx) - br * 0.3 - layer * 0.02, Math.min(-0.48 - br, zc + 0.03), 1, 1, 1, 12), "#ffffff", "gloss"); }
        }
      }
      // a soft rounded "lip" of foam over the rim front (z ~-0.53)
      for (let x = -0.7; x <= 0.32; x += 0.06) Bs.add(rbox(0.09, 0.07, 0.06, 0.03, 2).translate(x, 0.6, -0.53), "#ffffff", "gloss");
      Bs.build(this.suds);
      // NO per-puff ink (it read as rocks): the foam is one soft white mass; it still writes depth (hides the ink behind it)
      this.suds.traverse((o) => o.layers.set(NOINK));
      // (QA B#16) the foam takes no sun shadows: the low sun's shadow map cut hard blue TRIANGLES into it (it read as crumpled
      // paper); each puff keeps its own soft round toon shade
      this.suds.traverse((o) => { o.receiveShadow = false; });
      // three big glossy soap-film bubbles on the bank (the ends: away from BEAN's middle)
      const fm = filmTex();
      for (const [x, y, rr] of [[-0.56, 0.97, 0.07], [-0.42, 1.03, 0.045], [0.3, 0.99, 0.055]] as const) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(rr, 28, 18), new THREE.MeshPhongMaterial({ color: "#eaf6ff", transparent: true, opacity: 0.22, shininess: 120, specular: new THREE.Color(1, 1, 1), depthWrite: false }));
        b.position.set(x, y, -0.6); b.layers.set(NOINK); b.renderOrder = 4; b.frustumCulled = false; this.suds.add(b);
        const s = new THREE.Mesh(new THREE.PlaneGeometry(rr * 2.1, rr * 2.1), new THREE.MeshBasicMaterial({ map: fm, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
        s.position.set(x, y, -0.6 + rr * 0.6); s.layers.set(NOINK); s.renderOrder = 5; s.frustumCulled = false; this.suds.add(s); this.films.push(s);
      }
      g.add(this.suds);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const on = SHOTS[id - 1].place === "bath";
    this.bath.visible = on;
    if (!on) return;
    const B = bathAt(id, t), shake = B.shake;
    this.curtain.update(id, t, f, shake);
    // the showerhead nods on the booms
    this.rose.rotation.x = -0.35 + 0.05 * shake * Math.sin(f * 1.9);
    // the spray: scrolls down; soft behind the closed curtain (shot 1), full once it is open
    this.sprayTx.offset.y = (f * 0.11) % 1;
    this.sprayMat.opacity = inBath(id) ? 0.5 + 0.35 * smooth(curtainOpen(id, t)) : 0.85;
    // the tile hits (hitK is 0 outside shot 2) + the star glints
    for (const G of this.gleams) {
      const k = inBath(id) ? hitK(G.i, f) : 0, vis = k > 0.003;
      G.m.visible = vis; G.s.visible = vis;
      if (!vis) continue;
      const e = k * k * (3 - 2 * k);
      (G.m.material as THREE.MeshBasicMaterial).opacity = 0.95 * e; G.m.scale.setScalar(0.75 + 0.35 * (1 - k));
      (G.s.material as THREE.SpriteMaterial).opacity = e; G.s.scale.setScalar(0.22 + 0.2 * e); (G.s.material as THREE.SpriteMaterial).rotation = 0.6 * (1 - k);
    }
    // the boom shimmer: the glaze glints jiggle 3 mm (frame-pair steps: two drawings, not a per-frame strobe)
    const sv = shake > 0.02;
    this.shimMat.opacity = 0.55 * shake;
    this.shimmer.forEach((m, i) => { m.visible = sv; const j = Math.floor(f / 2) % 2 ? 1 : -1; m.position.y = 1.5 + 0.003 * j * (i % 2 ? 1 : -1); });
    // the suds: a squash-wobble on each boom (+ a slow breathing), about the tub line y 0.6
    let w = 0;
    for (const b of BOOMS) { const d = (f - b) / FPS; if (d > 0 && d < 0.6) w += wig(d, 22, 0.18); }
    this.suds.scale.set(1 - 0.02 * w, 1 + 0.05 * w + 0.006 * Math.sin(t * 2.2), 1);
    this.suds.position.y = 0.6 * (1 - this.suds.scale.y);
    for (const s of this.films) s.lookAt(cam.position);
  }
}
