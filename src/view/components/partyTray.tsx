import Svg, { Circle, Ellipse, G, Path } from "react-native-svg";
import { pizzaSvgColors, theme } from "@/view/theme";

type PartyTrayProps = {
  count: number;
};

export const PartyTray = ({ count }: PartyTrayProps) => {
  const firstRow = Math.ceil(count / 2);
  const spacing = Math.min(35, 100 / Math.max(1, firstRow - 1));
  const radius = Math.min(12, spacing / 2 - 2);
  const { strokeInk, crustInner, pepperoniRed } = pizzaSvgColors;
  return (
    <Svg width="100%" height={76} viewBox="0 0 148 92">
      <Path
        fill={theme.color.actionEdge}
        fillRule="evenodd"
        stroke={strokeInk}
        strokeWidth={2.5}
        strokeLinejoin="round"
        d="M34 8H114C124 8 128 13 131 22C132 27 137 28 140 33C146 42 146 52 144 62C149 73 143 81 132 82H16C5 81-1 73 4 62C2 52 2 42 8 33C11 28 16 27 17 22C20 13 24 8 34 8ZM15 34C10 36 8 43 8 50C8 57 9 61 12 61C16 62 18 56 18 50C19 44 20 40 19 36C18 34 17 33 15 34ZM133 34C138 36 140 43 140 50C140 57 139 61 136 61C132 62 130 56 130 50C129 44 128 40 129 36C130 34 131 33 133 34Z"
      />
      <Path fill={theme.color.action} d="M36 18H112Q120 18 122 26L129 65Q131 74 121 74H27Q17 74 19 65L26 26Q28 18 36 18Z" />
      <Path fill="none" stroke={theme.color.actionBorderSoft} strokeWidth={2} d="M35 13h78M22 77h104" />
      {Array.from({ length: count }, (_, index) => {
        const top = index < firstRow;
        const rowCount = top ? firstRow : count - firstRow;
        const position = top ? index : index - firstRow;
        const x = 74 + (position - (rowCount - 1) / 2) * spacing;
        const y = top ? 33 : 58;
        return (
          <G key={index}>
            <Ellipse cx={x} cy={y} rx={radius} ry={radius * 0.82} fill={crustInner} stroke={strokeInk} strokeWidth={1} />
            <Circle cx={x - 4} cy={y - 2} r={2} fill={pepperoniRed} />
            <Circle cx={x + 4} cy={y - 3} r={2} fill={pepperoniRed} />
            <Circle cx={x + 1} cy={y + 4} r={2} fill={pepperoniRed} />
          </G>
        );
      })}
    </Svg>
  );
};
