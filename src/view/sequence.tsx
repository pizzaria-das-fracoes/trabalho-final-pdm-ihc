import { ChefGameBoard } from "@/view/components/chefGameBoard";
import { Screen } from "@/view/components/screen";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useChefGamesViewModel } from "@/viewmodel/useChefGamesViewModel";

const SequenceScreen = () => {
  const [state, actions] = useChefGamesViewModel("sequence");
  const [exitState, exitActions] = useBackGuardViewModel();
  const active = !state.game.finished;

  const handleBack = () => {
    if (active) {
      exitActions.handleRequestExit();
    } else {
      actions.handleBack();
    }
  };

  return (
    <Screen
      navigation={false}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute="/sequence"
      onNavigate={handleBack}
      matchExit={{
        active,
        exitConfirmation: { ...exitState, ...exitActions },
        onExit: actions.handleBack
      }}
    >
      <ChefGameBoard
        {...state}
        onPlay={actions.handlePlay}
        onHide={actions.handleHide}
        onRestart={actions.handleRestart}
        onBack={handleBack}
        onSave={actions.handleSave}
      />
    </Screen>
  );
};

export default SequenceScreen;
