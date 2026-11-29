import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { AdventureChoiceGrid } from "@/view/components/adventure/AdventureChoiceGrid";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";
import { AdventureShell } from "@/view/components/adventure/AdventureShell";
import { AdventureVictoryCard } from "@/view/components/adventure/AdventureVictoryCard";
import { LessonStageVisual } from "@/view/components/lessonStageVisual";
import { theme } from "@/view/theme";
import { useLessonViewModel } from "@/viewmodel/useLessonViewModel";

const LessonScreen = () => {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 480 || height < 740;
  const [state, actions] = useLessonViewModel();

  return (
    <AdventureShell
      title={state.session.title}
      equippedTopping={state.profile.equippedTopping}
      onNavigate={actions.handleNavigate}
      coins={state.profile.coins}
      soundEnabled={state.profile.soundEnabled}
      onToggleSound={actions.handleToggleSound}
      onBack={actions.handleBackToMap}
      backAccessibilityLabel="Voltar para a Trilha"
      lessonMeta={{
        unitTitle: state.session.unitTitle,
        roundIndex: state.roundIndex,
        totalRounds: state.totalRounds,
        streak: state.profile.streak
      }}
    >
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      {state.completed ? (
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
      ) : (
        <View style={[styles.card, isCompact && styles.cardCompact]}>
          <Text style={[styles.prompt, isCompact && styles.promptCompact]}>
            {state.question.prompt}
          </Text>

          <LessonStageVisual
            visual={state.question.visual}
            topping={state.profile.equippedTopping}
            selectedAnswer={state.selectedAnswer}
            onSelectAnswer={actions.handleSelectAnswer}
          />

          {state.question.interaction === "choice" && state.question.options && (
            <AdventureChoiceGrid
              options={state.question.options}
              selected={state.selectedAnswer}
              wrongAttempts={state.wrongAttempts}
              disabled={Boolean(state.feedback?.correct)}
              onSelect={actions.handleSelectAnswer}
            />
          )}

          <View style={{ flexGrow: 1 }} />
          <AdventureLessonFooter
            feedback={state.feedback}
            hat={state.profile.equippedHat}
            reducedMotion={state.profile.reducedMotion}
            canSubmit={state.selectedAnswer !== null}
            isLastRound={state.roundIndex + 1 >= state.totalRounds}
            onSubmit={actions.handleSubmit}
            onNextRound={actions.handleNextRound}
          />
        </View>
      )}
    </AdventureShell>
  );
};

const styles = StyleSheet.create({
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  card: {
    padding: theme.space.lg,
    borderRadius: theme.shape.xl,
    backgroundColor: theme.color.surface,
    flexGrow: 1,
    borderWidth: 0,
    borderColor: theme.color.outlineVariant,
    gap: theme.space.md
  },
  cardCompact: {
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    gap: theme.space.sm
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
