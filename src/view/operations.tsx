import { ActivityShell } from "@/view/components/activityShell";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useQuizActivityViewModel } from "@/viewmodel/useQuizActivityViewModel";

const OperationsScreen = () => {
  const [state, actions] = useQuizActivityViewModel("operations");
  const [exitState, exitActions] = useBackGuardViewModel();

  return (
    <ActivityShell
      screenTitle="Somar e Tirar Fatias"
      visual="operations"
      stageExit={state.fromAdventure ? {
        active: true,
        exitConfirmation: { ...exitState, ...exitActions },
        onExit: actions.handleBackToMap,
        title: "Sair da fase?"
      } : undefined}
      coins={state.profile.coins}
      streak={state.profile.streak}
      equippedTopping={state.profile.equippedTopping}
      equippedHat={state.profile.equippedHat}
      chefName={state.profile.chefName}
      activeRoute={state.activeRoute}
      challenge={state.challenge}
      roundIndex={state.roundIndex}
      totalRounds={state.totalRounds}
      answer={state.answer}
      wrongAttempts={state.wrongAttempts}
      instantFeedback={state.fromAdventure}
      busy={state.busy}
      feedback={state.feedback}
      completed={state.completed}
      earnedStars={state.earnedStars}
      onNavigate={actions.handleNavigate}
      onBackToMap={actions.handleBackToMap}
      onSelectAnswer={actions.handleSelectAnswer}
      onSubmit={actions.handleSubmit}
      onNextRound={actions.handleNextRound}
      onRestart={actions.handleRestart}
    />
  );
};

export default OperationsScreen;
