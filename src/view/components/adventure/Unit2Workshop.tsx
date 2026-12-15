import { theme } from "@/view/theme";
import { useState } from "react";
import { Pressable, Text, View, StyleSheet, PanResponder } from "react-native";
import Svg, { Rect, Circle, Path } from "react-native-svg";
import { SvgXml } from "react-native-svg";
import type { LessonQuestion } from "@/model/entities/lesson";
import { unit2Artwork } from "@/view/components/adventure/unit2Artwork";
const plans: Record<string, {title:string; steps:string[]; guide:keyof typeof unit2Artwork; color:string}> = {
 "u2-ss-1":{title:"Bancada de pedidos",steps:["1.250 da manhã","+ 380 da tarde"],guide:"tomatix",color:theme.color.action},
 "u2-ss-2":{title:"Estoque",steps:["800 caixas","− 245 entregues"],guide:"tomatix",color:theme.color.action},
 "u2-ss-3":{title:"Meta da fornada",steps:["470 prontas","Até 500","Até 1.000"],guide:"tomatix",color:theme.color.action},
 "u2-ss-4":{title:"Controle da fornada",steps:["2.405 assadas","− 1.150 entregues"],guide:"tomatix",color:theme.color.action},
 "u2-ar-1":{title:"Bandejas de Nina",steps:["6 × 20","6 × 4"],guide:"nina",color:theme.color.success},
 "u2-ar-2":{title:"Caixas de Nina",steps:["30 × 100","5 × 100"],guide:"nina",color:theme.color.success},
 "u2-ar-3":{title:"Bandejas de Nina",steps:["4 × 30","4 × 8"],guide:"nina",color:theme.color.success},
 "u2-ar-4":{title:"Bandejas de Nina",steps:["12 × 10","12 × 5"],guide:"nina",color:theme.color.success},
 "u2-dz-1":{title:"Central de entregas",steps:["600 ÷ 30","60 ÷ 3"],guide:"theo",color:theme.color.magic},
 "u2-dz-2":{title:"Central de entregas",steps:["2.400 ÷ 400","240 ÷ 40","24 ÷ 4"],guide:"theo",color:theme.color.magic},
 "u2-dz-3":{title:"Distribuir caixas",steps:["144 fatias","12 caixas iguais"],guide:"theo",color:theme.color.magic},
 "u2-dz-4":{title:"Central de entregas",steps:["3.500 ÷ 50","350 ÷ 5"],guide:"theo",color:theme.color.magic},
 "u2-pr-1":{title:"Mesas de Luna",steps:["3 mesas","4 pizzas por mesa","8 fatias por pizza"],guide:"luna",color:theme.color.goldEdge},
 "u2-pr-2":{title:"Forno de Luna",steps:["50 assadas","− 32 vendidas","+ 15 assadas"],guide:"luna",color:theme.color.goldEdge},
 "u2-pr-3":{title:"Mesa dos amigos",steps:["48 fatias","6 amigos","− 3 por amigo"],guide:"luna",color:theme.color.goldEdge},
 "u2-pr-4":{title:"Fornadas de Luna",steps:["2 fornadas","18 por fornada","9 caixas"],guide:"luna",color:theme.color.goldEdge},
 "u2-pot-1":{title:"Bandeja mágica",steps:["5 linhas","5 colunas"],guide:"muzz",color:theme.color.magicEdge},
 "u2-pot-2":{title:"Forno mágico",steps:["10","× 10","× 10"],guide:"muzz",color:theme.color.magicEdge},
 "u2-pot-3":{title:"Pizza mágica",steps:["1/2","× 1/2"],guide:"muzz",color:theme.color.magicEdge},
 "u2-pot-4":{title:"Expoente zero",steps:["Base 7","Expoente 0"],guide:"muzz",color:theme.color.magicEdge}
};
export const Unit2Workshop = ({question,disabled,onTouch}:{question:LessonQuestion;disabled:boolean;onTouch:()=>void}) => {
 const [count,setCount]=useState(0);
 const p=plans[question.id];
 if(!p)return null;
 const next=()=>{if(!disabled){setCount(c=>Math.min(p.steps.length,c+1));onTouch();}};
 const drag=PanResponder.create({onMoveShouldSetPanResponder:(_,g)=>!disabled&&Math.abs(g.dx)+Math.abs(g.dy)>8,onPanResponderRelease:(_,g)=>{if(g.dy < -24)next();}});
 
 return <View style={styles.root}>
 <View style={styles.scene}>
 <Svg width="100%" height="100%" viewBox="0 0 320 130" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
 <Rect width="320" height="130" fill={theme.color.canvas}/><Rect width="320" height="18" fill={p.color}/>
 {[0,1,2,3,4,5,6,7].map(i=><Path key={i} d={`M${i*40} 18 V90`} stroke={theme.color.outlineVariant}/>)}
 <Rect x="6" y="88" width="308" height="42" rx="8" fill={theme.color.woodMid}/><Rect x="6" y="88" width="308" height="9" rx="4" fill={theme.color.woodLight}/>
 {p.guide==="nina"?<><Rect x="230" y="32" width="74" height="54" rx="5" fill={theme.color.outline}/>{Array.from({length:6},(_,i)=><Circle key={i} cx={243+(i%3)*24} cy={46+Math.floor(i/3)*24} r="9" fill={theme.color.goldSoft}/>)}</>:p.guide==="luna"?<><Rect x="238" y="25" width="60" height="62" rx="4" fill={theme.color.surface}/>{[38,50,62,74].map(y=><Path key={y} d={`M246 ${y} H290`} stroke={theme.color.woodEdge} strokeWidth="2"/>)}</>:p.guide==="theo"?<><Rect x="230" y="35" width="72" height="52" rx="5" fill={theme.color.woodLight}/><Path d="M230 52 H302 M266 35 V87" stroke={theme.color.woodEdge} strokeWidth="3"/></>:p.guide==="muzz"?<><Circle cx="268" cy="55" r="28" fill={theme.color.magicSoft}/><Path d="M268 30 L274 49 L294 55 L274 61 L268 80 L262 61 L242 55 L262 49 Z" fill={theme.color.gold}/></>:<><Rect x="230" y="32" width="74" height="54" rx="8" fill={p.color}/><Rect x="238" y="43" width="58" height="34" rx="5" fill={theme.color.woodDark}/><Circle cx="267" cy="60" r="12" fill={theme.color.gold}/></>}
 </Svg>
 <Pressable accessibilityRole="button" accessibilityLabel="Avançar etapa da atividade" disabled={disabled||count===p.steps.length} onPress={next} style={styles.guide}><SvgXml xml={unit2Artwork[p.guide]} width={74} height={90}/></Pressable>
 <View style={styles.board}><Text style={styles.title}>{p.title}</Text><Text style={styles.copy}>{count===0?"Toque ou arraste para cima":`${count}/${p.steps.length} etapas`}</Text></View>
 </View>
 <View style={styles.steps} {...drag.panHandlers}>{p.steps.map((step,i)=><Pressable key={i} accessibilityRole="button" accessibilityLabel={`Etapa ${i+1}: ${step}`} disabled={disabled||i!==count} onPress={next} style={[styles.tile,{borderColor:p.color,backgroundColor:i<count?theme.color.successSoft:theme.color.surface}]}><SvgXml xml={unit2Artwork.pizza_normal} width={25} height={30}/><Text style={styles.copy}>{i<count?step:`Etapa ${i+1}`}</Text></Pressable>)}</View>
 {question.id==="u2-pot-1"&&<View style={styles.grid}>{Array.from({length:5},(_,i)=><View key={i} style={styles.gridRow}>{Array.from({length:5},(_,j)=><View key={j} style={{opacity:count===2?1:count===1&&j===0?1:0.15}}><SvgXml xml={unit2Artwork.pizza_normal} width={12} height={14}/></View>)}</View>)}</View>}
 <View style={styles.controls}><Pressable accessibilityRole="button" disabled={disabled} onPress={()=>{setCount(0);onTouch();}}><Text style={styles.link}>Reiniciar</Text></Pressable><Pressable accessibilityRole="button" disabled={disabled||count===p.steps.length} onPress={next}><Text style={styles.link}>{count===p.steps.length?"Montado!":"Montar próxima etapa +"}</Text></Pressable></View>
 </View>;
};
const styles=StyleSheet.create({root:{gap:theme.space.xs,width:"100%"},scene:{height:108,overflow:"hidden",borderRadius:12,flexDirection:"row",alignItems:"center"},guide:{marginLeft:theme.space.md},board:{flex:1,alignItems:"center",paddingRight:theme.space.xxxxl},title:{fontWeight:"bold",fontSize:15,color:theme.color.onSurface,textAlign:"center"},copy:{fontSize:12,fontWeight:"bold",color:theme.color.onSurface,textAlign:"center"},steps:{flexDirection:"row",gap:theme.space.xs},tile:{flex:1,minHeight:53,borderWidth:2,borderRadius:8,alignItems:"center",justifyContent:"center",padding:theme.space.xxs},controls:{flexDirection:"row",justifyContent:"space-between",padding:theme.space.xs},link:{fontWeight:"bold",color:theme.color.magicInk,fontSize:13},grid:{alignItems:"center"},gridRow:{flexDirection:"row",gap:theme.space.tiny}});
