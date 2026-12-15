import { Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { theme } from "@/view/theme";

type AdventureMathKeyboardProps = {
  mode: "roman" | "numeric" | "decimal";
  value: string;
  disabled: boolean;
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onClear: () => void;
};

const ROMAN_KEYS = ["I", "V", "X", "L", "C", "D", "M"];
const NUMERIC_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

export const AdventureMathKeyboard = ({
  mode,
  value,
  disabled,
  onKeyPress,
  onDelete,
  onClear
}: AdventureMathKeyboardProps) => {
  const keys = mode === "roman"
    ? ROMAN_KEYS
    : mode === "decimal"
      ? [...NUMERIC_KEYS, ","]
      : NUMERIC_KEYS;

  return (
    <View style={styles.container}>
      <View style={styles.answer}>
        <Text style={styles.label}>Sua resposta</Text>
        <Text
          style={styles.value}
          accessibilityLiveRegion="polite"
          accessibilityLabel={value || "Resposta vazia"}
        >
          {value || "—"}
        </Text>
      </View>

      <View style={styles.keyboard}>
        {keys.map((key) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={key === "," ? "Vírgula decimal" : key}
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={() => onKeyPress(key)}
            style={({ pressed }) => [
              styles.key,
              mode !== "roman" && styles.numericKey,
              pressed && styles.pressed,
              disabled && styles.disabled
            ]}
          >
            <Text style={styles.keyText}>{key}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.controls}>
        <View style={styles.control}>
          <ActionButton
            label="Apagar"
            variant="outline"
            disabled={disabled || !value}
            onPress={onDelete}
          />
        </View>
        <View style={styles.control}>
          <ActionButton
            label="Limpar"
            variant="outline"
            disabled={disabled || !value}
            onPress={onClear}
          />
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.space.xs
  },
  answer: {
    backgroundColor: theme.color.surface,
    borderColor: theme.color.outline,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.lg,
    padding: theme.space.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: theme.space.xs
  },
  label: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  value: {
    ...theme.type.screenTitle,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  keyboard: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.xs
  },
  key: {
    flexBasis: "22%",
    flexGrow: 1,
    minHeight: theme.touchTarget,
    minWidth: theme.touchTarget,
    padding: theme.space.sm,
    backgroundColor: theme.color.surface,
    borderColor: theme.color.outline,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.md,
    alignItems: "center",
    justifyContent: "center"
  },
  numericKey: {
    flexBasis: "22%"
  },
  keyText: {
    ...theme.type.indicator,
    color: theme.color.onSurface
  },
  pressed: {
    backgroundColor: theme.color.goldSoft
  },
  disabled: {
    backgroundColor: theme.color.disabledBg
  },
  controls: {
    flexDirection: "row",
    gap: theme.space.md
  },
  control: {
    flex: 1
  }
});
