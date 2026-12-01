import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "@/view/theme";

type ChefIdentityProps = {
  name: string;
  title: string;
  detail: string;
  children: ReactNode;
};

export const ChefIdentity = ({ name, title, detail, children }: ChefIdentityProps) => (
  <View style={styles.card}>
    <View style={styles.medallion}>{children}</View>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.detail}>{name} · {detail}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    padding: theme.space.xl,
    gap: theme.space.base,
    backgroundColor: theme.color.surface,
    borderRadius: theme.shape.lg,
    borderWidth: 1,
    borderColor: theme.color.outlineVariant
  },
  medallion: {
    padding: theme.space.md,
    borderRadius: theme.shape.full,
    backgroundColor: theme.color.goldSoft,
    borderWidth: 1,
    borderColor: theme.color.gold
  },
  title: {
    fontFamily: theme.font.display,
    fontSize: 20,
    textAlign: "center",
    color: theme.color.onSurface,
    backgroundColor: theme.color.goldSoft,
    borderRadius: theme.shape.full,
    paddingVertical: theme.space.sm,
    paddingHorizontal: theme.space.xl
  },
  detail: {
    fontFamily: theme.font.bodyBold,
    color: theme.color.onSurfaceMuted,
    textAlign: "center"
  }
});
