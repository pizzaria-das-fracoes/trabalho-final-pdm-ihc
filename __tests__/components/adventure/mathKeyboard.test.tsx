import {
  fireEvent,
  render,
  screen
} from "@testing-library/react-native";

import { AdventureMathKeyboard } from "@/view/components/adventure/AdventureMathKeyboard";

const createProps = () => ({
  mode: "roman" as const,
  value: "",
  disabled: false,
  onKeyPress: jest.fn(),
  onDelete: jest.fn(),
  onClear: jest.fn()
});

describe("AdventureMathKeyboard", () => {
  it("exibe todas as sete teclas romanas", async () => {
    const props = createProps();

    await render(<AdventureMathKeyboard {...props} />);

    for (const key of ["I", "V", "X", "L", "C", "D", "M"]) {
      const button = screen.getByRole("button", {
        name: key
      });

      expect(button).toBeTruthy();

      await fireEvent.press(button);

      expect(props.onKeyPress).toHaveBeenCalledWith(key);
    }

    expect(props.onKeyPress).toHaveBeenCalledTimes(7);

    expect(screen.queryByRole("button", {
      name: "1"
    })).toBeNull();
  });

  it("exibe os dez algarismos no modo numerico", async () => {
    const props = createProps();

    await render(
      <AdventureMathKeyboard
        {...props}
        mode="numeric"
      />
    );

    for (const key of "1234567890") {
      await fireEvent.press(
        screen.getByRole("button", { name: key })
      );

      expect(props.onKeyPress).toHaveBeenCalledWith(key);
    }

    expect(props.onKeyPress).toHaveBeenCalledTimes(10);

    expect(screen.queryByRole("button", {
      name: "Vírgula decimal"
    })).toBeNull();
  });

  it("permite inserir virgula no modo decimal", async () => {
    const props = createProps();

    await render(
      <AdventureMathKeyboard
        {...props}
        mode="decimal"
        value="2"
      />
    );

    await fireEvent.press(
      screen.getByRole("button", {
        name: "Vírgula decimal"
      })
    );

    expect(props.onKeyPress).toHaveBeenCalledWith(",");
  });

  it("informa resposta vazia e desabilita os controles", async () => {
    const props = createProps();

    await render(<AdventureMathKeyboard {...props} />);

    expect(screen.getByLabelText("Resposta vazia"))
      .toBeTruthy();

    expect(screen.getByText("—")).toBeTruthy();

    for (const name of ["Apagar", "Limpar"]) {
      const button = screen.getByRole("button", { name });

      expect(button.props.accessibilityState.disabled)
        .toBe(true);

      await fireEvent.press(button);
    }

    expect(props.onDelete).not.toHaveBeenCalled();
    expect(props.onClear).not.toHaveBeenCalled();
  });

  it("exibe a resposta e permite apagar ou limpar", async () => {
    const props = createProps();

    await render(
      <AdventureMathKeyboard
        {...props}
        value="XIV"
      />
    );

    expect(screen.getByLabelText("XIV")).toBeTruthy();
    expect(screen.getByText("XIV")).toBeTruthy();

    await fireEvent.press(
      screen.getByRole("button", { name: "Apagar" })
    );

    await fireEvent.press(
      screen.getByRole("button", { name: "Limpar" })
    );

    expect(props.onDelete).toHaveBeenCalledTimes(1);
    expect(props.onClear).toHaveBeenCalledTimes(1);
  });

  it("bloqueia teclas e controles durante o feedback", async () => {
    const props = createProps();

    await render(
      <AdventureMathKeyboard
        {...props}
        value="XIV"
        disabled
      />
    );

    for (const name of [
      "I", "V", "X", "L", "C", "D", "M",
      "Apagar", "Limpar"
    ]) {
      const button = screen.getByRole("button", { name });

      expect(button.props.accessibilityState.disabled)
        .toBe(true);

      await fireEvent.press(button);
    }

    expect(props.onKeyPress).not.toHaveBeenCalled();
    expect(props.onDelete).not.toHaveBeenCalled();
    expect(props.onClear).not.toHaveBeenCalled();
  });
});
