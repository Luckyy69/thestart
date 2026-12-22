// OWNER: agent b (props). All cars, the boombox, the signs + the power box, the screen's puzzle, the notes. Everything is posed by THE TABLE (story carAt, lotCarAt, powerAt, volAt, noteAt).
import * as THREE from "three";
import { Car3D } from "./props_car";
import { Boombox } from "./props_boom";
import { Signs } from "./props_signs";
import { Screen } from "./props_screen";
import { Notes } from "./props_notes";
import { PENV } from "./props_kit";
import { ROW_X, BAY_Z, LOT_CARS, BOOM, PK_PAL as P, shotAt, hookSide, carAt, lotCarAt, carPoint, lotPoint, CarState, BEAN_CINE, cityAt, clamp01, volAt, pulseAt, smooth, V3 } from "./story";
const still = (p: V3, yaw = 0): CarState => ({ p, yaw, pitch: 0, roll: 0, hop: 0, sq: 0, speed: 0 });
const ROW_C = ["#ffd23a", "#4a8aff", "#ff7ab8", "#ffa02a", "#9a6cff", "#36c8e0"];
/** what the gloss mirrors per light: [street, horizon, sky, windows, rim left, rim right] */
const ENV: Record<"neon" | "moon" | "cine" | "warm", string[]> = {
  neon: ["#30208c", "#ff4a9c", "#4a36d0", "#ffd890", "#2fe0ea", "#ff4fb0"], moon: ["#1f2a8c", "#5a9aff", "#3a62e0", "#e6f0ff", "#8ad0ff", "#8a7aff"],
  cine: ["#2a1a80", "#ff7ab0", "#5a48d8", "#fff0ff", "#6ae0ff", "#ff6ac0"], warm: ["#4a2288", "#ff9a5a", "#7a48c8", "#ffe2a0", "#ffb85a", "#ff5a9a"],
};
const KEYS = ["uLow", "uHor", "uSky", "uWin", "uRimA", "uRimB"] as const, CB = new THREE.Color();
const mirrorCity = (f: number) => {
  const cine = shotAt(f).place === "cinema", hk = hookSide(f), a = cine ? "cine" : hk || f < 477 ? "neon" : f >= 772 ? "warm" : "moon", b = cine ? "cine" : hk ? "neon" : f < 477 ? "moon" : f >= 772 ? "neon" : "warm", k = cine || hk ? 0 : f < 477 ? smooth((f - 217) / 19) : f < 772 ? smooth((f - 617) / 33) : smooth((f - 772) / 8), c = cityAt(f);
  KEYS.forEach((q, i) => { const m = i === 3 ? 0.85 + 0.35 * c.pulse : i > 3 ? 0.9 + 0.5 * c.pulse : i === 1 ? 0.75 + 0.3 * c.pulse : 0.7; PENV[q].value.set(ENV[a][i]).lerp(CB.set(ENV[b][i]), clamp01(k)).multiplyScalar(m); });
};
export class Props {
  root = new THREE.Group(); private hero = new Car3D(this.root, P.mint); private row = ROW_X.map((_, i) => new Car3D(this.root, ROW_C[i], { roof: true, back: false })); private lot = LOT_CARS.map((c) => new Car3D(this.root, c.col, { back: c.id === "mint" })); private boom = new Boombox(this.root); private signs = new Signs(this.root); private screen = new Screen(this.root); private notes = new Notes(this.root); private front: Car3D[] = ["#4a8aff", "#ffc23a", "#ff6f5c"].map((c) => new Car3D(this.root, c, { roof: true, back: false }));
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    const st = shotAt(f).place === "street", hk = hookSide(f), s = carAt(f), v = Math.min(1.2, volAt(f)) * pulseAt(f); mirrorCity(f); this.hero.set(st, s, 0.85 + 0.45 * v);
    // the neighbours: beside the gap in the square; in the canyon they stand at the kerbs (hook)
    this.row.forEach((c, i) => c.set(st && !hk, still([ROW_X[i], 0, BAY_Z]), 0.12));
    this.lot.forEach((c, i) => c.set(!st && f >= 502, lotCarAt(i, f))); this.front.forEach((c, i) => c.set(!st && f < 502, still([BEAN_CINE[0] - 1.7 + i * 1.9, 0, -2.6 + 0.2 * (i % 2)], Math.PI), 0.7));
    this.boom.set(st || f >= 502, st ? carPoint(f, BOOM) : lotPoint(2, f, BOOM), f, st ? s.pitch : lotCarAt(2, f).pitch, st ? s.roll : 0); this.signs.set(st, f); this.screen.m.visible = !st; this.notes.update(f, cam);
  }
}
