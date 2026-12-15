import {
  PanResponder,
  type GestureResponderEvent,
  type PanResponderGestureState
} from "react-native";
import React from "react";
import {
  render,
  screen,
  fireEvent
} from "@testing-library/react-native";
import { GameFeedbackModal } from "@/view/components/gameFeedbackModal";
import { DEFAULT_PROFILE } from "@/model/entities/progress";

const makeProps = () => ({
  visible: true,
  correct: true,
  message: "Explicação matemática do desafio.",
  hat: DEFAULT_PROFILE.equippedHat,
  onContinue: jest.fn()
});

describe("GameFeedbackModal", () => {
  it("exibe feedback correto e explicacao", async () => {
    await render(
      <GameFeedbackModal {...makeProps()} xp={15} />
    );

    expect(screen.getByText("Mandou bem!")).toBeTruthy();
    expect(screen.getByText("+15 XP")).toBeTruthy();
    expect(
      screen.getByText("Explicação matemática do desafio.")
    ).toBeTruthy();

    expect(
      screen.getByRole("button", {
        name: "Próximo desafio"
      })
    ).toBeTruthy();
  });

  it("permite continuar depois de acertar", async () => {
    const props = makeProps();

    await render(<GameFeedbackModal {...props} />);

    await fireEvent.press(
      screen.getByRole("button", {
        name: "Próximo desafio"
      })
    );

    expect(props.onContinue).toHaveBeenCalledTimes(1);
  });

  it("exibe feedback incorreto sem recompensa", async () => {
    const props = makeProps();

    await render(
      <GameFeedbackModal
        {...props}
        correct={false}
        xp={15}
      />
    );

    expect(
      screen.getByText("Veja onde errou")
    ).toBeTruthy();

    expect(screen.queryByText("+15 XP")).toBeNull();

    await fireEvent.press(
      screen.getByRole("button", {
        name: "Tentar novamente"
      })
    );

    expect(props.onContinue).toHaveBeenCalledTimes(1);
  });

  it.each([0, -1, undefined])(
    "nao exibe recompensa invalida: %s",
    async (xp) => {
      await render(
        <GameFeedbackModal {...makeProps()} xp={xp} />
      );

      expect(screen.queryByText(/XP$/)).toBeNull();
    }
  );

  it("permite personalizar o botao de continuidade", async () => {
    const props = makeProps();

    await render(
      <GameFeedbackModal
        {...props}
        nextLabel="Pegar estrelas!"
      />
    );

    await fireEvent.press(
      screen.getByRole("button", {
        name: "Pegar estrelas!"
      })
    );

    expect(props.onContinue).toHaveBeenCalledTimes(1);
  });

  it("permite voltar para a questao", async () => {
    const onDismiss = jest.fn();

    await render(
      <GameFeedbackModal
        {...makeProps()}
        onDismiss={onDismiss}
      />
    );

    await fireEvent.press(
      screen.getByRole("button", {
        name: "Ver questão"
      })
    );

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("nao exibe retorno quando indisponivel", async () => {
    await render(<GameFeedbackModal {...makeProps()} />);

    expect(
      screen.queryByRole("button", {
        name: "Ver questão"
      })
    ).toBeNull();
  });

  it("bloqueia os botoes durante processamento", async () => {
    const props = makeProps();
    const onDismiss = jest.fn();

    await render(
      <GameFeedbackModal
        {...props}
        busy={true}
        onDismiss={onDismiss}
      />
    );

    for (const name of [
      "Próximo desafio",
      "Ver questão"
    ]) {
      const button = screen.getByRole("button", { name });

      expect(
        button.props.accessibilityState.disabled
      ).toBe(true);

      await fireEvent.press(button);
    }

    expect(props.onContinue).not.toHaveBeenCalled();
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it("oculta o feedback quando nao esta visivel", async () => {
    await render(
      <GameFeedbackModal
        {...makeProps()}
        visible={false}
      />
    );

    expect(
      screen.queryByText("Mandou bem!")
    ).toBeNull();
  });
});

describe("Fechamento do modal", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each([
    [false, false, 0, 20, false],
    [true, true, 0, 20, false],
    [true, false, 0, 8, false],
    [true, false, 30, 20, false],
    [true, false, -30, 20, false],
    [true, false, 0, -20, false],
    [true, false, 5, 20, true]
  ])(
    "reconhece gesto: retorno=%s ocupado=%s dx=%s dy=%s",
    async (dismiss, busy, dx, dy, expected) => {
      const spy = jest.spyOn(PanResponder, "create");

      await render(
        <GameFeedbackModal
          {...makeProps()}
          busy={busy}
          onDismiss={dismiss ? jest.fn() : undefined}
        />
      );

      const config = spy.mock.calls.find(
        ([value]) => value.onMoveShouldSetPanResponder
          && value.onPanResponderRelease
      )?.[0];

      expect(config).toBeDefined();

      const result = config!.onMoveShouldSetPanResponder!(
        {} as GestureResponderEvent,
        { dx, dy } as PanResponderGestureState
      );

      expect(result).toBe(expected);
    }
  );

  it.each([
    [true, false, 46, 1],
    [true, false, 45, 0],
    [true, false, -50, 0],
    [true, true, 60, 0],
    [false, false, 60, 0]
  ])(
    "libera gesto: retorno=%s ocupado=%s dy=%s",
    async (dismiss, busy, dy, calls) => {
      const onDismiss = jest.fn();
      const spy = jest.spyOn(PanResponder, "create");

      await render(
        <GameFeedbackModal
          {...makeProps()}
          busy={busy}
          onDismiss={dismiss ? onDismiss : undefined}
        />
      );

      const config = spy.mock.calls.find(
        ([value]) => value.onMoveShouldSetPanResponder
          && value.onPanResponderRelease
      )?.[0];

      expect(config).toBeDefined();

      config!.onPanResponderRelease!(
        {} as GestureResponderEvent,
        { dx: 0, dy } as PanResponderGestureState
      );

      expect(onDismiss).toHaveBeenCalledTimes(calls);
    }
  );

  it.each([
    [true, false, true, false, 1, 0],
    [true, true, true, false, 0, 0],
    [false, false, false, false, 0, 1],
    [false, false, true, false, 0, 0],
    [false, false, false, true, 0, 0]
  ])(
    "fechamento nativo: retorno=%s ocupado=%s correto=%s blur=%s",
    async (
      dismiss, busy, correct, blur,
      dismissCalls, continueCalls
    ) => {
      const props = makeProps();
      const onDismiss = jest.fn();

      const blurTarget = {
        current: null
      } as NonNullable<
        React.ComponentProps<
          typeof GameFeedbackModal
        >["blurTarget"]
      >;

      const view = await render(
        <GameFeedbackModal
          {...props}
          busy={busy}
          correct={correct}
          onDismiss={dismiss ? onDismiss : undefined}
          blurTarget={blur ? blurTarget : undefined}
        />
      );

      expect(view.root).not.toBeNull();

      const modal = view.container.queryAll(
        (node) =>
          typeof node.props.onRequestClose === "function"
      )[0];

      expect(modal).toBeDefined();

      await fireEvent(modal, "requestClose");

      expect(onDismiss)
        .toHaveBeenCalledTimes(dismissCalls);

      expect(props.onContinue)
        .toHaveBeenCalledTimes(continueCalls);

      if (blur) {
        const background = view.container.queryAll(
          (node) => node.props.blurTarget === blurTarget
        )[0];

        expect(background).toBeDefined();
        expect(background.props.blurTarget).toBe(blurTarget);
        expect(background.props.pointerEvents).toBe("none");

        const nativeBlur = background.queryAll(
          (node) => node.props.intensity === 65
        )[0];

        expect(nativeBlur).toBeDefined();
        expect(nativeBlur.props.intensity).toBe(65);
        expect(nativeBlur.props.tint).toBe("dark");
        expect(nativeBlur.props.blurMethod)
          .toBe("dimezisBlurViewSdk31Plus");
      }
    }
  );
});
