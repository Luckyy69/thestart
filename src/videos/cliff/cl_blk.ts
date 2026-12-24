// OWNER: lead (sets). The building kit of "Cliffhanger": calm rounded toy blocks with a baked height gradient.
import * as THREE from "three";
import { Bat, TRS } from "./cl_bat";
import { cleanMat } from "./cl_mat";
import { rbox } from "./cl_pkit";
import { ramp } from "./cl_skit";
export type Rmp = [string, string];
/** one rounded block from corner to corner, a gradient from bottom to top */
export const blk = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: Rmp | string, r = 0.05, m: THREE.Material = cleanMat(), seg = 3) => { const q: Rmp = typeof c === "string" ? [c, c] : c; B.add(ramp(rbox(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), r, seg), TRS((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), q[0], q[1]), m); };
