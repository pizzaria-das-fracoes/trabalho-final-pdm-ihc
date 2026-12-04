import { StyleSheet, Text, View } from "react-native";
import Svg, { Path, Polygon, Rect, Text as SvgText } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type PlaceValueBoxesVisualProps = {
  boxes: Array<{ label: string; value: string; count?: number }>;
  multiplierLabel?: string;
};

export const PlaceValueBoxesVisual = ({
  boxes,
  multiplierLabel
}: PlaceValueBoxesVisualProps) => (
  <GameSurface style={styles.card}>
    <View style={styles.boxesRow}>
      {boxes.map((box, idx) => (
        <View
          key={`${box.label}-${idx}`}
          style={styles.boxCard}
          accessible
          accessibilityRole="text"
          accessibilityLabel={`${box.label}: ${box.value}${box.count !== undefined ? `, quantidade ${box.count}` : ""}`}
        >
          <Svg width={78} height={54} viewBox="0 0 78 54">
            {/* Caixa de pizza empilhada em perspectiva */}
            <Polygon
              points="10,16 39,6 68,16 39,26"
              fill={theme.color.goldSoft}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <Rect
              x={10}
              y={16}
              width={58}
              height={32}
              rx={5}
              fill={theme.color.surface}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={2}
            />
            <Path
              d="M14 20 H64"
              stroke={theme.color.action}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <SvgText
              x={39}
              y={40}
              textAnchor="middle"
              fontSize={16}
              fontWeight="bold"
              fill={theme.color.onSurface}
            >
              {box.value}
            </SvgText>
          </Svg>
          <Text style={styles.boxLabel}>{box.label}</Text>
          {box.count !== undefined && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>×{box.count}</Text>
            </View>
          )}
        </View>
      ))}
    </View>

    {multiplierLabel && (
      <View style={styles.badgePill}>
        <Text style={styles.badgePillText}>{multiplierLabel}</Text>
      </View>
    )}
  </GameSurface>
);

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
  boxesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.sm
  },
  boxCard: {
    minWidth: 88,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.actionBorderSoft,
    alignItems: "center",
    gap: theme.space.xxs
  },
  boxLabel: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  },
  countBadge: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.accentSoft
  },
  countText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.action
  },
  badgePill: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1.5,
    borderColor: theme.color.goldBorderSoft
  },
  badgePillText: {
    fontFamily: theme.font.display,
    fontSize: 13,
    color: theme.color.goldInk
  }
});
