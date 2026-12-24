import React from "react";
import { Composition, registerRoot } from "remotion";
import { UmmShort, UMM_FRAMES } from "../../videos/umm/Umm";
registerRoot(() => <Composition id="UmmShort" component={UmmShort} durationInFrames={UMM_FRAMES} fps={30} width={1080} height={1920} />);
