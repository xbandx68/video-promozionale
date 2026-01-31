import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts } from "../styles";

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Problem items staggered animation
  const problems = [
    { icon: "📝", text: "Calcoli complessi delle ricette?" },
    { icon: "⚖️", text: "Bilanciamento degli ingredienti?" },
    { icon: "📊", text: "Gestione della produzione?" },
    { icon: "🏷️", text: "Etichette nutrizionali?" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: colors.background,
        justifyContent: "center",
        alignItems: "center",
        padding: 60,
      }}
    >
      {/* Background gradient accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: colors.gradient,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 150,
          opacity: titleOpacity,
          transform: `translateY(${interpolate(titleY, [0, 1], [-50, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 56,
            fontWeight: 700,
            color: colors.text,
            marginBottom: 20,
          }}
        >
          Stanco di...
        </div>
      </div>

      {/* Problem items */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 50,
          marginTop: 100,
        }}
      >
        {problems.map((problem, index) => {
          const itemDelay = 25 + index * 25;
          const itemOpacity = interpolate(
            frame,
            [itemDelay, itemDelay + 20],
            [0, 1],
            { extrapolateRight: "clamp" }
          );
          const itemX = interpolate(
            frame,
            [itemDelay, itemDelay + 20],
            [-100, 0],
            { extrapolateRight: "clamp" }
          );
          const shake = Math.sin(frame * 0.3 + index) * 2;

          return (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 30,
                opacity: itemOpacity,
                transform: `translateX(${itemX}px) rotate(${shake * 0.5}deg)`,
                background: colors.backgroundAlt,
                padding: "35px 50px",
                borderRadius: 25,
                boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
              }}
            >
              <div
                style={{
                  fontSize: 60,
                  filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
                }}
              >
                {problem.icon}
              </div>
              <div
                style={{
                  fontFamily: fonts.primary,
                  fontSize: 38,
                  fontWeight: 500,
                  color: colors.text,
                }}
              >
                {problem.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* Solution teaser */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          opacity: interpolate(frame, [120, 140], [0, 1], {
            extrapolateRight: "clamp",
          }),
          transform: `scale(${interpolate(frame, [120, 140], [0.8, 1], {
            extrapolateRight: "clamp",
          })})`,
        }}
      >
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 52,
            fontWeight: 700,
            color: colors.primary,
            textAlign: "center",
          }}
        >
          C'è una soluzione!
        </div>
      </div>
    </AbsoluteFill>
  );
};
