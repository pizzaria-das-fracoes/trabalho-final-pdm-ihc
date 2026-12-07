import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, G, Path } from "react-native-svg";
import { ActionButton } from "@/view/components/actionButton";
import { Feedback } from "@/view/components/feedback";
import { FractionDisplay } from "@/view/components/fractionDisplay";
import { MatchHeader } from "@/view/components/matchHeader";
import { Pizza } from "@/view/components/pizza";
import { GameSurface, Screen } from "@/view/components/screen";
import { VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useCompareViewModel } from "@/viewmodel/useCompareViewModel";

const duelBanner = require("../../assets/duelo-de-pizzas/faixa-pizzaria.png");

const bannerAspectRatio = 3;
const bannerTitleBottomPercent = 33;

const CompareScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel();
  const { width, height } = useWindowDimensions();
  const isWide = width >= 620;
  const isCompact = width < 480 || height < 740;
  const [state, actions] = useCompareViewModel();
  const { left, right } = state.challenge;
  const pizzaSize = isWide ? 136 : 116;
  const bannerImageHeight = width / bannerAspectRatio;
  const bannerHeight = Math.min(bannerImageHeight, Math.max(width / 5, theme.pizza.size + theme.space.xxxxl));
  const cardOverlap = bannerImageHeight * bannerTitleBottomPercent / 100;
  const matchExit = {
    active: !state.completed,
    exitConfirmation: { ...exitState, ...exitActions },
    onExit: actions.handleBackToMap
  };
  const progress = {
    roundIndex: state.roundIndex,
    totalRounds: state.totalRounds,
    streak: state.profile.streak
  };

  return (
    <Screen
      title="Duelo de Pizzas"
      headerless={!state.completed}
      fullWidthContent={!state.completed}
      woodBackdrop={!state.completed}
      match={state.completed ? { ...matchExit, progress, showScene: false } : undefined}
      matchExit={matchExit}
      navigation={false}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >

      {state.completed && state.error && <Text style={styles.errorText}>{state.error}</Text>}

      {state.completed ? (
        <VictoryCard
          worldTitle="Duelo de Pizzas"
          stars={state.earnedStars}
          chefName={state.profile.chefName}
          hat={state.profile.equippedHat}
          onReplay={actions.handleRestart}
          onMap={actions.handleBackToMap}
        />
      ) : (
        <FlatList
          data={[]}
          renderItem={() => null}
          contentContainerStyle={styles.gameList}
          ListHeaderComponentStyle={styles.gameList}
          ListHeaderComponent={(
            <View style={styles.gameList}>
              <View style={[styles.banner, { height: bannerHeight }]}>
                <View style={styles.bannerArtwork}>
                  <Image source={duelBanner} style={styles.bannerImage} resizeMode="cover" accessible={false} />
                  <View style={styles.bannerTitleArea}>
                    <Text
                      accessibilityRole="header"
                      adjustsFontSizeToFit
                      numberOfLines={1}
                      style={[styles.bannerTitle, width < 384 && styles.bannerTitleCompact]}
                    >
                      Duelo de Pizzas
                    </Text>
                  </View>
                </View>
              </View>
              <View
                style={[
                  styles.cardFrame,
                  isCompact && styles.cardFrameCompact,
                  { marginTop: theme.space.md - cardOverlap }
                ]}
              >
                <MatchHeader title="Duelo de Pizzas" embedded progress={progress} onBack={exitActions.handleRequestExit} />
                <GameSurface style={[styles.card, isCompact && styles.cardCompact]}>
                  {state.error && <Text style={styles.errorText}>{state.error}</Text>}
                  <View style={styles.heading}>
                    <Text style={[styles.title, isCompact && styles.titleCompact]}>
                      Quem tem mais pizza no prato?
                    </Text>
                    <Text style={[styles.subtitle, isCompact && styles.subtitleCompact]} numberOfLines={2}>
                      Toque na bandeja campeã ou escolha Empate se forem iguais!
                    </Text>
                  </View>

                  <View style={styles.arena}>
                    <Pressable
                      onPress={() => actions.handleSelectChoice("left")}
                      accessibilityRole="button"
                      accessibilityLabel="Escolher Pizza A"
                      accessibilityState={{ selected: state.choice === "left" }}
                      style={({ pressed }) => [
                        styles.trayCard,
                        state.choice === "left" ? styles.traySelected : styles.trayDefault,
                        pressed && styles.trayPressed
                      ]}
                    >
                      <Text style={styles.trayTitle} selectable={false}>Pizza A</Text>
                      <View style={styles.trayVisual}>
                        <Pizza
                          denominator={left.denominator}
                          selected={Array.from({ length: left.numerator }, (_, i) => i)}
                          label={`Pizza A com ${left.numerator} de ${left.denominator}`}
                          size={pizzaSize}
                          showSummary={false}
                          topping={state.profile.equippedTopping}
                        />
                        <FractionDisplay
                          numerator={left.numerator}
                          denominator={left.denominator}
                          compact={isCompact}
                        />
                      </View>
                    </Pressable>

                    <View style={styles.duelDivider} pointerEvents="none" accessible={false}>
                      <View style={styles.duelLine} />
                      <Svg width={theme.touchTarget} height={theme.touchTarget} viewBox="0 0 100 100" aria-hidden={true}>
                        <Circle cx={50} cy={50} r={46} fill={theme.color.gold} stroke={theme.color.woodDark} strokeWidth={5} />
                        <Circle cx={50} cy={50} r={40} fill="none" stroke={theme.color.goldSoft} strokeWidth={2} />
                        <G stroke={theme.color.goldInk} strokeWidth={3} strokeLinejoin="round">
                          <Path d="M34 64 64 32 77 26 73 40 43 72Z" fill={theme.color.hudText} />
                          <Path d="m25 69 12 10 7-8-12-10z" fill={theme.color.goldEdge} />
                          <Path d="m31 74-9 10-6-6 9-10z" fill={theme.color.woodMid} />
                          <Path d="M66 64 36 32 23 26 27 40 57 72Z" fill={theme.color.hudText} />
                          <Path d="M75 69 63 79 56 71 68 61Z" fill={theme.color.goldEdge} />
                          <Path d="m69 74 9 10 6-6-9-10z" fill={theme.color.woodMid} />
                        </G>
                      </Svg>
                      <View style={styles.duelLine} />
                    </View>

                    <Pressable
                      onPress={() => actions.handleSelectChoice("right")}
                      accessibilityRole="button"
                      accessibilityLabel="Escolher Pizza B"
                      accessibilityState={{ selected: state.choice === "right" }}
                      style={({ pressed }) => [
                        styles.trayCard,
                        state.choice === "right" ? styles.traySelected : styles.trayDefault,
                        pressed && styles.trayPressed
                      ]}
                    >
                      <Text style={styles.trayTitle} selectable={false}>Pizza B</Text>
                      <View style={styles.trayVisual}>
                        <Pizza
                          denominator={right.denominator}
                          selected={Array.from({ length: right.numerator }, (_, i) => i)}
                          label={`Pizza B com ${right.numerator} de ${right.denominator}`}
                          size={pizzaSize}
                          showSummary={false}
                          topping={state.profile.equippedTopping}
                        />
                        <FractionDisplay
                          numerator={right.numerator}
                          denominator={right.denominator}
                          compact={isCompact}
                        />
                      </View>
                    </Pressable>
                    <Pressable
                      onPress={() => actions.handleSelectChoice("tie")}
                      accessibilityRole="button"
                      accessibilityLabel="Escolher Empate"
                      accessibilityState={{ selected: state.choice === "tie" }}
                      style={({ pressed }) => [
                        styles.tieBtn,
                        state.choice === "tie" ? styles.tieSelected : styles.tieDefault,
                        pressed && styles.trayPressed
                      ]}
                    >
                      <Svg
                        width={theme.space.xxxl + theme.space.xs}
                        height={theme.space.xxxl + theme.space.xs}
                        viewBox="0 0 28 28"
                        aria-hidden={true}
                      >
                        <Circle cx={14} cy={14} r={12.5} fill="none" stroke={theme.color.woodEdge} strokeWidth={1.5} />
                        <Path d="M10 11.5h8m-8 5h8" stroke={theme.color.woodEdge} strokeWidth={2.5} strokeLinecap="round" />
                      </Svg>
                      <Text selectable={false} style={styles.tieText}>Empate</Text>
                    </Pressable>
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
                      label={state.roundIndex + 1 < state.totalRounds ? "Próximo duelo!" : "Pegar estrelas!"}
                      variant="success"
                      size={isCompact ? "sm" : "md"}
                      onPress={actions.handleNextRound}
                    />
                  ) : (
                    <ActionButton
                      label="Conferir duelo"
                      variant="primary"
                      size={isCompact ? "sm" : "md"}
                      onPress={actions.handleCheck}
                      disabled={state.choice === null}
                    />
                  )}
                </GameSurface>
              </View>
            </View>
          )}
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  banner: {
    width: "100%",
    overflow: "hidden"
  },
  bannerArtwork: {
    position: "absolute",
    bottom: theme.space.none,
    width: "100%",
    aspectRatio: bannerAspectRatio,
    alignItems: "center"
  },
  bannerImage: { ...StyleSheet.absoluteFill, width: "100%", height: "100%" },
  bannerTitleArea: {
    position: "absolute",
    top: "40%",
    bottom: `${bannerTitleBottomPercent}%`,
    width: "45%",
    justifyContent: "center"
  },
  bannerTitle: {
    ...theme.type.screenTitle,
    color: theme.color.hudText,
    textAlign: "center"
  },
  bannerTitleCompact: {
    fontSize: theme.type.sectionTitle.fontSize,
    lineHeight: theme.type.sectionTitle.lineHeight
  },
  gameList: {
    flexGrow: 1
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  cardFrame: {
    flexGrow: 1,
    alignSelf: "center",
    width: "100%",
    maxWidth: 1080,
    paddingHorizontal: theme.space.lg
  },
  cardFrameCompact: {
    paddingHorizontal: theme.space.md
  },
  card: {
    flex: 1,
    padding: theme.space.lg,
    borderBottomLeftRadius: theme.shape.xl,
    borderBottomRightRadius: theme.shape.xl,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.outlineVariant,
    justifyContent: "space-between",
    gap: theme.space.md
  },
  cardCompact: {
    padding: theme.space.mdPlus,
    gap: theme.space.sm
  },
  heading: {
    gap: theme.space.xxs
  },
  title: {
    fontFamily: theme.font.display,
    fontSize: 18,
    color: theme.color.onSurface
  },
  titleCompact: {
    fontSize: 16
  },
  subtitle: {
    fontFamily: theme.font.body,
    fontSize: 13,
    color: theme.color.onSurfaceMuted
  },
  subtitleCompact: {
    fontSize: 11.5,
    lineHeight: 15
  },
  arena: {
    alignItems: "center",
    gap: theme.space.md
  },
  trayCard: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.sm,
    padding: theme.space.md,
    borderRadius: 16,
    borderWidth: 2,
    borderBottomWidth: 5
  },
  trayDefault: {
    backgroundColor: theme.color.surfaceLow,
    borderColor: theme.color.outlineVariant
  },
  traySelected: {
    backgroundColor: theme.color.accentSoft,
    borderColor: theme.color.action,
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  trayPressed: {
    opacity: 0.92
  },
  trayTitle: {
    fontFamily: theme.font.display,
    fontSize: 16,
    color: theme.color.onSurface
  },
  trayVisual: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: theme.space.xxxxl },
  duelDivider: {
    width: "86%",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  duelLine: {
    flex: 1,
    height: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.woodMid
  },
  tieBtn: {
    width: "76%",
    maxWidth: theme.pizza.size * 2,
    minHeight: theme.touchTarget,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    borderWidth: theme.space.xxs,
    borderBottomWidth: theme.space.xs
  },
  tieDefault: {
    backgroundColor: theme.color.goldBorderSoft,
    borderColor: theme.color.goldEdge
  },
  tieSelected: {
    backgroundColor: theme.color.gold,
    borderColor: theme.color.woodEdge
  },
  tieText: {
    ...theme.type.sectionTitle,
    color: theme.color.woodEdge,
    textAlign: "center"
  }
});

export default CompareScreen;
