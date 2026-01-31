import { Composition } from "remotion";
import { ReadyTGoPromo } from "./Composition";

// Video settings: 9:16 format, 30 seconds at 30fps
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ReadyTGoPromo"
        component={ReadyTGoPromo}
        durationInFrames={900} // 30 seconds * 30fps
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
