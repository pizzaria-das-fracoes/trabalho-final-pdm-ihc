import { StyleSheet } from "react-native";
import type { GestureResponderEvent } from "react-native";
import { fireEvent, render } from "@testing-library/react-native";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { getSliceFromCoords, getSliceFromPressEvent } from "@/view/components/pizza";
import type { KitchenActions, KitchenState } from "@/viewmodel/useKitchenViewModel";
import { useKitchenViewModel } from "@/viewmodel/useKitchenViewModel";
import KitchenScreen from "@/view/kitchen";

jest.mock("@/viewmodel/useKitchenViewModel", () => ({
  useKitchenViewModel: jest.fn()
}));

const state: KitchenState = {
  session: {
    index: 0,
    slices: [null, null, null, null],
    mistakes: 0,
    served: false,
    finished: false
  },
  order: {
    id: "order-1",
    customer: "Léo",
    parts: 4,
    targets: [{ ingredient: "tomato", count: 2 }]
  },
  total: 5,
  ingredient: "tomato",
  profile: DEFAULT_PROFILE,
  busy: false,
  message: "",
  stars: 0
};

const actions: KitchenActions = {
  handleIngredient: jest.fn(),
  handlePaint: jest.fn(),
  handleSubmit: jest.fn(),
  handleNext: jest.fn(),
  handleRestart: jest.fn(),
  handleBack: jest.fn()
};

describe("KitchenScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(useKitchenViewModel).mockReturnValue([state, actions]);
  });

  it("pinta a fatia tocada sem handlers SVG incompatíveis com a Web", async () => {
    const { getAllByTestId, getByTestId } = await render(<KitchenScreen />);

    const pizza = getByTestId("kitchen-pizza-touch-area");
    const size = StyleSheet.flatten(pizza.props.style).width;

    expect(typeof size).toBe("number");
    expect(size).toBeGreaterThan(0);

    const touches = [
      { x: 0.70, y: 0.30, index: 0 },
      { x: 0.70, y: 0.70, index: 1 },
      { x: 0.30, y: 0.70, index: 2 },
      { x: 0.30, y: 0.30, index: 3 }
    ];

    for (const touch of touches) {
      await fireEvent.press(pizza, {
        nativeEvent: {
          locationX: size * touch.x,
          locationY: size * touch.y
        }
      });

      expect(actions.handlePaint).toHaveBeenLastCalledWith(touch.index);
    }

    expect(actions.handlePaint).toHaveBeenCalledTimes(4);
    expect(getAllByTestId("Path").every((path) => path.props.onPress === undefined)).toBe(true);
  });


  it("permite selecionar ingrediente e fatia sem botão de limpeza", async () => {
    jest.mocked(useKitchenViewModel).mockReturnValue([
      {
        ...state,
        order: {
          ...state.order,
          targets: [
            { ingredient: "tomato", count: 2 },
            { ingredient: "cheese", count: 1 }
          ]
        },
        session: {
          ...state.session,
          slices: ["tomato", "cheese", null, null]
        }
      },
      actions
    ]);

    const ui = await render(<KitchenScreen />);

    expect(ui.queryByText("Limpar fatia")).toBeNull();
    expect(ui.queryByText("Limpar tudo")).toBeNull();

    await fireEvent.press(
      ui.getByRole("button", { name: "Queijo" })
    );
    expect(actions.handleIngredient).toHaveBeenCalledWith("cheese");

    await fireEvent.press(
      ui.getByRole("button", { name: "1: Tomate" })
    );
    expect(actions.handlePaint).toHaveBeenCalledWith(0);

    expect(ui.getByText("2: Queijo")).toBeTruthy();
    expect(ui.getByText("3: Vazia")).toBeTruthy();
  });

  it("mantém a dimensão da pizza após entregar o pedido", async () => {
    const ui = await render(<KitchenScreen />);

    const initialSize = StyleSheet.flatten(
      ui.getByTestId("kitchen-pizza-touch-area").props.style
    ).width;

    jest.mocked(useKitchenViewModel).mockReturnValue([
      {
        ...state,
        session: {
          ...state.session,
          served: true,
          slices: ["tomato", "tomato", null, null]
        },
        message: "Pedido perfeito!"
      },
      actions
    ]);

    await ui.rerender(<KitchenScreen />);

    expect(ui.queryByTestId("kitchen-pizza-touch-area")).toBeNull();

    const staticPizza = ui.getByRole("image", {
      name: "Pizza com 4 fatias"
    });

    const pizzaChild = staticPizza.children[0];

    if (!pizzaChild || typeof pizzaChild === "string") {
      throw new Error("Elemento visual da pizza não encontrado.");
    }

    const finalStyle = StyleSheet.flatten(
      pizzaChild.props.style
    );

    expect(typeof initialSize).toBe("number");
    expect(initialSize).toBeGreaterThan(0);
    expect(finalStyle.height).toBe(initialSize);

    const finalSize = finalStyle.width;

    expect(finalSize).toBe(initialSize);
    expect(ui.getByText("Pedido perfeito!")).toBeTruthy();
    expect(ui.queryByText("Entregar pizza!")).toBeNull();

    await fireEvent.press(
      ui.getByRole("button", { name: "Próximo pedido" })
    );

    expect(actions.handleNext).toHaveBeenCalledTimes(1);
  });

  it("apresenta a ação de finalizar no último pedido", async () => {
    jest.mocked(useKitchenViewModel).mockReturnValue([
      {
        ...state,
        session: {
          ...state.session,
          index: state.total - 1,
          served: true
        }
      },
      actions
    ]);

    const ui = await render(<KitchenScreen />);

    expect(ui.getByText("Finalizar")).toBeTruthy();
  });

  it("bloqueia a finalização durante o salvamento", async () => {
    jest.mocked(useKitchenViewModel).mockReturnValue([
      {
        ...state,
        busy: true,
        session: {
          ...state.session,
          index: state.total - 1,
          served: true
        }
      },
      actions
    ]);

    const ui = await render(<KitchenScreen />);
    const button = ui.getByRole("button", { name: "Salvando..." });

    expect(button.props.accessibilityState?.disabled).toBe(true);
    await fireEvent.press(button);
    expect(actions.handleNext).not.toHaveBeenCalled();
  });

  it("rejeita coordenadas e dimensões inválidas da pizza", () => {
    expect(getSliceFromCoords(NaN, 20, 220, 4)).toBeNull();
    expect(getSliceFromCoords(20, Infinity, 220, 4)).toBeNull();
    expect(getSliceFromCoords(20, 20, NaN, 4)).toBeNull();
    expect(getSliceFromCoords(20, 20, 0, 4)).toBeNull();
    expect(getSliceFromCoords(20, 20, -1, 4)).toBeNull();
  });

  it("usa coordenadas de offset fornecidas pelo navegador", () => {
    const event = {
      nativeEvent: { offsetX: 130, offsetY: 20 }
    } as unknown as GestureResponderEvent;

    expect(getSliceFromPressEvent(event, 260, 4)).toBe(0);
  });
});
