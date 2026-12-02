// OWNER: agent b (interior). BRAIN HQ's VISION MACHINERY (shots 3, 5, 7; local to HQ, shell = sets HQD):
//   THE THREE ROUND SCREENS on the front wall (story LEYE_L / REYE_L (EYE_SD across) + OUT_L (OUT_D across), facing +z): each a
//     glass disc in a chunky, bulging IRIS BEZEL painted with fx_port drawEyeBezel (radially remapped onto the 3D ring so the
//     whole iris gradient shows at any ring width: portal 1 inn LEYE, portal 2 inn + portal 3 out OUT), a dark gasket, a brass
//     trim with rivets, a dark housing; a glass sheen overlay (NOINK). The picture is a Dyn canvas (body_scr drawScreen) that
//     REDRAWS ONLY WHEN ITS QUANTISED STATE KEY CHANGES (OUT 2048, eyes 1024):
//       LEFT EYE / RIGHT EYE: the golden park with the nose at ITS side (LEYE lower-right, REYE lower-left); filterAt.see = a
//         pulsing chalk ring; erase = an eraser sweeps inward over the nose (crumbs); back = the nose POPS back, huge (scale
//         0 -> overshoot); shot 7: BEAN's mirror face; spliceAt.jump = the picture whip-smears sideways; after the last
//         blackout (783) they cross-fade to the dusk park (8 frames).
//       OUTPUT: shot 3 a faint double nose bottom-centre (both eyes' noses) until the eraser wipes it -> the clean park -> on
//         "said" the GIANT nose pops in bottom-centre (back) + a pink NOSE-ALERT rim (frame-pair blink, 306-336); shot 5 the
//         nose still there; shot 7 BEAN's mirror face -> spliceAt.black = BLACK (dead glass + faint grain on frame pairs, NO
//         words) -> back; the last blackout (780-783) hides the switch to the DUSK park path (portal 3 pushes into it).
//   THE FILM STRIP (shot 7): a sprocketed film ribbon from each eye screen's outer-lower edge down the wall OUTSIDE the OUTPUT
//     bezel, round a brass wall roller, through the air to a guide roller at each end of the splicer bench, then flat along the
//     bench top into the splicer jaws at SNIP_AT (frames = tiny mirror pictures, scrolling while joined). On each blackout
//     (story BLACKOUTS = the snips) the strip PARTS at the jaws: both cut ends spring apart + curl up; the long cut (663-712)
//     is taped (tape 700-712: the ends close, a tape patch fades in); each rapid snip (764/772/780, 3 frames) parts + rejoins
//     and leaves one more tape patch (a growing mess of tape). It never crosses the editor (all of it is at |x| >= 0.85 above
//     the bench; only the flat bench-top run passes under his chest).
import * as THREE from "three";
import { SHOTS, HQ, V3, LEYE_L, REYE_L, EYE_SD, OUT_L, OUT_D, SPLICER_L, SPLICER_Y, BLACKOUTS, filterAt, spliceAt, FPS } from "./story";
import { applyDbg, TAU } from "./body_kit";
import { Batch, tmat, sph } from "./body_mat";
import { Dyn } from "./props_tex";
import { drawScreen, ScrState, filmThumb } from "./body_scr";
import { drawEyeBezel } from "./fx_port";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the screens' glass centres (world): cast + fx + lightfx meet them here */
export const LEYE_AT: V3 = at(HQ, ...LEYE_L);
export const REYE_AT: V3 = at(HQ, ...REYE_L);
export const OUT_AT: V3 = at(HQ, ...OUT_L);
/** where the film strip passes through the splicer jaws (world; the scissors' snip point: cast's hands meet it) */
export const SNIP_AT: V3 = at(HQ, SPLICER_L[0], SPLICER_Y + 0.06, SPLICER_L[2]);

const smoothK = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
// ---------------- the bezel ring: drawEyeBezel's iris ring remapped radially onto a bulging 3D ring ----------------
const BZ = 1024, BZR = BZ / 2 / 1.36;
const bezelTex = () => { const t = ctex("ns_bezel", BZ, BZ, (g) => drawEyeBezel(g, BZ / 2, BZ / 2, BZR)); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const ringGeo = (r0: number, r1: number, bulge: number, na = 160, nr = 8) => {
  const P: number[] = [], U: number[] = [], I: number[] = [];
  for (let i = 0; i <= nr; i++) {
    const u = i / nr, r = r0 + (r1 - r0) * u, z = bulge * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 0.8) + 0.004, rho = (BZR * (1.0 + 0.35 * u)) / BZ;
    for (let j = 0; j <= na; j++) { const a = (j / na) * TAU; P.push(Math.cos(a) * r, Math.sin(a) * r, z); U.push(0.5 + Math.cos(a) * rho, 0.5 + Math.sin(a) * rho); }
  }
  for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + 1, c = a + na + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** the glass sheen: a soft diagonal glint top-left + a thin bright arc (transparent, NOINK) */
const glintTex = () => ctex("ns_glint", 512, 512, (g) => {
  g.save(); g.translate(256, 256); g.rotate(-0.7);
  const gr = g.createLinearGradient(0, -200, 0, -60); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.14)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(-300, -200, 600, 140);
  g.restore();
  g.lineCap = "round";
  g.strokeStyle = "rgba(255,255,255,0.42)"; g.lineWidth = 7; g.beginPath(); g.arc(256, 256, 226, Math.PI * 1.08, Math.PI * 1.36); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 4; g.beginPath(); g.arc(256, 256, 226, Math.PI * 1.42, Math.PI * 1.5); g.stroke();
});
type Screen = { dyn: Dyn; S: number; side: number; grp: THREE.Group };

// ---------------- the film strip texture: dark base, sprocket holes, frames = tiny mirror pictures ----------------
const FILM_W = 0.075, FILM_REP = 0.32;   // ribbon width (m); metres of strip per texture repeat (5 frames)
const filmTex = () => {
  const t = ctex("ns_film", 128, 512, (g) => {
    g.fillStyle = "#1a1418"; g.fillRect(0, 0, 128, 512);
    const th = filmThumb(256);
    for (let k = 0; k < 5; k++) {
      const y0 = k * 102.4 + 8;
      g.drawImage(th, 24, y0, 80, 86); g.fillStyle = "rgba(255,240,220,0.12)"; g.fillRect(24, y0, 80, 86);
      g.strokeStyle = "#0c080a"; g.lineWidth = 3; g.strokeRect(24, y0, 80, 86);
      for (let s = 0; s < 4; s++) for (const x of [6, 110]) { g.fillStyle = "#f2e8dc"; g.beginPath(); g.roundRect(x, y0 + s * 25.6 + 6, 12, 14, 3); g.fill(); }
    }
    g.fillStyle = "rgba(255,190,120,0.16)"; g.fillRect(0, 0, 128, 512);
  });
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; return t;
};
/** a flat ribbon along points with per-point face normals (width FILM_W); v = arc length / FILM_REP (+ v0) */
const ribbon = (pts: THREE.Vector3[], nrm: THREE.Vector3[], P: Float32Array, U: Float32Array, v0 = 0, vdir = 1) => {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], T = b.clone().sub(a).normalize();
    const side = new THREE.Vector3().crossVectors(T, nrm[i]).normalize().multiplyScalar(FILM_W / 2), p = pts[i];
    if (i) s += p.distanceTo(pts[i - 1]);
    P.set([p.x - side.x, p.y - side.y, p.z - side.z, p.x + side.x, p.y + side.y, p.z + side.z], i * 6);
    const v = v0 + vdir * (s / FILM_REP);
    U.set([0, v, 1, v], i * 4);
  }
};
const ribbonGeo = (n: number) => {
  const g = new THREE.BufferGeometry(), I: number[] = [];
  for (let i = 0; i < n - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 4), 2)); g.setIndex(I);
  return g;
};
/** the strip's cut state (shot 7, frame f): part 0..1+ (the cut ends sprung apart), curl 0..1 (the ends curl up), tapes =
 *  patches stuck on so far, tapeK = the newest patch's fade-in, run = video frames the film has been running (it stops while
 *  parted). Exported so cast / fx can sync (the scissors close on SNIPS, the cut is on BLACKOUTS). */
export const stripAt = (id: number, f: number) => {
  if (id !== 7) return { part: 0, curl: 0, tapes: 0, tapeK: 0, run: f };
  let part = 0, tapes = 0, tapeK = 0, curl = 0, stop = 0;
  for (let i = 0; i < BLACKOUTS.length; i++) {
    const [a, b] = BLACKOUTS[i];
    stop += Math.max(0, Math.min(f, b) - a);
    if (i === 0) {
      // the long cut: spring apart 663-667 (overshoot), curl, ends drawn together 700-707, the tape patch fades in 704-711
      if (f >= a && f < b) { const tau = (f - a) / FPS; part = Math.min(1.12, 1 - Math.exp(-tau * 9) * Math.cos(tau * 22)) * (1 - smoothK((f - 700) / 7)); curl = smoothK((f - a) / 8) * (1 - smoothK((f - 698) / 8)); }
      if (f >= 704) { tapes = 1; tapeK = smoothK((f - 704) / 7); }
    } else {
      // rapid snips: apart (2 drawings), together again after the 3rd frame + one more patch
      if (f >= a && f < b) { const k = f - a; part = k === 0 ? 0.7 : k === 1 ? 1 : 0.55; curl = k === 0 ? 0.45 : 0.8; }
      if (f >= b) { tapes = i + 1; tapeK = Math.min(1, (f - b + 1) / 2); }
    }
  }
  return { part, curl, tapes, tapeK, run: f - stop };
};
const BENCH_N = 30;

export class Body {
  root = new THREE.Group();
  private scr: Screen[] = [];
  private film = new THREE.Group();
  private drapes: { m: THREE.Mesh; base: Float32Array }[] = [];
  private half: THREE.Mesh[] = [];
  private tapes: THREE.Mesh[] = [];
  constructor() {
    const R = this.root, btex = bezelTex(), glint = glintTex();
    const defs: [V3, number, number, number][] = [[LEYE_AT, EYE_SD, -1, 1024], [REYE_AT, EYE_SD, 1, 1024], [OUT_AT, OUT_D, 0, 2048]];
    for (const [c, d, side, S] of defs) {
      const grp = new THREE.Group(); grp.position.set(...c); R.add(grp);
      const r = d / 2, eye = side !== 0, r1 = eye ? r * 1.25 : r * 1.17;   // ring widths keep the OUTPUT bezel clear of the eye bezels (they nearly kiss)
      const B = new Batch(0.3);
      // housing: a dark plum drum set into the wall, a brass trim + rivets round the bezel, a dark gasket at the glass edge
      B.add(new THREE.CylinderGeometry(r1 + 0.03, r1 + 0.045, 0.075, 96).rotateX(Math.PI / 2).translate(0, 0, -0.04), "#2a2036", "gloss");
      B.add(new THREE.TorusGeometry(r1 + 0.012, 0.02, 12, 120), "#e2b04a", "brass");
      const nRiv = eye ? 12 : 16;
      for (let k = 0; k < nRiv; k++) { const a = (k / nRiv) * TAU + 0.13; B.add(sph(0.012, Math.cos(a) * (r1 + 0.012), Math.sin(a) * (r1 + 0.012), 0.018, 1, 1, 0.7, 10), "#f2d27a", "brass"); }
      B.add(new THREE.TorusGeometry(r + 0.006, 0.012, 10, 120).translate(0, 0, 0.004), "#241726", "gloss");
      B.build(grp);
      const ring = new THREE.Mesh(ringGeo(r + 0.012, r1, eye ? 0.045 : 0.055), tmat(btex, "gloss", 0.42)); ring.frustumCulled = false; ring.receiveShadow = true; grp.add(ring);
      const dyn = new Dyn(S, S);
      const pic = new THREE.Mesh(new THREE.CircleGeometry(r + 0.008, 128), new THREE.MeshBasicMaterial({ map: dyn.tex, toneMapped: false, fog: false })); pic.frustumCulled = false; grp.add(pic);
      const gl = new THREE.Mesh(new THREE.CircleGeometry(r + 0.008, 96), new THREE.MeshBasicMaterial({ map: glint, transparent: true, depthWrite: false, toneMapped: false, fog: false })); gl.position.z = 0.006; gl.layers.set(NOINK); gl.renderOrder = 3; gl.frustumCulled = false; grp.add(gl);
      this.scr.push({ dyn, S, side, grp });
    }
    // ================= THE FILM STRIP (shot 7) =================
    R.add(this.film);
    const ftx = filmTex();
    const fm = new THREE.MeshLambertMaterial({ map: ftx, side: THREE.DoubleSide, emissive: new THREE.Color(0.3, 0.28, 0.3), emissiveMap: ftx });
    const H = (x: number, y: number, z: number) => new THREE.Vector3(HQ[0] + x, HQ[1] + y, HQ[2] + z);
    const Bf = new Batch(0.3);
    for (const s of [-1, 1]) {
      const c = s < 0 ? LEYE_L : REYE_L, er = (EYE_SD / 2) * 1.25;
      // from behind the eye bezel's outer-lower rim, down the wall outside the OUTPUT bezel, round the roller, to the bench end
      const ctrl: [V3, V3][] = [
        [[c[0] + s * er * 0.55, c[1] - er * 0.55, -2.958], [0, 0, 1]],
        [[s * 1.19, 3.1, -2.95], [0, 0, 1]],
        [[s * 1.25, 2.3, -2.94], [0, 0, 1]],
        [[s * 1.27, 1.5, -2.93], [0, 0, 1]],
        [[s * 1.27, 1.34, -2.82], [0, 0.7, 1]],
        [[s * 1.2, 1.28, -2.4], [0, 1, 0.5]],
        [[s * 1.06, 1.2, -1.85], [0, 1, 0.3]],
        [[s * 0.9, 1.115, -1.35], [0, 1, 0.1]],
      ];
      const curve = new THREE.CatmullRomCurve3(ctrl.map(([p]) => H(...p)), false, "centripetal");
      const n = 110, pts: THREE.Vector3[] = [], nr: THREE.Vector3[] = [];
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1), p = curve.getPointAt(u); pts.push(p);
        const fi = u * (ctrl.length - 1), i0 = Math.floor(fi), i1 = Math.min(ctrl.length - 1, i0 + 1), w = fi - i0;
        nr.push(new THREE.Vector3(...ctrl[i0][1]).lerp(new THREE.Vector3(...ctrl[i1][1]), w).normalize());
      }
      const g = ribbonGeo(n), U = g.getAttribute("uv").array as Float32Array;
      ribbon(pts, nr, g.getAttribute("position").array as Float32Array, U); g.computeVertexNormals();
      const m = new THREE.Mesh(g, fm); m.frustumCulled = false; m.castShadow = false; this.film.add(m); this.drapes.push({ m, base: U.slice() });
      // the brass wall roller on a dark bracket; the bench-end guide post + roller
      const rx = s * 1.27, ry = 1.4;
      Bf.add(new THREE.CylinderGeometry(0.05, 0.05, 0.11, 24).rotateZ(Math.PI / 2).translate(HQ[0] + rx, ry, -2.86), "#e2b04a", "brass");
      Bf.add(new THREE.BoxGeometry(0.03, 0.16, 0.12).translate(HQ[0] + rx + s * 0.07, ry, -2.92), "#3a3044", "gloss");
      Bf.add(new THREE.CylinderGeometry(0.014, 0.014, 0.08, 10).rotateZ(Math.PI / 2).translate(HQ[0] + rx + s * 0.035, ry, -2.86), "#5a4a3a", "gloss");
      Bf.add(new THREE.CylinderGeometry(0.016, 0.022, SPLICER_Y + 0.11 - 0.92, 12).translate(HQ[0] + s * 0.9, (0.92 + SPLICER_Y + 0.11) / 2 + 0.0, HQ[2] - 1.35), "#cfd4de", "chrome");
      Bf.add(new THREE.CylinderGeometry(0.034, 0.034, FILM_W + 0.03, 20).rotateX(Math.PI / 2).rotateY(Math.PI / 2).translate(HQ[0] + s * 0.9, 1.08, HQ[2] - 1.35), "#e2b04a", "brass");
      Bf.add(new THREE.SphereGeometry(0.02, 12, 8).translate(HQ[0] + s * 0.9, 1.08, HQ[2] - 1.35 + (FILM_W + 0.03) / 2), "#cfd4de", "chrome");
    }
    Bf.build(this.film);
    // the bench-top run: two halves (left feed, right feed) meeting in the splicer jaws at SNIP_AT
    for (let s = 0; s < 2; s++) { const m = new THREE.Mesh(ribbonGeo(BENCH_N), fm); m.frustumCulled = false; this.film.add(m); this.half.push(m); }
    // the tape patches (translucent amber, NOINK), one per finished cut, each a little askew
    for (let k = 0; k < BLACKOUTS.length; k++) {
      const tm = new THREE.MeshLambertMaterial({ color: "#fff0b0", transparent: true, opacity: 0.72, depthWrite: false, emissive: new THREE.Color(0.62, 0.54, 0.26) });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(k ? 0.055 + 0.006 * k : 0.11, FILM_W + (k ? 0.03 : 0.05)), tm);   // (QA2 A#3) the first (big) patch reads on the strip m.rotation.set(-Math.PI / 2, 0, [0, 0.32, -0.26, 0.55][k]);
      m.position.set(SNIP_AT[0] + [0, 0.012, -0.014, 0.004][k], SNIP_AT[1] + 0.006 + k * 0.0015, SNIP_AT[2] + [0, 0.004, -0.006, 0.002][k]); m.layers.set(NOINK); m.renderOrder = 5; m.frustumCulled = false;
      this.film.add(m); this.tapes.push(m);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** the bench-top halves at a cut state (the film lies flat on the splicer's track, through SNIP_AT) */
  private benchStrip(part: number, curl: number, run: number) {
    const y = SNIP_AT[1] + 0.002, z = SNIP_AT[2];
    for (let s = 0; s < 2; s++) {
      const sd = s ? 1 : -1, m = this.half[s], P = m.geometry.getAttribute("position").array as Float32Array, U = m.geometry.getAttribute("uv").array as Float32Array;
      const gap = 0.002 + 0.06 * part, x0 = sd * 0.9, x1 = sd * gap, cl = 0.15 * Math.min(1, curl + part * 0.25);
      const pts: THREE.Vector3[] = [], nr: THREE.Vector3[] = [];
      // from the guide roller's top (y 1.114, z -1.35 local) down onto the bench top, then flat to the cut end (curling up if cut)
      const L = Math.abs(x1 - x0);
      for (let i = 0; i < BENCH_N; i++) {
        const u = i / (BENCH_N - 1), d = u * L, fromEnd = L - d;
        if (fromEnd < cl && cl > 0.004) {
          const a = ((cl - fromEnd) / cl) * 2.4 * Math.min(1, curl + 0.25), rad = cl / 2.4, ox = x1 - sd * cl;
          pts.push(new THREE.Vector3(HQ[0] + ox + sd * Math.sin(a) * rad, y + (1 - Math.cos(a)) * rad, z)); nr.push(new THREE.Vector3(-sd * Math.sin(a), Math.cos(a), 0));
        } else {
          const k = smoothK(d / 0.16);
          pts.push(new THREE.Vector3(HQ[0] + x0 + (x1 - x0) * u, y + (1 - k) * (1.114 - y), HQ[2] - 1.35 + (z - (HQ[2] - 1.35)) * k)); nr.push(new THREE.Vector3(0, 1, 0.25 * (1 - k)).normalize());
        }
      }
      ribbon(pts, nr, P, U, run / 30, 1);
      m.geometry.getAttribute("position").needsUpdate = true; m.geometry.getAttribute("uv").needsUpdate = true; m.geometry.computeVertexNormals();
    }
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.root.visible = SHOTS[id - 1].place === "hq";
    if (!this.root.visible) return;
    const F = filterAt(id, t), S = spliceAt(id, t), q = (v: number, n: number) => Math.round(v * n) / n;
    // ---- screen states ----
    const alert = id === 3 ? Math.min(1, F.back) : 0, blink = Math.floor(f / 6) % 2;
    const lastB = BLACKOUTS[BLACKOUTS.length - 1][1];
    for (const sc of this.scr) {
      const eye = sc.side !== 0;
      let st: ScrState;
      if (id === 7) {
        const mix = eye ? smoothK((f - lastB) / 8) : 0, dusk = !eye && f >= lastB;
        st = { pic: dusk ? "dusk" : "mirror", side: sc.side, mix: q(mix, 8), nose: 0, noseW: 0, dbl: 0, ring: 0, ringPh: 0, erase: 0, alert: 0, blink: 0, smear: eye ? q(S.jump, 10) : 0, black: eye ? 0 : S.black, grain: S.black ? Math.floor(f / 2) : 0 };
      } else {
        // the nose: eyes normal size until the erase, OUTPUT a faint double image; after "said": HUGE (scales with back)
        const erased = F.erase >= 1, back = F.back;
        let nose = 0, w = 0, dbl = 0;
        if (eye) { if (!erased) { nose = 0.92; w = 0.62; } if (back > 0.001) { nose = 0.95; w = 0.62 * 1.32 * back; } }   // (QA B#12) capped: tip + nostrils + contour stay in the glass
        else { if (!erased) { nose = 0.5; w = 0.72; dbl = 1; } if (back > 0.001) { nose = 0.95; w = 0.84 * back; dbl = 0.3; } }
        st = { pic: "park", side: sc.side, mix: 0, nose, noseW: q(w, 200), dbl, ring: eye ? q(F.see, 20) : 0, ringPh: F.see > 0.01 ? q((((f - 104) / 12) % 1 + 1) % 1, 12) : 0, erase: F.erase > 0 && F.erase < 1 ? q(F.erase, 60) : 0, alert: q(alert, 10), blink: alert > 0.01 ? blink : 0, smear: 0, black: 0, grain: 0 };
      }
      sc.dyn.set(JSON.stringify(st), (g) => drawScreen(g, sc.S, st));
    }
    // ---- the film strip ----
    this.film.visible = id === 7;
    if (id === 7) {
      const st = stripAt(id, f), v0 = st.run / 30;
      for (const d of this.drapes) { const U = d.m.geometry.getAttribute("uv").array as Float32Array; for (let i = 0; i < U.length; i += 2) U[i + 1] = d.base[i + 1] - v0; d.m.geometry.getAttribute("uv").needsUpdate = true; }
      this.benchStrip(st.part, st.curl, st.run);
      this.tapes.forEach((m, k) => { const on = k < st.tapes - 1 ? 1 : k === st.tapes - 1 ? st.tapeK : 0; m.visible = on > 0.01; (m.material as THREE.MeshLambertMaterial).opacity = 0.72 * on; m.scale.setScalar(0.6 + 0.4 * on); });
    }
  }
}
