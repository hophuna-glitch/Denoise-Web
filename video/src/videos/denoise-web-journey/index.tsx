import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { S1Open, S2Idea, S3Color, S4Type, S5Layout, S6End } from "./scenes";

// Storyboard tính ở 30 fps; video chạy 60 fps nên mọi số giao cho Remotion nhân đôi.
// Planned: 897f @30fps = 29.9s → 1794 khung @60fps.
export const meta = {
  durationInFrames: 1794,
  fps: 60,
  width: 1080,
  height: 1920,
};

const X = 24; // fade 12f @30fps

export default function DenoiseWebJourney() {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={264}>
        <S1Open />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: X })} />
      <TransitionSeries.Sequence durationInFrames={330}>
        <S2Idea />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: X })} />
      <TransitionSeries.Sequence durationInFrames={300}>
        <S3Color />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: X })} />
      <TransitionSeries.Sequence durationInFrames={450}>
        <S4Type />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: X })} />
      <TransitionSeries.Sequence durationInFrames={300}>
        <S5Layout />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: X })} />
      <TransitionSeries.Sequence durationInFrames={270}>
        <S6End />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
