import type { ReactNode } from "react";
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { ActionButton } from "@/view/components/actionButton";
import { Pizza } from "@/view/components/pizza";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { GameSurface, Screen } from "@/view/components/screen";
import { SegmentedTabs } from "@/view/components/segmentedTabs";
import { rarityColors, theme } from "@/view/theme";
import { useProgressViewModel } from "@/viewmodel/useProgressViewModel";
import { useShopViewModel, type ShopState } from "@/viewmodel/useShopViewModel";

const profileContentMaxWidth = 1080;
const personalArtworkSize = theme.touchTarget + theme.space.sm;

type PersonalItem = ShopState["hats"][number] | ShopState["toppings"][number] | ShopState["titles"][number];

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

const lockedAchievementArt: Record<string, number> = {
  "first-slice": require("../../assets/achievements/medalha-01-locked.png"),
  "combo-3": require("../../assets/achievements/medalha-02-locked.png"),
  "combo-7": require("../../assets/achievements/medalha-03-locked.png"),
  "star-collector": require("../../assets/achievements/medalha-26-locked.png"),
  "fashion-chef": require("../../assets/achievements/medalha-18-locked.png"),
  "arcade-hero": require("../../assets/achievements/medalha-07-locked.png"),
  "correct-10": require("../../assets/achievements/medalha-05-locked.png"),
  "correct-25": require("../../assets/achievements/medalha-06-locked.png"),
  "correct-50": require("../../assets/achievements/medalha-25-locked.png"),
  "correct-100": require("../../assets/achievements/medalha-13-locked.png"),
  "correct-250": require("../../assets/achievements/medalha-20-locked.png"),
  "streak-10": require("../../assets/achievements/medalha-09-locked.png"),
  "streak-20": require("../../assets/achievements/medalha-08-locked.png"),
  "streak-30": require("../../assets/achievements/medalha-23-locked.png"),
  "xp-500": require("../../assets/achievements/medalha-11-locked.png"),
  "xp-1500": require("../../assets/achievements/medalha-12-locked.png"),
  "xp-3000": require("../../assets/achievements/medalha-17-locked.png"),
  "xp-6000": require("../../assets/achievements/medalha-19-locked.png"),
  "coins-250": require("../../assets/achievements/medalha-22-locked.png"),
  "coins-500": require("../../assets/achievements/medalha-16-locked.png"),
  "coins-1000": require("../../assets/achievements/medalha-04-locked.png"),
  "arcade-250": require("../../assets/achievements/medalha-10-locked.png"),
  "arcade-500": require("../../assets/achievements/medalha-14-locked.png"),
  "arcade-1000": require("../../assets/achievements/medalha-15-locked.png"),
  "items-8": require("../../assets/achievements/medalha-21-locked.png"),
  "items-12": require("../../assets/achievements/medalha-24-locked.png"),
};

const ProgressScreen = () => {
  const { width, fontScale } = useWindowDimensions();
  const isWide = width >= 620;
  const [state, actions] = useProgressViewModel();
  const [shopState, shopActions] = useShopViewModel();
  const columns = state.tab === "achievements" ? (isWide ? 4 : 2) : isWide ? 2 : 1;

  const personalScale = Math.max(1, fontScale);
  const personalTextHeight = 2 * theme.type.label.lineHeight * personalScale;

  const renderHeader = (screenHeader: ReactNode) => (
    <View>
      <ImageBackground
        source={require("../../assets/v3/pizzaria-perfil.png")}
        resizeMode="cover"
        style={[styles.hero, { minHeight: Math.min(width, profileContentMaxWidth) * 720 / 1279 }]}
      >
        {screenHeader}
        <PizzaAvatar size={72} hat={state.profile.equippedHat} mood="excited" animated glow reducedMotion={state.profile.reducedMotion} />
        <View style={styles.heroId}>
          <Text style={styles.heroName}>{state.profile.chefName}</Text>
          <Text style={styles.heroTitle}>{state.activeTitle}</Text>
        </View>
      </ImageBackground>

      <GameSurface style={styles.profilePanel}>
        <View pointerEvents="none" aria-hidden style={styles.panelOutline} />
        <View style={[styles.page, styles.content]}>
          {state.error && <Text style={styles.errorText}>{state.error}</Text>}
          <View style={styles.classification}>
            <Text accessibilityRole="header" style={styles.heading}>Sua classificação</Text>
            <View style={styles.xpLabels}>
              <View style={styles.levelLabel}>
                <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
                  <Path d="M2 5a20 20 0 0 1 20 0L12 22Z" fill={theme.color.goldSoft} stroke={theme.color.actionEdge} strokeWidth={1.8} strokeLinejoin="round" />
                  <Path d="M3 7a18 18 0 0 1 18 0" fill="none" stroke={theme.color.actionEdge} strokeWidth={1.6} />
                  <Circle cx={9} cy={9} r={1.4} fill={theme.color.action} />
                  <Circle cx={15} cy={10} r={1.4} fill={theme.color.action} />
                  <Circle cx={12} cy={15} r={1.4} fill={theme.color.action} />
                </Svg>
                <View>
                  <Text style={styles.statLabel}>Nível atual</Text>
                  <Text style={styles.currentLevel}>{state.level}</Text>
                </View>
              </View>
              <View style={styles.levelLabel}>
                <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
                  <Path d="M4 22V3m0 1c6-5 10 5 16 0v11c-6 5-10-5-16 0" fill="none" stroke={theme.color.goldEdge} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
                <View>
                  <Text style={styles.statLabel}>Próximo nível</Text>
                  <Text style={styles.nextLevel}>{state.level + 1}</Text>
                </View>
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
            <Text style={styles.xpCaption}>
              {state.currentXp}/100 XP
            </Text>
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
            <FlatList<PersonalItem>
              horizontal
              showsHorizontalScrollIndicator={false}
              data={shopState.tab === "hats" ? shopState.hats : shopState.tab === "toppings" ? shopState.toppings : shopState.titles}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.personalRow}
              renderItem={({ item }) => {
                const { profile } = shopState;
                const rarityPalette = rarityColors[item.rarity];
                const title = "requiredLevel" in item ? item : undefined;
                const hat = shopState.tab === "hats" ? item as ShopState["hats"][number] : undefined;
                const topping = shopState.tab === "toppings" ? item as ShopState["toppings"][number] : undefined;
                const unlocked = title
                  ? profile.unlockedTitles.includes(title.id)
                  : hat ? profile.unlockedHats.includes(hat.id) : Boolean(topping && profile.unlockedToppings.includes(topping.id));
                const equipped = title
                  ? profile.equippedTitle === title.id
                  : hat ? profile.equippedHat === hat.id : profile.equippedTopping === topping?.id;
                const price = hat?.price ?? topping?.price ?? 0;
                const cardStyle = [
                  styles.personalCard,
                  { width: styles.personalCard.width * personalScale, borderColor: equipped ? rarityPalette.border : theme.color.outlineVariant }
                ];
                const content = (
                  <>
                    <View style={styles.personalArtwork}>
                      {topping ? (
                        <Pizza denominator={4} selected={[0, 1, 2, 3]} label={item.name} size={personalArtworkSize} showSummary={false} topping={topping.id} />
                      ) : (
                        <PizzaAvatar size={personalArtworkSize} hat={hat?.id ?? profile.equippedHat} />
                      )}
                    </View>
                    <View style={[styles.personalTextSlot, { minHeight: personalTextHeight }]}>
                      <Text style={styles.personalName}>{item.name}</Text>
                    </View>
                    <View style={[styles.personalTextSlot, { minHeight: personalTextHeight }]}>
                      <Text style={[styles.personalPrice, { color: rarityPalette.ink }]}>
                        {title
                          ? title.requiredLevel === null ? "Aventura com 3 estrelas por fase" : `Nível ${title.requiredLevel}`
                          : equipped ? "Em uso" : unlocked ? "Equipar" : `${price} Q`}
                      </Text>
                      {title && unlocked && (
                        <Text style={styles.personalStatus}>{equipped ? "Em uso" : "Desbloqueado"}</Text>
                      )}
                      {!title && !unlocked && profile.coins < price && <Text style={styles.personalLock}>Sem saldo</Text>}
                    </View>
                  </>
                );

                if (title) return <View style={cardStyle}>{content}</View>;

                return (
                  <Pressable
                    onPress={() => {
                      if (hat) shopActions.handleSelectHat(hat.id);
                      if (topping) shopActions.handleSelectTopping(topping.id);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={item.name}
                    style={({ pressed }) => [cardStyle, pressed && styles.personalCardPressed]}
                  >
                    {content}
                  </Pressable>
                );
              }}
            />
          </View>
          <Text accessibilityRole="header" style={styles.heading}>Suas conquistas</Text>
        </View>
      </GameSurface>
    </View>
  );

  const footer = (
    <View style={[styles.footerRow, styles.content]}>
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
      fullWidthContent
      navigation
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
      fixedHeader
    >
      {(
        <GameSurface style={styles.listBackdrop}>
          <FlatList
            initialNumToRender={4}
            maxToRenderPerBatch={4}
            windowSize={5}
            key={`progress-${state.tab}-${columns}`}
            data={(state.tab === "achievements" ? state.achievements : state.worlds) as readonly unknown[]}
            keyExtractor={(item) => (item as { id: string }).id}
            numColumns={columns}
            ListHeaderComponent={renderHeader(null)}
            ListFooterComponent={footer}
            columnWrapperStyle={columns > 1 ? [styles.gridRow, styles.content] : undefined}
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
                      <Image
                        source={unlocked ? achievementArt[ach.id] : lockedAchievementArt[ach.id]}
                        resizeMode="contain"
                        accessible={false}
                        style={styles.achImage}
                      />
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
                      <Text style={styles.worldArrow} selectable={false} aria-hidden>{String.fromCharCode(8594)}</Text>
                    </Pressable>
                  );
                })()
              )
            }
          />
        </GameSurface>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    gap: theme.space.md
  },
  content: {
    width: "96%",
    maxWidth: profileContentMaxWidth,
    alignSelf: "center"
  },
  listBackdrop: {
    flex: 1,
    backgroundColor: theme.color.surfaceLow
  },
  profilePanel: {
    marginTop: -theme.space.lg,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    backgroundColor: theme.color.surfaceLow,
    paddingTop: theme.space.lg
  },
  panelOutline: {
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
  classification: {
    gap: theme.space.sm,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.md,
    borderBottomWidth: theme.space.hair,
    borderBottomColor: theme.color.outlineVariant
  },
  levelLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  hero: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    alignSelf: "stretch",
    gap: theme.space.sm,
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.sm,
    paddingBottom: theme.space.xl,
    backgroundColor: theme.color.surfaceLow
  },
  heroId: {
    flexShrink: 1,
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
  currentLevel: {
    ...theme.type.indicator,
    color: theme.color.actionEdge
  },
  nextLevel: {
    ...theme.type.indicator,
    color: theme.color.onSurface
  },
  xpCaption: {
    ...theme.type.label,
    color: theme.color.onSurface,
    textAlign: "center"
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
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.sm,
    gap: theme.space.sm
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
    width: "96%",
    alignSelf: "center"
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
  worldArrow: {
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
    paddingVertical: theme.space.xs,
    alignItems: "stretch"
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
  personalArtwork: {
    width: personalArtworkSize,
    height: personalArtworkSize,
    alignItems: "center",
    justifyContent: "center"
  },
  personalTextSlot: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center"
  },
  personalName: {
    ...theme.type.label,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  personalPrice: {
    ...theme.type.label,
    fontFamily: theme.font.bodyExtraBold,
    textAlign: "center"
  },
  personalStatus: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  personalLock: {
    fontFamily: theme.font.body,
    fontSize: 10.5,
    color: theme.color.error
  }
});

export default ProgressScreen;
