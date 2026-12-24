import React from "react";
import { Composition, registerRoot } from "remotion";
import { DessertShort, DESSERT_FRAMES } from "../../videos/dessert/Dessert";
registerRoot(() => <Composition id="DessertShort" component={DessertShort} durationInFrames={DESSERT_FRAMES} fps={30} width={1080} height={1920} />);
