// OWNER: agent b (props). All cars, the boombox, the signs + the power box, the screen's puzzle, the notes. Everything is posed by THE TABLE (story carAt, lotCarAt, powerAt, volAt, noteAt).
import * as THREE from "three";
import { Car3D } from "./props_car";
import { Boombox } from "./props_boom";
import { Signs } from "./props_signs";
import { Screen } from "./props_screen";
import { Notes } from "./props_notes";
import { ROW_X, BAY_Z, LOT_CARS, BOOM, PK_PAL as P, shotAt, hookSide, carAt, lotCarAt, carPoint, lotPoint, CarState, CAN_X, CAN_Z0, BEAN_CINE, V3 } from "./story";
const still = (p: V3, yaw = 0): CarState => ({ p, yaw, pitch: 0, roll: 0, hop: 0, sq: 0, speed: 0 });
const ROW_C = ["#ffd23a", "#4a8aff", "#ff7ab8", "#ffa02a", "#9a6cff", "#36c8e0"];
export class Props {
  root = new THREE.Group(); private hero = new Car3D(this.root, P.mint); private row = ROW_X.map((_, i) => new Car3D(this.root, ROW_C[i], { roof: true, back: false })); private lot = LOT_CARS.map((c) => new Car3D(this.root, c.col, { back: c.id === "mint" })); private boom = new Boombox(this.root); private signs = new Signs(this.root); private screen = new Screen(this.root); private notes = new Notes(this.root); private front: Car3D[] = ["#4a8aff", "#ffc23a", "#ff6f5c"].map((c) => new Car3D(this.root, c, { roof: true, back: false }));
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    const st = shotAt(f).place === "street", hk = hookSide(f), s = carAt(f); this.hero.set(st, s);
    // the neighbours: beside the gap in the square; in the canyon they stand at the kerbs (hook)
    this.row.forEach((c, i) => c.set(st && (!hk || false), still([ROW_X[i], 0, BAY_Z]))); void CAN_X; void CAN_Z0;
    this.lot.forEach((c, i) => c.set(!st && f >= 502, lotCarAt(i, f))); this.front.forEach((c, i) => c.set(!st && f < 502, still([BEAN_CINE[0] - 1.7 + i * 1.9, 0, -2.6 + 0.2 * (i % 2)], Math.PI)));
    this.boom.set(st || f >= 502, st ? carPoint(f, BOOM) : lotPoint(2, f, BOOM), f, st ? s.pitch : lotCarAt(2, f).pitch, st ? s.roll : 0); this.signs.set(st, f); this.screen.m.visible = !st; this.notes.update(f, cam);
  }
}
