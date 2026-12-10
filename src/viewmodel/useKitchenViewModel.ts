import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { kitchenUseCases, progressUseCases } from "@/di/container";
import { ADVENTURE_ROUTES } from "@/model/entities/adventureConfig";
import type { KitchenOrder, KitchenSession, KitchenSlice } from "@/model/entities/kitchen";
import { DEFAULT_PROFILE, type PlayerProfile } from "@/model/entities/progress";
import type { IKitchenUseCases } from "@/usecase/iKitchenUseCases";
import type { IProgressUseCases } from "@/usecase/iProgressUseCases";
export type KitchenState = { session: KitchenSession; order: KitchenOrder; total: number; ingredient: KitchenSlice; profile: PlayerProfile; busy: boolean; message: string; stars: number };
export type KitchenActions = { handleIngredient: (ingredient: KitchenSlice) => void; handlePaint: (index: number) => void; handleSubmit: () => void; handleNext: () => void; handleRestart: () => void; handleBack: () => void };
export function useKitchenViewModel(game: IKitchenUseCases = kitchenUseCases, progress: IProgressUseCases = progressUseCases): [KitchenState, KitchenActions] {
  const router = useRouter();
  const returnRoute = ADVENTURE_ROUTES.adventureMap;
  const [session, setSession] = useState(() => game.start());
  const [ingredient, setIngredient] = useState<KitchenSlice>("tomato");
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const lock = useRef(false);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  useEffect(() => { let active = true; void progress.loadProgress().then(snapshot => { if (active) setProfile(snapshot.profile); }).catch(() => { if (active) setMessage("Não foi possível carregar o progresso."); }); return () => { active = false; }; }, [progress]);
  const order = game.orders()[session.index];
  const handleSubmit = () => {
    if (lock.current || session.served || session.finished) return;
    const updated = game.submit(session);
    setSession(updated);
    setMessage(updated.served ? "Pedido perfeito!" : "Confira as quantidades de cada ingrediente e as fatias sem cobertura.");
    progress.playSound(updated.served ? "success" : "oops", profile.soundEnabled);
  };
  const handleNext = () => {
    if (lock.current || !session.served || session.finished) return;
    const updated = game.next(session);
    if (!updated.finished) { setSession(updated); setIngredient(game.orders()[updated.index].targets[0].ingredient); setMessage(""); return; }
    lock.current = true; setBusy(true);
    void progress.awardWorldStars("kitchen", game.stars(updated)).then(value => { if (!mounted.current) return; setProfile(value); setSession(updated); setMessage(""); progress.playSound("fanfare", value.soundEnabled); }).catch(() => { if (mounted.current) setMessage("Não foi possível salvar as estrelas. Tente novamente."); }).finally(() => { lock.current = false; if (mounted.current) setBusy(false); });
  };
  return [{ session, order, total: game.orders().length, ingredient, profile, busy, message, stars: game.stars(session) }, {
    handleIngredient: setIngredient,
    handlePaint: index => { if (!lock.current) { setSession(previous => game.paint(previous, index, previous.slices[index] === ingredient ? null : ingredient)); setMessage(""); } },
    handleSubmit, handleNext,
    handleRestart: () => { if (!lock.current && (profile.worldStars.kitchen ?? 0) < 3) { setSession(game.start()); setIngredient(game.orders()[0].targets[0].ingredient); setMessage(""); } },
    handleBack: () => { if (!lock.current) router.replace(returnRoute); }
  }];
}
