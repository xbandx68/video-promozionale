import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts } from "../styles";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background pulse animation
  const pulse = Math.sin(frame * 0.1) * 0.1 + 1;

  // Logo animation
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  // Text animations
  const ctaOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const ctaY = interpolate(frame, [20, 40], [50, 0], {
    extrapolateRight: "clamp",
  });

  // URL animation
  const urlScale = spring({
    frame: frame - 50,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const urlOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Button animation
  const buttonScale = spring({
    frame: frame - 80,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  const buttonPulse = 1 + Math.sin(frame * 0.15) * 0.03;

  // Floating particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    x: Math.sin(frame * 0.02 + i * 2) * 100 + (i % 3) * 300,
    y: Math.cos(frame * 0.015 + i) * 50 + (i % 4) * 400,
    size: 10 + (i % 3) * 8,
    opacity: 0.1 + (i % 5) * 0.05,
  }));

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.primary} 0%, ${colors.accent} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Animated background particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            borderRadius: "50%",
            background: colors.textWhite,
            opacity: particle.opacity,
            transform: `scale(${pulse})`,
          }}
        />
      ))}

      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.textWhite}20 0%, transparent 60%)`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: "50%",
          transform: `translateX(-50%) scale(${logoScale})`,
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: 40,
            background: colors.textWhite,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            margin: "0 auto",
          }}
        >
          <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
            <path
              d="M50 85L30 45H70L50 85Z"
              fill={colors.primary}
              opacity={0.9}
            />
            <circle cx="40" cy="35" r="15" fill={colors.primary} />
            <circle cx="60" cy="35" r="15" fill={colors.primary} />
            <circle cx="50" cy="22" r="15" fill={colors.primary} />
          </svg>
        </div>

        {/* Brand name */}
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 68,
            fontWeight: 800,
            color: colors.textWhite,
            textAlign: "center",
            marginTop: 30,
            textShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          READY<span style={{ opacity: 0.9 }}>T</span>GO
        </div>
      </div>

      {/* CTA Text */}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 48,
            fontWeight: 700,
            color: colors.textWhite,
            lineHeight: 1.3,
            padding: "0 60px",
            textShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          Prova Gratis Oggi!
        </div>
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 28,
            fontWeight: 400,
            color: colors.textWhite,
            opacity: 0.9,
            marginTop: 20,
            padding: "0 80px",
          }}
        >
          Nessuna carta di credito richiesta
        </div>
      </div>

      {/* Website URL */}
      <div
        style={{
          position: "absolute",
          bottom: 350,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: urlOpacity,
          transform: `scale(${Math.max(urlScale, 0)})`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: colors.textWhite,
            borderRadius: 25,
            padding: "25px 60px",
            boxShadow: "0 15px 50px rgba(0,0,0,0.2)",
            transform: `scale(${buttonPulse})`,
          }}
        >
          <div
            style={{
              fontFamily: fonts.heading,
              fontSize: 42,
              fontWeight: 800,
              color: colors.primary,
              letterSpacing: 1,
            }}
          >
            www.readytgo.com
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 15,
          opacity: interpolate(frame, [100, 120], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {["Gelato", "Pasticceria", "Chef"].map((tag, i) => (
          <div
            key={i}
            style={{
              background: `${colors.textWhite}20`,
              borderRadius: 20,
              padding: "12px 25px",
              border: `2px solid ${colors.textWhite}40`,
            }}
          >
            <span
              style={{
                fontFamily: fonts.primary,
                fontSize: 22,
                fontWeight: 500,
                color: colors.textWhite,
              }}
            >
              #{tag}
            </span>
          </div>
        ))}
      </div>

      {/* Scan prompt */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: interpolate(frame, [120, 140], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 20,
            color: colors.textWhite,
            opacity: 0.8,
          }}
        >
          Visita il sito e inizia subito!
        </div>
      </div>
    </AbsoluteFill>
  );
};
