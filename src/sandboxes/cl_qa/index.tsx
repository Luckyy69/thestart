import React from "react";
import { Composition, registerRoot } from "remotion";
import { CliffShort, CLIFF_FRAMES } from "../../videos/cliff/Cliff";
registerRoot(() => <Composition id="CliffShort" component={CliffShort} durationInFrames={CLIFF_FRAMES} fps={30} width={1080} height={1920} />);
