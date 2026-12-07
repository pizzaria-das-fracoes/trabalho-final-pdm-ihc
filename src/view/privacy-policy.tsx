import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { GameSurface, Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { usePrivacyPolicyViewModel } from "@/viewmodel/usePrivacyPolicyViewModel";

const PrivacyPolicyScreen = () => {
  const [state, actions] = usePrivacyPolicyViewModel();

  const listHeader = (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Voltar às configurações"
        onPress={actions.handleBack}
        style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
      >
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Path
            d="m15 5-7 7 7 7"
            fill="none"
            stroke={theme.color.action}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
        <Text style={styles.backLabel}>Voltar às configurações</Text>
      </Pressable>
      <View style={styles.titleRow}>
        <Svg width={32} height={32} viewBox="0 0 24 24">
          <Path
            d="M12 3 4.5 6v5.5c0 4.5 3.2 7.8 7.5 9.5 4.3-1.7 7.5-5 7.5-9.5V6L12 3Z"
            fill="none"
            stroke={theme.color.action}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <Path
            d="M9.5 11V9.5a2.5 2.5 0 0 1 5 0V11m-5.8 0h6.6v5h-6.6z"
            fill="none"
            stroke={theme.color.action}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
        <View style={styles.titleText}>
          <Text accessibilityRole="header" style={styles.title}>
            Política de Privacidade
          </Text>
          <Text style={styles.subtitle}>
            {state.appName} · versão {state.appVersion}
          </Text>
          <Text style={styles.subtitle}>Atualizada em {state.updatedAt}</Text>
        </View>
      </View>
      <Text style={styles.intro}>
        Informações sobre os dados tratados pelo FatiaMática e como consultar ou apagar o progresso.
      </Text>
    </View>
  );

  return (
    <Screen
      headerless
      navigation={false}
      hideBalance
      coins={0}
      equippedTopping="pepperoni"
      activeRoute="/privacy-policy"
      onNavigate={actions.handleBack}
    >
      <FlatList
        testID="privacy-policy-sections"
        data={state.sections}
        initialNumToRender={state.sections.length}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={listHeader}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <GameSurface style={styles.section}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              {item.title}
            </Text>
            {item.paragraphs.map((paragraph, index) => (
              <Text key={`${item.id}-${index}`} style={styles.paragraph}>
                {paragraph}
              </Text>
            ))}
            {item.id === "contato" ? (
              <Text
                accessibilityLabel={`E-mail oficial: ${state.contactEmail}`}
                selectable
                style={styles.email}
              >
                {state.contactEmail}
              </Text>
            ) : null}
          </GameSurface>
        )}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: theme.space.lgPlus,
    paddingBottom: theme.space.xxxl
  },
  header: {
    gap: theme.space.lg
  },
  backButton: {
    minHeight: theme.touchTarget,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surface
  },
  backButtonPressed: {
    backgroundColor: theme.color.surfaceLow
  },
  backLabel: {
    ...theme.type.label,
    color: theme.color.action
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.md
  },
  titleText: {
    flex: 1,
    gap: theme.space.xs
  },
  title: {
    ...theme.type.screenTitle,
    color: theme.color.onSurface
  },
  subtitle: {
    ...theme.type.label,
    color: theme.color.onSurfaceMuted
  },
  intro: {
    ...theme.type.body,
    color: theme.color.onSurface
  },
  section: {
    gap: theme.space.md,
    padding: theme.space.lgPlus,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface
  },
  sectionTitle: {
    ...theme.type.sectionTitle,
    color: theme.color.onSurface
  },
  paragraph: {
    ...theme.type.body,
    color: theme.color.onSurface,
    lineHeight: theme.type.body.lineHeight + theme.space.xs
  },
  email: {
    ...theme.type.body,
    color: theme.color.action,
    textDecorationLine: "underline",
    lineHeight: theme.type.body.lineHeight + theme.space.xs
  }
});

export default PrivacyPolicyScreen;
