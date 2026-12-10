import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import DenoiseWebJourney, { meta as denoiseWebJourneyMeta } from "./videos/denoise-web-journey";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition id="denoise-web-journey" component={DenoiseWebJourney} {...denoiseWebJourneyMeta} />
    </>
  );
};
