import React from "react";
import { Composition, registerRoot } from "remotion";
import { BdayShort, BDAY_FRAMES } from "../../videos/bday/Bday";
registerRoot(() => <Composition id="BdayShort" component={BdayShort} durationInFrames={BDAY_FRAMES} fps={30} width={1080} height={1920} />);
