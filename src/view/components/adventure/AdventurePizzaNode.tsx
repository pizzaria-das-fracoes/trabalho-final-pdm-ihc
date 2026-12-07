import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import type { AdventureNodeKind, TrailNodeStatus } from "@/model/entities/adventureConfig";
import type { TrailLesson } from "@/model/entities/curriculum";
import type { GameWorld } from "@/model/entities/game";
import { PadlockIcon, TrailNodeIcon } from "@/view/components/minigameArtwork";
import { pizzaSvgColors, theme, unitThemeColors } from "@/view/theme";

type AdventurePizzaNodeProps = {
  lesson: TrailLesson;
  status: TrailNodeStatus;
  stars: number;
  accent: GameWorld["accent"];
  clusterWidth: number;
  onPress: () => void;
};

const getNodeKindLabel = (kind: AdventureNodeKind): string | null => {
  if (kind === "final") return "FINAL";
  if (kind === "special") return "ESPECIAL";
  return null;
};

export const AdventurePizzaNode = ({
  lesson,
  status,
  stars,
  accent,
  clusterWidth,
  onPress
}: AdventurePizzaNodeProps) => {
  const palette = unitThemeColors[accent];
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isMastered = isCompleted && stars >= 3;
  const isActive = status === "active";
  const isFinal = lesson.nodeKind === "final";
  const isSpecial = lesson.nodeKind === "special";
  const kindBadge = getNodeKindLabel(lesson.nodeKind);

  const plateFill = isLocked
    ? theme.color.surfaceMid
    : isCompleted
      ? theme.color.success
      : isFinal
        ? theme.color.gold
        : palette.headerBg;
  const plateBorder = isLocked
    ? theme.color.outline
    : isCompleted
      ? theme.color.successEdge
      : isFinal
        ? theme.color.goldEdge
        : palette.headerEdge;
  const crustFill = isLocked ? theme.color.surfaceHigh : pizzaSvgColors.crustOuter;
  const iconColor = isLocked
    ? theme.color.onSurfaceMuted
    : isCompleted
      ? theme.color.white
      : isFinal
        ? theme.color.onSurface
        : palette.headerText;

  const stateHint = isLocked
    ? "bloqueada"
    : isMastered
      ? "pontuação máxima, 3 estrelas"
      : isCompleted
        ? `concluída com ${stars} estrelas`
        : isActive
          ? "fase atual"
          : "disponível";

  return (
    <View style={[styles.cluster, { width: clusterWidth }]}>
      {isActive && (
        <View style={styles.jogarPill}>
          <Text style={styles.jogarText}>JOGAR</Text>
        </View>
      )}

      <Pressable
        onPress={onPress}
        disabled={isMastered}
        accessibilityRole="button"
        accessibilityLabel={`${lesson.title} (${stateHint})`}
        style={({ pressed }) => [
          styles.plateBtn,
          {
            backgroundColor: crustFill,
            borderColor: plateBorder
          },
          isActive && styles.plateBtnActive,
          isLocked && styles.plateBtnLocked,
          pressed && !isLocked && styles.plateBtnPressed
        ]}
      >
        <View style={[styles.innerPlate, { backgroundColor: plateFill }]}>
          <TrailNodeIcon
            kind={lesson.iconKind}
            locked={isLocked}
            color={iconColor}
            size={30}
          />
        </View>

        {isLocked && (
          <View style={styles.cornerBadge}>
            <PadlockIcon size={13} color={theme.color.onSurfaceMuted} />
          </View>
        )}

        {isCompleted && (
          <View style={[styles.cornerBadge, styles.cornerBadgeDone]}>
            <Svg width={13} height={13} viewBox="0 0 24 24">
              <Path
                d="M5 13l4 4L19 7"
                fill="none"
                stroke={theme.color.white}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        )}

        {!isLocked && !isCompleted && (isFinal || isSpecial) && (
          <View style={[styles.cornerBadge, styles.cornerBadgeSpecial]}>
            <Svg width={13} height={13} viewBox="0 0 24 24">
              {isFinal ? (
                <Path
                  d="M4 18l2-9 6 4 6-4 2 9H4z"
                  fill={theme.color.onSurface}
                />
              ) : (
                <Circle cx={12} cy={12} r={5} fill={theme.color.action} />
              )}
            </Svg>
          </View>
        )}
      </Pressable>

      {kindBadge && (
        <View
          style={[
            styles.kindTag,
            isFinal ? styles.kindTagFinal : styles.kindTagSpecial,
            isLocked && styles.kindTagLocked
          ]}
        >
          <Text style={[styles.kindTagText, isLocked && styles.kindTagTextLocked]}>
            {kindBadge}
          </Text>
        </View>
      )}

      <Text
        style={[
          styles.label,
          { width: clusterWidth },
          isLocked && styles.labelLocked
        ]}
        numberOfLines={2}
      >
        {lesson.title}
      </Text>

      {isCompleted && (
        <View style={styles.starsRow} accessibilityLabel={`${stars} de 3 estrelas`}>
          {[1, 2, 3].map((n) => (
            <Svg key={n} width={14} height={14} viewBox="0 0 24 24">
              <Path
                fill={n <= stars ? theme.color.gold : theme.color.surfaceHigh}
                stroke={pizzaSvgColors.strokeInk}
                strokeWidth={1.6}
                strokeLinejoin="round"
                d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z"
              />
            </Svg>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cluster: {
    alignItems: "center",
    gap: theme.space.xs
  },
  jogarPill: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.hudBg,
    borderWidth: 2,
    borderColor: theme.color.gold
  },
  jogarText: {
    fontFamily: theme.font.display,
    fontSize: 11,
    color: theme.color.hudGold
  },
  plateBtn: {
    width: 80,
    height: 80,
    borderRadius: theme.shape.full,
    borderWidth: 3,
    borderBottomWidth: 7,
    alignItems: "center",
    justifyContent: "center",
    position: "relative"
  },
  plateBtnActive: {
    shadowColor: theme.color.gold,
    shadowOpacity: 0.4,
    shadowRadius: 8
  },
  plateBtnLocked: {
    borderStyle: "dashed",
    borderBottomWidth: 4,
    opacity: 0.88
  },
  plateBtnPressed: {
    borderBottomWidth: 3,
    transform: [{ translateY: 3 }]
  },
  innerPlate: {
    width: 62,
    height: 62,
    borderRadius: theme.shape.full,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: theme.color.surfaceLow
  },
  cornerBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 25,
    height: 25,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderColor: theme.color.outlineVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  cornerBadgeDone: {
    backgroundColor: theme.color.success,
    borderColor: theme.color.surface
  },
  cornerBadgeSpecial: {
    backgroundColor: theme.color.gold,
    borderColor: theme.color.surface
  },
  kindTag: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.hair,
    borderRadius: theme.shape.full,
    borderWidth: 1.5
  },
  kindTagSpecial: {
    backgroundColor: theme.color.magicSoft,
    borderColor: theme.color.magicBorderSoft
  },
  kindTagFinal: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.gold
  },
  kindTagLocked: {
    backgroundColor: theme.color.surfaceMid,
    borderColor: theme.color.outlineVariant
  },
  kindTagText: {
    fontFamily: theme.font.bodyExtraBold,
    fontSize: 10,
    color: theme.color.onSurface
  },
  kindTagTextLocked: {
    color: theme.color.onSurfaceMuted
  },
  label: {
    fontFamily: theme.font.display,
    fontSize: 13,
    lineHeight: 16.5,
    color: theme.color.onSurface,
    textAlign: "center"
  },
  labelLocked: {
    color: theme.color.onSurfaceMuted
  },
  starsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xxs
  }
});
