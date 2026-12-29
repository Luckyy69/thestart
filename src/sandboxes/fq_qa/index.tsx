import React from "react";
import { Composition, registerRoot } from "remotion";
import { FoldShort, FOLD_FRAMES } from "../../videos/fold/Fold";
registerRoot(() => <Composition id="FoldShort" component={FoldShort} durationInFrames={FOLD_FRAMES} fps={30} width={1080} height={1920} />);
