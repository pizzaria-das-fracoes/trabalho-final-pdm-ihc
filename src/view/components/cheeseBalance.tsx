import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { theme } from "@/view/theme";

type CheeseBalanceProps = {
  coins: number;
  dark?: boolean;
};

export const CheeseBalance = ({ coins, dark = false }: CheeseBalanceProps) => (
  <View style={styles.balance} accessible accessibilityLabel={`${coins} queijos`}>
    <Svg width={theme.space.xxxl} height={theme.space.xxxl} viewBox="0 0 24 24">
      <Path
        d="M3 10 14 2c1-.7 2-.7 3 0l3 2c1.4 1 2 2 2 4v7c0 2-1 2.5-2.3 3-.8.3-.7 1.1-.7 2 0 2-2.5 2-2.5 0v-1c0-2-5-2-5 0v2c0 2.5-3.5 2.5-3.5 0v-1c0-1.5-1-2-2.5-2C4 18 3 17 3 15Z"
        fill={theme.color.hudGold}
        stroke={theme.color.goldEdge}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Path d="m4 10 11-8 5 4Z" fill={theme.color.goldSoft} />
      <Circle cx={9} cy={12} r={1.8} fill={theme.color.goldEdge} />
      <Circle cx={17} cy={13} r={1.4} fill={theme.color.goldEdge} />
    </Svg>
    <Text style={[styles.amount, dark && styles.amountOnDark]} selectable={false}>{coins}</Text>
  </View>
);

const styles = StyleSheet.create({
  balance: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  amount: {
    ...theme.type.subtitle,
    color: theme.color.goldInk
  },
  amountOnDark: {
    color: theme.color.hudGold
  }
});
