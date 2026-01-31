import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fonts } from "../styles";

export const MobileScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone animation
  const phoneScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const phoneRotate = interpolate(frame, [0, 60], [-15, 0], {
    extrapolateRight: "clamp",
  });

  // Text animations
  const titleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const featuresOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Floating animation for phone
  const float = Math.sin(frame * 0.08) * 10;

  const mobileFeatures = [
    { icon: "📱", text: "Interfaccia Intuitiva" },
    { icon: "☁️", text: "Sincronizzazione Cloud" },
    { icon: "🔔", text: "Notifiche Smart" },
    { icon: "💰", text: "Prezzi in Tempo Reale" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.primary}15 0%, ${colors.background} 50%, ${colors.backgroundAlt} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary}20 0%, transparent 70%)`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: fonts.heading,
            fontSize: 48,
            fontWeight: 800,
            color: colors.text,
            marginBottom: 15,
          }}
        >
          Sempre con Te
        </div>
        <div
          style={{
            fontFamily: fonts.primary,
            fontSize: 30,
            color: colors.textLight,
          }}
        >
          Accedi dal tuo smartphone
        </div>
      </div>

      {/* Phone mockup */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: "50%",
          transform: `translateX(-50%) scale(${phoneScale}) rotate(${phoneRotate}deg) translateY(${float}px)`,
        }}
      >
        {/* Phone frame */}
        <div
          style={{
            width: 340,
            height: 700,
            background: "#1A1A2E",
            borderRadius: 50,
            padding: 12,
            boxShadow: "0 30px 80px rgba(0,0,0,0.3), 0 15px 40px rgba(245, 166, 35, 0.2)",
          }}
        >
          {/* Screen */}
          <div
            style={{
              width: "100%",
              height: "100%",
              background: colors.background,
              borderRadius: 40,
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Status bar */}
            <div
              style={{
                height: 50,
                background: colors.primary,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: fonts.heading,
                  fontSize: 20,
                  fontWeight: 700,
                  color: colors.textWhite,
                }}
              >
                READYTGO
              </div>
            </div>

            {/* App content mockup */}
            <div style={{ padding: 20 }}>
              {/* Recipe card */}
              <div
                style={{
                  background: colors.backgroundAlt,
                  borderRadius: 20,
                  padding: 20,
                  marginBottom: 15,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 15,
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 15,
                      background: colors.gradient,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: 18,
                        fontWeight: 600,
                        color: colors.text,
                      }}
                    >
                      Gelato Vaniglia
                    </div>
                    <div
                      style={{
                        fontFamily: fonts.primary,
                        fontSize: 14,
                        color: colors.textLight,
                      }}
                    >
                      Bilanciato
                    </div>
                  </div>
                </div>
                {/* Progress bars */}
                {[60, 80, 45].map((width, i) => (
                  <div
                    key={i}
                    style={{
                      height: 8,
                      background: "#E5E7EB",
                      borderRadius: 4,
                      marginBottom: 8,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${width}%`,
                        height: "100%",
                        background: i === 0 ? colors.primary : i === 1 ? colors.secondary : colors.accent,
                        borderRadius: 4,
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginBottom: 15,
                }}
              >
                {[
                  { value: "134", label: "Ricette" },
                  { value: "28", label: "Classi" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      background: colors.backgroundAlt,
                      borderRadius: 15,
                      padding: 15,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: 28,
                        fontWeight: 700,
                        color: colors.primary,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontFamily: fonts.primary,
                        fontSize: 12,
                        color: colors.textLight,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Menu items */}
              {["Nuova Ricetta", "Produzione", "Report"].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: i === 0 ? colors.gradient : colors.backgroundAlt,
                    borderRadius: 12,
                    padding: 15,
                    marginBottom: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: fonts.heading,
                      fontSize: 16,
                      fontWeight: 600,
                      color: i === 0 ? colors.textWhite : colors.text,
                    }}
                  >
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notch */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 35,
            background: "#1A1A2E",
            borderRadius: 20,
          }}
        />
      </div>

      {/* Mobile features */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 20,
          flexWrap: "wrap",
          padding: "0 40px",
          opacity: featuresOpacity,
        }}
      >
        {mobileFeatures.map((feature, index) => {
          const itemDelay = 70 + index * 10;
          const itemOpacity = interpolate(
            frame,
            [itemDelay, itemDelay + 15],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          return (
            <div
              key={index}
              style={{
                opacity: itemOpacity,
                background: colors.background,
                borderRadius: 15,
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              }}
            >
              <span style={{ fontSize: 24 }}>{feature.icon}</span>
              <span
                style={{
                  fontFamily: fonts.primary,
                  fontSize: 18,
                  fontWeight: 500,
                  color: colors.text,
                }}
              >
                {feature.text}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
