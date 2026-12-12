import { memo, useEffect, useState } from "react";
import { useAssets } from "expo-asset";
import { File } from "expo-file-system";
import { StyleSheet, View } from "react-native";
import { SvgXml } from "react-native-svg";

export const TutorialBackground = memo(
  function TutorialBackground() {
    const [assets] = useAssets(
      require("../../../assets/v3/pizzaria-tutorial.svg"),
    );
    const [xml, setXml] = useState<string | null>(null);
    const localUri = assets?.[0]?.localUri;

    useEffect(() => {
      if (!localUri) return;

      let active = true;

      void new File(localUri)
        .text()
        .then((content) => {
          if (active) setXml(content);
        })
        .catch(() => {
          if (active) setXml(null);
        });

      return () => {
        active = false;
      };
    }, [localUri]);

    return (
      <View
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {xml ? (
          <SvgXml
            xml={xml}
            width="100%"
            height="100%"
            preserveAspectRatio="none"
          />
        ) : null}
      </View>
    );
  },
);
