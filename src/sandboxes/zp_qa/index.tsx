import React from "react";
import { Composition, registerRoot } from "remotion";
import { ShockShort, SHOCK_FRAMES } from "../../videos/shock/Shock";
registerRoot(() => <Composition id="ShockShort" component={ShockShort} durationInFrames={SHOCK_FRAMES} fps={30} width={1080} height={1920} />);
