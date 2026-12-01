import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/view/theme";

type PizzaCutControlProps = {
  denominator: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  compact?: boolean;
  disabled?: boolean;
};

export const PizzaCutControl = ({
  denominator,
  min = 2,
  max = 20,
  onChange,
  compact = false,
  disabled = false
}: PizzaCutControlProps) => {
  const clamp = (value: number) => Math.min(max, Math.max(min, value));
  const cannotDecrease = disabled || denominator <= min;
  const cannotIncrease = disabled || denominator >= max;
  return (
    <View style={[styles.row, compact && styles.rowCompact]}>
      <Pressable
        onPress={() => onChange(clamp(denominator - 1))}
        disabled={cannotDecrease}
        accessibilityRole="button"
        accessibilityLabel="Diminuir cortes"
        accessibilityState={{ disabled: cannotDecrease }}
        style={({ pressed }) => [
          styles.btn,
          cannotDecrease && styles.btnDisabled,
          pressed && styles.btnPressed
        ]}
      >
        <Text style={styles.btnText}>−</Text>
      </Pressable>
      <Text style={styles.value} accessibilityLabel={`Quantidade de cortes: ${denominator}`}>
        {denominator}
      </Text>
      <Pressable
        onPress={() => onChange(clamp(denominator + 1))}
        disabled={cannotIncrease}
        accessibilityRole="button"
        accessibilityLabel="Aumentar cortes"
        accessibilityState={{ disabled: cannotIncrease }}
        style={({ pressed }) => [
          styles.btn,
          cannotIncrease && styles.btnDisabled,
          pressed && styles.btnPressed
        ]}
      >
        <Text style={styles.btnText}>+</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md
  },
  rowCompact: {
    gap: theme.space.md
  },
  btn: {
    minWidth: theme.touchTarget,
    minHeight: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant
  },
  btnPressed: {
    opacity: 0.85
  },
  btnDisabled: {
    backgroundColor: theme.color.disabledBg,
    borderColor: theme.color.outlineVariant
  },
  btnText: {
    fontFamily: theme.font.display,
    fontSize: 18,
    color: theme.color.onSurface
  },
  value: {
    minWidth: 28,
    textAlign: "center",
    fontFamily: theme.font.display,
    fontSize: 18,
    color: theme.color.onSurface
  }
});