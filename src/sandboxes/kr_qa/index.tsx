import React from "react";
import { Composition, registerRoot } from "remotion";
import { CrowShort, CROW_FRAMES } from "../../videos/crow/Crow";
registerRoot(() => <Composition id="CrowShort" component={CrowShort} durationInFrames={CROW_FRAMES} fps={30} width={1080} height={1920} />);
