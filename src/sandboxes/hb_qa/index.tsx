import React from "react";
import { Composition, registerRoot } from "remotion";
import { HoneyShort, HONEY_FRAMES } from "../../videos/honey/Honey";
registerRoot(() => <Composition id="HoneyShort" component={HoneyShort} durationInFrames={HONEY_FRAMES} fps={30} width={1080} height={1920} />);
