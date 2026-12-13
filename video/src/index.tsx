import React from "react";
import {
  AbsoluteFill,
  Composition,
  registerRoot,
  useCurrentFrame,
  Audio,
  staticFile,
} from "remotion";
import { Film } from "./Film";
import config from "./time.json";
const Cut = () => (
  <AbsoluteFill>
    <Film frame={useCurrentFrame()} />
    <Audio src={staticFile("mix.wav")} />
  </AbsoluteFill>
);
const QR = () => (
  <AbsoluteFill>
    <Film frame={useCurrentFrame()} qr />
    <Audio src={staticFile("QR_mix.wav")} />
  </AbsoluteFill>
);
registerRoot(() => (
  <>
    <Composition
      id="ParallaxQR"
      component={QR}
      durationInFrames={config.frames}
      width={1920}
      height={1080}
      fps={30}
    />
    <Composition
      id="Parallax"
      component={Cut}
      durationInFrames={config.frames}
      width={1920}
      height={1080}
      fps={30}
    />
  </>
));
