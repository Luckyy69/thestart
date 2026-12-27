import React from "react";
import { Composition, registerRoot } from "remotion";
import { ToastShort, TOAST_FRAMES } from "../../videos/toast/Toast";
registerRoot(() => <Composition id="ToastShort" component={ToastShort} durationInFrames={TOAST_FRAMES} fps={30} width={1080} height={1920} />);
