import { StyleSheet, Text, View } from "react-native";
import { GameSurface } from "@/view/components/screen";
import type { LessonVisualSpec } from "@/model/entities/lesson";
import type { ToppingId } from "@/model/entities/progress";
import { Pizza } from "@/view/components/pizza";
import { AreaTrayVisual } from "@/view/components/visuals/AreaTrayVisual";
import { BalanceScaleVisual } from "@/view/components/visuals/BalanceScaleVisual";
import { CartesianDeliveryVisual } from "@/view/components/visuals/CartesianDeliveryVisual";
import { ChartsAndChanceVisual } from "@/view/components/visuals/ChartsAndChanceVisual";
import { DecimalGridVisual } from "@/view/components/visuals/DecimalGridVisual";
import { GeometryAndMeasureVisual } from "@/view/components/visuals/GeometryAndMeasureVisual";
import { NumberLineVisual } from "@/view/components/visuals/NumberLineVisual";
import { PizzaClockVisual } from "@/view/components/visuals/PizzaClockVisual";
import { PlaceValueBoxesVisual } from "@/view/components/visuals/PlaceValueBoxesVisual";
import { TicketsAndCouponsVisual } from "@/view/components/visuals/TicketsAndCouponsVisual";
import { theme } from "@/view/theme";

type LessonStageVisualProps = {
  dragEnabled?: boolean;
  transparentGrid?: boolean;
  visual: LessonVisualSpec;
  topping: ToppingId;
  visualScale?: number;
  selectedAnswer: string | null;
  onSelectAnswer?: (value: string) => void;
};

export const LessonStageVisual = ({
  dragEnabled = false,
  transparentGrid = false,
  visual,
  topping,
  selectedAnswer,
  visualScale = 1,
  onSelectAnswer
}: LessonStageVisualProps) => {
  switch (visual.kind) {
    case "clock-roman":
      return (
        <PizzaClockVisual
          visualScale={visualScale}
          romanLabel={visual.romanLabel}
          hour={visual.hour}
          minute={visual.minute}
          badgeText={visual.badgeText}
        />
      );

    case "decimal-grid":
      return (
        <DecimalGridVisual
          transparentBackground={transparentGrid}
          visualScale={visualScale}
          totalCells={visual.totalCells}
          filledCells={visual.filledCells}
          pizzaSlices={visual.pizzaSlices}
          pizzaDenominator={visual.pizzaDenominator}
          wholeUnits={visual.wholeUnits}
          repeatCount={visual.repeatCount}
          factorRows={visual.factorRows}
          factorCols={visual.factorCols}
          topping={topping}
        />
      );

    case "decimal-line":
      return (
        <NumberLineVisual
          dragEnabled={dragEnabled}
          min={visual.min}
          max={visual.max}
          step={visual.step}
          targetValue={visual.targetValue}
          interactiveLine={visual.interactiveLine}
          hideTargetLabel={visual.hideTargetLabel}
          markerLabel={visual.markerLabel}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={onSelectAnswer}
        />
      );

    case "place-value":
      return (
        <PlaceValueBoxesVisual
          boxes={visual.boxes}
          multiplierLabel={visual.multiplierLabel}
        />
      );

    case "area-model":
      return (
        <AreaTrayVisual
          rows={visual.rows}
          cols={visual.cols}
          leftLabel={visual.leftLabel}
          topLabel={visual.topLabel}
          splitTop={visual.splitTop}
        />
      );

    case "divisibility-pizza":
      return (
        <GameSurface style={styles.rowCard}>
          <Pizza
            denominator={Math.min(20, Math.max(2, visual.totalSlices))}
            selected={Array.from(
              { length: Math.min(visual.totalSlices, visual.highlightGroup ?? 1) },
              (_, i) => i
            )}
            label={visual.badgeText}
            size={112}
            showSummary={false}
            topping={topping}
          />
          <View style={styles.badgePill}>
            <Text style={styles.badgePillText}>{visual.badgeText}</Text>
          </View>
        </GameSurface>
      );

    case "balance-scale":
      return (
        <BalanceScaleVisual
          leftItems={visual.leftItems}
          rightValue={visual.rightValue}
          unknownLabel={visual.unknownLabel}
          mode={visual.mode}
        />
      );

    case "geometry-lines":
      return <GeometryAndMeasureVisual kind="geometry-lines" diagram={visual.diagram} />;

    case "cartesian-q1":
      return (
        <CartesianDeliveryVisual
          maxCoord={visual.maxCoord}
          points={visual.points}
          interactivePoint={visual.interactivePoint}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={onSelectAnswer}
        />
      );

    case "solid-3d":
      return <GeometryAndMeasureVisual kind="solid-3d" shape={visual.shape} />;

    case "shapes-scale":
      return (
        <GeometryAndMeasureVisual
          kind="shapes-scale"
          baseW={visual.baseW}
          baseH={visual.baseH}
          scaleFactor={visual.scaleFactor}
          shapeName={visual.shapeName}
        />
      );

    case "protractor":
      return <GeometryAndMeasureVisual kind="protractor" angleDeg={visual.angleDeg} />;

    case "floorplan":
      return <GeometryAndMeasureVisual kind="floorplan" rooms={visual.rooms} />;

    case "bar-chart":
      return <ChartsAndChanceVisual kind="bar-chart" title={visual.title} bars={visual.bars} />;

    case "spinner":
      return <ChartsAndChanceVisual kind="spinner" segments={visual.segments} />;

    case "pictogram":
      return (
        <ChartsAndChanceVisual
          kind="pictogram"
          title={visual.title}
          itemLabel={visual.itemLabel}
          count={visual.count}
          valuePerIcon={visual.valuePerIcon}
          badgeText={visual.badgeText}
        />
      );

    case "coupon-pizza":
      return (
        <TicketsAndCouponsVisual
          kind="coupon-pizza"
          priceCoins={propsOrValue(visual.priceCoins)}
          discountPercent={visual.discountPercent}
          shadedFourthCount={visual.shadedFourthCount}
          denominator={visual.denominator}
          topping={topping}
        />
      );

    case "order-ticket":
      return (
        <TicketsAndCouponsVisual
          kind="order-ticket"
          title={visual.title}
          badgeText={visual.badgeText}
          rows={visual.rows}
          highlightFormula={visual.highlightFormula}
        />
      );

    case "measure-tool":
      return (
        <TicketsAndCouponsVisual
          kind="measure-tool"
          tool={visual.tool}
          primaryValue={visual.primaryValue}
          secondaryValue={visual.secondaryValue}
          badgeText={visual.badgeText}
        />
      );

    case "kitchen-flow":
      return (
        <TicketsAndCouponsVisual
          kind="kitchen-flow"
          steps={visual.steps}
          badgeText={visual.badgeText}
        />
      );
  }
};

const propsOrValue = (value: number): number => value;

const styles = StyleSheet.create({
  rowCard: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 2,
    borderColor: theme.color.outlineVariant,
    gap: theme.space.lg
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
