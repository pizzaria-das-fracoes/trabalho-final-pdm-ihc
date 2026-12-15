import { useEffect, useRef } from "react";
import { Platform, AccessibilityInfo, Animated, Easing } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { theme } from "@/view/theme";

type TutorialHandProps = {
  reducedMotion: boolean;
};

// Curva `motion.easing.standard` documentada em docs/design-system/02-tokens.md
// (cubic-bezier(0.2, 0, 0, 1)). `theme.motion` ainda não expõe um token de easing.
const standardEasing = Easing.bezier(0.2, 0, 0, 1);

export const TutorialHand = ({ reducedMotion }: TutorialHandProps) => {
  const press = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    press.setValue(0);
    if (reducedMotion) return;

    let mounted = true;
    let loop: Animated.CompositeAnimation | null = null;

    void AccessibilityInfo.isReduceMotionEnabled().then((systemReduced) => {
      if (!mounted || systemReduced) return;

      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(press, {
            toValue: 1,
            duration: theme.motion.duration.medium,
            easing: standardEasing,
            useNativeDriver: Platform.OS !== "web"
          }),
          Animated.delay(theme.motion.duration.short),
          Animated.timing(press, {
            toValue: 0,
            duration: theme.motion.duration.medium,
            easing: standardEasing,
            useNativeDriver: Platform.OS !== "web"
          }),
          Animated.delay(theme.motion.duration.medium)
        ])
      );
      loop.start();
    });

    return () => {
      mounted = false;
      loop?.stop();
      press.stopAnimation();
    };
  }, [press, reducedMotion]);

  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      style={{
        width: theme.touchTarget,
        height: theme.touchTarget,
        transform: [
          {
            translateY: press.interpolate({
              inputRange: [0, 1],
              outputRange: [theme.space.none, theme.space.md]
            })
          },
          {
            scale: press.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0.94]
            })
          }
        ]
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 64 64">
        <Circle
          cx={22}
          cy={12}
          r={10}
          fill="none"
          stroke={theme.color.action}
          strokeWidth={3}
        />
        <Path
          d="M18 34 V15 Q18 8 23 8 Q28 8 28 15 V28 Q34 22 38 29 Q44 25 48 33 Q55 30 56 39 V45 Q56 52 49 59 H29 L12 40 Q7 34 12 30 Q15 28 18 34 Z"
          fill={theme.color.surface}
          stroke={theme.color.onSurface}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
};
