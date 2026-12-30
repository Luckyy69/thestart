import React from "react";
import { Composition, registerRoot } from "remotion";
import { RideShort, RIDE_FRAMES } from "../../videos/ride/Ride";
registerRoot(() => <Composition id="RideShort" component={RideShort} durationInFrames={RIDE_FRAMES} fps={30} width={1080} height={1920} />);
