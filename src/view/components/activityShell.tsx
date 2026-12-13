import { FlatList, Image, StyleSheet, Text, View, useWindowDimensions, type ImageSourcePropType } from "react-native";
import type { QuizChallenge } from "@/model/entities/game";
import type { HatId, ToppingId } from "@/model/entities/progress";
import { ActionButton } from "@/view/components/actionButton";
import { ActivityVisual, type ActivityVisualKind } from "@/view/components/activityVisual";
import { ChoiceList } from "@/view/components/choiceList";
import { Feedback } from "@/view/components/feedback";
import { MatchHeader } from "@/view/components/matchHeader";
import { GameSurface, Screen, type ExitConfirmation, type MatchExit } from "@/view/components/screen";
import { StageHeader, VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";

type ActivityShellProps = {
  screenTitle: string;
  banner?: { source: ImageSourcePropType; aspectRatio: number; floorPosition: number };
  exitConfirmation?: ExitConfirmation;
  stageExit?: MatchExit;
  instantFeedback?: boolean;
  busy?: boolean;
  visual: ActivityVisualKind;
  coins: number;
  streak: number;
  equippedTopping: ToppingId;
  equippedHat: HatId;
  chefName: string;
  activeRoute: string;
  challenge: QuizChallenge;
  roundIndex: number;
  totalRounds: number;
  answer: string | null;
  wrongAttempts: string[];
  feedback: { correct: boolean; message: string; xp?: number } | null;
  completed: boolean;
  earnedStars: number;
  onNavigate: (route: string) => void;
  onBackToMap: () => void;
  onSelectAnswer: (option: string) => void;
  onSubmit: () => void;
  onNextRound: () => void;
  onRestart: () => void;
};

export const ActivityShell = ({
  screenTitle,
  banner,
  exitConfirmation,
  stageExit,
  instantFeedback = false,
  busy = false,
  visual,
  coins,
  streak,
  equippedTopping,
  equippedHat,
  chefName,
  activeRoute,
  challenge,
  roundIndex,
  totalRounds,
  answer,
  wrongAttempts,
  feedback,
  completed,
  earnedStars,
  onNavigate,
  onBackToMap,
  onSelectAnswer,
  onSubmit,
  onNextRound,
  onRestart
}: ActivityShellProps) => {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 480 || height < 740;
  const illustratedBanner = exitConfirmation && !completed ? banner : undefined;
  const bannerHeight = Math.min(Math.max(width / 3, theme.pizza.size), height / 2);
  const artworkHeight = illustratedBanner ? Math.max(bannerHeight, width / illustratedBanner.aspectRatio) : bannerHeight;
  const floorInset = illustratedBanner ? artworkHeight * (1 - illustratedBanner.floorPosition) : 0;
  const illustrated = Boolean(illustratedBanner);
  const progress = { roundIndex, totalRounds, streak };
  const matchExit = exitConfirmation ? {
    active: !completed,
    exitConfirmation,
    onExit: onBackToMap
  } : undefined;

  const roundAction = feedback?.correct || instantFeedback ? (
    <ActionButton
      label={roundIndex + 1 < totalRounds ? "Próximo desafio" : "Pegar estrelas!"}
      variant="success"
      style={illustrated ? styles.illustratedAction : undefined}
      size={isCompact ? "sm" : "md"}
      onPress={onNextRound}
      disabled={busy || !feedback?.correct}
    />
  ) : (
    <ActionButton
      label="Conferir resposta"
      variant="primary"
      style={illustrated ? styles.illustratedAction : undefined}
      size={isCompact ? "sm" : "md"}
      onPress={onSubmit}
      disabled={busy || answer === null}
    />
  );

  const roundPanel = !completed && (
    <GameSurface style={[styles.card, isCompact && styles.cardCompact, illustrated && styles.illustratedCard]}>
      <View style={styles.promptTexts}>
        <Text style={[styles.promptTitle, isCompact && styles.promptTitleCompact, illustrated && styles.centeredText]}>
          {illustrated ? "Qual fração é equivalente à da pizza abaixo?" : challenge.prompt}
        </Text>
        <Text style={[styles.promptSub, isCompact && styles.promptSubCompact, illustrated && styles.centeredText]} numberOfLines={illustrated ? undefined : 2}>
          {illustrated ? "Escolha uma opção." : challenge.instruction}
        </Text>
      </View>

      <ActivityVisual
        kind={visual}
        challenge={challenge}
        topping={equippedTopping}
        ovenTray={illustrated}
        answeredCorrectly={Boolean(feedback?.correct)}
      />

      <ChoiceList
        options={challenge.options}
        showNumbers={visual !== "decimal"}
        selected={answer}
        wrongAttempts={wrongAttempts}
        correct={instantFeedback && Boolean(feedback?.correct)}
        disabled={busy || (instantFeedback && Boolean(feedback?.correct))}
        onSelect={onSelectAnswer}
        fractionOptions={challenge.fractionOptions}
        stackedFractions={illustrated}
        topping={equippedTopping}
      />

      {feedback && (
        <Feedback
          correct={feedback.correct}
          message={feedback.message}
          xp={feedback.xp}
          hat={equippedHat}
        />
      )}

      {!illustrated && roundAction}
    </GameSurface>
  );

  return (
    <Screen
      title={screenTitle}
      headerless={Boolean(illustratedBanner) || (!exitConfirmation && visual !== "operations")}
      fullWidthContent={Boolean(illustratedBanner)}
      ovenBackdrop={illustrated}
      match={!illustratedBanner && matchExit ? { ...matchExit, progress } : undefined}
      matchExit={illustratedBanner ? matchExit : stageExit}
      navigation={visual === "operations"}
      coins={coins}
      equippedTopping={equippedTopping}
      activeRoute={activeRoute}
      onNavigate={onNavigate}
    >
      {!exitConfirmation && <StageHeader
        title={screenTitle}
        roundIndex={roundIndex}
        totalRounds={totalRounds}
        streak={streak}
        onBackToMap={stageExit?.active ? stageExit.exitConfirmation.handleRequestExit : onBackToMap}
      />}

      {completed ? (
        <VictoryCard
          worldTitle={screenTitle}
          stars={earnedStars}
          chefName={chefName}
          hat={equippedHat}
          onReplay={onRestart}
          onMap={onBackToMap}
        />
      ) : illustratedBanner && exitConfirmation ? (
        <View style={styles.gameLayout}>
          <FlatList
            style={styles.scrollArea}
            data={[]}
            renderItem={() => null}
            contentContainerStyle={styles.list}
            ListHeaderComponentStyle={styles.listHeader}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <View style={[styles.banner, { minHeight: bannerHeight }]}>
                  <Image
                    source={illustratedBanner.source}
                    style={[styles.artwork, { height: artworkHeight }]}
                    resizeMode="cover"
                    accessible={false}
                  />
                  <Text accessibilityRole="header" style={styles.bannerTitle}>{screenTitle}</Text>
                </View>
                <View style={[styles.frame, styles.growingFrame, { marginTop: theme.space.md - floorInset }]}>
                  <MatchHeader title={screenTitle} embedded progress={progress} onBack={exitConfirmation.handleRequestExit} />
                  {roundPanel}
                </View>
              </View>
            }
          />
          <View style={styles.frame}>
            <View style={styles.cardFooter}>{roundAction}</View>
          </View>
        </View>
      ) : (
        roundPanel
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  gameLayout: { flex: 1 },
  scrollArea: { flex: 1 },
  list: { flexGrow: 1 },
  listHeader: { flexGrow: 1 },
  banner: {
    alignItems: "center",
    overflow: "hidden",
    padding: theme.space.md
  },
  artwork: {
    position: "absolute",
    bottom: theme.space.none,
    left: theme.space.none,
    width: "100%"
  },
  bannerTitle: {
    ...theme.type.screenTitle,
    color: theme.color.woodEdge,
    backgroundColor: theme.color.goldSoft,
    borderRadius: theme.shape.lg,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xs,
    textAlign: "center"
  },
  frame: {
    alignSelf: "center",
    width: "100%",
    maxWidth: theme.pizza.size * 5,
    paddingHorizontal: theme.space.md
  },
  growingFrame: { flexGrow: 1 },
  illustratedCard: {
    flexBasis: "auto",
    flexShrink: 0,
    backgroundColor: theme.color.surfaceLow,
    borderRadius: theme.space.none,
    borderBottomWidth: theme.space.none
  },
  cardFooter: {
    backgroundColor: theme.color.surfaceLow,
    borderColor: theme.color.outlineVariant,
    borderWidth: theme.space.xxs,
    borderTopWidth: theme.space.none,
    borderBottomWidth: theme.space.xs,
    borderBottomLeftRadius: theme.shape.xl,
    borderBottomRightRadius: theme.shape.xl,
    paddingHorizontal: theme.space.md,
    paddingBottom: theme.space.md,
    paddingTop: theme.space.sm
  },
  centeredText: { textAlign: "center" },
  illustratedAction: { borderRadius: theme.shape.full, minHeight: theme.touchTarget },
  card: {
    flex: 1,
    padding: theme.space.lg,
    borderRadius: 22,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.outlineVariant,
    justifyContent: "space-between",
    gap: theme.space.md
  },
  cardCompact: {
    padding: theme.space.mdPlus,
    borderRadius: 18,
    gap: theme.space.xsPlus
  },
  promptTexts: {
    gap: theme.space.xxs
  },
  promptTitle: {
    fontFamily: theme.font.display,
    fontSize: 18,
    lineHeight: 23,
    color: theme.color.onSurface
  },
  promptTitleCompact: {
    fontSize: 15.5,
    lineHeight: 20
  },
  promptSub: {
    fontFamily: theme.font.body,
    fontSize: 13,
    lineHeight: 18,
    color: theme.color.onSurfaceMuted
  },
  promptSubCompact: {
    fontSize: 11.5,
    lineHeight: 15
  }
});
