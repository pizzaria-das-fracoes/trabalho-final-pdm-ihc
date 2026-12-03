import { useCallback, useState } from "react";
import { useNavigation } from "expo-router";

export type BackGuardState = {
  confirmingExit: boolean;
};

export type BackGuardActions = {
  handleSystemBack: () => boolean;
  handleRequestExit: () => void;
  handleContinue: () => void;
  handleConfirmExit: (onExit: () => void) => void;
};

export const useBackGuardViewModel = (rootOnly = false): [BackGuardState, BackGuardActions] => {
  const navigation = useNavigation();
  const [confirmingExit, setConfirmingExit] = useState(false);

  const handleSystemBack = useCallback(() => {
    if (!navigation.isFocused() || (rootOnly && navigation.canGoBack())) return false;
    setConfirmingExit(true);
    return true;
  }, [navigation, rootOnly]);

  return [
    { confirmingExit },
    {
      handleSystemBack,
      handleRequestExit: () => setConfirmingExit(true),
      handleContinue: () => setConfirmingExit(false),
      handleConfirmExit: (onExit) => {
        setConfirmingExit(false);
        onExit();
      }
    }
  ];
};
