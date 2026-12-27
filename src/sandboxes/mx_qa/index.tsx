import React from "react";
import { Composition, registerRoot } from "remotion";
import { MirrorShort, MIRROR_FRAMES } from "../../videos/mirror/Mirror";
registerRoot(() => <Composition id="MirrorShort" component={MirrorShort} durationInFrames={MIRROR_FRAMES} fps={30} width={1080} height={1920} />);
