import React from "react";
import { AccessibilityInfo } from "react-native";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen
} from "@testing-library/react-native";

import { CarlosDiningRoom } from "@/view/components/adventure/carlosDiningRoom";
import {
  MariaPizzeria,
  WesleyPackingStation,
  BeatrizIngredientCounter
} from "@/view/components/adventure/pizzeriaExtraScenes";
import { Unit2Character } from "@/view/components/adventure/Unit2Character";
import { theme } from "@/view/theme";

describe("Personagens da pizzaria", () => {
  let listeners: Array<(enabled: boolean) => void>;
  let remove: jest.Mock;

  beforeEach(() => {
    jest.useFakeTimers();

    listeners = [];
    remove = jest.fn();

    jest.spyOn(
      AccessibilityInfo,
      "isReduceMotionEnabled"
    ).mockResolvedValue(false);

    jest.spyOn(
      AccessibilityInfo,
      "addEventListener"
    ).mockImplementation((_event, handler) => {
      listeners.push(handler);
      return { remove };
    });
  });

  afterEach(async () => {
    await cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  const advance = async (ms: number) => {
    await act(async () => {
      jest.advanceTimersByTime(ms);
    });
  };

  const changeMotion = async (enabled: boolean) => {
    await act(async () => {
      listeners.forEach(listener => listener(enabled));
    });
  };

  const eyes = (transform: string) =>
    screen.getAllByTestId("G").some(
      node => node.props.transform === transform
    );

  const openEyes = "matrix(1 0 0 1 0 0)";
  const closedEyes = "matrix(1 0 0 0.15 0 56.525)";

  it("renderiza Carlos com dimensoes e pedido acessivel", async () => {
    await render(
      <CarlosDiningRoom orderLabel="XII" animated={false} />
    );

    const svg = screen.getByTestId("Svg");

    expect(svg.props.width).toBe(312);
    expect(svg.props.height).toBe(230);
    expect(svg.props.viewBox).toBe("0 0 312 230");
    expect(svg.props.accessibilityLabel)
      .toContain("XII");
    expect(screen.getByText("XII")).toBeTruthy();
  });

  it("renderiza Carlos no cenario contextual", async () => {
    await render(
      <CarlosDiningRoom
        orderLabel="XII"
        contextualScene
        width={156}
        animated={false}
      />
    );

    const svg = screen.getByTestId("Svg");

    expect(svg.props.width).toBe(156);
    expect(svg.props.height).toBe(115);
    expect(svg.props.viewBox).toBe("10 8 225 222");
    expect(svg.props.accessibilityLabel)
      .toBe("Carlos no atendimento da pizzaria");
    expect(screen.queryByText("XII")).toBeNull();
  });

  it("Carlos pisca e volta a abrir os olhos", async () => {
    await render(<CarlosDiningRoom orderLabel="IV" />);

    expect(eyes(openEyes)).toBe(true);

    await advance(4200);
    expect(eyes(closedEyes)).toBe(true);

    await advance(theme.motion.duration.short);
    expect(eyes(openEyes)).toBe(true);

    await advance(4200);
    expect(eyes(closedEyes)).toBe(true);
  });

  it("Carlos respeita movimento reduzido e retoma animacao", async () => {
    await render(<CarlosDiningRoom orderLabel="IV" />);

    await advance(4200);
    expect(eyes(closedEyes)).toBe(true);

    await changeMotion(true);
    expect(eyes(openEyes)).toBe(true);

    await advance(10000);
    expect(eyes(openEyes)).toBe(true);

    await changeMotion(false);
    await advance(4200);

    expect(eyes(closedEyes)).toBe(true);
  });

  it("Carlos permanece estatico quando animacao esta desativada", async () => {
    await render(
      <CarlosDiningRoom orderLabel="IV" animated={false} />
    );

    await advance(10000);
    expect(eyes(openEyes)).toBe(true);

    await changeMotion(false);
    await advance(10000);

    expect(eyes(openEyes)).toBe(true);
  });

  it("Carlos respeita a preferencia inicial de movimento reduzido", async () => {
    jest.mocked(
      AccessibilityInfo.isReduceMotionEnabled
    ).mockResolvedValue(true);

    await render(<CarlosDiningRoom orderLabel="IV" />);
    await advance(10000);

    expect(eyes(openEyes)).toBe(true);
  });

  it("Carlos permanece estatico se a consulta de acessibilidade falhar", async () => {
    jest.mocked(
      AccessibilityInfo.isReduceMotionEnabled
    ).mockRejectedValue(new Error("Preferencia indisponivel"));

    await render(<CarlosDiningRoom orderLabel="IV" />);
    await advance(10000);

    expect(eyes(openEyes)).toBe(true);
  });

  it("Carlos remove o ouvinte ao desmontar", async () => {
    const view = await render(
      <CarlosDiningRoom orderLabel="IV" />
    );

    await view.unmount();

    expect(remove).toHaveBeenCalledTimes(1);

    await changeMotion(false);
    await advance(10000);

    expect(screen.queryByTestId("Svg")).toBeNull();
  });

  const mariaXml = () =>
    String(screen.getByTestId("SvgXml").props.xml);

  it("Maria anima as chamas em quatro quadros", async () => {
    await render(<MariaPizzeria width={312} height={230} />);

    expect(mariaXml()).toContain("scale(1 1)");

    for (const scale of [0.94, 1.03, 0.97, 1]) {
      await advance(theme.motion.duration.medium);
      expect(mariaXml()).toContain(`scale(1 ${scale})`);
    }
  });

  it("Maria pisca e reabre os olhos", async () => {
    await render(<MariaPizzeria width={312} height={230} />);

    expect(mariaXml()).toContain("M53 71.5");

    await advance(4200);
    expect(mariaXml()).toContain("M50.5 69Q53 71");

    await advance(theme.motion.duration.short);
    expect(mariaXml()).toContain("M53 71.5");
  });

  it("Maria interrompe e retoma as animacoes", async () => {
    await render(<MariaPizzeria width={312} height={230} />);

    await advance(theme.motion.duration.medium);
    expect(mariaXml()).toContain("scale(1 0.94)");

    await changeMotion(true);
    const staticXml = mariaXml();

    await advance(10000);
    expect(mariaXml()).toBe(staticXml);

    await changeMotion(false);
    await advance(theme.motion.duration.medium);

    expect(mariaXml()).toContain("scale(1 0.94)");
  });

  it("Maria permanece estatica quando animacao esta desativada", async () => {
    await render(
      <MariaPizzeria width={312} height={230} animated={false} />
    );

    const initial = mariaXml();

    await advance(10000);
    expect(mariaXml()).toBe(initial);
  });

  it("Maria respeita a preferencia inicial de movimento reduzido", async () => {
    jest.mocked(
      AccessibilityInfo.isReduceMotionEnabled
    ).mockResolvedValue(true);

    await render(<MariaPizzeria width={312} height={230} />);

    const initial = mariaXml();

    await advance(10000);
    expect(mariaXml()).toBe(initial);
  });

  it("Maria permanece estatica se a consulta de acessibilidade falhar", async () => {
    jest.mocked(
      AccessibilityInfo.isReduceMotionEnabled
    ).mockRejectedValue(new Error("Preferencia indisponivel"));

    await render(<MariaPizzeria width={312} height={230} />);

    const initial = mariaXml();

    await advance(10000);
    expect(mariaXml()).toBe(initial);
  });

  it("Maria remove os dois ouvintes ao desmontar", async () => {
    const view = await render(
      <MariaPizzeria width={312} height={230} />
    );

    await view.unmount();

    expect(remove).toHaveBeenCalledTimes(2);

    await changeMotion(false);
    await advance(10000);

    expect(screen.queryByTestId("SvgXml")).toBeNull();
  });

  it.each([
    ["Wesley", WesleyPackingStation],
    ["Beatriz", BeatrizIngredientCounter]
  ] as const)("renderiza o cenario de %s", async (_name, Scene) => {
    await render(<Scene width={156} height={115} />);

    const svg = screen.getByTestId("SvgXml");

    expect(svg.props.width).toBe(156);
    expect(svg.props.height).toBe(115);
    expect(svg.props.xml).toContain("<svg");
    expect(svg.props.xml).toContain("</svg>");
    expect(listeners).toHaveLength(0);
  });
});

describe("Personagens interativos da Unidade 2", () => {
  it.each([
    ["u2-soma-sub", "Tomatix"],
    ["u2-area", "Nina"],
    ["u2-div-zeros", "Theo"],
    ["u2-problemas", "Luna"],
    ["u2-potencias", "Muzz"]
  ])("permite interagir com %s", async (lessonId, name) => {
    const onTouch = jest.fn();

    await render(
      <Unit2Character lessonId={lessonId} onTouch={onTouch} />
    );

    expect(screen.getByText(`${name} · Vamos nessa!`))
      .toBeTruthy();

    const button = screen.getByLabelText(`Interagir com ${name}`);

    await fireEvent.press(button);

    expect(onTouch).toHaveBeenCalledTimes(1);
    expect(screen.getByText(`${name} · Muito bem!`))
      .toBeTruthy();

    await fireEvent.press(button);

    expect(onTouch).toHaveBeenCalledTimes(2);
    expect(screen.getByText(`${name} · Vamos nessa!`))
      .toBeTruthy();
  });

  it("nao renderiza personagem para fase desconhecida", async () => {
    await render(
      <Unit2Character
        lessonId="fase-desconhecida"
        onTouch={jest.fn()}
      />
    );

    expect(screen.queryByTestId("SvgXml")).toBeNull();
  });
});
