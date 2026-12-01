import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { theme } from "@/view/theme";

export type WindingAlign = "left" | "center" | "right";

type AdventureTrailRoadProps = {
  from: WindingAlign;
  to: WindingAlign;
  trackWidth: number;
  clusterWidth: number;
  completed?: boolean;
};

const getAlignOffsetX = (
  align: WindingAlign,
  trackWidth: number,
  clusterWidth: number
): number =>
  align === "left"
    ? clusterWidth / 2
    : align === "right"
      ? trackWidth - clusterWidth / 2
      : trackWidth / 2;

export const AdventureTrailRoad = ({
  from,
  to,
  trackWidth,
  clusterWidth,
  completed = false
}: AdventureTrailRoadProps) => {
  const x1 = getAlignOffsetX(from, trackWidth, clusterWidth);
  const x2 = getAlignOffsetX(to, trackWidth, clusterWidth);
  const d = `M ${x1} 0 C ${x1} 18, ${x2} 18, ${x2} 36`;

  return (
    <View style={[styles.wrap, { width: trackWidth }]} pointerEvents="none">
      <Svg width={trackWidth} height={36} viewBox={`0 0 ${trackWidth} 36`}>
        <Path
          d={d}
          fill="none"
          stroke={completed ? theme.color.successBorderSoft : theme.color.roadSand}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <Path
          d={d}
          fill="none"
          stroke={theme.color.surface}
          strokeWidth={2.4}
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    height: 36,
    marginTop: theme.space.xs,
    alignItems: "center",
    justifyContent: "center"
  }
});
