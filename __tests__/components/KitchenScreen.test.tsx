import type { GestureResponderEvent } from "react-native";
import { fireEvent, render } from "@testing-library/react-native";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import { getSliceFromPressEvent } from "@/view/components/pizza";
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

    fireEvent.press(getByTestId("kitchen-pizza-touch-area"), {
      nativeEvent: { locationX: 130, locationY: 20 }
    });

    expect(actions.handlePaint).toHaveBeenCalledWith(0);
    expect(getAllByTestId("Path").every((path) => path.props.onPress === undefined)).toBe(true);
  });

  it("usa coordenadas de offset fornecidas pelo navegador", () => {
    const event = {
      nativeEvent: { offsetX: 130, offsetY: 20 }
    } as unknown as GestureResponderEvent;

    expect(getSliceFromPressEvent(event, 260, 4)).toBe(0);
  });
});
