// OWNER: lead. THE MOON (cream-gold, sleepy, kind) + THE SQUARE FRAMES. Where: story MOONK (screen fractions of a reference camera) -> a world direction at D = 600, behind every hill and house (depth tested), so
// town, dunes and people cover it. moonsAt / framesAt = what is drawn at f (pure functions).
import * as THREE from "three";
import { Pen, mul } from "../bridge/toon";
import { NOINK } from "../bridge/ink";
import { V3, MO_PAL as P, MoonFace, moonFace, lowFace, moonShown, lowMoon, moonSeg, arcP, arcU, sideK, ARC_D, STAMPS, BEAT, MOON_TRUE, PEA, PRINT, PRINT_S, PRINT_TILT, hookSide, clockOf, smooth, ring, k1, win, clamp01, nightAt, FRAME_EV } from "./story";
import { CamB, camB0, ndc, visH, fromNdc, ASPECT } from "./fx_cam";
import { Dyn, canvasTex, glowSprite } from "./props_kit";
import { P2, thru, rgba, glow, local, fkey, cl01, rrect } from "./cast_mo_kit";
import { eye } from "./cast_mo_head";
export const MOON_D = 600;
type M1 = { p: V3; w: number; a: number; face: "hero" | "low" | "stamp"; glow: number };
const refB = (f: number): CamB => { const s = moonSeg(f); return camB0(s.ref < 0 ? f : s.ref); };
const put = (B: CamB, x: number, y: number, D = MOON_D): V3 => fromNdc(B, x * 2 - 1, 1 - 2 * y, D);
const wid = (B: CamB, d: number, D = MOON_D) => d * visH(B, D) * ASPECT;
export const moonsAt = (f: number): M1[] => {
  if (f >= 636 && f < 711 || f >= 109 && f < 140) return []; const B = refB(f), [x, y, d] = moonShown(f), out: M1[] = [{ p: put(B, x, y), w: wid(B, d), a: 1, face: "hero", glow: 1 }], l = lowMoon(f);
  if (l) { const go = arcU(f); if (f >= BEAT.go) STAMPS.forEach((u, i) => { if (i === 0 || go < u + 0.06) return; const [sx, sy] = arcP(u), k = Math.min(1, (go - u - 0.06) * 6) * (1 - smooth((f - BEAT.slide) / 8)); out.unshift({ p: put(B, sx, sy, MOON_D + 4 + i), w: wid(B, ARC_D, MOON_D + 4 + i), a: 0.5 * k, face: "stamp", glow: 0 }); });
    if (f >= BEAT.go) { const wk = smooth((f - 362) / 4); out.unshift({ p: put(B, l[0], l[1], MOON_D + 8), w: wid(B, l[2], MOON_D + 8), a: Math.min(1, go * 6) * (0.62 + 0.38 * wk), face: "low", glow: 0.5 * wk }); } }
  return out;
};
/** the pea moon's centre on the print (world) */
export const peaW = (): V3 => { const u = (PEA[0] - 0.5) * PRINT_S, h = (1 - PEA[1]) * PRINT_S; return [PRINT[0] + u, PRINT[1] + 0.012 + h * Math.cos(PRINT_TILT), PRINT[2] - h * Math.sin(PRINT_TILT) + 0.02]; };
type Fr = { p: V3; w: number; a: number; rot: number; top?: boolean };
const popK = (f: number, g: number) => 1 + ring(f, g, 0.16, 3, 0.9) + 0.5 * (1 - smooth((f - g + 4) / 4));
export const framesAt = (f: number): Fr[] => {
  if (hookSide(f)) return []; const out: Fr[] = [], B = camB0(f), [mx, my, md] = moonShown(f), K = 1.34;
  if (f >= 205 && f < 239) {
    // one frame stays round the photo's moon, its twin flies up ... click: the same size
    const W = peaW(), [nx, ny, d0] = ndc(B, W), s0 = (PEA[2] * PRINT_S * K) / (visH(B, d0) * ASPECT), a = smooth((f - 204) / 3), k0 = 1 + ring(f, 224, 0.2, 3, 0.9); out.push({ p: put(B, (nx + 1) / 2, (1 - ny) / 2, d0 - 0.03), w: wid(B, s0 * k0, d0 - 0.03), a, rot: 0, top: true });
    if (f >= BEAT.lift) { const u = clamp01((f - BEAT.lift) / (BEAT.click - BEAT.lift)), e = u * u * (3 - 2 * u), R = refB(f), [tx, ty] = ndc(B, put(R, mx, my)), X = (nx + 1) / 2 + ((tx + 1) / 2 - (nx + 1) / 2) * e + 0.05 * Math.sin(Math.PI * u), Y = (1 - ny) / 2 + ((1 - ty) / 2 - (1 - ny) / 2) * e, S = (s0 + (Math.max(MOON_TRUE, 0) * K - s0) * e) * (1 + 1.1 * Math.sin(Math.PI * Math.pow(u, 0.8))) * (f >= BEAT.click ? 1 + ring(f, BEAT.click, 0.3, 3, 0.9) : 1), D = d0 * Math.pow((MOON_D - 6) / d0, e); out.push({ p: put(B, X, Y, D), w: wid(B, S, D), a: 1, rot: 0.5 * Math.sin(Math.PI * u) * (1 - u) }); }
  } else if (f >= 239 && f < 303) {   // it fits, and fits, and fits
    let dy = 0, k = 1; for (const q of [257, 266, 275]) { dy += 0.085 * win(f, q - 1, q + 4, 2.5, 2.2); k += 0.13 * win(f, q - 1, q + 4, 2, 2) + ring(f, q + 4, -0.045, 2.6, 0.95); } out.push({ p: put(refB(f), mx, my + dy, MOON_D - 6), w: wid(refB(f), md * K * k, MOON_D - 6), a: 1, rot: 0 });
  } else if (f >= 303 && f < 411) { const l = lowMoon(f)!, R = refB(f), e = FRAME_EV.filter((q) => q.id === "pop"); ([[l, e[0].f], [[mx, my, md], e[1].f]] as [number[], number][]).forEach(([q, g]) => { if (f >= g - 3) out.push({ p: put(R, q[0], q[1], MOON_D - 6), w: wid(R, q[2] * K * popK(f, g) * (1 + ring(f, BEAT.same, 0.07, 3, 0.9)), MOON_D - 6), a: smooth((f - g + 4) / 3), rot: 0 }); });
  } else if (f >= 411 && f < 468) { const R = refB(f), off = f < 460 ? 0 : (f - 460) / 7; out.push({ p: put(R, f < 442 ? mx : 0.5, f < 442 ? my : 0.345, MOON_D - 6), w: wid(R, (f < 442 ? md : 0.27) * K * (1 + 0.9 * off * off), MOON_D - 6), a: 1 - smooth(off), rot: 0.25 * off });
  } else if (f >= 622 && f < 636) { const R = refB(f); out.push({ p: put(R, mx, my, MOON_D - 6), w: wid(R, 0.12 * K * 1.1 * popK(f, 626), MOON_D - 6), a: smooth((f - 622) / 3), rot: 0 }); }
  return out;
};
/** the little "=" between the two frames (391) */
export const equalAt = (f: number): number => (f < 389 || f >= 411 ? 0 : k1(f, [[389, 0], [391, 1.25], [394, 0.95], [397, 1]]));

// ---------------- painting ----------------
const S = 1024, R0 = 0.44;
/** the moon in a w x w canvas (radius R0 * w about the centre) */
export const paintMoon = (g: CanvasRenderingContext2D, w: number, o: MoonFace) => {
  const p = new Pen(g), k = (R0 * w) / 100; g.save(); g.translate(w / 2, w / 2); g.scale(k, k); g.lineCap = "round"; g.lineJoin = "round"; const ch = cl01(o.cheek);
  const disc: P2[] = Array.from({ length: 160 }, (_, i) => { const a = (i / 160) * Math.PI * 2, y = Math.sin(a), b = 1 + 0.075 * ch * Math.exp(-(((y - 0.3) / 0.3) ** 2)); return [Math.cos(a) * 100 * b, y * 100]; });
  p.poly(disc, P.moon, 0); p.clip(disc, () => {
    const q = g.createRadialGradient(-30, -38, 10, 0, 0, 118); q.addColorStop(0, "#fff7e0"); q.addColorStop(0.42, "#ffe5ac"); q.addColorStop(0.78, "#ffcd86"); q.addColorStop(1, "#f2a262"); g.fillStyle = q; g.fillRect(-120, -120, 240, 240);
    // flat soft crater patches, a lighter lower lip: they slide a little with the face
    const dx = 6 * o.turn; for (const [x, y, a, b, r] of [[-58, -52, 17, 13, -24], [-36, -74, 9, 6, -10], [56, -60, 20, 14, 20], [80, -24, 8, 11, 0], [-82, 2, 9, 14, 6], [62, 62, 17, 11, -28], [-54, 68, 15, 9, 22], [8, 84, 13, 6, 0], [28, -84, 7, 4, 0]] as number[][]) { p.ell(x + dx + 1.4, y + 1.8, a, b, rgba("#fff8da", 0.75), 0, 0, 360, r); p.ell(x + dx, y, a, b, rgba("#edbb70", 0.62), 0, 0, 360, r); p.ell(x + dx - a * 0.1, y - b * 0.14, a * 0.76, b * 0.66, rgba("#e6ab5e", 0.4), 0, 0, 360, r); }
    // a soft inner edge
    g.lineWidth = 7; g.strokeStyle = rgba("#fff6d2", 0.65); g.beginPath(); g.arc(3, 3.5, 97, Math.PI * 0.95, Math.PI * 1.75); g.stroke();
  });
  p.poly(disc, null, 0); g.lineWidth = 3.2; g.strokeStyle = P.moonInk; g.beginPath(); disc.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke();
  // THE FACE
  g.rotate(o.tilt); const fx = (u: number) => Math.sin(Math.asin(u) + 0.6 * o.turn) * 100, fy = 17 * o.pitch, sx = (u: number) => Math.max(0.6, Math.cos(Math.asin(u) + 0.6 * o.turn) / Math.cos(Math.asin(u))), lidC = "#f9d893";
  for (const sd of [-1, 1]) { const x = fx(sd * 0.56), b = Math.min(1.3, o.blush); glow(p, x, 22 + fy, 21 + 9 * ch, "#ff7f6e", 0.62 * b); if (ch > 0.1) { p.stroke(thru([x - sd * 15, 8 + fy], [x - sd * 21, 24 + fy], [x - sd * 14, 38 + fy], 8), 2.4, rgba(P.moonInk, 0.6 * ch)); p.ell(x - 5, 14 + fy, 6, 3.4, rgba("#ffffff", 0.75 * ch), 0, 0, 360, -20); } }
  for (const sd of [-1, 1]) { const ek = 0.72 * (1 + 0.24 * Math.min(1.2, o.eyeK)), x = fx(sd * 0.3); local(p, x, -8 + fy, 0, () => moonEye(p, o, lidC), ek * sx(sd * 0.3), ek); const y = -8 + fy - 25 - 0.55 * o.brow - 6 * o.eyeK; p.stroke(thru([x - 11, y + 2 + sd * 1.6], [x, y - 4], [x + 11, y + 2 - sd * 1.6], 8), 4.2, "#a9683a"); }
  const mx = fx(0), my = 27 + fy, kk = cl01(o.mk); g.save(); g.translate(mx, my);
  if (o.mouth === "o") p.ell(0, 3, 4 + 4.5 * kk, 4.5 + 6 * kk, P.oMouth, 3); else if (o.mouth === "purse") p.stroke(thru([-9, 4], [-1, 1.5], [7, 2], 8), 4.4); else if (o.mouth === "flat") p.stroke(thru([-9 + 3 * ch, 3], [0, 1.5], [9 - 3 * ch, 3], 8), 4.4); else if (o.mouth === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = (i / 24) * 2 - 1; q.push([u * 14, 2 + 2.6 * Math.sin(u * 5.6 + 0.7)]); } p.stroke(q, 4.4); } else { const W = 11 + 11 * kk * (o.mouth === "grin" ? 1.25 : 0.7), d = 3 + 8 * kk * (o.mouth === "grin" ? 1.2 : 0.8); p.stroke(thru([-W, -1], [0, d], [W, -1], 18), 4.8); for (const sd of [-1, 1]) p.stroke(thru([sd * (W - 3), -3.4], [sd * (W + 1.6), -2], [sd * (W + 2.4), 1.6], 5), 3); }
  g.restore(); g.restore(); void mul;
};
/** a big kind eye with a soft draping lid (its edge hangs in a curve: sleepy, never cross) */
const moonEye = (p: Pen, o: MoonFace, lidC: string) => {
  const lid = cl01(o.lid); if (o.happy > 0.5 || lid > 0.82) { eye(p, { wide: 1, happy: o.happy, look: o.look }, lid > 0.82 ? 1 : 0, 1, lidC, 1); return; }
  const E: P2[] = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; return [25 * Math.cos(a), 28 * Math.sin(a)]; }); eye(p, { wide: 1, happy: o.happy, look: [o.look[0], Math.max(o.look[1], lid * 0.75 - 0.1)] }, 0, 1, lidC, 1.12); if (lid < 0.04) return;
  const y0 = -29 + 40 * lid, dp = 11, edge = thru([-31, y0 + 1], [0, y0 + dp], [31, y0 + 1], 18); p.clip(E.map(([x, y]) => [x * 1.09, y * 1.08] as P2), () => { p.poly([[-34, -40], ...edge, [34, -40]], lidC, 0); p.stroke(edge, 5.4); }); p.poly(E, null, 0); const g = p.g; g.lineWidth = 5; g.strokeStyle = "#241726"; g.beginPath(); E.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke();
};
/** the soft square frame (a camera's viewfinder: cream, thick, four corner marks) */
const frameTex = () => canvasTex("moFrame", 512, 512, (g) => {
  const p = new Pen(g), q = rrect(34, 34, 478, 478, 74, 14); g.lineJoin = "round"; g.lineCap = "round"; g.fillStyle = "rgba(255,248,220,0.1)"; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
  p.stroke([...q, q[0], q[1]], 38, "#2a1a3c"); p.stroke([...q, q[0], q[1]], 22, "#fff6dc"); for (const [x, y] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) { const c: P2 = [256 + x * 222, 256 + y * 222], t: P2 = [c[0] - x * 34, c[1] - y * 34]; void t; } for (const [a, b] of [[34, 34], [478, 34], [478, 478], [34, 478]] as P2[]) { const sx = a < 256 ? 1 : -1, sy = b < 256 ? 1 : -1, k = 74 * 0.3; p.stroke(thru([a, b + sy * 92], [a + sx * k, b + sy * k], [a + sx * 92, b], 16), 22, "#ff8a5c"); }
});
const plane = (order: number, map: THREE.Texture | null) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, toneMapped: true })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m; };
export class Moon {
  root = new THREE.Group(); private hero = new Dyn(S, S); private low = new Dyn(512, 512); private stp = new Dyn(512, 512); private m: THREE.Mesh[]; private gl: THREE.Sprite[]; private fr: THREE.Mesh[]; private eq: THREE.Mesh;
  constructor() {
    this.m = [0, 1, 2, 3].map((i) => plane(-0.5 + i * 0.01, null)); this.fr = [0, 1].map((i) => plane(-0.4 + i * 0.01, frameTex())); this.gl = [0, 1].map(() => { const s = glowSprite("moon", "rgba(255,226,150,0.75)", "rgba(255,170,90,0.26)"); s.renderOrder = -0.55; return s; }); this.root.add(...this.gl, ...this.m, ...this.fr);
    this.eq = plane(-0.3, canvasTex("moEq", 256, 256, (g) => { const p = new Pen(g); g.lineCap = "round"; for (const [w, c] of [[70, "#2a1a3c"], [44, "#ffd23a"]] as [number, string][]) for (const y of [78, 178]) p.stroke([[60, y], [196, y]], w, c); })); this.root.add(this.eq);
  }
  /** the hero's canvas (the lab board shows it too) */
  heroTex(f: number) { const o = moonFace(f); this.hero.set(fkey(o), (g) => paintMoon(g, S, o)); return this.hero.tex; }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const L = moonsAt(f), n = nightAt(f), g = hookSide(f) ? clockOf(f) : f; this.gl.forEach((s) => (s.visible = false)); let gi = 0;
    this.m.forEach((m, i) => { const q = L[i]; m.visible = !!q && q.a > 0.01; if (!m.visible) return; const mt = m.material as THREE.MeshBasicMaterial, fc = q.face === "hero" ? moonFace(f) : lowFace(q.face === "low" ? f : 340);
      const t = q.face === "hero" ? this.heroTex(f) : ((d: Dyn) => { d.set(fkey(fc), (c) => paintMoon(c, 512, fc)); return d.tex; })(q.face === "low" ? this.low : this.stp); if (mt.map !== t) { mt.map = t; mt.needsUpdate = true; } mt.opacity = q.a; const lum = 1.04 + 0.14 * n; mt.color.setRGB(lum, lum * (0.985 + 0.015 * n), lum * (0.93 + 0.07 * n));
      m.position.set(...q.p); m.quaternion.setFromRotationMatrix(cam.matrixWorld); const roll = cam.userData.roll ?? 0; if (roll) m.rotateZ(-roll); const w = q.w / (2 * R0); m.scale.set(w * (1 - 0.7 * fc.sq), w * (1 + fc.sq), 1);
      if (q.glow > 0.01 && gi < 2) { const s = this.gl[gi++]; s.visible = true; s.position.set(q.p[0] * 1, q.p[1], q.p[2]).sub(cam.position).multiplyScalar(1.02).add(cam.position); const z = q.w * (2.15 + 0.03 * Math.sin(g * 0.12)); s.scale.set(z, z, 1); s.material.opacity = q.glow * (0.62 + 0.3 * n) * (q.w / (visHw(cam) || 1) > 1.05 ? 0.7 : 1); } });
    const F = framesAt(f); this.fr.forEach((m, i) => { const q = F[i]; m.visible = !!q && q.a > 0.01; if (!m.visible) return; m.position.set(...q.p); m.quaternion.setFromRotationMatrix(cam.matrixWorld); m.rotateZ(q.rot - (cam.userData.roll ?? 0)); const w = (q.w * 512) / 444; m.scale.set(w, w, 1); const mt = m.material as THREE.MeshBasicMaterial; mt.opacity = q.a; m.renderOrder = q.top ? 6 : -0.4 + i * 0.01; });
    const e = equalAt(f); this.eq.visible = e > 0.01; if (e > 0.01) { const R = refB(f), l = lowMoon(f)!, [mx, my] = moonShown(f), k = sideK(f); this.eq.position.set(...put(R, (l[0] + mx) / 2, (l[1] + my) / 2, MOON_D - 10)); this.eq.quaternion.copy(cam.quaternion); const w = wid(R, 0.12 * e * k, MOON_D - 10); this.eq.scale.set(w, w, 1); }
  }
}
const visHw = (c: THREE.PerspectiveCamera) => 2 * MOON_D * Math.tan((c.fov * Math.PI) / 360) * ASPECT;
