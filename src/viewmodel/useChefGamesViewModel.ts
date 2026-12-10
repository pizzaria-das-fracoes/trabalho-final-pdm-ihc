import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { chefGamesUseCases, progressUseCases } from '@/di/container';
import { ADVENTURE_ROUTES } from '@/model/entities/adventureConfig';
import type { ChefGameId, ChefGameState, ChefChallenge } from '@/model/entities/chefGames';
import { DEFAULT_PROFILE, type PlayerProfile } from '@/model/entities/progress';
import type { IChefGamesUseCases } from '@/usecase/iChefGamesUseCases';
import type { IProgressUseCases } from '@/usecase/iProgressUseCases';
export type ChefGamesState = { game: ChefGameState; profile: PlayerProfile; challenge: ChefChallenge; sequence: readonly number[]; showing: boolean; busy: boolean; saved: boolean; message: string };
export type ChefGamesActions = { handlePlay: (choice: number) => void; handleHide: () => void; handleRestart: () => void; handleBack: () => void; handleSave: () => void };
export function useChefGamesViewModel(mode: ChefGameId, rules: IChefGamesUseCases = chefGamesUseCases, progress: IProgressUseCases = progressUseCases): [ChefGamesState, ChefGamesActions] {
  const router = useRouter();
  const returnRoute = ADVENTURE_ROUTES.adventureMap;
  const [game, setGame] = useState(() => rules.start(mode));
  const current = useRef(game);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [showing, setShowing] = useState(mode === 'sequence');
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const lock = useRef(false);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  const [message, setMessage] = useState('');
  useEffect(() => { let active = true; void progress.loadProgress().then(value => { if (active) setProfile(value.profile); }).catch(() => { if (active) setMessage('Não foi possível carregar o progresso.'); }); return () => { active = false; }; }, [progress]);
  const handlePlay = (choice: number) => {
    if (showing || current.current.finished || lock.current || (profile.worldStars[mode] ?? 0) >= 3) return;
    const before = current.current;
    const next = rules.play(before, choice);
    current.current = next; setGame(next);
    const wrong = next.mistakes > before.mistakes;
    setMessage(wrong ? 'Tente novamente!' : 'Muito bem!');
    progress.playSound(wrong ? 'oops' : 'success', profile.soundEnabled);
    if (mode === 'sequence' && !next.finished && (wrong || next.round !== before.round)) setShowing(true);
  };
  const handleSave = () => {
    if (!current.current.won || lock.current || saved) return;
    lock.current = true; setBusy(true);
    void progress.awardWorldStars(mode, Math.max(1, 3 - current.current.mistakes)).then(value => { if (!mounted.current) return; setProfile(value); setSaved(true); setMessage('Estrelas guardadas!'); }).catch(() => { if (mounted.current) setMessage('Falha ao salvar. Tente novamente.'); }).finally(() => { lock.current = false; if (mounted.current) setBusy(false); });
  };
  const handleRestart = () => {
    if (lock.current || (current.current.won && current.current.mistakes === 0) || (profile.worldStars[mode] ?? 0) >= 3) return;
    current.current = rules.start(mode);
    setGame(current.current);
    setShowing(mode === 'sequence');
    setSaved(false);
    setMessage('');
  };
  return [{ game, profile, challenge: rules.challenge(game.round), sequence: rules.sequence(game.round), showing, busy, saved, message }, { handlePlay, handleSave, handleHide: () => setShowing(false), handleRestart, handleBack: () => { if (!lock.current) router.replace(returnRoute); } }];
}
