// OWNER: agent a (sets). THE HEART ROOM (local to CHEST, sets_layout CHESTD; shot 5 "heart", entered through THE PORTAL 724-760).
//   OUTSIDE (the portal's inn face, seen 736-748 as the camera pushes in): BEAN's TEE as a giant fabric wall (red, cream stripes) with the
//     THICK BRASS PORTHOLE (PORT_STYLE: cast's drawn peek window matches it): a bevelled lathe ring, 12 rivets, ink rims, a faint glass tint +
//     a glint arc that fade as the lens nears; the open centre lets the camera fly through.
//   INSIDE: a cosy velvet chamber: a barrel VAULT (side walls x +-ROOM_HW, springing at SPRING_Y, crown CROWN_Y) with cream RIB ARCHES +
//     warm BULBS (BULBS, lit by lightfx HeartFx), a dado rail, the quilted floor, a velvet-skirted STAGE DRUM under HEART_L (top = HEART_L y),
//     a gilt PLAQUE behind THE BEAT COUNTER (body) at ODO_L, a heart sconce balancing it on the left. Corners fall to blue-violet (vertex AO),
//     never black. The shell casts no shadows (the room is closed: the sun rig would black it out); floor + stage receive the cards'.
// C5heart sees ~x +-1.3 of the back wall (y 0.2..2.8): the vault's curve shows in its upper corners; nothing readable in the top-left.
import * as THREE from "three";
import { CHEST, RL_PAL } from "./story";
import { CHESTD } from "./sets_layout";
import { Bat, TRS } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import * as GT from "./sets_gdtex";

/** THE PORTHOLE's look (cast's drawn PEEK WINDOW matches it at the dissolve). Radii as fractions of the diameter (PORT_D / CHEST_WIN_D). */
export const PORT_STYLE = {
  outer: 0.5, opening: 0.36, rivetR: 0.43, rivets: 12, rivetSize: 0.02, inkW: 0.012,
  brass: RL_PAL.brass, brassHi: "#ffe08a", brassDk: RL_PAL.brassDk, ink: RL_PAL.ink, glass: RL_PAL.glass,
  /** the glint arc (radians, 0 = screen-right, counter-clockwise) */ glint: [2.05, 2.85] as [number, number],
  /** BEAN's tee around it (giant wall): red, cream stripe; the stripe period on the wall (m) */ tee: "#ff6a4a", stripe: "#fff0d8", stripePeriod: 0.527, /** (cam pass) measured on BEAN's card: stripe period = 0.351 x the window's outer diameter (x PORT_D 1.5); a cream stripe centre 0.28 period BELOW the window centre */ stripePhase: 0.54,
};
export const ROOM_HW = 2.2, SPRING_Y = 1.2, CROWN_Y = 2.9;
const D = CHESTD, ZB = D.roomZ, ZF = D.port[2];
const C = (h: string) => new THREE.Color(h);
const INK = RL_PAL.ink;
/** the vault's inner profile: x -> ceiling y (side walls below SPRING_Y) */
const archY = (x: number) => SPRING_Y + (CROWN_Y - SPRING_Y) * Math.sqrt(Math.max(0, 1 - (x / ROOM_HW) ** 2));
/** the bulbs (local): along the rib arches + the sconce, for lightfx's glows */
export const BULBS: THREE.Vector3[] = [];
const RIB_Z = [ZB + 0.16, 0.55, 2.35, ZF - 0.22];

const MC = new Map<string, THREE.Material>();
const lm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key);
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
const rep = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
/** the vault's profile polyline (left floor -> over the crown -> right floor), inset by `ins` toward the room */
const profile = (n: number, ins = 0): THREE.Vector2[] => {
  const pts: THREE.Vector2[] = [], hw = ROOM_HW - ins, sy = SPRING_Y, cy = CROWN_Y - ins;
  const nw = Math.max(2, Math.round(n * 0.18)), na = n - 2 * nw;
  for (let i = 0; i < nw; i++) pts.push(new THREE.Vector2(-hw, (sy * i) / nw));
  for (let i = 0; i <= na; i++) { const a = Math.PI - (Math.PI * i) / na; pts.push(new THREE.Vector2(hw * Math.cos(a), sy + (cy - sy) * Math.sin(a))); }
  for (let i = nw - 1; i >= 0; i--) pts.push(new THREE.Vector2(hw, (sy * i) / nw));
  return pts;
};
/** blue-violet corner AO tint */
const AO = C("#8478c8");
const smoothK = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
const aoCol = (k: number, out: THREE.Color) => out.setRGB(1, 1, 1).lerp(AO, Math.min(0.62, Math.max(0, k)));
const heartShape = (k: number, rev = false) => {
  const s = rev ? new THREE.Path() : new THREE.Shape(), q = rev ? -1 : 1;
  s.moveTo(0, -k); s.bezierCurveTo(-q * k * 1.6, k * 0.2, -q * k * 0.55, k * 1.25, 0, k * 0.45); s.bezierCurveTo(q * k * 0.55, k * 1.25, q * k * 1.6, k * 0.2, 0, -k);
  return s;
};

export class ChestShell {
  root = new THREE.Group();
  private glass: THREE.MeshBasicMaterial; private glint: THREE.MeshBasicMaterial;
  constructor() {
    const g = this.root;
    g.position.set(...CHEST);
    const tmp = new THREE.Color();

    // ============================================================ THE VAULT (side walls + barrel ceiling, z ROOM_Z .. the front wall)
    {
      const P = profile(64), nz = 24, pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
      const L: number[] = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
      for (let j = 0; j <= nz; j++) {
        const z = ZB + ((ZF - ZB) * j) / nz;
        for (let i = 0; i < P.length; i++) {
          const p = P[i];
          pos.push(p.x, p.y, z); uv.push(L[i], z);
          const floorAO = Math.exp(-p.y / 0.35) * 0.45, backAO = Math.exp(-(z - ZB) / 0.6) * 0.3, frontAO = Math.exp(-(ZF - z) / 0.8) * 0.3;
          const topAO = Math.max(0, (p.y - 2.3) / 0.6) * 0.25;
          aoCol(floorAO + backAO + frontAO + topAO, tmp); col.push(tmp.r, tmp.g, tmp.b);
        }
      }
      const n = P.length;
      for (let j = 0; j < nz; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, c, b, b, c, d); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, lm("rlRoomVault", { map: rep(GT.roomWallTex()), vertexColors: true, side: THREE.DoubleSide })));
    }
    // ============================================================ THE BACK WALL + THE FRONT WALL (profile-shaped; the front has the porthole hole)
    const wallShape = (hole: [number, number, number]) => {
      const s = new THREE.Shape(profile(64));
      { const h = new THREE.Path(); h.absarc(hole[0], hole[1], hole[2], 0, Math.PI * 2, true); s.holes.push(h); }
      const geo = new THREE.ShapeGeometry(s, 48), pp = geo.getAttribute("position"), cc: number[] = [];
      for (let i = 0; i < pp.count; i++) {
        const x = pp.getX(i), y = pp.getY(i), dEdge = Math.max(0, Math.min(ROOM_HW - Math.abs(x), archY(x) - y));
        aoCol(Math.exp(-dEdge / 0.32) * 0.5 + Math.exp(-y / 0.3) * 0.15, tmp); cc.push(tmp.r, tmp.g, tmp.b);
      }
      geo.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3));
      return geo;
    };
    {
      // the back wall: a fine grid squeezed under the vault (so its soft vignette AO is smooth: lit behind the heart, violet at the edges)
      const bg = new THREE.PlaneGeometry(1, 1, 44, 36), bp = bg.getAttribute("position"), bu = bg.getAttribute("uv"), bc: number[] = [];
      for (let i = 0; i < bp.count; i++) {
        const x = bp.getX(i) * 2 * ROOM_HW, y = (bp.getY(i) + 0.5) * archY(x);
        bp.setXYZ(i, x, y, 0); bu.setXY(i, x, y);
        const dEdge = Math.max(0, Math.min(ROOM_HW - Math.abs(x), archY(x) - y)), cx = x / 1.6, cyy = (y - 1.1) / 1.5;
        aoCol(Math.exp(-dEdge / 0.32) * 0.45 + Math.exp(-y / 0.3) * 0.15 + 0.42 * smoothK(Math.hypot(cx, cyy) - 0.35), tmp); bc.push(tmp.r, tmp.g, tmp.b);
      }
      bg.setAttribute("color", new THREE.Float32BufferAttribute(bc, 3)); bg.computeVertexNormals();
      const back = new THREE.Mesh(bg, lm("rlRoomBack", { map: rep(GT.roomWallTex()), vertexColors: true })); back.position.z = ZB; g.add(back);
      const front = new THREE.Mesh(wallShape([0, D.port[1], 0.6]), lm("rlRoomFront", { map: rep(GT.roomWallTex()), vertexColors: true, side: THREE.DoubleSide }));
      front.position.z = ZF - 0.003; g.add(front);
    }
    // ============================================================ THE FLOOR (quilted)
    {
      const geo = new THREE.PlaneGeometry(2 * ROOM_HW, ZF - ZB, 22, 30).rotateX(-Math.PI / 2).translate(0, 0, (ZF + ZB) / 2);
      const pp = geo.getAttribute("position"), uv = geo.getAttribute("uv"), cc: number[] = [];
      for (let i = 0; i < pp.count; i++) {
        const x = pp.getX(i), z = pp.getZ(i);
        uv.setXY(i, x * 0.9, z * 0.9);
        const dEdge = Math.min(ROOM_HW - Math.abs(x), z - ZB, ZF - z);
        aoCol(Math.exp(-dEdge / 0.4) * 0.55, tmp); cc.push(tmp.r, tmp.g, tmp.b);
      }
      geo.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3));
      const fl = new THREE.Mesh(geo, lm("rlQuilt", { map: rep(GT.quiltTex()), vertexColors: true }));
      fl.position.y = D.groundY; fl.receiveShadow = true; g.add(fl);
    }
    // ============================================================ RIBS, DADO RAIL, SKIRTING, BULBS, THE STAGE, THE PLAQUE, THE SCONCE
    const rib = lm("rlRib", { color: RL_PAL.rib }), ribDk = lm("rlRibDk", { color: "#f2c8b8" }), gold = lm("rlGilt", { color: "#f2c24a" });
    const bulbM = new THREE.MeshBasicMaterial({ color: C("#fff2c8").multiplyScalar(1.25), fog: false });
    const bat = new Bat(), bulbs = new Bat();
    for (const z of RIB_Z) {
      const P = profile(64, 0.07).map((p) => new THREE.Vector3(p.x, p.y, z));
      const curve = new THREE.CatmullRomCurve3(P, false, "centripetal"), dz = z > 0 ? -1 : 1;
      bat.add(new THREE.TubeGeometry(curve, 120, 0.075, 10, false), rib);
      bat.add(new THREE.TubeGeometry(curve, 120, 0.04, 8, false), ribDk, TRS(0, 0, dz * 0.07));            // a second, thinner moulding
      // the keystone: a little pink heart medallion at the crown
      bat.add(new THREE.ExtrudeGeometry(heartShape(0.11) as THREE.Shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }),
        lm("rlKey", { color: RL_PAL.heartHi }), TRS(0, CROWN_Y - 0.22, z + dz * 0.08 - (dz < 0 ? 0.05 : 0)));
      // bulbs along the rib (skipping the crown: the keystone sits there)
      for (let i = 1; i < 10; i++) {
        if (i === 5) continue;
        const a = Math.PI * (i / 10), x = (ROOM_HW - 0.2) * Math.cos(a), y = SPRING_Y + (CROWN_Y - 0.2 - SPRING_Y) * Math.sin(a), bz = z + dz * 0.1;
        bulbs.add(new THREE.SphereGeometry(0.035, 10, 8), bulbM, TRS(x, y, bz));
        bat.add(new THREE.CylinderGeometry(0.022, 0.026, 0.05, 8), gold, TRS(x + Math.cos(a) * 0.045, y + Math.sin(a) * 0.045, bz, 0, 0, a - Math.PI / 2));
        BULBS.push(new THREE.Vector3(x, y, bz));
      }
    }
    // the WAINSCOT under the dado on the back wall: deep raspberry panels with gilt beads
    for (let i = 0; i < 5; i++) {
      const w = (2 * ROOM_HW - 0.3) / 5, x0 = -ROOM_HW + 0.15 + i * w + 0.06, x1 = x0 + w - 0.12;
      bat.box(lm("rlWains", { color: "#c4506a" }), x0, 0.18, ZB, x1, 0.52, ZB + 0.025);
      bat.box(gold, x0, 0.5, ZB + 0.02, x1, 0.515, ZB + 0.032); bat.box(gold, x0, 0.185, ZB + 0.02, x1, 0.2, ZB + 0.032);
    }
    // the dado rail + skirting round the back + side walls
    for (const [y, h, d, m] of [[0.58, 0.05, 0.05, rib], [0.0, 0.12, 0.035, ribDk]] as [number, number, number, THREE.Material][]) {
      bat.box(m, -ROOM_HW + 0.02, y, ZB, ROOM_HW - 0.02, y + h, ZB + d);
      for (const s of [-1, 1]) bat.box(m, s > 0 ? ROOM_HW - d : -ROOM_HW, y, ZB, s > 0 ? ROOM_HW : -ROOM_HW + d, y + h, ZF);
    }
    // THE STAGE DRUM (top = HEART_L y): velvet skirt + gilt lips + a cream top with a pink ring, a little front step
    {
      const H = D.heart, top = H[1], R = 0.62;
      const sk = new THREE.Mesh(new THREE.CylinderGeometry(R, R + 0.03, top - 0.03, 48, 1, true), lm("rlSkirt", { map: GT.skirtTex() }));
      sk.position.set(H[0], (top - 0.03) / 2, H[2]); g.add(sk);
      bat.add(new THREE.TorusGeometry(R + 0.005, 0.028, 8, 64), gold, TRS(H[0], top - 0.025, H[2], 0, Math.PI / 2));
      bat.add(new THREE.TorusGeometry(R + 0.03, 0.02, 8, 64), gold, TRS(H[0], 0.02, H[2], 0, Math.PI / 2));
      const tm = new THREE.Mesh(new THREE.CircleGeometry(R + 0.01, 64).rotateX(-Math.PI / 2), lm("rlStageTop", { color: "#ffe6dc" }));
      tm.position.set(H[0], top - 0.002, H[2]); tm.receiveShadow = true; g.add(tm);
      const ring = new THREE.Mesh(new THREE.RingGeometry(R - 0.12, R - 0.08, 64).rotateX(-Math.PI / 2), lm("rlStageRing", { color: RL_PAL.heartHi }));
      ring.position.set(H[0], top + 0.001, H[2]); ring.receiveShadow = true; g.add(ring);
    }
    // THE PLAQUE behind THE BEAT COUNTER (body builds the counter at ODO_L): a gilt frame round a deep plum panel
    {
      // (QA-B B15) sized to the bigger counter (its body ~0.72 odoW tall, centred ~0.09 odoW above ODO_L)
      const w = D.odoW + 0.16, h = D.odoW * 0.72 + 0.17, O = [D.odo[0], D.odo[1] + D.odoW * 0.09, D.odo[2]], z = ZB + 0.005;
      bat.box(gold, O[0] - w / 2, O[1] - h / 2, z, O[0] + w / 2, O[1] + h / 2, z + 0.02);
      bat.box(lm("rlPlaque", { color: "#5a2a4a" }), O[0] - w / 2 + 0.045, O[1] - h / 2 + 0.045, z + 0.02, O[0] + w / 2 - 0.045, O[1] + h / 2 - 0.045, z + 0.025);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) bat.add(new THREE.SphereGeometry(0.022, 8, 6), gold, TRS(O[0] + sx * (w / 2 - 0.022), O[1] + sy * (h / 2 - 0.022), z + 0.025));
    }
    // THE SCONCE (left, balancing the counter): a gilt heart frame with a warm bulb
    {
      const sx = -1.05, sy = 1.72, z = ZB + 0.01, hs = heartShape(0.17) as THREE.Shape;
      hs.holes.push(heartShape(0.115, true) as THREE.Path);
      bat.add(new THREE.ExtrudeGeometry(hs, { depth: 0.03, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 }), gold, TRS(sx, sy, z));
      bat.add(new THREE.CylinderGeometry(0.03, 0.04, 0.1, 10), gold, TRS(sx, sy - 0.03, z + 0.07, 0, Math.PI / 2));
      bulbs.add(new THREE.SphereGeometry(0.05, 12, 10), bulbM, TRS(sx, sy + 0.01, z + 0.13));
      BULBS.push(new THREE.Vector3(sx, sy + 0.01, z + 0.14));
    }
    bat.build(g, false);
    bulbs.build(g, false, NOINK);

    // ============================================================ OUTSIDE: BEAN's TEE (a giant fabric wall) + THE BRASS PORTHOLE
    {
      // a polar mesh round the porthole (hole r 0.6 under the ring .. 8.5 m out): smooth chest roundness + a contact shade at the ring
      const pos: number[] = [], uv: number[] = [], cc: number[] = [], idx: number[] = [], nr = 40, na = 96, cy = D.port[1], per = PORT_STYLE.stripePeriod;
      for (let j = 0; j <= nr; j++) {
        const r = 0.6 + (8.5 - 0.6) * Math.pow(j / nr, 1.6);
        for (let i = 0; i <= na; i++) {
          const a = (i / na) * Math.PI * 2, x = r * Math.cos(a), y = cy + r * Math.sin(a);
          pos.push(x, y, 0); uv.push(x / per, (y - cy) / per + PORT_STYLE.stripePhase);
          const k = 0.84 + 0.2 * Math.exp(-(r * r) / 9) - 0.16 * Math.exp(-((r - 0.78) ** 2) / 0.006);
          cc.push(k, k * 0.97, k * 0.97);
        }
      }
      for (let j = 0; j < nr; j++) for (let i = 0; i < na; i++) { const a = j * (na + 1) + i, b = a + 1, c = a + na + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      pg.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3)); pg.setIndex(idx);
      const tee = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: rep(GT.teeWallTex()), vertexColors: true, fog: false, side: THREE.DoubleSide }));
      tee.position.z = ZF + 0.004; g.add(tee);
    }
    {
      const Dm = D.portD, Ro = Dm * PORT_STYLE.outer, Ri = Dm * PORT_STYLE.opening, cy = D.port[1], cz = ZF;
      // the ring: a lathe (axis -> z): the bore, a domed front face with a bevel, a back flange inside the room
      const pts = [
        [Ri, -0.13], [Ri, 0.1], [Ri + 0.02, 0.14], [Ri + 0.06, 0.165], [(Ri + Ro) / 2, 0.18], [Ro - 0.05, 0.165], [Ro - 0.012, 0.13], [Ro, 0.08],
        [Ro, 0.0], [Ro, -0.05], [Ro - 0.04, -0.09], [Ri + 0.08, -0.12], [Ri + 0.02, -0.13], [Ri, -0.13],
      ].map(([r, h]) => new THREE.Vector2(r, h));
      const ring = new THREE.Mesh(new THREE.LatheGeometry(pts, 96).rotateX(Math.PI / 2), lm("rlBrass", { color: PORT_STYLE.brass, emissive: C("#3a2408"), side: THREE.DoubleSide }));
      ring.position.set(0, cy, cz); g.add(ring);
      const b2 = new Bat();
      for (let i = 0; i < PORT_STYLE.rivets; i++) {
        const a = (i / PORT_STYLE.rivets) * Math.PI * 2 + Math.PI / PORT_STYLE.rivets, r = Dm * PORT_STYLE.rivetR;
        b2.add(new THREE.SphereGeometry(Dm * PORT_STYLE.rivetSize, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), lm("rlRivet", { color: PORT_STYLE.brassHi }),
          TRS(r * Math.cos(a), cy + r * Math.sin(a), cz + 0.165, 0, Math.PI / 2));
      }
      b2.build(g, false);
      // ink rims (the drawn look)
      const inkM = new THREE.MeshBasicMaterial({ color: INK, fog: false });
      for (const [r, z, w] of [[Ro + 0.004, cz + 0.06, 0.016], [Ri - 0.002, cz + 0.1, 0.014]] as [number, number, number][]) {
        const t = new THREE.Mesh(new THREE.TorusGeometry(r, w, 6, 128), inkM); t.position.set(0, cy, z); t.layers.set(NOINK); g.add(t);
      }
      // the glass: a faint tint + a glint arc (both fade as the lens nears: the camera flies through the open centre)
      this.glass = new THREE.MeshBasicMaterial({ color: PORT_STYLE.glass, transparent: true, opacity: 0.1, depthWrite: false, fog: false });
      const gl = new THREE.Mesh(new THREE.CircleGeometry(Ri + 0.005, 64), this.glass); gl.position.set(0, cy, cz + 0.06); gl.layers.set(NOINK); gl.renderOrder = 6; g.add(gl);
      this.glint = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false, fog: false });
      const [a0, a1] = PORT_STYLE.glint;
      for (const [r0, r1, s0, s1] of [[Ri * 0.74, Ri * 0.84, a0, a1], [Ri * 0.62, Ri * 0.68, a0 + 0.15, a0 + 0.42]]) {
        const ar = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 32, 1, s0, s1 - s0), this.glint); ar.position.set(0, cy, cz + 0.062); ar.layers.set(NOINK); ar.renderOrder = 7; g.add(ar);
      }
    }
    this.root.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh) o.castShadow = false; });
  }
  update(_id: number, _t: number, _f: number, cam?: THREE.Camera) {
    // the glass fades out as the lens approaches the porthole (gone 1.2 m out: never a disc across the lens)
    let k = 1;
    if (cam) {
      const p = cam.position, d = Math.hypot(p.x - (CHEST[0] + D.port[0]), p.y - (CHEST[1] + D.port[1]), p.z - (CHEST[2] + ZF));
      k = p.z - CHEST[2] < ZF ? 0 : THREE.MathUtils.smoothstep(d, 1.2, 3.2);
    }
    this.glass.opacity = 0.1 * k; this.glint.opacity = 0.6 * k;
  }
}
