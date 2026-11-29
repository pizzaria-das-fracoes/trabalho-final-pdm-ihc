import { type PropsWithChildren, type ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, Path, Pattern, Rect } from "react-native-svg";
import type { ToppingId } from "@/model/entities/progress";
import { Pizza } from "@/view/components/pizza";
import { theme } from "@/view/theme";

type NavItem = {
  route: string;
  label: string;
  path: string;
};

const navItems: NavItem[] = [
  {
    route: "/home",
    label: "Mapa",
    path: "M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.3L17.5 7.7 12 11 6.5 7.7 12 4.3z"
  },
  {
    route: "/arcade",
    label: "Arcade",
    path: "M13 2L4 14h6l-1 8 9-12h-6l1-8z"
  },
  { route: "/adventure", label: "Aventura", path: "M3 4Q12 0 21 4L12 22Z" },
  {
    route: "/progress",
    label: "Perfil",
    path: "M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM12 14c-5 0-8 2.5-8 6v2h16v-2c0-3.5-3-6-8-6zm-6 6c0-2.3 2.4-4 6-4s6 1.7 6 4z"
  }
];

type ScreenProps = PropsWithChildren<{
  navigation?: boolean;
  customHeader?: ReactNode;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  title?: string;
  onOpenSettings?: () => void;
  headerless?: boolean;
  hideBalance?: boolean;
  scrollable?: boolean;
  coins: number;
  equippedTopping: ToppingId;
  activeRoute: string;
  onNavigate: (route: string) => void;
}>;

export const Screen = ({
  children,
  customHeader,
  onOpenSettings,
  headerless = false,
  hideBalance = false,
  navigation = true,
  scrollable = false,
  coins,
  equippedTopping,
  activeRoute,
  onNavigate
}: ScreenProps) => {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const isShort = height < 740;
  const useScroll = scrollable || height < 580;

  const isNavActive = (route: string): boolean => {
    if (route === "/home") {
      return (
        activeRoute === "/home" ||
        activeRoute === "/pizza" ||
        activeRoute === "/compare" ||
        activeRoute === "/equivalent" ||
        activeRoute === "/decimal" ||
        activeRoute === "/quantity" || activeRoute === "/number-line" || activeRoute === "/operations"
      );
    }
    if (route === "/progress") {
      return activeRoute === "/progress" || activeRoute === "/about" || activeRoute === "/shop";
    }
    if (route === "/adventure") return activeRoute === route || activeRoute.startsWith("/lesson/");
    return activeRoute === route;
  };

  return (
    <View style={styles.root}>
      {customHeader ?? (!headerless && <View
        style={[
          styles.header,
          isShort && styles.headerCompact,
          { paddingTop: Math.max(insets.top, theme.space.xs) }
        ]}
      >
        {onOpenSettings ? (
          <View style={styles.headerInner}>
            <Pressable style={styles.headerIcon} accessibilityRole="button" accessibilityLabel="Personalizar avatar" onPress={() => onNavigate("/shop")}>
              <Svg width={22} height={22} viewBox="0 0 24 24">
                <Path d="m5 19 4-.8L20 7l-3-3L6 15z M14 7l3 3" fill="none" stroke={theme.color.hudGold} strokeWidth={1.8} strokeLinejoin="round" />
              </Svg>
            </Pressable>
            <Pressable style={styles.headerIcon} accessibilityRole="button" accessibilityLabel="Configurações" onPress={onOpenSettings}>
              <Svg width={22} height={22} viewBox="0 0 24 24">
                <Path d="M10 3h4l1 3 3-1 2 3-2 3v2l2 3-2 3-3-1-1 3h-4l-1-3-3 1-2-3 2-3v-2L4 8l2-3 3 1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" fill="none" stroke={theme.color.hudGold} strokeWidth={1.6} strokeLinejoin="round" />
              </Svg>
            </Pressable>
          </View>
        ) : <View style={styles.headerInner}>
          <Pressable
            onPress={() => onNavigate("/home")}
            accessibilityRole="button"
            accessibilityLabel="Ir para o Mapa da Pizzaria"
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
          </Pressable>

          {!hideBalance && (
            <View style={styles.coinBadge}>
              <Text style={styles.coinText} selectable={false}>{coins} Q</Text>
            </View>
          )}
        </View>}
      </View>)}

      <View style={[styles.canvasWrap, headerless && { paddingTop: insets.top }]}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
          <Defs>
            <Pattern id="pizzeriaCheck" width={40} height={40} patternUnits="userSpaceOnUse">
              <Rect x={0} y={0} width={20} height={20} fill={theme.color.action} opacity={0.045} />
              <Rect x={20} y={20} width={20} height={20} fill={theme.color.action} opacity={0.045} />
            </Pattern>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#pizzeriaCheck)" />
        </Svg>

        {useScroll ? (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={[
              styles.scrollContent,
              isShort && styles.scrollContentCompact,
              {
                paddingBottom: navigation
                  ? theme.space.lg
                  : Math.max(insets.bottom + theme.space.lg, theme.space.xl)
              }
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={[styles.mainInnerScroll, isShort && styles.mainInnerCompact]}>{children}</View>
          </ScrollView>
        ) : (
          <View
            style={[
              styles.contentArea,
              isShort && styles.contentAreaCompact,
              {
                paddingBottom: navigation
                  ? isShort
                    ? theme.space.sm
                    : theme.space.base
                  : Math.max(insets.bottom + theme.space.base, theme.space.lgPlus)
              }
            ]}
          >
            <View style={[styles.mainInner, isShort && styles.mainInnerCompact]}>{children}</View>
          </View>
        )}
      </View>

      {navigation && (
        <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, theme.space.xs) }]}>
          {navItems.map((item) => {
            const active = isNavActive(item.route);
            return (
              <Pressable
                key={item.route}
                onPress={() => onNavigate(item.route)}
                accessibilityRole="tab"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: active }}
                style={styles.navTab}
              >
                <View style={[styles.navPill, active && styles.navPillActive]}>
                  <Svg width={18} height={18} viewBox="0 0 24 24">
                    <Path
                      d={item.path}
                      fill={active ? theme.color.hudGold : theme.color.hudInactive}
                    />
                  </Svg>
                </View>
                <Text style={[styles.navLabel, active && styles.navLabelActive]} selectable={false}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerIcon: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.shape.md,
    backgroundColor: theme.color.hudButton,
    borderWidth: 1,
    borderColor: theme.color.hudBorder
  },
  root: {
    flex: 1,
    backgroundColor: theme.color.canvas
  },
  header: {
    backgroundColor: theme.color.hudBg,
    borderBottomWidth: 4,
    borderBottomColor: theme.color.hudBorder,
    paddingHorizontal: theme.space.lgPlus,
    paddingBottom: theme.space.md
  },
  headerCompact: {
    paddingHorizontal: theme.space.base,
    paddingBottom: theme.space.sm,
    borderBottomWidth: 3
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
    color: theme.color.hudText
  },
  brandGold: {
    color: theme.color.hudGold
  },
  coinBadge: {
    minHeight: 36,
    paddingHorizontal: theme.space.base,
    paddingVertical: theme.space.xsPlus,
    borderRadius: 11,
    backgroundColor: theme.color.hudButton,
    borderWidth: 2,
    borderColor: theme.color.hudBorder,
    justifyContent: "center"
  },
  coinText: {
    fontFamily: theme.font.display,
    fontSize: 13,
    color: theme.color.hudGold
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
  mainInner: {
    flex: 1,
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    gap: theme.space.base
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
    borderTopWidth: 2,
    borderTopColor: theme.color.hudBorder,
    paddingHorizontal: theme.space.sm,
    paddingTop: theme.space.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around"
  },
  navTab: {
    flex: 1,
    minHeight: 44,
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
  navLabel: {
    fontFamily: theme.font.bodyBold,
    fontSize: 11,
    color: theme.color.hudInactive
  },
  navLabelActive: {
    color: theme.color.hudGold
  }
});
