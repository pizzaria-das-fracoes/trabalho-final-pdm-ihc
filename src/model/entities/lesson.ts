export type LessonVisualSpec =
  | {
      kind: "clock-roman";
      romanLabel?: string;
      hour?: number;
      minute?: number;
      badgeText: string;
    }
  | {
      kind: "decimal-grid";
      totalCells: 10 | 25 | 100;
      filledCells: number;
      pizzaSlices?: number;
      pizzaDenominator?: number;
      wholeUnits?: number;
      repeatCount?: number;
      factorRows?: number;
      factorCols?: number;
      interactiveGrid?: boolean;
      targetFilled?: number;
    }
  | {
      kind: "decimal-line";
      min: number;
      max: number;
      step: number;
      targetValue: number;
      interactiveLine?: boolean;
      hideTargetLabel?: boolean;
      markerLabel?: string;
    }
  | {
      kind: "place-value";
      boxes: Array<{ label: string; value: string; count?: number }>;
      multiplierLabel?: string;
    }
  | {
      kind: "area-model";
      rows: number;
      cols: number;
      leftLabel: string;
      topLabel: string;
      splitTop?: [string, string];
    }
  | {
      kind: "divisibility-pizza";
      totalSlices: number;
      highlightGroup?: number;
      badgeText: string;
    }
  | {
      kind: "balance-scale";
      leftItems: string[];
      rightValue: string;
      unknownLabel: string;
      mode?: "balance" | "share";
    }
  | {
      kind: "geometry-lines";
      diagram: "ray" | "segment" | "parallel" | "perpendicular";
    }
  | {
      kind: "cartesian-q1";
      maxCoord: number;
      points: Array<{ x: number; y: number; label: string }>;
      interactivePoint?: boolean;
      targetPoint?: { x: number; y: number };
    }
  | {
      kind: "solid-3d";
      shape: "cube" | "pyramid" | "prism";
    }
  | {
      kind: "shapes-scale";
      baseW: number;
      baseH: number;
      scaleFactor: number;
      shapeName: string;
    }
  | {
      kind: "protractor";
      angleDeg: number;
    }
  | {
      kind: "floorplan";
      rooms: Array<{ name: string; widthM: number; heightM: number }>;
    }
  | {
      kind: "bar-chart";
      title: string;
      bars: Array<{ label: string; value: number }>;
    }
  | {
      kind: "spinner";
      segments: Array<{ label: string; count: number; tone: "action" | "success" | "gold" | "magic" }>;
    }
  | {
      kind: "coupon-pizza";
      priceCoins: number;
      discountPercent: number;
      shadedFourthCount: number;
      denominator?: number;
    }
  | {
      kind: "order-ticket";
      title: string;
      badgeText: string;
      rows: Array<{ label: string; value: string; tone?: "action" | "success" | "gold" | "magic" }>;
      highlightFormula?: string;
    }
  | {
      kind: "measure-tool";
      tool: "ruler" | "scale" | "pitcher";
      primaryValue: string;
      secondaryValue?: string;
      badgeText: string;
    }
  | {
      kind: "pictogram";
      title: string;
      itemLabel: string;
      count: number;
      valuePerIcon: number;
      badgeText: string;
    }
  | {
      kind: "kitchen-flow";
      steps: string[];
      badgeText: string;
    };

export type LessonQuestion = {
  id: string;
  prompt: string;
  hint: string;
  explanation: string;
  visual: LessonVisualSpec;
  interaction: "choice" | "cartesian-tap" | "line-tap" | "roman-keyboard" | "numeric-keyboard" | "decimal-keyboard";
  options?: string[];
  expected: string;
};

export type LessonSessionSpec = {
  lessonId: string;
  title: string;
  unitTitle: string;
  questions: LessonQuestion[];
};

// Comparação decimal exata, sem conversão para ponto flutuante.
export const normalizeLessonDecimal = (value: string): string | null => {
  if (!/^\d+(,\d+)?$/.test(value)) return null;
  const [integer, fraction = ""] = value.split(",");
  const whole = integer.replace(/^0+(?=\d)/, "");
  const decimal = fraction.replace(/0+$/, "");
  return decimal ? `${whole},${decimal}` : whole;
};
