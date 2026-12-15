import React from "react";
import {
  PanResponder,
  type GestureResponderEvent,
  type PanResponderGestureState
} from "react-native";
import {
  render,
  screen,
  fireEvent,
  act
} from "@testing-library/react-native";
import { Unit2Workshop } from "@/view/components/adventure/Unit2Workshop";
import type { LessonQuestion } from "@/model/entities/lesson";

const question = (id: string): LessonQuestion => ({
  id,
  prompt: "Resolva a atividade",
  hint: "Observe as etapas",
  explanation: "Confira o resultado",
  visual: {} as LessonQuestion["visual"],
  interaction: "choice",
  options: ["1", "2", "3"],
  expected: "1"
});

describe("Unit2Workshop", () => {
  it.each([
    ["u2-ss-1", "Bancada de pedidos"],
    ["u2-ar-1", "Bandejas de Nina"],
    ["u2-dz-1", "Central de entregas"],
    ["u2-pr-1", "Mesas de Luna"],
    ["u2-pot-1", "Bandeja mágica"]
  ])("renderiza a oficina %s", async (id, title) => {
    await render(
      <Unit2Workshop
        question={question(id)}
        disabled={false}
        onTouch={jest.fn()}
      />
    );

    expect(screen.getByText(title)).toBeTruthy();
    expect(
      screen.getByText("Toque ou arraste para cima")
    ).toBeTruthy();
  });

  it("avanca pelas etapas e conclui a montagem", async () => {
    const onTouch = jest.fn();

    await render(
      <Unit2Workshop
        question={question("u2-ss-1")}
        disabled={false}
        onTouch={onTouch}
      />
    );

    await fireEvent.press(
      screen.getByLabelText("Avançar etapa da atividade")
    );

    expect(screen.getByText("1/2 etapas")).toBeTruthy();
    expect(screen.getByText("1.250 da manhã")).toBeTruthy();

    await fireEvent.press(
      screen.getByText("Montar próxima etapa +")
    );

    expect(screen.getByText("2/2 etapas")).toBeTruthy();
    expect(screen.getByText("+ 380 da tarde")).toBeTruthy();
    expect(screen.getByText("Montado!")).toBeTruthy();
    expect(onTouch).toHaveBeenCalledTimes(2);
  });

  it("permite avancar pelo bloco da etapa", async () => {
    const onTouch = jest.fn();

    await render(
      <Unit2Workshop
        question={question("u2-dz-1")}
        disabled={false}
        onTouch={onTouch}
      />
    );

    await fireEvent.press(
      screen.getByLabelText("Etapa 1: 600 ÷ 30")
    );

    expect(screen.getByText("1/2 etapas")).toBeTruthy();
    expect(screen.getByText("600 ÷ 30")).toBeTruthy();
    expect(onTouch).toHaveBeenCalledTimes(1);
  });

  it("reinicia a montagem", async () => {
    const onTouch = jest.fn();

    await render(
      <Unit2Workshop
        question={question("u2-ss-1")}
        disabled={false}
        onTouch={onTouch}
      />
    );

    await fireEvent.press(
      screen.getByLabelText("Avançar etapa da atividade")
    );

    await fireEvent.press(screen.getByText("Reiniciar"));

    expect(
      screen.getByText("Toque ou arraste para cima")
    ).toBeTruthy();

    expect(screen.queryByText("1.250 da manhã")).toBeNull();
    expect(onTouch).toHaveBeenCalledTimes(2);
  });

  it("bloqueia interacoes quando desabilitada", async () => {
    const onTouch = jest.fn();

    await render(
      <Unit2Workshop
        question={question("u2-ss-1")}
        disabled={true}
        onTouch={onTouch}
      />
    );

    await fireEvent.press(
      screen.getByLabelText("Avançar etapa da atividade")
    );

    await fireEvent.press(
      screen.getByLabelText("Etapa 1: 1.250 da manhã")
    );

    await fireEvent.press(screen.getByText("Reiniciar"));

    await fireEvent.press(
      screen.getByText("Montar próxima etapa +")
    );

    expect(onTouch).not.toHaveBeenCalled();

    expect(
      screen.getByText("Toque ou arraste para cima")
    ).toBeTruthy();
  });

  it("nao renderiza oficina para questao desconhecida", async () => {
    await render(
      <Unit2Workshop
        question={question("questao-inexistente")}
        disabled={false}
        onTouch={jest.fn()}
      />
    );

    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("monta as duas dimensoes da bandeja de potencia", async () => {
    const onTouch = jest.fn();

    await render(
      <Unit2Workshop
        question={question("u2-pot-1")}
        disabled={false}
        onTouch={onTouch}
      />
    );

    await fireEvent.press(
      screen.getByLabelText("Avançar etapa da atividade")
    );

    expect(screen.getByText("5 linhas")).toBeTruthy();

    await fireEvent.press(
      screen.getByLabelText("Avançar etapa da atividade")
    );

    expect(screen.getByText("5 colunas")).toBeTruthy();
    expect(screen.getByText("Montado!")).toBeTruthy();
    expect(onTouch).toHaveBeenCalledTimes(2);
  });
});


describe("Gestos da oficina", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const setupGesture = async (disabled: boolean) => {
    const onTouch = jest.fn();
    const spy = jest.spyOn(PanResponder, "create");

    await render(
      <Unit2Workshop
        question={question("u2-ss-1")}
        disabled={disabled}
        onTouch={onTouch}
      />
    );

    const config = spy.mock.calls.find(
      ([value]) =>
        value.onMoveShouldSetPanResponder &&
        value.onPanResponderRelease
    )?.[0];

    expect(config).toBeDefined();

    return {
      onTouch,
      move: (dx: number, dy: number) =>
        config!.onMoveShouldSetPanResponder!(
          {} as GestureResponderEvent,
          { dx, dy } as PanResponderGestureState
        ),
      release: async (dy: number) => {
        await act(async () => {
          config!.onPanResponderRelease!(
            {} as GestureResponderEvent,
            { dx: 0, dy } as PanResponderGestureState
          );
        });
      }
    };
  };

  it.each([
    [false, 0, 0, false],
    [false, 4, -4, false],
    [false, 4, -5, true],
    [false, -10, 0, true],
    [false, 0, -30, true],
    [true, 0, -30, false]
  ])(
    "reconhece gesto: bloqueado=%s dx=%s dy=%s",
    async (disabled, dx, dy, expected) => {
      const gesture = await setupGesture(disabled);

      expect(gesture.move(dx, dy)).toBe(expected);
      expect(gesture.onTouch).not.toHaveBeenCalled();
    }
  );

  it.each([-24, -10, 0, 30])(
    "nao avanca com deslocamento vertical %s",
    async (dy) => {
      const gesture = await setupGesture(false);

      await gesture.release(dy);

      expect(gesture.onTouch).not.toHaveBeenCalled();

      expect(
        screen.getByText("Toque ou arraste para cima")
      ).toBeTruthy();
    }
  );

  it("avanca por gesto e respeita o limite de etapas", async () => {
    const gesture = await setupGesture(false);

    await gesture.release(-25);

    expect(screen.getByText("1/2 etapas")).toBeTruthy();
    expect(screen.getByText("1.250 da manhã")).toBeTruthy();
    expect(gesture.onTouch).toHaveBeenCalledTimes(1);

    await gesture.release(-40);

    expect(screen.getByText("2/2 etapas")).toBeTruthy();
    expect(screen.getByText("+ 380 da tarde")).toBeTruthy();
    expect(screen.getByText("Montado!")).toBeTruthy();
    expect(gesture.onTouch).toHaveBeenCalledTimes(2);

    await gesture.release(-40);

    expect(screen.getByText("2/2 etapas")).toBeTruthy();
    expect(screen.getByText("Montado!")).toBeTruthy();
    expect(screen.queryByText("3/2 etapas")).toBeNull();
  });

  it("bloqueia avancos por gesto quando desabilitada", async () => {
    const gesture = await setupGesture(true);

    expect(gesture.move(0, -40)).toBe(false);

    await gesture.release(-40);

    expect(gesture.onTouch).not.toHaveBeenCalled();

    expect(
      screen.getByText("Toque ou arraste para cima")
    ).toBeTruthy();
  });
});
