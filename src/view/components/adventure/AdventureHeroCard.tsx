import type { ReactNode } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { HatId } from "@/model/entities/progress";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { GameSurface } from "@/view/components/screen";
import { theme } from "@/view/theme";

type AdventureHeroCardProps = {
  overlay?: ReactNode;
  chefName: string;
  hat: HatId;
  totalCoursePercent: number;
  activeLessonNumber: number;
  totalLessonsCount: number;
  activeLessonTitle: string;
  allCompleted: boolean;
  activeLessonMastered: boolean;
  reducedMotion?: boolean;
  onPlayActive: () => void;
};

export const AdventureHeroCard = ({
  overlay,
  chefName,
  hat,
  totalCoursePercent,
  activeLessonNumber,
  totalLessonsCount,
  activeLessonTitle,
  allCompleted,
  activeLessonMastered,
  reducedMotion = false,
  onPlayActive
}: AdventureHeroCardProps) => {
  const ctaLabel = allCompleted
    ? `Jornada Completa · Rever ${activeLessonTitle}`
    : `Continuar: ${activeLessonTitle}`;

  return (
    <View>
      <View style={styles.scene}>
        <Image
          source={require("../../../../assets/caminhoDourado.png")}
          resizeMode="contain"
          accessible={false}
          aria-hidden
          style={styles.sceneImage}
        />
        <View pointerEvents="none" style={styles.sceneOverlay}>
          <View style={styles.dialogue}>
            <View aria-hidden>
              <PizzaAvatar
                size={theme.touchTarget}
                hat={hat}
                mood={allCompleted ? "excited" : "happy"}
                animated={!reducedMotion}
                glow
                reducedMotion={reducedMotion}
              />
            </View>
            <View style={styles.speech}>
              <Text style={styles.greeting}>{`Olá ${chefName}!\nBora desbravar essa aventura?`}</Text>
            </View>
          </View>
        </View>
        {overlay}
      </View>
      <GameSurface style={styles.summary}>
        <View pointerEvents="none" aria-hidden style={styles.panelOutline} />
        <View style={styles.progressCard}>
          <Text accessibilityRole="header" style={styles.progressTitle}>Seu progresso</Text>
          <View style={styles.phaseNumbers}>
            <View style={styles.phaseMarker}>
              <Svg aria-hidden width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
                <Path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z" fill={theme.color.goldSoft} stroke={theme.color.woodDark} strokeWidth={2} />
                <Path d="M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" fill={theme.color.woodDark} />
              </Svg>
              <Text style={styles.phaseNumber} accessibilityLabel={`Fase atual ${activeLessonNumber}`}>
                {activeLessonNumber}
              </Text>
            </View>
            <View style={styles.phaseMarker}>
              <Svg aria-hidden width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
                <Path d="M3 21V5h4v4h3V5h4v4h3V5h4v16H3Z" fill={theme.color.goldSoft} stroke={theme.color.woodDark} strokeWidth={2} strokeLinejoin="round" />
                <Path d="M9 21v-4a3 3 0 0 1 6 0v4" fill="none" stroke={theme.color.woodDark} strokeWidth={2} />
              </Svg>
              <Text style={styles.phaseNumber} accessibilityLabel={`${totalLessonsCount} fases no total`}>
                {totalLessonsCount}
              </Text>
            </View>
          </View>
          <View
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Progresso total da aventura"
            accessibilityValue={{ min: 0, max: 100, now: totalCoursePercent }}
            style={styles.track}
          >
            <View style={[styles.fill, { width: `${totalCoursePercent}%` }]} />
          </View>
        </View>

        {activeLessonMastered ? (
          <Text style={styles.progressTitle}>Todas as fases com nota máxima!</Text>
        ) : (
          <Pressable
            onPress={onPlayActive}
            accessibilityRole="button"
            accessibilityLabel={ctaLabel}
            style={({ pressed }) => [styles.ctaBtn, pressed && styles.ctaBtnPressed]}
          >
            <Text style={styles.ctaText} selectable={false}>
              {allCompleted ? "Rever fase" : "Continuar"}
            </Text>
            <Text style={styles.ctaLessonTitle} selectable={false}>{activeLessonTitle}</Text>
          </Pressable>
        )}
      </GameSurface>
    </View>
  );
};

const styles = StyleSheet.create({
  scene: {
    width: "100%",
    aspectRatio: 2172 / 724
  },
  sceneImage: {
    width: "100%",
    height: "100%"
  },
  sceneOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: theme.space.xl
  },
  dialogue: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    maxWidth: "80%"
  },
  speech: {
    flexShrink: 1,
    paddingHorizontal: theme.space.tiny,
    paddingVertical: theme.space.xxs,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.md,
    borderWidth: theme.space.xxs,
    borderColor: theme.color.woodDark
  },
  greeting: {
    ...theme.type.label,
    color: theme.color.woodEdge
  },
  summary: {
    marginTop: -theme.space.lg,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    backgroundColor: theme.color.surfaceLow,
    paddingTop: theme.space.xl,
    paddingHorizontal: theme.space.lg,
    gap: theme.space.md
  },
  panelOutline: {
    position: "absolute",
    top: theme.space.none,
    left: theme.space.none,
    right: theme.space.none,
    height: theme.shape.xl,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    borderWidth: theme.space.xxs,
    borderBottomWidth: theme.space.none,
    borderColor: theme.color.woodDark
  },
  progressCard: {
    gap: theme.space.xs
  },
  progressTitle: {
    ...theme.type.sectionTitle,
    color: theme.color.woodEdge,
    textAlign: "center"
  },
  phaseNumbers: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  phaseMarker: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  phaseNumber: {
    ...theme.type.label,
    color: theme.color.woodEdge
  },
  track: {
    height: theme.space.base,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surfaceMid,
    overflow: "hidden"
  },
  fill: {
    height: "100%",
    backgroundColor: theme.color.success,
    borderRadius: theme.shape.full
  },
  ctaBtn: {
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.action,
    borderWidth: theme.space.xxs,
    borderBottomWidth: theme.space.xsPlus,
    borderColor: theme.color.actionEdge,
    alignItems: "center",
    justifyContent: "center"
  },
  ctaBtnPressed: {
    borderBottomWidth: theme.space.xxs,
    transform: [{ translateY: theme.space.xxs }]
  },
  ctaText: {
    ...theme.type.subtitle,
    color: theme.color.onAction,
    textAlign: "center"
  },
  ctaLessonTitle: {
    ...theme.type.label,
    color: theme.color.onAction,
    textAlign: "center"
  }
});
