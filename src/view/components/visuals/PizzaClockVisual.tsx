import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type PizzaClockVisualProps = {
  romanLabel?: string;
  hour?: number;
  minute?: number;
  badgeText: string;
  visualScale?: number;
};

export const PizzaClockVisual = ({
  romanLabel,
  hour,
  minute,
  badgeText,
  visualScale = 1
}: PizzaClockVisualProps) => {
  const hasClockHands = hour !== undefined;
  const hourVal = hour ?? 0;
  const minVal = minute ?? 0;
  const hourAngle = ((hourVal % 12) + minVal / 60) * 30 - 90;
  const minAngle = minVal * 6 - 90;
  const hourRad = (hourAngle * Math.PI) / 180;
  const minRad = (minAngle * Math.PI) / 180;

  if (!hasClockHands && romanLabel) return (
    <GameSurface style={styles.card} accessible accessibilityRole="image" accessibilityLabel={`${badgeText}: ${romanLabel}`}>
      <Svg width="100%" height={180 * visualScale} viewBox="0 0 280 180">
        <Path d="M25 65 L173 24 L254 77 L105 121 Z" fill={theme.color.goldSoft} stroke={pizzaSvgColors.strokeInk} strokeWidth={3} strokeLinejoin="round" />
        <Path d="M25 65 V93 L105 151 V121 Z" fill={theme.color.woodLight} stroke={pizzaSvgColors.strokeInk} strokeWidth={3} />
        <Path d="M105 121 L254 77 V105 L105 151 Z" fill={theme.color.woodMid} stroke={pizzaSvgColors.strokeInk} strokeWidth={3} />
        <Path d="M35 68 L174 32 L243 77 L105 113 Z" fill="none" stroke={theme.color.woodMid} strokeWidth={2} />
        <Rect x={93} y={52} width={94} height={52} rx={6} fill={theme.color.surface} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
        <SvgText x={140} y={68} fontSize={10} textAnchor="middle" fill={theme.color.onSurface}>PEDIDO</SvgText>
        <SvgText x={140} y={91} fontSize={23} fontWeight="bold" textAnchor="middle" fill={theme.color.action}>{romanLabel}</SvgText>
      </Svg>
    </GameSurface>
  );
  return (
    <GameSurface style={styles.card}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={`${badgeText}${romanLabel ? ` ${romanLabel}` : ""}`}
      >
        <Svg width={196 * visualScale} height={146 * visualScale} viewBox="0 0 196 146">
        {/* Alça e pá de madeira de pizzaria */}
        <Rect
          x={90}
          y={114}
          width={16}
          height={26}
          rx={6}
          fill={theme.color.woodMid}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={2.2}
        />
        <Circle
          cx={98}
          cy={132}
          r={2.8}
          fill={theme.color.surfaceLow}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={1.4}
        />

        {/* Sombra da bandeja */}
        <Circle cx={98} cy={68} r={59} fill={pizzaSvgColors.trayShadow} />
        {/* Borda da massa assada */}
        <Circle
          cx={98}
          cy={64}
          r={56}
          fill={pizzaSvgColors.crustOuter}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={2.8}
        />
        {/* Queijo dourado */}
        <Circle
          cx={98}
          cy={64}
          r={46}
          fill={pizzaSvgColors.crustInner}
          stroke={pizzaSvgColors.strokeInk}
          strokeWidth={1.8}
        />

        {/* 12 marcas de fatias */}
        {Array.from({ length: 12 }, (_, idx) => {
          const rad = (idx * 30 * Math.PI) / 180;
          const isQuarter = idx % 3 === 0;
          return (
            <Line
              key={idx}
              x1={98 + Math.cos(rad) * (isQuarter ? 28 : 36)}
              y1={64 + Math.sin(rad) * (isQuarter ? 28 : 36)}
              x2={98 + Math.cos(rad) * 46}
              y2={64 + Math.sin(rad) * 46}
              stroke={pizzaSvgColors.crustSpeck}
              strokeWidth={isQuarter ? 1.8 : 1.1}
              opacity={0.7}
            />
          );
        })}

        {/* Pepperonis e folhas de manjericão */}
        <Circle cx={68} cy={46} r={5} fill={pizzaSvgColors.pepperoniRed} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.2} />
        <Circle cx={128} cy={46} r={5} fill={pizzaSvgColors.pepperoniRed} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.2} />
        <Ellipse cx={70} cy={83} rx={5.2} ry={3.2} transform="rotate(-28 70 83)" fill={pizzaSvgColors.basilFill} stroke={pizzaSvgColors.oliveInk} strokeWidth={1.2} />
        <Ellipse cx={126} cy={83} rx={5.2} ry={3.2} transform="rotate(28 126 83)" fill={pizzaSvgColors.basilFill} stroke={pizzaSvgColors.oliveInk} strokeWidth={1.2} />

        {/* Pontos cardeais romanos */}
        <SvgText x={98} y={31} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill={pizzaSvgColors.strokeInk}>
          XII
        </SvgText>
        <SvgText x={134} y={68} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill={pizzaSvgColors.strokeInk}>
          III
        </SvgText>
        <SvgText x={98} y={103} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill={pizzaSvgColors.strokeInk}>
          VI
        </SvgText>
        <SvgText x={62} y={68} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill={pizzaSvgColors.strokeInk}>
          IX
        </SvgText>

        {hasClockHands ? (
          <G>
            <Line
              x1={98}
              y1={64}
              x2={98 + Math.cos(hourRad) * 23}
              y2={64 + Math.sin(hourRad) * 23}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <Line
              x1={98}
              y1={64}
              x2={98 + Math.cos(minRad) * 33}
              y2={64 + Math.sin(minRad) * 33}
              stroke={theme.color.action}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <Circle
              cx={98}
              cy={64}
              r={4.8}
              fill={theme.color.hudBg}
              stroke={theme.color.gold}
              strokeWidth={1.5}
            />
          </G>
        ) : (
          <G>
            {/* Placa estilo caixa/mesa da pizzaria */}
            <Rect
              x={52}
              y={47}
              width={92}
              height={34}
              rx={10}
              fill={theme.color.hudBg}
              stroke={theme.color.gold}
              strokeWidth={2}
            />
            <Path
              d="M58 51 H138"
              stroke={theme.color.woodLight}
              strokeWidth={1.2}
              opacity={0.45}
            />
            <SvgText
              x={98}
              y={70}
              textAnchor="middle"
              fontSize={16}
              fontWeight="bold"
              fill={theme.color.hudGold}
            >
              {romanLabel ?? badgeText}
            </SvgText>
          </G>
        )}
        </Svg>
      </View>

      <View style={styles.badgePill}>
        <Text style={styles.badgePillText}>{badgeText}</Text>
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
