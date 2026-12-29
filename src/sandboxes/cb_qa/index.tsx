import React from "react";
import { Composition, registerRoot } from "remotion";
import { CubeShort, CUBE_FRAMES } from "../../videos/cube/Cube";
registerRoot(() => <Composition id="CubeShort" component={CubeShort} durationInFrames={CUBE_FRAMES} fps={30} width={1080} height={1920} />);
