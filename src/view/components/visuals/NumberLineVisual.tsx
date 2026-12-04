import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Polygon, Rect, Text as SvgText } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type NumberLineVisualProps = {
  min: number;
  max: number;
  step: number;
  targetValue: number;
  interactiveLine?: boolean;
  hideTargetLabel?: boolean;
  markerLabel?: string;
  selectedAnswer: string | null;
  onSelectAnswer?: (value: string) => void;
};

const getStepDecimals = (step: number): number => {
  if (step < 0.005) return 3;
  if (step < 0.05) return 2;
  if (step < 0.5) return 1;
  return 0;
};

const formatCommaNumber = (value: number, decimals: number): string =>
  Number(value.toFixed(decimals)).toString().replace(".", ",");

export const NumberLineVisual = ({
  min,
  max,
  step,
  targetValue,
  interactiveLine = false,
  hideTargetLabel = false,
  markerLabel,
  selectedAnswer,
  onSelectAnswer
}: NumberLineVisualProps) => {
  const decimals = getStepDecimals(step);
  const count = Math.max(1, Math.round((max - min) / step));
  const ticks = Array.from({ length: count + 1 }, (_, i) => {
    const val = min + i * step;
    return {
      value: val,
      label: formatCommaNumber(val, decimals)
    };
  });

  const minLabel = formatCommaNumber(min, decimals);
  const midLabel = formatCommaNumber((min + max) / 2, Math.min(3, decimals + 1));
  const maxLabel = formatCommaNumber(max, decimals);

  const svgWidth = 288;
  const svgHeight = 96;
  const padX = 24;
  const trackW = svgWidth - padX * 2;
  const span = Math.max(0.0001, max - min);
  const ratioFor = (val: number) => Math.min(1, Math.max(0, (val - min) / span));

  const selectedNum =
    selectedAnswer !== null ? Number(selectedAnswer.replace(",", ".")) : null;
  const activeValue =
    interactiveLine && selectedNum !== null && !Number.isNaN(selectedNum)
      ? selectedNum
      : !interactiveLine
        ? targetValue
        : null;
  const activeX = activeValue !== null ? padX + ratioFor(activeValue) * trackW : null;
  const activePinText = interactiveLine
    ? selectedAnswer ?? ""
    : hideTargetLabel
      ? markerLabel ?? "?"
      : markerLabel ?? formatCommaNumber(targetValue, Math.min(3, decimals + 1));

  return (
    <GameSurface style={styles.card}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Régua da pizzaria de ${minLabel} até ${maxLabel}`}
      >
        <Svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          style={styles.svgBox}
        >
        {/* Régua / cabo de madeira */}
        <Rect
          x={8}
          y={42}
          width={svgWidth - 16}
          height={22}
          rx={11}
          fill={theme.color.woodLight}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={2.2}
        />
        <Line
          x1={padX}
          y1={53}
          x2={svgWidth - padX}
          y2={53}
          stroke={theme.color.surfaceLow}
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {ticks.map((tick, idx) => {
          const x = padX + ratioFor(tick.value) * trackW;
          const isEnd = idx === 0 || idx === ticks.length - 1;
          const isMid = idx === Math.floor(ticks.length / 2);
          return (
            <Line
              key={`t-${tick.label}`}
              x1={x}
              y1={isEnd ? 43 : isMid ? 45 : 48}
              x2={x}
              y2={isEnd ? 63 : isMid ? 61 : 58}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={isEnd ? 2.4 : 1.4}
              strokeLinecap="round"
            />
          );
        })}

        {/* Rótulos extremos e central na régua */}
        <SvgText x={padX} y={82} textAnchor="middle" fontSize={11} fontWeight="bold" fill={theme.color.onSurface}>
          {minLabel}
        </SvgText>
        <SvgText x={padX + trackW / 2} y={82} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill={theme.color.onSurfaceMuted}>
          {midLabel}
        </SvgText>
        <SvgText x={svgWidth - padX} y={82} textAnchor="middle" fontSize={11} fontWeight="bold" fill={theme.color.onSurface}>
          {maxLabel}
        </SvgText>

        {/* Marcador proporcional na posição exata */}
        {activeX !== null && (
          <>
            <Rect
              x={Math.max(6, Math.min(svgWidth - 62, activeX - 28))}
              y={6}
              width={56}
              height={22}
              rx={8}
              fill={theme.color.action}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={1.8}
            />
            <SvgText
              x={Math.max(34, Math.min(svgWidth - 34, activeX))}
              y={21}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight="bold"
              fill={theme.color.onAction}
            >
              {activePinText}
            </SvgText>
            <Polygon
              points={`${activeX - 5},28 ${activeX + 5},28 ${activeX},38`}
              fill={theme.color.action}
            />
            <Circle
              cx={activeX}
              cy={53}
              r={6.5}
              fill={theme.color.gold}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={2}
            />
          </>
        )}
        </Svg>
      </View>

      {interactiveLine && (
        <View style={styles.tapSection}>
          <Text style={styles.helperCaption}>
            {selectedAnswer
              ? `Ponto marcado na régua: ${selectedAnswer}`
              : "Toque no ponto correspondente da reta:"}
          </Text>
          <View style={styles.tapGrid}>
            {ticks.map((tick) => {
              const isSelected = selectedAnswer === tick.label;
              return (
                <Pressable
                  key={tick.label}
                  onPress={() => onSelectAnswer?.(tick.label)}
                  accessibilityRole="button"
                  accessibilityLabel={`Ponto ${tick.label}`}
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [
                    styles.tapChip,
                    isSelected && styles.tapChipSelected,
                    pressed && styles.tapChipPressed
                  ]}
                >
                  <Text
                    selectable={false}
                    style={[styles.tapChipText, isSelected && styles.tapChipTextSelected]}
                  >
                    {tick.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}
    </GameSurface>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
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
  tapSection: {
    width: "100%",
    gap: theme.space.sm
  },
  helperCaption: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12.5,
    color: theme.color.magicInk,
    textAlign: "center"
  },
  tapGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.xs
  },
  tapChip: {
    minWidth: 48,
    minHeight: 44,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: theme.color.outlineVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  tapChipSelected: {
    backgroundColor: theme.color.action,
    borderColor: theme.color.actionEdge
  },
  tapChipPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  tapChipText: {
    fontFamily: theme.font.display,
    fontSize: 12.5,
    color: theme.color.onSurface
  },
  tapChipTextSelected: {
    color: theme.color.onAction
  }
});
