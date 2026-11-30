import { StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useWelcomeViewModel } from "@/viewmodel/useWelcomeViewModel";

const WelcomeScreen = () => {
  const [state, actions] = useWelcomeViewModel();
  if (state.showOnboarding && state.onboardingStep === 0) {
    return (
      <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
        <View style={styles.center}>
          <PizzaAvatar size={140} hat={state.profile.equippedHat} mood="excited" animated />
          <Text style={styles.title}>Bem-vindo à pizzaria!</Text>
          <Text style={styles.subtitle}>Sua aventura começa aqui.</Text>
          <View style={styles.actions}>
            <View style={styles.actionWrap}>
              <ActionButton label="Começar" onPress={actions.handleBeginOnboarding} />
            </View>
          </View>
        </View>
      </Screen>
    );
  }

  if (state.showOnboarding && state.onboardingStep === 1) {
    return (
      <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
        <View style={styles.center}>
          <PizzaAvatar size={120} hat={state.profile.equippedHat} mood="happy" animated />
          <Text style={styles.title}>Qual é seu nome?</Text>
          <TextInput
            value={state.draftName}
            onChangeText={actions.handleDraftNameChange}
            accessibilityLabel="Nome do Chef"
            placeholder="Chef"
            placeholderTextColor={theme.color.onSurfaceMuted}
            style={styles.input}
            maxLength={24}
            autoCapitalize="words"
          />
          <View style={styles.actions}>
            <View style={styles.actionWrap}>
              <ActionButton label="Continuar" onPress={actions.handleContinueName} />
            </View>
            <View style={styles.actionWrap}>
              <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipOnboarding} />
            </View>
          </View>
        </View>
      </Screen>
    );
  }

  if (state.showOnboarding && state.onboardingStep === 2) {
    return (
      <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
        <View style={styles.center}>
          <Text style={styles.title}>Conheça as abas</Text>
          <View style={styles.tabList}>
            <View style={styles.tabRow}>
              <Text style={styles.tabName}>Mapa</Text>
              <Text style={styles.tabDesc}>Escolha atividades e conquiste estrelas.</Text>
            </View>
            <View style={styles.tabRow}>
              <Text style={styles.tabName}>Arcade</Text>
              <Text style={styles.tabDesc}>Duelo Relâmpago e supere seus recordes.</Text>
            </View>
            <View style={styles.tabRow}>
              <Text style={styles.tabName}>Aventura</Text>
              <Text style={styles.tabDesc}>Aprenda matemática avançando pelas fases.</Text>
            </View>
            <View style={styles.tabRow}>
              <Text style={styles.tabName}>Perfil</Text>
              <Text style={styles.tabDesc}>Acompanhe seu progresso e personalize seu chef.</Text>
            </View>
          </View>
          <View style={styles.actions}>
            <View style={styles.actionWrap}>
              <ActionButton label="Continuar" onPress={actions.handleContinueTutorial} />
            </View>
            <View style={styles.actionWrap}>
              <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipOnboarding} />
            </View>
          </View>
        </View>
      </Screen>
    );
  }

  if (state.showOnboarding) {
    return (
      <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
        <View style={styles.center}>
          <PizzaAvatar size={120} hat={state.profile.equippedHat} mood="excited" animated />
          <Text style={styles.title}>Tudo pronto!</Text>
          <Text style={styles.subtitle}>Vamos preparar pizzas juntos.</Text>
          <View style={styles.actions}>
            <View style={styles.actionWrap}>
              <ActionButton label="Vamos jogar!" onPress={actions.handleFinishOnboarding} />
            </View>
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
      <View style={styles.center}>
        <PizzaAvatar size={140} hat={state.profile.equippedHat} mood="excited" animated />
        <Text style={styles.title}>Bem-vindo à pizzaria!</Text>
        {state.error ? <Text style={styles.errorText}>{state.error}</Text> : null}
        <Text style={styles.subtitle}>4/6 saindo do forno!</Text>
        <View style={styles.legacyBadge}>
          <Text style={styles.legacyText}>Chef</Text>
        </View>
        <View style={styles.actions}>
          <View style={styles.actionWrap}>
            <ActionButton label="Entrar na Pizzaria" onPress={actions.handleStart} />
          </View>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.lg,
    padding: theme.space.lg
  },
  title: {
    ...theme.type.screenTitle,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  subtitle: {
    ...theme.type.subtitle,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  input: {
    width: "100%",
    maxWidth: 320,
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    fontFamily: theme.font.body,
    fontSize: 16,
    color: theme.color.onSurface
  },
  actions: {
    width: "100%",
    alignItems: "center",
    gap: theme.space.md
  },
  actionWrap: {
    width: "100%",
    maxWidth: 320
  },
  legacyBadge: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surfaceLow
  },
  legacyText: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  errorText: {
    ...theme.type.label,
    color: theme.color.error,
    textAlign: "center"
  },
  tabList: {
    width: "100%",
    maxWidth: 360,
    gap: theme.space.sm
  },
  tabRow: {
    padding: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surfaceLow,
    gap: theme.space.hair
  },
  tabName: {
    ...theme.type.subtitle,
    color: theme.color.onSurface
  },
  tabDesc: {
    ...theme.type.body,
    color: theme.color.onSurfaceMuted
  }
});

export default WelcomeScreen;