import { useEffect, useRef } from "react";
import { Platform, AccessibilityInfo, Animated, FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { ActionButton } from "@/view/components/actionButton";
import { Pizza } from "@/view/components/pizza";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { GameSurface, Screen } from "@/view/components/screen";
import { heartSvgColors, theme } from "@/view/theme";
import { ARCADE_LEVELS, ARCADE_MAX_LIVES, useArcadeViewModel } from "@/viewmodel/useArcadeViewModel";

const arcadeMaxWidth = 1080;
const arcadeModes = [
  { id: "easy", label: "Fácil" },
  { id: "medium", label: "Médio" },
  { id: "hard", label: "Difícil" },
  { id: "training", label: "Treino" }
] as const;

type HeartIconProps = {
  filled: boolean;
  shaking: boolean;
  urgent: boolean;
};

const HeartIcon = ({ filled, shaking, urgent }: HeartIconProps) => {
  const shakeX = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (!active || reduced) return;
      if (shaking) {
        Animated.sequence([
          Animated.timing(shakeX, { toValue: -5, duration: 55, useNativeDriver: Platform.OS !== "web" }),
          Animated.timing(shakeX, { toValue: 5, duration: 55, useNativeDriver: Platform.OS !== "web" }),
          Animated.timing(shakeX, { toValue: -4, duration: 55, useNativeDriver: Platform.OS !== "web" }),
          Animated.timing(shakeX, { toValue: 0, duration: 55, useNativeDriver: Platform.OS !== "web" })
        ]).start();
      }
    });
    return () => {
      active = false;
    };
  }, [shaking, shakeX]);

  useEffect(() => {
    if (!filled || !urgent) {
      pulse.setValue(1);
      return;
    }
    let loop: Animated.CompositeAnimation | null = null;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (reduced) return;
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.15, duration: 360, useNativeDriver: Platform.OS !== "web" }),
          Animated.timing(pulse, { toValue: 1, duration: 360, useNativeDriver: Platform.OS !== "web" })
        ])
      );
      loop.start();
    });
    return () => loop?.stop();
  }, [filled, urgent, pulse]);

  return (
    <Animated.View style={{ transform: [{ translateX: shakeX }, { scale: pulse }] }}>
      <Svg width={26} height={26} viewBox="0 0 24 24">
        <Path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={filled ? heartSvgColors.filled : heartSvgColors.empty}
          stroke={heartSvgColors.stroke}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {filled && <Circle cx={7.8} cy={7.5} r={1.6} fill={heartSvgColors.shine} />}
      </Svg>
    </Animated.View>
  );
};

const ArcadeScreen = () => {
  const { width, height } = useWindowDimensions();
  const isWide = width >= 560;
  const isCompact = width < 480 || height < 740;
  const [state, actions] = useArcadeViewModel();

  if (state.phase === "ready") {
    return (
      <Screen
        balanceOnly
        fullScreenPattern
        fullWidthContent
        navigation
        coins={state.profile.coins}
        equippedTopping={state.profile.equippedTopping}
        activeRoute={state.activeRoute}
        onNavigate={actions.handleNavigate}
        renderWithHeader={(screenHeader) => (
          <GameSurface style={styles.readyLayout}>
            <FlatList
              style={styles.arcadeList}
              data={["duel"]}
              keyExtractor={(item) => item}
              ListHeaderComponent={
                <View
                  style={[
                    styles.readyScene,
                    { minHeight: Math.max(theme.pizza.size + theme.touchTarget * 2, Math.min(width, arcadeMaxWidth) / 3.6) }
                  ]}
                >
                  <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                    <Image
                      source={require("../../assets/v3/arcade-topo.jpeg")}
                      resizeMode="cover"
                      accessible={false}
                      style={styles.sceneImage}
                    />
                  </View>
                  <PizzaAvatar
                    size={isWide ? 132 : 112}
                    hat={state.profile.equippedHat}
                    mood="excited"
                    animated
                    reducedMotion={state.profile.reducedMotion}
                  />
                  <View style={styles.speech}>
                    <View style={styles.speechTail} aria-hidden />
                    <Text style={styles.speechText}>Escolha um modo e mostre o que sabe sobre frações!</Text>
                  </View>
                  {screenHeader}
                </View>
              }
              renderItem={() => (
                <GameSurface style={styles.setupSurface}>
                  <View pointerEvents="none" aria-hidden style={styles.setupOutline} />
                  <View style={styles.setup}>
                    {state.error && <Text style={styles.errorText}>{state.error}</Text>}
                    <View style={styles.cabinet}>
                      <Text accessibilityRole="header" style={styles.readyTitle}>Duelo Relâmpago!</Text>
                      <GameSurface style={styles.displayPanel}>
                        <Text style={styles.readySub}>
                          Responda ao máximo de perguntas antes do tempo acabar. Você tem três corações.
                        </Text>
                        <View style={styles.heartsRow} accessibilityLabel="3 vidas iniciais">
                          {[0, 1, 2].map((index) => (
                            <HeartIcon key={index} filled shaking={false} urgent={false} />
                          ))}
                        </View>
                        <Text style={styles.highScoreText}>Recorde atual: {state.profile.arcadeHighScore} pontos</Text>
                      </GameSurface>
                    </View>

                    <View style={styles.modeTrack} accessibilityRole="tablist" accessibilityLabel="Modo de jogo">
                      {arcadeModes.map(({ id, label }) => {
                        const selected = state.level === id;
                        return (
                          <Pressable
                            key={id}
                            accessibilityRole="tab"
                            accessibilityState={{ selected }}
                            onPress={() => actions.handleSetLevel(id)}
                            style={({ pressed }) => [styles.modeTab, selected && styles.modeSelected, pressed && styles.modePressed]}
                          >
                            <Text style={[styles.modeLabel, selected && styles.modeLabelSelected]}>{label}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                    <Text style={styles.readySub}>
                      {state.level === "training"
                        ? "Modo Treino: sem relógio, sem pontuação na economia."
                        : `Tempo de partida: ${state.level === "easy" ? "1 min" : `${ARCADE_LEVELS[state.level]}s`}`}
                    </Text>
                  </View>
                </GameSurface>
              )}
              showsVerticalScrollIndicator={false}
            />
            <View style={styles.startFooter}>
              <View style={styles.startBtnWrap}>
                <ActionButton label="Começar Duelo!" onPress={actions.handleStartGame} />
              </View>
            </View>
          </GameSurface>
        )}
      />
    );
  }

  return (
    <Screen
      title="Duelo Relâmpago"
      headerless
      matchExit={{
        active: state.phase === "playing",
        onExit: actions.handleReturnToArcade,
        exitConfirmation: {
          confirmingExit: state.confirmingExit,
          handleRequestExit: actions.handleRequestExit,
          handleContinue: actions.handleContinue,
          handleSystemBack: actions.handleSystemBack,
          handleConfirmExit: actions.handleReturnToArcade
        }
      }}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      {state.phase === "playing" && state.current && (
        <GameSurface
          style={[
            styles.playCard,
            isCompact && styles.playCardCompact,
            state.reveal?.correct === true
              ? styles.playCardCorrect
              : state.reveal?.correct === false
                ? styles.playCardWrong
                : styles.playCardDefault
          ]}
        >
          <View style={[styles.hudRow, isCompact && styles.hudRowCompact]}>
            <View style={styles.hudLives}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Voltar ao Arcade"
                onPress={actions.handleRequestExit}
                style={({ pressed }) => [styles.playBack, pressed && styles.modePressed]}
              >
                <Svg width={theme.shape.xl} height={theme.shape.xl} viewBox="0 0 24 24" aria-hidden>
                  <Path
                    d="M19 12H5m7-7-7 7 7 7"
                    fill="none"
                    stroke={theme.color.onSurface}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </Pressable>
              <View
                style={styles.heartsRow}
                accessibilityLabel={`${state.lives} de ${ARCADE_MAX_LIVES} vidas restantes`}
              >
                {[0, 1, 2].map((i) => (
                  <HeartIcon
                    key={i}
                    filled={i < state.lives}
                    shaking={state.lostHeartIdx === i}
                    urgent={state.lives === 1 && i === 0}
                  />
                ))}
                <Text style={styles.livesText}>
                  {state.lives}/{ARCADE_MAX_LIVES}
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <Text style={styles.statMagic}>{state.score} pts</Text>
              {state.combo >= 2 && <Text style={styles.statAction}>Combo ×{state.combo}</Text>}
              <Text style={[styles.statTimer, state.timeLeft <= 10 && styles.statUrgent]}>
                {state.level === "training" ? "∞" : `${state.timeLeft}s`}
              </Text>
            </View>
          </View>

          <View style={styles.coachRow}>
            <PizzaAvatar
              size={isCompact ? 36 : 46}
              hat={state.profile.equippedHat}
              mood={
                state.reveal?.correct
                  ? "excited"
                  : state.reveal?.correct === false || state.lives === 1
                    ? "thinking"
                    : "happy"
              }
            />
            <Text style={[styles.coachText, isCompact && styles.coachTextCompact]}>
              {state.reveal?.correct === true
                ? `Mandou bem! +${20 + state.combo * 5} pts`
                : state.reveal?.correct === false
                  ? `A resposta certa era ${state.current.answer}!`
                  : state.lives === 1
                    ? "Último coração! Pense com calma!"
                    : "Escolha a resposta certa!"}
            </Text>
          </View>

          <Text style={[styles.questionPrompt, isCompact && styles.questionPromptCompact]}>
            {state.current.prompt}
          </Text>

          {state.current.pizza && (
            <View style={styles.pizzaCenter}>
              <Pizza
                denominator={state.current.pizza.d}
                selected={Array.from({ length: state.current.pizza.n }, (_, i) => i)}
                label="Pizza do desafio"
                size={isCompact ? 92 : 126}
                showSummary={false}
                topping={state.profile.equippedTopping}
              />
            </View>
          )}

          {isWide ? (
            <View style={styles.optionsGridWide}>
              {state.current.options.map((opt) => {
                const isPicked = state.reveal?.picked === opt;
                const isAnswer = opt === state.current?.answer;
                let variant: "outline" | "success" | "danger" = "outline";
                if (state.reveal) {
                  if (isAnswer) variant = "success";
                  else if (isPicked && !state.reveal.correct) variant = "danger";
                }
                return (
                  <View key={opt} style={styles.optionCol}>
                    <ActionButton
                      label={opt}
                      variant={variant}
                      disabled={state.reveal !== null}
                      onPress={() => actions.handleAnswerQuestion(opt)}
                    />
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={styles.optionsGrid}>
              {[0, 2].map((startIdx) => (
                <View key={startIdx} style={styles.optionsGridWide}>
                  {state.current?.options.slice(startIdx, startIdx + 2).map((opt) => {
                    const isPicked = state.reveal?.picked === opt;
                    const isAnswer = opt === state.current?.answer;
                    let variant: "outline" | "success" | "danger" = "outline";
                    if (state.reveal) {
                      if (isAnswer) variant = "success";
                      else if (isPicked && !state.reveal.correct) variant = "danger";
                    }
                    return (
                      <View key={opt} style={styles.optionCol}>
                        <ActionButton
                          label={opt}
                          variant={variant}
                          size="sm"
                          disabled={state.reveal !== null}
                          onPress={() => actions.handleAnswerQuestion(opt)}
                        />
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>
          )}
        </GameSurface>
      )}

      {state.phase === "gameover" && (
        <GameSurface style={[styles.endCard, styles.endCardOver]}>
          <PizzaAvatar size={96} hat={state.profile.equippedHat} mood="thinking" animated />
          <Text style={styles.endTitle}>
            {state.level === "training"
              ? "Treino Encerrado!"
              : state.lives === 0
                ? "Acabaram as Vidas!"
                : "Tempo Esgotado!"}
          </Text>

          <View style={styles.heartsRow} accessibilityLabel={`${state.lives} vidas restantes`}>
            {[0, 1, 2].map((i) => (
              <HeartIcon key={i} filled={i < state.lives} shaking={false} urgent={false} />
            ))}
          </View>

          <Text style={styles.finalScore}>{state.score} pontos</Text>
          <Text style={styles.endSub}>
            {state.level === "training"
              ? "O Modo Treino não pontua na economia."
              : "Ganhe XP e Queijos ao alcançar novos marcos de recorde."}
          </Text>
          <View style={styles.endBtnWrap}>
            <ActionButton label="Novo Duelo!" variant="magic" onPress={actions.handleReturnToArcade} />
          </View>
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
  readyLayout: {
    flex: 1,
    minHeight: theme.space.none,
    backgroundColor: theme.color.surfaceLow
  },
  arcadeList: {
    width: "100%",
    maxWidth: arcadeMaxWidth,
    flex: 1,
    alignSelf: "center"
  },
  readyScene: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.lg,
    paddingHorizontal: theme.space.xl,
    paddingTop: theme.space.md,
    paddingBottom: theme.touchTarget,
    backgroundColor: theme.color.woodDark,
    overflow: "hidden"
  },
  sceneImage: {
    width: "100%",
    height: "100%"
  },
  speech: {
    maxWidth: theme.pizza.size * 1.5,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.md,
    borderWidth: theme.space.xxs,
    borderColor: theme.color.woodEdge,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md
  },
  speechTail: {
    position: "absolute",
    alignSelf: "center",
    top: -theme.space.sm,
    width: theme.space.lg,
    height: theme.space.lg,
    backgroundColor: theme.color.surface,
    borderTopWidth: theme.space.xxs,
    borderLeftWidth: theme.space.xxs,
    borderColor: theme.color.woodEdge,
    transform: [{ rotate: "45deg" }]
  },
  speechText: {
    ...theme.type.label,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  setupSurface: {
    marginTop: -theme.touchTarget,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    backgroundColor: theme.color.surfaceLow,
    overflow: "hidden"
  },
  setupOutline: {
    position: "absolute",
    top: theme.space.none,
    left: theme.space.none,
    right: theme.space.none,
    height: theme.shape.xl,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    borderWidth: theme.space.xxs,
    borderBottomWidth: theme.space.none,
    borderColor: theme.color.woodDark
  },
  setup: {
    alignSelf: "center",
    width: "100%",
    maxWidth: theme.pizza.size * 4,
    paddingTop: theme.space.md,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.xl,
    gap: theme.space.xl
  },
  cabinet: {
    backgroundColor: theme.color.actionEdge,
    borderColor: theme.color.woodEdge,
    borderWidth: theme.space.xxs,
    borderBottomWidth: theme.space.sm,
    borderRadius: theme.shape.xl,
    padding: theme.space.md,
    gap: theme.space.md
  },
  displayPanel: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.goldEdge,
    borderWidth: theme.space.xxs,
    borderRadius: theme.shape.md,
    padding: theme.space.xl,
    paddingVertical: theme.space.xxxl,
    alignItems: "center",
    gap: theme.space.lg
  },
  readyTitle: {
    ...theme.type.screenTitle,
    color: theme.color.white,
    textAlign: "center"
  },
  readySub: {
    ...theme.type.body,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  heartsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm
  },
  highScoreText: {
    ...theme.type.label,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  modeTrack: {
    flexDirection: "row",
    gap: theme.space.xs,
    padding: theme.space.sm,
    backgroundColor: theme.color.woodDark,
    borderColor: theme.color.woodEdge,
    borderWidth: theme.space.xxs,
    borderRadius: theme.shape.lg
  },
  modeTab: {
    flex: 1,
    minHeight: theme.touchTarget,
    justifyContent: "center",
    borderWidth: theme.space.xxs,
    borderRadius: theme.shape.sm,
    backgroundColor: theme.color.surface,
    borderColor: theme.color.woodEdge,
    paddingVertical: theme.space.xs
  },
  modeSelected: {
    backgroundColor: theme.color.actionEdge,
    borderColor: theme.color.gold
  },
  modePressed: {
    opacity: 0.85
  },
  modeLabel: {
    ...theme.type.label,
    textAlign: "center",
    color: theme.color.onSurface
  },
  modeLabelSelected: {
    color: theme.color.white
  },
  startFooter: {
    alignSelf: "center",
    width: "100%",
    maxWidth: theme.pizza.size * 4,
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md
  },
  startBtnWrap: {
    backgroundColor: theme.color.woodEdge,
    borderColor: theme.color.goldEdge,
    borderWidth: theme.space.xxs,
    borderRadius: theme.shape.xl,
    padding: theme.space.sm
  },
  playCard: {
    flex: 1,
    padding: theme.space.lg,
    borderRadius: 22,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    justifyContent: "space-between",
    gap: theme.space.md
  },
  playCardCompact: {
    padding: theme.space.mdPlus,
    borderRadius: 18,
    gap: theme.space.sm
  },
  playBack: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center"
  },
  playCardDefault: {
    borderColor: theme.color.outlineVariant
  },
  playCardCorrect: {
    borderColor: theme.color.success,
    backgroundColor: theme.color.successSoftTint
  },
  playCardWrong: {
    borderColor: theme.color.error,
    backgroundColor: theme.color.errorSoftTint
  },
  hudRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.md,
    paddingBottom: theme.space.md,
    borderBottomWidth: 1.5,
    borderBottomColor: theme.color.outlineVariant
  },
  hudRowCompact: {
    paddingBottom: theme.space.sm
  },
  hudLives: {
    flexDirection: "row",
    alignItems: "center"
  },
  livesText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 13,
    color: theme.color.onSurfaceMuted
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.base
  },
  statMagic: {
    fontFamily: theme.font.display,
    fontSize: 16,
    color: theme.color.magicInk
  },
  statAction: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.action
  },
  statTimer: {
    fontFamily: theme.font.display,
    fontSize: 16,
    color: theme.color.onSurface
  },
  statUrgent: {
    color: theme.color.error
  },
  coachRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md
  },
  coachText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 14,
    color: theme.color.onSurfaceMuted,
    flexShrink: 1
  },
  coachTextCompact: {
    fontSize: 12.5
  },
  questionPrompt: {
    fontFamily: theme.font.display,
    fontSize: 19,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  questionPromptCompact: {
    fontSize: 16.5
  },
  pizzaCenter: {
    alignItems: "center"
  },
  optionsGrid: {
    gap: theme.space.md
  },
  optionsGridWide: {
    flexDirection: "row",
    gap: theme.space.md
  },
  optionCol: {
    flex: 1
  },
  endCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.lg,
    padding: theme.space.xxl,
    borderRadius: 24,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5
  },
  endCardOver: {
    borderColor: theme.color.error
  },
  endTitle: {
    fontFamily: theme.font.display,
    fontSize: 26,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  finalScore: {
    fontFamily: theme.font.display,
    fontSize: 24,
    color: theme.color.magicInk
  },
  endSub: {
    fontFamily: theme.font.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  endBtnWrap: {
    width: "100%",
    maxWidth: 280
  }
});

export default ArcadeScreen;
