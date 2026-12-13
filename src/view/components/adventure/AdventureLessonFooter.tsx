import { Pressable, StyleSheet, Text, View } from "react-native";
import type { HatId } from "@/model/entities/progress";
import { FatinhoBubble } from "@/view/components/pizzaAvatar";
import { theme } from "@/view/theme";

type AdventureLessonFooterProps = {
  feedback: { correct: boolean; message: string; xp?: number } | null;
  hat: HatId;
  reducedMotion?: boolean;
  busy: boolean;
  isLastRound: boolean;
  onNextRound: () => void;
};

export const AdventureLessonFooter = ({
  feedback,
  hat,
  reducedMotion = false,
  busy,
  isLastRound,
  onNextRound
}: AdventureLessonFooterProps) => {
  const isCorrect = Boolean(feedback?.correct);
  const canAdvance = isCorrect && !busy;
  const nextLabel = isLastRound ? "Concluir fase!" : "Próximo desafio";

  return (
    <View style={styles.container}>
      {feedback && (
        <View
          accessibilityLiveRegion="polite"
          style={[
            styles.feedbackBox,
            isCorrect ? styles.feedbackSuccess : styles.feedbackRetry
          ]}
        >
          <View style={styles.feedbackTopRow}>
            <View style={[styles.statusBadge, isCorrect ? styles.badgeSuccess : styles.badgeRetry]}>
              <Text style={styles.statusText}>
                {isCorrect ? "Mandou bem!" : "Vamos tentar de novo"}
              </Text>
            </View>
            {isCorrect && feedback.xp !== undefined && feedback.xp > 0 && (
              <View style={styles.xpPill}>
                <Text style={styles.xpText}>+{feedback.xp} XP</Text>
              </View>
            )}
          </View>

          <FatinhoBubble
            hat={hat}
            mood={isCorrect ? "excited" : "thinking"}
            message={feedback.message}
            animated={!reducedMotion}
            reducedMotion={reducedMotion}
          />
        </View>
      )}

      <Pressable
        disabled={!canAdvance}
        onPress={onNextRound}
        accessibilityRole="button"
        accessibilityLabel={nextLabel}
        accessibilityState={{ disabled: !canAdvance }}
        style={({ pressed }) => [
          styles.nextBtn,
          !canAdvance && styles.btnDisabled,
          pressed && canAdvance && styles.btnPressed
        ]}
      >
        <Text style={[styles.btnLabel, !canAdvance && styles.btnLabelDisabled]} selectable={false}>
          {nextLabel}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: theme.space.md
  },
  feedbackBox: {
    padding: theme.space.md,
    borderRadius: theme.shape.lg,
    borderWidth: 2,
    gap: theme.space.sm
  },
  feedbackSuccess: {
    backgroundColor: theme.color.successSoft,
    borderColor: theme.color.success
  },
  feedbackRetry: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.gold
  },
  feedbackTopRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.xs
  },
  statusBadge: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full
  },
  badgeSuccess: {
    backgroundColor: theme.color.success
  },
  badgeRetry: {
    backgroundColor: theme.color.action
  },
  statusText: {
    fontFamily: theme.font.display,
    fontSize: 12,
    color: theme.color.white
  },
  xpPill: {
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.xxs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.gold,
    borderWidth: 1.5,
    borderColor: theme.color.goldEdge
  },
  xpText: {
    fontFamily: theme.font.display,
    fontSize: 12,
    color: theme.color.goldInk
  },
  nextBtn: {
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.success,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.successEdge,
    alignItems: "center",
    justifyContent: "center"
  },
  btnDisabled: {
    backgroundColor: theme.color.disabledBg,
    borderColor: theme.color.outlineVariant,
    borderBottomWidth: 4
  },
  btnPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  btnLabel: {
    fontFamily: theme.font.display,
    fontSize: 16,
    lineHeight: 20,
    color: theme.color.white,
    textAlign: "center"
  },
  btnLabelDisabled: {
    color: theme.color.disabledLabel
  }
});
