import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { ChefIdentity } from "@/view/components/chefIdentity";
import { ActionButton } from "@/view/components/actionButton";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { Screen } from "@/view/components/screen";
import { SegmentedTabs } from "@/view/components/segmentedTabs";
import { theme } from "@/view/theme";
import { useProgressViewModel } from "@/viewmodel/useProgressViewModel";

const ProgressScreen = () => {
  const { width } = useWindowDimensions();
  const isWide = width >= 620;
  const [state, actions] = useProgressViewModel();

  return (
    <Screen
      title="Perfil"
      onOpenSettings={actions.handleToggleSettings}
      navigation
      scrollable
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      <View style={styles.page}>
        {state.error && <Text style={styles.errorText}>{state.error}</Text>}

        {state.settingsOpen && (
          <View style={styles.section}>
            <Text style={styles.heading}>Configurações</Text>
            <ActionButton label={state.profile.soundEnabled ? "Desligar sons do jogo" : "Ligar sons do jogo"} variant="outline" onPress={actions.handleToggleSound} />
            <ActionButton label="Fechar configurações" variant="outline" onPress={actions.handleToggleSettings} />
          </View>
        )}
        <ChefIdentity name={state.profile.chefName} title={state.activeTitle} detail={`Nível ${state.level} · ${state.totalStars}/${state.maxStars} estrelas`}>
          <PizzaAvatar size={108} hat={state.profile.equippedHat} mood="excited" animated />
        </ChefIdentity>
        <View style={styles.section}>
          <Text style={styles.heading}>Sua classificação</Text>
          <Text style={styles.metricLabel}>{state.loading ? "..." : `${state.totalCorrect} acertos`}</Text>
          <View style={styles.levels}>
            <Text style={styles.metricLabel}>Nível {state.level}</Text>
            <Text style={styles.metricLabel}>{state.currentXp}/100 XP</Text>
            <Text style={styles.metricLabel}>Nível {state.level + 1}</Text>
          </View>
          <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: state.currentXp }}>
            <View style={[styles.fill, { width: `${state.currentXp}%` }]} />
          </View>
        </View>
        <Text style={styles.heading}>Suas conquistas</Text>
        <SegmentedTabs
          value={state.tab}
          onChange={actions.handleSelectTab}
          items={[
            {
              id: "achievements",
              label: `Conquistas (${state.profile.achievements.length}/${state.achievements.length})`,
              activeColor: theme.color.magic
            },
            {
              id: "worlds",
              label: "Estrelas por Mundo",
              activeColor: theme.color.action
            }
          ]}
        />

        <View style={styles.tabBody}>
          {state.tab === "achievements" ? (
            <View style={styles.grid}>
              {state.achievements.map((ach) => {
                const unlocked = state.profile.achievements.includes(ach.id);
                return (
                  <View
                    key={ach.id}
                    style={[
                      styles.achCard,
                      styles.achievementTile,
                      unlocked ? styles.achUnlocked : styles.achLocked
                    ]}
                  >
                    <View style={[styles.achIcon, unlocked ? styles.achIconOn : styles.achIconOff]}>
                      <Text style={[styles.achIconText, unlocked && styles.achIconTextOn]}>
                        {unlocked ? "★" : "?"}
                      </Text>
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
              })}
            </View>
          ) : (
            <View style={styles.grid}>
              {state.worlds.map((world) => {
                const stars = state.profile.worldStars[world.id] ?? 0;
                return (
                  <Pressable
                    key={world.id}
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
              })}
                </View>
          )}
        </View>

        <View style={styles.footerRow}>
          <View style={styles.footerBtnWrap}>
            <ActionButton label="Oficina" variant="outline" size="sm" onPress={() => actions.handleNavigate("/shop")} />
          </View>
          <View style={styles.footerBtnWrap}>
            <ActionButton label="Bancada" variant="outline" size="sm" onPress={() => actions.handleNavigate("/sandbox")} />
          </View>
          <View style={styles.footerBtnWrap}>
            <ActionButton
              label="Como jogar?"
              variant="outline"
              size="sm"
              onPress={() => actions.handleNavigate("/about")}
            />
          </View>

          {!state.confirmReset ? (
            <View style={styles.footerBtnWrap}>
              <ActionButton
                label="Zerar progresso"
                variant="outline"
                size="sm"
                onPress={actions.handleRequestReset}
              />
            </View>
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
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  page: {
    gap: theme.space.lg
  },
  errorText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.error
  },
  section: {
    padding: theme.space.lg,
    gap: theme.space.md,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.lg,
    borderWidth: 1,
    borderColor: theme.color.outlineVariant
  },
  heading: { fontFamily: theme.font.display, fontSize: 21, color: theme.color.onSurface },
  levels: { flexDirection: "row", justifyContent: "space-between" },
  track: { height: theme.space.base, borderRadius: theme.shape.full, backgroundColor: theme.color.surfaceHigh, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: theme.color.action },
  achievementTile: { flexGrow: 1, flexBasis: "30%" },
  metricLabel: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11,
    color: theme.color.onSurfaceMuted
  },
  tabBody: {
    gap: theme.space.base
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.space.base
  },
  cardFull: {
    width: "100%"
  },
  cardHalf: {
    width: "49%"
  },
  achCard: {
    alignItems: "center",
    gap: theme.space.base,
    padding: theme.space.mdPlus,
    borderRadius: 14,
    borderWidth: 2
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
    borderColor: theme.color.outlineVariant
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
    gap: theme.space.base
  },
  footerBtnWrap: { width: "100%" },
  confirmRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  confirmBtnWrap: {
    width: 104
  }
});

export default ProgressScreen;
