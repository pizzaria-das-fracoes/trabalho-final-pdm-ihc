import type { ReactNode } from "react";
import { FlatList, Image, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { GameWorld } from "@/model/entities/game";
import { MinigameArtwork } from "@/view/components/minigameArtwork";
import { FatinhoBubble } from "@/view/components/pizzaAvatar";
import { GameSurface, Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useHomeViewModel } from "@/viewmodel/useHomeViewModel";

const mapMaxWidth = 1080;

const stationImages = [
  require("../../assets/stations/1.png"),
  require("../../assets/stations/2.png"),
  require("../../assets/stations/3.png"),
  require("../../assets/stations/5.png"),
  require("../../assets/stations/6.png")
];

const tileSurfaces = [
  theme.color.surface,
  theme.color.goldSoft,
  theme.color.magicSoft,
  theme.color.successSoft,
  theme.color.accentWarmBg
];

const tileEdges = [
  theme.color.actionEdge,
  theme.color.goldEdge,
  theme.color.magicEdge,
  theme.color.successEdge,
  theme.color.woodDark
];

const HomeScreen = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 720;
  const columns = width >= 920 ? 4 : width >= 560 ? 3 : 2;
  const [exitState, exitActions] = useBackGuardViewModel(true);
  const [state, actions] = useHomeViewModel();

  const renderWorld = ({ item: world }: { item: GameWorld }) => {
    const stars = state.profile.worldStars[world.id] ?? 0;
    const isMastered = stars >= 3;
    const isFrontier = world.id === state.nextWorld?.id;
    const artSize = columns >= 4 ? 104 : columns === 3 ? 88 : width < 360 ? 72 : 84;

    return (
      <Pressable
        onPress={() => actions.handleNavigate(world.route)}
        disabled={state.loading}
        accessibilityRole="button"
        accessibilityLabel={isMastered ? `Jogar novamente ${world.title}, pontuação máxima, 3 de 3 estrelas` : `Jogar ${world.title}, ${stars} de 3 estrelas`}
        accessibilityHint={isMastered ? "Permite praticar novamente" : "Abre esta atividade"}
        style={({ pressed }) => [
          styles.worldCard,
          {
            backgroundColor: tileSurfaces[world.order % tileSurfaces.length],
            borderBottomColor: tileEdges[world.order % tileEdges.length]
          },
          isFrontier && styles.frontierCard,
          pressed && styles.cardPressed
        ]}
      >
        <View style={styles.worldArt}>
          {world.id === "memory" || world.id === "monster" || world.id === "kitchen" || world.id === "boss" || world.id === "sequence" ? (
            <MinigameArtwork kind={world.id} size={artSize} />
          ) : (
            <Image
              source={stationImages[({ pizza: 0, compare: 1, equivalent: 2, decimal: 3, quantity: 4 } as Partial<Record<GameWorld["id"], number>>)[world.id] ?? 0]}
              style={{ width: artSize, height: artSize }}
              resizeMode="contain"
              accessible={false}
            />
          )}
        </View>
        <Text style={styles.stationTitle}>{world.title}</Text>

        <View style={styles.worldFooter}>
          {stars > 0 && (
            <View style={styles.starCount} accessibilityLabel={`${stars} de 3 estrelas conquistadas`}>
              <Svg
                width={16}
                height={16}
                viewBox="0 0 24 24"
                accessible={Platform.OS === "web" ? undefined : false}
              >
                <Path
                  fill={theme.color.gold}
                  stroke={theme.color.goldInk}
                  strokeWidth={1.3}
                  d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"
                />
              </Svg>
              <Text style={styles.starCountText}>{stars}/3</Text>
            </View>
          )}
          {isMastered && <Text style={styles.startBadge}>NOTA MÁXIMA</Text>}
          {isFrontier && (
            <Text style={styles.startBadge}>
              {stars === 0 ? "COMECE AQUI" : "CONTINUE"}
            </Text>
          )}
        </View>
      </Pressable>
    );
  };

  const renderHeader = (screenHeader: ReactNode) => (
    <View>
      <View pointerEvents="none" style={styles.welcomeBackdrop}>
        <Image
          source={require("../../assets/mapa-pizzaria.jpeg")}
          resizeMode="cover"
          accessible={false}
          style={[StyleSheet.absoluteFill, styles.welcomeImage]}
        />
      </View>
      <View
        style={[styles.welcomeStage, { minHeight: Math.min(width, mapMaxWidth) / (isWide ? 3.6 : 2.25) }]}
      >
        <View style={[styles.welcomeDialogue, isWide && styles.welcomeDialogueWide]}>
          <FatinhoBubble
            scene
            hat={state.profile.equippedHat}
            speaker={`Olá, ${state.profile.chefName}!`}
            subtitle="A cozinha está aberta."
            message="Escolha uma estação e prepare a próxima fornada."
            reducedMotion={state.profile.reducedMotion}
          />
        </View>
      </View>

      {screenHeader}
      <GameSurface style={styles.trailHeading}>
        <View pointerEvents="none" aria-hidden style={styles.trailOutline} />
        {state.error && <Text style={styles.errorText}>{state.error}</Text>}
        <Text accessibilityRole="header" style={styles.trailTitle}>Escolha sua aventura</Text>
        {state.loading && <Text style={styles.loadingText}>Carregando...</Text>}
      </GameSurface>
    </View>
  );

  return (
    <Screen appExitConfirmation={{ ...exitState, ...exitActions }}
      balanceOnly
      fullScreenPattern
      fullWidthContent
      navigation
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
      renderWithHeader={(screenHeader) => (
        <GameSurface style={styles.listBackdrop}>
          <FlatList
            key={`home-${columns}`}
            data={state.worlds}
            renderItem={renderWorld}
            keyExtractor={(item) => item.id}
            numColumns={columns}
            ListHeaderComponent={renderHeader(screenHeader)}
            columnWrapperStyle={columns > 1 ? styles.worldRow : undefined}
            style={styles.mapList}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </GameSurface>
      )}
    />
  );
};

const styles = StyleSheet.create({
  mapList: {
    width: "100%",
    maxWidth: mapMaxWidth,
    alignSelf: "center"
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  listBackdrop: {
    flex: 1,
    backgroundColor: theme.color.canvas
  },
  welcomeBackdrop: {
    ...StyleSheet.absoluteFill,
    bottom: theme.space.xxxxl
  },
  welcomeStage: {
    zIndex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.touchTarget,
    paddingBottom: theme.space.xxxxl
  },
  welcomeDialogue: {
    width: "100%"
  },
  welcomeImage: {
    width: "100%",
    height: "100%"
  },
  welcomeDialogueWide: {
    width: "58%",
    alignSelf: "center"
  },
  startBadge: {
    color: theme.color.onAction,
    backgroundColor: theme.color.actionEdge,
    borderRadius: theme.shape.full,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    fontFamily: theme.font.displaySemi,
    fontSize: 10
  },
  stationTitle: {
    fontFamily: theme.font.displaySemi,
    fontSize: 15,
    lineHeight: 20,
    textAlign: "center",
    color: theme.color.onSurface
  },
  worldArt: {
    minHeight: 84,
    alignItems: "center",
    justifyContent: "center"
  },
  worldFooter: {
    minHeight: 24,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.xs
  },
  starCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  starCountText: {
    fontFamily: theme.font.displaySemi,
    fontSize: 12,
    color: theme.color.goldInk
  },
  cardPressed: {
    transform: [{ translateY: 2 }]
  },
  trailHeading: {
    marginTop: -theme.space.lg,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    backgroundColor: theme.color.surfaceLow,
    alignItems: "center",
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xl,
    gap: theme.space.xs
  },
  trailOutline: {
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
  trailTitle: {
    ...theme.type.sectionTitle,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  loadingText: {
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
  },
  listContent: {
    paddingBottom: theme.space.xl
  },
  worldRow: {
    flex: 1,
    gap: theme.space.base,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.base
  },
  worldCard: {
    alignItems: "center",
    flex: 1,
    minHeight: 146,
    paddingHorizontal: theme.space.md,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xs,
    borderRadius: theme.shape.lg,
    borderBottomWidth: 4,
    justifyContent: "space-between",
    gap: theme.space.xs
  },
  frontierCard: {
    borderTopWidth: 3,
    borderTopColor: theme.color.action
  }
});

export default HomeScreen;
