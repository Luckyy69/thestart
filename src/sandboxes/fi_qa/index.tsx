import React from "react";
import { Composition, registerRoot } from "remotion";
import { FridgeShort, FRIDGE_FRAMES } from "../../videos/fridge/Fridge";
registerRoot(() => <Composition id="FridgeShort" component={FridgeShort} durationInFrames={FRIDGE_FRAMES} fps={30} width={1080} height={1920} />);
