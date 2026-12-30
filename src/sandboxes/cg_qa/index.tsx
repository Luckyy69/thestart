import React from "react";
import { Composition, registerRoot } from "remotion";
import { CardsShort, CARDS_FRAMES } from "../../videos/cards/Cards";
registerRoot(() => <Composition id="CardsShort" component={CardsShort} durationInFrames={CARDS_FRAMES} fps={30} width={1080} height={1920} />);
