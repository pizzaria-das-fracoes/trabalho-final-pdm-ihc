import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { HatId } from "@/model/entities/progress";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { theme } from "@/view/theme";

type AdventureHeroCardProps = {
  chefName: string;
  hat: HatId;
  totalCoursePercent: number;
  totalStars: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  activeLessonTitle: string;
  allCompleted: boolean;
  reducedMotion?: boolean;
  onPlayActive: () => void;
};

export const AdventureHeroCard = ({
  chefName,
  hat,
  totalCoursePercent,
  totalStars,
  completedLessonsCount,
  totalLessonsCount,
  activeLessonTitle,
  allCompleted,
  reducedMotion = false,
  onPlayActive
}: AdventureHeroCardProps) => {
  const ctaLabel = allCompleted
    ? `Jornada Completa · Rever ${activeLessonTitle}`
    : `Continuar: ${activeLessonTitle}`;

  return (
    <View style={styles.card}>
      <ImageBackground source={require("../../../../assets/v3/pizzaria-perfil.png")} resizeMode="cover" style={styles.topRow}>
        <PizzaAvatar
          size={58}
          hat={hat}
          mood={allCompleted ? "excited" : "happy"}
          animated={!reducedMotion}
          reducedMotion={reducedMotion}
          label={`Chef ${chefName} na Aventura`}
        />

        <View style={styles.titlesCol}>
          <Text style={styles.kicker}>Olá, {chefName}!</Text>
          <Text style={styles.title}>Trilha da Pizzaria</Text>

          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <Text style={styles.statLabel}>Fases</Text>
              <Text style={styles.statText} accessibilityLabel={`${completedLessonsCount} de ${totalLessonsCount} fases concluídas`}>
                {completedLessonsCount} de {totalLessonsCount}
              </Text>
            </View>
            <View style={styles.statCol}>
              <Text style={styles.statLabel}>Estrelas</Text>
              <View style={styles.statValueRow}>
                <Svg width={12} height={12} viewBox="0 0 24 24">
                  <Path
                    fill={theme.color.gold}
                    d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"
                  />
                </Svg>
                <Text style={styles.statText}>{totalStars}</Text>
              </View>
            </View>
            <View style={styles.statCol}>
              <Text style={styles.statLabel}>Progresso</Text>
              <Text style={styles.statText}>{totalCoursePercent}%</Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.track} accessibilityLabel={`Progresso total da aventura: ${totalCoursePercent}%`}>
        <View
          style={[
            styles.fill,
            { width: `${Math.min(100, Math.max(0, totalCoursePercent))}%` }
          ]}
        />
      </View>

      <Pressable
        onPress={onPlayActive}
        accessibilityRole="button"
        accessibilityLabel={ctaLabel}
        style={({ pressed }) => [styles.ctaBtn, pressed && styles.ctaBtnPressed]}
      >
        <Text style={styles.ctaKicker} selectable={false}>
          {allCompleted ? "Jornada Completa" : "Continuar"}
        </Text>
        <Text style={styles.ctaText} selectable={false}>
          {allCompleted ? `Rever ${activeLessonTitle}` : activeLessonTitle}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: theme.space.lg,
    gap: theme.space.md
  },
  topRow: {
    padding: theme.space.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  titlesCol: {
    flex: 1,
    backgroundColor: theme.color.goldSoft,
    padding: theme.space.xs,
    gap: theme.space.xs
  },
  kicker: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12.5,
    color: theme.color.magicInk
  },
  title: {
    fontFamily: theme.font.display,
    fontSize: 19,
    lineHeight: 23,
    color: theme.color.onSurface
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.md
  },
  statCol: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    gap: theme.space.hair
  },
  statLabel: {
    fontFamily: theme.font.body,
    fontSize: 10.5,
    color: theme.color.onSurfaceMuted,
    textAlign: "center",
    minHeight: 14
  },
  statValueRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs,
    minHeight: 16
  },
  statText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  track: {
    height: 10,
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
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.actionEdge,
    alignItems: "center",
    justifyContent: "center"
  },
  ctaBtnPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  ctaKicker: {
    fontFamily: theme.font.bodyBold,
    fontSize: 12,
    lineHeight: 16,
    color: theme.color.onAction
  },
  ctaText: {
    fontFamily: theme.font.display,
    fontSize: 15,
    lineHeight: 20,
    color: theme.color.onAction,
    textAlign: "center"
  }
});