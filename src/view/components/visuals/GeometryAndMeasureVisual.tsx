import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from "react-native-svg";
import { GameSurface } from "@/view/components/screen";
import { pizzaSvgColors, theme } from "@/view/theme";

type GeometryLinesProps = {
  kind: "geometry-lines";
  diagram: "ray" | "segment" | "parallel" | "perpendicular";
};

type Solid3dProps = {
  kind: "solid-3d";
  shape: "cube" | "pyramid" | "prism";
};

type ShapesScaleProps = {
  kind: "shapes-scale";
  baseW: number;
  baseH: number;
  scaleFactor: number;
  shapeName: string;
};

type ProtractorProps = {
  kind: "protractor";
  angleDeg: number;
};

type FloorplanProps = {
  kind: "floorplan";
  rooms: Array<{ name: string; widthM: number; heightM: number }>;
};

type GeometryAndMeasureVisualProps =
  | GeometryLinesProps
  | Solid3dProps
  | ShapesScaleProps
  | ProtractorProps
  | FloorplanProps;

export const GeometryAndMeasureVisual = (props: GeometryAndMeasureVisualProps) => {
  switch (props.kind) {
    case "geometry-lines":
      return (
        <GameSurface style={styles.card}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={`Corte de pizza: ${props.diagram}`}
          >
            <Svg width={220} height={116} viewBox="0 0 220 116">
            {/* Tábua retangular de massa aberta */}
            <Rect
              x={10}
              y={10}
              width={200}
              height={96}
              rx={16}
              fill={theme.color.woodLight}
              stroke={pizzaSvgColors.strokeInk}
              strokeWidth={2.2}
            />
            <Rect
              x={18}
              y={18}
              width={184}
              height={80}
              rx={12}
              fill={theme.color.surfaceLow}
              stroke={theme.color.outlineVariant}
              strokeWidth={1.6}
            />

            {props.diagram === "segment" && (
              <G>
                <Line x1={46} y1={58} x2={174} y2={58} stroke={theme.color.action} strokeWidth={4.5} strokeLinecap="round" />
                <Circle cx={46} cy={58} r={6.5} fill={pizzaSvgColors.pepperoniRed} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
                <Circle cx={174} cy={58} r={6.5} fill={pizzaSvgColors.pepperoniRed} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
              </G>
            )}

            {props.diagram === "ray" && (
              <G>
                <Line x1={44} y1={58} x2={176} y2={58} stroke={theme.color.magic} strokeWidth={4.5} strokeLinecap="round" />
                <Circle cx={44} cy={58} r={6.5} fill={theme.color.gold} stroke={pizzaSvgColors.strokeInk} strokeWidth={2} />
                <Polygon points="186,58 168,48 168,68" fill={theme.color.magic} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.5} />
              </G>
            )}

            {props.diagram === "parallel" && (
              <G>
                <Line x1={38} y1={44} x2={182} y2={44} stroke={theme.color.success} strokeWidth={4.5} strokeLinecap="round" />
                <Line x1={38} y1={72} x2={182} y2={72} stroke={theme.color.success} strokeWidth={4.5} strokeLinecap="round" />
                <Circle cx={60} cy={44} r={3.5} fill={theme.color.white} />
                <Circle cx={160} cy={72} r={3.5} fill={theme.color.white} />
              </G>
            )}

            {props.diagram === "perpendicular" && (
              <G>
                <Line x1={110} y1={24} x2={110} y2={92} stroke={theme.color.action} strokeWidth={4.5} strokeLinecap="round" />
                <Line x1={46} y1={58} x2={174} y2={58} stroke={theme.color.magic} strokeWidth={4.5} strokeLinecap="round" />
                <Rect
                  x={110}
                  y={43}
                  width={15}
                  height={15}
                  fill={theme.color.goldSoft}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={2}
                />
                <Circle cx={117.5} cy={50.5} r={2} fill={pizzaSvgColors.strokeInk} />
              </G>
            )}
            </Svg>
          </View>
        </GameSurface>
      );

    case "solid-3d":
      return (
        <GameSurface style={styles.card}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={`Embalagem espacial da pizzaria: ${props.shape}`}
          >
            <Svg width={156} height={120} viewBox="0 0 156 120">
            {props.shape === "cube" && (
              <G>
                <Rect x={34} y={36} width={60} height={60} rx={3} fill={theme.color.goldSoft} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} />
                <Polygon points="34,36 58,18 118,18 94,36" fill={theme.color.gold} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} strokeLinejoin="round" />
                <Polygon points="94,36 118,18 118,78 94,96" fill={theme.color.actionBorderSoft} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} strokeLinejoin="round" />
                <Circle cx={64} cy={66} r={12} fill={pizzaSvgColors.crustInner} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.6} />
              </G>
            )}
            {props.shape === "pyramid" && (
              <G>
                <Polygon points="78,16 32,88 86,102" fill={theme.color.goldSoft} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} strokeLinejoin="round" />
                <Polygon points="78,16 86,102 124,80" fill={theme.color.gold} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} strokeLinejoin="round" />
                <Line x1={32} y1={88} x2={124} y2={80} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.4} strokeDasharray="4 3" opacity={0.55} />
              </G>
            )}
            {props.shape === "prism" && (
              <G>
                <Polygon points="34,88 60,34 86,88" fill={theme.color.magicSoft} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} strokeLinejoin="round" />
                <Polygon points="60,34 106,24 128,74 86,88" fill={theme.color.magicBorderSoft} stroke={pizzaSvgColors.strokeInk} strokeWidth={2.5} strokeLinejoin="round" />
                <Circle cx={60} cy={68} r={5} fill={pizzaSvgColors.pepperoniRed} stroke={pizzaSvgColors.strokeInk} strokeWidth={1.3} />
              </G>
            )}
            </Svg>
          </View>
        </GameSurface>
      );

    case "shapes-scale": {
      const isTriangle = props.shapeName.toLowerCase().includes("tri");
      const baseScale = 7;
      const smallW = Math.min(48, Math.max(24, props.baseW * baseScale));
      const smallH = Math.min(44, Math.max(22, props.baseH * baseScale));
      const bigW = Math.min(82, Math.max(46, Math.round(smallW * 1.55)));
      const bigH = Math.min(72, Math.max(40, Math.round(smallH * 1.55)));

      return (
        <View style={styles.rowCard}>
          <View style={styles.scaleBlock}>
            <Svg width={64} height={58} viewBox="0 0 64 58">
              {isTriangle ? (
                <Polygon
                  points={`32,${50 - smallH} ${32 - smallW / 2},50 ${32 + smallW / 2},50`}
                  fill={theme.color.magicSoft}
                  stroke={theme.color.magic}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                />
              ) : (
                <Rect
                  x={32 - smallW / 2}
                  y={29 - smallH / 2}
                  width={smallW}
                  height={smallH}
                  rx={4}
                  fill={theme.color.magicSoft}
                  stroke={theme.color.magic}
                  strokeWidth={2.4}
                />
              )}
            </Svg>
            <Text style={styles.scaleLabel}>
              {props.baseW} × {props.baseH}
            </Text>
          </View>

          <View style={styles.scaleFactorPill}>
            <Text style={styles.scaleArrow}>×{props.scaleFactor} →</Text>
          </View>

          <View style={styles.scaleBlock}>
            <Svg width={94} height={82} viewBox="0 0 94 82">
              {isTriangle ? (
                <Polygon
                  points={`47,${74 - bigH} ${47 - bigW / 2},74 ${47 + bigW / 2},74`}
                  fill={theme.color.goldSoft}
                  stroke={theme.color.goldEdge}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                />
              ) : (
                <Rect
                  x={47 - bigW / 2}
                  y={41 - bigH / 2}
                  width={bigW}
                  height={bigH}
                  rx={6}
                  fill={theme.color.goldSoft}
                  stroke={theme.color.goldEdge}
                  strokeWidth={2.4}
                />
              )}
            </Svg>
            <Text style={styles.scaleLabel}>{props.shapeName} (?)</Text>
          </View>
        </View>
      );
    }

    case "protractor": {
      const rad = (props.angleDeg * Math.PI) / 180;
      const r = 60;
      const cx = 96;
      const cy = 96;
      const x2 = cx + Math.cos(rad) * r;
      const y2 = cy - Math.sin(rad) * r;
      const arcR = 26;
      const arcX = cx + Math.cos(rad) * arcR;
      const arcY = cy - Math.sin(rad) * arcR;
      const largeArc = props.angleDeg > 180 ? 1 : 0;

      return (
        <GameSurface style={styles.card}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel="Transferidor medindo abertura de fatia de pizza"
          >
            <Svg width={192} height={116} viewBox="0 0 192 116">
            {/* Semicírculo estilo transferidor dourado */}
            <Path
              d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`}
              fill={theme.color.goldSoft}
              stroke={theme.color.goldEdge}
              strokeWidth={2.2}
            />
            {[30, 60, 90, 120, 150].map((deg) => {
              const tickRad = (deg * Math.PI) / 180;
              return (
                <Line
                  key={deg}
                  x1={cx + Math.cos(tickRad) * (r - 8)}
                  y1={cy - Math.sin(tickRad) * (r - 8)}
                  x2={cx + Math.cos(tickRad) * r}
                  y2={cy - Math.sin(tickRad) * r}
                  stroke={pizzaSvgColors.strokeInk}
                  strokeWidth={deg === 90 ? 2 : 1.3}
                  opacity={0.75}
                />
              );
            })}

            {/* Fatia sombreada */}
            <Path
              d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcX} ${arcY} Z`}
              fill={theme.color.accentSoft}
              stroke={theme.color.action}
              strokeWidth={1.6}
            />
            <Line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={pizzaSvgColors.strokeInk} strokeWidth={3} strokeLinecap="round" />
            <Line x1={cx} y1={cy} x2={x2} y2={y2} stroke={theme.color.action} strokeWidth={3.5} strokeLinecap="round" />
            <Circle cx={cx} cy={cy} r={4.5} fill={pizzaSvgColors.strokeInk} />
            <SvgText
              x={cx + Math.cos(rad / 2) * (arcR + 14)}
              y={cy - Math.sin(rad / 2) * (arcR + 14) + 4}
              textAnchor="middle"
              fontSize={12}
              fontWeight="bold"
              fill={theme.color.actionEdge}
            >
              ?°
            </SvgText>
            </Svg>
          </View>
          <View style={styles.badgePill}>
            <Text style={styles.badgePillText}>Abertura desconhecida (?°)</Text>
          </View>
        </GameSurface>
      );
    }

    case "floorplan": {
      const maxW = Math.max(1, ...props.rooms.map((r) => r.widthM));
      return (
        <GameSurface style={styles.card}>
          <View style={styles.floorRow}>
            {props.rooms.map((room, idx) => {
              const boxW = Math.round(92 + (room.widthM / maxW) * 44);
              return (
                <View
                  key={room.name}
                  style={[
                    styles.roomBox,
                    { width: boxW },
                    idx % 2 === 1 && styles.roomBoxAlt
                  ]}
                >
                  <Text style={styles.roomName}>{room.name}</Text>
                  <Text style={styles.roomSize}>
                    {room.widthM}m × {room.heightM}m
                  </Text>
                </View>
              );
            })}
          </View>
        </GameSurface>
      );
    }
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
  scaleBlock: {
    alignItems: "center",
    gap: theme.space.xxs
  },
  scaleFactorPill: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surface,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant
  },
  scaleArrow: {
    fontFamily: theme.font.display,
    fontSize: 15,
    color: theme.color.onSurface
  },
  scaleLabel: {
    fontFamily: theme.font.display,
    fontSize: 12.5,
    color: theme.color.onSurface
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
  },
  floorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.space.sm
  },
  roomBox: {
    minHeight: 68,
    padding: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderColor: theme.color.actionBorderSoft,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xxs
  },
  roomBoxAlt: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.goldBorderSoft
  },
  roomName: {
    fontFamily: theme.font.display,
    fontSize: 13.5,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  roomSize: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 12.5,
    color: theme.color.action
  }
});
