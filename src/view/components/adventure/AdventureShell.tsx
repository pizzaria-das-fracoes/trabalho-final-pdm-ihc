import type { PropsWithChildren } from "react";
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import type { ToppingId } from "@/model/entities/progress";
import { CheeseBalance } from "@/view/components/cheeseBalance";
import { Screen, type MatchExit } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

export type AdventureLessonMeta = {
  unitTitle: string;
  roundIndex: number;
  totalRounds: number;
  streak: number;
};

type AdventureShellProps = PropsWithChildren<{
  title: string;
  equippedTopping: ToppingId;
  onNavigate: (route: string) => void;
  coins: number;
  matchExit?: MatchExit;
  onBack?: () => void;
  backAccessibilityLabel?: string;
  lessonMeta?: AdventureLessonMeta;
}>;

export const AdventureShell = ({
  children,
  title,
  equippedTopping,
  onNavigate,
  coins,
  matchExit,
  onBack,
  backAccessibilityLabel = "Voltar para a Trilha",
  lessonMeta
}: AdventureShellProps) => {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isCompact = width < 380 || height < 720;
  const progress = lessonMeta
    ? Math.min(100, Math.round(((lessonMeta.roundIndex + 1) / Math.max(1, lessonMeta.totalRounds)) * 100))
    : 0;

  return (
    <Screen navigation={false} coins={coins} equippedTopping={equippedTopping} activeRoute="/adventure" onNavigate={onNavigate} matchExit={matchExit} customHeader={
      <View
        style={[
          styles.header,
          isCompact && styles.headerCompact,
          { paddingTop: Math.max(insets.top, theme.space.xs) }
        ]}
      >
        <View style={styles.headerInner}>
          <View style={styles.headerLeft}>
            {onBack && (
              <Pressable
                onPress={matchExit?.active ? matchExit.exitConfirmation.handleRequestExit : onBack}
                accessibilityRole="button"
                accessibilityLabel={backAccessibilityLabel}
                style={({ pressed }) => [styles.backBtn, pressed && styles.btnPressed]}
              >
                <Svg width={20} height={20} viewBox="0 0 24 24">
                  <Path
                    d="M19 12H5M12 19l-7-7 7-7"
                    stroke={theme.color.hudText}
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </Svg>
              </Pressable>
            )}

            <View style={styles.titleWrap}>
              {!onBack && (
                <Svg width={22} height={22} viewBox="0 0 24 24">
                  <Path
                    d="M4 9 Q12 3 20 9 L12 21 Z"
                    fill={theme.color.gold}
                    stroke={pizzaSvgColors.strokeInk}
                    strokeWidth={1.8}
                    strokeLinejoin="round"
                  />
                  <Path
                    d="M3.5 9 Q12 2.5 20.5 9"
                    fill="none"
                    stroke={theme.color.woodLight}
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                </Svg>
              )}
              <Text
                style={[styles.headerTitle, isCompact && styles.headerTitleCompact]}
                numberOfLines={2}
                selectable={false}
              >
                {title}
              </Text>
            </View>
          </View>

          <CheeseBalance coins={coins} dark />
        </View>

        {lessonMeta && (
          <View style={styles.progressBarWrap}>
            <View style={styles.progressMetaRow}>
              <Text style={styles.unitMetaText} numberOfLines={1}>
                {lessonMeta.unitTitle}
              </Text>
              <View style={styles.metaRightRow}>
                <View
                  style={[
                    styles.streakPill,
                    lessonMeta.streak < 2 && styles.hiddenStreak
                  ]}
                  accessibilityElementsHidden={lessonMeta.streak < 2}
                  importantForAccessibility={
                    lessonMeta.streak < 2
                      ? "no-hide-descendants"
                      : "auto"
                  }
                >
                  <Text style={styles.streakText}>
                    Combo ×{Math.max(2, lessonMeta.streak)}
                  </Text>
                </View>
                <Text style={styles.stepCounter}>
                  {lessonMeta.roundIndex + 1}/{lessonMeta.totalRounds}
                </Text>
              </View>
            </View>
            <View style={styles.progressTrack} accessibilityLabel="Progresso da fase">
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
          </View>
        )}
      </View>

      }>
      {children}
    </Screen>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.color.canvas
  },
  header: {
    backgroundColor: theme.color.hudBg,
    borderBottomWidth: 4,
    borderBottomColor: theme.color.hudBorder,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.sm,
    gap: theme.space.sm
  },
  headerCompact: {
    paddingHorizontal: theme.space.md,
    paddingBottom: theme.space.xs,
    borderBottomWidth: 3
  },
  headerInner: {
    width: "100%",
    maxWidth: 960,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.sm
  },
  headerLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm
  },
  backBtn: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.hudButton,
    borderWidth: 2,
    borderColor: theme.color.hudBorder,
    alignItems: "center",
    justifyContent: "center"
  },
  titleWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  headerTitle: {
    flex: 1,
    fontFamily: theme.font.display,
    fontSize: 17.5,
    lineHeight: 21,
    color: theme.color.hudText
  },
  headerTitleCompact: {
    fontSize: 15,
    lineHeight: 18
  },
  btnPressed: {
    opacity: 0.85,
    transform: [{ translateY: 1.5 }]
  },
  progressBarWrap: {
    width: "100%",
    maxWidth: 960,
    alignSelf: "center",
    gap: theme.space.xs
  },
  progressMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.sm
  },
  unitMetaText: {
    flex: 1,
    fontFamily: theme.font.bodyBold,
    fontSize: 12,
    color: theme.color.hudMuted
  },
  metaRightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  streakPill: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.gold
  },
  hiddenStreak: {
    opacity: 0
  },
  streakText: {
    fontFamily: theme.font.display,
    fontSize: 11,
    color: theme.color.goldInk
  },
  stepCounter: {
    fontFamily: theme.font.display,
    fontSize: 12.5,
    color: theme.color.hudGold
  },
  progressTrack: {
    height: 8,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.hudButton,
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    backgroundColor: theme.color.success,
    borderRadius: theme.shape.full
  },
});
