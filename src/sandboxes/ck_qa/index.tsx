import React from "react";
import { Composition, registerRoot } from "remotion";
import { ClockShort, CLOCK_FRAMES } from "../../videos/clock/Clock";
registerRoot(() => <Composition id="ClockShort" component={ClockShort} durationInFrames={CLOCK_FRAMES} fps={30} width={1080} height={1920} />);
