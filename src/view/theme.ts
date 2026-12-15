import type { GameWorld } from "@/model/entities/game";
import type { IngredientId, ItemRarity, ToppingId } from "@/model/entities/progress";

// Paleta primitiva interna — NÃO exportar
const palette = {
  cream50: "#FFFDF8",
  cream100: "#FFF9F0",
  cream200: "#FFF8EE",
  cream300: "#F8F1E7",
  warm50: "#FFF5E8",
  warm75: "#FFF7ED",
  warm100: "#FBEAD2",
  warm200: "#F5E1C8",
  warm300: "#EAD0B0",
  warm400: "#E4CBB0",
  warm450: "#E5D1BA",
  warm500: "#E7DACB",
  warm550: "#D6C4B0",
  warm600: "#D6C2AA",
  warm650: "#D4BFA8",
  warm700: "#E7D5C0",
  brown400: "#A6866D",
  brown450: "#98806C",
  brown600: "#6A4F3E",
  brown800: "#432E24",
  brown900: "#2C1D16",
  brown925: "#261911",
  brown950: "#1B110C",
  orange100: "#FFEDD5",
  orange300: "#FDBA74",
  orange500: "#EA580C",
  orange600: "#E04F16",
  orange700: "#C4400E",
  orange800: "#A63308",
  orange900: "#9A3412",
  orange950: "#7C2D12",
  green50: "#F0FDF4",
  green100: "#DCFCE7",
  green300: "#86EFAC",
  green400: "#4ADE80",
  green500: "#22C55E",
  green600: "#16A34A",
  green700: "#15803D",
  green900: "#14532D",
  amber100: "#FEF3C7",
  amber200: "#FDE68A",
  amber250: "#FEF08A",
  amber300: "#FCD34D",
  amber350: "#FDE047",
  amber400: "#FBBF24",
  amber420: "#FACC15",
  amber450: "#F5B041",
  amber500: "#F59E0B",
  amber550: "#E59838",
  amber600: "#D97706",
  amber700: "#C87414",
  amber900: "#78350F",
  indigo50: "#EEF2FF",
  indigo100: "#E0E7FF",
  indigo200: "#C7D2FE",
  indigo300: "#A5B4FC",
  indigo600: "#4F46E5",
  indigo800: "#3730A3",
  indigo900: "#312E81",
  red50: "#FEF2F2",
  red100: "#FEE2E2",
  red300: "#FCA5A5",
  red500: "#EF4444",
  red600: "#DC2626",
  red700: "#B91C1C",
  red800: "#991B1B",
  pink200: "#FBCFE8",
  pink400: "#F472B6",
  emerald400: "#34D399",
  white: "#FFFFFF",
  transparent: "transparent",
  scrimLight: "rgba(0,0,0,0.28)",
  scrimInk: "rgba(38,25,17,0.3)"
} as const;

const adventurePalette = {
  // Paleta principal solicitada
  chocolate900: "#392318", // Marrom chocolate
  chocolate950: "#26160F",
  chocolate800: "#4E3224",
  chocolate600: "#755240",
  chocolate400: "#A8846D",
  tomatoOrange: "#E34B13", // Laranja tomate
  tomatoOrangeDark: "#B93809",
  tomatoOrangeSoft: "#FFE6D8",
  tomatoOrangeBorder: "#F7A484",
  cheeseGold: "#FFB51B", // Dourado queijo
  cheeseGoldDark: "#D68E00",
  cheeseGoldSoft: "#FFF2C7",
  cheeseGoldBorder: "#FFD670",
  doughCream: "#FFF0D8", // Creme massa
  doughCreamMid: "#F7DFBE",
  doughCreamDark: "#E8C69A",
  doughCreamEdge: "#D9B282",
  warmWhite: "#FFFDF7", // Branco quente
  warmSurfaceLow: "#FFF7EA",
  basilGreen: "#229447", // Verde manjericão
  basilGreenDark: "#176E33",
  basilGreenSoft: "#DCF7E4",
  basilGreenBorder: "#8CD9A5",
  basilGreenInk: "#114F24",
  tomatoRed: "#D64535", // Vermelho tomate
  tomatoRedDark: "#A32A1D",
  tomatoRedSoft: "#FDE3DF",
  tomatoRedBorder: "#F29C92",

  // Madeira e forno da cozinha
  woodLight: "#C98C52",
  woodMid: "#A66A38",
  woodDark: "#7C4A22",
  woodEdge: "#593215",
  ovenBrick: "#B8492A",
  ovenGlow: "#FF9F1C",
  roadSand: "#E4C394",
  roadBorder: "#BE925A",

  // Monstrinho & Roxo mágico para frações equivalentes / acentos secundários
  monsterBlue: "#2693D6",
  monsterBlueDark: "#176CA3",
  monsterBelly: "#9BE0FA",
  magicViolet: "#6842C2",
  magicVioletDark: "#4B2B96",
  magicVioletSoft: "#EFE9FF",
  magicVioletBorder: "#C5B2F5",
  magicVioletInk: "#351E6E",

  // Suporte ingredientes
  oliveDark: "#245C2E",
  mushroomCap: "#EEDCC5",
  mushroomStem: "#FFF8EC",
  berryPink: "#E84B8A",
  berryBlue: "#4E68D9",
  berryMint: "#30B88A",
  cheeseYellow: "#FFE055",
  sauceWarm: "#E85D2A",

  white: "#FFFFFF",
  transparent: "transparent",
  scrimLight: "rgba(57,35,24,0.22)",
  scrimInk: "rgba(57,35,24,0.34)",
  scrimOverlay: "rgba(38,22,15,0.62)",
  skySoft: "#E6F4FF",
  skyBorder: "#9FD1F5"
} as const;

export const theme = {
  color: {
    canvas: palette.warm100,
    surface: palette.cream50,
    surfaceLow: palette.warm50,
    surfaceMid: palette.warm200,
    surfaceHigh: palette.warm300,
    onSurface: palette.brown925,
    onSurfaceMuted: palette.brown600,
    outline: palette.brown400,
    outlineVariant: palette.warm400,

    hudBg: palette.brown900,
    hudBorder: palette.brown950,
    hudButton: palette.brown800,
    hudText: palette.cream200,
    hudMuted: palette.warm700,
    hudGold: palette.amber400,
    hudInactive: palette.warm650,

    action: palette.orange600,
    actionPressed: palette.orange700,
    actionEdge: palette.orange800,
    actionBorderSoft: palette.orange300,
    onAction: palette.white,

    success: palette.green600,
    successEdge: palette.green700,
    successSoft: palette.green100,
    successSoftTint: palette.green50,
    successBorderSoft: palette.green300,
    successInk: palette.green900,
    onSuccess: palette.white,

    gold: palette.amber500,
    goldEdge: palette.amber600,
    goldSoft: palette.amber100,
    goldBorderSoft: palette.amber300,
    goldInk: palette.amber900,

    magic: palette.indigo600,
    magicEdge: palette.indigo800,
    magicSoft: palette.indigo100,
    magicSurfaceTint: palette.indigo50,
    magicBorderTint: palette.indigo200,
    magicBorderSoft: palette.indigo300,
    magicInk: palette.indigo900,
    onMagic: palette.white,

    error: palette.red600,
    errorEdge: palette.red800,
    errorSoft: palette.red100,
    errorSoftTint: palette.red50,
    errorBorderSoft: palette.red300,
    onError: palette.white,

    accentSoft: palette.orange100,
    accentWarmBg: palette.warm75,
    onAccentSoft: palette.orange900,
    accentDeepEdge: palette.orange950,

    disabledBg: palette.warm450,
    disabledLabel: palette.brown450,
    roadNeutral: palette.warm550,
    white: palette.white,
    transparent: palette.transparent,
    segmentedBorder: palette.scrimLight,
    rulerMidline: palette.scrimInk,
    woodLight: adventurePalette.woodLight,
    woodMid: adventurePalette.woodMid,
    woodDark: adventurePalette.woodDark,
    woodEdge: adventurePalette.woodEdge,
    ovenBrick: adventurePalette.ovenBrick,
    ovenGlow: adventurePalette.ovenGlow,
    roadSand: adventurePalette.roadSand,
    roadBorder: adventurePalette.roadBorder,
    monsterBody: adventurePalette.monsterBlue,
    monsterEdge: adventurePalette.monsterBlueDark,
    monsterBelly: adventurePalette.monsterBelly,
    skySoft: adventurePalette.skySoft,
    skyBorder: adventurePalette.skyBorder,
    overlayScrim: adventurePalette.scrimOverlay
  },
  font: {
    display: "Fredoka_700Bold",
    displaySemi: "Fredoka_600SemiBold",
    body: "Nunito_400Regular",
    bodyBold: "Nunito_700Bold",
    bodyExtraBold: "Nunito_800ExtraBold"
  },
  type: {
    screenTitle: { fontFamily: "Fredoka_600SemiBold", fontSize: 24, lineHeight: 30 },
    sectionTitle: { fontFamily: "Fredoka_600SemiBold", fontSize: 20, lineHeight: 26 },
    playerName: { fontFamily: "Fredoka_600SemiBold", fontSize: 22, lineHeight: 28 },
    subtitle: { fontFamily: "Nunito_700Bold", fontSize: 16, lineHeight: 22 },
    body: { fontFamily: "Nunito_400Regular", fontSize: 16, lineHeight: 22 },
    indicator: { fontFamily: "Fredoka_600SemiBold", fontSize: 20, lineHeight: 24 },
    label: { fontFamily: "Nunito_700Bold", fontSize: 13, lineHeight: 18 },
    button: { fontFamily: "Fredoka_600SemiBold", fontSize: 18, lineHeight: 24 }
  },
  motion: {
    duration: {
      short: 100,
      medium: 300,
      celebration: 600
    }
  },
  space: {
    none: 0,
    hair: 1,
    xxs: 2,
    tiny: 3,
    xs: 4,
    xsPlus: 5,
    sm: 6,
    smPlus: 7,
    md: 8,
    mdPlus: 9,
    base: 10,
    basePlus: 11,
    lg: 12,
    lgPlus: 14,
    xl: 16,
    xlPlus: 18,
    xxl: 20,
    xxxl: 24,
    xxxxl: 32
  },
  shape: { sm: 8, md: 14, lg: 20, xl: 24, full: 9999 },
  touchTarget: 48,
  pizza: {
    size: 176
  }
} as const;

export const accentColors: Record<
  GameWorld["accent"],
  { border: string; bg: string; edge: string; text: string }
> = {
  action: {
    border: palette.orange300,
    bg: palette.orange600,
    edge: palette.orange800,
    text: palette.white
  },
  success: {
    border: palette.green300,
    bg: palette.green600,
    edge: palette.green700,
    text: palette.white
  },
  magic: {
    border: palette.indigo300,
    bg: palette.indigo600,
    edge: palette.indigo800,
    text: palette.white
  },
  gold: {
    border: palette.amber300,
    bg: palette.amber500,
    edge: palette.amber600,
    text: palette.brown925
  }
};

export const rarityColors: Record<ItemRarity, { border: string; ink: string }> = {
  comum: { border: palette.green300, ink: palette.green900 },
  raro: { border: palette.indigo300, ink: palette.indigo900 },
  epico: { border: palette.orange300, ink: palette.orange900 },
  lendario: { border: palette.amber500, ink: palette.amber900 }
};

export const sandboxBlockPalette: Array<{
  d: number;
  bg: string;
  edge: string;
  text: string;
  label: string;
}> = [
  { d: 2, bg: palette.orange600, edge: palette.orange800, text: palette.white, label: "1/2" },
  { d: 3, bg: palette.green600, edge: palette.green700, text: palette.white, label: "1/3" },
  { d: 4, bg: palette.indigo600, edge: palette.indigo800, text: palette.white, label: "1/4" },
  { d: 6, bg: palette.amber500, edge: palette.amber600, text: palette.brown925, label: "1/6" },
  { d: 8, bg: palette.red600, edge: palette.red800, text: palette.white, label: "1/8" },
  { d: 10, bg: palette.orange900, edge: palette.orange950, text: palette.white, label: "1/10" }
];

export const pizzaToppingColors: Record<ToppingId, { cheese: string; sauce: string }> = {
  pepperoni: { cheese: palette.amber350, sauce: palette.orange500 },
  mushroom: { cheese: palette.amber250, sauce: palette.amber600 },
  olive: { cheese: palette.amber350, sauce: palette.green600 },
  berry: { cheese: palette.pink200, sauce: palette.indigo600 }
};

export const pizzaSvgColors = {
  trayShadow: palette.warm600,
  crustOuter: palette.amber550,
  crustInner: palette.amber450,
  crustSpeck: palette.amber700,
  dough: palette.cream100,
  strokeInk: palette.brown925,
  oliveInk: palette.green900,
  berryPink: palette.pink400,
  berryGold: palette.amber420,
  berryMint: palette.emerald400,
  pepperoniRed: palette.red700,
  pepperoniHighlight: palette.red300,
  mushroomStem: palette.warm75,
  mushroomCap: palette.amber100,
  mushroomHerb: palette.green400,
  basilFill: palette.green500,
  tomatoFill: adventurePalette.tomatoRed,
  tomatoSeed: adventurePalette.cheeseGoldSoft,
  cheeseBubble: adventurePalette.cheeseGoldDark
} as const;

export const characterSvgColors = {
  skinLight: "#F5D0AA",
  skinMedium: "#D9A16E",
  skinBrown: "#AD754C",
  skinDark: "#75482F",
  hairDark: adventurePalette.chocolate900,
  hairBrown: adventurePalette.woodDark,
  hairGolden: adventurePalette.woodLight,
  ink: palette.brown925,
  eyeWhite: palette.white,
  uniform: palette.orange600,
  apron: palette.cream50,
  clipboard: adventurePalette.woodMid,
  cheek: adventurePalette.tomatoRed
} as const;

// Cores originais das ilustracoes vetoriais do Figma.
export const pizzeriaSceneSvgColors = {
  skin: "#F4B782",
  skinShade: "#EBA673",
  hair: "#65402B",
  ink: "#583629",

  shirt: "#FFFDF1",
  apron: "#E94F3C",
  apronPocket: "#F37651",
  trousers: "#354F59",

  wall: "#FFF2D9",
  floor: "#F3D4AA",
  floorEdge: "#D8AF87",
  window: "#C2E8DD",
  windowFrame: "#FFF9E9",
  curtain: "#EC7860",

  tableLeg: "#B77A4B",
  tableTop: "#D99759",

  pizzaCrust: "#DF943C",
  pizzaCheese: "#FFD55B",
  pizzaSauce: "#D45B35",
  pizzaDivision: "#B77932",
  pizzaPepperoni: "#E64C36"
} as const;

export const avatarSvgColors = {
  sliceCheese: palette.amber200,
  pepperoni: palette.orange600,
  crust: palette.amber600,
  eyeWhite: palette.white,
  mouthExcited: palette.red600,
  chefHatBrim: palette.cream300,
  crownGold: palette.amber500,
  capPrimary: palette.indigo600,
  capBrim: palette.indigo800,
  ink: palette.brown925,
  limb: adventurePalette.chocolate900,
  shoe: adventurePalette.tomatoOrange
} as const;

export const heartSvgColors = {
  filled: palette.red500,
  empty: palette.warm500,
  shine: palette.red300,
  stroke: palette.brown925
} as const;

export const unitThemeColors: Record<
  GameWorld["accent"],
  { headerBg: string; headerEdge: string; headerText: string; badgeBg: string; softBg: string; border: string; ink: string }
> = {
  action: {
    headerBg: adventurePalette.tomatoOrange,
    headerEdge: adventurePalette.tomatoOrangeDark,
    headerText: adventurePalette.white,
    badgeBg: adventurePalette.tomatoOrangeDark,
    softBg: adventurePalette.tomatoOrangeSoft,
    border: adventurePalette.tomatoOrangeBorder,
    ink: adventurePalette.tomatoOrangeDark
  },
  success: {
    headerBg: adventurePalette.basilGreen,
    headerEdge: adventurePalette.basilGreenDark,
    headerText: adventurePalette.white,
    badgeBg: adventurePalette.basilGreenDark,
    softBg: adventurePalette.basilGreenSoft,
    border: adventurePalette.basilGreenBorder,
    ink: adventurePalette.basilGreenInk
  },
  magic: {
    headerBg: adventurePalette.magicViolet,
    headerEdge: adventurePalette.magicVioletDark,
    headerText: adventurePalette.white,
    badgeBg: adventurePalette.magicVioletDark,
    softBg: adventurePalette.magicVioletSoft,
    border: adventurePalette.magicVioletBorder,
    ink: adventurePalette.magicVioletInk
  },
  gold: {
    headerBg: adventurePalette.cheeseGold,
    headerEdge: adventurePalette.cheeseGoldDark,
    headerText: adventurePalette.chocolate900,
    badgeBg: adventurePalette.cheeseGoldDark,
    softBg: adventurePalette.cheeseGoldSoft,
    border: adventurePalette.cheeseGoldBorder,
    ink: adventurePalette.chocolate900
  }
};

export const ingredientVisualColors: Record<
  IngredientId,
  { chipBg: string; chipBorder: string; cheese: string; sauce: string; accent: string }
> = {
  cheese: {
    chipBg: adventurePalette.cheeseGoldSoft,
    chipBorder: adventurePalette.cheeseGold,
    cheese: adventurePalette.cheeseGold,
    sauce: adventurePalette.cheeseYellow,
    accent: adventurePalette.cheeseGoldDark
  },
  tomato: {
    chipBg: adventurePalette.tomatoRedSoft,
    chipBorder: adventurePalette.tomatoRed,
    cheese: adventurePalette.cheeseYellow,
    sauce: adventurePalette.tomatoRed,
    accent: adventurePalette.tomatoRedDark
  },
  pepperoni: {
    chipBg: adventurePalette.tomatoOrangeSoft,
    chipBorder: adventurePalette.tomatoOrange,
    cheese: adventurePalette.cheeseYellow,
    sauce: adventurePalette.sauceWarm,
    accent: adventurePalette.tomatoRedDark
  },
  mushroom: {
    chipBg: adventurePalette.warmSurfaceLow,
    chipBorder: adventurePalette.woodMid,
    cheese: adventurePalette.cheeseGoldSoft,
    sauce: adventurePalette.woodLight,
    accent: adventurePalette.chocolate800
  },
  olive: {
    chipBg: adventurePalette.basilGreenSoft,
    chipBorder: adventurePalette.basilGreen,
    cheese: adventurePalette.cheeseYellow,
    sauce: adventurePalette.basilGreen,
    accent: adventurePalette.oliveDark
  },
  berry: {
    chipBg: adventurePalette.magicVioletSoft,
    chipBorder: adventurePalette.magicViolet,
    cheese: adventurePalette.tomatoRedSoft,
    sauce: adventurePalette.magicViolet,
    accent: adventurePalette.berryPink
  }
};

export const monsterSvgColors = {
  body: adventurePalette.monsterBlue,
  bodyShade: adventurePalette.monsterBlueDark,
  belly: adventurePalette.monsterBelly,
  eyeWhite: adventurePalette.warmWhite,
  horn: adventurePalette.cheeseGold,
  mouth: adventurePalette.chocolate900,
  tongue: adventurePalette.tomatoRed,
  bib: adventurePalette.warmWhite,
  bibAccent: adventurePalette.tomatoOrange,
  ink: adventurePalette.chocolate900
} as const;

export const pizzeriaExtraSvgColors = {
  cFFF5E5: "#FFF5E5",
  cEBC6A6: "#EBC6A6",
  cD4A787: "#D4A787",
  cED7354: "#ED7354",
  c583629: "#583629",
  cFFFDF1: "#FFFDF1",
  cD76C49: "#D76C49",
  cA74F36: "#A74F36",
  cF89C36: "#F89C36",
  cFFD75F: "#FFD75F",
  cBE825A: "#BE825A",
  cE3AA75: "#E3AA75",
  cAE714D: "#AE714D",
  c526763: "#526763",
  c683C2D: "#683C2D",
  cEC6750: "#EC6750",
  cE8A471: "#E8A471",
  cF2B37D: "#F2B37D",
  cD4C9B8: "#D4C9B8",
  cB37A50: "#B37A50",
  cE0AD74: "#E0AD74",
  cFFE0A0: "#FFE0A0",
  cEB5039: "#EB5039",
  c477744: "#477744",
  cD8B77E: "#D8B77E",
  cEAF3F4: "#EAF3F4",
  cCDDADC: "#CDDADC",
  cB0C5C9: "#B0C5C9",
  cC7905C: "#C7905C",
  cEDC38B: "#EDC38B",
  cB78251: "#B78251",
  c3D6478: "#3D6478",
  cFFF9E8: "#FFF9E8",
  c4892BE: "#4892BE",
  cAAD6DD: "#AAD6DD",
  cA86844: "#A86844",
  cBA7C51: "#BA7C51",
  c49362E: "#49362E",
  c3989B9: "#3989B9",
  c63B5D2: "#63B5D2",
  c236A99: "#236A99",
  c8DA6A6: "#8DA6A6",
  cB9CCCA: "#B9CCCA",
  cE3B580: "#E3B580",
  cD4A169: "#D4A169",
  cF2D2A1: "#F2D2A1",
  cB98452: "#B98452",
  cE4B67D: "#E4B67D",
  cDB963C: "#DB963C",
  cFFD65C: "#FFD65C",
  cE5653D: "#E5653D",
  cE54B35: "#E54B35",
  cE9BE87: "#E9BE87",
  cEDF5DC: "#EDF5DC",
  cD5DCB8: "#D5DCB8",
  cB8C39C: "#B8C39C",
  cB67A4D: "#B67A4D",
  cF8D06A: "#F8D06A",
  cE95F45: "#E95F45",
  cA9C879: "#A9C879",
  cFFF9E6: "#FFF9E6",
  c4F3430: "#4F3430",
  cFFF5DB: "#FFF5DB",
  c4B9871: "#4B9871",
  cB9744D: "#B9744D",
  cC88959: "#C88959",
  cF1BA4E: "#F1BA4E",
  cFFD45B: "#FFD45B",
  cD5A268: "#D5A268",
  cF0C78B: "#F0C78B",
  cB67B4D: "#B67B4D",
  cFFF7DD: "#FFF7DD",
  c627044: "#627044",
  c85BEB3: "#85BEB3",
  cE7D3AF: "#E7D3AF",
  cF5BE58: "#F5BE58",
  cFFD255: "#FFD255",
  cE4A337: "#E4A337",
  cEE563C: "#EE563C",
  c4E7947: "#4E7947",
} as const;
