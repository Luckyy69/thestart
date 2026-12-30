import React from "react";
import { Composition, registerRoot } from "remotion";
import { SharkShort, SHARK_FRAMES } from "../../videos/shark/Shark";
registerRoot(() => <Composition id="SharkShort" component={SharkShort} durationInFrames={SHARK_FRAMES} fps={30} width={1080} height={1920} />);
