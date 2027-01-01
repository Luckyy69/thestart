import React from "react";
import { Composition, registerRoot } from "remotion";
import { SlothShort, SLOTH_FRAMES } from "../../videos/sloth/Sloth";
registerRoot(() => <Composition id="SlothShort" component={SlothShort} durationInFrames={SLOTH_FRAMES} fps={30} width={1080} height={1920} />);
