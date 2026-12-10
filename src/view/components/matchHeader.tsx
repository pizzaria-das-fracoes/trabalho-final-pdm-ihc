import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { CheeseBalance } from "@/view/components/cheeseBalance";
import { theme } from "@/view/theme";

export type MatchProgress = {
  roundIndex: number;
  totalRounds: number;
  streak: number;
};

type MatchHeaderProps = {
  title: string;
  coins?: number;
  embedded?: boolean;
  featuredTitle?: boolean;
  showScene?: boolean;
  progress?: MatchProgress;
  onBack: () => void;
};

export const MatchHeader = ({ title, coins, embedded = false, featuredTitle = false, showScene = true, progress, onBack }: MatchHeaderProps) => {
  const { top } = useSafeAreaInsets();
  const round = progress ? Math.min(progress.roundIndex + 1, progress.totalRounds) : 0;
  const percent = progress && progress.totalRounds > 0 ? round / progress.totalRounds * 100 : 0;

  const progressBar = progress && (
    <View style={styles.progress}>
      <View style={styles.row}>
        <Text style={styles.counter}>Pedido {round}/{progress.totalRounds}</Text>
        {progress.streak >= 2 && <Text style={styles.combo}>Combo ×{progress.streak}</Text>}
      </View>
      <View
        style={styles.track}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Progresso da fase"
        accessibilityValue={{ min: 0, max: progress.totalRounds, now: round }}
      >
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );

  return (
    <View style={[styles.shell, embedded ? styles.embeddedShell : { paddingTop: Math.max(top - theme.space.xs, theme.space.none) }]}>
      {!embedded && showScene && (
        <Image
          source={require("../../../assets/v3/pizzaria-perfil.png")}
          resizeMode="cover"
          accessible={false}
          style={styles.scene}
        />
      )}
      <View style={styles.header}>
        <View style={styles.inner}>
          <View style={styles.row}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar para a Aventura"
              onPress={onBack}
              style={({ pressed }) => [styles.back, pressed && styles.backPressed]}
            >
              <Svg width={theme.space.xxl} height={theme.space.xxl} viewBox="0 0 24 24">
                <Path d="M19 12H5m7-7-7 7 7 7" stroke={theme.color.hudText} fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </Pressable>
            {embedded ? <View style={styles.inlineProgress}>{progressBar}</View> : (
              <>
                <Text accessibilityRole="header" style={[styles.title, featuredTitle && styles.featuredTitle]}>{title}</Text>
                {featuredTitle && coins === undefined && <View style={styles.titleSpacer} />}
              </>
            )}
            {coins !== undefined && <CheeseBalance coins={coins} dark />}
          </View>
          {!embedded && progressBar}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shell: { backgroundColor: theme.color.hudBg },
  embeddedShell: {
    borderTopLeftRadius: theme.shape.xl,
    borderTopRightRadius: theme.shape.xl,
    overflow: "hidden"
  },
  scene: { width: "100%", height: theme.space.xxxxl },
  header: {
    paddingTop: theme.space.xs,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.sm,
    backgroundColor: theme.color.hudBg,
    borderBottomColor: theme.color.hudBorder,
    borderBottomWidth: theme.space.xxs
  },
  inner: { width: "100%", gap: theme.space.sm },
  row: { flexDirection: "row", alignItems: "center", gap: theme.space.sm },
  back: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.hudButton
  },
  backPressed: { backgroundColor: theme.color.hudBorder },
  title: { ...theme.type.subtitle, flex: 1, minWidth: theme.space.none, color: theme.color.hudText },
  featuredTitle: {
    ...theme.type.screenTitle,
    textAlign: "center",
    color: theme.color.actionEdge,
    backgroundColor: theme.color.accentWarmBg,
    borderColor: theme.color.outlineVariant,
    borderWidth: theme.space.hair,
    borderRadius: theme.shape.full,
    paddingVertical: theme.space.xs,
    paddingHorizontal: theme.space.sm
  },
  titleSpacer: { width: theme.touchTarget },
  inlineProgress: { flex: 1 },
  progress: { gap: theme.space.xs },
  counter: { ...theme.type.label, flex: 1, color: theme.color.hudText },
  combo: { ...theme.type.label, color: theme.color.hudGold },
  track: { height: theme.space.md, borderRadius: theme.shape.full, backgroundColor: theme.color.hudButton, overflow: "hidden" },
  fill: { height: "100%", borderRadius: theme.shape.full, backgroundColor: theme.color.success }
});
