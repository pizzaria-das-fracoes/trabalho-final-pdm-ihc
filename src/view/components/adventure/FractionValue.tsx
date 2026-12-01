import { StyleSheet, Text, View } from "react-native";
import { theme } from "@/view/theme";

type FractionValueProps = {
  numerator: number;
  denominator: number;
  label: string;
};

export const FractionValue = ({ numerator, denominator, label }: FractionValueProps) => (
  <View style={styles.container} accessibilityLabel={label}>
    <Text style={styles.value} selectable={false}>{numerator}</Text>
    <View style={styles.line} />
    <Text style={styles.value} selectable={false}>{denominator}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.hair
  },
  value: {
    ...theme.type.indicator,
    color: theme.color.onSurface
  },
  line: {
    width: 22,
    height: 2,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.onSurface
  }
});