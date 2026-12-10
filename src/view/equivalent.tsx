import { ActivityShell } from "@/view/components/activityShell";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useQuizActivityViewModel } from "@/viewmodel/useQuizActivityViewModel";

const ovenBanner = require("../../assets/faixa-fornada-equivalente.jpeg");

const EquivalentScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel();
  const [state, actions] = useQuizActivityViewModel("equivalent");

  return (
    <ActivityShell
      exitConfirmation={{ ...exitState, ...exitActions }}
      screenTitle="Fornada Equivalente"
      banner={{ source: ovenBanner, aspectRatio: 2752 / 1536, floorPosition: 1296 / 1536 }}
      visual="equivalent"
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

export default EquivalentScreen;
