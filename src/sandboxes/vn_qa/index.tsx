import React from "react";
import { Composition, registerRoot } from "remotion";
import { VenusShort, VENUS_FRAMES } from "../../videos/venus/Venus";
registerRoot(() => <Composition id="VenusShort" component={VenusShort} durationInFrames={VENUS_FRAMES} fps={30} width={1080} height={1920} />);
