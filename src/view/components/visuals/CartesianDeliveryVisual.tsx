import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type CartesianDeliveryVisualProps = {
  maxCoord: number;
  points: Array<{ x: number; y: number; label: string }>;
  interactivePoint?: boolean;
  selectedAnswer: string | null;
  onSelectAnswer?: (value: string) => void;
};

export const CartesianDeliveryVisual = ({
  maxCoord,
  points,
  interactivePoint = false,
  selectedAnswer,
  onSelectAnswer
}: CartesianDeliveryVisualProps) => {
  const { width } = useWindowDimensions();
  const coords = Array.from({ length: maxCoord + 1 }, (_, i) => i);
  const yRows = [...coords].reverse();
  const isCompact = width < 380;
  const cellSize = isCompact ? (coords.length >= 6 ? 34 : 38) : 44;

  return (
    <GameSurface style={styles.card}>
      <View style={styles.mapHeader}>
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Path
            d="M4 10h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9zm-1-3l3-4h12l3 4H3z"
            fill={theme.color.action}
            stroke={pizzaSvgColors.strokeInk}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <Rect x={9} y={13} width={6} height={8} rx={1} fill={theme.color.goldSoft} />
        </Svg>
        <Text style={styles.mapHeaderTitle}>Mapa de Entregas (x, y)</Text>
      </View>

      <View style={styles.gridBoard}>
        {yRows.map((y) => (
          <View key={`y-${y}`} style={styles.gridRow}>
            <Text style={styles.axisDigit}>{y}</Text>
            {coords.map((x) => {
              const key = `${x},${y}`;
              const presetPoint = points.find((p) => p.x === x && p.y === y);
              const isPicked = selectedAnswer === key;
              return (
                <Pressable
                  key={key}
                  disabled={!interactivePoint}
                  onPress={() => onSelectAnswer?.(key)}
                  accessibilityRole={interactivePoint ? "button" : "text"}
                  accessibilityLabel={
                    presetPoint ? `${presetPoint.label} em (${x}, ${y})` : `Cruzamento (${x}, ${y})`
                  }
                  accessibilityState={interactivePoint ? { selected: isPicked } : undefined}
                  style={({ pressed }) => [
                    styles.gridNode,
                    { width: cellSize, minHeight: 44 },
                    presetPoint && styles.gridNodePreset,
                    isPicked && styles.gridNodePicked,
                    pressed && interactivePoint && styles.gridNodePressed
                  ]}
                >
                  {isPicked ? (
                    <Svg width={16} height={16} viewBox="0 0 24 24">
                      <Circle cx={12} cy={12} r={8} fill={theme.color.gold} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
                    </Svg>
                  ) : presetPoint ? (
                    <Text selectable={false} style={styles.gridNodePresetText}>
                      {presetPoint.label.slice(0, 1)}
                    </Text>
                  ) : (
                    <Text selectable={false} style={styles.gridNodeText}>
                      +
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}

        <View style={styles.gridRow}>
          <Text style={styles.axisDigit} />
          {coords.map((x) => (
            <Text key={`x-${x}`} style={[styles.axisDigitBottom, { width: cellSize }]}>
              {x}
            </Text>
          ))}
        </View>
      </View>

      {points.length > 0 && (
        <View style={styles.legendRow}>
          {points.map((pt) => (
            <View key={pt.label} style={styles.legendChip}>
              <Text style={styles.legendText}>
                {pt.label.slice(0, 1)} = {pt.label}
              </Text>
            </View>
          ))}
        </View>
      )}

      {interactivePoint && (
        <Text style={styles.helperCaption}>
          {selectedAnswer ? `Selecionado: (${selectedAnswer})` : "Toque no cruzamento (x, y)"}
        </Text>
      )}
    </GameSurface>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 2,
    borderColor: theme.color.outlineVariant,
    gap: theme.space.sm
  },
  mapHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  mapHeaderTitle: {
    fontFamily: theme.font.display,
    fontSize: 13,
    color: theme.color.onSurface
  },
  gridBoard: {
    gap: theme.space.xs
  },
  gridRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  axisDigit: {
    width: 16,
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted,
    textAlign: "right"
  },
  axisDigitBottom: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  gridNode: {
    borderRadius: theme.shape.sm,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  gridNodePreset: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.goldEdge,
    borderWidth: 2
  },
  gridNodePicked: {
    backgroundColor: theme.color.action,
    borderColor: theme.color.actionEdge,
    borderWidth: 2
  },
  gridNodePressed: {
    opacity: 0.85
  },
  gridNodeText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 13,
    color: theme.color.onSurfaceMuted
  },
  gridNodePresetText: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.onSurface
  },
  legendRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.xs
  },
  legendChip: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1,
    borderColor: theme.color.goldBorderSoft
  },
  legendText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11.5,
    color: theme.color.goldInk
  },
  helperCaption: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12.5,
    color: theme.color.magicInk,
    textAlign: "center"
  }
});
