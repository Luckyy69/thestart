import React from "react";
import { Composition, registerRoot } from "remotion";
import { BoltShort, BOLT_FRAMES } from "../../videos/bolt/Bolt";
registerRoot(() => <Composition id="BoltShort" component={BoltShort} durationInFrames={BOLT_FRAMES} fps={30} width={1080} height={1920} />);
