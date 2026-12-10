import type { ReactNode } from "react";
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { AdventureHeroCard } from "@/view/components/adventure/AdventureHeroCard";
import {
  AdventureTrailRoad,
  type WindingAlign
} from "@/view/components/adventure/AdventureTrailRoad";
import { AdventurePizzaNode } from "@/view/components/adventure/AdventurePizzaNode";
import { GameSurface, Screen } from "@/view/components/screen";
import { AdventureUnitBanner } from "@/view/components/adventure/AdventureUnitBanner";
import { theme } from "@/view/theme";
import { useAdventureViewModel } from "@/viewmodel/useAdventureViewModel";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";

const WINDING_PATTERN: readonly WindingAlign[] = ["left", "center", "right", "center"];

type UnitProgress = ReturnType<typeof useAdventureViewModel>[0]["units"][number];

const AdventureScreen = () => {
  const { width } = useWindowDimensions();
  const [state, actions] = useAdventureViewModel();
  const [exitState, exitActions] = useBackGuardViewModel(true);
  const trackWidth = Math.max(1, Math.min(360, width - 2 * theme.space.lg));
  const clusterWidth = Math.min(trackWidth, width < 360 ? 116 : 128);

  const renderHeader = (screenHeader: ReactNode) => (
    <View style={styles.page}>
      <AdventureHeroCard
        overlay={screenHeader}
        chefName={state.profile.chefName}
        hat={state.profile.equippedHat}
        totalCoursePercent={state.totalCoursePercent}
        activeLessonNumber={state.activeLesson.order}
        totalLessonsCount={state.totalLessonsCount}
        activeLessonTitle={state.activeLesson.title}
        allCompleted={state.allCompleted}
        activeLessonMastered={state.activeLessonMastered}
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
    </View>
  );

  const renderUnit = ({ item: unitProgress }: { item: UnitProgress }) => {
    const { unit, masteryPercent, completedCount, totalCount, lessons } = unitProgress;
    return (
      <GameSurface style={styles.unitSection}>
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
      </GameSurface>
    );
  };

  return (
    <Screen
      appExitConfirmation={{ ...exitState, ...exitActions }}
      balanceOnly
      fullWidthContent
      headerless={state.loading || Boolean(state.error)}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
      coins={state.profile.coins}
      renderWithHeader={(screenHeader) => state.loading ? (
        <View
          style={styles.loadingState}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Carregando o progresso da aventura"
        >
          <Text style={styles.loadingText} accessibilityLiveRegion="polite">
            Preparando sua aventura...
          </Text>
        </View>
      ) : state.error ? (
        <View style={styles.loadingState}>
          <Text style={styles.errorText}>{state.error}</Text>
        </View>
      ) : (
        <FlatList
          data={state.units}
          renderItem={renderUnit}
          keyExtractor={(item) => item.unit.id}
          ListHeaderComponent={renderHeader(screenHeader)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  loadingState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.space.lg
  },
  loadingText: {
    ...theme.type.body,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  page: {
    gap: theme.space.lg
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  lockedBanner: {
    marginHorizontal: theme.space.lg,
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
  listContent: {
    backgroundColor: theme.color.surfaceLow
  },
  unitSection: {
    paddingTop: theme.space.xl,
    paddingBottom: theme.space.lg,
    paddingHorizontal: theme.space.lg,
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
