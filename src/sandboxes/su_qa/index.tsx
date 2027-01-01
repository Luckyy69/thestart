import React from "react";
import { Composition, registerRoot } from "remotion";
import { SunoffShort, SUNOFF_FRAMES } from "../../videos/sunoff/Sunoff";
registerRoot(() => <Composition id="SunoffShort" component={SunoffShort} durationInFrames={SUNOFF_FRAMES} fps={30} width={1080} height={1920} />);
