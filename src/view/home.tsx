import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Path } from "react-native-svg";
import type { GameWorld } from "@/model/entities/game";
import { MinigameArtwork } from "@/view/components/minigameArtwork";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useHomeViewModel } from "@/viewmodel/useHomeViewModel";

const stationImages = [
  require("../../assets/stations/1.png"),
  require("../../assets/stations/2.png"),
  require("../../assets/stations/3.png"),
  require("../../assets/stations/5.png"),
  require("../../assets/stations/6.png")
];

const HomeScreen = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 720;
  const columns = width >= 920 ? 4 : width >= 560 ? 3 : 2;
  const [state, actions] = useHomeViewModel();

  const renderWorld = ({ item: world }: { item: GameWorld }) => {
    const stars = state.profile.worldStars[world.id] ?? 0;
    const isFrontier = world.id === state.nextWorld.id;

    return (
      <Pressable
        onPress={() => actions.handleNavigate(world.route)}
        accessibilityRole="button"
        accessibilityLabel={`Jogar ${world.title}`}
        style={({ pressed }) => [
          styles.worldCard,
          { borderColor: isFrontier ? theme.color.action : theme.color.outlineVariant },
          pressed && styles.cardPressed
        ]}
      >
        {isFrontier && <Text style={styles.startBadge}>{stars === 0 ? "Comece aqui" : "Continue aqui"}</Text>}
        {world.id === "memory" || world.id === "monster" || world.id === "kitchen" || world.id === "boss" || world.id === "sequence" ? (
          <MinigameArtwork kind={world.id} size={100} />
        ) : (
          <Image source={stationImages[({ pizza: 0, compare: 1, equivalent: 2, decimal: 3, quantity: 4 } as Partial<Record<GameWorld["id"], number>>)[world.id] ?? 0]} style={styles.stationImage} resizeMode="contain" />
        )}
        <Text style={styles.stationTitle}>{world.title}</Text>

        <View style={styles.starsRow} accessibilityLabel={`${stars} de 3 estrelas`}>
          {[1, 2, 3].map((n) => (
            <Svg key={n} width={13} height={13} viewBox="0 0 24 24">
              <Path
                fill={n <= stars ? theme.color.gold : theme.color.surfaceHigh}
                stroke={theme.color.onSurface}
                strokeWidth={1.3}
                d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"
              />
            </Svg>
          ))}
        </View>
      </Pressable>
    );
  };

  const header = (
    <View style={styles.page}>
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      <View style={[styles.heroCard, isWide && styles.heroCardWide]}>
        <View style={styles.heroLeft}>
          <PizzaAvatar size={isWide ? 66 : 52} hat={state.profile.equippedHat} mood="happy" animated />
          <View style={styles.heroInfo}>
            <Text style={styles.titleMeta} numberOfLines={1}>
              {state.activeTitle}
            </Text>

            <View style={styles.metaChips}>
              <View style={styles.metaChip}>
                <Text style={styles.metaChipText}>Nível {state.level}</Text>
              </View>
              <View style={styles.metaChip}>
                <Svg width={12} height={12} viewBox="0 0 24 24">
                  <Path fill={theme.color.gold} d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z" />
                </Svg>
                <Text style={styles.metaChipText}>{state.totalStars}/{state.maxStars}</Text>
              </View>
            </View>

            <Text style={styles.helloTitle} numberOfLines={1}>
              Olá, {state.profile.chefName}!
            </Text>

            <View style={styles.xpInlineRow}>
              <View style={styles.xpTrack} accessibilityLabel="XP do nível">
                <View style={[styles.xpFill, { width: `${Math.min(100, state.currentXp)}%` }]} />
              </View>
              <Text style={styles.xpLabel}>{state.currentXp}/100 XP</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.trailHeader}>
        <Text style={styles.trailTitle}>Estações da Pizzaria</Text>
        {state.loading && <Text style={styles.loadingText}>Carregando...</Text>}
      </View>
    </View>
  );

  return (
    <Screen
      title="Mapa da Aventura"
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
  startBadge: {
    position: "absolute",
    top: -theme.space.base,
    alignSelf: "center",
    color: theme.color.onAction,
    backgroundColor: theme.color.actionEdge,
    borderRadius: theme.shape.full,
    paddingHorizontal: theme.space.base,
    fontFamily: theme.font.display,
    fontSize: 12
  },
  stationImage: { width: 100, height: 100, maxWidth: "100%" },
  stationTitle: { fontFamily: theme.font.display, fontSize: 15, textAlign: "center", color: theme.color.onSurface },

  page: {
    gap: theme.space.lg
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  heroCard: {
    padding: theme.space.base,
    borderRadius: 18,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: theme.color.outlineVariant,
    gap: theme.space.md
  },
  heroCardWide: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: theme.space.lg
  },
  heroLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.base,
    flex: 1
  },
  heroInfo: {
    flex: 1,
    gap: theme.space.tiny
  },
  titleMeta: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11,
    color: theme.color.magicInk
  },
  metaChips: {
    flexDirection: "row",
    gap: theme.space.sm
  },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surfaceLow
  },
  metaChipText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted
  },
  helloTitle: {
    fontFamily: theme.font.display,
    fontSize: 19,
    color: theme.color.onSurface
  },
  xpInlineRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    marginTop: 1
  },
  xpTrack: {
    flex: 1,
    maxWidth: 220,
    height: 9,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surfaceMid,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    overflow: "hidden"
  },
  xpFill: {
    height: "100%",
    backgroundColor: theme.color.success
  },
  xpLabel: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11,
    color: theme.color.onSurfaceMuted
  },
  cardPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  trailHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  trailTitle: {
    fontFamily: theme.font.display,
    fontSize: 17,
    color: theme.color.onSurface
  },
  loadingText: {
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
  },
  listContent: {
    gap: theme.space.base,
    paddingBottom: theme.space.lg
  },
  worldRow: {
    flex: 1,
    gap: theme.space.base
  },
  worldCard: {
    overflow: "visible",
    alignItems: "center",
    marginTop: theme.space.sm,
    flex: 1,
    padding: theme.space.lg,
    borderRadius: 16,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    justifyContent: "space-between",
    gap: theme.space.sm
  },
  starsRow: {
    flexDirection: "row",
    gap: theme.space.hair
  }
});

export default HomeScreen;