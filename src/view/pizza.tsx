import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";
import { ActionButton } from "@/view/components/actionButton";
import { Feedback } from "@/view/components/feedback";
import { FractionDisplay } from "@/view/components/fractionDisplay";
import { Pizza } from "@/view/components/pizza";
import { GameSurface, Screen } from "@/view/components/screen";
import { SliceCheckbox } from "@/view/components/sliceCheckbox";
import { VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { usePizzaViewModel } from "@/viewmodel/usePizzaViewModel";

const kitchenStrip = require("../../assets/monte-a-pizza/faixa-cozinha.webp");
const pizzaPeel = require("../../assets/pizza-peel.png");
// Image dimensions and the center of its round surface, measured in source pixels.
const peelWidth = 1312;
const peelHeight = 1199;
const peelCenterX = 587;
const peelCenterY = 617;
const pizzaDiameter = 984;

const PizzaScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel();
  const { width, height } = useWindowDimensions();
  const isWide = width >= 660;
  const isShort = height < 740;
  const boardWidth = Math.min(
    isWide ? width * 0.42 : width - theme.space.lg * 2,
    isWide ? 420 : Math.min(320, height * 0.38)
  );
  const boardScale = boardWidth / peelWidth;
  const boardHeight = peelHeight * boardScale;
  const pizzaSize = pizzaDiameter * boardScale;
  const [state, actions] = usePizzaViewModel();
  const fewSlices = state.denominator <= 4;
  const sideBySide = isWide && !fewSlices;
  return (
    <Screen
      headerless
      fullWidthContent={!state.completed}
      matchExit={{
        active: !state.completed,
        exitConfirmation: { ...exitState, ...exitActions },
        onExit: actions.handleBackToMap
      }}
      navigation={false}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >

      {state.completed && state.error && <Text style={styles.errorText}>{state.error}</Text>}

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
        <View style={styles.gameViewport}>
          <FlatList
            key={state.roundIndex}
            data={[]}
            renderItem={() => null}
            contentContainerStyle={styles.game}
            ListHeaderComponentStyle={styles.game}
            ListHeaderComponent={(
              <View style={styles.game}>
                <View style={styles.kitchenHeader}>
                  <View style={styles.kitchenStrip}>
                    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
                      <Image source={kitchenStrip} style={styles.boardImage} resizeMode="contain" accessible={false} />
                    </View>
                    <View style={styles.kitchenTitleRow}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Voltar para a Aventura"
                        onPress={exitActions.handleRequestExit}
                        style={({ pressed }) => [styles.kitchenBack, pressed && styles.kitchenBackPressed]}
                      >
                        <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
                          <Path
                            d="M19 12H5m7-7-7 7 7 7"
                            stroke={theme.color.hudText}
                            fill="none"
                            strokeWidth={2.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Svg>
                      </Pressable>
                      <Text accessibilityRole="header" style={styles.kitchenTitle}>Monte a Pizza</Text>
                      <View style={styles.kitchenBackSpacer} />
                    </View>
                  </View>
                </View>
                <GameSurface style={styles.gamePanel}>
                  <View style={styles.targetOrder}>
                    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessible={false}>
                      <Svg width="100%" height="100%" viewBox="0 0 280 94">
                        <Path
                          d="M13 12 43 9 69 12 105 8 142 11 174 8 212 11 247 8 266 12 271 21 265 29 273 39 267 47 274 56 266 64 271 73 263 83 240 86 204 82 173 87 138 84 109 87 75 83 44 86 16 83 9 75 14 66 7 58 14 48 7 39 14 30 9 22Z"
                          fill={theme.color.goldSoft}
                          stroke={theme.color.woodMid}
                          strokeWidth={2.5}
                          strokeLinejoin="round"
                        />
                        <Path
                          d="m26 22 13 7-8 7m-7 27 14-6-6 12m223-47-12 6 7 8m7 25-13-5 6 13"
                          fill="none"
                          stroke={theme.color.woodLight}
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </View>
                    <Text style={styles.targetLabel}>Pedido</Text>
                    <FractionDisplay
                      numerator={state.challenge.targetNumerator}
                      denominator={state.challenge.targetDenominator}
                      compact
                    />
                  </View>

                  <View style={[styles.gameBody, isShort && styles.gameBodyCompact]}>
                    {state.error && <Text style={styles.errorText}>{state.error}</Text>}
                    <Text style={styles.comandaCustomer}>{state.challenge.customer}</Text>

                    <View style={[styles.workspace, sideBySide && styles.workspaceWide]}>
                      <View style={[styles.bench, sideBySide && styles.benchWide]}>
                        <View style={{ width: boardWidth, height: boardHeight }}>
                          <View style={StyleSheet.absoluteFill} pointerEvents="none">
                            <Image source={pizzaPeel} style={styles.boardImage} resizeMode="contain" accessible={false} />
                          </View>
                          <View
                            style={[
                              styles.boardPizza,
                              {
                                left: peelCenterX * boardScale - pizzaSize / 2,
                                top: peelCenterY * boardScale - pizzaSize / 2
                              }
                            ]}
                          >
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
                          </View>
                        </View>
                      </View>

                      <View style={[styles.controls, sideBySide && styles.controlsColWide]}>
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
                        <FlatList
                          horizontal
                          style={styles.sliceList}
                          data={Array.from({ length: state.denominator }, (_, index) => index)}
                          extraData={state.selected}
                          keyExtractor={(item) => `slice-${item}`}
                          renderItem={({ item }) => (
                            <SliceCheckbox
                              index={item}
                              denominator={state.denominator}
                              checked={state.selected.includes(item)}
                              topping={state.profile.equippedTopping}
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
                  </View>
                </GameSurface>
              </View>
            )}
          />
          <View style={styles.gameFooter}>
            <View style={[styles.gameBody, isShort && styles.gameBodyCompact]}>
              {state.feedback?.correct ? (
                <ActionButton
                  key="next-order"
                  label={state.roundIndex + 1 < state.totalRounds ? "Próximo pedido" : "Pegar estrelas!"}
                  variant="success"
                  size="md"
                  onPress={actions.handleNextRound}
                />
              ) : (
                <ActionButton
                  key="check-answer"
                  label={state.checking ? "Conferindo..." : "Entregar pizza!"}
                  variant="primary"
                  size="md"
                  disabled={state.checking}
                  onPress={actions.handleCheck}
                />
              )}
            </View>
          </View>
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
  gameViewport: {
    flex: 1,
    minHeight: theme.space.none
  },
  game: {
    flexGrow: 1
  },
  gamePanel: {
    flexGrow: 1,
    marginTop: -theme.space.lg,
    gap: theme.space.md,
    paddingBottom: theme.space.sm,
    borderTopLeftRadius: theme.shape.lg,
    borderTopRightRadius: theme.shape.lg,
    backgroundColor: theme.color.canvas
  },
  gameFooter: {
    paddingTop: theme.space.sm
  },
  gameBody: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 1080,
    paddingHorizontal: theme.space.lg,
    gap: theme.space.md
  },
  gameBodyCompact: {
    paddingHorizontal: theme.space.md
  },
  comandaCustomer: {
    ...theme.type.body,
    fontFamily: theme.font.bodyBold,
    textAlign: "center",
    color: theme.color.onSurface
  },
  kitchenHeader: {
    alignSelf: "center",
    width: "100%"
  },
  kitchenStrip: {
    width: "100%",
    aspectRatio: 1080 / 360
  },
  kitchenTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.xs,
    paddingTop: theme.space.xs
  },
  kitchenBack: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.hudButton
  },
  kitchenBackPressed: {
    backgroundColor: theme.color.hudBorder
  },
  kitchenTitle: {
    ...theme.type.screenTitle,
    flex: 1,
    maxWidth: "75%",
    marginHorizontal: "auto",
    textAlign: "center",
    color: theme.color.actionEdge,
    backgroundColor: theme.color.accentWarmBg,
    borderColor: theme.color.outlineVariant,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.full,
    paddingVertical: theme.space.xs,
    paddingHorizontal: theme.space.sm
  },
  kitchenBackSpacer: {
    width: theme.touchTarget
  },
  targetOrder: {
    alignSelf: "center",
    marginTop: -theme.space.xxl,
    width: "56%",
    maxWidth: theme.pizza.size * 2,
    aspectRatio: 280 / 94,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.space.md
  },
  workspace: {
    justifyContent: "center",
    gap: theme.space.md
  },
  workspaceWide: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: theme.space.xl
  },
  bench: {
    alignItems: "center",
    justifyContent: "center"
  },
  benchWide: {
    flex: 1
  },
  boardImage: {
    width: "100%",
    height: "100%"
  },
  boardPizza: {
    position: "absolute"
  },
  controls: {
    alignItems: "stretch"
  },
  sliceList: {
    flexGrow: 0,
    minWidth: theme.space.none
  },
  controlsColWide: {
    flex: 1,
    maxWidth: 440,
    justifyContent: "center"
  },
  targetLabel: {
    ...theme.type.sectionTitle,
    color: theme.color.onSurface
  },
  sliceControls: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.space.xs,
    paddingVertical: theme.space.xxs
  },
  clearButton: {
    alignSelf: "flex-end",
    minWidth: theme.touchTarget,
    minHeight: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.space.xs,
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
