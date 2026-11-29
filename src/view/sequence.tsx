import { Screen } from '@/view/components/screen';
import { ChefGameBoard } from '@/view/components/chefGameBoard';
import { useChefGamesViewModel } from '@/viewmodel/useChefGamesViewModel';
const SequenceScreen = () => {
  const [state, actions] = useChefGamesViewModel('sequence');
  return <Screen navigation={false} scrollable coins={state.profile.coins} equippedTopping={state.profile.equippedTopping} activeRoute="/sequence" onNavigate={actions.handleBack}><ChefGameBoard {...state} onPlay={actions.handlePlay} onHide={actions.handleHide} onRestart={actions.handleRestart} onBack={actions.handleBack} onSave={actions.handleSave}/></Screen>;
};
export default SequenceScreen;
