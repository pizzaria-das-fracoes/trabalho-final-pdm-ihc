import { StyleSheet, View } from "react-native";
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from "react-native-svg";
import type { TrailIconKind } from "@/model/entities/curriculum";
import type { MinigameId } from "@/model/entities/game";
import type { MemoryDifficulty } from "@/model/entities/progress";
import {
  avatarSvgColors,
  monsterSvgColors,
  pizzaSvgColors,
  theme
} from "@/view/theme";

export type ArtworkKind = MinigameId;

type MinigameArtworkProps = {
  kind: ArtworkKind;
  size?: number;
};

export const MinigameArtwork = ({ kind, size = 78 }: MinigameArtworkProps) => {
  const renderScene = () => {
    switch (kind) {
      case "kitchen":
      case "pizza":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.accentSoft} stroke={theme.color.actionBorderSoft} strokeWidth={2.5} />
            <Rect x={14} y={64} width={72} height={22} rx={6} fill={theme.color.woodMid} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M18 18h64v12a6 6 0 0 1-12 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0V18z" fill={theme.color.action} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Circle cx={50} cy={52} r={22} fill={pizzaSvgColors.crustInner} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.4} />
            <Path d="M50 30 L50 52 L72 52 A22 22 0 0 0 50 30 Z" fill={pizzaSvgColors.pepperoniRed} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
            <Circle cx={42} cy={46} r={3.5} fill={pizzaSvgColors.pepperoniRed} />
            <Circle cx={45} cy={60} r={3.5} fill={pizzaSvgColors.basilFill} />
            <Circle cx={59} cy={43} r={3.2} fill={pizzaSvgColors.crustInner} />
          </G>
        );
      case "monster":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.monsterBelly} stroke={theme.color.monsterEdge} strokeWidth={2.5} />
            <Path d="M32 22l4-10 8 9M68 22l-4-10-8 9" fill={monsterSvgColors.horn} stroke={monsterSvgColors.ink} strokeWidth={2} />
            <Circle cx={50} cy={48} r={26} fill={monsterSvgColors.body} stroke={monsterSvgColors.ink} strokeWidth={2.5} />
            <Circle cx={41} cy={40} r={6} fill={monsterSvgColors.eyeWhite} stroke={monsterSvgColors.ink} strokeWidth={1.8} />
            <Circle cx={59} cy={40} r={6} fill={monsterSvgColors.eyeWhite} stroke={monsterSvgColors.ink} strokeWidth={1.8} />
            <Circle cx={42} cy={40} r={2.5} fill={monsterSvgColors.ink} />
            <Circle cx={58} cy={40} r={2.5} fill={monsterSvgColors.ink} />
            <Path d="M34 52c6 12 26 12 32 0Z" fill={monsterSvgColors.mouth} />
            <Path d="M52 54l24 6-10 18-14-24z" fill={pizzaSvgColors.crustInner} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Circle cx={63} cy={63} r={3.2} fill={pizzaSvgColors.pepperoniRed} />
          </G>
        );
      case "sequence":
      case "memory":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.successSoft} stroke={theme.color.successBorderSoft} strokeWidth={2.5} />
            <G transform="rotate(-8 34 50)">
              <Rect x={16} y={24} width={34} height={48} rx={8} fill={theme.color.surface} stroke={theme.color.onSurface} strokeWidth={2.2} />
              <Circle cx={33} cy={44} r={11} fill={pizzaSvgColors.crustInner} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
              <Path d="M33 33 A11 11 0 0 1 33 55 Z" fill={theme.color.action} />
            </G>
            <G transform="rotate(8 64 52)">
              <Rect x={48} y={26} width={34} height={48} rx={8} fill={theme.color.goldSoft} stroke={theme.color.onSurface} strokeWidth={2.2} />
              <SvgText x={65} y={56} textAnchor="middle" fontSize={18} fontWeight="bold" fill={theme.color.onSurface}>
                1/2
              </SvgText>
            </G>
          </G>
        );
      case "equivalent":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.magicSoft} stroke={theme.color.magicBorderSoft} strokeWidth={2.5} />
            <Circle cx={29} cy={52} r={16} fill={pizzaSvgColors.dough} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M29 36 A16 16 0 0 1 29 68 Z" fill={theme.color.magic} />
            <Circle cx={71} cy={52} r={16} fill={pizzaSvgColors.dough} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M71 36 A16 16 0 0 1 71 68 Z" fill={theme.color.action} />
            <Line x1={71} y1={36} x2={71} y2={68} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.6} />
            <Line x1={55} y1={52} x2={87} y2={52} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.6} />
            <SvgText x={50} y={57} textAnchor="middle" fontSize={18} fontWeight="bold" fill={theme.color.magicInk}>
              =
            </SvgText>
            <Path d="M50 16l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill={theme.color.gold} />
          </G>
        );
      case "quantity":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.errorSoft} stroke={theme.color.errorBorderSoft} strokeWidth={2.5} />
            <Path d="M20 54h60l-6 24H26l-6-24z" fill={theme.color.woodLight} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.2} />
            <Rect x={16} y={48} width={68} height={8} rx={4} fill={theme.color.woodMid} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Circle cx={34} cy={42} r={10} fill={pizzaSvgColors.tomatoFill} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Circle cx={51} cy={38} r={11} fill={pizzaSvgColors.tomatoFill} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Circle cx={67} cy={43} r={10} fill={pizzaSvgColors.tomatoFill} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M48 25l3 5 4-4-2 6" stroke={theme.color.success} strokeWidth={2.5} fill="none" />
          </G>
        );
      case "compare":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.goldSoft} stroke={theme.color.goldBorderSoft} strokeWidth={2.5} />
            <Line x1={50} y1={24} x2={50} y2={76} stroke={pizzaSvgColors.strokeInk} strokeWidth={3} strokeLinecap="round" />
            <Line x1={22} y1={38} x2={78} y2={30} stroke={pizzaSvgColors.strokeInk} strokeWidth={3} strokeLinecap="round" />
            <Rect x={34} y={76} width={32} height={7} rx={3.5} fill={theme.color.woodDark} />
            <Circle cx={25} cy={52} r={13} fill={pizzaSvgColors.crustInner} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M25 39 A13 13 0 1 1 12 52 L25 52 Z" fill={theme.color.action} />
            <Circle cx={75} cy={44} r={13} fill={pizzaSvgColors.dough} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M75 31 A13 13 0 0 1 88 44 L75 44 Z" fill={theme.color.success} />
          </G>
        );
      case "number-line":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.skySoft} stroke={theme.color.skyBorder} strokeWidth={2.5} />
            <Rect x={12} y={62} width={76} height={14} rx={7} fill={theme.color.hudBg} />
            <Line x1={20} y1={69} x2={80} y2={69} stroke={theme.color.gold} strokeWidth={2} strokeDasharray="5 4" />
            <Circle cx={22} cy={69} r={3.5} fill={theme.color.white} />
            <Circle cx={50} cy={69} r={4} fill={theme.color.gold} />
            <Circle cx={78} cy={69} r={3.5} fill={theme.color.white} />
            <Path d="M28 52h28l6-12h-8v-6h11l6 12v6H28v-0z" fill={theme.color.action} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Rect x={26} y={36} width={16} height={11} rx={3} fill={theme.color.gold} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.8} />
            <Circle cx={34} cy={55} r={6} fill={theme.color.hudBg} stroke={theme.color.white} strokeWidth={1.8} />
            <Circle cx={58} cy={55} r={6} fill={theme.color.hudBg} stroke={theme.color.white} strokeWidth={1.8} />
          </G>
        );
      case "decimal":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.surfaceLow} stroke={theme.color.hudBorder} strokeWidth={2.5} />
            <Rect x={16} y={20} width={68} height={30} rx={8} fill={theme.color.hudBg} stroke={theme.color.hudBorder} strokeWidth={2} />
            <SvgText x={50} y={41} textAnchor="middle" fontSize={18} fontWeight="bold" fill={theme.color.hudGold}>
              0,25
            </SvgText>
            <Circle cx={50} cy={68} r={14} fill={pizzaSvgColors.dough} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M50 54 A14 14 0 0 1 64 68 L50 68 Z" fill={theme.color.action} />
            <Line x1={50} y1={54} x2={50} y2={82} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.5} />
            <Line x1={36} y1={68} x2={64} y2={68} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.5} />
          </G>
        );
      case "operations":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.magicSoft} stroke={theme.color.magicBorderSoft} strokeWidth={2.5} />
            <Rect x={14} y={62} width={72} height={14} rx={7} fill={theme.color.hudBg} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Circle cx={24} cy={69} r={3} fill={theme.color.hudGold} />
            <Circle cx={50} cy={69} r={3} fill={theme.color.hudGold} />
            <Circle cx={76} cy={69} r={3} fill={theme.color.hudGold} />
            <Circle cx={30} cy={42} r={13} fill={pizzaSvgColors.dough} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M30 29 A13 13 0 0 1 30 55 Z" fill={theme.color.action} />
            <SvgText x={50} y={47} textAnchor="middle" fontSize={17} fontWeight="bold" fill={theme.color.magicInk}>
              +
            </SvgText>
            <Circle cx={70} cy={42} r={13} fill={pizzaSvgColors.dough} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
            <Path d="M70 29 A13 13 0 0 1 82 36 L70 42 Z" fill={theme.color.success} />
          </G>
        );
      case "boss":
      case "arcade":
        return (
          <G>
            <Rect x={6} y={6} width={88} height={88} rx={20} fill={theme.color.goldSoft} stroke={theme.color.gold} strokeWidth={2.5} />
            <Path d="M22 68L26 36l16 12 8-18 8 18 16-12 4 32H22z" fill={avatarSvgColors.crownGold} stroke={avatarSvgColors.ink} strokeWidth={2.4} strokeLinejoin="round" />
            <Circle cx={50} cy={26} r={5} fill={theme.color.action} stroke={avatarSvgColors.ink} strokeWidth={1.8} />
            <Path d="M52 46l-6 10h6l-4 9" stroke={theme.color.action} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
    }
  };

  return (
    <View style={styles.box}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {renderScene()}
      </Svg>
    </View>
  );
};

type MemoryDifficultyArtworkProps = {
  difficulty: MemoryDifficulty;
  size?: number;
};

export const MemoryDifficultyArtwork = ({
  difficulty,
  size = 56
}: MemoryDifficultyArtworkProps) => {
  const accent =
    difficulty === "facil"
      ? theme.color.success
      : difficulty === "medio"
        ? theme.color.action
        : difficulty === "dificil"
          ? theme.color.magic
          : theme.color.gold;
  const softBg =
    difficulty === "facil"
      ? theme.color.successSoft
      : difficulty === "medio"
        ? theme.color.accentSoft
        : difficulty === "dificil"
          ? theme.color.magicSoft
          : theme.color.goldSoft;
  const label =
    difficulty === "facil"
      ? "3×"
      : difficulty === "medio"
        ? "6×"
        : difficulty === "dificil"
          ? "8×"
          : "0,5";

  return (
    <Svg width={size} height={size} viewBox="0 0 72 72">
      <Rect x={4} y={4} width={64} height={64} rx={16} fill={softBg} stroke={accent} strokeWidth={2.4} />
      <Rect x={14} y={18} width={22} height={34} rx={5} fill={theme.color.surface} stroke={theme.color.onSurface} strokeWidth={2} />
      <Rect x={36} y={20} width={22} height={34} rx={5} fill={accent} stroke={theme.color.onSurface} strokeWidth={2} />
      <SvgText x={47} y={42} textAnchor="middle" fontSize={12} fontWeight="bold" fill={theme.color.white}>
        {label}
      </SvgText>
    </Svg>
  );
};

type PadlockIconProps = {
  size?: number;
  color?: string;
};

export const PadlockIcon = ({
  size = 13,
  color = theme.color.onSurfaceMuted
}: PadlockIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      d="M7 10V7a5 5 0 0 1 10 0v3"
      fill="none"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <Rect x={5} y={10} width={14} height={11} rx={3} fill={color} />
    <Circle cx={12} cy={15.5} r={1.6} fill={theme.color.surface} />
  </Svg>
);

type TrailNodeIconProps = {
  kind: TrailIconKind;
  locked?: boolean;
  color?: string;
  size?: number;
};

export const TrailNodeIcon = ({
  kind,
  locked = false,
  color,
  size = 32
}: TrailNodeIconProps) => {
  const ink = color ?? (locked ? theme.color.onSurfaceMuted : theme.color.white);

  const renderPizzaBase = (sliceAngle: "quarter" | "half" | "three-quarter" | "whole" = "quarter") => (
    <G>
      <Circle cx={16} cy={16} r={11} fill="none" stroke={ink} strokeWidth={2.4} />
      {sliceAngle === "quarter" && (
        <Path d="M16 5 L16 16 L27 16 A11 11 0 0 0 16 5 Z" fill={ink} opacity={0.35} />
      )}
      {sliceAngle === "half" && (
        <Path d="M16 5 A11 11 0 0 1 16 27 Z" fill={ink} opacity={0.35} />
      )}
      {sliceAngle === "three-quarter" && (
        <Path d="M16 16 L16 5 A11 11 0 1 1 5 16 Z" fill={ink} opacity={0.35} />
      )}
      {sliceAngle === "whole" && <Circle cx={16} cy={16} r={8.5} fill={ink} opacity={0.22} />}
    </G>
  );

  const glyph = (): React.JSX.Element => {
    switch (kind) {
      case "clock-roman":
        return (
          <G>
            {renderPizzaBase("quarter")}
            <Line x1={16} y1={16} x2={16} y2={9.5} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={16} y1={16} x2={22} y2={16} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Circle cx={16} cy={16} r={1.8} fill={ink} />
          </G>
        );
      case "decimal-grid":
        return (
          <G>
            <Rect x={5} y={5} width={22} height={22} rx={4} fill="none" stroke={ink} strokeWidth={2.2} />
            <Rect x={8} y={8} width={7} height={7} rx={1.5} fill={ink} />
            <Rect x={17} y={8} width={7} height={7} rx={1.5} fill={ink} opacity={0.45} />
            <Rect x={8} y={17} width={7} height={7} rx={1.5} fill={ink} opacity={0.45} />
            <Rect x={17} y={17} width={7} height={7} rx={1.5} fill={ink} />
          </G>
        );
      case "decimal-line":
      case "number-line":
        return (
          <G>
            <Path d="M16 5l7 11H9l7-11z" fill={ink} opacity={0.35} stroke={ink} strokeWidth={2} strokeLinejoin="round" />
            <Line x1={5} y1={23} x2={27} y2={23} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Circle cx={8} cy={23} r={2.2} fill={ink} />
            <Circle cx={16} cy={23} r={2.8} fill={ink} />
            <Circle cx={24} cy={23} r={2.2} fill={ink} />
          </G>
        );
      case "place-value":
        return (
          <G>
            <Polygon points="6,11 16,6 26,11 16,16" fill={ink} opacity={0.35} stroke={ink} strokeWidth={2} strokeLinejoin="round" />
            <Path d="M6 16l10 5 10-5" fill="none" stroke={ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M6 21l10 5 10-5" fill="none" stroke={ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case "rounding":
        return (
          <G>
            {renderPizzaBase("three-quarter")}
            <Line x1={16} y1={5} x2={16} y2={27} stroke={ink} strokeWidth={1.8} />
            <Line x1={5} y1={16} x2={27} y2={16} stroke={ink} strokeWidth={1.8} />
            <Circle cx={11} cy={11} r={1.8} fill={ink} />
          </G>
        );
      case "compare-decimal":
      case "compare":
        return (
          <G>
            <Line x1={16} y1={6} x2={16} y2={26} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={6} y1={11} x2={26} y2={11} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Circle cx={8.5} cy={19} r={4} fill={ink} opacity={0.35} stroke={ink} strokeWidth={1.8} />
            <Circle cx={23.5} cy={19} r={4} fill="none" stroke={ink} strokeWidth={1.8} />
            <Path d="M23.5 15 A4 4 0 0 1 27.5 19 L23.5 19 Z" fill={ink} />
          </G>
        );
      case "natural-ops":
      case "decimal-ops":
        return (
          <G>
            <Path d="M7 22L15 7l9 15H7z" fill={ink} opacity={0.32} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
            <Circle cx={14} cy={17} r={1.6} fill={ink} />
            <Line x1={23} y1={8} x2={23} y2={14} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={20} y1={11} x2={26} y2={11} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
          </G>
        );
      case "area-model":
      case "decimal-mul":
        return (
          <G>
            <Rect x={5} y={7} width={22} height={18} rx={3} fill={ink} opacity={0.22} stroke={ink} strokeWidth={2.2} />
            <Line x1={16} y1={7} x2={16} y2={25} stroke={ink} strokeWidth={1.8} />
            <Line x1={5} y1={16} x2={27} y2={16} stroke={ink} strokeWidth={1.8} />
            <Circle cx={10.5} cy={11.5} r={1.8} fill={ink} />
            <Circle cx={21.5} cy={20.5} r={1.8} fill={ink} />
          </G>
        );
      case "zero-div":
      case "decimal-div":
        return (
          <G>
            {renderPizzaBase("half")}
            <Line x1={6} y1={24} x2={26} y2={8} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Circle cx={23} cy={9} r={3} fill={ink} />
          </G>
        );
      case "word-steps":
        return (
          <G>
            <Rect x={6} y={5} width={20} height={22} rx={3} fill="none" stroke={ink} strokeWidth={2.2} />
            <Circle cx={11} cy={12} r={2.2} fill={ink} />
            <Line x1={15} y1={12} x2={22} y2={12} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
            <Circle cx={11} cy={19} r={2.2} fill={ink} opacity={0.65} />
            <Line x1={15} y1={19} x2={22} y2={19} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
          </G>
        );
      case "powers":
        return (
          <G>
            <Path d="M6 25v-9a10 10 0 0 1 20 0v9H6z" fill={ink} opacity={0.25} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
            <Path d="M11 25v-5a5 5 0 0 1 10 0v5" fill="none" stroke={ink} strokeWidth={2} />
            <Circle cx={16} cy={19} r={2} fill={ink} />
          </G>
        );
      case "primes":
        return (
          <G>
            {renderPizzaBase("whole")}
            <Circle cx={13} cy={13} r={2} fill={ink} />
            <Circle cx={20} cy={14} r={1.7} fill={ink} />
            <Circle cx={15} cy={20} r={2} fill={ink} />
          </G>
        );
      case "factors":
      case "divisibility":
        return (
          <G>
            <Circle cx={16} cy={16} r={10.5} fill="none" stroke={ink} strokeWidth={2.2} />
            <Line x1={16} y1={5.5} x2={16} y2={26.5} stroke={ink} strokeWidth={1.8} />
            <Line x1={5.5} y1={16} x2={26.5} y2={16} stroke={ink} strokeWidth={1.8} />
            <Path d="M16 5.5 L16 16 L26.5 16 A10.5 10.5 0 0 0 16 5.5 Z" fill={ink} opacity={0.45} />
          </G>
        );
      case "parentheses":
        return (
          <G>
            <Path d="M9 7c-3 4-3 14 0 18" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" />
            <Path d="M23 7c3 4 3 14 0 18" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" />
            <Path d="M12 20l4-9 4 9h-8z" fill={ink} />
          </G>
        );
      case "pizza":
        return (
          <G>
            {renderPizzaBase("quarter")}
            <Circle cx={12} cy={13} r={2} fill={ink} />
            <Circle cx={13} cy={20} r={1.8} fill={ink} />
            <Circle cx={20} cy={20} r={2} fill={ink} />
          </G>
        );
      case "equivalent":
        return (
          <G>
            <Circle cx={10.5} cy={16} r={6} fill="none" stroke={ink} strokeWidth={2} />
            <Path d="M10.5 10 A6 6 0 0 1 10.5 22 Z" fill={ink} />
            <Circle cx={21.5} cy={16} r={6} fill="none" stroke={ink} strokeWidth={2} />
            <Path d="M21.5 10 A6 6 0 0 1 21.5 22 Z" fill={ink} opacity={0.65} />
            <Line x1={15.5} y1={16} x2={27.5} y2={16} stroke={ink} strokeWidth={1.4} />
          </G>
        );
      case "memory":
        return (
          <G>
            <Rect x={6} y={7} width={12} height={16} rx={2.5} fill={ink} opacity={0.3} stroke={ink} strokeWidth={2} />
            <Rect x={14} y={9} width={12} height={16} rx={2.5} fill="none" stroke={ink} strokeWidth={2.2} />
            <Path d="M17 20l3-6 3 6h-6z" fill={ink} />
          </G>
        );
      case "quantity":
        return (
          <G>
            <Path d="M6 16h20l-2.5 9h-15L6 16z" fill={ink} opacity={0.3} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
            <Circle cx={12} cy={12} r={3.2} fill={ink} />
            <Circle cx={20} cy={12} r={3.2} fill={ink} opacity={0.75} />
          </G>
        );
      case "operations":
        return (
          <G>
            <Circle cx={11} cy={14} r={5.5} fill="none" stroke={ink} strokeWidth={2} />
            <Path d="M11 8.5 A5.5 5.5 0 0 1 11 19.5 Z" fill={ink} />
            <Line x1={21} y1={11} x2={21} y2={17} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={18} y1={14} x2={24} y2={14} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={6} y1={24} x2={26} y2={24} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
          </G>
        );
      case "monster":
        return (
          <G>
            <Circle cx={16} cy={16} r={10} fill={ink} opacity={0.22} stroke={ink} strokeWidth={2.2} />
            <Circle cx={12.5} cy={13.5} r={1.8} fill={ink} />
            <Circle cx={19.5} cy={13.5} r={1.8} fill={ink} />
            <Path d="M11.5 19c2 2.8 7 2.8 9 0" stroke={ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          </G>
        );
      case "decimal":
        return (
          <G>
            <Path d="M6 21a10 10 0 0 1 20 0" fill={ink} opacity={0.25} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={16} y1={21} x2={22} y2={13} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            <Circle cx={16} cy={21} r={2.2} fill={ink} />
          </G>
        );
      case "pemdas":
        return (
          <G>
            <Rect x={9} y={6} width={14} height={5} rx={2} fill={ink} opacity={0.5} />
            <Rect x={7} y={13.5} width={18} height={5} rx={2} fill={ink} opacity={0.8} />
            <Rect x={5} y={21} width={22} height={5} rx={2} fill={ink} />
          </G>
        );
      case "algebra-box":
        return (
          <G>
            <Rect x={6} y={7} width={20} height={18} rx={4} fill={ink} opacity={0.25} stroke={ink} strokeWidth={2.2} />
            <SvgText x={16} y={21} textAnchor="middle" fontSize={14} fontWeight="bold" fill={ink}>
              ?
            </SvgText>
          </G>
        );
      case "algebra-expr":
        return (
          <G>
            <Rect x={6} y={6} width={20} height={20} rx={3} fill="none" stroke={ink} strokeWidth={2.2} />
            <Path d="M11 19l5-8 5 8h-10z" fill={ink} opacity={0.35} stroke={ink} strokeWidth={1.6} strokeLinejoin="round" />
            <Line x1={10} y1={22.5} x2={22} y2={22.5} stroke={ink} strokeWidth={2} strokeLinecap="round" />
          </G>
        );
      case "unequal-share":
        return (
          <G>
            <Path d="M6 23l6-14 6 14H6z" fill={ink} opacity={0.35} stroke={ink} strokeWidth={2} strokeLinejoin="round" />
            <Path d="M19 23l3.5-8 3.5 8h-7z" fill={ink} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
          </G>
        );
      case "geometry-lines":
        return (
          <G>
            {renderPizzaBase("whole")}
            <Line x1={8} y1={11} x2={24} y2={11} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
            <Line x1={8} y1={21} x2={24} y2={21} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
          </G>
        );
      case "cartesian":
        return (
          <G>
            <Line x1={7} y1={6} x2={7} y2={25} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
            <Line x1={7} y1={25} x2={26} y2={25} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
            <Path d="M15 17l4-8 4 8h-8z" fill={ink} />
          </G>
        );
      case "solid-3d":
        return (
          <G>
            <Polygon points="16,5 26,11 26,21 16,27 6,21 6,11" fill={ink} opacity={0.2} stroke={ink} strokeWidth={2.2} />
            <Line x1={16} y1={16} x2={16} y2={27} stroke={ink} strokeWidth={2} />
            <Line x1={16} y1={16} x2={26} y2={11} stroke={ink} strokeWidth={2} />
            <Line x1={16} y1={16} x2={6} y2={11} stroke={ink} strokeWidth={2} />
          </G>
        );
      case "shapes-scale":
        return (
          <G>
            <Rect x={6} y={14} width={9} height={9} rx={2} fill={ink} opacity={0.45} stroke={ink} strokeWidth={1.8} />
            <Rect x={14} y={7} width={12} height={12} rx={2.5} fill="none" stroke={ink} strokeWidth={2.2} />
          </G>
        );
      case "unit-convert":
        return (
          <G>
            <Path d="M7 22a9 9 0 0 1 18 0H7z" fill={ink} opacity={0.28} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
            <Line x1={16} y1={9} x2={16} y2={13} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
            <Line x1={12} y1={9} x2={20} y2={9} stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
          </G>
        );
      case "protractor":
        return (
          <G>
            <Path d="M5 23a11 11 0 0 1 22 0H5z" fill={ink} opacity={0.25} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
            <Line x1={16} y1={23} x2={23} y2={15} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
          </G>
        );
      case "floorplan":
        return (
          <G>
            <Rect x={5} y={7} width={22} height={18} rx={2.5} fill="none" stroke={ink} strokeWidth={2.2} />
            <Line x1={16} y1={7} x2={16} y2={20} stroke={ink} strokeWidth={2} />
            <Circle cx={21.5} cy={13.5} r={2.5} fill={ink} />
          </G>
        );
      case "charts":
        return (
          <G>
            <Rect x={6} y={17} width={5} height={9} rx={1.5} fill={ink} opacity={0.6} />
            <Rect x={13.5} y={11} width={5} height={15} rx={1.5} fill={ink} opacity={0.85} />
            <Rect x={21} y={6} width={5} height={20} rx={1.5} fill={ink} />
          </G>
        );
      case "probability":
        return (
          <G>
            {renderPizzaBase("half")}
            <Line x1={16} y1={5} x2={16} y2={27} stroke={ink} strokeWidth={1.6} />
            <Line x1={5} y1={16} x2={27} y2={16} stroke={ink} strokeWidth={1.6} />
            <Polygon points="16,3 13,7 19,7" fill={ink} />
          </G>
        );
      case "finance-budget":
        return (
          <G>
            <Circle cx={16} cy={16} r={10} fill={ink} opacity={0.28} stroke={ink} strokeWidth={2.2} />
            <SvgText x={16} y={20.5} textAnchor="middle" fontSize={13} fontWeight="bold" fill={ink}>
              Q
            </SvgText>
          </G>
        );
      case "finance-discount":
        return (
          <G>
            <Path d="M6 10h20v4a2 2 0 0 0 0 4v4H6v-4a2 2 0 0 0 0-4v-4z" fill={ink} opacity={0.28} stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
            <Circle cx={12.5} cy={13.5} r={1.8} fill={ink} />
            <Circle cx={19.5} cy={18.5} r={1.8} fill={ink} />
            <Line x1={12} y1={19} x2={20} y2={13} stroke={ink} strokeWidth={2} strokeLinecap="round" />
          </G>
        );
      case "arcade":
        return (
          <Path
            d="M6 23l2-11 5 4 3-7 3 7 5-4 2 11H6z"
            fill={ink}
          />
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      {glyph()}
    </Svg>
  );
};

const styles = StyleSheet.create({
  box: {
    alignItems: "center",
    justifyContent: "center"
  }
});
