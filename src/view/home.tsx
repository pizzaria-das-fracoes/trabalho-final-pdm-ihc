import { FlatList, Image, ImageBackground, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { GameWorld } from "@/model/entities/game";
import { MinigameArtwork } from "@/view/components/minigameArtwork";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useHomeViewModel } from "@/viewmodel/useHomeViewModel";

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
    const isFrontier = world.id === state.nextWorld.id;
    const artSize = columns >= 4 ? 104 : columns === 3 ? 88 : width < 360 ? 72 : 84;

    return (
      <Pressable
        onPress={() => actions.handleNavigate(world.route)}
        accessibilityRole="button"
        accessibilityLabel={`Jogar ${world.title}, ${stars} de 3 estrelas`}
        accessibilityHint="Abre esta atividade"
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
          {isFrontier && (
            <Text style={styles.startBadge}>
              {stars === 0 ? "COMECE AQUI" : "CONTINUE"}
            </Text>
          )}
        </View>
      </Pressable>
    );
  };

  const header = (
    <View style={styles.page}>
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      <ImageBackground source={require("../../assets/v3/pizzaria-perfil.png")} resizeMode="cover" style={[styles.welcomeScene, isWide && styles.welcomeSceneWide]}>
        <View style={styles.sceneArt}>
          <View style={styles.sceneMascot}>
            <PizzaAvatar
              size={isWide ? 52 : 42}
              hat={state.profile.equippedHat}
              mood="happy"
              animated={!state.profile.reducedMotion}
              reducedMotion={state.profile.reducedMotion}
            />
          </View>
        </View>
        <View style={styles.welcomeCopy}>
          <Text style={styles.helloTitle}>Olá, {state.profile.chefName}!</Text>
          <Text style={styles.welcomeSubtitle}>A cozinha está aberta.</Text>
          <Text style={styles.welcomeHint}>Escolha uma estação e prepare a próxima fornada.</Text>
        </View>
      </ImageBackground>

      <View style={styles.trailHeader}>
        <Text style={styles.trailTitle}>Escolha sua aventura</Text>
        {state.loading && <Text style={styles.loadingText}>Carregando...</Text>}
      </View>
    </View>
  );

  return (
    <Screen appExitConfirmation={{ ...exitState, ...exitActions }}
      title="Mapa da Aventura"
      fullScreenPattern
      navigation
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      <FlatList
        key={`home-${columns}`}
        data={state.worlds}
        renderItem={renderWorld}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        ListHeaderComponent={header}
        columnWrapperStyle={columns > 1 ? styles.worldRow : undefined}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    gap: theme.space.xl
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  welcomeScene: {
    minHeight: 140,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surfaceLow,
    borderBottomWidth: 5,
    borderBottomColor: theme.color.woodDark,
    overflow: "hidden"
  },
  welcomeSceneWide: {
    minHeight: 168,
    justifyContent: "center",
    gap: theme.space.xl,
    paddingHorizontal: theme.space.xl
  },
  sceneArt: {
    width: 124,
    height: 128,
    alignItems: "center",
    justifyContent: "center",
    position: "relative"
  },
  sceneMascot: {
    position: "absolute",
    bottom: theme.space.xs,
    right: theme.space.xs
  },
  welcomeCopy: {
    flex: 1,
    backgroundColor: theme.color.surfaceLow,
    borderRadius: theme.shape.md,
    padding: theme.space.sm,
    gap: theme.space.xs
  },
  helloTitle: {
    ...theme.type.sectionTitle,
    color: theme.color.onSurface
  },
  welcomeSubtitle: {
    fontFamily: theme.font.displaySemi,
    fontSize: 15,
    color: theme.color.actionEdge
  },
  welcomeHint: {
    fontFamily: theme.font.body,
    fontSize: 13,
    lineHeight: 18,
    color: theme.color.onSurfaceMuted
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
  trailHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  trailTitle: {
    ...theme.type.sectionTitle,
    color: theme.color.onSurface
  },
  loadingText: {
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
  },
  listContent: {
    gap: theme.space.base,
    paddingBottom: theme.space.xl
  },
  worldRow: {
    flex: 1,
    gap: theme.space.base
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