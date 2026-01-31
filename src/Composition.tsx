import { AbsoluteFill, Sequence } from "remotion";
import { IntroScene } from "./components/IntroScene";
import { ProblemScene } from "./components/ProblemScene";
import { FeaturesScene } from "./components/FeaturesScene";
import { MobileScene } from "./components/MobileScene";
import { CTAScene } from "./components/CTAScene";
import { colors } from "./styles";

export const ReadyTGoPromo: React.FC = () => {
  // Timeline (30 seconds = 900 frames at 30fps)
  // Scene 1: Intro (0-5s) = 0-150 frames
  // Scene 2: Problem (5-10s) = 150-300 frames
  // Scene 3: Features (10-20s) = 300-600 frames
  // Scene 4: Mobile (20-25s) = 600-750 frames
  // Scene 5: CTA (25-30s) = 750-900 frames

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
      }}
    >
      {/* Scene 1: Intro with logo and tagline */}
      <Sequence from={0} durationInFrames={150}>
        <IntroScene />
      </Sequence>

      {/* Scene 2: Problem statement */}
      <Sequence from={150} durationInFrames={150}>
        <ProblemScene />
      </Sequence>

      {/* Scene 3: Features showcase */}
      <Sequence from={300} durationInFrames={300}>
        <FeaturesScene />
      </Sequence>

      {/* Scene 4: Mobile app */}
      <Sequence from={600} durationInFrames={150}>
        <MobileScene />
      </Sequence>

      {/* Scene 5: Call to action */}
      <Sequence from={750} durationInFrames={150}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
