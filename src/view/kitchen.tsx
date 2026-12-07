import { FlatList, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import type { KitchenSlice } from "@/model/entities/kitchen";
import { ActionButton } from "@/view/components/actionButton";
import { FractionDisplay } from "@/view/components/fractionDisplay";
import { CustomerPortrait } from "@/view/components/pizzeriaArt";
import { Pizza } from "@/view/components/pizza";
import { GameSurface, Screen } from "@/view/components/screen";
import { VictoryCard } from "@/view/components/stageProgress";
import { ingredientVisualColors, theme } from "@/view/theme";
import { useBackGuardViewModel } from "@/viewmodel/useBackGuardViewModel";
import { useKitchenViewModel } from "@/viewmodel/useKitchenViewModel";

const labels: Record<Exclude<KitchenSlice, null>, string> = { cheese: "Queijo", tomato: "Tomate", pepperoni: "Pepperoni", mushroom: "Cogumelo", olive: "Azeitona", berry: "Frutas" };

const KitchenScreen = () => {
  const [exitState, exitActions] = useBackGuardViewModel();
  const [state, actions] = useKitchenViewModel();
  const { width, height } = useWindowDimensions();
  const size = Math.max(48, Math.min(220, width - 80, height * 0.28));
  const selected = state.session.slices.flatMap((ingredient, index) => ingredient ? [index] : []);
  const ingredients = state.order.targets.map(target => target.ingredient);
  return (
    <Screen
      title="Pizzaria Maluca"
      match={{
        active: !state.session.finished,
        exitConfirmation: { ...exitState, ...exitActions },
        onExit: actions.handleBack,
        progress: {
          roundIndex: state.session.index,
          totalRounds: state.total,
          streak: 0
        }
      }}
      navigation={false}
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute="/kitchen"
      onNavigate={actions.handleBack}
    >
      {state.session.finished ? <VictoryCard worldTitle="Pizzaria Maluca" stars={state.stars} chefName={state.profile.chefName} hat={state.profile.equippedHat} onReplay={actions.handleRestart} onMap={actions.handleBack} /> : (
        <View style={styles.game}>
          <View style={styles.orderRow}>
            <CustomerPortrait customerName={state.order.customer} size={48} happy={state.session.served} />
            <View style={{ flex: 1 }}>
              <Text style={styles.welcome}>Vamos preparar!</Text>
              <Text style={styles.title}>Pedido de {state.order.customer}</Text>
            </View>
          </View>
          <View style={styles.orderRow}>
            {state.order.targets.map(target => <View key={target.ingredient} style={styles.orderRow}><FractionDisplay numerator={target.count} denominator={state.order.parts} compact /><Text style={styles.body}>{labels[target.ingredient]}</Text></View>)}
          </View>
          <Text style={styles.body}>Deixe as demais fatias sem cobertura.</Text>
          <GameSurface style={styles.bench}>
            <View pointerEvents="none" style={styles.benchGrain} />
            <View pointerEvents="none" style={styles.benchLip} />
            <Pizza denominator={state.order.parts} selected={selected} sliceIngredients={state.session.slices} label={`Pizza com ${state.order.parts} fatias`} size={size} showSummary={false} hasAccessibleSliceControls testID="kitchen-pizza-touch-area" onToggleSlice={state.session.served ? undefined : actions.handlePaint} />
          </GameSurface>
          <Text style={styles.title}>Escolha o ingrediente</Text>
          <View style={styles.controls}>
            <FlatList horizontal data={ingredients} keyExtractor={item => item} extraData={state.ingredient} renderItem={({ item }) => <ActionButton label={labels[item]} size="sm" style={[
              styles.button,
              {
                backgroundColor: ingredientVisualColors[item].chipBg,
                borderColor: state.ingredient === item
                  ? theme.color.action
                  : ingredientVisualColors[item].chipBorder
              }
            ]} variant="outline" disabled={state.session.served} onPress={() => actions.handleIngredient(item)} />} contentContainerStyle={styles.list} />
          </View>
          <Text style={styles.body}>Toque para colocar ou retirar o ingrediente.</Text>
          <View style={styles.controls}>
            <FlatList horizontal data={state.session.slices} keyExtractor={(_, index) => `slice-${index}`} extraData={state.session.served} renderItem={({ item, index }) => <ActionButton label={`${index + 1}: ${item ? labels[item] : "Vazia"}`} size="sm" style={styles.button} variant="outline" disabled={state.session.served} onPress={() => actions.handlePaint(index)} />} contentContainerStyle={styles.list} />
          </View>
          {!!state.message && <Text accessibilityLiveRegion="polite" style={styles.body}>{state.message}</Text>}
          {state.session.served ? <ActionButton label={state.busy ? "Salvando..." : state.session.index === state.total - 1 ? "Finalizar" : "Próximo pedido"} disabled={state.busy} onPress={actions.handleNext} variant="success" /> : <ActionButton label="Entregar pizza!" onPress={actions.handleSubmit} />}
        </View>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  game: { flex: 1, gap: theme.space.xs },
  orderRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: theme.space.sm },
  welcome: { fontFamily: theme.font.bodyExtraBold, color: theme.color.actionEdge, fontSize: 13 },
  title: { fontFamily: theme.font.display, color: theme.color.onSurface, fontSize: 15 },
  body: { fontFamily: theme.font.bodyBold, color: theme.color.onSurface, fontSize: 13 },
  bench: { flex: 1, minHeight: 64, alignItems: "center", justifyContent: "center", borderRadius: theme.shape.lg, backgroundColor: theme.color.woodLight, borderBottomWidth: 6, borderBottomColor: theme.color.woodDark, overflow: "hidden" },
  benchGrain: { position: "absolute", top: "22%", left: 0, right: 0, height: 2, backgroundColor: theme.color.woodMid, opacity: 0.35 },
  benchLip: { position: "absolute", top: "67%", left: 0, right: 0, height: 2, backgroundColor: theme.color.woodMid, opacity: 0.3 },
  controls: { flexShrink: 0 },
  list: { alignItems: "center", gap: theme.space.xs },
  button: { width: "auto", minHeight: theme.touchTarget, paddingHorizontal: theme.space.sm }
});

export default KitchenScreen;
