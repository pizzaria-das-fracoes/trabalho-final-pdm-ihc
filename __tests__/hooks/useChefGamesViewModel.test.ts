import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DomainError } from "@/model/errors";
import { ChefGamesUseCases } from "@/usecase/chefGamesUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useChefGamesViewModel } from "@/viewmodel/useChefGamesViewModel";

const setup = (mode: "boss" | "sequence" | "memory" | "kitchen" = "boss") => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const chefGamesUseCases = new ChefGamesUseCases();
  return { ds, sound, progUseCases, chefGamesUseCases };
};

describe("Hook useChefGamesViewModel", () => {
  const replace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(useLocalSearchParams).mockReturnValue({});
    jest.mocked(useRouter).mockReturnValue({
      replace,
      push: jest.fn(),
      back: jest.fn()
    } as never);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it.each(["boss", "sequence"] as const)("volta à Aventura ao sair da fase %s", async (mode) => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ origin: "adventure" });
    const { progUseCases, chefGamesUseCases } = setup(mode);
    const { result } = await renderHook(() => useChefGamesViewModel(mode, chefGamesUseCases, progUseCases));

    await act(async () => {
      result.current[1].handleBack();
    });

    expect(replace).toHaveBeenCalledWith("/adventure");
  });

  describe("Modo Boss", () => {
    it("inicia com desafio inicial e 3 vidas", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      expect(result.current[0].game.mode).toBe("boss");
      expect(result.current[0].game.round).toBe(0);
      expect(result.current[0].game.health).toBe(3);
      expect(result.current[0].game.mistakes).toBe(0);
      expect(result.current[0].game.finished).toBe(false);
      expect(result.current[0].game.won).toBe(false);
      expect(result.current[0].challenge.prompt).toBeDefined();
      expect(result.current[0].challenge.options.length).toBe(3);
      expect(result.current[0].showing).toBe(false);
    });

    it("resposta correta avança para próxima rodada", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      const challenge = result.current[0].challenge;
      const correctAnswer = challenge.answer;

      await act(async () => {
        result.current[1].handlePlay(correctAnswer);
      });

      expect(result.current[0].game.round).toBe(1);
      expect(result.current[0].game.health).toBe(3);
      expect(result.current[0].game.mistakes).toBe(0);
      expect(result.current[0].message).toBe("Muito bem!");
      expect(sound.played).toContain("success");
    });

    it("resposta incorreta perde vida", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      const challenge = result.current[0].challenge;
      const wrongAnswer = challenge.options.findIndex((_, idx) => idx !== challenge.answer);

      await act(async () => {
        result.current[1].handlePlay(wrongAnswer);
      });

      expect(result.current[0].game.health).toBe(2);
      expect(result.current[0].game.mistakes).toBe(1);
      expect(result.current[0].message).toBe("Tente novamente!");
      expect(sound.played).toContain("oops");
    });

    it("perde todas as vidas e termina jogo", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      for (let i = 0; i < 3; i++) {
        const challenge = result.current[0].challenge;
        const wrongAnswer = challenge.options.findIndex((_, idx) => idx !== challenge.answer);

        await act(async () => {
          result.current[1].handlePlay(wrongAnswer);
        });

        if (i < 2) {
          expect(result.current[0].game.health).toBe(2 - i);
          expect(result.current[0].game.finished).toBe(false);
        }
      }

      expect(result.current[0].game.finished).toBe(true);
      expect(result.current[0].game.health).toBe(0);
      expect(result.current[0].game.won).toBe(false);
    });

    it("vence ao completar 5 rodadas", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      for (let round = 0; round < 5; round++) {
        const challenge = result.current[0].challenge;
        const correctAnswer = challenge.answer;

        await act(async () => {
          result.current[1].handlePlay(correctAnswer);
        });

        if (round < 4) {
          expect(result.current[0].game.round).toBe(round + 1);
          expect(result.current[0].game.finished).toBe(false);
        }
      }

      expect(result.current[0].game.finished).toBe(true);
      expect(result.current[0].game.won).toBe(true);
      expect(result.current[0].game.round).toBe(5);
    });

    it("salva estrelas ao vencer", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      for (let round = 0; round < 5; round++) {
        const challenge = result.current[0].challenge;
        const correctAnswer = challenge.answer;

        await act(async () => {
          result.current[1].handlePlay(correctAnswer);
        });
      }

      await waitFor(() => expect(result.current[0].game.won).toBe(true));

      await act(async () => {
        result.current[1].handleSave();
      });

      expect(result.current[0].saved).toBe(true);
      expect(result.current[0].message).toBe("Estrelas guardadas!");
      // handleSave não toca som (apenas handlePlay toca sons)
      expect(sound.played).not.toContain("fanfare");
    });

    it("não permite salvar sem vencer", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      await act(async () => {
        result.current[1].handleSave();
      });

      expect(result.current[0].saved).toBe(false);
    });

    it("reinicia jogo corretamente", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      await act(async () => {
        result.current[1].handlePlay(0);
      });

      expect(result.current[0].game.mistakes).toBe(1);

      await act(async () => {
        result.current[1].handleRestart();
      });

      expect(result.current[0].game.round).toBe(0);
      expect(result.current[0].game.health).toBe(3);
      expect(result.current[0].game.mistakes).toBe(0);
      expect(result.current[0].game.finished).toBe(false);
      expect(result.current[0].game.won).toBe(false);
      expect(result.current[0].saved).toBe(false);
      expect(result.current[0].message).toBe("");
    });

    it("volta ao mapa corretamente", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("boss");
      const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      await act(async () => {
        result.current[1].handleBack();
      });

      expect(replace).toHaveBeenCalledWith("/adventure");
    });
  });

  describe("Modo Sequence", () => {
    it("inicia mostrando sequência", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("sequence");
      const { result } = await renderHook(() => useChefGamesViewModel("sequence", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      expect(result.current[0].game.mode).toBe("sequence");
      expect(result.current[0].game.round).toBe(0);
      expect(result.current[0].game.cursor).toBe(0);
      expect(result.current[0].sequence).toBeDefined();
      expect(result.current[0].sequence.length).toBeGreaterThan(0);
      expect(result.current[0].showing).toBe(true);
    });

    it("mostra sequência e depois permite jogar", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("sequence");
      const { result } = await renderHook(() => useChefGamesViewModel("sequence", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      expect(result.current[0].showing).toBe(true);

      await act(async () => {
        result.current[1].handleHide();
      });

      expect(result.current[0].showing).toBe(false);

      const sequence = result.current[0].sequence;
      const correctChoice = sequence[0];

      await act(async () => {
        result.current[1].handlePlay(correctChoice);
      });

      expect(result.current[0].game.cursor).toBe(1);
      expect(result.current[0].message).toBe("Muito bem!");
    });

    it("completa sequência corretamente e avança rodada", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("sequence");
      const { result } = await renderHook(() => useChefGamesViewModel("sequence", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      await act(async () => {
        result.current[1].handleHide();
      });

      const sequence = result.current[0].sequence;
      for (const step of sequence) {
        await act(async () => {
          result.current[1].handlePlay(step);
        });
      }

      expect(result.current[0].game.round).toBe(1);
      expect(result.current[0].game.cursor).toBe(0);
      expect(result.current[0].showing).toBe(true);
    });

    it("erro na sequência perde vida e reinicia cursor", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("sequence");
      const { result } = await renderHook(() => useChefGamesViewModel("sequence", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      await act(async () => {
        result.current[1].handleHide();
      });

      const sequence = result.current[0].sequence;
      const wrongChoice = sequence[0] === 0 ? 1 : 0;

      await act(async () => {
        result.current[1].handlePlay(wrongChoice);
      });

      expect(result.current[0].game.health).toBe(2);
      expect(result.current[0].game.mistakes).toBe(1);
      expect(result.current[0].game.cursor).toBe(0);
      expect(result.current[0].message).toBe("Tente novamente!");
    });

    it("completa 5 rodadas e vence", async () => {
      const { progUseCases, chefGamesUseCases, sound } = setup("sequence");
      const { result } = await renderHook(() => useChefGamesViewModel("sequence", chefGamesUseCases, progUseCases));

      await waitFor(() => expect(result.current[0].game).toBeDefined());

      for (let round = 0; round < 5; round++) {
        await act(async () => {
          result.current[1].handleHide();
        });

        const sequence = result.current[0].sequence;
        for (const step of sequence) {
          await act(async () => {
            result.current[1].handlePlay(step);
          });
        }

        if (round < 4) {
          expect(result.current[0].game.round).toBe(round + 1);
          expect(result.current[0].game.finished).toBe(false);
          expect(result.current[0].showing).toBe(true);
        }
      }

      expect(result.current[0].game.finished).toBe(true);
      expect(result.current[0].game.won).toBe(true);
      expect(result.current[0].game.round).toBe(5);
    });
  });

  it("volta ao mapa corretamente", async () => {
    const { progUseCases, chefGamesUseCases, sound } = setup("boss");
    const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].game).toBeDefined());

    await act(async () => {
      result.current[1].handleBack();
    });

    expect(replace).toHaveBeenCalledWith("/adventure");
  });

  it("captura erro ao carregar progresso", async () => {
    const { progUseCases, chefGamesUseCases, sound } = setup("boss");
    jest.spyOn(progUseCases, "loadProgress").mockRejectedValueOnce(new Error("Falha ao ler chef games"));

    const { result } = await renderHook(() => useChefGamesViewModel("boss", chefGamesUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].message).toBe("Não foi possível carregar o progresso."));
  });
});
