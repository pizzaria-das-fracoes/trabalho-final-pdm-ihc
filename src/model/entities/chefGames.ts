export type ChefGameId = 'boss' | 'sequence';
export type ChefGameState = { mode: ChefGameId; round: number; health: number; mistakes: number; cursor: number; finished: boolean; won: boolean };
export type ChefChallenge = { prompt: string; options: readonly string[]; answer: number };
