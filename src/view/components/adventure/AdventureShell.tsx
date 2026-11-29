import type { PropsWithChildren } from "react";
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import type { ToppingId } from "@/model/entities/progress";
import { Screen } from "@/view/components/screen";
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
  soundEnabled: boolean;
  onToggleSound: () => void;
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
  soundEnabled,
  onToggleSound,
  onBack,
  backAccessibilityLabel = "Voltar para a Trilha",
  lessonMeta
}: AdventureShellProps) => {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isWide = width >= 540;
  const isCompact = width < 380 || height < 720;
  const progress = lessonMeta
    ? Math.min(100, Math.round(((lessonMeta.roundIndex + 1) / Math.max(1, lessonMeta.totalRounds)) * 100))
    : 0;

  return (
    <Screen navigation={false} scrollable coins={coins} equippedTopping={equippedTopping} activeRoute="/adventure" onNavigate={onNavigate} customHeader={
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
                onPress={onBack}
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

          <View style={styles.headerRight}>
            <View style={styles.coinBadge} accessibilityLabel={`${coins} Queijos`}>
              <Text style={styles.coinText} selectable={false}>
                {coins} {isWide ? "Queijos" : "Q"}
              </Text>
            </View>

            <Pressable
              onPress={onToggleSound}
              accessibilityRole="button"
              accessibilityLabel={soundEnabled ? "Desligar sons do jogo" : "Ligar sons do jogo"}
              style={({ pressed }) => [styles.soundBtn, pressed && styles.btnPressed]}
            >
              <Svg width={15} height={15} viewBox="0 0 24 24">
                {soundEnabled ? (
                  <Path
                    fill={theme.color.hudText}
                    d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"
                  />
                ) : (
                  <Path
                    fill={theme.color.hudText}
                    d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3z"
                  />
                )}
              </Svg>
              {!isCompact && (
                <Text style={styles.soundText} selectable={false}>
                  {soundEnabled ? "Som" : "Mudo"}
                </Text>
              )}
            </Pressable>
          </View>
        </View>

        {lessonMeta && (
          <View style={styles.progressBarWrap}>
            <View style={styles.progressMetaRow}>
              <Text style={styles.unitMetaText} numberOfLines={1}>
                {lessonMeta.unitTitle}
              </Text>
              <View style={styles.metaRightRow}>
                {lessonMeta.streak >= 2 && (
                  <View style={styles.streakPill}>
                    <Text style={styles.streakText}>Combo ×{lessonMeta.streak}</Text>
                  </View>
                )}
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
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  coinBadge: {
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.hudButton,
    borderWidth: 2,
    borderColor: theme.color.hudBorder,
    justifyContent: "center"
  },
  coinText: {
    fontFamily: theme.font.display,
    fontSize: 12.5,
    color: theme.color.hudGold
  },
  soundBtn: {
    minWidth: 44,
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.hudButton,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: theme.color.hudBorder,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs
  },
  soundText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 12,
    color: theme.color.hudText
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
