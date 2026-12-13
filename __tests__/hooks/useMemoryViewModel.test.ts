import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DomainError } from "@/model/errors";
import { ActivityUseCases } from "@/usecase/activityUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useMemoryViewModel } from "@/viewmodel/useMemoryViewModel";

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const actUseCases = new ActivityUseCases();
  return { ds, sound, progUseCases, actUseCases };
};

describe("Hook useMemoryViewModel", () => {
  const push = jest.fn();
  const dismissTo = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(useRouter).mockReturnValue({
      push,
      dismissTo,
      replace: jest.fn(),
      back: jest.fn()
    } as never);
    jest.mocked(usePathname).mockReturnValue("/memory");
    jest.mocked(useLocalSearchParams).mockReturnValue({ origin: "adventure" });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("inicia no estado de seleção de dificuldade", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    expect(result.current[0].hasStarted).toBe(false);
    expect(result.current[0].difficulty).toBe("facil");
    expect(result.current[0].difficulties).toBeDefined();
    expect(result.current[0].difficulties.length).toBeGreaterThan(0);
    expect(result.current[0].completed).toBe(false);
    expect(result.current[0].moves).toBe(0);
    expect(result.current[0].mistakes).toBe(0);
    expect(result.current[0].feedbackText).toContain("Vire duas cartas");
  });

  it("inicia jogo com dificuldade selecionada", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("medio");
    });

    expect(result.current[0].hasStarted).toBe(true);
    expect(result.current[0].difficulty).toBe("medio");
    expect(result.current[0].cards.length).toBeGreaterThan(0);
    expect(result.current[0].cards.length).toBe(12); // medio = 6 pares = 12 cartas
    expect(result.current[0].feedbackText).toContain("Vire duas cartas");
    expect(sound.played).toContain("pop");
  });

  it("vira carta e encontra par correspondente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    expect(result.current[0].cards.length).toBe(6); // facil = 3 pares = 6 cartas

    // Encontrar duas cartas com mesmo pairId
    const cards = result.current[0].cards;
    const pair = cards.reduce((acc, card, idx) => {
      if (!acc[card.pairId]) acc[card.pairId] = [];
      acc[card.pairId].push(idx);
      return acc;
    }, {} as Record<string, number[]>);

    const firstPair = Object.values(pair).find(arr => arr.length >= 2)!;
    const [firstIdx, secondIdx] = firstPair;

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });
    expect(result.current[0].flippedIndices).toEqual([firstIdx]);

    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].matchedPairIds.length).toBe(1));
    expect(result.current[0].moves).toBe(1);
    expect(result.current[0].feedbackText).toContain("Par encontrado!");
    expect(sound.played).toContain("success");
  });

  it("processa toques consecutivos sem perder a primeira virada", async () => {
    const { progUseCases, actUseCases } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => {
      result.current[1].handleStartDifficulty("facil");
    });

    const pair = result.current[0].cards.reduce<Record<string, number[]>>((groups, card, index) => {
      groups[card.pairId] = [...(groups[card.pairId] ?? []), index];
      return groups;
    }, {});
    const [firstIdx, secondIdx] = Object.values(pair).find((indices) => indices.length === 2)!;

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].matchedPairIds).toHaveLength(1));
    expect(result.current[0].moves).toBe(1);
    expect(result.current[0].flippedIndices).toEqual([]);
  });

  it("não permite virar mesma carta duas vezes", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    await act(async () => {
      result.current[1].handleFlipCard(0);
    });
    expect(result.current[0].flippedIndices).toEqual([0]);

    await act(async () => {
      result.current[1].handleFlipCard(0);
    });

    expect(result.current[0].flippedIndices).toEqual([0]);
  });

  it("não permite virar carta já combinada", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    const cards = result.current[0].cards;
    const pair = cards.reduce((acc, card, idx) => {
      if (!acc[card.pairId]) acc[card.pairId] = [];
      acc[card.pairId].push(idx);
      return acc;
    }, {} as Record<string, number[]>);

    const firstPair = Object.values(pair).find(arr => arr.length >= 2)!;
    const [firstIdx, secondIdx] = firstPair;

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });
    expect(result.current[0].flippedIndices).toEqual([firstIdx]);

    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].matchedPairIds.length).toBe(1));

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });

    expect(result.current[0].flippedIndices).toEqual([]);
  });

  it("virada incorreta incrementa erros e bloqueia temporariamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    const cards = result.current[0].cards;
    const firstIdx = 0;
    const secondIdx = cards.findIndex(c => c.pairId !== cards[0].pairId);

    jest.useFakeTimers();
    await act(async () => {
      result.current[1].handleFlipCard(0);
    });
    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    expect(result.current[0].mistakes).toBe(1);
    expect(result.current[0].locked).toBe(true);
    expect(result.current[0].fatinhoMood).toBe("thinking");
    expect(result.current[0].feedbackText).toContain("Quase!");
    expect(sound.played).toContain("oops");

    const flippedBeforeIgnoredTap = [...result.current[0].flippedIndices];
    const soundCountBeforeIgnoredTap = sound.played.length;
    const untouchedCard = cards.findIndex((_, index) => index !== firstIdx && index !== secondIdx);
    await act(async () => {
      result.current[1].handleFlipCard(untouchedCard);
    });
    expect(result.current[0].flippedIndices).toEqual(flippedBeforeIgnoredTap);
    expect(sound.played).toHaveLength(soundCountBeforeIgnoredTap);

    await act(async () => {
      jest.advanceTimersByTime(319);
    });
    expect(result.current[0].locked).toBe(true);

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    await waitFor(() => expect(result.current[0].locked).toBe(false));
    expect(result.current[0].flippedIndices).toEqual([]);
    jest.useRealTimers();
  });

  it("completa jogo e ganha estrelas", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    const cards = result.current[0].cards;
    const pairMap = cards.reduce((acc, card, idx) => {
      if (!acc[card.pairId]) acc[card.pairId] = [];
      acc[card.pairId].push(idx);
      return acc;
    }, {} as Record<string, number[]>);

    const pairs = Object.values(pairMap).filter(arr => arr.length >= 2);

    for (const pair of pairs) {
      const [firstIdx, secondIdx] = pair;
      await act(async () => {
        result.current[1].handleFlipCard(firstIdx);
      });
      await act(async () => {
        result.current[1].handleFlipCard(secondIdx);
      });
      await waitFor(() => expect(result.current[0].matchedPairIds.length).toBeGreaterThan(0));
    }

    await waitFor(() => expect(result.current[0].completed).toBe(true));
    expect(result.current[0].earnedStars).toBeGreaterThan(0);
    expect(sound.played).toContain("fanfare");
  });

  it("reinicia jogo corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    await act(async () => {
      result.current[1].handleFlipCard(0);
    });
    await act(async () => {
      result.current[1].handleFlipCard(1);
    });
    await waitFor(() => expect(result.current[0].moves).toBe(1));

    await act(async () => {
      result.current[1].handleRestart();
    });

    expect(result.current[0].moves).toBe(0);
    expect(result.current[0].mistakes).toBe(0);
    expect(result.current[0].matchedPairIds).toEqual([]);
    expect(result.current[0].flippedIndices).toEqual([]);
    expect(result.current[0].completed).toBe(false);
    expect(result.current[0].feedbackText).toContain("Vire duas cartas");
  });

  it("volta ao mapa corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleBackToMap();
    });

    expect(dismissTo).toHaveBeenCalledWith("/adventure");
    expect(sound.played).toContain("pop");
  });

  it("volta para seleção de níveis sem progresso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    await act(async () => {
      result.current[1].handleBackToDifficulties();
    });

    expect(result.current[0].hasStarted).toBe(false);
    expect(result.current[0].confirmResetTarget).toBeNull();
  });

  it("pede confirmação para voltar aos níveis com progresso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    const cards = result.current[0].cards;
    const firstIdx = 0;
    const secondIdx = cards.findIndex(c => c.pairId !== cards[0].pairId);

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });
    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].moves).toBe(1));

    await act(async () => {
      result.current[1].handleBackToDifficulties();
    });

    expect(result.current[0].confirmResetTarget).toBe("levels");

    await act(async () => {
      result.current[1].handleCancelReset();
    });

    expect(result.current[0].confirmResetTarget).toBeNull();
    expect(result.current[0].hasStarted).toBe(true);
  });

  it("confirma volta aos níveis", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    const cards = result.current[0].cards;
    const firstIdx = 0;
    const secondIdx = cards.findIndex(c => c.pairId !== cards[0].pairId);

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });
    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].moves).toBe(1));

    await act(async () => {
      result.current[1].handleBackToDifficulties();
    });

    expect(result.current[0].confirmResetTarget).toBe("levels");

    await act(async () => {
      result.current[1].handleConfirmReset();
    });

    expect(result.current[0].hasStarted).toBe(false);
    expect(result.current[0].confirmResetTarget).toBeNull();
  });

  it("pede confirmação para reiniciar com progresso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    const cards = result.current[0].cards;
    const firstIdx = 0;
    const secondIdx = cards.findIndex(c => c.pairId !== cards[0].pairId);

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });
    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].moves).toBe(1));

    await act(async () => {
      result.current[1].handleRequestRestart();
    });

    expect(result.current[0].confirmResetTarget).toBe("restart");

    await act(async () => {
      result.current[1].handleCancelReset();
    });

    expect(result.current[0].confirmResetTarget).toBeNull();
  });

  it("confirma reinício", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const cards = result.current[0].cards;
    const firstIdx = 0;
    const secondIdx = cards.findIndex(c => c.pairId !== cards[0].pairId);

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });

    await act(async () => {
      result.current[1].handleFlipCard(firstIdx);
    });
    await act(async () => {
      result.current[1].handleFlipCard(secondIdx);
    });

    await waitFor(() => expect(result.current[0].moves).toBe(1));

    await act(async () => {
      result.current[1].handleRequestRestart();
    });

    expect(result.current[0].confirmResetTarget).toBe("restart");

    await act(async () => {
      result.current[1].handleConfirmReset();
    });

    expect(result.current[0].moves).toBe(0);
    expect(result.current[0].flippedIndices).toEqual([]);
    expect(result.current[0].confirmResetTarget).toBeNull();
  });

  it("altera dificuldade corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSelectDifficulty("facil");
    });
    expect(result.current[0].cards.length).toBe(6);

    await act(async () => {
      result.current[1].handleSelectDifficulty("dificil");
    });

    expect(result.current[0].difficulty).toBe("dificil");
    expect(result.current[0].cards.length).toBe(16);
    expect(result.current[0].matchedPairIds).toEqual([]);
  });

  it("alterna som corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSound();
    });
    await waitFor(() => expect(result.current[0].profile.soundEnabled).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSound();
    });
    await waitFor(() => expect(result.current[0].profile.soundEnabled).toBe(true));
  });

  it("captura DomainError ao carregar progresso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    jest.spyOn(progUseCases, "loadProfile").mockRejectedValueOnce(new DomainError("Falha ao ler memória"));

    const { result } = await renderHook(() => useMemoryViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].error).toBe("Falha ao ler memória"));
  });
});