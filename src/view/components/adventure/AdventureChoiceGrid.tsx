import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/view/theme";

type AdventureChoiceGridProps = {
  options: string[];
  selected: string | null;
  wrongAttempts: string[];
  correct?: boolean;
  disabled?: boolean;
  onSelect: (value: string) => void;
};

export const AdventureChoiceGrid = ({
  options,
  selected,
  wrongAttempts,
  correct = false,
  disabled = false,
  onSelect
}: AdventureChoiceGridProps) => (
  <View style={styles.list}>
    {options.map((option, idx) => {
      const isSelected = selected === option;
      const isCorrect = correct && isSelected;
      const isWrong = wrongAttempts.includes(option);
      const isDisabled = disabled || isWrong;
      const letter = String.fromCharCode(65 + idx);

      return (
        <Pressable
          key={option}
          disabled={isDisabled}
          onPress={() => onSelect(option)}
          accessibilityRole="button"
          accessibilityLabel={`Alternativa ${letter}: ${option}`}
          accessibilityHint={isCorrect ? "Resposta correta" : undefined}
          accessibilityState={{ selected: isSelected, disabled: isDisabled }}
          style={({ pressed }) => [
            styles.optionBtn,
            isSelected && styles.optionSelected,
            isCorrect && styles.optionCorrect,
            isWrong && styles.optionWrong,
            pressed && !isDisabled && styles.optionPressed
          ]}
        >
          <View
            style={[
              styles.letterBadge,
              isSelected && styles.letterBadgeSelected,
              isCorrect && styles.letterBadgeCorrect,
              isWrong && styles.letterBadgeWrong
            ]}
          >
            <Text
              selectable={false}
              style={[
                styles.letterText,
                isSelected && styles.letterTextSelected,
                isWrong && styles.letterTextWrong
              ]}
            >
              {letter}
            </Text>
          </View>

          <Text
            selectable={false}
            style={[
              styles.optionText,
              isSelected && styles.optionTextSelected,
              isWrong && styles.optionTextWrong
            ]}
          >
            {option}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  list: {
    width: "100%",
    gap: theme.space.sm
  },
  optionBtn: {
    minHeight: theme.touchTarget,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: theme.color.outlineVariant
  },
  optionSelected: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.action
  },
  optionCorrect: {
    backgroundColor: theme.color.successSoft,
    borderColor: theme.color.successEdge
  },
  optionWrong: {
    backgroundColor: theme.color.surfaceMid,
    borderColor: theme.color.errorBorderSoft,
    borderBottomWidth: 2,
    opacity: 0.72
  },
  optionPressed: {
    borderBottomWidth: 2,
    transform: [{ translateY: 2 }]
  },
  letterBadge: {
    width: 30,
    height: 30,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  letterBadgeSelected: {
    backgroundColor: theme.color.action,
    borderColor: theme.color.actionEdge
  },
  letterBadgeCorrect: {
    backgroundColor: theme.color.success,
    borderColor: theme.color.successEdge
  },
  letterBadgeWrong: {
    backgroundColor: theme.color.errorSoft,
    borderColor: theme.color.errorBorderSoft
  },
  letterText: {
    fontFamily: theme.font.display,
    fontSize: 13.5,
    color: theme.color.onSurface
  },
  letterTextSelected: {
    color: theme.color.onAction
  },
  letterTextWrong: {
    color: theme.color.errorEdge
  },
  optionText: {
    flex: 1,
    fontFamily: theme.font.display,
    fontSize: 15,
    lineHeight: 20,
    color: theme.color.onSurface
  },
  optionTextSelected: {
    color: theme.color.onSurface
  },
  optionTextWrong: {
    color: theme.color.onSurfaceMuted,
    textDecorationLine: "line-through"
  }
});
