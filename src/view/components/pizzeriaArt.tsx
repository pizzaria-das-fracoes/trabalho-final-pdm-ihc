import { View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from "react-native-svg";
import type { PizzeriaLevelInfo } from "@/model/entities/game";
import type { AmbienceId, DecorId, OvenId } from "@/model/entities/progress";
import { avatarSvgColors, monsterSvgColors, pizzaSvgColors, theme } from "@/view/theme";

type PizzeriaFacadeProps = {
  tier: PizzeriaLevelInfo["tier"];
  equippedOven?: OvenId;
  equippedAmbience?: AmbienceId | null;
  unlockedDecorations?: DecorId[];
  size?: number;
};

export const PizzeriaFacade = ({
  tier,
  equippedOven = "wood_oven",
  equippedAmbience = "basil_pot",
  unlockedDecorations = [],
  size = 156
}: PizzeriaFacadeProps) => {
  const hasAwning =
    tier !== "small" ||
    equippedAmbience === "striped_awning" ||
    unlockedDecorations.includes("striped_awning");
  const hasNeon =
    tier !== "small" ||
    equippedAmbience === "neon_sign" ||
    unlockedDecorations.includes("neon_sign");
  const hasGoldOven = equippedOven === "gold_oven";

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Fachada da pizzaria nível ${tier}`}
    >
      <Svg width={size} height={size * 0.85} viewBox="0 0 220 185">
        {/* Base calçada */}
        <Rect x={12} y={162} width={196} height={14} rx={7} fill={theme.color.roadSand} stroke={theme.color.onSurface} strokeWidth={2} />

        {/* Torres extras do Império das Pizzas */}
        {tier === "empire" && (
          <G>
            <Rect x={24} y={62} width={34} height={100} rx={6} fill={theme.color.goldSoft} stroke={theme.color.onSurface} strokeWidth={2.5} />
            <Path d="M21 64 Q41 34 61 64 Z" fill={theme.color.gold} stroke={theme.color.onSurface} strokeWidth={2.5} />
            <Rect x={162} y={62} width={34} height={100} rx={6} fill={theme.color.goldSoft} stroke={theme.color.onSurface} strokeWidth={2.5} />
            <Path d="M159 64 Q179 34 199 64 Z" fill={theme.color.gold} stroke={theme.color.onSurface} strokeWidth={2.5} />
          </G>
        )}

        {/* Corpo principal da pizzaria */}
        <Rect
          x={40}
          y={58}
          width={140}
          height={104}
          rx={10}
          fill={tier === "empire" ? theme.color.surface : theme.color.surfaceLow}
          stroke={theme.color.onSurface}
          strokeWidth={3}
        />

        {/* Telhado / Placa */}
        {tier === "small" ? (
          <Path
            d="M32 62 L110 22 L188 62 Z"
            fill={theme.color.ovenBrick}
            stroke={theme.color.onSurface}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        ) : tier === "city" ? (
          <G>
            <Rect x={36} y={42} width={148} height={22} rx={8} fill={theme.color.action} stroke={theme.color.onSurface} strokeWidth={2.5} />
            <Circle cx={110} cy={30} r={20} fill={theme.color.gold} stroke={theme.color.onSurface} strokeWidth={2.5} />
          </G>
        ) : (
          <G>
            <Path
              d="M52 58 Q110 10 168 58 Z"
              fill={theme.color.gold}
              stroke={theme.color.onSurface}
              strokeWidth={3}
            />
            <Circle cx={110} cy={36} r={12} fill={theme.color.surface} stroke={theme.color.onSurface} strokeWidth={2.5} />
            <Path d="M110 29 L110 36 L115 39" fill="none" stroke={theme.color.action} strokeWidth={2.2} strokeLinecap="round" />
          </G>
        )}

        {/* Placa Pizza */}
        <Rect
          x={64}
          y={45}
          width={92}
          height={24}
          rx={12}
          fill={hasNeon ? theme.color.gold : theme.color.surface}
          stroke={theme.color.onSurface}
          strokeWidth={2.5}
        />
        <SvgText
          x={110}
          y={61}
          textAnchor="middle"
          fontSize={13}
          fontWeight="bold"
          fill={theme.color.onSurface}
        >
          PIZZA
        </SvgText>

        {/* Toldo Listrado */}
        {hasAwning && (
          <G>
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <Rect
                key={`aw-${idx}`}
                x={44 + idx * 22}
                y={74}
                width={22}
                height={15}
                rx={3}
                fill={idx % 2 === 0 ? theme.color.error : theme.color.surface}
                stroke={theme.color.onSurface}
                strokeWidth={1.8}
              />
            ))}
          </G>
        )}

        {/* Porta central */}
        <Rect
          x={92}
          y={104}
          width={36}
          height={58}
          rx={6}
          fill={theme.color.woodMid}
          stroke={theme.color.onSurface}
          strokeWidth={2.5}
        />
        <Rect x={98} y={111} width={24} height={22} rx={3} fill={theme.color.goldSoft} stroke={theme.color.onSurface} strokeWidth={1.6} />
        <Circle cx={121} cy={138} r={2.5} fill={theme.color.gold} />

        {/* Janela / Forno à esquerda */}
        <Rect
          x={50}
          y={106}
          width={32}
          height={34}
          rx={6}
          fill={hasGoldOven ? theme.color.gold : theme.color.ovenGlow}
          stroke={theme.color.onSurface}
          strokeWidth={2.2}
        />
        <Path d="M56 138 Q66 112 76 138 Z" fill={theme.color.ovenBrick} stroke={theme.color.onSurface} strokeWidth={1.6} />

        {/* Janela à direita */}
        <Rect
          x={138}
          y={106}
          width={32}
          height={34}
          rx={6}
          fill={theme.color.goldSoft}
          stroke={theme.color.onSurface}
          strokeWidth={2.2}
        />

        {/* Vasinhos de manjericão */}
        <G>
          <Circle cx={82} cy={150} r={8} fill={theme.color.success} stroke={theme.color.onSurface} strokeWidth={1.6} />
          <Rect x={76} y={154} width={12} height={8} rx={2} fill={theme.color.ovenBrick} stroke={theme.color.onSurface} strokeWidth={1.5} />
          <Circle cx={138} cy={150} r={8} fill={theme.color.success} stroke={theme.color.onSurface} strokeWidth={1.6} />
          <Rect x={132} y={154} width={12} height={8} rx={2} fill={theme.color.ovenBrick} stroke={theme.color.onSurface} strokeWidth={1.5} />
        </G>
      </Svg>
    </View>
  );
};

type CustomerPortraitProps = {
  customerName: string;
  size?: number;
  happy?: boolean;
};

export const CustomerPortrait = ({
  customerName,
  size = 54,
  happy = false
}: CustomerPortraitProps) => {
  const isChefTeo = customerName.toLowerCase().includes("téo");
  const isMaya = customerName.toLowerCase().includes("maya");
  const isBia = customerName.toLowerCase().includes("bia");

  const shirtColor = isChefTeo
    ? theme.color.surface
    : isMaya
      ? theme.color.magic
      : isBia
        ? theme.color.success
        : theme.color.action;
  const hairColor = isMaya
    ? avatarSvgColors.crust
    : isBia
      ? monsterSvgColors.bodyShade
      : avatarSvgColors.ink;

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Cliente ${customerName}`}
    >
      <Svg width={size} height={size} viewBox="0 0 80 80">
        <Circle cx={40} cy={40} r={37} fill={theme.color.goldSoft} stroke={theme.color.goldBorderSoft} strokeWidth={2.5} />
        {/* Corpo */}
        <Path d="M18 72 C20 53 60 53 62 72 Z" fill={shirtColor} stroke={avatarSvgColors.ink} strokeWidth={2.2} />
        {/* Rosto */}
        <Circle cx={40} cy={38} r={17} fill={pizzaSvgColors.mushroomCap} stroke={avatarSvgColors.ink} strokeWidth={2.2} />
        {/* Cabelo ou chapéu */}
        {isChefTeo ? (
          <Path
            d="M25 26 C20 14 34 8 40 12 C46 8 60 14 55 26 Z"
            fill={avatarSvgColors.eyeWhite}
            stroke={avatarSvgColors.ink}
            strokeWidth={2}
          />
        ) : (
          <Path
            d="M23 35 C23 19 57 19 57 35 C51 26 29 26 23 35 Z"
            fill={hairColor}
            stroke={avatarSvgColors.ink}
            strokeWidth={2}
          />
        )}
        {/* Olhos */}
        <Circle cx={34} cy={38} r={2.4} fill={avatarSvgColors.ink} />
        <Circle cx={46} cy={38} r={2.4} fill={avatarSvgColors.ink} />
        {/* Sorriso */}
        {happy ? (
          <Path d="M33 45 Q40 53 47 45 Z" fill={avatarSvgColors.mouthExcited} stroke={avatarSvgColors.ink} strokeWidth={1.8} />
        ) : (
          <Path d="M34 46 Q40 51 46 46" fill="none" stroke={avatarSvgColors.ink} strokeWidth={2.4} strokeLinecap="round" />
        )}
        <Ellipse cx={29} cy={43} rx={3} ry={1.8} fill={avatarSvgColors.pepperoni} opacity={0.45} />
        <Ellipse cx={51} cy={43} rx={3} ry={1.8} fill={avatarSvgColors.pepperoni} opacity={0.45} />
      </Svg>
    </View>
  );
};
