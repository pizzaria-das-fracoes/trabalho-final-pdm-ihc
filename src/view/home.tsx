import { Text, View } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { useRedirectHomeViewModel } from "@/viewmodel/useRedirectHomeViewModel";

const HomeScreen = () => {
  const [state, actions] = useRedirectHomeViewModel();
  return (
    <View>
      <Text>Redirecionando para {state.targetRoute}...</Text>
      <ActionButton label="Ir para a Aventura" onPress={actions.handleRedirectNow} />
    </View>
  );
};

export default HomeScreen;
