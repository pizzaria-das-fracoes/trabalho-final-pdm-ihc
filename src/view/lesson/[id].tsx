import { FlatList, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { AdventureChoiceGrid } from "@/view/components/adventure/AdventureChoiceGrid";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";
import { AdventureShell } from "@/view/components/adventure/AdventureShell";
import { AdventureVictoryCard } from "@/view/components/adventure/AdventureVictoryCard";
import { LessonStageVisual } from "@/view/components/lessonStageVisual";
import { U2AreaLessonExperience } from "@/view/components/u2AreaLessonExperience";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useLessonViewModel } from "@/viewmodel/useLessonViewModel";

type LessonSection = "prompt" | "visual" | "choices" | "feedback";

const SECTIONS: LessonSection[] = ["prompt", "visual", "choices", "feedback"];

const LessonScreen = () => {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 480 || height < 740;
  const [state, actions] = useLessonViewModel();
  const [exitState, exitActions] = useBackGuardViewModel();
  const matchExit = {
    active: true,
    exitConfirmation: { ...exitState, ...exitActions },
    onExit: actions.handleBackToMap,
    title: "Sair da fase?"
  };
  const isU2Area = state.session.lessonId === "u2-area" && state.pedagogyStage !== null;

  if (state.completed) {
    return (
      <AdventureShell
        title={state.session.title}
        equippedTopping={state.profile.equippedTopping}
        onNavigate={actions.handleNavigate}
        coins={state.profile.coins}
        matchExit={matchExit}
        onBack={actions.handleBackToMap}
        backAccessibilityLabel="Voltar para a Trilha"
        lessonMeta={{
          unitTitle: state.session.unitTitle,
          roundIndex: state.roundIndex,
          totalRounds: state.totalRounds,
          streak: state.profile.streak
        }}
      >
        <AdventureVictoryCard
          worldTitle={state.session.title}
          stars={state.earnedStars}
          chefName={state.profile.chefName}
          hat={state.profile.equippedHat}
          isFirstClear={state.isFirstClear}
          sessionXpEarned={state.sessionXpEarned}
          sessionCoinsEarned={state.sessionCoinsEarned}
          reducedMotion={state.profile.reducedMotion}
          onReplay={actions.handleRestart}
          onMap={actions.handleBackToMap}
        />
      </AdventureShell>
    );
  }

  return (
    <AdventureShell
      title={state.session.title}
      equippedTopping={state.profile.equippedTopping}
      onNavigate={actions.handleNavigate}
      coins={state.profile.coins}
      matchExit={matchExit}
      onBack={actions.handleBackToMap}
      backAccessibilityLabel="Voltar para a Trilha"
      lessonMeta={{
        unitTitle: state.session.unitTitle,
        roundIndex: state.roundIndex,
        totalRounds: state.totalRounds,
        streak: state.profile.streak
      }}
    >
      <FlatList
        data={SECTIONS}
        keyExtractor={(item) => item}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          state.error ? <Text style={styles.errorText}>{state.error}</Text> : undefined
        }
        ListFooterComponent={
          isU2Area && state.pedagogyStage !== "assessment" ? undefined :
          <AdventureLessonFooter
            feedback={state.feedback}
            hat={state.profile.equippedHat}
            reducedMotion={state.profile.reducedMotion}
            busy={state.busy}
            isLastRound={state.roundIndex + 1 >= state.totalRounds}
            onNextRound={actions.handleNextRound}
          />
        }
        renderItem={({ item }) => {
          if (item === "prompt") {
            if (isU2Area && state.pedagogyStage !== "assessment") return null;
            return (
              <Text style={[styles.prompt, isCompact && styles.promptCompact]}>
                {state.question.prompt}
              </Text>
            );
          }
          if (item === "visual") {
            if (isU2Area && state.pedagogyStage && state.pedagogyRepresentation) {
              return (
                <U2AreaLessonExperience
                  stage={state.pedagogyStage}
                  representation={state.pedagogyRepresentation}
                  practiceSelection={state.practiceSelection}
                  practiceSummary={state.practiceSummary}
                  practiceMessage={state.practiceMessage}
                  practiceComplete={state.practiceComplete}
                  learningReturnStage={state.learningReturnStage}
                  reviewingLearning={state.reviewingLearning}
                  showHint={state.showPedagogyHint}
                  hat={state.profile.equippedHat}
                  onStartPractice={actions.handleBeginPractice}
                  onSkipLearning={actions.handleSkipLearning}
                  onReviewLearning={actions.handleReviewLearning}
                  onSelectPracticeGroup={actions.handleSelectPracticeGroup}
                  onResetPractice={actions.handleResetPractice}
                  onCheckPractice={actions.handleCheckPractice}
                  onStartAssessment={actions.handleBeginAssessment}
                  onToggleHint={actions.handleTogglePedagogyHint}
                />
              );
            }
            return (
              <LessonStageVisual
                visual={state.question.visual}
                topping={state.profile.equippedTopping}
                selectedAnswer={state.selectedAnswer}
                onSelectAnswer={actions.handleSelectAnswer}
              />
            );
          }
          if (item === "choices") {
            if (state.question.interaction !== "choice" || !state.question.options) return null;
            return (
              <AdventureChoiceGrid
                options={state.question.options}
                selected={state.selectedAnswer}
                wrongAttempts={state.wrongAttempts}
                correct={Boolean(state.feedback?.correct)}
                disabled={state.busy || Boolean(state.feedback?.correct)}
                onSelect={actions.handleSelectAnswer}
              />
            );
          }
          return <View style={styles.feedbackSpacer} />;
        }}
      />
    </AdventureShell>
  );
};

const styles = StyleSheet.create({
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  listContent: {
    padding: theme.space.lg,
    gap: theme.space.md,
    paddingBottom: theme.space.xl
  },
  feedbackSpacer: {
    height: theme.space.sm
  },
  prompt: {
    fontFamily: theme.font.bodyBold,
    fontSize: 18.5,
    lineHeight: 24,
    color: theme.color.onSurface
  },
  promptCompact: {
    fontSize: 16.5,
    lineHeight: 21.5
  }
});

export default LessonScreen;
