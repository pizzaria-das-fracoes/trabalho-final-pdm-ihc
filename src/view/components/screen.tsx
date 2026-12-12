import { memo, useEffect, useId, type PropsWithChildren, type ReactNode } from "react";
import { BackHandler, Image, Modal, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions, type ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, FeDropShadow, Filter, Image as SvgImage, Path, Pattern, Rect } from "react-native-svg";
import type { ToppingId } from "@/model/entities/progress";
import { ActionButton } from "@/view/components/actionButton";
import { CheeseBalance } from "@/view/components/cheeseBalance";
import { MatchHeader, type MatchProgress } from "@/view/components/matchHeader";
import { Pizza } from "@/view/components/pizza";
import { theme } from "@/view/theme";

type NavItem = {
  route: string;
  label: string;
  icon: number;
};

const navItems: NavItem[] = [
  { route: "/adventure", label: "Aventura", icon: require("../../../assets/v3/aventura.png") },
  {
    route: "/arcade",
    label: "Arcade",
    icon: require("../../../assets/v3/arcade.png")
  },
  {
    route: "/progress",
    label: "Perfil",
    icon: require("../../../assets/v3/perfil.png")
  }
];

export type ExitConfirmation = {
  confirmingExit: boolean;
  handleSystemBack: () => boolean;
  handleRequestExit: () => void;
  handleContinue: () => void;
  handleConfirmExit: (onExit: () => void) => void;
};

export type MatchExit = {
  active: boolean;
  exitConfirmation: ExitConfirmation;
  onExit: () => void;
  title?: string;
};

type ScreenProps = PropsWithChildren<{
  navigation?: boolean;
  customHeader?: ReactNode;
  renderWithHeader?: (header: ReactNode) => ReactNode;
  fixedHeader?: boolean;
  balanceOnly?: boolean;
  title?: string;
  onOpenSettings?: () => void;
  onBack?: () => void;
  headerless?: boolean;
  backgroundScene?: ReactNode;
  fullWidthContent?: boolean;
  woodBackdrop?: boolean;
  ovenBackdrop?: boolean;
  fullScreenPattern?: boolean;
  hideBalance?: boolean;
  matchExit?: MatchExit;
  match?: MatchExit & {
    progress?: MatchProgress;
    showBalance?: boolean;
    featuredTitle?: boolean;
    showScene?: boolean;
  };
  appExitConfirmation?: ExitConfirmation;
  coins: number;
  equippedTopping: ToppingId;
  activeRoute: string;
  onNavigate: (route: string) => void;
}>;

const CanvasPattern = memo(function CanvasPattern({ id }: { id: string }) {
  return (
  <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none" aria-hidden={true}>
    <Defs>
      <Pattern id={id} width={40} height={40} patternUnits="userSpaceOnUse">
        <Rect x={0} y={0} width={20} height={20} fill={theme.color.action} opacity={0.045} />
        <Rect x={20} y={20} width={20} height={20} fill={theme.color.action} opacity={0.045} />
      </Pattern>
    </Defs>
    <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
  </Svg>
  );
});

export const GameSurface = ({ children, style, ...props }: ViewProps) => {
  const patternId = `gameCheck-${useId().replace(/[^a-z0-9_-]/gi, "")}`;
  const {
    borderRadius,
    borderTopLeftRadius,
    borderTopRightRadius,
    borderBottomLeftRadius,
    borderBottomRightRadius
  } = StyleSheet.flatten(style) ?? {};

  return (
    <View {...props} style={style}>
      <View
        pointerEvents="none"
        accessible={false}
        style={[
          StyleSheet.absoluteFill,
          styles.gamePatternClip,
          { borderRadius, borderTopLeftRadius, borderTopRightRadius, borderBottomLeftRadius, borderBottomRightRadius }
        ]}
      >
        <CanvasPattern id={patternId} />
      </View>
      {children}
    </View>
  );
};

export const Screen = ({
  children,
  customHeader,
  renderWithHeader,
  fixedHeader = false,
  balanceOnly = false,
  title,
  onOpenSettings,
  onBack,
  headerless = false,
  backgroundScene,
  fullWidthContent = false,
  woodBackdrop = false,
  ovenBackdrop = false,
  fullScreenPattern = false,
  hideBalance = false,
  match,
  matchExit,
  appExitConfirmation,
  navigation = true,
  coins,
  equippedTopping,
  activeRoute,
  onNavigate
}: ScreenProps) => {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const isShort = height < 740;
  const overlayHeader = !fixedHeader && (balanceOnly || Boolean(onOpenSettings));
  const settingsGlowId = `settingsGlow-${useId().replace(/[^a-z0-9_-]/gi, "")}`;

  const gameExit = match ?? matchExit;
  const exitConfirmation = gameExit?.exitConfirmation ?? appExitConfirmation;
  const handleSystemBack = gameExit?.active === false ? undefined : exitConfirmation?.handleSystemBack;

  useEffect(() => {
    if (Platform.OS !== "android" || !handleSystemBack) return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", handleSystemBack);
    return () => subscription.remove();
  }, [handleSystemBack]);

  const handleMatchBack = () => {
    if (match?.active) {
      match.exitConfirmation.handleRequestExit();
    } else {
      match?.onExit();
    }
  };

  const isNavActive = (route: string): boolean => {
    if (route === "/adventure") {
      return (
        activeRoute === route || activeRoute.startsWith("/lesson/") ||
        activeRoute === "/pizza" ||
        activeRoute === "/compare" ||
        activeRoute === "/equivalent" ||
        activeRoute === "/decimal" ||
        activeRoute === "/quantity" || activeRoute === "/number-line" || activeRoute === "/operations" ||
        activeRoute === "/monster" || activeRoute === "/memory" || activeRoute === "/kitchen" ||
        activeRoute === "/boss" || activeRoute === "/sequence"
      );
    }
    if (route === "/progress") {
      return activeRoute === "/progress" || activeRoute === "/about" || activeRoute === "/shop";
    }
    return activeRoute === route;
  };

  const header = match && title ? (
        <MatchHeader
          title={title}
          coins={match.showBalance ? coins : undefined}
          progress={match.progress}
          featuredTitle={match.featuredTitle}
          showScene={match.showScene}
          onBack={handleMatchBack}
        />
      ) : customHeader ?? (!headerless && <View
        pointerEvents={overlayHeader ? "box-none" : undefined}
        style={[
          styles.header,
          fullScreenPattern && styles.transparentBackground,
          isShort && styles.headerCompact,
          fixedHeader && styles.fixedHeaderCompact,
          fixedHeader && activeRoute === "/progress" && styles.profileFloatingHeader,
          { paddingTop: Math.max(insets.top, theme.space.xs) },
          overlayHeader && styles.overlayHeader
        ]}
      >
        {onBack ? (
          <View style={styles.headerInner}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar ao Perfil"
              onPress={onBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.headerIconPressed]}
            >
              <Svg width={24} height={24} viewBox="0 0 24 24">
                <Path
                  d="M19 12H5m7-7-7 7 7 7"
                  fill="none"
                  stroke={theme.color.onSurface}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>
            <Text accessibilityRole="header" style={styles.centeredTitle}>{title}</Text>
            <View style={styles.backButton} />
          </View>
        ) : onOpenSettings ? (
          <View style={[styles.headerInner, hideBalance && styles.rightHeaderInner]} pointerEvents="box-none">
            {!hideBalance && (
              <View style={styles.headerBalance}>
                <CheeseBalance coins={coins} />
              </View>
            )}
            <Pressable
              style={({ pressed }) => [
                styles.headerIcon,
                fixedHeader && styles.fixedHeaderIcon,
                activeRoute === "/progress" && styles.profileSettingsButton,
                pressed && styles.profileIconPressed
              ]}
              accessibilityRole="button"
              accessibilityLabel="Configurações"
              onPress={onOpenSettings}
            >
              <Svg width="100%" height="100%" viewBox="0 0 56 56" aria-hidden>
                <Defs>
                  <Filter id={settingsGlowId}>
                    <FeDropShadow dx={0} dy={0} stdDeviation={3} floodColor={theme.color.surface} result="softGlow" />
                    <FeDropShadow in="softGlow" dx={0} dy={0} stdDeviation={3} floodColor={theme.color.surface} />
                  </Filter>
                </Defs>
                <SvgImage
                  href={require("../../../assets/v3/configuracoes.png")}
                  x={2}
                  y={2}
                  width={52}
                  height={52}
                  filter={`url(#${settingsGlowId})`}
                />
              </Svg>
            </Pressable>
          </View>
        ) : <View style={[styles.headerInner, balanceOnly && styles.rightHeaderInner]}>
          {!balanceOnly && <Pressable
            onPress={() => onNavigate("/adventure")}
            accessibilityRole="button"
            accessibilityLabel="Abrir a trilha da Aventura"
            style={({ pressed }) => [styles.brandBtn, pressed && styles.brandBtnPressed]}
          >
            <Pizza
              denominator={4}
              selected={[0, 1, 2]}
              label="FatiaMática"
              size={30}
              showSummary={false}
              topping={equippedTopping}
            />
            <Text style={styles.brandText} selectable={false}>
              Fatia<Text style={styles.brandGold}>Mática</Text>
            </Text>
          </Pressable>}

          {!hideBalance && (
            <View style={balanceOnly ? styles.headerBalance : undefined}>
              <CheeseBalance coins={coins} />
            </View>
          )}
        </View>}
      </View>);

  return (
    <View style={[styles.root, (woodBackdrop || ovenBackdrop) && styles.woodBackdrop]}>
      {fullScreenPattern && <CanvasPattern id="fullScreenCheck" />}
      {activeRoute === "/progress" && fixedHeader && (
        <View style={{ height: insets.top }} />
      )}
      {!renderWithHeader && header}

      <View style={[styles.canvasWrap, (woodBackdrop || ovenBackdrop) && styles.woodBackdrop, fullScreenPattern && styles.transparentBackground, (headerless || (overlayHeader && !renderWithHeader)) && { paddingTop: insets.top }]}>
        {backgroundScene ?? (!fullScreenPattern && !ovenBackdrop && <CanvasPattern id="pizzeriaCheck" />)}

        <View
          style={[
            styles.contentArea,
            isShort && styles.contentAreaCompact,
            fullWidthContent && styles.contentAreaFullWidth,
            {
              paddingBottom: navigation
                ? isShort
                  ? theme.space.sm
                  : theme.space.base
                : Math.max(insets.bottom + theme.space.base, theme.space.lgPlus)
            }
          ]}
        >
          <View style={[styles.mainInner, isShort && styles.mainInnerCompact, fullWidthContent && styles.mainInnerFullWidth]}>{renderWithHeader ? renderWithHeader(header) : children}</View>
        </View>
      </View>

      {navigation && (
        <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, theme.space.xs) }]}>
          {navItems.map((item) => {
            const active = isNavActive(item.route);
            return (
              <Pressable
                key={item.route}
                onPress={() => {
                  if (!active) onNavigate(item.route);
                }}
                accessibilityRole="tab"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.navTab,
                  pressed && styles.brandBtnPressed
                ]}
              >
                <View style={[styles.navPill, active && styles.navPillActive]}>
                  <Image source={item.icon} style={styles.navIcon} resizeMode="contain" accessible={false} />
                </View>
                <Text style={[styles.navLabel, active && styles.navLabelActive]} selectable={false}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
      {(activeRoute === "/adventure" || activeRoute === "/progress" || activeRoute === "/arcade") && insets.top > 0 && (
        <View
          pointerEvents="none"
          accessible={false}
          style={[
            styles.statusBarBackdrop,
            { height: insets.top }
          ]}
        >
          <CanvasPattern id="statusBarCheck" />
        </View>
      )}

      {exitConfirmation?.confirmingExit && (
        <Modal transparent animationType="fade" onRequestClose={exitConfirmation.handleContinue}>
          <View style={styles.exitOverlay}>
            <View style={styles.exitDialog} accessibilityViewIsModal>
              <Text accessibilityRole="header" style={styles.exitTitle}>
                {gameExit?.title ?? (gameExit ? "Sair da partida?" : "Sair do jogo?")}
              </Text>
              <ActionButton label="Continuar" onPress={exitConfirmation.handleContinue} />
              <ActionButton label="Sair" variant="outline" onPress={() => exitConfirmation.handleConfirmExit(gameExit?.onExit ?? BackHandler.exitApp)} />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  statusBarBackdrop: {
    position: "absolute",
    top: theme.space.none,
    left: theme.space.none,
    right: theme.space.none,
    backgroundColor: theme.color.canvas,
    zIndex: 2
  },
  exitOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: theme.space.xl,
    backgroundColor: theme.color.overlayScrim
  },
  exitDialog: {
    alignSelf: "stretch",
    gap: theme.space.md,
    padding: theme.space.xl,
    borderRadius: theme.shape.lg,
    backgroundColor: theme.color.surface
  },
  exitTitle: { ...theme.type.sectionTitle, color: theme.color.onSurface },
  backButton: {
    width: theme.touchTarget,
    minHeight: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.full
  },
  centeredTitle: {
    ...theme.type.sectionTitle,
    flex: 1,
    textAlign: "center",
    color: theme.color.onSurface
  },
  profileIconPressed: { opacity: 0.75 },
  headerIcon: {
    width: theme.touchTarget + theme.space.md,
    height: theme.touchTarget + theme.space.md,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.md
  },
  headerIconPressed: {
    backgroundColor: theme.color.surfaceMid
  },
  root: {
    flex: 1,
    backgroundColor: theme.color.canvas
  },
  header: {
    backgroundColor: theme.color.canvas,
    borderBottomWidth: 1,
    borderBottomColor: theme.color.outlineVariant,
    paddingHorizontal: theme.space.lgPlus,
    paddingBottom: theme.space.md
  },
  headerCompact: {
    paddingHorizontal: theme.space.base,
    paddingBottom: theme.space.sm,
    borderBottomWidth: 3
  },
  profileFloatingHeader: {
    position: "absolute",
    top: theme.space.none,
    left: theme.space.none,
    right: theme.space.none,
    zIndex: 1,
    backgroundColor: theme.color.transparent,
    borderBottomWidth: theme.space.none
  },
  fixedHeaderCompact: {
    paddingBottom: theme.space.xs,
    borderBottomWidth: theme.space.hair
  },
  profileSettingsButton: {
    backgroundColor: theme.color.goldSoft,
    borderColor: theme.color.goldEdge,
    borderWidth: theme.space.xxs,
    borderBottomWidth: theme.space.xs,
    borderRadius: theme.shape.full,
    padding: theme.space.xs
  },
  fixedHeaderIcon: {
    width: theme.touchTarget,
    height: theme.touchTarget
  },
  headerInner: {
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.base
  },
  overlayHeader: {
    position: "absolute",
    top: theme.space.none,
    left: theme.space.none,
    right: theme.space.none,
    zIndex: 1,
    backgroundColor: theme.color.transparent,
    borderBottomWidth: theme.space.none,
    paddingBottom: theme.space.xs
  },
  rightHeaderInner: {
    justifyContent: "flex-end"
  },
  headerBalance: {
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.full,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xs
  },
  brandBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md
  },
  brandBtnPressed: {
    opacity: 0.82
  },
  brandText: {
    fontFamily: theme.font.display,
    fontSize: 19,
    minWidth: 130,
    flexShrink: 0,
    color: theme.color.magicInk
  },
  brandGold: {
    color: theme.color.goldInk
  },
  woodBackdrop: { backgroundColor: theme.color.woodEdge },
  transparentBackground: {
    backgroundColor: theme.color.transparent
  },
  gamePatternClip: {
    overflow: "hidden"
  },
  canvasWrap: {
    flex: 1,
    position: "relative",
    backgroundColor: theme.color.canvas
  },
  contentArea: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.base
  },
  contentAreaCompact: {
    paddingHorizontal: theme.space.md,
    paddingTop: theme.space.sm
  },
  contentAreaFullWidth: {
    paddingHorizontal: theme.space.none,
    paddingTop: theme.space.none
  },
  mainInner: {
    flex: 1,
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    gap: theme.space.base
  },
  mainInnerFullWidth: {
    maxWidth: "100%"
  },
  mainInnerCompact: {
    gap: theme.space.sm
  },
  scrollView: {
    flex: 1
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.lg
  },
  scrollContentCompact: {
    paddingHorizontal: theme.space.md,
    paddingTop: theme.space.sm
  },
  mainInnerScroll: {
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    gap: theme.space.lg
  },
  bottomNav: {
    backgroundColor: theme.color.hudBg,
    borderTopWidth: theme.space.xxs,
    borderTopColor: theme.color.woodMid,
    paddingHorizontal: theme.space.sm,
    paddingTop: theme.space.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around"
  },
  navTab: {
    flex: 1,
    minHeight: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.xxs
  },
  navPill: {
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.tiny,
    borderRadius: theme.shape.full
  },
  navPillActive: {
    backgroundColor: theme.color.hudButton
  },
  navIcon: { width: theme.space.xxxxl, height: theme.space.xxxxl },
  navLabel: {
    ...theme.type.label,
    fontFamily: theme.font.bodyBold,
    width: "100%",
    textAlign: "center",
    paddingHorizontal: theme.space.xs,
    color: theme.color.hudInactive
  },
  navLabelActive: {
    color: theme.color.hudGold
  }
});
