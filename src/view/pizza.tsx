import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { CustomerPortrait } from "@/view/components/pizzeriaArt";
import { Feedback } from "@/view/components/feedback";
import { FractionDisplay } from "@/view/components/fractionDisplay";
import { Pizza } from "@/view/components/pizza";
import { Screen } from "@/view/components/screen";
import { PizzaCutControl } from "@/view/components/pizzaCutControl";
import { SliceCheckbox } from "@/view/components/sliceCheckbox";
import { StageHeader, VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";
import { usePizzaViewModel } from "@/viewmodel/usePizzaViewModel";

const PizzaScreen = () => {
  const { width, height } = useWindowDimensions();
  const isWide = width >= 660;
  const isShort = height < 740;
  const pizzaSize = Math.max(
    176,
    Math.min(isWide ? width * 0.36 : width - (isShort ? 112 : 72), isWide ? 380 : isShort ? 208 : 304)
  );
  const [state, actions] = usePizzaViewModel();
  return (
    <Screen
      title="Monte a Pizza"
      headerless
      navigation={false}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      <StageHeader
        title="Monte a Pizza"
        roundIndex={state.roundIndex}
        totalRounds={state.totalRounds}
        streak={state.profile.streak}
        onBackToMap={actions.handleBackToMap}
      />

      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      {state.completed ? (
        <VictoryCard
          worldTitle="Monte a Pizza"
          stars={state.earnedStars}
          chefName={state.profile.chefName}
          hat={state.profile.equippedHat}
          onReplay={actions.handleRestart}
          onMap={actions.handleBackToMap}
        />
      ) : (
        <View style={[styles.gameLayout, isShort && styles.gameLayoutShort]}>
          <View style={styles.orderRow}>
            <CustomerPortrait
              customerName={state.challenge.customerName ?? "Cliente"}
              size={isShort ? 48 : 58}
              happy={state.feedback?.correct ?? false}
            />
            <View style={styles.orderCopy}>
              <Text style={styles.comandaKicker}>Comanda #{state.roundIndex + 1} · Balcão</Text>
              <Text style={styles.comandaCustomer}>{state.challenge.customer}</Text>
            </View>
            <View style={styles.targetOrder}>
              <Text style={styles.targetLabel}>Pedido</Text>
              <FractionDisplay
                numerator={state.challenge.targetNumerator}
                denominator={state.challenge.targetDenominator}
                compact={isShort}
                tone="default"
              />
            </View>
          </View>

          <View style={[styles.workspace, isWide && styles.workspaceWide]}>
            <View style={[styles.bench, isWide && styles.benchWide]}>
              <View style={styles.benchGrain} />
              <View style={styles.pizzaSummaryRow}>
                <Pizza
                  denominator={state.denominator}
                  selected={state.selected}
                  label={`Pizza cortada em ${state.denominator} fatias, com ${state.selected.length} pintadas`}
                  size={pizzaSize}
                  showSummary={false}
                  topping={state.profile.equippedTopping}
                  hasAccessibleSliceControls
                  onToggleSlice={state.feedback?.correct ? undefined : actions.handleToggleSlice}
                />
                <FractionDisplay
                  numerator={state.selected.length}
                  denominator={state.denominator}
                  compact={isShort}
                />
              </View>
              <View style={styles.benchLip} />
            </View>

            <View style={[styles.controlsCol, isWide && styles.controlsColWide]}>
              <View style={styles.selectionHeader}>
                <View>
                  <Text style={styles.tapHint}>Toque nas fatias para montar o pedido</Text>
                  <Text style={styles.statusSub}>
                    {state.selected.length} de {state.denominator} fatias selecionadas
                  </Text>
                </View>
                {state.selected.length > 0 && !state.feedback?.correct && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Limpar fatias selecionadas"
                    onPress={() => actions.handleSetSelectedCount(0)}
                    style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}
                  >
                    <Text style={styles.clearButtonText}>Limpar</Text>
                  </Pressable>
                )}
              </View>

              {state.challenge.allowCutChange && (
                <View style={styles.cutControls}>
                  <Text style={styles.cutLabel}>Cortes</Text>
                  <PizzaCutControl
                    denominator={state.denominator}
                    onChange={actions.handleSetDenominator}
                    compact={isShort}
                    disabled={state.feedback?.correct ?? false}
                  />
                </View>
              )}

              <FlatList
                horizontal
                data={Array.from({ length: state.denominator }, (_, index) => index)}
                extraData={state.selected}
                keyExtractor={(item) => `slice-${item}`}
                renderItem={({ item }) => (
                  <SliceCheckbox
                    index={item}
                    denominator={state.denominator}
                    checked={state.selected.includes(item)}
                    disabled={state.feedback?.correct ?? false}
                    onPress={() => actions.handleToggleSlice(item)}
                  />
                )}
                contentContainerStyle={styles.sliceControls}
                showsHorizontalScrollIndicator={false}
              />
            </View>
          </View>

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
              label={state.roundIndex + 1 < state.totalRounds ? "Próximo pedido" : "Pegar estrelas!"}
              variant="success"
              size="md"
              onPress={actions.handleNextRound}
            />
          ) : (
            <ActionButton
              label="Entregar pizza!"
              variant="primary"
              size="md"
              onPress={actions.handleCheck}
            />
          )}
        </View>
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
  gameLayout: {
    flex: 1,
    justifyContent: "space-between",
    gap: theme.space.md
  },
  gameLayoutShort: {
    gap: theme.space.xs
  },
  orderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  orderCopy: {
    flex: 1,
    gap: theme.space.xs
  },
  comandaKicker: {
    fontFamily: theme.font.displaySemi,
    fontSize: 13,
    color: theme.color.actionEdge
  },
  comandaCustomer: {
    fontFamily: theme.font.bodyBold,
    fontSize: 14,
    lineHeight: 19,
    color: theme.color.onSurface
  },
  targetOrder: {
    minWidth: 54,
    alignItems: "center",
    gap: theme.space.xxs
  },
  workspace: {
    flex: 1,
    justifyContent: "center",
    gap: theme.space.md
  },
  workspaceWide: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: theme.space.xl
  },
  bench: {
    minHeight: 216,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.space.md,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.woodLight,
    borderBottomWidth: 6,
    borderBottomColor: theme.color.woodDark,
    overflow: "hidden"
  },
  benchWide: {
    flex: 1,
    minHeight: 320
  },
  benchGrain: {
    position: "absolute",
    top: "22%",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: theme.color.woodMid,
    opacity: 0.35
  },
  benchLip: {
    position: "absolute",
    top: "67%",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: theme.color.woodMid,
    opacity: 0.3
  },
  pizzaSummaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md
  },
  controlsCol: {
    gap: theme.space.xs,
    justifyContent: "center"
  },
  controlsColWide: {
    flex: 1,
    maxWidth: 440,
    justifyContent: "center"
  },
  selectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.md
  },
  targetLabel: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  statusSub: {
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
  },
  tapHint: {
    fontFamily: theme.font.displaySemi,
    fontSize: 13,
    color: theme.color.onSurface
  },
  cutControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md,
    minHeight: theme.touchTarget
  },
  cutLabel: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  sliceControls: {
    alignItems: "center",
    gap: theme.space.xs,
    paddingVertical: theme.space.xxs
  },
  clearButton: {
    minWidth: theme.touchTarget,
    minHeight: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.space.md,
    borderRadius: theme.shape.md
  },
  clearButtonPressed: {
    backgroundColor: theme.color.surfaceMid
  },
  clearButtonText: {
    ...theme.type.label,
    color: theme.color.actionEdge
  }
});

export default PizzaScreen;
