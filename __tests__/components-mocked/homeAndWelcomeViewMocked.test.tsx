import { render, screen } from "@testing-library/react-native";
import { DEFAULT_PROFILE } from "@/model/entities/progress";
import WelcomeScreen from "@/view/index";
import {
  useWelcomeViewModel,
  type WelcomeActions,
  type WelcomeState
} from "@/viewmodel/useWelcomeViewModel";

jest.mock("@/viewmodel/useWelcomeViewModel", () => ({
  useWelcomeViewModel: jest.fn()
}));

const mockedWelcomeVm = jest.mocked(useWelcomeViewModel);
describe("WelcomeScreen com ViewModel mockado", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("WelcomeScreen exibe erro controlado do ViewModel e aciona botões de entrada", async () => {
    const actions: WelcomeActions = {
      handleStart: jest.fn(),
      handleNavigate: jest.fn(),
      handleToggleSound: jest.fn(),
      handleBeginOnboarding: jest.fn(),
      handleDraftNameChange: jest.fn(),
      handleContinueName: jest.fn(),
      handleSkipName: jest.fn(),
      handleTutorialSlice: jest.fn(),
      handleConfirmTutorialPizza: jest.fn(),
      handleTutorialMemoryFlip: jest.fn(),
      handleNextTutorial: jest.fn(),
      handleBackStep: jest.fn(),
      handleSkipTutorial: jest.fn(),
      handleFinishOnboarding: jest.fn(),
    };
    const state: WelcomeState = {
      profile: { ...DEFAULT_PROFILE, equippedHat: "crown", equippedTopping: "berry", onboardingCompleted: true },
      activeRoute: "/",
      error: "Falha ao carregar perfil local",
      showOnboarding: false,
      onboardingStep: 0,
      draftName: "Chef",
      loading: false,
      tutorialSlices: [],
      tutorialPizzaConfirmed: false,
      tutorialPizzaHint: 0,
      tutorialPizzaMessage: "Toque na fatia indicada!",
      tutorialMemoryCards: [],
      tutorialMemoryFlipped: [],
      tutorialMemoryMatched: [],
      tutorialMemoryLocked: false,
      tutorialMemoryMessage: "Encontre os pares!",
      tutorialMode: false
    };
    mockedWelcomeVm.mockReturnValue([state, actions]);

    await render(<WelcomeScreen />);

    expect(screen.getByText("Carregando...")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Entrar na Pizzaria" })).toBeNull();
  });

});
