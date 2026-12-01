export type OvenId = "wood_oven" | "gold_oven";
export type AmbienceId = "basil_pot" | "striped_awning" | "neon_sign";
export type IngredientId = "cheese" | "tomato" | "pepperoni" | "mushroom" | "olive" | "berry";
export type MemoryDifficulty = "facil" | "medio" | "dificil" | "especial";
export type DecorId = "wood_oven" | "gold_oven" | "rustic_table" | "marble_table" | "basil_pot" | "striped_awning" | "neon_sign";
export type HatId = "none" | "chef" | "crown" | "stars" | "cap";
export type ToppingId = "pepperoni" | "mushroom" | "olive" | "berry";
export type TitleId = "aprendiz" | "velocista" | "cortador" | "mestre" | "lenda";
export type ItemRarity = "comum" | "raro" | "epico" | "lendario";

export type Attempt = {
  questionId: string;
  worldId: string;
  correct: boolean;
  answer: string;
  timestamp: string;
};

export type PlayerProfile = {
  chefName: string;
  xp: number;
  coins: number;
  streak: number;
  bestStreak: number;
  soundEnabled: boolean;
  reducedMotion: boolean;
  unlockedDecorations: DecorId[];
  equippedHat: HatId;
  equippedTopping: ToppingId;
  equippedTitle: TitleId;
  unlockedHats: HatId[];
  unlockedToppings: ToppingId[];
  unlockedTitles: TitleId[];
  worldStars: Record<string, number>;
  achievements: string[];
  arcadeHighScore: number;
  onboardingCompleted: boolean;
};

export const DEFAULT_PROFILE: PlayerProfile = {
  chefName: "Chef",
  xp: 0,
  coins: 30,
  streak: 0,
  bestStreak: 0,
  soundEnabled: true,
  reducedMotion: false,
  unlockedDecorations: [],
  equippedHat: "chef",
  equippedTopping: "pepperoni",
  equippedTitle: "aprendiz",
  unlockedHats: ["none", "chef"],
  unlockedToppings: ["pepperoni"],
  unlockedTitles: ["aprendiz"],
  worldStars: {},
  achievements: [],
  arcadeHighScore: 0,
  onboardingCompleted: false
};
