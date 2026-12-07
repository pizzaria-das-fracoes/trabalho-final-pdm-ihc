import { FlatList, Image, ImageBackground, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { ActionButton } from "@/view/components/actionButton";
import { Pizza } from "@/view/components/pizza";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { SegmentedTabs } from "@/view/components/segmentedTabs";
import { rarityColors, theme } from "@/view/theme";
import { useProgressViewModel } from "@/viewmodel/useProgressViewModel";
import { useShopViewModel } from "@/viewmodel/useShopViewModel";

const achievementArt: Record<string, number> = {
  "first-slice": require("../../assets/achievements/medalha-01.png"),
  "combo-3": require("../../assets/achievements/medalha-02.png"),
  "combo-7": require("../../assets/achievements/medalha-03.png"),
  "star-collector": require("../../assets/achievements/medalha-26.png"),
  "fashion-chef": require("../../assets/achievements/medalha-18.png"),
  "arcade-hero": require("../../assets/achievements/medalha-07.png"),
  "correct-10": require("../../assets/achievements/medalha-05.png"),
  "correct-25": require("../../assets/achievements/medalha-06.png"),
  "correct-50": require("../../assets/achievements/medalha-25.png"),
  "correct-100": require("../../assets/achievements/medalha-13.png"),
  "correct-250": require("../../assets/achievements/medalha-20.png"),
  "streak-10": require("../../assets/achievements/medalha-09.png"),
  "streak-20": require("../../assets/achievements/medalha-08.png"),
  "streak-30": require("../../assets/achievements/medalha-23.png"),
  "xp-500": require("../../assets/achievements/medalha-11.png"),
  "xp-1500": require("../../assets/achievements/medalha-12.png"),
  "xp-3000": require("../../assets/achievements/medalha-17.png"),
  "xp-6000": require("../../assets/achievements/medalha-19.png"),
  "coins-250": require("../../assets/achievements/medalha-22.png"),
  "coins-500": require("../../assets/achievements/medalha-16.png"),
  "coins-1000": require("../../assets/achievements/medalha-04.png"),
  "arcade-250": require("../../assets/achievements/medalha-10.png"),
  "arcade-500": require("../../assets/achievements/medalha-14.png"),
  "arcade-1000": require("../../assets/achievements/medalha-15.png"),
  "items-8": require("../../assets/achievements/medalha-21.png"),
  "items-12": require("../../assets/achievements/medalha-24.png"),
};

const ProgressScreen = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 620;
  const [state, actions] = useProgressViewModel();
  const [shopState, shopActions] = useShopViewModel();
  const columns = state.tab === "achievements" ? (isWide ? 4 : 2) : isWide ? 2 : 1;

  const correctAnswers = state.loading ? "Carregando acertos…" : `${state.totalCorrect} acertos`;

  const header = (
    <View style={styles.page}>
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      <ImageBackground source={require("../../assets/v3/pizzaria-perfil.png")} resizeMode="cover" style={styles.hero}>
        <PizzaAvatar size={72} hat={state.profile.equippedHat} mood="excited" illustrated animated reducedMotion={state.profile.reducedMotion} />
        <View style={styles.heroId}>
          <Text style={styles.heroName}>{state.profile.chefName}</Text>
          <Text style={styles.heroTitle}>{state.activeTitle}</Text>
        </View>
      </ImageBackground>

      <View style={styles.classification}>
        <Text accessibilityRole="header" style={styles.heading}>Sua classificação</Text>
        <View style={styles.scoreRow}>
          <View style={[styles.scoreChip, styles.correctChip]}>
            <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
              <Circle cx={12} cy={12} r={10} fill="none" stroke={theme.color.successInk} strokeWidth={1.8} />
              <Path d="m7 12 3 3 7-7" fill="none" stroke={theme.color.successInk} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <Text style={styles.statLabel} accessibilityLabel={correctAnswers}>{correctAnswers}</Text>
          </View>
          <View style={[styles.scoreChip, styles.starsChip]}>
            <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
              <Path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill={theme.color.gold} stroke={theme.color.goldInk} strokeWidth={1.6} strokeLinejoin="round" />
            </Svg>
            <Text style={styles.statLabel}>{state.totalStars} de {state.maxStars} estrelas</Text>
          </View>
        </View>
        <View style={styles.xpLabels}>
          <View style={styles.levelLabel}>
            <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
              <Path d="M2 5a20 20 0 0 1 20 0L12 22Z" fill={theme.color.goldSoft} stroke={theme.color.actionEdge} strokeWidth={1.8} strokeLinejoin="round" />
              <Path d="M3 7a18 18 0 0 1 18 0" fill="none" stroke={theme.color.actionEdge} strokeWidth={1.6} />
              <Circle cx={9} cy={9} r={1.4} fill={theme.color.action} />
              <Circle cx={15} cy={10} r={1.4} fill={theme.color.action} />
              <Circle cx={12} cy={15} r={1.4} fill={theme.color.action} />
            </Svg>
            <Text style={styles.statLabel}>Nível {state.level}</Text>
          </View>
          <Text style={styles.statLabel}>{state.currentXp}/100 XP</Text>
          <View style={styles.levelLabel}>
            <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
              <Path d="M4 22V3m0 1c6-5 10 5 16 0v11c-6 5-10-5-16 0" fill="none" stroke={theme.color.goldEdge} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
            <Text style={styles.statLabel}>Nível {state.level + 1}</Text>
          </View>
        </View>
        <View
          style={styles.track}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Experiência"
          accessibilityValue={{ min: 0, max: 100, now: state.currentXp }}
        >
          <View style={[styles.fill, { width: `${state.currentXp}%` }]} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>Personalização</Text>
        <SegmentedTabs
          value={shopState.tab}
          onChange={shopActions.handleSelectTab}
          items={[
            { id: "hats", label: "Acessórios", activeColor: theme.color.action },
            { id: "toppings", label: "Sabores", activeColor: theme.color.success },
            { id: "titles", label: "Títulos", activeColor: theme.color.magic }
          ]}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={
            (shopState.tab === "hats"
              ? shopState.hats
              : shopState.tab === "toppings"
                ? shopState.toppings
                : shopState.titles) as readonly unknown[]
          }
          keyExtractor={(item) => (item as { id: string }).id}
          contentContainerStyle={styles.personalRow}
          renderItem={({ item }) => {
            const raw = item as unknown as {
              id: string;
              name: string;
              price: number;
              rarity: keyof typeof rarityColors;
            };
            const rarityPalette = rarityColors[raw.rarity];
            const unlocked =
              shopState.tab === "hats"
                ? shopState.profile.unlockedHats.includes(raw.id as never)
                : shopState.tab === "toppings"
                  ? shopState.profile.unlockedToppings.includes(raw.id as never)
                  : shopState.profile.unlockedTitles.includes(raw.id as never);
            const equipped =
              shopState.tab === "hats"
                ? shopState.profile.equippedHat === (raw.id as never)
                : shopState.tab === "toppings"
                  ? shopState.profile.equippedTopping === (raw.id as never)
                  : shopState.profile.equippedTitle === (raw.id as never);
            const canAfford = shopState.profile.coins >= raw.price;
            const onPress = () => {
              if (shopState.tab === "hats") shopActions.handleSelectHat(raw.id as never);
              else if (shopState.tab === "toppings") shopActions.handleSelectTopping(raw.id as never);
              else shopActions.handleSelectTitle(raw.id as never);
            };
            return (
              <Pressable
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel={raw.name}
                style={({ pressed }) => [
                  styles.personalCard,
                  { borderColor: equipped ? rarityPalette.border : theme.color.outlineVariant },
                  pressed && styles.personalCardPressed
                ]}
              >
                {shopState.tab === "toppings" ? (
                  <Pizza denominator={4} selected={[0, 1, 2, 3]} label={raw.name} size={54} showSummary={false} topping={raw.id as never} />
                ) : (
                  <PizzaAvatar size={54} hat={shopState.tab === "hats" ? (raw.id as never) : shopState.profile.equippedHat} mood="happy" />
                )}
                <Text style={styles.personalName}>{raw.name}</Text>
                <Text style={[styles.personalPrice, { color: rarityPalette.ink }]}>
                  {equipped ? "Em uso" : unlocked ? "Equipar" : `${raw.price} Q`}
                </Text>
                {!unlocked && !canAfford ? <Text style={styles.personalLock}>Sem saldo</Text> : null}
              </Pressable>
            );
          }}
        />
      </View>
      <Text style={styles.heading}>Suas conquistas</Text>
      <SegmentedTabs
        value="achievements"
        onChange={actions.handleSelectTab}
        items={[
          {
            id: "achievements",
            label: `Conquistas (${state.profile.achievements.length} de ${state.achievements.length})`,
            activeColor: theme.color.magic
          }
        ]}
      />
    </View>
  );

  const footer = (
    <View style={styles.footerRow}>
      <View style={styles.footerBtnWrap}>
        <ActionButton
          label="Como jogar?"
          variant="outline"
          size="sm"
          onPress={() => actions.handleNavigate("/?tutorial=1")}
        />
      </View>
    </View>
  );

  return (
    <Screen
      title="Perfil"
      onOpenSettings={() => actions.handleNavigate("/settings")}
      navigation
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      <FlatList
        key={`progress-${state.tab}-${columns}`}
        data={(state.tab === "achievements" ? state.achievements : state.worlds) as readonly unknown[]}
        keyExtractor={(item) => (item as { id: string }).id}
        numColumns={columns}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        columnWrapperStyle={columns > 1 ? styles.gridRow : undefined}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) =>
          state.tab === "achievements" ? (
            (() => {
              const ach = item as unknown as (typeof state.achievements)[number];
              const unlocked = state.profile.achievements.includes(ach.id);
              return (
                <View
                  style={[
                    styles.achCard,
                    unlocked ? styles.achUnlocked : styles.achLocked
                  ]}
                >
                  <Image source={achievementArt[ach.id]} resizeMode="contain" accessible={false} style={styles.achImage} />
                  <View style={styles.achTexts}>
                    <Text style={styles.achTitle}>
                      {ach.title}
                    </Text>
                    <Text style={styles.achDesc}>
                      {ach.description}
                    </Text>
                    <Text style={styles.achStatus}>{unlocked ? "Conquistada" : "Bloqueada"}</Text>
                  </View>
                </View>
              );
            })()
          ) : (
            (() => {
              const world = item as unknown as (typeof state.worlds)[number];
              const rawStars = state.profile.worldStars?.[world.id];
              const stars = typeof rawStars === "number" && rawStars >= 0 ? rawStars : 0;
              return (
                <Pressable
                  onPress={() => actions.handleNavigate(world.route)}
                  accessibilityRole="button"
                  accessibilityLabel={`Abrir ${world.title}`}
                  style={({ pressed }) => [
                    styles.worldRow,
                    isWide ? styles.cardHalf : styles.cardFull,
                    pressed && styles.worldRowPressed
                  ]}
                >
                  <Text style={styles.worldName} selectable={false}>{world.title}</Text>
                  <Text style={styles.worldStars} selectable={false}>{stars}/3 ★ →</Text>
                </Pressable>
              );
            })()
          )
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    gap: theme.space.lg
  },
  classification: {
    gap: theme.space.md,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.xl,
    borderBottomWidth: theme.space.hair,
    borderBottomColor: theme.color.outlineVariant
  },
  scoreRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.space.md
  },
  scoreChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full
  },
  correctChip: { backgroundColor: theme.color.successSoft },
  starsChip: { backgroundColor: theme.color.goldSoft },
  levelLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    padding: theme.space.base
  },
  heroId: {
    flex: 1,
    backgroundColor: theme.color.goldSoft,
    borderRadius: theme.shape.md,
    padding: theme.space.sm,
    minWidth: theme.space.none,
    gap: theme.space.hair
  },
  heroName: {
    ...theme.type.playerName,
    color: theme.color.onSurface
  },
  heroTitle: {
    ...theme.type.subtitle,
    color: theme.color.magicInk
  },
  statLabel: {
    ...theme.type.label,
    color: theme.color.onSurface
  },
  xpLabels: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.space.md
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  section: {
    padding: theme.space.lg,
    gap: theme.space.md
  },
  heading: { ...theme.type.sectionTitle, color: theme.color.onSurface },
  track: { height: theme.space.base, borderRadius: theme.shape.full, backgroundColor: theme.color.surfaceHigh, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: theme.color.action },
  grid: {
    gap: theme.space.base,
    paddingBottom: theme.space.lg
  },
  gridRow: {
    flex: 1,
    gap: theme.space.base
  },
  cardFull: {
    width: "100%"
  },
  cardHalf: {
    flex: 1
  },
  achCard: {
    alignItems: "center",
    gap: theme.space.base,
    padding: theme.space.mdPlus,
    borderRadius: 14,
    borderWidth: 2,
    flex: 1
  },
  achUnlocked: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.gold
  },
  achLocked: {
    backgroundColor: theme.color.surfaceLow,
    borderColor: theme.color.outlineVariant
  },
  achImage: { width: "100%", height: theme.touchTarget + theme.space.xl },
  achStatus: { ...theme.type.label, color: theme.color.onSurface },
  achTexts: {
    alignItems: "center",
    gap: theme.space.hair
  },
  achTitle: {
    textAlign: "center",
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.onSurface
  },
  achDesc: {
    textAlign: "center",
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
  },
  worldRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: theme.space.basePlus,
    borderRadius: 14,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: theme.color.outlineVariant,
    flex: 1
  },
  worldRowPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  worldName: {
    fontFamily: theme.font.bodyBold,
    fontSize: 14,
    color: theme.color.onSurface
  },
  worldStars: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 13,
    color: theme.color.goldInk
  },
  footerRow: {
    gap: theme.space.base,
    paddingTop: theme.space.lg
  },
  footerBtnWrap: { width: "100%" },
  personalRow: {
    gap: theme.space.base,
    paddingVertical: theme.space.xs
  },
  personalCard: {
    width: 132,
    alignItems: "center",
    gap: theme.space.sm,
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 2,
    borderBottomWidth: 4
  },
  personalCardPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  personalName: {
    fontFamily: theme.font.bodyBold,
    fontSize: 12.5,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  personalPrice: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12
  },
  personalLock: {
    fontFamily: theme.font.body,
    fontSize: 10.5,
    color: theme.color.error
  }
});

export default ProgressScreen;