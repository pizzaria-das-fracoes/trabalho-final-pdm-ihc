import { StyleSheet, Text, View } from "react-native";
import type { GameWorld } from "@/model/entities/game";
import { theme, unitThemeColors } from "@/view/theme";

type AdventureUnitBannerProps = {
  unitNumber: number;
  unitId: string;
  title: string;
  accent: GameWorld["accent"];
  masteryPercent: number;
  completedCount: number;
  totalCount: number;
};

export const AdventureUnitBanner = ({
  unitNumber,
  unitId,
  title,
  accent,
  masteryPercent,
  completedCount,
  totalCount
}: AdventureUnitBannerProps) => {
  const palette = unitThemeColors[accent];
  const isFinal = unitId === "final";

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: palette.headerBg,
          borderColor: palette.headerEdge
        }
      ]}
    >
      <View style={styles.textsCol}>
        <Text style={[styles.kicker, { color: palette.headerText }]}>
          {isFinal ? "Desafio Final" : `Unidade ${unitNumber}`}
        </Text>
        <Text style={[styles.kicker, { color: palette.headerText }]}>
          {completedCount}/{totalCount} fases
        </Text>
        <Text style={[styles.title, { color: palette.headerText }]}>{title}</Text>
      </View>

      <View style={[styles.pill, { backgroundColor: palette.badgeBg }]}>
        <Text style={[styles.pillText, { color: palette.headerText }]}>{masteryPercent}%</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.md,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    borderRadius: theme.shape.lg,
    borderWidth: 2,
    borderBottomWidth: 5
  },
  textsCol: {
    flex: 1,
    gap: theme.space.xxs
  },
  kicker: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 11.5
  },
  title: {
    fontFamily: theme.font.display,
    fontSize: 17.5,
    lineHeight: 22
  },
  pill: {
    minWidth: 52,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.shape.full,
    alignItems: "center",
    justifyContent: "center"
  },
  pillText: {
    fontFamily: theme.font.display,
    fontSize: 13
  }
});
