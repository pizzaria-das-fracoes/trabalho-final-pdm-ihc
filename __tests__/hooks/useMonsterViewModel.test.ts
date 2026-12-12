import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DomainError } from "@/model/errors";
import { ActivityUseCases } from "@/usecase/activityUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useMonsterViewModel } from "@/viewmodel/useMonsterViewModel";

jest.mock("expo-router", () => ({
  useRouter: jest.fn(() => ({ push: jest.fn(), dismissTo: jest.fn(), replace: jest.fn(), back: jest.fn() })),
  usePathname: jest.fn(() => "/monster"),
  useLocalSearchParams: jest.fn(() => ({ origin: "adventure" })),
}));

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const actUseCases = new ActivityUseCases();
  return { ds, sound, progUseCases, actUseCases };
};

describe("Hook useMonsterViewModel", () => {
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
    jest.mocked(usePathname).mockReturnValue("/monster");
    jest.mocked(useLocalSearchParams).mockReturnValue({ origin: "adventure" });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("inicia com desafio inicial e humor faminto", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    expect(result.current[0].challenge).toBeDefined();
    expect(result.current[0].roundIndex).toBe(0);
    expect(result.current[0].totalRounds).toBe(5);
    expect(result.current[0].denominator).toBeGreaterThan(0);
    expect(result.current[0].monsterMood).toBe("hungry");
    expect(result.current[0].completed).toBe(false);
    expect(result.current[0].feedback).toBeNull();
  });

  it("altera denominador corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const initialDenom = result.current[0].denominator;
    await act(async () => {
      result.current[1].handleSetDenominator(initialDenom + 2);
    });

    expect(result.current[0].denominator).toBe(initialDenom + 2);
    expect(result.current[0].selectedPizza1).toEqual([]);
    expect(result.current[0].selectedPizza2).toEqual([]);
    expect(result.current[0].monsterMood).toBe("hungry");
    expect(sound.played).toContain("pop");
  });

  it("não permite alterar denominador após feedback correto", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const challenge = result.current[0].challenge;
    const correctTotal = challenge.targetNumerator;

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
    });
    for (let i = 1; i < correctTotal; i++) {
      await act(async () => {
        result.current[1].handleToggleSlice1(i);
      });
    }

    await act(async () => {
      result.current[1].handleFeedMonster();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));

    const denomBefore = result.current[0].denominator;
    await act(async () => {
      result.current[1].handleSetDenominator(10);
    });

    expect(result.current[0].denominator).toBe(denomBefore);
  });

  it("altera fatias na primeira pizza", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
      result.current[1].handleToggleSlice1(1);
    });

    expect(result.current[0].selectedPizza1).toEqual([0, 1]);
    expect(result.current[0].selectedPizza2).toEqual([]);
    expect(result.current[0].totalSelected).toBe(2);
    expect(sound.played).toContain("pop");
  });

  it("remove fatia ao clicar novamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
    });
    expect(result.current[0].selectedPizza1).toEqual([0]);

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
    });

    expect(result.current[0].selectedPizza1).toEqual([]);
  });

  it("altera fatias na segunda pizza quando maxPizzas === 2", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const challenge = result.current[0].challenge;
    if (challenge.maxPizzas === 2) {
      await act(async () => {
        result.current[1].handleToggleSlice2(0);
        result.current[1].handleToggleSlice2(1);
      });

      expect(result.current[0].selectedPizza2).toEqual([0, 1]);
      expect(result.current[0].totalSelected).toBe(2);
      expect(sound.played).toContain("pop");
    }
  });

  it("não permite mexer na segunda pizza se maxPizzas < 2", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const challenge = result.current[0].challenge;
    if (challenge.maxPizzas < 2) {
      await act(async () => {
        result.current[1].handleToggleSlice2(0);
      });

      expect(result.current[0].selectedPizza2).toEqual([]);
    }
  });

  it("limpa todas as fatias selecionadas", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
      result.current[1].handleToggleSlice1(1);
    });

    expect(result.current[0].selectedPizza1).toEqual([0, 1]);

    await act(async () => {
      result.current[1].handleClearSlices();
    });

    expect(result.current[0].selectedPizza1).toEqual([]);
    expect(result.current[0].selectedPizza2).toEqual([]);
    expect(result.current[0].monsterMood).toBe("hungry");
    expect(sound.played).toContain("pop");
  });

  it("alimenta monstrinho com resposta correta", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const challenge = result.current[0].challenge;
    const correctTotal = challenge.targetNumerator;

    for (let i = 0; i < correctTotal; i++) {
      await act(async () => {
        result.current[1].handleToggleSlice1(i);
      });
    }

    await act(async () => {
      result.current[1].handleFeedMonster();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));
    expect(result.current[0].monsterMood).toBe("happy");
    expect(result.current[0].feedback?.message).toBe(challenge.reactionSuccess);
    expect(sound.played).toContain("success");
  });

  it("resposta incorreta mostra dica e monstrinho surpreso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
    });

    await act(async () => {
      result.current[1].handleFeedMonster();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(false));
    expect(result.current[0].monsterMood).toBe("surprised");
    expect(result.current[0].feedback?.message).toContain("Dica:");
    expect(result.current[0].mistakes).toBe(1);
    expect(sound.played).toContain("oops");
  });

  it("não permite alimentar após feedback correto", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const challenge = result.current[0].challenge;
    const correctTotal = challenge.targetNumerator;

    for (let i = 0; i < correctTotal; i++) {
      await act(async () => {
        result.current[1].handleToggleSlice1(i);
      });
    }

    await act(async () => {
      result.current[1].handleFeedMonster();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));

    await act(async () => {
      result.current[1].handleFeedMonster();
    });

    expect(result.current[0].feedback?.correct).toBe(true);
  });

  it("avança para próxima rodada após acerto", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const challenge = result.current[0].challenge;
    const correctTotal = challenge.targetNumerator;

    for (let i = 0; i < correctTotal; i++) {
      await act(async () => {
        result.current[1].handleToggleSlice1(i);
      });
    }

    await act(async () => {
      result.current[1].handleFeedMonster();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));

    await act(async () => {
      result.current[1].handleNextRound();
    });

    expect(result.current[0].roundIndex).toBe(1);
    expect(result.current[0].selectedPizza1).toEqual([]);
    expect(result.current[0].selectedPizza2).toEqual([]);
    expect(result.current[0].monsterMood).toBe("hungry");
    expect(result.current[0].feedback).toBeNull();
  });

  it("completa sessão e ganha estrelas", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    for (let round = 0; round < 5; round++) {
      const challenge = result.current[0].challenge;
      const denominator = challenge.requiredDenominator ?? challenge.targetDenominator;
      const correctTotal =
        challenge.targetNumerator * (denominator / challenge.targetDenominator);

      await act(async () => {
        result.current[1].handleSetDenominator(denominator);
      });
      await waitFor(() => expect(result.current[0].denominator).toBe(denominator));

      for (let i = 0; i < correctTotal; i++) {
        await act(async () => {
          result.current[1].handleToggleSlice1(i);
        });
      }
      await waitFor(() => expect(result.current[0].totalSelected).toBe(correctTotal));

      await act(async () => {
        result.current[1].handleFeedMonster();
      });

      await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));

      if (round < 4) {
        await act(async () => {
          result.current[1].handleNextRound();
        });
        await waitFor(() => expect(result.current[0].roundIndex).toBe(round + 1));
      }
    }

    await waitFor(() => expect(result.current[0].completed).toBe(true));
    expect(result.current[0].earnedStars).toBeGreaterThan(0);
    expect(sound.played).toContain("fanfare");
  });

  it("reinicia sessão corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleToggleSlice1(0);
    });

    await act(async () => {
      result.current[1].handleRestart();
    });

    expect(result.current[0].roundIndex).toBe(0);
    expect(result.current[0].selectedPizza1).toEqual([]);
    expect(result.current[0].selectedPizza2).toEqual([]);
    expect(result.current[0].mistakes).toBe(0);
    expect(result.current[0].completed).toBe(false);
    expect(result.current[0].earnedStars).toBe(0);
  });

  it("volta ao mapa corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleBackToMap();
    });

    expect(dismissTo).toHaveBeenCalledWith("/adventure");
    expect(sound.played).toContain("pop");
  });

  it("alterna som corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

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
    jest.spyOn(progUseCases, "loadProfile").mockRejectedValueOnce(new DomainError("Falha ao ler monstrinho"));

    const { result } = await renderHook(() => useMonsterViewModel(progUseCases, actUseCases));

    await waitFor(() => expect(result.current[0].error).toBe("Falha ao ler monstrinho"));
  });
});