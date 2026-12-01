import type { ChefGameId, ChefGameState, ChefChallenge } from '@/model/entities/chefGames';
export interface IChefGamesUseCases {
  start(mode: ChefGameId): ChefGameState;
  challenge(round: number): ChefChallenge;
  sequence(round: number): readonly number[];
  play(state: ChefGameState, choice: number): ChefGameState;
}
