import React from "react";
import { Composition, registerRoot } from "remotion";
import { TrainShort, TRAIN_FRAMES } from "../../videos/train/Train";
registerRoot(() => <Composition id="TrainShort" component={TrainShort} durationInFrames={TRAIN_FRAMES} fps={30} width={1080} height={1920} />);
