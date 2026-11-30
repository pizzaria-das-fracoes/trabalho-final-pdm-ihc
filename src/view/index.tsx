import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { Pizza } from "@/view/components/pizza";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useWelcomeViewModel } from "@/viewmodel/useWelcomeViewModel";

const WelcomeScreen = () => {
  const [state, actions] = useWelcomeViewModel();
  const [selected, setSelected] = useState<number[]>([]);

  const toggleSlice = (index: number) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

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

  if (state.showOnboarding) {
    const correct = selected.length === 2;
    return (
      <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
        <View style={styles.center}>
          <Text style={styles.title}>Sua primeira pizza</Text>
          <Pizza
            denominator={4}
            selected={selected}
            label="Pizza tutorial de quatro fatias"
            size={200}
            showSummary={false}
            topping={state.profile.equippedTopping}
            onToggleSlice={toggleSlice}
          />
          <Text style={styles.subtitle}>
            {correct ? "Muito bem! Duas fatias selecionadas." : "Toque para selecionar 2 de 4 fatias."}
          </Text>
          <View style={styles.actions}>
            <View style={styles.actionWrap}>
              <ActionButton label="Jogar!" disabled={!correct} onPress={actions.handleFinishOnboarding} />
            </View>
            <View style={styles.actionWrap}>
              <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipOnboarding} />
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
  }
});

export default WelcomeScreen;