import React from "react";
import { Composition, registerRoot } from "remotion";
import { WaffleShort, WAFFLE_FRAMES } from "../../videos/waffle/Waffle";
registerRoot(() => <Composition id="WaffleShort" component={WaffleShort} durationInFrames={WAFFLE_FRAMES} fps={30} width={1080} height={1920} />);
