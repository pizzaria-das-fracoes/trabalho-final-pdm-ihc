import type { ChefGameId, ChefGameState, ChefChallenge } from '@/model/entities/chefGames';
import type { IChefGamesUseCases } from '@/usecase/iChefGamesUseCases';
const challenges: readonly ChefChallenge[] = [
  { prompt: 'Qual fração equivale a 1/2?', options: ['2/3','2/4','1/4'], answer: 1 },
  { prompt: 'Quanto é 1/4 + 2/4?', options: ['3/8','2/4','3/4'], answer: 2 },
  { prompt: 'Qual é a maior fração?', options: ['5/6','2/6','1/6'], answer: 0 },
  { prompt: 'Quanto é metade de 12 fatias?', options: ['4','6','8'], answer: 1 },
  { prompt: 'Quanto falta para completar 3/8?', options: ['3/8','4/8','5/8'], answer: 2 }
];
const sequences = [[0,2],[1,3,0],[2,0,3,1],[3,1,0,2,1],[0,3,2,0,1,3]];
export class ChefGamesUseCases implements IChefGamesUseCases {
  start(mode: ChefGameId): ChefGameState { return { mode, round: 0, health: 3, mistakes: 0, cursor: 0, finished: false, won: false }; }
  challenge(round: number): ChefChallenge { return challenges[Math.min(4, Math.max(0, round))]; }
  sequence(round: number): readonly number[] { return sequences[Math.min(4, Math.max(0, round))]; }
  play(state: ChefGameState, choice: number): ChefGameState {
    if (state.finished || !Number.isInteger(choice) || choice < 0 || choice >= (state.mode === 'boss' ? 3 : 4)) return state;
    const correct = choice === (state.mode === 'boss' ? this.challenge(state.round).answer : this.sequence(state.round)[state.cursor]);
    if (!correct) { const health = state.health - 1; return { ...state, health, mistakes: state.mistakes + 1, cursor: 0, finished: health === 0 }; }
    if (state.mode === 'sequence' && state.cursor + 1 < this.sequence(state.round).length) return { ...state, cursor: state.cursor + 1 };
    const round = state.round + 1;
    return { ...state, round, cursor: 0, finished: round === 5, won: round === 5 };
  }
}
