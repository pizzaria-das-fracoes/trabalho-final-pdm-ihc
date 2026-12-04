import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type BalanceScaleVisualProps = {
  leftItems: string[];
  rightValue: string;
  unknownLabel: string;
  mode?: "balance" | "share";
};

export const BalanceScaleVisual = ({
  leftItems,
  rightValue,
  unknownLabel,
  mode = "balance"
}: BalanceScaleVisualProps) => {
  if (mode === "share") {
    return (
      <GameSurface style={styles.card}>
        <View style={styles.shareWrap}>
          <View style={styles.shareHeader}>
            <Text style={styles.shareTotal}>{rightValue}</Text>
            <Text style={styles.shareHint}>Repartição em partes proporcionais</Text>
          </View>
          <View style={styles.shareBarsRow}>
            {leftItems.map((item, idx) => (
              <View
                key={`${item}-${idx}`}
                style={[
                  styles.shareBar,
                  idx === 0 ? styles.shareBarPrimary : styles.shareBarSecondary
                ]}
              >
                <Text style={styles.shareBarText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.badgePill}>
          <Text style={styles.badgePillText}>{unknownLabel}</Text>
        </View>
      </GameSurface>
    );
  }

  return (
    <GameSurface style={styles.card}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Balança equilibrada: ${leftItems.join(" + ")} igual a ${rightValue}`}
      >
        <Svg
          width={244}
          height={132}
          viewBox="0 0 244 132"
          style={styles.svgBox}
        >
        {/* Base de madeira da pizzaria */}
        <Rect
          x={82}
          y={112}
          width={80}
          height={12}
          rx={6}
          fill={theme.color.woodDark}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={2}
        />
        <Rect
          x={116}
          y={26}
          width={12}
          height={86}
          rx={4}
          fill={theme.color.woodMid}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={2}
        />
        <Circle
          cx={122}
          cy={28}
          r={7}
          fill={theme.color.gold}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={2}
        />

        {/* Travessão horizontal equilibrado */}
        <Line
          x1={42}
          y1={28}
          x2={202}
          y2={28}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={4.5}
          strokeLinecap="round"
        />

        {/* Correntes dos pratos */}
        <G>
          <Line x1={52} y1={28} x2={34} y2={58} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
          <Line x1={52} y1={28} x2={70} y2={58} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
          <Line x1={192} y1={28} x2={174} y2={58} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
          <Line x1={192} y1={28} x2={210} y2={58} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
        </G>

        {/* Prato esquerdo */}
        <Rect
          x={12}
          y={58}
          width={92}
          height={38}
          rx={10}
          fill={theme.color.magicSoft}
          stroke={theme.color.magic}
          strokeWidth={2}
        />
        <Path
          d="M12 96 Q58 106 104 96"
          fill={theme.color.gold}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={1.8}
        />
        <SvgText
          x={58}
          y={81}
          textAnchor="middle"
          fontSize={12}
          fontWeight="bold"
          fill={theme.color.magicInk}
        >
          {leftItems.join(" + ")}
        </SvgText>

        {/* Sinal de igual no centro */}
        <Circle
          cx={122}
          cy={76}
          r={12}
          fill={theme.color.surface}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={1.8}
        />
        <SvgText x={122} y={81} textAnchor="middle" fontSize={14} fontWeight="bold" fill={theme.color.onSurface}>
          =
        </SvgText>

        {/* Prato direito */}
        <Rect
          x={140}
          y={58}
          width={92}
          height={38}
          rx={10}
          fill={theme.color.goldSoft}
          stroke={theme.color.goldEdge}
          strokeWidth={2}
        />
        <Path
          d="M140 96 Q186 106 232 96"
          fill={theme.color.gold}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={1.8}
        />
        <SvgText
          x={186}
          y={81}
          textAnchor="middle"
          fontSize={13}
          fontWeight="bold"
          fill={theme.color.goldInk}
        >
          {rightValue}
        </SvgText>
        </Svg>
      </View>

      <View style={styles.badgePill}>
        <Text style={styles.badgePillText}>{unknownLabel}</Text>
      </View>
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
  svgBox: {
    maxWidth: "100%"
  },
  shareWrap: {
    width: "100%",
    gap: theme.space.sm
  },
  shareHeader: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1.5,
    borderColor: theme.color.goldBorderSoft
  },
  shareTotal: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.goldInk
  },
  shareHint: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted
  },
  shareBarsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.space.xs
  },
  shareBar: {
    flex: 1,
    minWidth: 108,
    minHeight: 46,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center"
  },
  shareBarPrimary: {
    backgroundColor: theme.color.accentSoft,
    borderColor: theme.color.action
  },
  shareBarSecondary: {
    backgroundColor: theme.color.magicSoft,
    borderColor: theme.color.magic
  },
  shareBarText: {
    fontFamily: theme.font.display,
    fontSize: 13.5,
    color: theme.color.onSurface,
    textAlign: "center"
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
