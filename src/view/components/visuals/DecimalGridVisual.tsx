import { StyleSheet, Text, View } from "react-native";
import Svg, { Line, Rect } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import type { ToppingId } from "@/model/entities/progress";
import { Pizza } from "@/view/components/pizza";
import { pizzaSvgColors, theme } from "@/view/theme";

type DecimalGridVisualProps = {
  totalCells: 10 | 25 | 100;
  filledCells: number;
  pizzaSlices?: number;
  pizzaDenominator?: number;
  wholeUnits?: number;
  repeatCount?: number;
  factorRows?: number;
  factorCols?: number;
  topping: ToppingId;
  visualScale?: number;
  transparentBackground?: boolean;
};

export const DecimalGridVisual = ({
  totalCells,
  filledCells,
  pizzaSlices,
  pizzaDenominator,
  wholeUnits = 0,
  repeatCount = 1,
  factorRows,
  factorCols,
  topping,
  visualScale = 1,
  transparentBackground = false
}: DecimalGridVisualProps) => {
  const cols = totalCells === 25 ? 5 : 10;
  const rows = totalCells === 100 ? 10 : totalCells === 25 ? 5 : 1;
  const cellSize = totalCells === 100 ? 14 : totalCells === 25 ? 20 : 21;
  const gap = 2;
  const gridW = cols * (cellSize + gap) - gap;
  const gridH = rows * (cellSize + gap) - gap;
  const trayPad = transparentBackground ? 2 : 8;
  const isAreaProduct =
    totalCells === 100 && factorRows !== undefined && factorCols !== undefined;
  const traysToRender = Math.min(4, Math.max(1, repeatCount));

  const renderGridSvg = (trayIdx: number) => (
    <View
      key={`tray-${trayIdx}`}
      accessible
      accessibilityRole="image"
      accessibilityLabel={
        isAreaProduct
          ? `Malha 10 por 10 com ${factorRows} décimos por ${factorCols} décimos`
          : `Bandeja com ${filledCells} de ${totalCells} porções`
      }
    >
      <Svg
        width={(gridW + trayPad * 2) * visualScale}
        height={(gridH + trayPad * 2) * visualScale}
        viewBox={`0 0 ${gridW + trayPad * 2} ${gridH + trayPad * 2}`}
      >
      {/* Bandeja metálica/madeira da pizzaria */}
      {!transparentBackground && <Rect
        x={1}
        y={1}
        width={gridW + trayPad * 2 - 2}
        height={gridH + trayPad * 2 - 2}
        rx={8}
        fill={theme.color.surface}
        stroke={pizzaSvgColors.strokeInk}
        strokeWidth={2}
      />}

      {Array.from({ length: totalCells }, (_, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        let fill: string = theme.color.surfaceMid;
        let stroke: string = theme.color.outlineVariant;

        if (isAreaProduct) {
          const inRowBand = row < (factorRows ?? 0);
          const inColBand = col < (factorCols ?? 0);
          if (inRowBand && inColBand) {
            fill = theme.color.action;
            stroke = pizzaSvgColors.strokeInk;
          } else if (inRowBand) {
            fill = theme.color.goldSoft;
            stroke = theme.color.goldBorderSoft;
          } else if (inColBand) {
            fill = theme.color.magicSoft;
            stroke = theme.color.magicBorderSoft;
          }
        } else if (idx < filledCells) {
          fill = theme.color.gold;
          stroke = theme.color.actionEdge;
        }

        return (
          <Rect
            key={idx}
            x={trayPad + col * (cellSize + gap)}
            y={trayPad + row * (cellSize + gap)}
            width={cellSize}
            height={cellSize}
            rx={3}
            fill={fill}
            stroke={transparentBackground ? pizzaSvgColors.strokeInk : stroke}
            strokeWidth={transparentBackground ? 1.8 : 1}
          />
        );
      })}

      {/* Sobreposição sutil de linhas da forma */}
      {totalCells === 10 && (
        <Line
          x1={trayPad}
          y1={trayPad + cellSize / 2}
          x2={trayPad + gridW}
          y2={trayPad + cellSize / 2}
          stroke={theme.color.white}
          strokeWidth={0.8}
          opacity={0.25}
        />
      )}
      </Svg>
    </View>
  );

  const Surface = transparentBackground ? View : GameSurface;

  return (
    <Surface style={transparentBackground ? styles.transparentCard : styles.card}>
      <View style={styles.contentRow}>
        {wholeUnits > 0 && (
          <View style={styles.wholesCluster}>
            {Array.from({ length: Math.min(3, wholeUnits) }, (_, idx) => (
              <View key={`whole-wrap-${idx}`}>
                <Pizza
                  denominator={4}
                  selected={[0, 1, 2, 3]}
                  label={`Pizza inteira ${idx + 1}`}
                  size={64 * visualScale}
                  showSummary={false}
                  topping={topping}
                />
              </View>
            ))}
          </View>
        )}

        <View style={styles.traysCluster}>
          {Array.from({ length: traysToRender }, (_, trayIdx) => renderGridSvg(trayIdx))}
        </View>

        {pizzaDenominator !== undefined && pizzaSlices !== undefined && (
          <Pizza
            denominator={pizzaDenominator}
            selected={Array.from({ length: pizzaSlices }, (_, i) => i)}
            label={`Pizza decimal ${pizzaSlices}/${pizzaDenominator}`}
            size={84 * visualScale}
            showSummary={false}
            topping={topping}
          />
        )}
      </View>

      {(isAreaProduct || traysToRender > 1 || wholeUnits > 0) && (
        <View style={styles.metaPill}>
          <Text style={styles.metaText}>
            {isAreaProduct
              ? `${(factorRows ?? 0) / 10} × ${(factorCols ?? 0) / 10} na malha`
              : traysToRender > 1
                ? `${traysToRender} bandejas iguais`
                : `${wholeUnits} ${wholeUnits === 1 ? "pizza inteira" : "pizzas inteiras"} + parte decimal`}
          </Text>
        </View>
      )}
    </Surface>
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
  transparentCard: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.sm
  },
  contentRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md
  },
  wholesCluster: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs
  },
  traysCluster: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.sm
  },
  metaPill: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1.5,
    borderColor: theme.color.goldBorderSoft
  },
  metaText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.goldInk
  }
});
