import React from "react";
import { Composition, registerRoot } from "remotion";
import { BassShort, BASS_FRAMES } from "../../videos/bass/Bass";
registerRoot(() => <Composition id="BassShort" component={BassShort} durationInFrames={BASS_FRAMES} fps={30} width={1080} height={1920} />);
