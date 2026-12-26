import React from "react";
import { Composition, registerRoot } from "remotion";
import { PillowShort, PILLOW_FRAMES } from "../../videos/pillow/Pillow";
registerRoot(() => <Composition id="PillowShort" component={PillowShort} durationInFrames={PILLOW_FRAMES} fps={30} width={1080} height={1920} />);
