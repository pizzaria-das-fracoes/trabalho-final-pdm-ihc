import { StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useWelcomeViewModel } from "@/viewmodel/useWelcomeViewModel";

const STEPS = [
  { title: "Explore a pizzaria!", desc: "Escolha atividades e conquiste estrelas." },
  { title: "Hora do desafio!", desc: "Jogue, acerte e supere seus recordes." },
  { title: "Uma grande aventura!", desc: "Aprenda matemática e desbloqueie novas fases." },
  { title: "Seu chef, seu estilo!", desc: "Personalize seu chef e acompanhe suas conquistas." }
];

const WelcomeScreen = () => {
  const [state, actions] = useWelcomeViewModel();

  if (!state.showOnboarding) {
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
  }

  const step = state.onboardingStep;
  const isName = step === 1;
  const isFinish = step === 6;
  const tutorial = STEPS[step - 2];

  return (
    <Screen navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
      <View style={styles.center}>
        <View style={styles.dots}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <View key={i} style={[styles.dot, i === step && styles.dotActive]} />
          ))}
        </View>

        <PizzaAvatar
          size={132}
          hat={state.profile.equippedHat}
          mood={isFinish ? "excited" : "happy"}
          animated={!state.profile.reducedMotion}
          reducedMotion={state.profile.reducedMotion}
        />

        {step === 0 ? (
          <>
            <Text style={styles.title}>Bem-vindo à pizzaria!</Text>
            <Text style={styles.subtitle}>Sua aventura começa aqui!</Text>
          </>
        ) : null}

        {isName ? (
          <>
            <Text style={styles.title}>Qual é o seu nome?</Text>
            <TextInput
              value={state.draftName}
              onChangeText={actions.handleDraftNameChange}
              accessibilityLabel="Nome do Chef"
              placeholder="Digite seu nome"
              placeholderTextColor={theme.color.onSurfaceMuted}
              style={styles.input}
              maxLength={24}
              autoCapitalize="words"
            />
          </>
        ) : null}

        {tutorial ? (
          <>
            <Text style={styles.title}>{tutorial.title}</Text>
            <Text style={styles.subtitle}>{tutorial.desc}</Text>
          </>
        ) : null}

        {isFinish ? (
          <>
            <Text style={styles.title}>Tudo pronto, {state.profile.chefName}!</Text>
            <Text style={styles.subtitle}>Vamos preparar pizzas?</Text>
          </>
        ) : null}

        <View style={styles.actions}>
          {step === 0 ? (
            <View style={styles.actionWrap}>
              <ActionButton label="Começar" onPress={actions.handleBeginOnboarding} />
            </View>
          ) : null}
          {isName ? (
            <>
              <View style={styles.actionWrap}>
                <ActionButton label="Continuar" onPress={actions.handleContinueName} />
              </View>
              <View style={styles.actionWrap}>
                <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipOnboarding} />
              </View>
            </>
          ) : null}
          {tutorial ? (
            <>
              <View style={styles.actionWrap}>
                <ActionButton label="Próximo" onPress={actions.handleNextTutorial} />
              </View>
              <View style={styles.actionWrap}>
                <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipOnboarding} />
              </View>
            </>
          ) : null}
          {isFinish ? (
            <View style={styles.actionWrap}>
              <ActionButton label="Vamos jogar!" onPress={actions.handleFinishOnboarding} />
            </View>
          ) : null}
        </View>

        {step > 0 && !isFinish ? (
          <View style={styles.backWrap}>
            <ActionButton label="Voltar" variant="outline" size="sm" onPress={actions.handleBackStep} />
          </View>
        ) : null}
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
  dots: {
    flexDirection: "row",
    gap: theme.space.sm
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.outlineVariant
  },
  dotActive: {
    backgroundColor: theme.color.action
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
  backWrap: {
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