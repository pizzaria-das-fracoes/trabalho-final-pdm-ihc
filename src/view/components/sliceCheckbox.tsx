import { Pressable, StyleSheet } from "react-native";
import type { ToppingId } from "@/model/entities/progress";
import { PizzaSlice } from "@/view/components/pizza";
import { theme } from "@/view/theme";

type SliceCheckboxProps = {
  index: number;
  denominator: number;
  checked: boolean;
  onPress: () => void;
  disabled?: boolean;
  topping?: ToppingId;
};

export const SliceCheckbox = ({
  index,
  denominator,
  checked,
  onPress,
  disabled = false,
  topping = "pepperoni"
}: SliceCheckboxProps) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    accessibilityRole="checkbox"
    accessibilityLabel={`Fatia ${index + 1} de ${denominator}`}
    accessibilityState={{ checked, disabled }}
    aria-checked={checked}
    style={({ pressed }) => [
      styles.button,
      checked ? styles.buttonChecked : styles.buttonDefault,
      disabled && styles.buttonDisabled,
      pressed && styles.buttonPressed
    ]}
  >
    <PizzaSlice index={index} denominator={denominator} selected={checked} topping={topping} />
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    minHeight: theme.touchTarget,
    minWidth: theme.touchTarget,
    padding: theme.space.xxs,
    borderRadius: theme.shape.md,
    borderWidth: theme.space.hair,
    alignItems: "center",
    justifyContent: "center"
  },
  buttonDefault: {
    backgroundColor: theme.color.surface,
    borderColor: theme.color.outlineVariant
  },
  buttonChecked: {
    backgroundColor: theme.color.accentSoft,
    borderColor: theme.color.action
  },
  buttonPressed: {
    opacity: 0.92
  },
  buttonDisabled: {
    backgroundColor: theme.color.disabledBg,
    borderColor: theme.color.outlineVariant
  }
});
