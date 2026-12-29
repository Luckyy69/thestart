import React from "react";
import { Composition, registerRoot } from "remotion";
import { WaterShort, WATER_FRAMES } from "../../videos/water/Water";
registerRoot(() => <Composition id="WaterShort" component={WaterShort} durationInFrames={WATER_FRAMES} fps={30} width={1080} height={1920} />);
