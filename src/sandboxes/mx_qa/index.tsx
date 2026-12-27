import React from "react";
import { Composition, registerRoot } from "remotion";
import { TwinShort, TWIN_FRAMES } from "../../videos/twin/Twin";
registerRoot(() => <Composition id="TwinShort" component={TwinShort} durationInFrames={TWIN_FRAMES} fps={30} width={1080} height={1920} />);
