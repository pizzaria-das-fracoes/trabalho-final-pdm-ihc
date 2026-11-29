import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { AdventureHeroCard } from "@/view/components/adventure/AdventureHeroCard";
import {
  AdventureTrailRoad,
  type WindingAlign
} from "@/view/components/adventure/AdventureTrailRoad";
import { AdventurePizzaNode } from "@/view/components/adventure/AdventurePizzaNode";
import { Screen } from "@/view/components/screen";
import { AdventureUnitBanner } from "@/view/components/adventure/AdventureUnitBanner";
import { theme } from "@/view/theme";
import { useAdventureViewModel } from "@/viewmodel/useAdventureViewModel";

const WINDING_PATTERN: readonly WindingAlign[] = ["left", "center", "right", "center"];

const AdventureScreen = () => {
  const { width } = useWindowDimensions();
  const [state, actions] = useAdventureViewModel();
  const trackWidth = Math.max(1, Math.min(360, width - 2 * theme.space.lg));
  const clusterWidth = Math.min(trackWidth, width < 360 ? 116 : 128);

  return (
    <Screen scrollable equippedTopping={state.profile.equippedTopping} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate}
      title="FatiaMática · Aventura"
      coins={state.profile.coins}
      soundEnabled={state.profile.soundEnabled}
      onToggleSound={actions.handleToggleSound}
    >
      <View style={styles.page}>
        {state.error && <Text style={styles.errorText}>{state.error}</Text>}

        <AdventureHeroCard
          chefName={state.profile.chefName}
          hat={state.profile.equippedHat}
          totalCoursePercent={state.totalCoursePercent}
          totalStars={state.totalStars}
          completedLessonsCount={state.completedLessonsCount}
          totalLessonsCount={state.totalLessonsCount}
          activeLessonTitle={state.activeLesson.title}
          allCompleted={state.allCompleted}
          reducedMotion={state.profile.reducedMotion}
          onPlayActive={actions.handlePlayActiveLesson}
        />

        {state.lockedHint && (
          <View style={styles.lockedBanner}>
            <Text style={styles.lockedHintText}>{state.lockedHint}</Text>
            <Pressable
              onPress={actions.handleDismissLockedHint}
              accessibilityRole="button"
              accessibilityLabel="Fechar aviso de fase bloqueada"
              style={({ pressed }) => [styles.dismissBtn, pressed && styles.dismissBtnPressed]}
            >
              <Text style={styles.dismissText}>OK</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.trailList}>
          {state.units.map((unitProgress) => {
            const { unit, masteryPercent, completedCount, totalCount, lessons } = unitProgress;
            return (
              <View key={unit.id} style={styles.unitSection}>
                <AdventureUnitBanner
                  unitNumber={unit.number}
                  unitId={unit.id}
                  title={unit.title}
                  accent={unit.accent}
                  masteryPercent={masteryPercent}
                  completedCount={completedCount}
                  totalCount={totalCount}
                />

                <View style={styles.nodesTrack}>
                  {lessons.map((item, idx) => {
                    const align = WINDING_PATTERN[idx % WINDING_PATTERN.length];
                    const nextAlign =
                      idx < lessons.length - 1
                        ? WINDING_PATTERN[(idx + 1) % WINDING_PATTERN.length]
                        : null;

                    return (
                      <View
                        key={item.lesson.id}
                        style={[styles.nodeStepWrap, { width: trackWidth }]}
                      >
                        <View
                          style={[
                            styles.nodeAlignRow,
                            { width: trackWidth },
                            align === "left"
                              ? styles.alignLeft
                              : align === "right"
                                ? styles.alignRight
                                : styles.alignCenter
                          ]}
                        >
                          <AdventurePizzaNode
                            lesson={item.lesson}
                            status={item.status}
                            stars={item.stars}
                            accent={unit.accent}
                            clusterWidth={clusterWidth}
                            onPress={() => actions.handleOpenLesson(item.lesson, item.status)}
                          />
                        </View>

                        {nextAlign && (
                          <AdventureTrailRoad
                            from={align}
                            to={nextAlign}
                            trackWidth={trackWidth}
                            clusterWidth={clusterWidth}
                            completed={item.status === "completed"}
                          />
                        )}
                      </View>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    gap: theme.space.lg
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  lockedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.sm,
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 2,
    borderColor: theme.color.gold
  },
  lockedHintText: {
    flex: 1,
    fontFamily: theme.font.bodyBold,
    fontSize: 13.5,
    color: theme.color.goldInk
  },
  dismissBtn: {
    minWidth: 44,
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.goldEdge,
    alignItems: "center",
    justifyContent: "center"
  },
  dismissBtnPressed: {
    opacity: 0.85
  },
  dismissText: {
    fontFamily: theme.font.display,
    fontSize: 13,
    color: theme.color.onSurface
  },
  trailList: {
    gap: theme.space.xl
  },
  unitSection: {
    gap: theme.space.md
  },
  nodesTrack: {
    alignItems: "center",
    paddingVertical: theme.space.sm
  },
  nodeStepWrap: {
    alignItems: "center"
  },
  nodeAlignRow: {
    flexDirection: "row"
  },
  alignLeft: {
    justifyContent: "flex-start"
  },
  alignCenter: {
    justifyContent: "center"
  },
  alignRight: {
    justifyContent: "flex-end"
  }
});

export default AdventureScreen;
