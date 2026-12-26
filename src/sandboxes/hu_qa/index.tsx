import React from "react";
import { Composition, registerRoot } from "remotion";
import { HuhShort, HUH_FRAMES } from "../../videos/huh/Huh";
registerRoot(() => <Composition id="HuhShort" component={HuhShort} durationInFrames={HUH_FRAMES} fps={30} width={1080} height={1920} />);
