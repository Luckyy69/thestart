import React from "react";
import { Composition, registerRoot } from "remotion";
import { PapercutShort, PAPERCUT_FRAMES } from "../../videos/papercut/Papercut";
registerRoot(() => <Composition id="PapercutShort" component={PapercutShort} durationInFrames={PAPERCUT_FRAMES} fps={30} width={1080} height={1920} />);
