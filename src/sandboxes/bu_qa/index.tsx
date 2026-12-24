import React from "react";
import { Composition, registerRoot } from "remotion";
import { ButtonShort, BUTTON_FRAMES } from "../../videos/button/Button";
registerRoot(() => <Composition id="ButtonShort" component={ButtonShort} durationInFrames={BUTTON_FRAMES} fps={30} width={1080} height={1920} />);
