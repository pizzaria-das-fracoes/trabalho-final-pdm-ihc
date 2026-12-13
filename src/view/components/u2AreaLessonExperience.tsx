import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Polygon, Rect } from "react-native-svg";
import type {
  U2AreaPedagogyStage,
  U2AreaPracticeSelection,
  U2AreaPracticeSummary,
  U2AreaRepresentation
} from "@/model/entities/u2AreaPedagogy";
import type { HatId } from "@/model/entities/progress";
import { Pizza } from "@/view/components/pizza";
import { FatinhoBubble } from "@/view/components/pizzaAvatar";
import { GameSurface } from "@/view/components/screen";
import { theme } from "@/view/theme";

type U2AreaLessonExperienceProps = {
  stage: U2AreaPedagogyStage;
  representation: U2AreaRepresentation;
  practiceSelection: U2AreaPracticeSelection;
  practiceSummary: U2AreaPracticeSummary;
  practiceMessage: string | null;
  practiceComplete: boolean;
  learningReturnStage: U2AreaPedagogyStage;
  reviewingLearning: boolean;
  showHint: boolean;
  hat: HatId;
  onStartPractice: () => void;
  onSkipLearning: () => void;
  onReviewLearning: () => void;
  onSelectPracticeGroup: (kind: "tens" | "threes", groupIndex: number) => void;
  onResetPractice: () => void;
  onCheckPractice: () => void;
  onStartAssessment: () => void;
  onToggleHint: () => void;
};

const GroupIllustration = ({ kind, countLabel, decorative = false }: { kind: "table" | "box"; countLabel: string; decorative?: boolean }) => (
  <View style={styles.groupIllustration} accessible={!decorative} accessibilityRole={decorative ? undefined : "image"} accessibilityLabel={decorative ? undefined : `${kind === "table" ? "Bandeja de mini-pizzas" : "Caixa de mini-pizzas"}: ${countLabel}`} importantForAccessibility={decorative ? "no-hide-descendants" : "auto"} accessibilityElementsHidden={decorative}>
    {kind === "table" ? (
      <Pizza denominator={1} selected={[0]} label="Mini-pizza que representa o grupo" size={36} showSummary={false} />
    ) : (
      <View style={styles.boxIcon}>
        <Svg width={48} height={40} viewBox="0 0 48 40" aria-hidden={true}>
          <Polygon points="4,12 24,3 44,12 24,21" fill={theme.color.goldSoft} stroke={theme.color.actionEdge} strokeWidth={2} />
          <Rect x={4} y={12} width={40} height={22} rx={3} fill={theme.color.surface} stroke={theme.color.actionEdge} strokeWidth={2} />
          <Polygon points="4,12 24,21 24,34 4,25" fill={theme.color.accentSoft} stroke={theme.color.actionEdge} strokeWidth={1.5} />
        </Svg>
        <Text style={styles.boxText}>CAIXA</Text>
      </View>
    )}
    <Text style={styles.groupCount}>{countLabel}</Text>
  </View>
);

const RepresentationRows = ({ representation, learning }: { representation: U2AreaRepresentation; learning: boolean }) => (
  <View style={styles.representationRows}>
    {representation.rows.map((row, index) => (
      <GameSurface key={`${row.groupsLabel}-${index}`} style={styles.representationRow}>
        <GroupIllustration kind={row.groupKind} countLabel={row.groupsLabel} />
        <View style={styles.representationCopy}>
          <Text style={styles.rowTitle}>{row.quantityLabel}</Text>
          {learning && row.subtotalLabel && <Text style={styles.subtotal}>{row.subtotalLabel}</Text>}
        </View>
      </GameSurface>
    ))}
    {learning && representation.summary && (
      <Text accessibilityRole="text" style={styles.learningSummary}>{representation.summary}</Text>
    )}
    {!learning && representation.rows.some((row) => row.groupKind === "box") && (
      <Text style={styles.legend}>Cada caixa contém 100 mini pizzas. Os desenhos agrupam caixas; não mostram cada mini-pizza.</Text>
    )}
  </View>
);

const PracticeGroupButton = ({
  kind,
  groupIndex,
  selected,
  onPress
}: {
  kind: "tens" | "threes";
  groupIndex: number;
  selected: boolean;
  onPress: () => void;
}) => {
  const amount = kind === "tens" ? 10 : 3;
  const label = `${selected ? "Remover" : "Selecionar"} bandeja de ${amount} mini pizzas, mesa ${groupIndex + 1}`;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      style={[styles.practiceGroup, selected && styles.practiceGroupSelected]}
    >
      <GroupIllustration kind="table" countLabel={`${amount} mini pizzas`} decorative />
      <Text style={styles.practiceGroupLabel}>{`Mesa ${groupIndex + 1}`}</Text>
    </Pressable>
  );
};

export const U2AreaLessonExperience = ({
  stage,
  representation,
  practiceSelection,
  practiceSummary,
  practiceMessage,
  practiceComplete,
  learningReturnStage,
  reviewingLearning,
  showHint,
  hat,
  onStartPractice,
  onSkipLearning,
  onReviewLearning,
  onSelectPracticeGroup,
  onResetPractice,
  onCheckPractice,
  onStartAssessment,
  onToggleHint
}: U2AreaLessonExperienceProps) => {
  if (stage === "learning") {
    return (
      <View style={styles.stage}>
        <Text accessibilityRole="header" style={styles.eyebrow}>APRENDA COM FATINHO</Text>
        <FatinhoBubble hat={hat} mood="thinking" message="Cada mesa pediu 12. Separe 12 em 10 e 2." animated={false} />
        <RepresentationRows representation={representation} learning />
        <Text style={styles.explanation}>3 grupos de 10 = 30. 3 grupos de 2 = 6. Juntando: 36 mini pizzas.</Text>
        <View style={styles.actionsRow}>
          {!reviewingLearning && (
            <Pressable accessibilityRole="button" accessibilityLabel="Pular explicação e ir para a prática" onPress={onSkipLearning} style={styles.secondaryAction}>
              <Text style={styles.secondaryActionText}>Pular explicação</Text>
            </Pressable>
          )}
          <Pressable accessibilityRole="button" accessibilityLabel={reviewingLearning ? learningReturnStage === "assessment" && practiceComplete ? "Voltar ao desafio" : "Voltar à prática" : "Começar prática guiada"} onPress={onStartPractice} style={styles.primaryAction}>
            <Text style={styles.primaryActionText}>{reviewingLearning ? learningReturnStage === "assessment" && practiceComplete ? "Voltar ao desafio" : "Voltar à prática" : "Praticar"}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (stage === "practice") {
    return (
      <View style={styles.stage}>
        <Text accessibilityRole="header" style={styles.eyebrow}>PRATIQUE COM AJUDA</Text>
        <FatinhoBubble hat={hat} mood="thinking" message="4 mesas pediram 13 mini pizzas. Selecione 4 bandejas de 10 e 4 bandejas de 3." animated={false} />
        <View style={styles.practiceSection}>
          <Text style={styles.sectionTitle}>Bandejas de 10 · subtotal: {practiceSummary.tensSubtotal}</Text>
          <View style={styles.practiceGrid}>
            {Array.from({ length: 4 }, (_, index) => (
              <PracticeGroupButton key={`ten-${index}`} kind="tens" groupIndex={index} selected={practiceSelection.tensGroups.includes(index)} onPress={() => onSelectPracticeGroup("tens", index)} />
            ))}
          </View>
        </View>
        <View style={styles.practiceSection}>
          <Text style={styles.sectionTitle}>Bandejas de 3 · subtotal: {practiceSummary.threesSubtotal}</Text>
          <View style={styles.practiceGrid}>
            {Array.from({ length: 4 }, (_, index) => (
              <PracticeGroupButton key={`three-${index}`} kind="threes" groupIndex={index} selected={practiceSelection.threesGroups.includes(index)} onPress={() => onSelectPracticeGroup("threes", index)} />
            ))}
          </View>
        </View>
        <Text accessibilityLiveRegion="polite" style={styles.practiceTotal}>Total selecionado: {practiceSummary.total} mini pizzas</Text>
        {practiceMessage && <View accessibilityLiveRegion="polite"><FatinhoBubble hat={hat} mood={practiceComplete ? "happy" : "thinking"} message={practiceMessage} animated={false} /></View>}
        <View style={styles.actionsRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Reiniciar prática" onPress={onResetPractice} style={styles.secondaryAction}>
            <Text style={styles.secondaryActionText}>Reiniciar</Text>
          </Pressable>
          {!practiceComplete ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Conferir agrupamentos da prática" onPress={onCheckPractice} style={styles.primaryAction}>
              <Text style={styles.primaryActionText}>Conferir grupos</Text>
            </Pressable>
          ) : (
            <Pressable accessibilityRole="button" accessibilityLabel="Ir para os desafios avaliativos" onPress={onStartAssessment} style={styles.primaryAction}>
              <Text style={styles.primaryActionText}>Ir aos desafios</Text>
            </Pressable>
          )}
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Rever explicação do Fatinho" onPress={onReviewLearning} style={styles.textAction}>
          <Text style={styles.textActionLabel}>Rever explicação</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.stage}>
      <Text accessibilityRole="header" style={styles.eyebrow}>RESOLVA SOZINHO</Text>
      <RepresentationRows representation={representation} learning={false} />
      <Pressable accessibilityRole="button" accessibilityLabel={showHint ? "Ocultar dica do Fatinho" : "Mostrar dica do Fatinho"} onPress={onToggleHint} style={styles.textAction}>
        <Text style={styles.textActionLabel}>{showHint ? "Ocultar dica" : "Precisa de ajuda? Dica do Fatinho"}</Text>
      </Pressable>
      {showHint && <View accessibilityLiveRegion="polite"><FatinhoBubble hat={hat} mood="thinking" message="Separe o pedido em grupos menores e calcule cada subtotal. Depois, junte os subtotais." animated={false} /></View>}
      <Pressable accessibilityRole="button" accessibilityLabel="Rever explicação do Fatinho" onPress={onReviewLearning} style={styles.textAction}>
        <Text style={styles.textActionLabel}>Rever explicação</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  stage: { width: "100%", gap: theme.space.md },
  eyebrow: { fontFamily: theme.font.bodyExtraBold, fontSize: 14, color: theme.color.action },
  representationRows: { gap: theme.space.sm },
  representationRow: { flexDirection: "row", alignItems: "center", gap: theme.space.md, padding: theme.space.md, borderRadius: theme.shape.lg },
  groupIllustration: { alignItems: "center", justifyContent: "center", minWidth: 76, gap: theme.space.xxs },
  groupCount: { fontFamily: theme.font.bodyExtraBold, fontSize: 12, color: theme.color.onSurface, textAlign: "center" },
  representationCopy: { flex: 1, gap: theme.space.xxs },
  rowTitle: { fontFamily: theme.font.bodyBold, fontSize: 15, lineHeight: 20, color: theme.color.onSurface },
  subtotal: { fontFamily: theme.font.bodyExtraBold, fontSize: 15, color: theme.color.successInk },
  learningSummary: { fontFamily: theme.font.display, fontSize: 18, color: theme.color.onSurface, textAlign: "center" },
  explanation: { padding: theme.space.md, borderRadius: theme.shape.md, backgroundColor: theme.color.surfaceLow, fontFamily: theme.font.bodyBold, fontSize: 15, lineHeight: 21, color: theme.color.onSurface },
  actionsRow: { flexDirection: "row", flexWrap: "wrap", gap: theme.space.sm, justifyContent: "flex-end" },
  primaryAction: { minHeight: theme.touchTarget, paddingHorizontal: theme.space.lg, paddingVertical: theme.space.sm, alignItems: "center", justifyContent: "center", borderRadius: theme.shape.full, backgroundColor: theme.color.action, flexGrow: 1 },
  primaryActionText: { fontFamily: theme.font.bodyExtraBold, fontSize: 15, color: theme.color.onAction, textAlign: "center" },
  secondaryAction: { minHeight: theme.touchTarget, paddingHorizontal: theme.space.md, paddingVertical: theme.space.sm, alignItems: "center", justifyContent: "center", borderRadius: theme.shape.full, backgroundColor: theme.color.surfaceLow, borderWidth: 1, borderColor: theme.color.outline, flexGrow: 1 },
  secondaryActionText: { fontFamily: theme.font.bodyBold, fontSize: 14, color: theme.color.onSurface, textAlign: "center" },
  practiceSection: { gap: theme.space.sm },
  sectionTitle: { fontFamily: theme.font.bodyExtraBold, fontSize: 14, lineHeight: 19, color: theme.color.onSurface },
  practiceGrid: { flexDirection: "row", flexWrap: "wrap", gap: theme.space.sm },
  practiceGroup: { minWidth: theme.touchTarget * 1.45, minHeight: theme.touchTarget * 1.6, flexGrow: 1, flexBasis: "20%", alignItems: "center", justifyContent: "center", padding: theme.space.sm, borderRadius: theme.shape.lg, backgroundColor: theme.color.surfaceLow, borderWidth: 2, borderColor: theme.color.outlineVariant, gap: theme.space.xs },
  practiceGroupSelected: { backgroundColor: theme.color.accentSoft, borderColor: theme.color.action },
  practiceGroupLabel: { fontFamily: theme.font.bodyBold, fontSize: 12, color: theme.color.onSurface },
  practiceTotal: { fontFamily: theme.font.display, fontSize: 17, color: theme.color.onSurface },
  textAction: { minHeight: theme.touchTarget, justifyContent: "center", paddingHorizontal: theme.space.sm },
  textActionLabel: { fontFamily: theme.font.bodyBold, fontSize: 14, color: theme.color.action, textDecorationLine: "underline" },
  legend: { fontFamily: theme.font.body, fontSize: 13, lineHeight: 19, color: theme.color.onSurfaceMuted },
  boxIcon: { alignItems: "center", justifyContent: "center", padding: theme.space.xxs, gap: theme.space.xxs },
  boxText: { fontFamily: theme.font.bodyExtraBold, fontSize: 10, color: theme.color.onSurface }
});
