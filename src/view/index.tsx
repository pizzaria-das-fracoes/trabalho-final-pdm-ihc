import { Image, StyleSheet, Text, TextInput, View } from "react-native";
import Svg, { Polygon } from "react-native-svg";
import { CheeseBalance } from "@/view/components/cheeseBalance";
import { ActionButton } from "@/view/components/actionButton";
import { MemoryCardView } from "@/view/components/memoryCardView";
import { Pizza } from "@/view/components/pizza";
import { TutorialBackground } from "@/view/components/tutorialBackground";
import { TutorialHand } from "@/view/components/tutorialHand";
import { PizzaAvatar, type TutorialReaction } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useWelcomeViewModel } from "@/viewmodel/useWelcomeViewModel";

const STEPS = [
  { title: "Explore a pizzaria!", desc: "Conheça a pizzaria!", art: "pizza" as const },
  { title: "Hora do desafio!", desc: "Jogue, acerte e supere seus recordes.", art: "arcade" as const },
  { title: "Uma grande aventura!", desc: "Aprenda matemática e desbloqueie novas fases.", art: "monster" as const },
  { title: "Seu chef, seu estilo!", desc: "Personalize seu chef e acompanhe suas conquistas.", art: "pizza" as const }
];

const WelcomeScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel(true);
  const [state, actions] = useWelcomeViewModel();

  if (state.loading || !state.showOnboarding) {
    return (
      <Screen headerless appExitConfirmation={{ ...exitState, ...exitActions }} navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
        <View style={styles.center}>
          <PizzaAvatar size={120} hat={state.profile.equippedHat} mood="happy" animated={!state.profile.reducedMotion} reducedMotion={state.profile.reducedMotion} />
          <Text style={styles.subtitle}>Carregando...</Text>
        </View>
      </Screen>
    );
  }

  const step = state.onboardingStep;
  const totalSteps = state.tutorialMode ? 6 : 7;
  const currentStep = state.tutorialMode && step >= 2
    ? step
    : step + 1;
  const isName = step === 1;
  const isPizzaTutorial = step === 3;
  const showConfirm = isPizzaTutorial && !state.tutorialPizzaConfirmed;
  const isMemoryTutorial = step === 4;
  const isFinish = step === 6;
  const tutorial = STEPS[step - 2];

  const tutorialReaction: TutorialReaction =
    isFinish ? "celebrate"
      : isPizzaTutorial && state.tutorialPizzaConfirmed ? "success"
      : isMemoryTutorial && state.tutorialMemoryLocked ? "oops"
      : isMemoryTutorial && state.tutorialMemoryMatched.length > 0 ? "success"
      : step <= 1 ? "jump"
      : "turn";

  const tutorialReactionKey =
    step * 100 +
    (isPizzaTutorial && state.tutorialPizzaConfirmed ? 1 : 0) +
    (isMemoryTutorial
      ? state.tutorialMemoryMatched.length * 10 +
        (state.tutorialMemoryLocked ? 1 : 0)
      : 0);


  return (
    <Screen headerless fullWidthContent backgroundScene={<TutorialBackground />} appExitConfirmation={{ ...exitState, ...exitActions }} navigation={false} activeRoute={state.activeRoute} onNavigate={actions.handleNavigate} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping}>
      <View style={styles.tutorialLayout}>


        <View
          style={styles.progress}
          accessible
          accessibilityLabel={`Etapa ${currentStep} de ${totalSteps}`}
        >
          <View style={styles.dots}>
            {Array.from({ length: totalSteps }, (_, i) => i).map((i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i < currentStep && styles.dotActive
                ]}
              />
            ))}
          </View>
          <Text style={styles.progressLabel}>
            {currentStep} de {totalSteps}
          </Text>
        </View>
        <View style={styles.tutorialContent}>


        {isPizzaTutorial ? (
          <>
          <PizzaAvatar
            size={64}
            topping="mushroom"
            hat={state.profile.equippedHat}
            animated={!state.profile.reducedMotion}
            reducedMotion={state.profile.reducedMotion}
            tutorialReaction={tutorialReaction}
            tutorialReactionKey={tutorialReactionKey}
          />
          <Pizza
            denominator={2}
            selected={state.tutorialSlices}
            label="Pizza dividida em duas fatias"
            topping={state.profile.equippedTopping}
            tutorialHintSlice={state.tutorialPizzaHint}
            reducedMotion={state.profile.reducedMotion}
            onToggleSlice={actions.handleTutorialSlice}
          />
          </>
        ) : (
          <PizzaAvatar
            size={isMemoryTutorial || step === 5 ? 80 : 132}
            tutorialReaction={tutorialReaction}
            tutorialReactionKey={tutorialReactionKey}
            topping={
              step <= 1 ? "pepperoni"
                : step <= 4 ? "olive"
                : "berry"
            }
            hat={state.profile.equippedHat}
            mood={isFinish ? "excited" : "happy"}
            animated={!state.profile.reducedMotion}
            reducedMotion={state.profile.reducedMotion}
          />
        )}

        {step === 0 ? (
          <>
            <Text style={styles.title}>Bem-vindo, chef!</Text>
            <View style={styles.dialogue}><Text style={styles.subtitle}>Sua aventura começa aqui!</Text></View>
          </>
        ) : null}

        {isName ? (
          <>
            <Text style={styles.title}>Seu nome, chef?</Text>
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

        {isPizzaTutorial ? (
          <>
            <Text style={styles.title}>Vamos aprender 1/2!</Text>
            <Text
              style={styles.subtitle}
              accessibilityLiveRegion="polite"
            >
              {state.tutorialPizzaMessage}
            </Text>
          </>
        ) : isMemoryTutorial ? (
          <>
            <Text style={styles.title}>Jogo da Memória</Text>
            <View style={styles.dialogue}>
              <Text
                style={styles.subtitle}
                accessibilityLiveRegion="polite"
              >
                {state.tutorialMemoryMessage}
              </Text>
            </View>

            <View style={styles.memoryGrid}>
              {state.tutorialMemoryCards.map((card, index) => (
                <View key={card.id} style={styles.memoryCell}>
                  <MemoryCardView
                    card={card}
                    faceUp={state.tutorialMemoryFlipped.includes(index)}
                    matched={state.tutorialMemoryMatched.includes(card.pairId)}
                    topping="olive"
                    size={80}
                    disabled={state.tutorialMemoryLocked}
                    onPress={() => actions.handleTutorialMemoryFlip(index)}
                  />
                  {index === 0 &&
                    state.tutorialMemoryFlipped.length === 0 &&
                    state.tutorialMemoryMatched.length === 0 &&
                    !state.tutorialMemoryLocked && (
                      <View pointerEvents="none" style={styles.memoryHint}>
                        <TutorialHand reducedMotion={state.profile.reducedMotion} />
                      </View>
                    )}
                </View>
              ))}
            </View>
          </>
        ) : step === 2 ? (
          <>
            <Text style={styles.title}>Explore a pizzaria!</Text>
            <View style={styles.dialogue}>
              <Text style={styles.subtitle}>
                Conheça a pizzaria!
              </Text>
            </View>
            <View style={styles.featureRow}>
              {[
                { label: "Aventura", icon: require("../../assets/v3/aventura.png") },
                { label: "Arcade", icon: require("../../assets/v3/arcade.png") },
                { label: "Perfil", icon: require("../../assets/v3/perfil.png") }
              ].map((item) => (
                <View key={item.label} style={styles.featureCard}>
                  <Image
                    source={item.icon}
                    style={styles.featureIcon}
                    resizeMode="contain"
                    accessible={false}
                  />
                  <Text style={styles.featureLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </>
        ) : step === 5 ? (
          <>
            <Text style={styles.title}>Suas recompensas!</Text>
            <View style={styles.dialogue}>
              <Text style={styles.subtitle}>
                Jogue e ganhe recompensas!
              </Text>
            </View>

            <View style={styles.rewardGrid}>
              <View style={styles.rewardCard}>
                <CheeseBalance coins={10} />
                <Text style={styles.featureLabel}>Queijos</Text>
              </View>

              <View style={styles.rewardCard}>
                <Svg
                  width={32}
                  height={32}
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <Polygon
                    points="12,2 15,8 22,9 17,14 18,21 12,18 6,21 7,14 2,9 9,8"
                    fill={theme.color.hudGold}
                    stroke={theme.color.goldEdge}
                    strokeWidth={1.5}
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text style={styles.featureLabel}>Estrelas</Text>
              </View>

              <View style={styles.rewardCard}>
                <Image
                  source={require("../../assets/achievements/medalha-01.png")}
                  style={styles.featureIcon}
                  resizeMode="contain"
                  accessible={false}
                />
                <Text style={styles.featureLabel}>Medalhas</Text>
              </View>

              <View style={styles.rewardCard}>
                <Text style={styles.rewardXp}>XP</Text>
                <View style={styles.rewardTrack}>
                  <View style={styles.rewardFill} />
                </View>
                <Text style={styles.featureLabel}>Experiência</Text>
              </View>
            </View>

            <Text style={styles.rewardNote}>
              Recompensas de exemplo
            </Text>
          </>
        ) : tutorial ? (
          <>
            <Text style={styles.title}>{tutorial.title}</Text>
            <View style={styles.dialogue}><Text style={styles.subtitle}>{tutorial.desc}</Text></View>
          </>
        ) : null}

        {isFinish ? (
          <>
            <Text style={styles.title}>Tudo pronto, {state.profile.chefName}!</Text>
            <View style={styles.dialogue}><Text style={styles.subtitle}>Vamos preparar pizzas?</Text></View>
          </>
        ) : null}

        {state.error ? <Text style={styles.errorText}>{state.error}</Text> : null}

        </View>

        <View style={styles.actions}>
          {step === 0 ? (
            <View style={styles.actionWrap}>
              <ActionButton label="Começar" variant="success" onPress={actions.handleBeginOnboarding} />
            </View>
          ) : null}
          {isName ? (
            <>
              <View style={styles.actionWrap}>
                <ActionButton label="Continuar" variant="success" onPress={actions.handleContinueName} />
              </View>
              <View style={styles.actionWrap}>
                <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipName} />
              </View>
            </>
          ) : null}
          {tutorial ? (
            <>
              <View style={[styles.actionWrap, styles.navigationRow]}>
                <View style={styles.arrowSlot}>
                  <ActionButton label="Voltar" arrow="left" variant="outline" onPress={actions.handleBackStep} />
                </View>
                <View style={showConfirm ? styles.confirmSlot : styles.arrowSlot}>
                  {showConfirm ? (
                    <>
                      <ActionButton
                        label="Conferir" variant="success"
                        disabled={state.tutorialSlices.length !== 1}
                        onPress={actions.handleConfirmTutorialPizza}
                      />
                      {state.tutorialSlices.length === 1 && (
                        <View pointerEvents="none" style={styles.buttonHint}>
                          <TutorialHand reducedMotion={state.profile.reducedMotion} />
                        </View>
                      )}
                    </>
                  ) : (
                    <ActionButton
                      label="Próximo"
                      arrow="right"
                      variant="success"
                      disabled={isMemoryTutorial && state.tutorialMemoryMatched.length !== 2}
                      onPress={actions.handleNextTutorial}
                    />
                  )}
                </View>
              </View>
              <View style={styles.actionWrap}>
                <ActionButton label="Pular" variant="outline" onPress={actions.handleSkipTutorial} />
              </View>
            </>
          ) : null}
          {isFinish ? (
            <View style={styles.actionWrap}>
              <ActionButton label="Vamos jogar!" variant="success" onPress={actions.handleFinishOnboarding} />
            </View>
          ) : null}
        </View>

        {isName ? (
          <View style={styles.actionWrap}>
            <ActionButton label="Voltar" variant="outline" onPress={actions.handleBackStep} />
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
    gap: theme.space.md,
    padding: theme.space.md
  },
  tutorialLayout: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: theme.space.xxxl,
    paddingVertical: theme.space.md,
    gap: theme.space.md
  },
  tutorialContent: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md
  },
  rewardGrid: {
    width: "82%",
    maxWidth: 280,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.md
  },
  rewardCard: {
    width: "46%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.goldEdge,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.md,
    padding: theme.space.md,
    gap: theme.space.xs
  },
  rewardXp: {
    ...theme.type.indicator,
    color: theme.color.actionEdge
  },
  rewardTrack: {
    width: "100%",
    height: theme.space.base,
    backgroundColor: theme.color.surfaceHigh,
    borderRadius: theme.shape.full,
    overflow: "hidden"
  },
  rewardFill: {
    width: "65%",
    height: "100%",
    backgroundColor: theme.color.action
  },
  rewardNote: {
    ...theme.type.label,
    color: theme.color.onSurface,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.md,
    padding: theme.space.xs,
    textAlign: "center"
  },
  featureRow: {
    width: "82%",
    maxWidth: 280,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.md
  },
  featureCard: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: theme.color.surface,
    borderColor: theme.color.outline,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.md,
    padding: theme.space.md,
    gap: theme.space.xs
  },
  featureIcon: {
    width: theme.touchTarget,
    height: theme.touchTarget
  },
  featureLabel: {
    ...theme.type.label,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  memoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 180,
    gap: theme.space.md
  },
  memoryCell: {
    position: "relative"
  },
  memoryHint: {
    position: "absolute",
    right: theme.space.none,
    bottom: theme.space.none
  },
  progress: {
    alignSelf: "center",
    backgroundColor: theme.color.surface,
    borderColor: theme.color.woodDark,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.md,
    paddingHorizontal: theme.space.xl,
    paddingVertical: theme.space.xs,
    alignItems: "center",
    gap: theme.space.xs
  },
  progressLabel: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  dialogue: {
    width: "82%",
    maxWidth: 280,
    backgroundColor: theme.color.surface,
    borderColor: theme.color.outline,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.lg,
    padding: theme.space.md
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
    maxWidth: "82%",
    ...theme.type.screenTitle,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.md,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xs,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  subtitle: {
    ...theme.type.subtitle,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  input: {
    width: "82%",
    maxWidth: 280,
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
    width: "82%",
    maxWidth: 280
  },
  buttonHint: {
    position: "absolute",
    right: theme.space.lg,
    bottom: theme.space.none
  },
  navigationRow: {
    flexDirection: "row",
    gap: theme.space.md
  },
  arrowSlot: {
    flex: 1
  },
  confirmSlot: {
    flex: 2
  },
  errorText: {
    ...theme.type.label,
    color: theme.color.error,
    textAlign: "center"
  }
});

export default WelcomeScreen;
