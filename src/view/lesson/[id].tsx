import { Unit2Workshop } from "@/view/components/adventure/Unit2Workshop";
import { Unit2Character } from "@/view/components/adventure/Unit2Character";
import { MariaPizzeria, WesleyPackingStation, BeatrizIngredientCounter } from "@/view/components/adventure/pizzeriaExtraScenes";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import { BlurTargetView } from "expo-blur";
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { CarlosDiningRoom } from "@/view/components/adventure/carlosDiningRoom";
import { AdventureChoiceGrid } from "@/view/components/adventure/AdventureChoiceGrid";
import { AdventureMathKeyboard } from "@/view/components/adventure/AdventureMathKeyboard";
import { AdventureLessonFooter } from "@/view/components/adventure/AdventureLessonFooter";
import { AdventureShell } from "@/view/components/adventure/AdventureShell";
import { AdventureVictoryCard } from "@/view/components/adventure/AdventureVictoryCard";
import { LessonStageVisual } from "@/view/components/lessonStageVisual";
import { U2AreaLessonExperience } from "@/view/components/u2AreaLessonExperience";
import { GameFeedbackModal } from "@/view/components/gameFeedbackModal";
import { ActionButton } from "@/view/components/actionButton";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useLessonViewModel } from "@/viewmodel/useLessonViewModel";

type LessonSection = "prompt" | "visual" | "choices" | "feedback";

const SECTIONS: LessonSection[] = ["prompt", "visual", "choices", "feedback"];

const LessonScreen = () => {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 480 || height < 740;
  const [state, actions] = useLessonViewModel();
  const blurTarget = useRef<ComponentRef<typeof View>>(null);
  const [explanationVisible, setExplanationVisible] = useState(false);

  useEffect(() => {
    setExplanationVisible(false);
  }, [state.feedback]);
  const [exitState, exitActions] = useBackGuardViewModel();
  const matchExit = {
    active: true,
    exitConfirmation: { ...exitState, ...exitActions },
    onExit: actions.handleBackToMap,
    title: "Sair da fase?"
  };
  const isU2Area = state.session.lessonId === "u2-area" && state.pedagogyStage !== null;

  const isUnit2 = state.session.lessonId.startsWith("u2-");
  const useModalFeedback = state.session.lessonId.startsWith("u1-") || (isUnit2 && (!isU2Area || state.pedagogyStage === "assessment"));

  const isKeyboardQuestion =
    state.question.interaction === "roman-keyboard" ||
    state.question.interaction === "numeric-keyboard" ||
    state.question.interaction === "decimal-keyboard";

  const [visualHeight, setVisualHeight] = useState(0);
  const stableVisualHeight = useRef(0);
  const isStableQuestion = useModalFeedback;
  const centerComparison = ["u1-cmp-1", "u1-cmp-2", "u1-cmp-3"].includes(state.question.id);
  const transparentComparisonGrid = ["u1-cmp-2", "u1-cmp-3"].includes(state.question.id);

  useEffect(() => {
    stableVisualHeight.current = 0;
  }, [state.question.id, width, height]);

  const isRoundingLesson =
    state.session.lessonId === "u1-arredondar";

  const isComparisonLesson =
    state.session.lessonId === "u1-comparar";

  const isComparisonThird =
    state.question.id === "u1-cmp-3";

  const hasStandardVisual =
    isRoundingLesson || isComparisonLesson;

  const roundingScale = Math.min(
    1,
    width / 400,
    height / 800
  );

  const comparisonScale = Math.min(
    1,
    width / 360
  );

  const visualScale = isComparisonLesson
    ? comparisonScale
    : isRoundingLesson
    ? 0.85 * roundingScale
    : useModalFeedback && !isUnit2
    ? Math.min(
        1,
        Math.max(
          0,
          (visualHeight - theme.space.xxxxl - theme.space.xl) / 180
        )
      )
    : 1;

  useEffect(() => {
    if (!useModalFeedback) return;

    console.log("[CHG153-CONFERIR]", JSON.stringify({
      question: state.question.id,
      interaction: state.question.interaction,
      loading: state.loading,
      busy: state.busy,
      draftAnswer: state.draftAnswer,
      selectedAnswer: state.selectedAnswer,
      keyboardAnswer: state.keyboardAnswer,
      canConfirmKeyboard: state.canConfirmKeyboard,
      feedback: state.feedback,
      disabled: isKeyboardQuestion
        ? !state.canConfirmKeyboard
        : state.loading || state.busy || state.draftAnswer === null
    }));
  }, [
    useModalFeedback,
    isKeyboardQuestion,
    state.question.id,
    state.question.interaction,
    state.loading,
    state.busy,
    state.draftAnswer,
    state.selectedAnswer,
    state.keyboardAnswer,
    state.canConfirmKeyboard,
    state.feedback
  ]);

  const renderSection = (item: LessonSection) => {
          if (item === "prompt") {
            if (isU2Area && state.pedagogyStage !== "assessment") return null;
            return (
              <Text style={[
                styles.prompt,
                isCompact && styles.promptCompact,
                hasStandardVisual && styles.roundingPrompt
              ]}>
                {state.question.prompt}
              </Text>
            );
          }
          if (item === "visual") {
            if (isU2Area && state.pedagogyStage !== "assessment" && state.pedagogyStage && state.pedagogyRepresentation) {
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
            if (isUnit2) return <Unit2Workshop key={state.question.id} question={state.question} disabled={!!state.feedback || state.busy} onTouch={()=>actions.handleInteractionSound("pop")}/>;
            if (
              state.question.id === "u1-rom-1" &&
              state.question.visual.kind === "clock-roman" &&
              state.question.visual.romanLabel
            ) {
              return (
                <View style={styles.characterScene}>
                  <CarlosDiningRoom
                    width={Math.min(
                      312 * visualScale,
                      width - theme.space.sm * 2
                    )}
                    animated={!state.profile.reducedMotion}
                    orderLabel={state.question.visual.romanLabel}
                  />
                </View>
              );
            }

            const showExtraScene = visualHeight >= 360;
            const contextualSceneHeight = isComparisonLesson
              ? 110
              : isRoundingLesson
              ? 80
              : Math.min(
              105,
              Math.max(0, (visualHeight - 230) * 0.65)
            );
            const contextualSceneWidth =
              contextualSceneHeight * 312 / 230;
            const showContextualScene =
              hasStandardVisual || contextualSceneHeight >= 48;
            return (
              <>
                {showExtraScene && state.session.lessonId === "u1-reta" && (
                  <View style={styles.characterScene}>
                    <MariaPizzeria
                      animated={!state.profile.reducedMotion}
                      width={Math.min(
                        288,
                        width - theme.space.xxxxl * 2,
                        visualHeight * 0.65
                      )}
                      height={Math.min(
                        288,
                        width - theme.space.xxxxl * 2,
                        visualHeight * 0.65
                      ) * 115 / 156}
                    />
                  </View>
                )}
                {showContextualScene && (
                  state.session.lessonId === "u1-posicional" ||
                  state.session.lessonId === "u1-arredondar" ||
                  state.session.lessonId === "u1-comparar"
                ) && (
                  <View style={[
                    styles.contextualScene,
                    hasStandardVisual && styles.roundingScene,
                    isComparisonLesson && styles.comparisonScene,
                    isComparisonThird && styles.comparisonThirdScene
                  ]}>
                    {state.session.lessonId === "u1-posicional" && (
                      <WesleyPackingStation
                        width={contextualSceneWidth}
                        height={contextualSceneHeight}
                      />
                    )}
                    {state.session.lessonId === "u1-arredondar" && (
                      <BeatrizIngredientCounter
                        width={contextualSceneWidth}
                        height={contextualSceneHeight}
                      />
                    )}
                    {state.session.lessonId === "u1-comparar" && (
                      <CarlosDiningRoom
                        width={contextualSceneWidth}
                        animated={false}
                        orderLabel=""
                        contextualScene
                      />
                    )}
                  </View>
                )}
              {isUnit2 && state.question.visual.kind === "place-value" ? <View style={{alignItems:"center",gap:theme.space.sm}}>{state.question.visual.boxes.map((box,i)=><Text key={i} style={{color:theme.color.onSurface,fontSize:22,fontWeight:"bold"}}>{box.label} → {box.value}</Text>)}{state.question.visual.multiplierLabel && <Text style={{color:theme.color.onSurface}}>{state.question.visual.multiplierLabel}</Text>}</View> : <LessonStageVisual
          transparentGrid={transparentComparisonGrid}
                key={state.question.id}
                dragEnabled={state.session.lessonId === "u1-reta" && state.question.interaction === "line-tap"}
                visualScale={visualScale}
                visual={state.question.visual}
                topping={state.profile.equippedTopping}
                selectedAnswer={useModalFeedback && !state.feedback ? state.draftAnswer : state.selectedAnswer}
                onSelectAnswer={
                  useModalFeedback
                    ? state.feedback || state.busy || state.loading ? undefined : actions.handleChooseAnswer
                    : actions.handleSelectAnswer
                }
              />}
              </>
            );
          }
          if (item === "choices") {
            if (isU2Area && state.pedagogyStage !== "assessment") return null;

            if (
              state.question.interaction === "roman-keyboard" ||
              state.question.interaction === "numeric-keyboard" ||
    state.question.interaction === "decimal-keyboard"
            ) {
              return (
                <AdventureMathKeyboard
                  mode={
                    state.question.interaction === "roman-keyboard"
                      ? "roman"
                      : state.question.interaction === "decimal-keyboard"
                        ? "decimal"
                        : "numeric"
                  }
                  value={state.keyboardAnswer}
                  disabled={
                    state.loading ||
                    state.busy ||
                    Boolean(state.feedback?.correct) ||
                    (useModalFeedback && state.feedback?.correct === false)
                  }
                  onKeyPress={actions.handleKeyboardKey}
                  onDelete={actions.handleKeyboardDelete}
                  onClear={actions.handleKeyboardClear}
                />
              );
            }

            if (state.question.interaction !== "choice" || !state.question.options) return null;
            return (
              <AdventureChoiceGrid
                options={state.question.options}
                selected={useModalFeedback && !state.feedback ? state.draftAnswer : state.selectedAnswer}
                wrongAttempts={state.wrongAttempts}
                correct={Boolean(state.feedback?.correct)}
                disabled={
                    state.busy ||
                    Boolean(state.feedback?.correct) ||
                    (useModalFeedback && state.feedback?.correct === false)
                  }
                onSelect={useModalFeedback ? actions.handleChooseAnswer : actions.handleSelectAnswer}
              />
            );
          }
          return <View style={styles.feedbackSpacer} />;
  };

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
      <BlurTargetView ref={blurTarget} style={styles.scrollArea}>
      {isU2Area && state.pedagogyStage !== "assessment" && <Unit2Character key={state.session.lessonId} lessonId={state.session.lessonId} onTouch={()=>actions.handleInteractionSound("pop")}/>}
      {useModalFeedback && !isUnit2 ? (
        <View style={styles.fixedContent}>
          {state.error && (
            <Text style={styles.errorText}>{state.error}</Text>
          )}
          {renderSection("prompt")}
          <View
            style={[
              styles.fixedVisual,
              (isComparisonLesson ||
                (isStableQuestion && !centerComparison)) &&
                styles.stableVisual,
              isComparisonThird && styles.comparisonThirdVisual
            ]}
            onLayout={({ nativeEvent }) => {
              const measuredHeight = nativeEvent.layout.height;

              if (isStableQuestion) {
                if (stableVisualHeight.current === 0 && measuredHeight > 0) {
                  stableVisualHeight.current = measuredHeight;
                }

                setVisualHeight(
                  stableVisualHeight.current || measuredHeight
                );
                return;
              }

              setVisualHeight(measuredHeight);
            }}
          >
            {visualHeight > 0 && renderSection("visual")}
          </View>
          {state.feedback && isKeyboardQuestion ? (
            <View style={styles.confirmedAnswer}>
              <Text style={styles.confirmedAnswerLabel}>
                Sua resposta
              </Text>
              <Text style={styles.confirmedAnswerValue}>
                {state.keyboardAnswer}
              </Text>
            </View>
          ) : renderSection("choices")}
        </View>
      ) : (
      <FlatList
        style={styles.scrollArea}
        data={SECTIONS}
        keyExtractor={(item) => item}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          isUnit2 && {padding: theme.space.md, gap: theme.space.sm},
          isKeyboardQuestion && styles.keyboardContent
        ]}
        ListHeaderComponent={
          state.error ? <Text style={styles.errorText}>{state.error}</Text> : undefined
        }
        ListFooterComponent={
          useModalFeedback || (isU2Area && state.pedagogyStage !== "assessment") ? undefined :
          <AdventureLessonFooter
            feedback={state.feedback}
            hat={state.profile.equippedHat}
            reducedMotion={state.profile.reducedMotion}
            busy={state.busy}
            isLastRound={state.roundIndex + 1 >= state.totalRounds}
            onNextRound={actions.handleNextRound}
          />
        }
        renderItem={({ item }) => renderSection(item)}
      />
      )}

      {(isKeyboardQuestion || (useModalFeedback && (state.question.interaction === "choice" || state.question.interaction === "line-tap"))) &&
        !state.feedback && (
          <View style={styles.fixedAction}>
            <ActionButton
              label="Conferir"
              variant="success"
              disabled={
                isKeyboardQuestion
                  ? !state.canConfirmKeyboard
                  : state.loading || state.busy || state.draftAnswer === null
              }
              onPress={isKeyboardQuestion ? actions.handleKeyboardConfirm : actions.handleChoiceConfirm}
            />
          </View>
        )}

      {useModalFeedback && state.feedback && !explanationVisible && (
        <View style={styles.fixedAction}>
          <Text
            accessibilityLiveRegion="polite"
            style={[
              styles.feedbackStatus,
              {
                color: state.feedback.correct
                  ? theme.color.successInk
                  : theme.color.error
              }
            ]}
          >
            {state.feedback.correct
              ? "Resposta correta!"
              : "Quase lá! Tente novamente."}
          </Text>

          <ActionButton
            label={state.feedback.correct
              ? "Ver explicação"
              : "Veja onde errou"}
            variant="outline"
            onPress={() => setExplanationVisible(true)}
          />

          {state.feedback.correct && (
            <ActionButton
              label={state.roundIndex + 1 >= state.totalRounds
                ? "Concluir fase!"
                : "Próximo desafio"}
              variant="success"
              disabled={state.busy}
              onPress={actions.handleNextRound}
            />
          )}
        </View>
      )}

      </BlurTargetView>

      {useModalFeedback && state.feedback && (
        <GameFeedbackModal
          visible={explanationVisible}
          blurTarget={blurTarget}
          onDismiss={
            state.feedback.correct
              ? () => setExplanationVisible(false)
              : undefined
          }
          correct={state.feedback.correct}
          message={state.feedback.message}
          xp={state.feedback.xp}
          hat={state.profile.equippedHat}
          busy={state.busy}
          nextLabel={
            state.roundIndex + 1 >= state.totalRounds
              ? "Concluir fase!"
              : "Próximo desafio"
          }
          onContinue={
            state.feedback.correct
              ? actions.handleNextRound
              : actions.handleRetryAnswer
          }
        />
      )}
    </AdventureShell>
  );
};

const styles = StyleSheet.create({
  confirmedAnswer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: theme.space.xs,
    minHeight: theme.touchTarget,
    padding: theme.space.md,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.lg,
    borderWidth: theme.space.hair,
    borderColor: theme.color.outline
  },
  confirmedAnswerLabel: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  confirmedAnswerValue: {
    ...theme.type.screenTitle,
    color: theme.color.onSurface
  },
  fixedContent: {
    flex: 1,
    minHeight: 0,
    gap: theme.space.xs
  },
  fixedVisual: {
    flex: 1,
    minHeight: 0,
    justifyContent: "center"
  },
  stableVisual: {
    justifyContent: "flex-start"
  },
  roundingPrompt: {
    minHeight: 72
  },
  roundingScene: {
    marginBottom: 16,
    flexShrink: 0
  },
  comparisonScene: {
    marginBottom: 8
  },
  comparisonThirdVisual: {
    flexDirection: "row",
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "space-evenly",
    gap: 8
  },
  comparisonThirdScene: {
    marginBottom: 0
  },
  contextualScene: {
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  characterScene: {
    alignItems: "center",
    borderRadius: theme.shape.lg,
    overflow: "hidden"
  },
  scrollArea: {
    flex: 1
  },
  feedbackStatus: {
    ...theme.type.label,
    textAlign: "center"
  },
  fixedAction: {
    gap: theme.space.xs,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md
  },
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
  keyboardContent: {
    padding: theme.space.sm,
    gap: theme.space.xs,
    paddingBottom: theme.space.sm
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
