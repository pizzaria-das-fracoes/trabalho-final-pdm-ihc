import { memo } from "react";
import { StyleSheet, View } from "react-native";
import { SvgXml } from "react-native-svg";
import { tutorialBackgroundXml } from "@/view/components/tutorialBackgroundXml";

export const TutorialBackground = memo(() => (
  <View
    style={StyleSheet.absoluteFill}
    pointerEvents="none"
    accessible={false}
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
  >
    <SvgXml
      xml={tutorialBackgroundXml}
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    />
  </View>
));
