import { useEffect, useState } from "react";
import { AccessibilityInfo, Platform } from "react-native";
import Svg, { G, Path, Rect, Text as SvgText } from "react-native-svg";
import { pizzeriaSceneSvgColors as c, theme } from "@/view/theme";

type CarlosDiningRoomProps = {
  width?: number;
  animated?: boolean;
  orderLabel: string;
  contextualScene?: boolean;
};

export const CarlosDiningRoom = ({
  width = 312,
  animated = true,
  orderLabel,
  contextualScene = false
}: CarlosDiningRoomProps) => {

  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    let mounted = true;
    let preferenceChanged = false;
    let blinkTimer: ReturnType<typeof setTimeout>;
    let openTimer: ReturnType<typeof setTimeout>;

    const stop = () => {
      clearTimeout(blinkTimer);
      clearTimeout(openTimer);
    };

    const scheduleBlink = () => {
      blinkTimer = setTimeout(() => {
        if (!mounted) return;

        setBlinking(true);

        openTimer = setTimeout(() => {
          if (!mounted) return;

          setBlinking(false);
          scheduleBlink();
        }, theme.motion.duration.short);
      }, 4200);
    };

    const configure = (reduced: boolean) => {
      if (!mounted) return;

      stop();
      setBlinking(false);

      if (animated && !reduced) {
        scheduleBlink();
      }
    };

    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      (enabled) => {
        preferenceChanged = true;
        configure(enabled);
      }
    );

    void AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (!preferenceChanged) configure(enabled);
      })
      .catch(() => configure(true));

    return () => {
      mounted = false;
      stop();
      subscription.remove();
    };
  }, [animated]);

  return (
    <Svg
      width={width}
      height={width * 230 / 312}
      viewBox={contextualScene ? "10 8 225 222" : "0 0 312 230"}
      fill="none"
      {...(Platform.OS === "web"
        ? { role: "img" as const }
        : { accessible: true })}
      accessibilityRole="image"
      accessibilityLabel={contextualScene ? "Carlos no atendimento da pizzaria" : `Carlos, garçom da pizzaria. Pedido: ${orderLabel} pizzas.`}
    >
      {/* Cenario fixo */}
      <G>
        {!contextualScene && <G><Path
          d="M0 0H312V230H0V0Z"
          fill={c.wall}
        />
        <Path
          d="M0 199H312V230H0V199Z"
          fill={c.floor}
        />
        <Path
          d="M0 199H312"
          strokeWidth={3}
          stroke={c.floorEdge}
        /></G>}
        {!contextualScene && <G>
        {!contextualScene && <G>
        <Path
          d="M72 17H24C19.5817 17 16 20.5817 16 25V73C16 77.4183 19.5817 81 24 81H72C76.4183 81 80 77.4183 80 73V25C80 20.5817 76.4183 17 72 17Z"
          fill={c.window}
          strokeWidth={4}
          stroke={c.ink}
        />
        <Path
          d="M48 20V78M19 49H77"
          strokeWidth={5}
          stroke={c.windowFrame}
        />
        <Path
          d="M18 19H37L29 57H18V19ZM78 19H59L67 57H78V19Z"
          fill={c.curtain}
          strokeWidth={3}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        </G>}
        </G>}
      </G>
      {/* Pernas e sapatos */}
      <G>
        <Path
          d="M49 164H102L104 211H84L75 181L69 211H48L49 164Z"
          fill={c.trousers}
          strokeWidth={4}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        <Path
          d="M48 207H69V219H40C38 214.333 40.6667 210.333 48 207ZM84 207H104L113 213V219H84V207Z"
          fill={c.ink}
          strokeWidth={4}
          strokeLinejoin="round"
          stroke={c.ink}
        />
      </G>
      {/* Camisa e avental */}
      <G>
        <Path
          d="M53 90C67.6667 84.6666 82 85.3333 96 92L114 111L102 132L101 174H46L45 128L33 121L39 103L53 90Z"
          fill={c.shirt}
          strokeWidth={4}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        <Path
          d="M57 91L63 111H86L90 91L96 95L94 120L102 179H44L52 120L49 95L57 91Z"
          fill={c.apron}
          strokeWidth={4}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        <Path
          d="M60 143H85V157C77 165 68.6667 165 60 157V143Z"
          fill={c.apronPocket}
          strokeWidth={3}
          stroke={c.ink}
        />
      </G>
      {/* Bracos */}
      <G>
        {/* Braco esquerdo */}
        <G>
          <Path
          d="M35.0001 115C29.0001 129 30.3334 139.333 39.0001 146L53.0001 152C59.0001 151.333 61.3334 148.333 60.0001 143L47.0001 134L48.0001 122L35.0001 115Z"
          fill={c.skinShade}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke={c.ink}
        />
        </G>
        {/* Braco direito */}
        <G>
          <Path
          d="M106 114L116 125L133 109L143 113C141 122.333 134.667 130.667 124 138C116.667 143.333 108.333 140.667 99.0001 130L106 114Z"
          fill={c.skinShade}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke={c.ink}
        />
        </G>
      </G>
      {/* Pescoco */}
      <G>
        <Path
          d="M64 75V94C71.3333 100.667 78.3333 100.333 85 93V75H64Z"
          fill={c.skinShade}
          strokeWidth={4}
          stroke={c.ink}
        />
      </G>
      {/* Cabeca e cabelo */}
      <G>
        <Path
          d="M49.0001 47C49.6668 31.6666 58.6668 24.3333 76.0001 25C93.3334 25 102.333 33.3333 103 50L101 66C107 65.3333 109.333 68 108 74C106.667 78.6666 103.333 80.6666 98.0001 80C93.3334 90.6666 85.3334 95.3333 74.0001 94C60.6668 92 52.6668 86.3333 50.0001 77C43.3334 77 40.3334 74 41.0001 68C41.6668 64 44.3334 62.6666 49.0001 64V47Z"
          fill={c.skin}
          strokeWidth={4}
          stroke={c.ink}
        />
        <Path
          d="M49.0001 61C44.3334 47 46.0001 36.6667 54.0001 30C64.0001 21.3333 75.3334 20 88.0001 26C101.333 26 106.667 35.3333 104 54L94.0001 50L90.0001 40C78.6668 47.3333 67.0001 49.6667 55.0001 47L54.0001 61H49.0001Z"
          fill={c.hair}
          strokeWidth={4}
          strokeLinejoin="round"
          stroke={c.ink}
        />
      </G>
      {/* Expressao facial */}
      <G>
        <Path
          d="M62 59L69 58M84 58L91 60M74 65L72 74H78M65 80C73 86 80.6667 85.6667 88 79"
          strokeWidth={3}
          strokeLinecap="round"
          stroke={c.ink}
        />
      </G>
      {/* Olhos */}
      <G
        transform={blinking
          ? "matrix(1 0 0 0.15 0 56.525)"
          : "matrix(1 0 0 1 0 0)"}
      >
        <Path
          d="M65 69.5C66.3807 69.5 67.5 67.933 67.5 66C67.5 64.067 66.3807 62.5 65 62.5C63.6193 62.5 62.5 64.067 62.5 66C62.5 67.933 63.6193 69.5 65 69.5Z"
          fill={c.ink}
        />
        <Path
          d="M87 70.5C88.3807 70.5 89.5 68.933 89.5 67C89.5 65.067 88.3807 63.5 87 63.5C85.6193 63.5 84.5 65.067 84.5 67C84.5 68.933 85.6193 70.5 87 70.5Z"
          fill={c.ink}
        />
      </G>
      {/* Comanda e mao */}
      <G>
        <Path
          d="M130 83L153 87L149 120L126 116L130 83Z"
          fill={c.shirt}
          strokeWidth={3}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        <Path
          d="M131 108C125.667 104.667 123 105.333 123 110C122.333 115.333 124.667 118.667 130 120L135 115L131 108Z"
          fill={c.skin}
          strokeWidth={3}
          strokeLinecap="round"
          stroke={c.ink}
        />
      </G>
      {/* Mesa e pizza */}
      <G>
        <Path
          d="M139 174H150L145 219H134L139 174ZM196 174H206L212 219H201L196 174Z"
          fill={c.tableLeg}
          strokeWidth={4}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        <Path
          d="M171 184C201.928 184 227 175.941 227 166C227 156.059 201.928 148 171 148C140.072 148 115 156.059 115 166C115 175.941 140.072 184 171 184Z"
          fill={c.tableTop}
          strokeWidth={4}
          stroke={c.ink}
        />
        <Path
          d="M131 164C155.667 173.333 181 173.333 207 164L201 188L166 196L137 184L131 164Z"
          fill={c.shirt}
          strokeWidth={3}
          strokeLinejoin="round"
          stroke={c.ink}
        />
        <Path
          d="M171 173C195.301 173 215 167.18 215 160C215 152.82 195.301 147 171 147C146.699 147 127 152.82 127 160C127 167.18 146.699 173 171 173Z"
          fill={c.shirt}
          strokeWidth={3}
          stroke={c.ink}
        />
        <Path
          d="M171 169C191.987 169 209 163.18 209 156C209 148.82 191.987 143 171 143C150.013 143 133 148.82 133 156C133 163.18 150.013 169 171 169Z"
          fill={c.pizzaCrust}
          strokeWidth={3}
          stroke={c.ink}
        />
        <Path
          d="M171 163C188.673 163 203 158.971 203 154C203 149.029 188.673 145 171 145C153.327 145 139 149.029 139 154C139 158.971 153.327 163 171 163Z"
          fill={c.pizzaCheese}
          strokeWidth={2}
          stroke={c.pizzaSauce}
        />
        <Path
          d="M171 145V163M140 152L201 157M149 160L191 148"
          strokeWidth={2}
          stroke={c.pizzaDivision}
        />
        <Path
          d="M156 153.8C158.761 153.8 161 152.546 161 151C161 149.454 158.761 148.2 156 148.2C153.239 148.2 151 149.454 151 151C151 152.546 153.239 153.8 156 153.8Z"
          fill={c.pizzaPepperoni}
        />
        <Path
          d="M180 152.8C182.761 152.8 185 151.546 185 150C185 148.454 182.761 147.2 180 147.2C177.239 147.2 175 148.454 175 150C175 151.546 177.239 152.8 180 152.8Z"
          fill={c.pizzaPepperoni}
        />
        <Path
          d="M183 160.8C185.761 160.8 188 159.546 188 158C188 156.454 185.761 155.2 183 155.2C180.239 155.2 178 156.454 178 158C178 159.546 180.239 160.8 183 160.8Z"
          fill={c.pizzaPepperoni}
        />
        <Path
          d="M159 160.5C161.209 160.5 163 159.381 163 158C163 156.619 161.209 155.5 159 155.5C156.791 155.5 155 156.619 155 158C155 159.381 156.791 160.5 159 160.5Z"
          fill={c.pizzaPepperoni}
        />
      </G>
      {/* Comanda ampliada para leitura */}
      {!contextualScene && <G>
        <Rect
          x={181}
          y={22}
          width={116}
          height={94}
          rx={12}
          fill={c.shirt}
          stroke={c.ink}
          strokeWidth={3}
        />
        <SvgText
          x={239}
          y={49}
          fontSize={15}
          fontWeight="bold"
          textAnchor="middle"
          fill={c.ink}
        >
          Pedido
        </SvgText>
        <SvgText
          x={239}
          y={88}
          fontSize={34}
          fontWeight="bold"
          textAnchor="middle"
          fill={c.ink}
        >
          {orderLabel}
        </SvgText>
      </G>}
    </Svg>
  );
};
