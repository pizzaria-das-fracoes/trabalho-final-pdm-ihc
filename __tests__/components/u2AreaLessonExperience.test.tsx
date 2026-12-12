import { fireEvent, render } from "@testing-library/react-native";
import {
  U2_AREA_ASSESSMENT_REPRESENTATIONS,
  U2_AREA_LEARNING_REPRESENTATION,
  type U2AreaPracticeSelection
} from "@/model/entities/u2AreaPedagogy";
import { U2AreaLessonExperience } from "@/view/components/u2AreaLessonExperience";

const emptySelection: U2AreaPracticeSelection = { tensGroups: [], threesGroups: [] };
const baseProps = {
  practiceSelection: emptySelection,
  practiceSummary: { tensSubtotal: 0, threesSubtotal: 0, total: 0, complete: false },
  practiceMessage: null,
  practiceComplete: false,
  learningReturnStage: "assessment" as const,
  reviewingLearning: false,
  showHint: false,
  hat: "chef" as const,
  onStartPractice: jest.fn(),
  onSkipLearning: jest.fn(),
  onReviewLearning: jest.fn(),
  onSelectPracticeGroup: jest.fn(),
  onResetPractice: jest.fn(),
  onCheckPractice: jest.fn(),
  onStartAssessment: jest.fn(),
  onToggleHint: jest.fn()
};

describe("U2AreaLessonExperience", () => {
  beforeEach(() => jest.clearAllMocks());

  it("exibe a demonstração concreta e chama o início da prática", async () => {
    const { getByText, getByLabelText } = await render(
      <U2AreaLessonExperience {...baseProps} stage="learning" representation={U2_AREA_LEARNING_REPRESENTATION} />
    );
    expect(getByText("APRENDA COM FATINHO")).toBeTruthy();
    expect(getByText("30 + 6 = 36 mini pizzas")).toBeTruthy();
    await fireEvent.press(getByLabelText("Começar prática guiada"));
    expect(baseProps.onStartPractice).toHaveBeenCalledTimes(1);
  });

  it("seleciona e remove bandejas como grupos matemáticos de 10 e 3", async () => {
    const { getByLabelText } = await render(
      <U2AreaLessonExperience {...baseProps} stage="practice" representation={U2_AREA_LEARNING_REPRESENTATION} />
    );
    await fireEvent.press(getByLabelText("Selecionar bandeja de 10 mini pizzas, mesa 1"));
    await fireEvent.press(getByLabelText("Selecionar bandeja de 3 mini pizzas, mesa 2"));
    expect(baseProps.onSelectPracticeGroup).toHaveBeenNthCalledWith(1, "tens", 0);
    expect(baseProps.onSelectPracticeGroup).toHaveBeenNthCalledWith(2, "threes", 1);
  });

  it("não mostra subtotais da solução durante a avaliação", async () => {
    const { queryByText } = await render(
      <U2AreaLessonExperience {...baseProps} stage="assessment" representation={U2_AREA_ASSESSMENT_REPRESENTATIONS["u2-ar-1"]} />
    );
    expect(queryByText("120 mini pizzas")).toBeNull();
    expect(queryByText("24 mini pizzas")).toBeNull();
  });
});
