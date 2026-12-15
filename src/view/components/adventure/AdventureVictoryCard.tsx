import { useEffect, useRef } from "react";
import { Platform, AccessibilityInfo, Animated, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import type { HatId } from "@/model/entities/progress";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { pizzaSvgColors, theme } from "@/view/theme";

type AdventureVictoryCardProps = {
  worldTitle: string;
  stars: number;
  chefName: string;
  hat: HatId;
  isFirstClear: boolean;
  sessionXpEarned: number;
  sessionCoinsEarned: number;
  reducedMotion?: boolean;
  onReplay: () => void;
  onMap: () => void;
};

export const AdventureVictoryCard = ({
  worldTitle,
  stars,
  chefName,
  hat,
  isFirstClear,
  sessionXpEarned,
  sessionCoinsEarned,
  reducedMotion = false,
  onReplay,
  onMap
}: AdventureVictoryCardProps) => {
  const starScales = useRef([
    new Animated.Value(reducedMotion ? 1 : 0.6),
    new Animated.Value(reducedMotion ? 1 : 0.6),
    new Animated.Value(reducedMotion ? 1 : 0.6)
  ]).current;

  useEffect(() => {
    if (reducedMotion) {
      starScales.forEach((anim) => anim.setValue(1));
      return;
    }

    let cancelled = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((sysReduced) => {
      if (cancelled) return;
      if (sysReduced || reducedMotion) {
        starScales.forEach((anim) => anim.setValue(1));
        return;
      }
      starScales.forEach((anim, index) => {
        anim.setValue(0.6);
        Animated.spring(anim, {
          toValue: 1,
          delay: index * 110,
          friction: 5,
          tension: 120,
          useNativeDriver: Platform.OS !== "web"
        }).start();
      });
    });

    return () => {
      cancelled = true;
    };
  }, [reducedMotion, starScales, stars]);

  return (
    <GameSurface style={styles.card}>
      <PizzaAvatar
        size={110}
        hat={hat}
        mood="excited"
        animated={!reducedMotion}
        reducedMotion={reducedMotion}
      />

      <View style={styles.heading}>
        <Text style={styles.kicker}>Turno Concluído</Text>
        <Text style={styles.chef}>{chefName}</Text>
        <Text style={styles.title}>Fornada Completa!</Text>
        <Text style={styles.sub}>
          Você completou todos os desafios de {worldTitle}!
        </Text>
      </View>

      <View style={styles.starsRow} accessibilityLabel={`${stars} de 3 estrelas`}>
        {[1, 2, 3].map((n, index) => {
          const earned = n <= stars;
          return (
            <Animated.View
              key={n}
              style={earned ? { transform: [{ scale: starScales[index] }] } : undefined}
            >
              <Svg width={48} height={48} viewBox="0 0 24 24">
                <Path
                  fill={earned ? theme.color.gold : theme.color.surfaceHigh}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                  d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"
                />
              </Svg>
            </Animated.View>
          );
        })}
      </View>

      <View style={styles.rewardsRow}>
        <View style={styles.rewardPill}>
          <Text style={styles.rewardValue}>+{sessionXpEarned} XP</Text>
        </View>
        <View style={styles.rewardPill}>
          <Text style={styles.rewardValue}>+{sessionCoinsEarned} Queijos</Text>
        </View>
      </View>

      <Text style={styles.bonusNote}>
        {isFirstClear
          ? "Primeira conclusão! Suas estrelas foram salvas na trilha."
          : sessionXpEarned > 0
            ? "Nova melhor marca! Suas recompensas foram salvas."
            : "Sua melhor marca continua salva na trilha."}
      </Text>

      <View style={styles.actionsRow}>
        {stars < 3 && <Pressable
          onPress={onReplay}
          accessibilityRole="button"
          accessibilityLabel="Jogar de novo"
          style={({ pressed }) => [styles.outlineBtn, pressed && styles.btnPressed]}
        >
          <Text style={styles.outlineBtnText} selectable={false}>
            Jogar de novo
          </Text>
        </Pressable>}

        <Pressable
          onPress={onMap}
          accessibilityRole="button"
          accessibilityLabel="Continuar trilha"
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.btnPressed]}
        >
          <Text style={styles.primaryBtnText} selectable={false}>
            Continuar trilha
          </Text>
        </Pressable>
      </View>
    </GameSurface>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.lg,
    padding: theme.space.xl,
    borderRadius: theme.shape.xl,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.gold
  },
  heading: {
    alignItems: "center",
    gap: theme.space.xs
  },
  kicker: {
    fontFamily: theme.font.display,
    fontSize: 13,
    color: theme.color.goldInk,
    textAlign: "center"
  },
  chef: {
    fontFamily: theme.font.display,
    fontSize: 20,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  title: {
    fontFamily: theme.font.display,
    fontSize: 26,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  sub: {
    fontFamily: theme.font.body,
    fontSize: 15,
    lineHeight: 21,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  rewardsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.sm
  },
  rewardPill: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1.5,
    borderColor: theme.color.goldBorderSoft
  },
  rewardValue: {
    fontFamily: theme.font.display,
    fontSize: 13.5,
    color: theme.color.goldInk
  },
  bonusNote: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 13,
    lineHeight: 18,
    color: theme.color.successInk,
    textAlign: "center"
  },
  actionsRow: {
    width: "100%",
    maxWidth: 440,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.space.sm
  },
  outlineBtn: {
    flex: 1,
    minWidth: 132,
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.outlineVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  outlineBtnText: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  primaryBtn: {
    flex: 1,
    minWidth: 152,
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.success,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.successEdge,
    alignItems: "center",
    justifyContent: "center"
  },
  primaryBtnText: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.white,
    textAlign: "center"
  },
  btnPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  }
});
