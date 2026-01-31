import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts } from "../styles";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  delay,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating animation
  const float = Math.sin((frame + index * 20) * 0.05) * 5;

  return (
    <div
      style={{
        width: "100%",
        opacity,
        transform: `scale(${Math.min(scale, 1)}) translateY(${float}px)`,
        background: colors.background,
        borderRadius: 30,
        padding: 40,
        boxShadow: "0 15px 50px rgba(0,0,0,0.1)",
        border: `2px solid ${colors.primaryLight}30`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 25,
          marginBottom: 15,
        }}
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: 20,
            background: colors.gradient,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 36,
          }}
        >
          {icon}
        </div>
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 34,
            fontWeight: 700,
            color: colors.text,
            flex: 1,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          fontFamily: fonts.primary,
          fontSize: 26,
          color: colors.textLight,
          lineHeight: 1.4,
          paddingLeft: 95,
        }}
      >
        {description}
      </div>
    </div>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    {
      icon: "⚖️",
      title: "Bilancia Ricette",
      description: "Bilancia gelato e pasticceria con rapporti precisi",
    },
    {
      icon: "🏷️",
      title: "Etichette Ricette",
      description: "Crea etichette accurate con valori nutrizionali",
    },
    {
      icon: "📊",
      title: "Analisi Ricette",
      description: "Fornisce analisi dettagliate sulla composizione",
    },
    {
      icon: "📋",
      title: "Report Completi",
      description: "Stampa report con ingredienti e valori nutrizionali",
    },
    {
      icon: "🗂️",
      title: "Classi di Ricette",
      description: "Organizza ricette in classi per bilanciare meglio",
    },
    {
      icon: "🏭",
      title: "Gestione Laboratorio",
      description: "Automatizza la gestione del laboratorio",
    },
  ];

  // Calculate which features to show based on frame
  // We have 300 frames (10 seconds) to show 6 features
  const scrollProgress = interpolate(frame, [0, 280], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Title animation
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Scroll offset for features list
  const scrollOffset = interpolate(scrollProgress, [0, 1], [0, -1200]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.backgroundAlt} 0%, ${colors.background} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `${colors.primary}15`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -150,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `${colors.accent}10`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `scale(${Math.min(titleScale, 1)})`,
          zIndex: 10,
          background: `linear-gradient(180deg, ${colors.backgroundAlt} 70%, transparent 100%)`,
          paddingBottom: 40,
        }}
      >
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 52,
            fontWeight: 800,
            color: colors.text,
          }}
        >
          Funzionalità
        </div>
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 30,
            fontWeight: 400,
            color: colors.textLight,
            marginTop: 10,
          }}
        >
          Tutto quello di cui hai bisogno
        </div>
      </div>

      {/* Features container with scroll */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 60,
          right: 60,
          transform: `translateY(${scrollOffset}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 30,
          }}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={30 + index * 40}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Gradient overlay at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          background: `linear-gradient(0deg, ${colors.background} 0%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
