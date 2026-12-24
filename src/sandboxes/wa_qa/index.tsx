import React from "react";
import { Composition, registerRoot } from "remotion";
import { WatchedShort, WATCHED_FRAMES } from "../../videos/watched/Watched";
registerRoot(() => <Composition id="WatchedShort" component={WatchedShort} durationInFrames={WATCHED_FRAMES} fps={30} width={1080} height={1920} />);
