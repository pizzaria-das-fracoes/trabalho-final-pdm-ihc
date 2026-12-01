import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import type { MemoryCardSpec } from "@/model/entities/game";
import type { ToppingId } from "@/model/entities/progress";
import { Pizza } from "@/view/components/pizza";
import { theme } from "@/view/theme";

type MemoryCardViewProps = {
  card: MemoryCardSpec;
  faceUp: boolean;
  matched: boolean;
  topping: ToppingId;
  size?: number;
  disabled?: boolean;
  onPress: () => void;
};

export const MemoryCardView = ({
  card,
  faceUp,
  matched,
  topping,
  size = 104,
  disabled = false,
  onPress
}: MemoryCardViewProps) => {
  const revealed = faceUp || matched;
  const compact = size <= 56;
  const showBadge = size > 64;
  const backMedallionSize = Math.min(38, Math.max(24, Math.round(size * 0.42)));
  const pizzaSize = Math.max(28, Math.round(size * 0.5));

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || matched || faceUp}
      accessibilityRole="button"
      accessibilityLabel={
        revealed
          ? `Carta ${card.label}${matched ? ", par encontrado" : ""}`
          : "Carta virada para baixo"
      }
      accessibilityState={{ selected: faceUp, disabled: disabled || matched || faceUp }}
      style={({ pressed }) => [
        styles.card,
        { width: size, height: size, padding: size <= 64 ? theme.space.xs : theme.space.sm },
        matched
          ? styles.cardMatched
          : faceUp
            ? styles.cardRevealed
            : styles.cardHidden,
        pressed && !revealed && !disabled && styles.cardPressed
      ]}
    >
      {!revealed ? (
        <View style={[styles.backInner, compact && styles.compactInner]}>
          <View
            style={[
              styles.backMedallion,
              {
                width: backMedallionSize,
                height: backMedallionSize,
                borderRadius: backMedallionSize / 2
              }
            ]}
          >
            <Svg width={backMedallionSize * 0.72} height={backMedallionSize * 0.72} viewBox="0 0 24 24">
              <Circle cx={12} cy={12} r={9} fill={theme.color.gold} stroke={theme.color.onSurface} strokeWidth={1.8} />
              <Path d="M12 12 L12 3 A9 9 0 0 1 21 12 Z" fill={theme.color.action} />
            </Svg>
          </View>
          {!compact && (
            <Text style={styles.backQuestion} selectable={false}>
              ?
            </Text>
          )}
        </View>
      ) : card.kind === "pizza" ? (
        <View style={[styles.frontInner, compact && styles.compactInner]}>
          <Pizza
            denominator={card.denominator}
            selected={Array.from({ length: card.numerator }, (_, i) => i)}
            label={card.label}
            size={pizzaSize}
            showSummary={false}
            topping={topping}
          />
          {showBadge && (
            <Text style={styles.kindBadge} selectable={false}>
              {matched ? "Par ✓" : "Pizza"}
            </Text>
          )}
        </View>
      ) : card.kind === "decimal" ? (
        <View style={[styles.frontInner, compact && styles.compactInner]}>
          <Text style={[styles.decimalValue, size <= 64 && styles.compactDecimalValue]} selectable={false}>
            {card.label}
          </Text>
          {showBadge && (
            <Text style={styles.kindBadge} selectable={false}>
              {matched ? "Par ✓" : "Decimal"}
            </Text>
          )}
        </View>
      ) : (
        <View style={[styles.frontInner, compact && styles.compactInner]}>
          <View style={[styles.fractionBox, compact && styles.compactFractionBox]}>
            <Text style={[styles.fractionNum, compact && styles.compactFraction]} selectable={false}>
              {card.numerator}
            </Text>
            <View style={[styles.fractionBar, compact && styles.compactFractionBar]} />
            <Text style={[styles.fractionDen, compact && styles.compactFraction]} selectable={false}>
              {card.denominator}
            </Text>
          </View>
          {showBadge && (
            <Text style={styles.kindBadge} selectable={false}>
              {matched ? "Par ✓" : "Fração"}
            </Text>
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexShrink: 0,
    borderRadius: theme.shape.lg,
    borderWidth: 2,
    borderBottomWidth: 5,
    padding: theme.space.sm,
    alignItems: "center",
    justifyContent: "center"
  },
  cardHidden: {
    backgroundColor: theme.color.hudBg,
    borderColor: theme.color.hudBorder
  },
  cardRevealed: {
    backgroundColor: theme.color.surface,
    borderColor: theme.color.action
  },
  cardMatched: {
    backgroundColor: theme.color.successSoft,
    borderColor: theme.color.success
  },
  cardPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  backInner: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs
  },
  compactInner: {
    gap: theme.space.xxs
  },
  backMedallion: {
    backgroundColor: theme.color.hudButton,
    alignItems: "center",
    justifyContent: "center"
  },
  backQuestion: {
    fontFamily: theme.font.display,
    fontSize: 16,
    color: theme.color.hudGold
  },
  frontInner: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs
  },
  fractionBox: {
    alignItems: "center",
    minWidth: 34
  },
  compactFractionBox: {
    minWidth: 22
  },
  fractionNum: {
    fontFamily: theme.font.display,
    fontSize: 22,
    lineHeight: 24,
    color: theme.color.action
  },
  compactFraction: {
    fontSize: theme.type.label.fontSize,
    lineHeight: theme.type.label.lineHeight - theme.space.xs
  },
  fractionBar: {
    width: 30,
    height: 3,
    borderRadius: 2,
    backgroundColor: theme.color.onSurface,
    marginVertical: theme.space.xxs
  },
  compactFractionBar: {
    width: 22,
    height: 2,
    marginVertical: 0
  },
  fractionDen: {
    fontFamily: theme.font.display,
    fontSize: 22,
    lineHeight: 24,
    color: theme.color.onSurface
  },
  decimalValue: {
    fontFamily: theme.font.display,
    fontSize: 22,
    color: theme.color.magicInk
  },
  compactDecimalValue: {
    fontSize: theme.type.subtitle.fontSize
  },
  kindBadge: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 10.5,
    color: theme.color.onSurfaceMuted
  }
});
