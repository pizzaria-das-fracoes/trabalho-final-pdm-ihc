import { Image, StyleSheet, Text, View } from "react-native";

import { theme } from "@/view/theme";

const pizzaBoxUnitImage = require("../../../../assets/v3/caixas/unidade.png");
const pizzaBoxTenImage = require("../../../../assets/v3/caixas/dezena.png");
const pizzaBoxHundredImage = require("../../../../assets/v3/caixas/centena.png");

type PlaceValueBoxesVisualProps = {
  boxes: Array<{ label: string; value: string; count?: number }>;
  multiplierLabel?: string;
};

const getBoxImage = (label: string, value: string) => {
  const name = label.toLowerCase();
  const amount = Number(value.replace(/\./g, ""));

  if (name.includes("milhar") || name.includes("centena")) {
    return pizzaBoxHundredImage;
  }

  if (name.includes("dezena")) {
    return pizzaBoxTenImage;
  }

  if (name.includes("unidade")) {
    return pizzaBoxUnitImage;
  }

  if (amount >= 100) return pizzaBoxHundredImage;
  if (amount >= 10) return pizzaBoxTenImage;

  return pizzaBoxUnitImage;
};

export const PlaceValueBoxesVisual = ({
  boxes,
  multiplierLabel
}: PlaceValueBoxesVisualProps) => (
  <View style={[styles.card, boxes.length === 3 && styles.compactCard]}>
    <View style={[styles.boxesRow, boxes.length === 3 && styles.compactRow]}>
      {boxes.map((box, idx) => (
        <View
          key={`${box.label}-${idx}`}
          style={[styles.boxCard, boxes.length === 3 && styles.compactBox]}
          accessible
          accessibilityRole="text"
          accessibilityLabel={`${box.label}: ${box.value}${box.count !== undefined ? `, quantidade ${box.count}` : ""}`}
        >
          <Image
            source={getBoxImage(box.label, box.value)}
            resizeMode="contain"
            style={
              boxes.length === 3
                ? styles.compactImage
                : { width: 140, height: 110 }
            }
          />
          <Text style={styles.boxValue}>{box.value}</Text>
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
  </View>
);

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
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
    paddingHorizontal: 0,
    paddingVertical: 0,
    alignItems: "center",
    gap: theme.space.xxs
  },
  compactCard: {
    width: "100%",
    paddingHorizontal: 0,
    paddingVertical: theme.space.xs
  },
  compactRow: {
    width: "100%",
    flexWrap: "nowrap",
    alignItems: "flex-start",
    gap: theme.space.xxs
  },
  compactBox: {
    flex: 1,
    flexBasis: 0,
    minWidth: 0,
    gap: theme.space.xxs
  },
  compactImage: {
    width: "100%",
    height: 76
  },
  boxValue: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 17,
    color: theme.color.onSurface,
    textAlign: "center"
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
