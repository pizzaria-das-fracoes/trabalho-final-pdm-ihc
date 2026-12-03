import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { ActionButton } from "@/view/components/actionButton";
import { Screen } from "@/view/components/screen";
import { theme } from "@/view/theme";
import { useProgressViewModel } from "@/viewmodel/useProgressViewModel";

const SettingsScreen = () => {
  const [state, actions] = useProgressViewModel();

  const content = (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>Configurações</Text>
      {state.error && <Text accessibilityRole="alert" style={styles.errorText}>{state.error}</Text>}
      <ActionButton label={state.profile.soundEnabled ? "Desligar sons do jogo" : "Ligar sons do jogo"} variant="outline" onPress={actions.handleToggleSound} />
      {state.editingName ? (
        <View style={styles.nameEditBox}>
          <Text style={styles.metricLabel}>Nome do Chef</Text>
          <TextInput
            value={state.draftName}
            onChangeText={actions.handleDraftNameChange}
            accessibilityLabel="Nome do Chef"
            placeholder="Nome do Chef"
            placeholderTextColor={theme.color.onSurfaceMuted}
            style={styles.nameInput}
            maxLength={24}
            autoCapitalize="words"
          />
          <View style={styles.confirmRow}>
            <View style={styles.confirmBtnWrap}>
              <ActionButton label="Salvar" variant="primary" size="sm" onPress={actions.handleSaveName} />
            </View>
            <View style={styles.confirmBtnWrap}>
              <ActionButton label="Cancelar" variant="outline" size="sm" onPress={actions.handleCancelEditName} />
            </View>
          </View>
        </View>
      ) : (
        <ActionButton label="Editar nome" variant="outline" onPress={actions.handleStartEditName} />
      )}
      <ActionButton label="Política de Privacidade" variant="outline" onPress={() => actions.handleNavigate("/privacy-policy")} />

      {!state.confirmReset ? (
        <ActionButton label="Zerar progresso" variant="outline" onPress={actions.handleRequestReset} />
      ) : (
        <View style={styles.nameEditBox}>
          <Text style={styles.metricLabel}>Isso apaga o progresso salvo, incluindo estrelas e conquistas.</Text>
          <View style={styles.confirmRow}>
            <View style={styles.confirmBtnWrap}>
              <ActionButton label="Confirmar" variant="danger" size="sm" onPress={actions.handleConfirmReset} />
            </View>
            <View style={styles.confirmBtnWrap}>
              <ActionButton label="Cancelar" variant="outline" size="sm" onPress={actions.handleCancelReset} />
            </View>
          </View>
        </View>
      )}
      <ActionButton label="Voltar ao Perfil" variant="outline" onPress={actions.handleCloseSettings} />
    </View>
  );

  return (
    <Screen
      headerless
      navigation={false}
      hideBalance
      coins={state.profile.coins}
      equippedTopping={state.profile.equippedTopping}
      activeRoute={state.activeRoute}
      onNavigate={actions.handleNavigate}
    >
      <FlatList
        data={[]}
        renderItem={() => null}
        ListHeaderComponent={content}
        keyboardShouldPersistTaps="handled"
      />
    </Screen>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  section: {
    gap: theme.space.md,
    padding: theme.space.lg
  },
  heading: { ...theme.type.sectionTitle, color: theme.color.onSurface },
  metricLabel: { ...theme.type.body, color: theme.color.onSurfaceMuted },
  errorText: { ...theme.type.body, color: theme.color.error },
  confirmRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  confirmBtnWrap: {
    width: 104
  },
  nameEditBox: {
    gap: theme.space.sm
  },
  nameInput: {
    minHeight: theme.touchTarget,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.surfaceLow,
    borderWidth: 1.5,
    borderColor: theme.color.outlineVariant,
    fontFamily: theme.font.body,
    fontSize: theme.type.body.fontSize,
    color: theme.color.onSurface
  },
});
