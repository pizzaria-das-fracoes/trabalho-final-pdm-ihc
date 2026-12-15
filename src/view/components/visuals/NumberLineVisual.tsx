import { useRef, useState } from "react";
import { PanResponder, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Polygon, Rect, Text as SvgText } from "react-native-svg";

import { pizzaSvgColors, theme } from "@/view/theme";

type NumberLineVisualProps = {
  dragEnabled?: boolean;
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
  dragEnabled = false,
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

  const svgWidth = 320;
  const svgHeight = 96;
  const padX = 24;
  const trackW = svgWidth - padX * 2;
  const span = Math.max(0.0001, max - min);
  const ratioFor = (val: number) => Math.min(1, Math.max(0, (val - min) / span));

  const selectedNum =
    selectedAnswer !== null ? Number(selectedAnswer.replace(",", ".")) : null;
  const [preview, setPreview] = useState<number | null>(null);
  const [lineWidth, setLineWidth] = useState(svgWidth);
  const startValue = useRef(min);
  const lastDraggedValue = useRef<number | null>(null);

  const activeValue =
    interactiveLine && dragEnabled
      ? preview ?? selectedNum ?? min
      : interactiveLine && selectedNum !== null && !Number.isNaN(selectedNum)
      ? selectedNum
      : !interactiveLine
        ? targetValue
        : null;
  const activeX = activeValue !== null ? padX + ratioFor(activeValue) * trackW : null;
  const activePinText = interactiveLine
    ? dragEnabled && activeValue !== null
      ? formatCommaNumber(activeValue, decimals)
      : selectedAnswer ?? ""
    : hideTargetLabel
      ? markerLabel ?? "?"
      : markerLabel ?? formatCommaNumber(targetValue, Math.min(3, decimals + 1));

  const positionFor = (dx: number) => {
    const distance = Math.max(1, lineWidth * trackW / svgWidth);
    const startIndex = Math.round(
      (startValue.current - min) / step
    );
    const movedTicks = dx * count / distance;
    const nextIndex = Math.max(
      0,
      Math.min(count, Math.round(startIndex + movedTicks))
    );
    return Number(
      (min + nextIndex * step).toFixed(decimals)
    );
  };

  const gestureState = useRef({
    enabled: false,
    decimals,
    value: min,
    positionFor,
    onSelectAnswer
  });

  gestureState.current = {
    enabled: interactiveLine && dragEnabled && Boolean(onSelectAnswer),
    decimals,
    value: activeValue ?? min,
    positionFor,
    onSelectAnswer
  };

  const responder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () =>
      gestureState.current.enabled,
    onMoveShouldSetPanResponder: () =>
      gestureState.current.enabled,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: () => {
      startValue.current = gestureState.current.value;
      lastDraggedValue.current = null;
    },
    onPanResponderMove: (_, gesture) => {
      if (!gestureState.current.enabled) return;
      if (Math.abs(gesture.dx) < theme.space.tiny &&
          lastDraggedValue.current === null) return;

      const next = gestureState.current.positionFor(gesture.dx);
      lastDraggedValue.current = next;
      setPreview(next);
    },
    onPanResponderRelease: () => {
      const value = lastDraggedValue.current;

      if (gestureState.current.enabled && value !== null) {
        gestureState.current.onSelectAnswer?.(
          formatCommaNumber(value, gestureState.current.decimals)
        );
      }

      lastDraggedValue.current = null;
      setPreview(null);
    },
    onPanResponderTerminate: () => {
      lastDraggedValue.current = null;
      setPreview(null);
    }
  })).current;

  return (
    <View style={styles.card}>
      <View
        onLayout={({ nativeEvent }) =>
          setLineWidth(nativeEvent.layout.width)
        }
        accessible={!dragEnabled}
        accessibilityRole="image"
        accessibilityLabel={`Régua da pizzaria de ${minLabel} até ${maxLabel}`}
      >
        <Svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          pointerEvents={interactiveLine && dragEnabled ? "none" : "auto"}
          style={styles.svgBox}
        >

        <Line
          x1={padX}
          y1={53}
          x2={svgWidth - padX}
          y2={53}
          stroke={theme.color.onSurface}
          strokeWidth={3}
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
              y1={isEnd ? 36 : isMid ? 40 : 45}
              x2={x}
              y2={isEnd ? 70 : isMid ? 66 : 61}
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
              r={11}
              fill={theme.color.onSurface}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={2}
            />
          </>
        )}
        </Svg>
        {interactiveLine && dragEnabled && activeX !== null && (
          <View
            {...responder.panHandlers}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel="Marcador da reta numérica"
            accessibilityState={{ disabled: !onSelectAnswer }}
            accessibilityValue={{
              text: formatCommaNumber(activeValue ?? min, decimals)
            }}
            accessibilityActions={[
              { name: "increment" },
              { name: "decrement" }
            ]}
            onAccessibilityAction={({ nativeEvent }) => {
              if (!onSelectAnswer) return;
              const direction =
                nativeEvent.actionName === "increment" ? 1 : -1;
              const next = Math.min(max, Math.max(
                min, (activeValue ?? min) + direction * step
              ));
              onSelectAnswer(formatCommaNumber(next, decimals));
            }}
            collapsable={false}
            pointerEvents="auto"
            style={styles.dragHandle}
          />
        )}
      </View>

      {interactiveLine && !dragEnabled && (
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
                  disabled={dragEnabled && !onSelectAnswer}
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
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    padding: theme.space.md + 2,
    backgroundColor: theme.color.transparent,
    gap: theme.space.sm
  },
  dragHandle: {
    ...StyleSheet.absoluteFill
  },
  svgBox: {
    maxWidth: "100%",
    backgroundColor: theme.color.transparent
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
    minHeight: theme.touchTarget,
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
