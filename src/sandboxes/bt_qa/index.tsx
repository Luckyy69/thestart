import React from "react";
import { Composition, registerRoot } from "remotion";
import { BuiltShort, BUILT_FRAMES } from "../../videos/built/Built";
registerRoot(() => <Composition id="BuiltShort" component={BuiltShort} durationInFrames={BUILT_FRAMES} fps={30} width={1080} height={1920} />);
