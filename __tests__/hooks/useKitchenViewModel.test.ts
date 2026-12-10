import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MemoryProgressDataSource } from "@/infra/datasources/memoryProgressDataSource";
import { MemorySoundService } from "@/infra/services/memorySoundService";
import { DomainError } from "@/model/errors";
import { KitchenUseCases } from "@/usecase/kitchenUseCases";
import { ProgressUseCases } from "@/usecase/progressUseCases";
import { useKitchenViewModel } from "@/viewmodel/useKitchenViewModel";

const setup = () => {
  const ds = new MemoryProgressDataSource();
  const sound = new MemorySoundService();
  const progUseCases = new ProgressUseCases(ds, sound);
  const kitchenUseCases = new KitchenUseCases();
  return { ds, sound, progUseCases, kitchenUseCases };
};

describe("Hook useKitchenViewModel", () => {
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

  it("volta à Aventura quando a fase foi aberta pela trilha", async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ origin: "adventure" });
    const { progUseCases, kitchenUseCases } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await act(async () => {
      result.current[1].handleBack();
    });

    expect(replace).toHaveBeenCalledWith("/adventure");
  });

  it("inicia sessão com primeiro pedido", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    expect(result.current[0].session.index).toBe(0);
    expect(result.current[0].session.served).toBe(false);
    expect(result.current[0].session.finished).toBe(false);
    expect(result.current[0].session.slices.length).toBe(4);
    expect(result.current[0].session.slices.every(s => s === null)).toBe(true);
    expect(result.current[0].order.customer).toBe("Léo");
    expect(result.current[0].order.parts).toBe(4);
    expect(result.current[0].ingredient).toBe("tomato");
    expect(result.current[0].total).toBe(5);
    expect(result.current[0].stars).toBe(0);
    expect(result.current[0].message).toBe("");
    expect(result.current[0].busy).toBe(false);
  });

  it("pinta fatia com ingrediente selecionado", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handlePaint(0);
    });

    expect(result.current[0].session.slices[0]).toBe("tomato");
  });

  it("muda ingrediente selecionado", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleIngredient("cheese");
    });

    expect(result.current[0].ingredient).toBe("cheese");

    await act(async () => {
      result.current[1].handlePaint(0);
    });

    expect(result.current[0].session.slices[0]).toBe("cheese");
  });


  it("remove o ingrediente ao tocar novamente na mesma fatia", async () => {
    const { progUseCases, kitchenUseCases } = setup();
    const { result } = await renderHook(() =>
      useKitchenViewModel(kitchenUseCases, progUseCases)
    );

    await act(async () => {
      result.current[1].handlePaint(0);
      result.current[1].handlePaint(1);
    });

    expect(result.current[0].session.slices).toEqual([
      "tomato", "tomato", null, null
    ]);

    await act(async () => {
      result.current[1].handlePaint(0);
    });

    expect(result.current[0].session.slices).toEqual([
      null, "tomato", null, null
    ]);
  });

  it("substitui o ingrediente sem alterar as demais fatias", async () => {
    const { progUseCases, kitchenUseCases } = setup();
    const { result } = await renderHook(() =>
      useKitchenViewModel(kitchenUseCases, progUseCases)
    );

    await act(async () => {
      result.current[1].handlePaint(0);
      result.current[1].handlePaint(1);
    });

    await act(async () => {
      result.current[1].handleIngredient("cheese");
    });

    await act(async () => {
      result.current[1].handlePaint(0);
    });

    expect(result.current[0].session.slices).toEqual([
      "cheese", "tomato", null, null
    ]);
  });

  it("entrega pedido correto", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleIngredient("tomato");
    });
    await act(async () => {
      result.current[1].handlePaint(0);
      result.current[1].handlePaint(1);
    });
    await act(async () => {
      result.current[1].handleIngredient("cheese");
    });
    await act(async () => {
      result.current[1].handlePaint(2);
    });

    await act(async () => {
      result.current[1].handleSubmit();
    });

    expect(result.current[0].session.served).toBe(true);
    expect(result.current[0].message).toBe("Pedido perfeito!");
    expect(sound.played).toContain("success");
  });

  it("rejeita pedido incorreto", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handlePaint(0);
    });

    await act(async () => {
      result.current[1].handleSubmit();
    });

    expect(result.current[0].session.served).toBe(false);
    expect(result.current[0].session.mistakes).toBe(1);
    expect(result.current[0].message).toContain("Confira as quantidades");
    expect(sound.played).toContain("oops");
  });

  it("não permite pintar após entregar", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleIngredient("tomato");
    });
    await act(async () => {
      result.current[1].handlePaint(0);
      result.current[1].handlePaint(1);
    });
    await act(async () => {
      result.current[1].handleIngredient("cheese");
    });
    await act(async () => {
      result.current[1].handlePaint(2);
    });

    await act(async () => {
      result.current[1].handleSubmit();
    });

    await waitFor(() => expect(result.current[0].session.served).toBe(true));

    await act(async () => {
      result.current[1].handlePaint(1);
    });

    expect(result.current[0].session.slices[1]).toBe("tomato");
  });

  it("não permite submeter duas vezes", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleIngredient("tomato");
    });
    await act(async () => {
      result.current[1].handlePaint(0);
      result.current[1].handlePaint(1);
    });
    await act(async () => {
      result.current[1].handleIngredient("cheese");
    });
    await act(async () => {
      result.current[1].handlePaint(2);
    });
    await act(async () => {
      result.current[1].handleSubmit();
    });

    await waitFor(() => expect(result.current[0].session.served).toBe(true));

    await act(async () => {
      result.current[1].handleSubmit();
    });

    expect(result.current[0].session.mistakes).toBe(0);
  });

  it("avança para próximo pedido após acerto", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleIngredient("tomato");
    });
    await act(async () => {
      result.current[1].handlePaint(0);
      result.current[1].handlePaint(1);
    });
    await waitFor(() => expect(result.current[0].session.slices[0]).toBe("tomato"));
    await waitFor(() => expect(result.current[0].session.slices[1]).toBe("tomato"));

    await act(async () => {
      result.current[1].handleIngredient("cheese");
    });
    await act(async () => {
      result.current[1].handlePaint(2);
    });
    await waitFor(() => expect(result.current[0].session.slices[2]).toBe("cheese"));

    await act(async () => {
      result.current[1].handleSubmit();
    });

    await waitFor(() => expect(result.current[0].session.served).toBe(true));

    await act(async () => {
      result.current[1].handleNext();
    });

    expect(result.current[0].session.index).toBe(1);
    expect(result.current[0].session.served).toBe(false);
    expect(result.current[0].session.slices.every(s => s === null)).toBe(true);
    expect(result.current[0].ingredient).toBe("olive");
    expect(result.current[0].message).toBe("");
    // handleNext não toca som ao avançar para o próximo pedido (apenas no final toca fanfare)
    expect(sound.played).not.toContain("pop");
  });

  it("não avança se pedido não servido", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleNext();
    });

    expect(result.current[0].session.index).toBe(0);
  });

  it("reinicia sessão corretamente", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handlePaint(0);
    });

    await act(async () => {
      result.current[1].handleRestart();
    });

    expect(result.current[0].session.index).toBe(0);
    expect(result.current[0].session.slices.every(s => s === null)).toBe(true);
    expect(result.current[0].session.mistakes).toBe(0);
    expect(result.current[0].session.served).toBe(false);
    expect(result.current[0].session.finished).toBe(false);
    expect(result.current[0].ingredient).toBe("tomato");
    expect(result.current[0].message).toBe("");
  });

  it("volta ao mapa corretamente", async () => {
    const { progUseCases, kitchenUseCases, sound } = setup();
    const { result } = await renderHook(() => useKitchenViewModel(kitchenUseCases, progUseCases));

    await waitFor(() => expect(result.current[0].session).toBeDefined());

    await act(async () => {
      result.current[1].handleBack();
    });

    expect(replace).toHaveBeenCalledWith("/adventure");
  });

});
