import React from "react";
import { Composition, registerRoot } from "remotion";
import { CradleShort, CRADLE_FRAMES } from "../../videos/cradle/Cradle";
registerRoot(() => <Composition id="CradleShort" component={CradleShort} durationInFrames={CRADLE_FRAMES} fps={30} width={1080} height={1920} />);
