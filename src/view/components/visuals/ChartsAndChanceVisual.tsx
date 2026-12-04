import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G, Line, Path, Polygon } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme, unitThemeColors } from "@/view/theme";

type BarChartProps = {
  kind: "bar-chart";
  title: string;
  bars: Array<{ label: string; value: number }>;
};

type SpinnerProps = {
  kind: "spinner";
  segments: Array<{ label: string; count: number; tone: "action" | "success" | "gold" | "magic" }>;
};

type PictogramProps = {
  kind: "pictogram";
  title: string;
  itemLabel: string;
  count: number;
  valuePerIcon: number;
  badgeText: string;
};

type ChartsAndChanceVisualProps = BarChartProps | SpinnerProps | PictogramProps;

const sliceArcPath = (
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string => {
  const startRad = ((startDeg - 90) * Math.PI) / 180;
  const endRad = ((endDeg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(endRad);
  const y2 = cy + r * Math.sin(endRad);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
};

export const ChartsAndChanceVisual = (props: ChartsAndChanceVisualProps) => {
  switch (props.kind) {
    case "bar-chart": {
      const maxVal = Math.max(1, ...props.bars.map((b) => b.value));
      return (
        <GameSurface style={styles.card}>
          <Text style={styles.chartTitle}>{props.title}</Text>
          <View style={styles.barsFrame}>
            <View style={styles.barsRow}>
              {props.bars.map((bar) => (
                <View key={bar.label} style={styles.barCol}>
                  <Text style={styles.barVal}>{bar.value}</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        { height: `${Math.max(18, Math.round((bar.value / maxVal) * 100))}%` }
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel} numberOfLines={2}>
                    {bar.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </GameSurface>
      );
    }

    case "pictogram": {
      const iconsToShow = Math.min(8, Math.max(1, props.count));
      return (
        <GameSurface style={styles.card}>
          <Text style={styles.chartTitle}>{props.title}</Text>
          <View style={styles.pictoRow}>
            {Array.from({ length: iconsToShow }, (_, idx) => (
              <View key={idx} style={styles.pictoItem}>
                <Svg width={36} height={38} viewBox="0 0 36 38">
                  <Path
                    d="M6 10 Q18 3 30 10 L18 34 Z"
                    fill={pizzaSvgColors.crustInner}
                    stroke={pizzaSvgColors.strokeInk}
                    strokeWidth={2}
                    strokeLinejoin="round"
                  />
                  <Path
                    d="M5 10 Q18 2 31 10"
                    fill="none"
                    stroke={pizzaSvgColors.crustOuter}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                  <Circle cx={15} cy={16} r={2.3} fill={pizzaSvgColors.pepperoniRed} />
                  <Circle cx={21} cy={18} r={2} fill={pizzaSvgColors.pepperoniRed} />
                  <Circle cx={18} cy={24} r={1.8} fill={pizzaSvgColors.basilFill} />
                </Svg>
              </View>
            ))}
          </View>
          <View style={styles.badgePill}>
            <Text style={styles.badgePillText}>
              {props.badgeText} ({props.count} {props.itemLabel} × {props.valuePerIcon})
            </Text>
          </View>
        </GameSurface>
      );
    }

    case "spinner": {
      const total = Math.max(
        1,
        props.segments.reduce((acc, seg) => acc + Math.max(0, seg.count), 0)
      );
      let cursor = 0;

      return (
        <GameSurface style={styles.card}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel="Roleta de sabores da pizzaria"
          >
            <Svg width={144} height={144} viewBox="0 0 144 144">
            {/* Ponteiro superior */}
            <Polygon
              points="72,18 65,6 79,6"
              fill={theme.color.hudBg}
              stroke={theme.color.gold}
              strokeWidth={1.6}
            />
            <Circle cx={72} cy={80} r={54} fill={pizzaSvgColors.crustOuter} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} />

            {props.segments.map((seg) => {
              const spanDeg = (seg.count / total) * 360;
              const startDeg = cursor;
              const endDeg = cursor + spanDeg;
              cursor = endDeg;
              const palette = unitThemeColors[seg.tone];
              const isFullCircle = spanDeg >= 359.5;
              const midRad = (((startDeg + endDeg) / 2 - 90) * Math.PI) / 180;

              return (
                <G key={seg.label}>
                  {isFullCircle ? (
                    <Circle cx={72} cy={80} r={47} fill={palette.headerBg} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
                  ) : (
                    <Path
                      d={sliceArcPath(72, 80, 47, startDeg, endDeg)}
                      fill={palette.headerBg}
                      stroke={pizzaSvgColors.strokeInk}
                      strokeWidth={1.8}
                    />
                  )}
                  <Circle
                    cx={72 + Math.cos(midRad) * 28}
                    cy={80 + Math.sin(midRad) * 28}
                    r={4}
                    fill={theme.color.surface}
                    opacity={0.85}
                  />
                </G>
              );
            })}

            <Line x1={72} y1={80} x2={72} y2={42} stroke={theme.color.surface} strokeWidth={2.4} strokeLinecap="round" />
            <Circle cx={72} cy={80} r={7} fill={theme.color.hudBg} stroke={theme.color.gold} strokeWidth={2} />
            </Svg>
          </View>

          <View style={styles.spinnerRow}>
            {props.segments.map((seg) => {
              const palette = unitThemeColors[seg.tone];
              return (
                <View
                  key={seg.label}
                  style={[
                    styles.spinnerBadge,
                    { backgroundColor: palette.softBg, borderColor: palette.border }
                  ]}
                >
                  <View style={[styles.spinnerDot, { backgroundColor: palette.headerBg }]} />
                  <Text style={[styles.spinnerText, { color: palette.ink }]}>
                    {seg.count}× {seg.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </GameSurface>
      );
    }
  }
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
  chartTitle: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  barsFrame: {
    width: "100%",
    paddingTop: theme.space.xs,
    borderBottomWidth: 2,
    borderBottomColor: theme.color.outline
  },
  barsRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: theme.space.sm,
    minHeight: 108
  },
  barCol: {
    alignItems: "center",
    gap: theme.space.xxs,
    minWidth: 56,
    maxWidth: 74
  },
  barVal: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.onSurface
  },
  barTrack: {
    width: 28,
    height: 60,
    borderRadius: 6,
    backgroundColor: theme.color.surfaceMid,
    justifyContent: "flex-end",
    overflow: "hidden"
  },
  barFill: {
    width: "100%",
    backgroundColor: theme.color.action,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6
  },
  barLabel: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11,
    color: theme.color.onSurfaceMuted,
    textAlign: "center",
    paddingBottom: theme.space.xs
  },
  pictoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.xs
  },
  pictoItem: {
    padding: theme.space.xxs,
    borderRadius: theme.shape.sm,
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.outlineVariant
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
    fontSize: 12.5,
    color: theme.color.goldInk,
    textAlign: "center"
  },
  spinnerRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.xs
  },
  spinnerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    borderWidth: 1.5
  },
  spinnerDot: {
    width: 10,
    height: 10,
    borderRadius: theme.shape.full
  },
  spinnerText: {
    fontFamily: theme.font.display,
    fontSize: 12.5
  }
});
