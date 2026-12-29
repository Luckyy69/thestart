import React from "react";
import { Composition, registerRoot } from "remotion";
import { RainbowShort, RAINBOW_FRAMES } from "../../videos/rainbow/Rainbow";
registerRoot(() => <Composition id="RainbowShort" component={RainbowShort} durationInFrames={RAINBOW_FRAMES} fps={30} width={1080} height={1920} />);
