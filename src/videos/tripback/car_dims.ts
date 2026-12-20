// OWNER: agent c (cast + fx). Shared car dimensions that car.ts (3D) and cast_tb_bean.ts (BEAN's wheel fist) must agree on.
// WHEEL_C = THE DRAWN steering wheel's centre (car-local): = story STEER_C (the contract adopted the lowered value [-0.33,0.78,0.30]), so the wheel top sits at BEAN's
// SHOULDER height (not his chin: from the front 3/4 cameras a chin-high fist reads as a hand at the face): his ONE fist on top stays low, his forearm angles forward (never an upright raised mitten) and the wheel never
// covers his mouth / chin. (Contract note for the lead: story STEER_C could adopt this value; only car.ts + cast use it.)
import type { V3 } from "./story";
import { STEER_C } from "./story";
export const WHEEL_C: V3 = [STEER_C[0], STEER_C[1], STEER_C[2]];
