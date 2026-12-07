import { useEffect, useId, useRef } from "react";
import { AccessibilityInfo, Animated, Easing, Image, Platform, View, Text, StyleSheet } from "react-native";
import Svg, { Circle, ClipPath, Defs, FeDropShadow, Filter, G, Image as SvgImage, Line, Path, Polygon } from "react-native-svg";
import type { HatId } from "@/model/entities/progress";
import { avatarSvgColors, pizzaSvgColors, theme } from "@/view/theme";

export type FatinhoMood = "happy" | "excited" | "thinking" | "surprised";

type PizzaAvatarProps = {
  size?: number;
  label?: string;
  hat?: HatId;
  mood?: FatinhoMood;
  reducedMotion?: boolean;
  animated?: boolean;
  glow?: boolean;
};

const pepperoniCenters = [
  [77, 174],
  [223, 163],
  [217, 286],
  [121, 328]
] as const;

export const PizzaAvatar = ({
  size = 72,
  label = "Chef Fatia, mascote do jogo",
  hat = "chef",
  animated = false,
  glow = false,
  reducedMotion = false
}: PizzaAvatarProps) => {
  const bob = useRef(new Animated.Value(0)).current;
  const cheeseClipId = `avatarCheese-${useId().replace(/[^a-z0-9_-]/gi, "")}`;
  const glowId = `${cheeseClipId}-glow`;

  const wearsChefHat = hat === "chef" || hat === "stars";
  const artwork = wearsChefHat
    ? require("../../../assets/v3/fatinho-oficial.png")
    : require("../../../assets/v3/fatinho-sem-chapeu.png");

  useEffect(() => {
    if (!animated || reducedMotion) {
      bob.setValue(0);
      return;
    }

    let mounted = true;
    let loop: Animated.CompositeAnimation | null = null;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (reduced || !mounted) return;
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(bob, {
            toValue: -5,
            duration: 1400,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: Platform.OS !== "web"
          }),
          Animated.timing(bob, {
            toValue: 0,
            duration: 1400,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: Platform.OS !== "web"
          })
        ])
      );
      loop.start();
    });

    return () => {
      mounted = false;
      loop?.stop();
    };
  }, [animated, bob, reducedMotion]);

  return (
    <Animated.View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width: size, height: size, transform: [{ translateY: bob }] }}
    >
      {!glow && (
        <Image source={artwork} resizeMode="contain" accessible={false} style={{ width: size, height: size }} />
      )}
      <Svg width={size} height={size} viewBox="-41.5 0 396 396" style={StyleSheet.absoluteFill} aria-hidden>
        <Defs>
          <ClipPath id={cheeseClipId}>
            <Path d="M29 155 Q156 95 284 155 L164 384 Q156 396 148 384 Z" />
          </ClipPath>
          {glow && (
            <Filter id={glowId}>
              <FeDropShadow dx={0} dy={0} stdDeviation={10} floodColor={theme.color.goldSoft} result="softGlow" />
              <FeDropShadow in="softGlow" dx={0} dy={0} stdDeviation={10} floodColor={theme.color.hudGold} />
            </Filter>
          )}
        </Defs>
        {glow && <SvgImage href={artwork} width={313} height={396} filter={`url(#${glowId})`} />}
        <G clipPath={`url(#${cheeseClipId})`}>
          {pepperoniCenters.map(([x, y]) => (
            <G key={x} transform={`translate(${x} ${y})`}>
              <Circle r={21} fill={pizzaSvgColors.pepperoniRed} stroke={avatarSvgColors.ink} strokeWidth={4} />
              <Circle cx={-6} cy={-7} r={4} fill={pizzaSvgColors.pepperoniHighlight} />
              <Circle cx={8} cy={-1} r={3.5} fill={pizzaSvgColors.pepperoniHighlight} />
              <Circle cx={-2} cy={9} r={3.5} fill={pizzaSvgColors.pepperoniHighlight} />
            </G>
          ))}
        </G>
        <G transform="translate(-24 5) scale(3)">
          {hat === "crown" && (
            <Path
              d="M39 38 L42 18 L53 28 L60 13 L67 28 L78 18 L81 38 Z"
              fill={avatarSvgColors.crownGold}
              stroke={avatarSvgColors.ink}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          )}
          {hat === "cap" && (
            <G>
              <Path
                d="M38 38 C40 20 80 20 82 38 Z"
                fill={avatarSvgColors.capPrimary}
                stroke={avatarSvgColors.ink}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
              <Path
                d="M36 38 L94 38 C95 42 84 44 68 42 Z"
                fill={avatarSvgColors.capBrim}
                stroke={avatarSvgColors.ink}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
            </G>
          )}
          {hat === "stars" && (
            <G>
              <Polygon
                points="48,58 51,64 58,64 53,68 55,75 48,71 41,75 43,68 38,64 45,64"
                fill="none"
                stroke={avatarSvgColors.capPrimary}
                strokeWidth={2.5}
              />
              <Polygon
                points="72,58 75,64 82,64 77,68 79,75 72,71 65,75 67,68 62,64 69,64"
                fill="none"
                stroke={avatarSvgColors.capPrimary}
                strokeWidth={2.5}
              />
              <Line x1={57} y1={68} x2={63} y2={68} stroke={avatarSvgColors.capPrimary} strokeWidth={2.5} />
            </G>
          )}
        </G>
      </Svg>
    </Animated.View>
  );
};

type FatinhoBubbleProps = {
  hat?: HatId;
  mood?: FatinhoMood;
  speaker?: string;
  message: string;
  subtitle?: string;
  scene?: boolean;
  animated?: boolean;
  reducedMotion?: boolean;
};

export const FatinhoBubble = ({
  hat = "chef",
  mood = "happy",
  speaker = "Fatinho",
  message,
  subtitle,
  scene = false,
  animated = true,
  reducedMotion = false
}: FatinhoBubbleProps) => (
  <View style={[bubbleStyles.wrap, scene && bubbleStyles.scene]}>
    <View style={scene ? bubbleStyles.sceneAvatar : undefined}>
      <PizzaAvatar
        size={scene ? 64 : 52}
        hat={hat}
        mood={mood}
        animated={animated}
        reducedMotion={reducedMotion}
        label={scene ? "Chef Fatia, mascote do jogo" : `${speaker} explicando`}
      />
    </View>
    <View style={scene ? bubbleStyles.sceneSpeech : bubbleStyles.speechBox}>
      {scene && <View style={bubbleStyles.tail} aria-hidden />}
      <Text style={scene ? bubbleStyles.sceneSpeaker : bubbleStyles.speaker}>{speaker}</Text>
      {subtitle && <Text style={bubbleStyles.subtitle}>{subtitle}</Text>}
      <Text style={scene ? [bubbleStyles.message, bubbleStyles.sceneMessage] : bubbleStyles.message}>{message}</Text>
    </View>
  </View>
);

const bubbleStyles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    padding: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: theme.color.goldBorderSoft
  },
  speechBox: {
    flex: 1,
    gap: theme.space.hair
  },
  scene: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: theme.space.lg,
    padding: theme.space.none,
    borderWidth: theme.space.none,
    borderBottomWidth: theme.space.none,
    backgroundColor: theme.color.transparent
  },
  sceneSpeech: {
    width: "64%",
    backgroundColor: theme.color.surfaceLow,
    borderRadius: theme.shape.md,
    borderColor: theme.color.goldBorderSoft,
    borderWidth: theme.space.hair,
    padding: theme.space.md,
    gap: theme.space.hair
  },
  sceneAvatar: {
    transform: [{ translateY: theme.space.xxxxl }]
  },
  tail: {
    position: "absolute",
    left: -theme.space.xs,
    bottom: theme.space.md,
    width: theme.space.md,
    height: theme.space.md,
    backgroundColor: theme.color.surfaceLow,
    transform: [{ rotate: "45deg" }]
  },
  sceneSpeaker: {
    ...theme.type.subtitle,
    color: theme.color.actionEdge
  },
  subtitle: {
    ...theme.type.label,
    color: theme.color.onSurface
  },
  sceneMessage: {
    fontFamily: theme.font.body,
    color: theme.color.onSurfaceMuted
  },
  speaker: {
    fontFamily: theme.font.display,
    fontSize: 12,
    color: theme.color.action
  },
  message: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    lineHeight: 18,
    color: theme.color.onSurface
  }
});
