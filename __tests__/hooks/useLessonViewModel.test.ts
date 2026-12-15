import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams, usePathname, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DomainError, ValidationError } from "@/model/errors";
import { ActivityUseCases } from "@/usecase/activityUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useLessonViewModel } from "@/viewmodel/useLessonViewModel";

const setup = (lessonId = "u1-romanos") => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const actUseCases = new ActivityUseCases();
  return { ds, sound, progUseCases, actUseCases };
};

describe("Hook useLessonViewModel", () => {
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
    jest.mocked(usePathname).mockReturnValue("/lesson/u1-romanos");
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: "u1-romanos", origin: "adventure" });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("carrega sessão de lição e exibe primeira questão", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const question = result.current[0].question!;
    expect(question).toBeDefined();
    expect(question.id).toBeDefined();
    expect(question.prompt).toBeDefined();
    expect(question.interaction).toBe("numeric-keyboard");
    expect(result.current[0].selectedAnswer).toBeNull();
    expect(result.current[0].feedback).toBeNull();
    expect(result.current[0].completed).toBe(false);
  });

  it("aceita zeros equivalentes no teclado decimal e bloqueia edição após feedback", async () => {
    const { progUseCases, actUseCases } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-decimais"));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    for (const key of "00,350") {
      await act(async () => { result.current[1].handleKeyboardKey(key); });
      if (key === ",") expect(result.current[0].canConfirmKeyboard).toBe(false);
    }
    expect(result.current[0].canConfirmKeyboard).toBe(true);
    await act(async () => { result.current[1].handleKeyboardConfirm(); });
    expect(result.current[0].feedback?.correct).toBe(true);
    await act(async () => { result.current[1].handleKeyboardClear(); });
    expect(result.current[0].keyboardAnswer).toBe("00,350");
  });

  it("permite trocar a alternativa antes de registrar a tentativa", async () => {
    const { progUseCases, actUseCases } = setup();
    const record = jest.spyOn(progUseCases, "recordAttempt");
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));
    await waitFor(() => expect(result.current[0].loading).toBe(false));
    await act(async () => { result.current[1].handleSelectAnswer("14"); });
    await act(async () => { result.current[1].handleNextRound(); });
    record.mockClear();
    await act(async () => { result.current[1].handleChooseAnswer("100 min"); });
    await act(async () => { result.current[1].handleChooseAnswer("120 min"); });
    expect(record).not.toHaveBeenCalled();
    expect(result.current[0].draftAnswer).toBe("120 min");
    await act(async () => { result.current[1].handleChoiceConfirm(); });
    expect(result.current[0].feedback?.correct).toBe(true);
    expect(record).toHaveBeenCalledTimes(1);
  });

  it("mantém ensino e prática da fase u2-area fora das tentativas e da progressão avaliativa", async () => {
    const { progUseCases, actUseCases } = setup();
    const recordAttempt = jest.spyOn(progUseCases, "recordAttempt");
    const awardWorldStars = jest.spyOn(progUseCases, "awardWorldStars");
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u2-area"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));
    expect(result.current[0].pedagogyStage).toBe("learning");
    expect(result.current[0].question.id).toBe("u2-ar-1");

    await act(async () => {
      result.current[1].handleSelectAnswer("144");
      result.current[1].handleSkipLearning();
    });
    expect(result.current[0].pedagogyStage).toBe("practice");
    expect(result.current[0].roundIndex).toBe(0);
    expect(result.current[0].mistakes).toBe(0);
    expect(result.current[0].feedback).toBeNull();
    expect(recordAttempt).not.toHaveBeenCalled();
    expect(awardWorldStars).not.toHaveBeenCalled();

    await act(async () => {
      result.current[1].handleBeginAssessment();
      result.current[1].handleNextRound();
    });
    expect(result.current[0].pedagogyStage).toBe("practice");
    expect(result.current[0].roundIndex).toBe(0);

    await act(async () => {
      result.current[1].handleSelectPracticeGroup("tens", 0);
      result.current[1].handleSelectPracticeGroup("tens", 1);
      result.current[1].handleSelectPracticeGroup("threes", 0);
      result.current[1].handleResetPractice();
    });
    expect(result.current[0].practiceSummary.total).toBe(0);

    await act(async () => {
      for (let index = 0; index < 4; index += 1) {
        result.current[1].handleSelectPracticeGroup("tens", index);
        result.current[1].handleSelectPracticeGroup("threes", index);
      }
    });
    expect(result.current[0].practiceSummary).toMatchObject({
      tensSubtotal: 40,
      threesSubtotal: 12,
      total: 52,
      complete: true
    });

    await act(async () => {
      result.current[1].handleCheckPractice();
    });
    expect(result.current[0].practiceComplete).toBe(true);
    expect(recordAttempt).not.toHaveBeenCalled();
    expect(awardWorldStars).not.toHaveBeenCalled();

    await act(async () => {
      result.current[1].handleBeginAssessment();
    });
    expect(result.current[0].pedagogyStage).toBe("assessment");
    expect(result.current[0].question.id).toBe("u2-ar-1");
    expect(recordAttempt).not.toHaveBeenCalled();

    await act(async () => {
      result.current[1].handleSelectAnswer("124");
    });
    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(false));
    await waitFor(() => expect(recordAttempt).toHaveBeenCalledTimes(1));
    expect(result.current[0].mistakes).toBe(1);
  });

  it("permite rever o ensino sem perder o desafio nem completar a avaliação", async () => {
    const { progUseCases, actUseCases } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u2-area"));
    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleSkipLearning();
    });
    await act(async () => {
      result.current[1].handleReviewLearning();
    });
    expect(result.current[0].pedagogyStage).toBe("learning");

    await act(async () => {
      result.current[1].handleBeginPractice();
    });
    expect(result.current[0].pedagogyStage).toBe("practice");
    expect(result.current[0].roundIndex).toBe(0);
  });

  it("responde corretamente e avança para próxima questão", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const question = result.current[0].question!;
    await act(async () => {
      result.current[1].handleSelectAnswer(question.expected);
    });
    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));

    await waitFor(() => expect(result.current[0].feedback?.message).toContain(question.explanation));
    expect(result.current[0].sessionXpEarned).toBe(0);
    expect(result.current[0].sessionCoinsEarned).toBe(0);

    await act(async () => {
      result.current[1].handleNextRound();
    });

    expect(result.current[0].roundIndex).toBe(1);
    expect(result.current[0].selectedAnswer).toBeNull();
    expect(result.current[0].feedback).toBeNull();
    expect(result.current[0].wrongAttempts).toEqual([]);
  });

  it("resposta incorreta incrementa erros e mostra dica", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const question = result.current[0].question!;
    expect(question.interaction).toBe("numeric-keyboard");
    const wrongAnswer = question.expected === "13" ? "15" : "13";

    for (const key of wrongAnswer) {
      await act(async () => {
        result.current[1].handleKeyboardKey(key);
      });
    }

    await act(async () => {
      result.current[1].handleKeyboardConfirm();
    });

    await waitFor(() => expect(result.current[0].feedback).toBeDefined());
    expect(result.current[0].feedback?.correct).toBe(false);
    expect(result.current[0].feedback?.message).toContain("Dica:");
    expect(result.current[0].mistakes).toBe(1);
    expect(result.current[0].wrongAttempts).toContain(wrongAnswer);
  });

  it("não avança sem resposta correta", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleNextRound();
    });

    expect(result.current[0].feedback).toBeNull();
    expect(result.current[0].roundIndex).toBe(0);
  });

  it("não registra outra tentativa após feedback correto", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const question = result.current[0].question!;
    await act(async () => {
      result.current[1].handleSelectAnswer(question.expected);
    });
    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });

    await act(async () => {
      result.current[1].handleSelectAnswer(question.expected);
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });
    expect((await progUseCases.loadProgress()).attempts).toHaveLength(1);
  });

  it("completa sessão e ganha estrelas ao acertar todas", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const totalRounds = result.current[0].totalRounds;
    for (let i = 0; i < totalRounds; i++) {
      const question = result.current[0].question!;
      await act(async () => {
        result.current[1].handleSelectAnswer(question.expected);
      });
      await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });

      await act(async () => {
        result.current[1].handleNextRound();
      });
      if (i < totalRounds - 1) {
        await waitFor(() => expect(result.current[0].roundIndex).toBe(i + 1), { timeout: 3000 });
      } else {
        await waitFor(() => expect(result.current[0].completed).toBe(true), { timeout: 3000 });
      }
    }

    await waitFor(() => expect(result.current[0].completed).toBe(true));
    expect(result.current[0].earnedStars).toBeGreaterThan(0);
    expect(result.current[0].isFirstClear).toBe(true);
    expect(result.current[0].sessionXpEarned).toBe(110);
    expect(result.current[0].sessionCoinsEarned).toBe(45);
  });

  it("reinicia sessão corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false), { timeout: 3000 });

    const question = result.current[0].question!;
    await act(async () => {
      result.current[1].handleSelectAnswer(question.expected);
    });
    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });

    await act(async () => {
      result.current[1].handleRestart();
    });

    expect(result.current[0].roundIndex).toBe(0);
    expect(result.current[0].selectedAnswer).toBeNull();
    expect(result.current[0].feedback).toBeNull();
    expect(result.current[0].completed).toBe(false);
    expect(result.current[0].earnedStars).toBe(0);
    expect(result.current[0].mistakes).toBe(0);
    expect(result.current[0].wrongAttempts).toEqual([]);
  });

  it("volta ao mapa corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    await act(async () => {
      result.current[1].handleBackToMap();
    });

    expect(dismissTo).toHaveBeenCalledWith("/adventure");
    expect(sound.played).toContain("pop");
  });

  it("alterna som corretamente", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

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

  it("não permite resposta após completar sessão", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const totalRounds = result.current[0].totalRounds;
    for (let i = 0; i < totalRounds; i++) {
      const question = result.current[0].question!;
      await act(async () => {
        result.current[1].handleSelectAnswer(question.expected);
      });
      await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });

      await act(async () => {
        result.current[1].handleNextRound();
      });
      if (i < totalRounds - 1) {
        await waitFor(() => expect(result.current[0].roundIndex).toBe(i + 1), { timeout: 3000 });
      } else {
        await waitFor(() => expect(result.current[0].completed).toBe(true), { timeout: 3000 });
      }
    }

    await waitFor(() => expect(result.current[0].completed).toBe(true));

    const question = result.current[0].question!;
    await act(async () => {
      result.current[1].handleSelectAnswer(question.expected);
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });
  });

  it("captura DomainError ao carregar progresso", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    jest.spyOn(progUseCases, "loadProfile").mockRejectedValueOnce(new DomainError("Falha ao ler lição"));

    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].error).toBe("Falha ao ler lição"));
  });

  it("não permite selecionar resposta após feedback correto", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));

    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const question = result.current[0].question!;
    await act(async () => {
      result.current[1].handleSelectAnswer(question.expected);
    });
    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true), { timeout: 3000 });

    await act(async () => {
      result.current[1].handleSelectAnswer("outra resposta");
    });

    expect(result.current[0].selectedAnswer).toBe(question.expected);
  });

  it("permite tentar novamente apos resposta incorreta", async () => {
    const { progUseCases, actUseCases, sound } = setup();
    const { result } = await renderHook(() => useLessonViewModel(progUseCases, actUseCases, "u1-romanos"));
    await waitFor(() => expect(result.current[0].loading).toBe(false));

    const question = result.current[0].question!;
    expect(question.interaction).toBe("numeric-keyboard");
    const wrong = question.expected === "13" ? "15" : "13";

    for (const key of wrong) {
      await act(async () => {
        result.current[1].handleKeyboardKey(key);
      });
    }

    await act(async () => {
      result.current[1].handleKeyboardConfirm();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(false));
    expect(result.current[0].mistakes).toBe(1);
    expect(result.current[0].canConfirmKeyboard).toBe(false);

    await act(async () => {
      result.current[1].handleKeyboardKey("9");
    });
    expect(result.current[0].keyboardAnswer).toBe(wrong);

    await act(async () => {
      result.current[1].handleRetryAnswer();
    });

    expect(result.current[0].feedback).toBeNull();
    expect(result.current[0].keyboardAnswer).toBe("");

    for (const key of question.expected) {
      await act(async () => {
        result.current[1].handleKeyboardKey(key);
      });
    }

    await act(async () => {
      result.current[1].handleKeyboardConfirm();
    });

    await waitFor(() => expect(result.current[0].feedback?.correct).toBe(true));
    expect(result.current[0].mistakes).toBe(1);
  });
});
