import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import { unit2Artwork } from "@/view/components/adventure/unit2Artwork";
import { theme } from "@/view/theme";
const guides = {"u2-soma-sub": ["tomatix", "Tomatix"], "u2-area": ["nina", "Nina"], "u2-div-zeros": ["theo", "Theo"], "u2-problemas": ["luna", "Luna"], "u2-potencias": ["muzz", "Muzz"]} as const;
export const Unit2Character = ({lessonId, onTouch}: {lessonId: string; onTouch: () => void}) => {
 const [happy,setHappy] = useState(false);
 const guide = guides[lessonId as keyof typeof guides];
 if (!guide) return null;
 return <Pressable accessibilityRole="button" accessibilityLabel={`Interagir com ${guide[1]}`} onPress={() => {setHappy(v=>!v);onTouch();}} style={{flexDirection:"row",alignItems:"center",justifyContent:"center",gap:theme.space.sm}}>
 <View style={{transform:[{rotate:happy?"8deg":"0deg"}]}}><SvgXml xml={unit2Artwork[guide[0]]} width={62} height={70}/></View><Text style={{color:theme.color.onSurface,fontWeight:"bold"}}>{guide[1]} · {happy ? "Muito bem!" : "Vamos nessa!"}</Text></Pressable>;
};
