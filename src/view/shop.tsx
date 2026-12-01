import { FlatList, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { Pizza } from "@/view/components/pizza";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { SegmentedTabs } from "@/view/components/segmentedTabs";
import { rarityColors, theme } from "@/view/theme";
import { useShopViewModel } from "@/viewmodel/useShopViewModel";

const ShopScreen = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 620;
  const [state, actions] = useShopViewModel();
  const columns = isWide ? 2 : 1;

  const header = (
    <View style={styles.page}>
      {state.error && <Text style={styles.errorText}>{state.error}</Text>}

      <View style={styles.previewBanner}>
        <View style={styles.previewLeft}>
          <PizzaAvatar size={isWide ? 70 : 54} hat={state.profile.equippedHat} mood="excited" animated />
          <Pizza
            denominator={6}
            selected={[0, 1, 2, 3]}
            label="Prévia da sua pizza personalizada"
            size={isWide ? 68 : 52}
            showSummary={false}
            topping={state.profile.equippedTopping}
          />
          <View style={styles.previewTexts}>
            <Text style={styles.previewTitle} numberOfLines={1}>
              {state.activeTitle}
            </Text>
            <Text style={styles.previewName} numberOfLines={1}>
              {state.profile.chefName}
            </Text>
          </View>
        </View>

        <View style={styles.vaultCol}>
          <Text style={styles.vaultKicker}>Cofre</Text>
          <Text style={styles.vaultCoins}>{state.profile.coins} Q</Text>
        </View>
      </View>

      <SegmentedTabs
        value={state.tab}
        onChange={actions.handleSelectTab}
        items={[
          { id: "hats", label: "Acessórios", activeColor: theme.color.action },
          { id: "toppings", label: "Sabores", activeColor: theme.color.success },
          { id: "titles", label: "Títulos", activeColor: theme.color.magic }
        ]}
      />
    </View>
  );

  return (
    <Screen
      title="Oficina do Chef"
      navigation
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      <FlatList
        key={`shop-${state.tab}-${columns}`}
        data={(state.tab === "hats" ? state.hats : state.tab === "toppings" ? state.toppings : state.titles) as readonly unknown[]}
        keyExtractor={(item) => (item as { id: string }).id}
        numColumns={columns}
        ListHeaderComponent={header}
        columnWrapperStyle={columns > 1 ? styles.gridRow : undefined}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          if (state.tab === "hats") {
            const hat = item as unknown as (typeof state.hats)[number];
            const unlocked = state.profile.unlockedHats.includes(hat.id);
            const equipped = state.profile.equippedHat === hat.id;
            const canAfford = state.profile.coins >= hat.price;
            const rarity = state.rarityMeta[hat.rarity];
            const rarityPalette = rarityColors[hat.rarity];
            return (
              <View
                style={[
                  styles.itemCard,
                  {
                    borderColor: equipped ? theme.color.action : rarityPalette.border,
                    backgroundColor: equipped ? theme.color.accentWarmBg : theme.color.surface
                  }
                ]}
              >
                <PizzaAvatar size={48} hat={hat.id} mood="happy" />
                <View style={styles.itemInfo}>
                  <Text style={[styles.rarityText, { color: rarityPalette.ink }]}>
                    {rarity.label}
                  </Text>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {hat.name}
                  </Text>
                  <Text style={styles.itemDesc} numberOfLines={1}>
                    {hat.description}
                  </Text>
                </View>
                <View style={styles.actionWrap}>
                  <ActionButton
                    label={equipped ? "Equipado" : unlocked ? "Equipar" : `${hat.price} Q`}
                    variant={equipped ? "success" : unlocked ? "outline" : "gold"}
                    size="sm"
                    disabled={equipped || (!unlocked && !canAfford)}
                    onPress={() => actions.handleSelectHat(hat.id)}
                  />
                </View>
              </View>
            );
          }

          if (state.tab === "toppings") {
            const topping = item as unknown as (typeof state.toppings)[number];
            const unlocked = state.profile.unlockedToppings.includes(topping.id);
            const equipped = state.profile.equippedTopping === topping.id;
            const canAfford = state.profile.coins >= topping.price;
            const rarity = state.rarityMeta[topping.rarity];
            const rarityPalette = rarityColors[topping.rarity];
            return (
              <View
                style={[
                  styles.itemCard,
                  {
                    borderColor: equipped ? theme.color.action : rarityPalette.border,
                    backgroundColor: equipped ? theme.color.accentWarmBg : theme.color.surface
                  }
                ]}
              >
                <Pizza
                  denominator={4}
                  selected={[0, 1, 2, 3]}
                  label={topping.name}
                  size={50}
                  showSummary={false}
                  topping={topping.id}
                />
                <View style={styles.itemInfo}>
                  <Text style={[styles.rarityText, { color: rarityPalette.ink }]}>
                    {rarity.label}
                  </Text>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {topping.name}
                  </Text>
                  <Text style={styles.itemDesc} numberOfLines={1}>
                    {topping.description}
                  </Text>
                </View>
                <View style={styles.actionWrap}>
                  <ActionButton
                    label={equipped ? "Em uso" : unlocked ? "Usar" : `${topping.price} Q`}
                    variant={equipped ? "success" : unlocked ? "outline" : "gold"}
                    size="sm"
                    disabled={equipped || (!unlocked && !canAfford)}
                    onPress={() => actions.handleSelectTopping(topping.id)}
                  />
                </View>
              </View>
            );
          }

          const title = item as unknown as (typeof state.titles)[number];
          const unlocked = state.profile.unlockedTitles.includes(title.id);
          const equipped = state.profile.equippedTitle === title.id;
          const canAfford = state.profile.coins >= title.price;
          const rarity = state.rarityMeta[title.rarity];
          const rarityPalette = rarityColors[title.rarity];
          return (
            <View
              style={[
                styles.itemCard,
                {
                  borderColor: equipped ? theme.color.magic : rarityPalette.border,
                  backgroundColor: equipped ? theme.color.magicSurfaceTint : theme.color.surface
                }
              ]}
            >
              <View style={styles.itemInfo}>
                <Text style={[styles.rarityText, { color: rarityPalette.ink }]}>
                  {rarity.label}
                </Text>
                <Text style={styles.itemName} numberOfLines={1}>
                  {title.name}
                </Text>
                <Text style={styles.itemDesc} numberOfLines={1}>
                  {title.description}
                </Text>
              </View>
              <View style={styles.actionWrap}>
                <ActionButton
                  label={equipped ? "Ativo" : unlocked ? "Equipar" : `${title.price} Q`}
                  variant={equipped ? "magic" : unlocked ? "outline" : "gold"}
                  size="sm"
                  disabled={equipped || (!unlocked && !canAfford)}
                  onPress={() => actions.handleSelectTitle(title.id)}
                />
              </View>
            </View>
          );
        }}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    gap: theme.space.lg
  },
  previewBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.base,
    padding: theme.space.lg,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: theme.color.outlineVariant
  },
  previewLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.base,
    flex: 1
  },
  previewTexts: {
    flex: 1,
    gap: theme.space.hair
  },
  previewTitle: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11,
    color: theme.color.magicInk
  },
  previewName: {
    fontFamily: theme.font.display,
    fontSize: 17,
    color: theme.color.onSurface
  },
  vaultCol: {
    alignItems: "flex-end",
    gap: theme.space.hair
  },
  vaultKicker: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11,
    color: theme.color.onSurfaceMuted
  },
  vaultCoins: {
    fontFamily: theme.font.display,
    fontSize: 16,
    color: theme.color.goldInk
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  grid: {
    gap: theme.space.base,
    paddingBottom: theme.space.lg
  },
  gridRow: {
    flex: 1,
    gap: theme.space.base
  },
  itemCard: {
    minHeight: 74,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.base,
    padding: theme.space.lg,
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 4,
    flex: 1
  },
  itemInfo: {
    flex: 1,
    gap: theme.space.hair
  },
  rarityText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11
  },
  itemName: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.onSurface
  },
  itemDesc: {
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
  },
  actionWrap: {
    width: 106
  }
});

export default ShopScreen;