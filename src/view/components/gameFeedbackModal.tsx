import { BlurView, type BlurViewProps } from "expo-blur";
import { FlatList, Modal, PanResponder, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { HatId } from "@/model/entities/progress";
import { ActionButton } from "@/view/components/actionButton";
import { PizzaAvatar } from "@/view/components/pizzaAvatar";
import { theme } from "@/view/theme";

type GameFeedbackModalProps = {
  visible: boolean;
  blurTarget?: BlurViewProps["blurTarget"];
  correct: boolean;
  message: string;
  xp?: number;
  hat: HatId;
  busy?: boolean;
  nextLabel?: string;
  onDismiss?: () => void;
  onContinue: () => void;
};

export const GameFeedbackModal = ({
  visible,
  blurTarget,
  correct,
  message,
  xp,
  hat,
  busy = false,
  nextLabel = "Próximo desafio",
  onDismiss,
  onContinue
}: GameFeedbackModalProps) => {
  const insets = useSafeAreaInsets();

  const dismissGesture = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) =>
      Boolean(onDismiss) &&
      !busy &&
      gesture.dy > 8 &&
      gesture.dy > Math.abs(gesture.dx),
    onPanResponderRelease: (_, gesture) => {
      if (!busy && gesture.dy > 45) {
        onDismiss?.();
      }
    }
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (busy) return;
        if (onDismiss) onDismiss();
        else if (!correct && !blurTarget) onContinue();
      }}
    >
      <View style={[
        styles.overlay,
        { paddingTop: insets.top }
      ]}>
        {blurTarget && (
          <BlurView
            blurTarget={blurTarget}
            blurMethod="dimezisBlurViewSdk31Plus"
            intensity={65}
            tint="dark"
            pointerEvents="none"
            style={StyleSheet.absoluteFill}
          />
        )}

        <View
          accessibilityViewIsModal
          style={[
            styles.panel,
            {
              paddingBottom: Math.max(
                insets.bottom,
                theme.space.xl
              )
            }
          ]}
        >
          {onDismiss && (
            <View
              {...dismissGesture.panHandlers}
              style={styles.dragArea}
              accessible={false}
            >
              <View style={styles.dragHandle} />
            </View>
          )}

          {onDismiss && (
            <ActionButton
              label="Ver questão"
              variant="outline"
              disabled={busy}
              onPress={onDismiss}
            />
          )}

          <FlatList
            style={styles.content}
            data={[message]}
            keyExtractor={(_, index) => String(index)}
            ListHeaderComponent={
              <View style={styles.header}>
                <PizzaAvatar
                  size={theme.touchTarget}
                  hat={hat}
                  mood={correct ? "excited" : "thinking"}
                  label="Fatinho"
                />
                <Text
                  accessibilityRole="header"
                  style={[
                    styles.title,
                    {
                      color: correct
                        ? theme.color.successInk
                        : theme.color.error
                    }
                  ]}
                >
                  {correct ? "Mandou bem!" : "Veja onde errou"}
                </Text>
                {correct && xp !== undefined && xp > 0 && (
                  <Text style={styles.reward}>+{xp} XP</Text>
                )}
              </View>
            }
            renderItem={({ item }) => (
              <Text
                accessibilityLiveRegion="polite"
                style={styles.message}
              >
                {item}
              </Text>
            )}
          />

          <ActionButton
            label={correct ? nextLabel : "Tentar novamente"}
            variant={correct ? "success" : "primary"}
            disabled={busy}
            onPress={onContinue}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: theme.color.overlayScrim
  },
  panel: {
    maxHeight: "90%",
    backgroundColor: theme.color.surface,
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    padding: theme.space.xl,
    gap: theme.space.lg
  },
  dragArea: {
    minHeight: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center"
  },
  dragHandle: {
    width: theme.touchTarget,
    height: theme.space.xs,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.outline
  },
  content: {
    flexGrow: 0,
    flexShrink: 1
  },
  header: {
    alignItems: "center",
    gap: theme.space.md,
    paddingBottom: theme.space.lg
  },
  title: {
    ...theme.type.sectionTitle,
    textAlign: "center"
  },
  reward: {
    ...theme.type.indicator,
    color: theme.color.successInk
  },
  message: {
    ...theme.type.body,
    color: theme.color.onSurface,
    paddingBottom: theme.space.lg
  }
});
