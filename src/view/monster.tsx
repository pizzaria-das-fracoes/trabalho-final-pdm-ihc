import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { ChipButton } from "@/view/components/chipButton";
import { Feedback } from "@/view/components/feedback";
import { FractionDisplay } from "@/view/components/fractionDisplay";
import { MonsterSprite } from "@/view/components/monsterSprite";
import { Pizza } from "@/view/components/pizza";
import { GameSurface, Screen } from "@/view/components/screen";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";
import { VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useMonsterViewModel } from "@/viewmodel/useMonsterViewModel";

const MonsterScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel();
  const { width } = useWindowDimensions();
  const isWide = width >= 680;
  const isNarrow = width < 380;
  const [state, actions] = useMonsterViewModel();
  const twoPizzas = state.challenge.maxPizzas === 2;

  return (
    <Screen
      title="Monstrinho Faminto"
      match={{
        active: !state.completed,
        exitConfirmation: { ...exitState, ...exitActions },
        onExit: actions.handleBackToMap,
        showBalance: true,
        progress: {
          roundIndex: state.roundIndex,
          totalRounds: state.totalRounds,
          streak: state.profile.streak
        }
      }}
      navigation={false}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      {state.completed ? (
        <VictoryCard
          worldTitle="Monstrinho Faminto"
          stars={state.earnedStars}
          chefName={state.profile.chefName}
          hat={state.profile.equippedHat}
          onReplay={actions.handleRestart}
          onMap={actions.handleBackToMap}
        />
      ) : (
        <GameSurface style={styles.card}>
          <View style={styles.monsterBanner}>
            <MonsterSprite
              size={isWide ? 116 : isNarrow ? 92 : 104}
              mood={state.monsterMood}
              animated={!state.profile.reducedMotion}
              reducedMotion={state.profile.reducedMotion}
            />
            <View style={styles.speechCol}>
              <Text style={styles.monsterName}>Monstrinho das Fatias</Text>
              <Text style={styles.monsterPrompt}>{state.challenge.prompt}</Text>
              {state.challenge.requiredDenominator && (
                <Text style={styles.monsterRule}>
                  Regra especial: corte em {state.challenge.requiredDenominator} fatias!
                </Text>
              )}
            </View>
            <View style={styles.targetBox}>
              <FractionDisplay
                numerator={state.challenge.targetNumerator}
                denominator={state.challenge.targetDenominator}
                tone="accent"
              />
            </View>
          </View>

          <View style={[styles.pizzasRow, twoPizzas && styles.pizzasRowDouble]}>
            <GameSurface style={styles.pizzaCard}>
              <Pizza
                denominator={state.denominator}
                selected={state.selectedPizza1}
                label={`Pizza 1 do Monstrinho: ${state.selectedPizza1.length} de ${state.denominator}`}
                size={
                  twoPizzas
                    ? isWide
                      ? 156
                      : isNarrow
                        ? 120
                        : 138
                    : isWide
                      ? 188
                      : isNarrow
                        ? 148
                        : 170
                }
                showSummary={false}
                topping={state.profile.equippedTopping}
                onToggleSlice={actions.handleToggleSlice1}
              />
              <Text style={styles.pizzaCardLabel}>
                Pizza 1: {state.selectedPizza1.length}/{state.denominator}
              </Text>
            </GameSurface>

            {twoPizzas && (
              <GameSurface style={styles.pizzaCard}>
                <Pizza
                  denominator={state.denominator}
                  selected={state.selectedPizza2}
                  label={`Pizza 2 do Monstrinho: ${state.selectedPizza2.length} de ${state.denominator}`}
                  size={isWide ? 156 : isNarrow ? 120 : 138}
                  showSummary={false}
                  topping={state.profile.equippedTopping}
                  onToggleSlice={actions.handleToggleSlice2}
                />
                <Text style={styles.pizzaCardLabel}>
                  Pizza 2: {state.selectedPizza2.length}/{state.denominator}
                </Text>
              </GameSurface>
            )}
          </View>

          <View style={styles.summaryStrip}>
            <Text style={styles.summaryStripText}>
              No prato: {state.totalSelected}/{state.denominator}
            </Text>
            <ChipButton
              label="Limpar prato"
              variant="danger"
              disabled={state.totalSelected === 0 || Boolean(state.feedback?.correct)}
              onPress={actions.handleClearSlices}
              style={styles.clearChip}
            />
          </View>

          {state.challenge.allowCutChange && (
            <PizzaCutControl
              denominator={state.denominator}
              min={2}
              max={20}
              onChange={actions.handleSetDenominator}
            />
          )}

          {state.feedback && (
            <Feedback
              correct={state.feedback.correct}
              message={state.feedback.message}
              xp={state.feedback.xp}
              hat={state.profile.equippedHat}
            />
          )}

          {state.feedback?.correct ? (
            <ActionButton
              label={
                state.roundIndex + 1 < state.totalRounds ? "Próxima mordida!" : "Pegar estrelas!"
              }
              variant="success"
              onPress={actions.handleNextRound}
            />
          ) : (
            <ActionButton
              label="Alimentar Monstrinho!"
              variant="primary"
              onPress={actions.handleFeedMonster}
            />
          )}
        </GameSurface>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  card: {
    padding: theme.space.lg,
    borderRadius: theme.shape.xl,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.outlineVariant,
    gap: theme.space.md
  },
  monsterBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.monsterBelly,
    borderWidth: 2,
    borderColor: theme.color.monsterEdge
  },
  speechCol: {
    flex: 1,
    gap: theme.space.xxs
  },
  monsterName: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.onSurface
  },
  monsterPrompt: {
    fontFamily: theme.font.display,
    fontSize: 16.5,
    lineHeight: 21,
    color: theme.color.onSurface
  },
  monsterRule: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.actionPressed
  },
  targetBox: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderColor: theme.color.monsterEdge
  },
  pizzasRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md
  },
  pizzasRowDouble: {
    justifyContent: "space-around",
    flexWrap: "wrap"
  },
  pizzaCard: {
    alignItems: "center",
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    gap: theme.space.xs
  },
  pizzaCardLabel: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.onSurface
  },
  summaryStrip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1.5,
    borderColor: theme.color.gold
  },
  summaryStripText: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.goldInk
  },
  clearChip: {
    minHeight: 40,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs
  }
});

export default MonsterScreen;
