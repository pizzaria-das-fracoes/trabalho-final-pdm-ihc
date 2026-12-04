import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { ChipButton } from "@/view/components/chipButton";
import { MemoryCardView } from "@/view/components/memoryCardView";
import { MemoryDifficultyArtwork } from "@/view/components/minigameArtwork";
import { FatinhoBubble } from "@/view/components/pizzaAvatar";
import { GameSurface, Screen } from "@/view/components/screen";
import { VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useMemoryViewModel } from "@/viewmodel/useMemoryViewModel";

const MemoryScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel();
  const { width, height } = useWindowDimensions();
  const isWide = width >= 620;
  const [state, actions] = useMemoryViewModel();
  const totalPairs = Math.floor(state.cards.length / 2);
  const totalCards = state.cards.length || 1;
  const cols = totalCards <= 6 ? 3 : 4;
  const rows = Math.ceil(totalCards / cols);
  const availableWidth = Math.min(width - theme.space.lg * 2, 420);
  const widthBased = Math.floor((availableWidth - (cols - 1) * theme.space.sm) / cols);
  const heightBased = Math.floor((height - 360 - (rows - 1) * theme.space.sm) / rows);
  const cardSize = Math.max(48, Math.min(120, widthBased, heightBased));
  const activeDiffMeta =
    state.difficulties.find((d) => d.id === state.difficulty) ?? state.difficulties[0];

  return (
    <Screen
      title="Memória das Fatias"
      match={{
        active: state.hasStarted && !state.completed,
        exitConfirmation: { ...exitState, ...exitActions },
        onExit: actions.handleBackToMap,
        showBalance: true,
        progress: {
          roundIndex: state.hasStarted
            ? Math.min(Math.max(0, totalPairs - 1), state.matchedPairIds.length)
            : 0,
          totalRounds: Math.max(1, totalPairs),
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
          worldTitle="Memória das Fatias"
          stars={state.earnedStars}
          chefName={state.profile.chefName}
          hat={state.profile.equippedHat}
          onReplay={actions.handleRestart}
          onMap={actions.handleBackToMap}
        />
      ) : !state.hasStarted ? (
        <View style={styles.page}>
          <FatinhoBubble
            hat={state.profile.equippedHat}
            mood="happy"
            message="Escolha um nível de cartas para descobrir pares de pizzas e frações equivalentes!"
            animated={!state.profile.reducedMotion}
            reducedMotion={state.profile.reducedMotion}
          />

          <Text style={styles.lobbyHeading}>Escolha o nível!</Text>

          <View style={[styles.lobbyGrid, isWide && styles.lobbyGridWide]}>
            {state.difficulties.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => actions.handleStartDifficulty(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`Jogar nível ${item.title}: ${item.subtitle}`}
                style={({ pressed }) => [
                  styles.levelCard,
                  isWide && styles.levelCardWide,
                  pressed && styles.levelCardPressed
                ]}
              >
                <MemoryDifficultyArtwork difficulty={item.id} size={62} />
                <View style={styles.levelTexts}>
                  <Text style={styles.levelTitle}>{item.title}</Text>
                  <Text style={styles.levelSub}>{item.subtitle}</Text>
                </View>
                <View style={styles.playPill}>
                  <Text style={styles.playPillText}>Jogar</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      ) : (
        <View style={styles.page}>
          <GameSurface style={styles.statsRow}>
            <View style={styles.statsInfo}>
              <Text style={styles.statsLevel}>{activeDiffMeta.title}</Text>
              <Text style={styles.statsText}>Pares: {state.matchedPairIds.length}/{totalPairs}</Text>
              <Text style={styles.statsText}>Jogadas: {state.moves}</Text>
            </View>
            <View style={styles.statsActions}>
              <ChipButton
                label="Níveis"
                variant="neutral"
                accessibilityLabel="Trocar nível da memória"
                onPress={actions.handleBackToDifficulties}
                style={styles.diffChip}
              />
              <ChipButton
                label="Embaralhar"
                variant="magic"
                accessibilityLabel="Embaralhar cartas"
                onPress={actions.handleRequestRestart}
                style={styles.diffChip}
              />
            </View>
          </GameSurface>

          {state.confirmResetTarget !== null && (
            <View style={styles.confirmBox}>
              <Text style={styles.confirmText}>
                {state.confirmResetTarget === "levels"
                  ? "Voltar aos níveis? Esta partida será reiniciada."
                  : "Embaralhar cartas agora? Esta partida será reiniciada."}
              </Text>
              <View style={styles.confirmBtns}>
                <View style={styles.confirmHalf}>
                  <ActionButton
                    label="Continuar jogando"
                    variant="outline"
                    size="sm"
                    onPress={actions.handleCancelReset}
                  />
                </View>
                <View style={styles.confirmHalf}>
                  <ActionButton
                    label={state.confirmResetTarget === "levels" ? "Trocar nível" : "Reiniciar"}
                    variant="primary"
                    size="sm"
                    onPress={actions.handleConfirmReset}
                  />
                </View>
              </View>
            </View>
          )}

          <FatinhoBubble
            hat={state.profile.equippedHat}
            mood={state.fatinhoMood}
            message={state.feedbackText}
            animated={!state.profile.reducedMotion}
            reducedMotion={state.profile.reducedMotion}
          />

          <FlatList
            key={`mem-${cols}-${state.cards.length}`}
            style={styles.gridList}
            data={state.cards}
            keyExtractor={(card) => card.id}
            numColumns={cols}
            columnWrapperStyle={cols > 1 ? styles.gridRow : undefined}
            contentContainerStyle={styles.grid}
            scrollEnabled={height < 740}
            renderItem={({ item: card, index: idx }) => {
              const faceUp = state.flippedIndices.includes(idx);
              const matched = state.matchedPairIds.includes(card.pairId);
              return (
                <View style={[styles.cardSlot, { width: cardSize, height: cardSize }]}>
                  <MemoryCardView
                    card={card}
                    faceUp={faceUp}
                    matched={matched}
                    topping={state.profile.equippedTopping}
                    size={cardSize}
                    disabled={state.locked}
                    onPress={() => actions.handleFlipCard(idx)}
                  />
                </View>
              );
            }}
          />
        </View>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    gap: theme.space.md
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  lobbyHeading: {
    fontFamily: theme.font.display,
    fontSize: 20,
    color: theme.color.onSurface
  },
  lobbyGrid: {
    gap: theme.space.md
  },
  lobbyGridWide: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  levelCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    minHeight: 86,
    padding: theme.space.md,
    borderRadius: theme.shape.xl,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.outlineVariant
  },
  levelCardWide: {
    flex: 1,
    minWidth: 270
  },
  levelCardPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  levelTexts: {
    flex: 1,
    gap: theme.space.hair
  },
  levelTitle: {
    fontFamily: theme.font.display,
    fontSize: 18,
    color: theme.color.onSurface
  },
  levelSub: {
    fontFamily: theme.font.body,
    fontSize: 13,
    color: theme.color.onSurfaceMuted
  },
  playPill: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.action
  },
  playPillText: {
    fontFamily: theme.font.display,
    fontSize: 13,
    color: theme.color.onAction
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.sm,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderColor: theme.color.outlineVariant
  },
  statsInfo: {
    gap: theme.space.hair
  },
  statsLevel: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.magicInk
  },
  statsText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 13,
    color: theme.color.onSurface
  },
  statsActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  diffChip: {
    minHeight: 40,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs
  },
  confirmBox: {
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 2,
    borderColor: theme.color.gold,
    gap: theme.space.sm
  },
  confirmText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 13.5,
    color: theme.color.goldInk
  },
  confirmBtns: {
    flexDirection: "row",
    gap: theme.space.sm
  },
  confirmHalf: {
    flex: 1
  },
  grid: {
    alignItems: "center",
    gap: theme.space.sm,
    paddingVertical: theme.space.xs
  },
  gridList: {
    flex: 1
  },
  gridRow: {
    justifyContent: "center",
    gap: theme.space.sm
  },
  cardSlot: {
    flexShrink: 0
  }
});

export default MemoryScreen;
