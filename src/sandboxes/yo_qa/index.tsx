import React from "react";
import { Composition, registerRoot } from "remotion";
import { YoutooShort, YOUTOO_FRAMES } from "../../videos/youtoo/Youtoo";
registerRoot(() => <Composition id="YoutooShort" component={YoutooShort} durationInFrames={YOUTOO_FRAMES} fps={30} width={1080} height={1920} />);
