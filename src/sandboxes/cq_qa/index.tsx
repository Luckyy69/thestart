import React from "react";
import { Composition, registerRoot } from "remotion";
import { CloudShort, CLOUD_FRAMES } from "../../videos/cloud/Cloud";
registerRoot(() => <Composition id="CloudShort" component={CloudShort} durationInFrames={CLOUD_FRAMES} fps={30} width={1080} height={1920} />);
