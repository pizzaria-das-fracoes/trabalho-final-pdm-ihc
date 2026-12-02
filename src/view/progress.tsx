import { FlatList, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { ActionButton } from "@/view/components/actionButton";
import { Pizza } from "@/view/components/pizza";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { SegmentedTabs } from "@/view/components/segmentedTabs";
import { rarityColors, theme } from "@/view/theme";
import { useProgressViewModel } from "@/viewmodel/useProgressViewModel";
import { useShopViewModel } from "@/viewmodel/useShopViewModel";

const ProgressScreen = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 620;
  const [state, actions] = useProgressViewModel();
  const [shopState, shopActions] = useShopViewModel();
  const columns = state.tab === "achievements" ? (isWide ? 3 : 2) : isWide ? 2 : 1;

  const header = (
    <View style={styles.page}>
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      {state.settingsOpen && (
        <View style={styles.section}>
          <Text style={styles.heading}>Configurações</Text>
          <ActionButton label={state.profile.soundEnabled ? "Desligar sons do jogo" : "Ligar sons do jogo"} variant="outline" onPress={actions.handleToggleSound} />
          {state.editingName ? (
            <View style={styles.nameEditBox}>
              <Text style={styles.metricLabel}>Nome do Chef</Text>
              <TextInput
                value={state.draftName}
                onChangeText={actions.handleDraftNameChange}
                accessibilityLabel="Nome do Chef"
                placeholder="Nome do Chef"
                placeholderTextColor={theme.color.onSurfaceMuted}
                style={styles.nameInput}
                maxLength={24}
                autoCapitalize="words"
              />
              <View style={styles.confirmRow}>
                <View style={styles.confirmBtnWrap}>
                  <ActionButton label="Salvar" variant="primary" size="sm" onPress={actions.handleSaveName} />
                </View>
                <View style={styles.confirmBtnWrap}>
                  <ActionButton label="Cancelar" variant="outline" size="sm" onPress={actions.handleCancelEditName} />
                </View>
              </View>
            </View>
          ) : (
            <ActionButton label="Editar nome" variant="outline" onPress={actions.handleStartEditName} />
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir Política de Privacidade"
            onPress={() => actions.handleNavigate("/privacy-policy")}
            style={({ pressed }) => [styles.privacyLink, pressed && styles.privacyLinkPressed]}
          >
            <View style={styles.privacyIcon}>
              <Svg width={22} height={22} viewBox="0 0 24 24">
                <Path
                  d="M12 3 4.5 6v5.5c0 4.5 3.2 7.8 7.5 9.5 4.3-1.7 7.5-5 7.5-9.5V6L12 3Z"
                  fill="none"
                  stroke={theme.color.action}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
                <Path
                  d="M9.5 11V9.5a2.5 2.5 0 0 1 5 0V11m-5.8 0h6.6v5h-6.6z"
                  fill="none"
                  stroke={theme.color.action}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
              </Svg>
            </View>
            <View style={styles.privacyLinkText}>
              <Text style={styles.privacyLinkTitle}>Política de Privacidade</Text>
              <Text style={styles.privacyLinkDescription}>Saiba como os dados são tratados.</Text>
            </View>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Path
                d="m9 5 7 7-7 7"
                fill="none"
                stroke={theme.color.onSurfaceMuted}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </Pressable>
          <ActionButton label="Fechar configurações" variant="outline" onPress={actions.handleToggleSettings} />

          {!state.confirmReset ? (
            <ActionButton label="Zerar progresso" variant="outline" onPress={actions.handleRequestReset} />
          ) : (
            <View style={styles.section}>
              <Text style={styles.metricLabel}>Isso apaga o progresso salvo, incluindo estrelas e conquistas.</Text>
              <View style={styles.confirmRow}>
                <View style={styles.confirmBtnWrap}>
                  <ActionButton label="Confirmar" variant="danger" size="sm" onPress={actions.handleConfirmReset} />
                </View>
                <View style={styles.confirmBtnWrap}>
                  <ActionButton label="Cancelar" variant="outline" size="sm" onPress={actions.handleCancelReset} />
                </View>
              </View>
            </View>
          )}
        </View>
      )}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <PizzaAvatar size={72} hat={state.profile.equippedHat} mood="excited" animated />
          <View style={styles.heroId}>
            <Text style={styles.heroName} selectable={false}>{state.profile.chefName}</Text>
            <Text style={styles.heroTitle} selectable={false}>{state.activeTitle}</Text>
          </View>
        </View>

        <View style={styles.heroStats}>
          <View style={styles.statCol}>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Circle cx={12} cy={12} r={9} fill="none" stroke={theme.color.magicInk} strokeWidth={2} />
            </Svg>
            <Text style={styles.statValue}>{state.level}</Text>
            <Text style={styles.statLabel}>Nível</Text>
          </View>
          <View style={styles.statCol}>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Path fill={theme.color.gold} d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z" />
            </Svg>
            <Text style={styles.statValue}>{state.totalStars} de {state.maxStars}</Text>
            <Text style={styles.statLabel}>Estrelas</Text>
          </View>
          <View style={styles.statCol} accessibilityLabel={state.loading ? "Carregando acertos" : `${state.totalCorrect} acertos`}>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Path fill="none" stroke={theme.color.successInk} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" d="M4 12l5 5L20 6" />
            </Svg>
            <Text style={styles.statValue}>{state.loading ? "..." : state.totalCorrect}</Text>
            <Text style={styles.statLabel}>Acertos</Text>
          </View>
        </View>

        <View style={styles.heroXp}>
          <View style={styles.xpLabels}>
            <Text style={styles.statLabel}>Experiência</Text>
            <Text style={styles.statLabel}>{state.currentXp}/100 XP</Text>
          </View>
          <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: state.currentXp }}>
            <View style={[styles.fill, { width: `${state.currentXp}%` }]} />
          </View>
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
      onOpenSettings={actions.handleToggleSettings}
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
                  <View
                    accessibilityLabel={unlocked ? "Conquista desbloqueada" : "Conquista bloqueada"}
                    style={[styles.achIcon, unlocked ? styles.achIconOn : styles.achIconOff]}
                  >
                    <Svg width={16} height={16} viewBox="0 0 24 24">
                      {unlocked ? (
                        <Path
                          fill={theme.color.onSurface}
                          d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"
                        />
                      ) : (
                        <>
                          <Path
                            fill="none"
                            stroke={theme.color.onSurfaceMuted}
                            strokeWidth={2.2}
                            strokeLinecap="round"
                            d="M8 8a4 4 0 1 1 6 3.5c-1.2.8-2 1.5-2 3"
                          />
                          <Circle cx={12} cy={18} r={1.3} fill={theme.color.onSurfaceMuted} />
                        </>
                      )}
                    </Svg>
                  </View>
                  <View style={styles.achTexts}>
                    <Text style={styles.achTitle}>
                      {ach.title}
                    </Text>
                    <Text style={styles.achDesc}>
                      {ach.description}
                    </Text>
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
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.lg,
    padding: theme.space.base
  },
  heroInfo: {
    flex: 1,
    gap: theme.space.sm
  },
  heroName: {
    ...theme.type.playerName,
    color: theme.color.onSurface
  },
  heroTitle: {
    ...theme.type.subtitle,
    color: theme.color.magicInk
  },
  heroChips: {
    flexDirection: "row",
    gap: theme.space.sm
  },
  heroChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surfaceLow
  },
  heroChipText: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  heroXpRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  heroTop: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: theme.space.md
  },
  heroId: {
    flex: 1,
    minWidth: 0,
    gap: theme.space.hair
  },
  heroStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: theme.space.sm
  },
  statCol: {
    flex: 1,
    alignItems: "center",
    gap: theme.space.hair
  },
  statValue: {
    ...theme.type.indicator,
    color: theme.color.onSurface
  },
  statLabel: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  heroXp: {
    gap: theme.space.sm
  },
  xpLabels: {
    flexDirection: "row",
    justifyContent: "space-between"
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
  levels: { flexDirection: "row", justifyContent: "space-between" },
  track: { height: theme.space.base, borderRadius: theme.shape.full, backgroundColor: theme.color.surfaceHigh, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: theme.color.action },
  metricLabel: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11,
    color: theme.color.onSurfaceMuted
  },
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
    borderColor: theme.color.outlineVariant,
    opacity: 0.78
  },
  achIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center"
  },
  achIconOn: {
    backgroundColor: theme.color.gold
  },
  achIconOff: {
    backgroundColor: theme.color.surfaceHigh
  },
  achIconText: {
    fontFamily: theme.font.display,
    fontSize: 14,
    lineHeight: 16,
    textAlign: "center",
    textAlignVertical: "center",
    includeFontPadding: false,
    color: theme.color.onSurfaceMuted
  },
  achIconTextOn: {
    color: theme.color.onSurface
  },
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
  confirmRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  confirmBtnWrap: {
    width: 104
  },
  nameEditBox: {
    gap: theme.space.sm
  },
  privacyLink: {
    minHeight: theme.touchTarget,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant
  },
  privacyLinkPressed: {
    backgroundColor: theme.color.surfaceLow
  },
  privacyIcon: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.accentSoft
  },
  privacyLinkText: {
    flex: 1,
    gap: theme.space.xs
  },
  privacyLinkTitle: {
    ...theme.type.label,
    color: theme.color.onSurface
  },
  privacyLinkDescription: {
    ...theme.type.body,
    fontSize: 13,
    color: theme.color.onSurfaceMuted
  },
  nameInput: {
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    fontFamily: theme.font.body,
    fontSize: 15,
    color: theme.color.onSurface
  },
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