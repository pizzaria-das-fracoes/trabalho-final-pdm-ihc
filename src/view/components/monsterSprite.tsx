import { useEffect, useRef } from "react";
import { Platform, AccessibilityInfo, Animated, Easing } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";
import { monsterSvgColors } from "@/view/theme";

type MonsterSpriteProps = {
  size?: number;
  mood?: "hungry" | "happy" | "surprised";
  animated?: boolean;
  reducedMotion?: boolean;
  label?: string;
};

export const MonsterSprite = ({
  size = 112,
  mood = "hungry",
  animated = true,
  reducedMotion = false,
  label = "Monstrinho Comilão esperando fatias de pizza"
}: MonsterSpriteProps) => {
  const bounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animated || reducedMotion) {
      bounce.setValue(0);
      return;
    }

    let loop: Animated.CompositeAnimation | null = null;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (reduced || reducedMotion) return;
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(bounce, {
            toValue: -5,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: Platform.OS !== "web"
          }),
          Animated.timing(bounce, {
            toValue: 0,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: Platform.OS !== "web"
          })
        ])
      );
      loop.start();
    });

    return () => {
      loop?.stop();
    };
  }, [animated, bounce, reducedMotion]);

  return (
    <Animated.View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ transform: [{ translateY: bounce }] }}
    >
      <Svg width={size} height={size} viewBox="0 0 140 140">
        {/* Chifrinhos dourados */}
        <Path
          d="M42 36 Q32 18 46 16 Q50 25 53 32 Z"
          fill={monsterSvgColors.horn}
          stroke={monsterSvgColors.ink}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <Path
          d="M98 36 Q108 18 94 16 Q90 25 87 32 Z"
          fill={monsterSvgColors.horn}
          stroke={monsterSvgColors.ink}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Pés arredondados */}
        <Ellipse cx={50} cy={126} rx={13} ry={7} fill={monsterSvgColors.bodyShade} stroke={monsterSvgColors.ink} strokeWidth={2.5} />
        <Ellipse cx={90} cy={126} rx={13} ry={7} fill={monsterSvgColors.bodyShade} stroke={monsterSvgColors.ink} strokeWidth={2.5} />

        {/* Braços fofinhos */}
        <Path
          d={mood === "happy" ? "M26 78 Q10 60 18 50" : "M26 82 Q12 86 16 98"}
          fill="none"
          stroke={monsterSvgColors.bodyShade}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <Path
          d={mood === "happy" ? "M114 78 Q130 60 122 50" : "M114 82 Q128 86 124 98"}
          fill="none"
          stroke={monsterSvgColors.bodyShade}
          strokeWidth={10}
          strokeLinecap="round"
        />

        {/* Corpo principal */}
        <Path
          d="M28 84 C26 44 46 28 70 28 C94 28 114 44 112 84 C111 114 94 124 70 124 C46 124 29 114 28 84 Z"
          fill={monsterSvgColors.body}
          stroke={monsterSvgColors.ink}
          strokeWidth={3}
        />

        {/* Barriga + Babador de pizzaria */}
        <Ellipse cx={70} cy={96} rx={27} ry={22} fill={monsterSvgColors.belly} />
        <Path
          d="M46 92 Q70 100 94 92 L90 116 Q70 124 50 116 Z"
          fill={monsterSvgColors.bib}
          stroke={monsterSvgColors.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <Circle cx={70} cy={106} r={5} fill={monsterSvgColors.bibAccent} />

        {/* Olhão expressivo */}
        <Circle cx={70} cy={55} r={16} fill={monsterSvgColors.eyeWhite} stroke={monsterSvgColors.ink} strokeWidth={2.8} />
        <Circle
          cx={mood === "surprised" ? 70 : 72}
          cy={mood === "surprised" ? 53 : 56}
          r={mood === "surprised" ? 5.5 : 7}
          fill={monsterSvgColors.ink}
        />
        <Circle cx={68} cy={52} r={2.5} fill={monsterSvgColors.eyeWhite} />

        {/* Boca */}
        {mood === "hungry" ? (
          <>
            <Path
              d="M51 77 Q70 96 89 77 Z"
              fill={monsterSvgColors.mouth}
              stroke={monsterSvgColors.ink}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <Path d="M62 85 Q70 91 78 85 Z" fill={monsterSvgColors.tongue} />
            <Path d="M58 77 L61 82 L64 77 Z" fill={monsterSvgColors.eyeWhite} />
            <Path d="M76 77 L79 82 L82 77 Z" fill={monsterSvgColors.eyeWhite} />
          </>
        ) : mood === "happy" ? (
          <>
            <Path
              d="M52 76 Q70 92 88 76"
              fill="none"
              stroke={monsterSvgColors.ink}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <Ellipse cx={47} cy={72} rx={5} ry={3} fill={monsterSvgColors.tongue} opacity={0.65} />
            <Ellipse cx={93} cy={72} rx={5} ry={3} fill={monsterSvgColors.tongue} opacity={0.65} />
          </>
        ) : (
          <Circle
            cx={70}
            cy={81}
            r={6.5}
            fill={monsterSvgColors.mouth}
            stroke={monsterSvgColors.ink}
            strokeWidth={2.4}
          />
        )}
      </Svg>
    </Animated.View>
  );
};
