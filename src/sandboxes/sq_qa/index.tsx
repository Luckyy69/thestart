import React from "react";
import { Composition, registerRoot } from "remotion";
import { SnowShort, SNOW_FRAMES } from "../../videos/snow/Snow";
registerRoot(() => <Composition id="SnowShort" component={SnowShort} durationInFrames={SNOW_FRAMES} fps={30} width={1080} height={1920} />);
