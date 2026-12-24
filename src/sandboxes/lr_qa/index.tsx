import React from "react";
import { Composition, registerRoot } from "remotion";
import { LeftShort, LEFT_FRAMES } from "../../videos/left/Left";
registerRoot(() => <Composition id="LeftShort" component={LeftShort} durationInFrames={LEFT_FRAMES} fps={30} width={1080} height={1920} />);
