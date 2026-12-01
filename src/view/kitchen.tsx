import { type GestureResponderEvent, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import type { KitchenSlice } from "@/model/entities/kitchen";
import { ActionButton } from "@/view/components/actionButton";
import { getSliceFromPressEvent } from "@/view/components/pizza";
import { Screen } from "@/view/components/screen";
import { StageHeader, VictoryCard } from "@/view/components/stageProgress";
import { theme } from "@/view/theme";
import { useKitchenViewModel } from "@/viewmodel/useKitchenViewModel";
const labels: Record<Exclude<KitchenSlice, null>, string> = { cheese: "Queijo", tomato: "Tomate", pepperoni: "Pepperoni", mushroom: "Cogumelo", olive: "Azeitona", berry: "Frutas" };
const colors: Record<Exclude<KitchenSlice, null>, string> = { cheese: theme.color.gold, tomato: theme.color.action, pepperoni: theme.color.error, mushroom: theme.color.magic, olive: theme.color.success, berry: theme.color.magic };
const KitchenScreen = () => {
  const [state, actions] = useKitchenViewModel();
  const { width } = useWindowDimensions();
  const size = Math.min(260, width - 64);
  const handlePizzaPress = (event: GestureResponderEvent) => {
    const slice = getSliceFromPressEvent(event, size, state.order.parts);
    if (slice !== null) actions.handlePaint(slice);
  };
  return <Screen navigation={false} coins={state.profile.coins} equippedTopping={state.profile.equippedTopping} activeRoute="/kitchen" onNavigate={actions.handleBack}>
    <StageHeader title="Pizzaria Maluca" roundIndex={state.session.index} totalRounds={state.total} streak={0} onBackToMap={actions.handleBack} />
    {state.session.finished ? <VictoryCard worldTitle="Pizzaria Maluca" stars={state.stars} chefName={state.profile.chefName} hat={state.profile.equippedHat} onReplay={actions.handleRestart} onMap={actions.handleBack} /> : <View style={styles.card}>
      <Text style={styles.title}>Pedido de {state.order.customer}</Text>
      {state.order.targets.map(target => <Text key={target.ingredient} style={styles.body}>{target.count}/{state.order.parts} de {labels[target.ingredient]}</Text>)}
      <Text style={styles.body}>Deixe as demais fatias sem cobertura.</Text>
      <View style={styles.center}>
        <Pressable
          testID="kitchen-pizza-touch-area"
          accessible={false}
          onPress={handlePizzaPress}
          style={{ width: size, height: size }}
        >
          <View pointerEvents="none" style={{ width: size, height: size }}>
            <Svg width={size} height={size} viewBox="0 0 200 200">
              <Circle cx={100} cy={100} r={98} fill={theme.color.woodMid} />
              {state.session.slices.map((ingredient, i) => {
                const a = (2 * Math.PI * i) / state.order.parts - Math.PI / 2;
                const b = a + (2 * Math.PI) / state.order.parts;
                return (
                  <Path
                    key={i}
                    d={`M100 100 L${100 + 88 * Math.cos(a)} ${100 + 88 * Math.sin(a)} A88 88 0 0 1 ${100 + 88 * Math.cos(b)} ${100 + 88 * Math.sin(b)} Z`}
                    fill={ingredient ? colors[ingredient] : theme.color.surfaceHigh}
                    stroke={theme.color.onSurface}
                    strokeWidth={2}
                  />
                );
              })}
            </Svg>
          </View>
        </Pressable>
      </View>
      <Text style={styles.title}>Escolha o ingrediente</Text>
      <View style={styles.row}>{state.order.targets.map(target => <ActionButton key={target.ingredient} label={labels[target.ingredient]} variant={state.ingredient === target.ingredient ? "primary" : "outline"} disabled={state.session.served} onPress={() => actions.handleIngredient(target.ingredient)} />)}<ActionButton label="Limpar fatia" variant={state.ingredient === null ? "primary" : "outline"} disabled={state.session.served} onPress={() => actions.handleIngredient(null)} /></View>
      <Text style={styles.body}>Toque na pizza ou escolha uma fatia abaixo.</Text>
      <View style={styles.row}>{state.session.slices.map((ingredient, i) => <ActionButton key={i} label={`${i+1}: ${ingredient ? labels[ingredient] : "Vazia"}`} variant="outline" disabled={state.session.served} onPress={() => actions.handlePaint(i)} />)}</View>
      <Text accessibilityLiveRegion="polite" style={styles.body}>{state.message}</Text>
      {state.session.served ? <ActionButton label={state.busy ? "Salvando..." : state.session.index === state.total - 1 ? "Finalizar" : "Próximo pedido"} disabled={state.busy} onPress={actions.handleNext} variant="success" /> : <ActionButton label="Servir pedido" onPress={actions.handleSubmit} />}
    </View>}
  </Screen>;
};
const styles = StyleSheet.create({ card: { backgroundColor: theme.color.surface, borderRadius: theme.shape.lg, padding: theme.space.xl, gap: theme.space.lg }, title: { fontFamily: theme.font.display, color: theme.color.onSurface, fontSize: theme.space.xxl }, body: { fontFamily: theme.font.bodyBold, color: theme.color.onSurface, fontSize: theme.space.xl }, center: { alignItems: "center" }, row: { flexDirection: "row", flexWrap: "wrap", gap: theme.space.md } });
export default KitchenScreen;
