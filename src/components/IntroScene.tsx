import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts } from "../styles";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const taglineOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [40, 70], [30, 0], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateRight: "clamp",
  });

  const backgroundScale = interpolate(frame, [0, 150], [1, 1.1]);

  // Decorative circles animation
  const circle1Scale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const circle2Scale = spring({
    frame: frame - 40,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.background} 0%, ${colors.backgroundAlt} 100%)`,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Decorative background circles */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.primaryLight}30 100%)`,
          transform: `scale(${circle1Scale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "-15%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${colors.primary}15 0%, ${colors.accent}20 100%)`,
          transform: `scale(${circle2Scale})`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${logoScale})`,
        }}
      >
        {/* Logo icon - stylized ice cream/pastry */}
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: 40,
            background: colors.gradient,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 20px 60px rgba(245, 166, 35, 0.4)",
            marginBottom: 40,
          }}
        >
          <svg
            width="100"
            height="100"
            viewBox="0 0 100 100"
            fill="none"
          >
            {/* Ice cream cone icon */}
            <path
              d="M50 85L30 45H70L50 85Z"
              fill={colors.textWhite}
              opacity={0.9}
            />
            <circle cx="40" cy="35" r="15" fill={colors.textWhite} />
            <circle cx="60" cy="35" r="15" fill={colors.textWhite} />
            <circle cx="50" cy="22" r="15" fill={colors.textWhite} />
          </svg>
        </div>

        {/* Brand name */}
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 72,
            fontWeight: 800,
            color: colors.text,
            letterSpacing: -2,
          }}
        >
          READY
          <span style={{ color: colors.primary }}>T</span>
          GO
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 350,
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          textAlign: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 48,
            fontWeight: 600,
            color: colors.text,
            lineHeight: 1.3,
          }}
        >
          Crea Deliziose Ricette
        </div>
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 48,
            fontWeight: 600,
            color: colors.primary,
            lineHeight: 1.3,
          }}
        >
          di Gelato e Pasticceria
        </div>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: 250,
          opacity: subtitleOpacity,
          textAlign: "center",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 32,
            fontWeight: 400,
            color: colors.textLight,
          }}
        >
          L'app professionale per Chef e Pasticceri
        </div>
      </div>
    </AbsoluteFill>
  );
};
