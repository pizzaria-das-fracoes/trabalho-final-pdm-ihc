import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import type { ToppingId } from "@/model/entities/progress";
import { Pizza } from "@/view/components/pizza";
import { pizzaSvgColors, theme, unitThemeColors } from "@/view/theme";

type CouponPizzaProps = {
  kind: "coupon-pizza";
  priceCoins: number;
  discountPercent: number;
  shadedFourthCount: number;
  denominator?: number;
  topping: ToppingId;
};

type OrderTicketProps = {
  kind: "order-ticket";
  title: string;
  badgeText: string;
  rows: Array<{ label: string; value: string; tone?: "action" | "success" | "gold" | "magic" }>;
  highlightFormula?: string;
};

type MeasureToolProps = {
  kind: "measure-tool";
  tool: "ruler" | "scale" | "pitcher";
  primaryValue: string;
  secondaryValue?: string;
  badgeText: string;
};

type KitchenFlowProps = {
  kind: "kitchen-flow";
  steps: string[];
  badgeText: string;
};

type TicketsAndCouponsVisualProps =
  | CouponPizzaProps
  | OrderTicketProps
  | MeasureToolProps
  | KitchenFlowProps;

export const TicketsAndCouponsVisual = (props: TicketsAndCouponsVisualProps) => {
  switch (props.kind) {
    case "coupon-pizza": {
      const denominator = Math.max(2, props.denominator ?? 4);
      const selected = Array.from(
        { length: Math.min(denominator, Math.max(0, props.shadedFourthCount)) },
        (_, i) => i
      );
      return (
        <View style={styles.rowCard}>
          <Pizza
            denominator={denominator}
            selected={selected}
            label={`Desconto de ${props.discountPercent}%`}
            size={92}
            showSummary={false}
            topping={props.topping}
          />
          <View style={styles.couponTicket}>
            <Text style={styles.couponKicker}>CUPOM PIZZARIA</Text>
            <Text style={styles.couponPrice}>{props.priceCoins} Queijos</Text>
            <View style={styles.couponOffPill}>
              <Text style={styles.couponOff}>{props.discountPercent}% OFF</Text>
            </View>
          </View>
        </View>
      );
    }

    case "order-ticket":
      return (
        <View style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <Text style={styles.ticketTitle}>{props.title}</Text>
            <View style={styles.ticketBadge}>
              <Text style={styles.ticketBadgeText}>{props.badgeText}</Text>
            </View>
          </View>

          <View style={styles.ticketRows}>
            {props.rows.map((row, idx) => {
              const tonePalette = row.tone ? unitThemeColors[row.tone] : null;
              return (
                <View
                  key={`${row.label}-${idx}`}
                  style={[
                    styles.ticketRow,
                    tonePalette && {
                      backgroundColor: tonePalette.softBg,
                      borderColor: tonePalette.border
                    }
                  ]}
                >
                  <Text style={styles.ticketRowLabel}>{row.label}</Text>
                  <Text
                    style={[
                      styles.ticketRowValue,
                      tonePalette && { color: tonePalette.ink }
                    ]}
                  >
                    {row.value}
                  </Text>
                </View>
              );
            })}
          </View>

          {props.highlightFormula && (
            <View style={styles.formulaBox}>
              <Text style={styles.formulaText}>{props.highlightFormula}</Text>
            </View>
          )}
        </View>
      );

    case "measure-tool":
      return (
        <GameSurface style={styles.card}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={`${props.badgeText}: ${props.primaryValue}`}
          >
            <Svg width={204} height={112} viewBox="0 0 204 112">
            {props.tool === "ruler" && (
              <G>
                <Rect
                  x={14}
                  y={32}
                  width={176}
                  height={46}
                  rx={10}
                  fill={theme.color.goldSoft}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={2.2}
                />
                {Array.from({ length: 11 }, (_, idx) => {
                  const x = 26 + idx * 15;
                  const tall = idx % 5 === 0;
                  return (
                    <Line
                      key={idx}
                      x1={x}
                      y1={32}
                      x2={x}
                      y2={tall ? 52 : 44}
                      stroke={pizzaSvgColors.strokeInk}
                      strokeWidth={tall ? 2 : 1.3}
                    />
                  );
                })}
                <SvgText x={102} y={68} textAnchor="middle" fontSize={14} fontWeight="bold" fill={theme.color.onSurface}>
                  {props.primaryValue}
                </SvgText>
              </G>
            )}

            {props.tool === "scale" && (
              <G>
                <Path
                  d="M66 30 H138 L128 46 H76 Z"
                  fill={theme.color.woodLight}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
                <Rect
                  x={88}
                  y={46}
                  width={28}
                  height={10}
                  fill={theme.color.woodMid}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={1.8}
                />
                <Rect
                  x={52}
                  y={56}
                  width={100}
                  height={44}
                  rx={14}
                  fill={theme.color.action}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={2.4}
                />
                <Rect
                  x={68}
                  y={66}
                  width={68}
                  height={24}
                  rx={7}
                  fill={theme.color.surface}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={1.6}
                />
                <SvgText x={102} y={83} textAnchor="middle" fontSize={13} fontWeight="bold" fill={theme.color.onSurface}>
                  {props.primaryValue}
                </SvgText>
              </G>
            )}

            {props.tool === "pitcher" && (
              <G>
                <Path
                  d="M138 36 C160 36 160 76 138 76"
                  fill="none"
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <Rect
                  x={64}
                  y={20}
                  width={74}
                  height={78}
                  rx={12}
                  fill={theme.color.skySoft}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={2.4}
                />
                <Rect
                  x={66}
                  y={52}
                  width={70}
                  height={44}
                  rx={10}
                  fill={theme.color.goldSoft}
                />
                {[36, 52, 68, 82].map((y, idx) => (
                  <Line
                    key={idx}
                    x1={74}
                    y1={y}
                    x2={idx % 2 === 0 ? 94 : 86}
                    y2={y}
                    stroke={pizzaSvgColors.strokeInk}
                    strokeWidth={1.8}
                    strokeLinecap="round"
                  />
                ))}
                <SvgText x={108} y={76} textAnchor="middle" fontSize={13} fontWeight="bold" fill={theme.color.onSurface}>
                  {props.primaryValue}
                </SvgText>
              </G>
            )}
            </Svg>
          </View>

          <View style={styles.measureMetaRow}>
            <View style={styles.badgePill}>
              <Text style={styles.badgePillText}>{props.badgeText}</Text>
            </View>
            {props.secondaryValue && (
              <Text style={styles.secondaryMeasureText}>{props.secondaryValue}</Text>
            )}
          </View>
        </GameSurface>
      );

    case "kitchen-flow":
      return (
        <GameSurface style={styles.card}>
          <View style={styles.flowRow}>
            {props.steps.map((step, idx) => (
              <View key={`${step}-${idx}`} style={styles.flowCluster}>
                <View style={styles.flowStepBox}>
                  <Text style={styles.flowStepIndex}>Passo {idx + 1}</Text>
                  <Text style={styles.flowStepLabel}>{step}</Text>
                </View>
                {idx < props.steps.length - 1 && <Text style={styles.flowArrow}>→</Text>}
              </View>
            ))}
          </View>
          <View style={styles.badgePill}>
            <Text style={styles.badgePillText}>{props.badgeText}</Text>
          </View>
        </GameSurface>
      );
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
    gap: theme.space.md
  },
  couponTicket: {
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: theme.color.success,
    alignItems: "center",
    gap: theme.space.xs
  },
  couponKicker: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 10.5,
    color: theme.color.successInk
  },
  couponPrice: {
    fontFamily: theme.font.display,
    fontSize: 16.5,
    color: theme.color.onSurface
  },
  couponOffPill: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.successSoft
  },
  couponOff: {
    fontFamily: theme.font.display,
    fontSize: 12.5,
    color: theme.color.successInk
  },
  ticketCard: {
    width: "100%",
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderColor: theme.color.goldBorderSoft,
    gap: theme.space.sm
  },
  ticketHeader: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.xs,
    borderBottomWidth: 1.5,
    borderBottomColor: theme.color.outlineVariant,
    paddingBottom: theme.space.xs
  },
  ticketTitle: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.onSurface
  },
  ticketBadge: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1,
    borderColor: theme.color.goldBorderSoft
  },
  ticketBadgeText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11,
    color: theme.color.goldInk
  },
  ticketRows: {
    gap: theme.space.xs
  },
  ticketRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.sm,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.sm,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1,
    borderColor: theme.color.outlineVariant
  },
  ticketRowLabel: {
    flex: 1,
    fontFamily: theme.font.bodyBold,
    fontSize: 12.5,
    color: theme.color.onSurface
  },
  ticketRowValue: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.action
  },
  formulaBox: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.magicSoft,
    borderWidth: 1.5,
    borderColor: theme.color.magicBorderSoft,
    alignItems: "center"
  },
  formulaText: {
    fontFamily: theme.font.display,
    fontSize: 14,
    color: theme.color.magicInk,
    textAlign: "center"
  },
  measureMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs
  },
  secondaryMeasureText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12,
    color: theme.color.onSurfaceMuted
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
  flowRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xs
  },
  flowCluster: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs
  },
  flowStepBox: {
    minWidth: 78,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.actionBorderSoft,
    alignItems: "center",
    gap: theme.space.xxs
  },
  flowStepIndex: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 10,
    color: theme.color.action
  },
  flowStepLabel: {
    fontFamily: theme.font.display,
    fontSize: 12.5,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  flowArrow: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.onSurfaceMuted
  }
});
