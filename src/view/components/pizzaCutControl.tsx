import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/view/theme";

type PizzaCutControlProps = {
  denominator: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  compact?: boolean;
};

export const PizzaCutControl = ({
  denominator,
  min = 2,
  max = 20,
  onChange,
  compact = false
}: PizzaCutControlProps) => {
  const clamp = (value: number) => Math.min(max, Math.max(min, value));
  return (
    <View style={[styles.row, compact && styles.rowCompact]}>
      <Pressable
        onPress={() => onChange(clamp(denominator - 1))}
        accessibilityRole="button"
        accessibilityLabel="Diminuir cortes"
        style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
      >
        <Text style={styles.btnText}>−</Text>
      </Pressable>
      <Text style={styles.value} accessibilityLabel={`Quantidade de cortes: ${denominator}`}>
        {denominator}
      </Text>
      <Pressable
        onPress={() => onChange(clamp(denominator + 1))}
        accessibilityRole="button"
        accessibilityLabel="Aumentar cortes"
        style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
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
    gap: theme.space.sm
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