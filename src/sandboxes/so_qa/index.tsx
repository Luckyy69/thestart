import React from "react";
import { Composition, registerRoot } from "remotion";
import { ShoutShort, SHOUT_FRAMES } from "../../videos/shout/Shout";
registerRoot(() => <Composition id="ShoutShort" component={ShoutShort} durationInFrames={SHOUT_FRAMES} fps={30} width={1080} height={1920} />);
