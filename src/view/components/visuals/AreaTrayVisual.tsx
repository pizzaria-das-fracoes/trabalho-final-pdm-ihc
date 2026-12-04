import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Rect } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type AreaTrayVisualProps = {
  rows: number;
  cols: number;
  leftLabel: string;
  topLabel: string;
  splitTop?: [string, string];
};

export const AreaTrayVisual = ({
  rows,
  cols,
  leftLabel,
  topLabel,
  splitTop
}: AreaTrayVisualProps) => {
  const isMissingTop = topLabel.includes("?");
  const exact = !isMissingTop && rows * cols <= 200 && leftLabel === String(rows) && topLabel === String(cols);
  const displayDotsRow = exact ? rows : 0;
  const displayDotsCol = exact ? cols : 0;

  return (
    <GameSurface style={styles.card}>
      <Text style={styles.topLabel}>{topLabel}</Text>
      <View style={styles.bodyRow}>
        <View style={styles.leftCol}>
          <Text style={styles.leftLabel}>{leftLabel}</Text>
        </View>

        <View style={styles.trayFrame}>
          {splitTop ? (
            <View style={styles.splitRow}>
              {splitTop.map((part, idx) => (
                <View
                  key={`${part}-${idx}`}
                  style={[
                    styles.splitCell,
                    idx === 0 ? styles.splitCellA : styles.splitCellB,
                    { flex: Number(part) || 1, minWidth: 0 }
                  ]}
                >
                  <Text style={styles.cellTitle}>{part}</Text>
                  <Text style={styles.cellSub}>
                    {part}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.singleTray}>
              <Svg width={136} height={58} viewBox="0 0 136 58">
                <Rect
                  x={2}
                  y={2}
                  width={132}
                  height={54}
                  rx={8}
                  fill={theme.color.successSoft}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={2}
                />
                {Array.from({ length: displayDotsRow }, (_, r) =>
                  Array.from({ length: displayDotsCol }, (_, c) => {
                    const cx = 18 + (c * 100) / Math.max(1, displayDotsCol - 1);
                    const cy = 14 + (r * 30) / Math.max(1, displayDotsRow - 1);
                    return (
                      <Circle
                        key={`${r}-${c}`}
                        cx={cx}
                        cy={cy}
                        r={Math.min(4.2, 45 / Math.max(1, cols), 12 / Math.max(1, rows))}
                        fill={pizzaSvgColors.crustInner}
                        stroke={pizzaSvgColors.strokeInk}
                        strokeWidth={1.3}
                      />
                    );
                  })
                )}
                <Line
                  x1={10}
                  y1={29}
                  x2={126}
                  y2={29}
                  stroke={theme.color.success}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  opacity={0.45}
                />
              </Svg>
              <Text style={styles.trayExpr}>
                {isMissingTop ? `${leftLabel} × ? = ${rows * cols}` : `${leftLabel} × ${topLabel}`}
              </Text>
            </View>
          )}
          <Text style={styles.metaText}>
            {splitTop
              ? `${rows} × (${splitTop.join(" + ")})`
              : isMissingTop
                ? `${rows} fileiras na assadeira retangular`
                : exact ? `${rows} fileiras de ${cols}` : "Representação esquemática"}
          </Text>
        </View>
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
  topLabel: {
    fontFamily: theme.font.display,
    fontSize: 13.5,
    color: theme.color.onSurface
  },
  bodyRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm
  },
  leftCol: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.sm,
    backgroundColor: theme.color.magicSoft,
    borderWidth: 1.5,
    borderColor: theme.color.magicBorderSoft
  },
  leftLabel: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.magicInk
  },
  trayFrame: {
    flex: 1,
    alignItems: "center",
    gap: theme.space.xs
  },
  splitRow: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "center",
    gap: theme.space.xs
  },
  splitCell: {
    minWidth: 0,
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.md,
    borderWidth: 2,
    alignItems: "center",
    gap: theme.space.xxs
  },
  splitCellA: {
    backgroundColor: theme.color.accentSoft,
    borderColor: theme.color.action
  },
  splitCellB: {
    backgroundColor: theme.color.magicSoft,
    borderColor: theme.color.magic
  },
  cellTitle: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.onSurface
  },
  cellSub: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted
  },
  singleTray: {
    alignItems: "center",
    gap: theme.space.xs
  },
  trayExpr: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.onSurface
  },
  metaText: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11.5,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  }
});
